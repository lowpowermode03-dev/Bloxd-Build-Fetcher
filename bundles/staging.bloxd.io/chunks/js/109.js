export const id = 109;
export const ids = [109, 290, 299];
export const modules = {
  40443: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(76);
    const cU = 2e3,
      XU = 10;

    function dU(UU) {
      let {
        waiting: pU,
        store: aU,
        data: dU,
        arrived: HU,
        onArrived: sU,
        onGaveUp: hU
      } = UU;
      const DU = (0, EU.useRef)({
        arrived: HU,
        onArrived: sU,
        onGaveUp: hU
      });
      DU.current = {
        arrived: HU,
        onArrived: sU,
        onGaveUp: hU
      }, (0, EU.useEffect)((() => {
        pU && DU.current.arrived(dU) && DU.current.onArrived()
      }), [pU, dU]), (0, EU.useEffect)((() => {
        if (!pU) return;
        let UU, EU = !1,
          dU = 0;
        const HU = () => {
            UU = setTimeout((() => {
              sU()
            }), cU)
          },
          sU = async () => {
            dU++, await aU.refresh(), EU || DU.current.arrived(aU.getState().data) || (dU >= XU ? DU.current.onGaveUp() : HU())
          };
        return HU(), () => {
          EU = !0, clearTimeout(UU)
        }
      }), [pU, aU])
    }
  },
  40097: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      EverythingMenu: () => cC
    });
    var EU = aU(76),
      cU = aU(89),
      XU = aU(1482),
      dU = aU(1235),
      HU = aU(5093),
      sU = aU(106),
      hU = aU(1609),
      DU = aU(2760),
      vU = aU(7757),
      AU = aU(1952),
      nU = aU(28),
      MU = aU(1428),
      KU = aU(1436),
      VU = aU(2010),
      bU = aU(467),
      CU = aU(455),
      rU = aU(871),
      TU = aU(40100),
      fU = aU(2708),
      WU = aU(6070),
      qU = aU(1944),
      lU = aU(43),
      RU = aU(7611);
    const FU = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function PU(UU) {
      return FU.has(UU) ? DU.gameBridge.lookup("mC", null) : null
    }

    function IU(UU) {
      if (!(0, CU.I)(nU.e.get("clientEscMenuOptions")[UU])) return nU.e.get("clientEscMenuOptions")[UU];
      const pU = PU(UU);
      return null !== pU ? pU[FU.get(UU)] : lU.g.getItem(UU)
    }

    function ZU(UU, pU) {
      if ((0, CU.I)(lU.g.getItem(UU))) return null;
      const aU = "vertical" === FU.get(UU) ? 1 : 0;
      return (0, fU.e)((0, vU.g)()[aU], pU[aU], (0, TU.b)(pU)[aU])
    }

    function xU(UU, pU, aU) {
      return null !== aU && UU >= pU && aU > UU
    }

    function zU(UU) {
      let pU, aU = null;
      const EU = {
        own(EU) {
          const cU = ZU(UU, EU);
          return void 0 !== pU && cU === pU || (aU = cU), aU
        },
        toSave(UU, aU, cU) {
          const XU = EU.own(cU);
          return pU = xU(UU, aU, XU) ? XU : UU, pU
        }
      };
      return EU
    }

    function BU(UU, pU, aU) {
      return EU => {
        const cU = pU.own(aU);
        return xU(EU, UU, cU) ? `\u2066${`${cU}\xa0\u2192\xa0${EU}`}\u2069` : String(EU)
      }
    }

    function uU(UU, pU) {
      return !0 === UU.showFog && UU.fogChunkDistance > pU
    }

    function YU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU;
      if ("useTouchControls" === UU) return void(0, RU.c)(pU);
      UU in nU.e.get("clientEscMenuOptions") && nU.e.setClientEscMenuOptions({
        [UU]: pU
      });
      const EU = PU(UU);
      null !== EU && DU.gameBridge.send("setChunkAddDistance", {
        ...EU,
        [FU.get(UU)]: pU
      }), lU.g.setItem(UU, aU)
    }
    var NU = aU(945),
      LU = aU(2038);
    const GU = /party\s*voice/i;
    let SU = !1;

    function iU(UU) {
      return Object.keys(UU).some((UU => UU.startsWith("__reactFiber$")))
    }
    const jU = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function eU(UU) {
      const pU = new Set;
      for (const aU of UU.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) pU.add(aU);
      for (const aU of [UU, ...UU.querySelectorAll(jU)])
        for (const UU of aU.children) pU.add(UU);
      return [...pU]
    }

    function QU(UU) {
      var pU;
      return (null !== (pU = UU.textContent) && void 0 !== pU ? pU : "").replace(/\s+/g, " ").trim()
    }

    function tU(UU) {
      for (const pU of eU(UU))
        if (!iU(pU) || !pU.matches(jU) && GU.test(QU(pU))) return pU;
      return null
    }

    function JU(UU) {
      return UU.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const yU = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function kU(UU) {
      const pU = document.createTreeWalker(UU, NodeFilter.SHOW_TEXT, {
        acceptNode: UU => {
          var pU, aU;
          return yU.has(null !== (pU = null === (aU = UU.parentElement) || void 0 === aU ? void 0 : aU.tagName.toUpperCase()) && void 0 !== pU ? pU : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let XU = pU.nextNode(); null !== XU; XU = pU.nextNode()) {
        var aU;
        const UU = (null !== (aU = XU.textContent) && void 0 !== aU ? aU : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== UU) {
          var EU, cU;
          return (null !== (EU = null === (cU = UU.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === cU ? void 0 : cU[0]) && void 0 !== EU ? EU : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function oU(UU, pU) {
      const aU = JU(pU).slice(0, 40) || "blank";
      return `${(JU(UU.toLowerCase())||"none").slice(0,Math.max(23,NU.Db-1-aU.length))}:${aU}`.slice(0, NU.Db)
    }

    function gU(UU) {
      if (SU) return () => {};
      let pU = null,
        aU = null;
      const EU = () => {
          var UU;
          null !== aU && (clearTimeout(aU), aU = null), null === (UU = pU) || void 0 === UU || UU.disconnect(), pU = null
        },
        cU = () => {
          const pU = tU(UU);
          null !== pU && (SU = !0, EU(), (0, LU.reportAnalyticsClick)({
            id: "settings.unknown_tab_seen",
            value: oU(window.location.hostname, kU(pU))
          }))
        };
      return aU = setTimeout((() => {
        aU = null, cU(), SU || (pU = new MutationObserver(cU), pU.observe(UU, {
          childList: !0,
          subtree: !0
        }))
      }), 2e3), EU
    }
    var mU = aU(7427),
      wU = aU(40102),
      OU = aU(40111),
      Up = aU(2018);
    const pp = "SettingsClearOfBalance";

    function ap(UU, pU, aU) {
      return null === aU || aU.bottom <= UU.top || pU.right <= aU.right
    }
    var Ep = aU(1932),
      cp = aU(8060),
      Xp = aU(2370),
      dp = aU(2027),
      Hp = aU(11293),
      sp = aU(40144),
      hp = aU(5355),
      Dp = aU(1455);

    function vp(UU) {
      let {
        setApplySettingsCallback: pU
      } = UU;
      const {
        clientEscMenuOptions: aU
      } = (0, nU.o)(["clientEscMenuOptions"]), [cU, XU] = (0, EU.useState)(!1), [dU, HU] = (0, EU.useState)(!1), [sU, hU] = (0, EU.useState)(6400), [DU, vU] = (0, EU.useState)(3600), [AU, MU] = (0, EU.useState)(!1), [KU, VU] = (0, EU.useState)(!1);

      function bU(UU) {
        const pU = "screenshot" === UU ? HU : XU;
        pU(!0);
        const aU = AU ? "normals" : KU ? "depth" : null;
        sp.devTools.downloadScene(UU, {
          width: sU,
          height: DU,
          colouring: aU
        }).catch((UU => {
          console.error("Couldn't download the scene", UU)
        })).finally((() => {
          pU(!1)
        }))
      }
      return (0, Dp.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Dp.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, Dp.jsx)(Up.c, {
            onClick: hp.g,
            children: "Open Console"
          })]
        }), (0, Dp.jsx)(Hp.b, {
          label: "Disable Ambient Occlusion",
          checked: aU.disableAmbientOcclusion,
          onClick: UU => {
            nU.e.setClientEscMenuOptions({
              disableAmbientOcclusion: UU
            }), pU(Hp.h)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), sp.devTools.supports("ambientLight") && (0, Dp.jsx)(Hp.f, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: aU.ambientLightIntensity,
          onChange: UU => {
            sp.devTools.setAmbientLightIntensity(UU).then((() => {
              nU.e.setClientEscMenuOptions({
                ambientLightIntensity: UU
              })
            })).catch((UU => {
              console.error("Couldn't set the ambient light", UU)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), sp.devTools.supports("weaponRaycasts") && (0, Dp.jsx)(Hp.b, {
          label: "Show Weapon Raycasts",
          checked: aU.showWeaponRaycasts,
          onClick: UU => {
            nU.e.setClientEscMenuOptions({
              showWeaponRaycasts: UU
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, Dp.jsx)(Hp.b, {
          label: "Hide Nametags",
          checked: aU.hideNametags,
          onClick: UU => {
            nU.e.setClientEscMenuOptions({
              hideNametags: UU
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), sp.devTools.supports("sceneDownload") && (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Dp.jsx)(Hp.b, {
            label: "Apply normal-based coloring",
            checked: AU,
            onClick: UU => {
              MU(UU), UU && VU(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, Dp.jsx)(Hp.b, {
            label: "Apply depth-based coloring",
            checked: KU,
            onClick: UU => {
              VU(UU), UU && MU(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, Dp.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, Dp.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, Dp.jsx)(Xp.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (UU, pU) => {
                const aU = parseInt(UU) || 6400;
                hU(aU)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: sU.toString()
            }), (0, Dp.jsx)("span", {
              children: "X"
            }), (0, Dp.jsx)(Xp.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (UU, pU) => {
                const aU = parseInt(UU) || 3600;
                vU(aU)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: DU.toString()
            }), (0, Dp.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Dp.jsxs)(Up.c, {
                onClick: () => {
                  bU("screenshot")
                },
                disabled: dU,
                children: [dU && (0, Dp.jsx)(dp.c, {}), "Download Screenshot"]
              }), (0, Dp.jsxs)(Up.c, {
                onClick: () => {
                  bU("glb")
                },
                disabled: cU,
                children: [cU && (0, Dp.jsx)(dp.c, {}), "Download GLB"]
              })]
            })]
          }), (0, Dp.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Ap = aU(4831),
      np = aU(6514),
      Mp = aU(1484),
      Kp = aU(40024),
      Vp = aU(5850),
      bp = aU(5869),
      Cp = aU(1641),
      rp = aU(783),
      Tp = aU(2071),
      fp = aU(5376);

    function Wp() {
      const {
        t: UU
      } = (0, hU.J)(), {
        userContext: pU
      } = (0, XU.d)(), aU = (0, Tp.useNavigatePreserveSearch)();
      return (0, Dp.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, Dp.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, Cp.b)(pU.getPlayerName(), !sU.featureFlags.canSeeRealPlayerNames)
        }), (0, Dp.jsxs)(Up.V, {
          className: "AccountSettingsEditName",
          title: UU("playerProfile:changeName"),
          onClick: () => {
            (0, fp.j)(), aU((0, rp.g)({
              name: pU.getPlayerName()
            }), {
              state: fp.e
            })
          },
          children: [(0, Dp.jsx)(Ep.d, {
            name: "pen"
          }), " ", UU("general:edit")]
        })]
      })
    }
    var qp = aU(5360),
      lp = aU(434),
      Rp = aU(2978),
      Fp = aU(3149),
      Pp = aU(40010),
      Ip = aU(7368),
      Zp = aU(2056),
      xp = aU(153),
      zp = aU(419),
      Bp = aU(4987),
      Yp = aU(2906),
      Np = aU(7576),
      Lp = aU(799),
      Gp = aU(5637),
      Sp = aU(1897),
      ip = aU(5559),
      jp = aU(6134),
      ep = aU(6063);

    function Qp(UU) {
      let {
        preview: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), EU = (0, jp.d)().retiredRankRefundTextKey, cU = (0, ep.j)(pU, EU), XU = pU.premiumCurrency.toLocaleString();
      return (0, Dp.jsx)(Dp.Fragment, {
        children: aU(EU, {
          time: cU,
          amount: XU,
          superFriendLimit: (0, Lp.c)([zp.t.rank]),
          friendLimit: (0, Lp.c)([])
        })
      })
    }

    function tp(UU, pU) {
      Sp.NotificationProvider.showAlertPopup({
        title: UU,
        textOpts: pU,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function Jp(UU, pU, aU) {
      const EU = pU instanceof lp.c ? pU.errorMessageForUser : null;
      null === EU && console.error(`Retired rank refund: ${UU} failed:`, pU), tp(null !== EU && void 0 !== EU ? EU : aU)
    }
    async function yp() {
      let UU;
      try {
        UU = await (0, Gp.h)()
      } catch (pU) {
        return void Jp("loading the preview", pU, "store:rankCheckFailed")
      }
      if (!0 === await Sp.NotificationProvider.showPromptPopup({
          title: "store:retiredRankRefundTitle",
          subtitle: (0, Dp.jsx)(Qp, {
            preview: UU
          }),
          confirmText: "store:retiredRankRefundConfirm",
          cancelText: "general:cancel",
          unlockPointerKey: "retiredRankRefundConfirm"
        }).getResult()) try {
        const UU = await (0, Gp.l)();
        (await Mp.userContextManager.getCurrentUserContext()).setRanks(UU.ranks), ip.premiumCurrencyWalletStore.refresh(), tp("store:retiredRankRefunded", {
          title: {
            amount: UU.premiumCurrency.toLocaleString()
          }
        })
      } catch (pU) {
        Jp("refunding", pU, "store:retiredRankRefundFailed")
      }
    }

    function kp(UU) {
      let {
        className: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), [cU, XU] = (0, EU.useState)(!1);
      return (0, Dp.jsx)(Up.e, {
        className: pU,
        loading: cU,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          XU(!0), yp().finally((() => {
            XU(!1)
          }))
        },
        children: aU("store:retiredRankRefund")
      })
    }
    var op = aU(1690),
      gp = aU(3010),
      mp = aU(7562),
      wp = aU(7567);

    function Op() {
      var UU;
      return (0, gp.c)(op.Qb, (null !== (UU = (0, wp.h)()) && void 0 !== UU ? UU : mp.o).settingsLine)
    }
    var Ua = aU(7446),
      pa = aU(5854),
      aa = aU(5753),
      Ea = aU(2894),
      ca = aU(10889);

    function Xa() {
      const {
        userContext: UU
      } = (0, XU.d)(), {
        superRankInfo: pU
      } = UU, aU = (0, xp.Bc)(pU) ? pU.tier : null, EU = null === aU ? null : (0, zp.k)(aU), cU = null === EU ? null : {
        entitlementId: EU,
        placementId: (0, Bp.k)(zp.e.id).placementId,
        renewalPlacementIdOf: UU => (0, aa.d)({
          productId: UU
        }) ? Ea.w : null
      }, dU = (0, ca.f)(cU, null !== aU || UU.ranksMayChange);
      return {
        ...dU,
        tierId: null === dU.subscription ? null : aU
      }
    }
    var da = aU(6052);

    function Ha(UU) {
      var pU;
      let {
        className: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), cU = Xa(), XU = null === cU.tierId ? "" : EU((0, Bp.k)(cU.tierId).nameKey), dU = null === (pU = cU.subscription) || void 0 === pU ? void 0 : pU.info, HU = void 0 !== dU && (0, aa.d)({
        productId: (0, ca.c)(dU)
      });
      return (0, Dp.jsx)(da.f, {
        management: cU,
        name: XU,
        weeklyName: HU ? EU("store:weeklyPlan", {
          rank: XU
        }) : null,
        className: aU
      })
    }
    var sa = aU(6038),
      ha = aU(4122),
      Da = aU(5590),
      va = aU(2865),
      Aa = aU(5699),
      na = aU(3436),
      Ma = aU(2243),
      Ka = aU(5775),
      Va = aU(6046),
      ba = aU(6022);

    function Ca(UU) {
      const {
        t: pU,
        selectedLanguage: aU
      } = (0, hU.J)(), {
        userContext: cU
      } = (0, XU.d)(), {
        superRankInfo: dU
      } = cU, HU = (0, va.usePurchasesAllowed)(), sU = UU && ((0, xp.Bc)(dU) || cU.ranksMayChange) && HU, {
        accountId: DU,
        data: vU
      } = (0, na.f)(Ka.b, sU);
      if ((0, EU.useEffect)((() => {
          if (sU) return Ka.b.watchAccount(), Ka.b.refreshOnPush(Ma.e, "billing")
        }), [sU]), !sU || !(0, xp.Bc)(dU) || null === vU || DU !== cU.whamm) return null;
      const AU = (0, zp.k)(dU.tier),
        nU = null === AU ? null : (0, ba.c)(vU, AU, Date.now());
      if (null === nU) return null;
      const MU = nU.renews ? "store:renewsOn" : "store:endsOn",
        KU = (0, hU.g)(aU.code, MU, nU.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        VU = (0, va.getBillingStore)(),
        bU = null !== VU && (0, Aa.j)(VU) ? (0, Va.j)(vU, VU) : null;
      return {
        text: pU(MU, {
          date: KU
        }),
        manageUrl: bU
      }
    }
    var ra = aU(6125),
      Ta = aU(6227),
      fa = aU(1423),
      Wa = aU.n(fa);

    function qa(UU) {
      let {
        subscribable: pU,
        days: aU,
        price: cU,
        buying: XU,
        onBuyDays: dU
      } = UU;
      const {
        t: HU
      } = (0, hU.J)(), [sU, DU] = (0, EU.useState)(va.subscriptionsSold), vU = (0, ra.g)(pU && sU), AU = pU && sU && !vU;
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [pU && (0, Dp.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, Dp.jsx)(Ta.e, {
            onOfferedChange: DU,
            source: "accountSettings"
          })
        }), AU && (0, Dp.jsx)(ra.c, {
          days: aU,
          price: cU,
          disabled: XU,
          onClick: dU
        }), !AU && (0, Dp.jsxs)(Up.j, {
          className: Wa()("AccountSettingsHyperRankProlong", {
            GemSalientB: vU
          }),
          loading: XU,
          onClick: dU,
          children: [(0, Dp.jsx)(Bp.h, {}), HU("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: aU,
            price: cU
          })]
        })]
      })
    }
    var la = aU(1651),
      Ra = aU(40027),
      Fa = aU(6436),
      Pa = aU(5032);

    function Ia() {
      const {
        t: UU
      } = (0, hU.J)(), {
        data: pU,
        failed: aU
      } = (0, na.f)(Fa.h, !0);
      return 0 === (null === pU || void 0 === pU ? void 0 : pU.length) || null === pU && !aU ? null : (0, Dp.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Dp.jsx)("div", {
          className: "AccountSettingsLabel",
          children: UU("paymentHistory:title")
        }), null === pU && aU && (0, Dp.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: UU("paymentHistory:loadFailed")
        }), null !== pU && (0, Dp.jsx)("ul", {
          className: "PaymentHistoryList",
          children: pU.map((pU => (0, Dp.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Dp.jsx)(Pa.e, {
              entry: pU
            }), (0, Dp.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Dp.jsx)("div", {
                children: (0, Pa.h)(UU, pU)
              }), (0, Dp.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(pU.at).toLocaleDateString(), "number" === typeof pU.orderId && ` \xb7 ${UU("paymentHistory:order",{orderId:pU.orderId})}`]
              })]
            })]
          }, (0, Fa.d)(pU))))
        })]
      })
    }
    var Za = aU(2891),
      xa = aU(6017),
      za = aU(10871),
      Ba = aU(10880),
      ua = aU(10887),
      Ya = aU(10920),
      Na = aU(3390),
      La = aU(10895),
      Ga = aU(5038),
      Sa = aU(10914);

    function ia() {
      return Za.h ? (0, Dp.jsx)(ja, {}) : null
    }

    function ja() {
      var UU, pU;
      const {
        t: aU
      } = (0, hU.J)(), {
        data: EU,
        failed: cU
      } = (0, za.k)(), XU = (0, ca.f)(Ba.s, !0), dU = null !== (UU = null === EU || void 0 === EU ? void 0 : EU.active) && void 0 !== UU ? UU : [], HU = (0, ua.e)(XU), sU = (0, Ba.p)(XU.subscription, null !== (pU = null === HU || void 0 === HU ? void 0 : HU.movingTo) && void 0 !== pU ? pU : null, dU), DU = null !== EU && (EU.ownedCores > 0 || dU.length > 0) || null !== XU.subscription && (null !== EU || cU), vU = null !== EU && XU.loaded && !DU, AU = (0, Sa.g)(vU);
      return DU || null !== AU ? (0, Dp.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, Dp.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, Dp.jsx)(Ga.f, {}), aU("memberCores:planName"), null !== EU && EU.ownedCores > 0 && (0, Dp.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", aU("memberCores:freeCount", {
              free: String(EU.freeCores),
              owned: String(EU.ownedCores)
            }), ")"]
          })]
        }), null !== AU && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)("div", {
            className: "SettingNote",
            children: aU("memberCores:getNote")
          }), (0, Dp.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, Dp.jsxs)(Up.j, {
              className: "AccountSettingsMemberCoresAction",
              to: Na.g,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: MU.c,
              children: [(0, Dp.jsx)(Ga.f, {}), aU("memberCores:fromPrice", {
                price: (0, xa.c)(aU, AU.smallestPlan, "long")
              })]
            })
          })]
        }), DU && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)(La.d, {
            management: XU,
            backsMemberships: null === EU || dU.length > 0
          }), null === EU && (0, Dp.jsx)("div", {
            className: "SettingNote",
            children: aU("memberCores:loadFailed")
          }), dU.length > 0 && (0, Dp.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, za.g)(EU, XU) && (0, Dp.jsx)("div", {
              className: "SettingNote",
              children: aU("memberCores:coresEnded")
            }), dU.map((UU => {
              var pU;
              return (0, Dp.jsx)(Ya.d, {
                delegation: UU,
                endsAt: null !== (pU = sU.get(UU.delegationId)) && void 0 !== pU ? pU : null,
                compact: !0
              }, UU.delegationId)
            }))]
          }), (0, Dp.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, Dp.jsx)(Up.e, {
              className: "AccountSettingsMemberCoresAction",
              to: Na.g,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: MU.c,
              children: aU("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var ea = aU(3166),
      Qa = aU(40157),
      ta = aU(40164);

    function Ja() {
      Sp.NotificationProvider.showCustomPopup({
        body: UU => (0, Dp.jsx)(ta.c, {
          initialCode: null,
          onSpend: () => {
            UU(), (0, ha.v)({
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

    function ya() {
      const {
        t: UU
      } = (0, hU.J)();
      return (0, Qa.e)() ? (0, Dp.jsxs)("div", {
        className: "SettingBox",
        children: [(0, Dp.jsx)("div", {
          className: "AccountSettingsLabel",
          children: UU("giftCardRedeem:settingsLabel")
        }), (0, Dp.jsx)(ea.d, {
          onClick: Ja,
          children: UU("giftCardRedeem:link")
        })]
      }) : null
    }
    var ka = aU(6240),
      oa = aU(1584),
      ga = aU(8025),
      ma = aU(1182),
      wa = aU(1577),
      Oa = aU(1832),
      UE = aU(3212),
      pE = aU(5290);
    const aE = {
      appStore: {
        name: Va.p.appStore,
        ...bU.vc.appStore
      },
      googlePlay: {
        name: Va.p.googlePlay,
        ...bU.vc.googlePlay
      },
      discord: {
        name: Va.p.discord,
        ...bU.vc.discord
      }
    };

    function EE(UU) {
      let {
        warnings: pU,
        subscriptions: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return (0, Dp.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [pU.map((UU => (0, Dp.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: EU(UU)
        }, UU))), null === aU && (0, Dp.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: EU("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== aU && aU.length > 0 && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: EU("auth:deleteAccountStoreSubscriptions")
          }), (0, Dp.jsx)(pE.b, {
            className: "DeleteAccountSubtitleLinks",
            links: aU.map((UU => {
              let {
                store: pU,
                managementUrl: aU
              } = UU;
              return {
                ...aE[pU],
                url: aU
              }
            }))
          })]
        })]
      })
    }

    function cE(UU) {
      let {
        deletion: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, hU.J)(), cU = UU => null === UU ? "" : (0, hU.g)(EU.code, pU.message, UU, {
        dateStyle: "medium"
      });
      return (0, Dp.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [aU(pU.message, {
          date: cU(pU.erasesAt),
          until: cU(pU.keptUntil),
          reviewDate: cU(pU.reviewAt)
        }), (0, Dp.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: aU("auth:accountDeletionFooter")
        })]
      })
    }
    var XE = aU(8070);

    function dE() {
      const {
        userContext: UU,
        isUserContextUpdating: pU
      } = (0, XU.d)(), {
        t: aU
      } = (0, hU.J)(), [cU, dU] = (0, EU.useState)(!1), [HU, DU] = (0, EU.useState)(null), [vU, AU] = (0, EU.useState)(null), MU = (0, UE.b)(), KU = pU || cU, VU = cU || pU && (null === vU || void 0 === vU ? void 0 : vU.account) === UU.whamm;
      async function bU() {
        const [pU, EU] = await Promise.all([(0, Va.c)(), sE(UU)]);
        if (!MU.current) return oa.c.ok();
        const cU = (0, Cp.b)(UU.getPlayerName(), !sU.featureFlags.canSeeRealPlayerNames);
        if (!0 !== await Sp.NotificationProvider.showPromptPopup({
            title: "auth:deleteAccountPopupTitleNamed",
            textOpts: {
              title: {
                playerName: cU
              }
            },
            subtitle: (0, Dp.jsx)(EE, {
              warnings: HE(UU.hasLogin(), EU),
              subscriptions: pU
            }),
            confirmText: "auth:deleteAccount",
            tone: "destructive",
            typedConfirm: EU ? aU("auth:deleteAccountTypedConfirm", {
              playerName: cU
            }) : void 0,
            confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
            cancelText: "general:cancel",
            cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
          }).getResult()) return oa.c.ok();
        const XU = await (0, Mp.postJsonWithMetricsCookiesAndJsonResponse)(`${wa.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
          gameState: nU.e.get("gameState")
        }, {
          retries: 3
        }, UU.getMetricsCookies());
        if (XU.error) return oa.c.error(XU.error);
        const {
          deletion: dU
        } = XU;
        return await Sp.NotificationProvider.showAlertPopup({
          title: "auth:accountDeletionTitle",
          subtitle: (0, Dp.jsx)(cE, {
            deletion: dU
          }),
          confirmText: "general:ok"
        }).getResult(), (0, rU.isDiscordClient)() && (0, Oa.r)("User deleted their account"), XE.c.stopRecordingHere("the player deleted their account", {
          forget: !0
        }), AU({
          account: UU.whamm
        }), (0, ga.g)(UU.whamm, {
          keepStoredGuest: !0
        }), oa.c.ok()
      }
      return (0, Dp.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, Dp.jsxs)(ea.d, {
          onClick: async function() {
            if (!cU) {
              dU(!0);
              try {
                const UU = await bU(),
                  pU = UU.isError() ? UU.asError().message : null;
                DU(pU)
              } catch (UU) {
                console.error("Failed to delete account:", UU), DU(aU("auth:genericDeleteAccountError"))
              }
              dU(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: KU,
          children: [aU("auth:deleteAccount"), VU ? (0, Dp.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, Dp.jsx)(dp.c, {})
          }) : (0, Dp.jsx)(Ep.d, {
            name: "arrow-up-right-from-square"
          })]
        }), HU && (0, Dp.jsx)("div", {
          className: "DeleteAccountError",
          children: HU
        })]
      })
    }

    function HE(UU, pU) {
      const aU = UU ? ["auth:deleteAccountPromptWarning"] : [pU ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, rU.isDiscordClient)() ? [...aU, "auth:discordActivityKickWarning"] : aU
    }
    async function sE(UU) {
      try {
        const {
          accountCreatedAt: pU
        } = await (0, ma.l)(Zp.e.getPlayerProfile(UU, {
          lowerCaseName: UU.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== pU && Date.now() - pU >= 7 * xp.h
      } catch (pU) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", pU), !0
      }
    }
    var hE = aU(3434),
      DE = aU(3880),
      vE = aU(3878);

    function AE() {
      const {
        t: UU
      } = (0, hU.J)(), {
        blockNonFriends: pU
      } = (0, nU.o)(["blockNonFriends"]), {
        userContext: aU
      } = (0, XU.d)(), [cU, dU] = (0, EU.useState)(!1), [HU, sU] = (0, EU.useState)(!1);
      return (0, Dp.jsx)(Hp.b, {
        label: UU("settingsMenu:blockNonFriends"),
        circleInfoText: UU("settingsMenu:blockNonFriendsInfo"),
        note: HU ? UU("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: pU,
        disabled: cU,
        onClick: UU => {
          (0, LU.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: UU ? "on" : "off"
          }), dU(!0), sU(!1), Zp.e.setBlockNonFriends(aU, UU).then((() => {
            nU.e.set({
              blockNonFriends: UU
            })
          })).catch((UU => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", UU), sU(!0)
          })).finally((() => {
            dU(!1)
          }))
        }
      })
    }

    function nE() {
      const {
        t: UU
      } = (0, hU.J)(), {
        data: pU,
        failed: aU
      } = (0, na.f)(hE.c, !0), EU = null === pU ? null : (0, hE.d)(pU);
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [(0, Dp.jsx)(AE, {}), (0, Dp.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, Dp.jsx)("div", {
            className: "AccountSettingsLabel",
            children: UU("settingsMenu:blockedAndIgnoredPlayers")
          }), null === EU && !aU && (0, Dp.jsx)(dp.c, {}), null === EU && aU && (0, Dp.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [UU("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Dp.jsx)(Up.c, {
              className: "SmallTextLight",
              onClick: () => {
                hE.c.refresh()
              },
              children: UU("general:tryAgain")
            })]
          }), 0 === (null === EU || void 0 === EU ? void 0 : EU.length) && (0, Dp.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: UU("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== EU && EU.length > 0 && (0, Dp.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: EU.map((pU => {
              let {
                name: aU,
                exclusion: EU
              } = pU;
              const cU = vE.f[EU];
              return (0, Dp.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, Dp.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: aU
                }), (0, Dp.jsx)(Up.e, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, DE.c)(cU, aU, {
                      chatMessage: null
                    })
                  },
                  children: UU(vE.h[cU].text)
                })]
              }, aU)
            }))
          })]
        })]
      })
    }
    const ME = (0, EU.memo)((function(UU) {
      var pU;
      let {
        inGame: aU
      } = UU;
      const {
        t: cU,
        selectedLanguage: dU
      } = (0, hU.J)(), {
        hideSocialLocationFrom: HU,
        directMessagesOff: DU,
        accountTooNewToDirectMessage: vU
      } = (0, nU.o)(["hideSocialLocationFrom", "directMessagesOff", "accountTooNewToDirectMessage"]), AU = (0, Ip.i)(), MU = (0, va.usePurchasesAllowed)(), KU = (0, ka.f)();
      (0, pa.g)();
      const VU = (0, Ap.e)(),
        {
          userContext: bU,
          isUserContextUpdating: CU
        } = (0, XU.d)();
      (0, qp.l)();
      const rU = (0, xp.lc)((0, hU.s)(dU.code, "general:timeLeft"), bU.superRankInfo),
        TU = null === (pU = Ca(!0)) || void 0 === pU ? void 0 : pU.text,
        fU = Date.now(),
        WU = (0, Yp.f)(fU),
        qU = (0, Bp.u)(fU),
        lU = (0, Yp.d)(fU),
        RU = (0, Bp.k)(WU.id),
        {
          purchasing: FU,
          error: PU,
          purchase: IU
        } = (0, Vp.c)(bp.c),
        ZU = lU && (0, Dp.jsxs)(Up.j, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, Da.c)({
              productId: qU.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, Dp.jsx)(Bp.h, {}), cU(RU.giftKey)]
        }),
        xU = (0, Bp.i)(bU.getPlayerRanks(), fU),
        zU = (0, Bp.m)(bU.superRankInfo, fU),
        BU = Op(),
        uU = (0, Ua.c)(null !== zU && void 0 !== zU ? zU : fU, "superRankEnds:settingsLine"),
        YU = WU.id !== zp.t.id || (0, xp.Bc)(bU.superRankInfo),
        NU = YU && !xU && (0, xp.Bc)(bU.superRankInfo) ? bU.superRankInfo : null,
        GU = rU ? cU("general:timeLeft", {
          time: rU
        }) : !(YU && MU) && TU,
        [SU, iU] = (0, EU.useState)(!1),
        [jU, eU] = (0, EU.useState)(!1),
        QU = (0, EU.useRef)(null);
      (0, np.d)(QU, aU);
      const tU = (0, Rp.h)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        JU = bU !== Mp.NULL_USER_CONTEXT && !bU.isLoggedIn() && 0 !== (null === tU || void 0 === tU ? void 0 : tU.length),
        [yU, kU] = (0, EU.useState)([]),
        [oU, gU] = (0, EU.useState)(!1),
        mU = bU.playerHasRank("youtuber"),
        wU = (0, EU.useCallback)((() => Zp.e.getPlayerProfile(bU, {
          lowerCaseName: bU.getPlayerName().toLowerCase()
        }).then((UU => {
          kU(UU.socialLinks)
        })).catch((UU => {
          console.error("Failed to refresh social links", UU)
        }))), [bU]);
      (0, EU.useEffect)((() => {
        const UU = setInterval(VU, 1e3);
        return () => {
          clearInterval(UU)
        }
      }), [VU]), (0, EU.useEffect)((() => {
        if (!mU || CU) return;
        let UU = !1;
        return gU(!0), kU([]), Zp.e.getPlayerProfile(bU, {
          lowerCaseName: bU.getPlayerName().toLowerCase()
        }).then((pU => {
          UU || kU(pU.socialLinks)
        })).catch((UU => {
          console.error("Failed to load social links", UU)
        })).finally((() => {
          UU || gU(!1)
        })), () => {
          UU = !0
        }
      }), [mU, CU, bU]);
      const OU = (0, Dp.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [cU("homePage:discordNamePopupTitle"), (0, Dp.jsxs)(Tp.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, rp.g)({
            name: bU.getPlayerName()
          }),
          showPress: !0,
          ...(0, qp.g)(bU, {
            closeMenus: !aU,
            plainClicksOnly: !0
          }),
          children: [(0, Dp.jsx)(Ep.d, {
            name: "arrow-up-right-from-square"
          }), " ", cU(aU ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, Dp.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [aU && (0, Dp.jsx)(la.e, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: cU("settingsMenu:accountSettingsInGameWarning")
        }), aU && (0, Dp.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [OU, (0, Dp.jsx)(Wp, {})]
        }), (0, Dp.jsxs)("div", {
          ref: QU,
          className: Wa()("AccountSettingsLockable", {
            AccountSettingsLocked: aU
          }),
          "data-pad-ignore": aU || void 0,
          children: [!aU && (0, Dp.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [OU, (0, Dp.jsx)(Pp.b, {})]
          }), (0, Dp.jsx)(Hp.b, {
            label: (() => {
              if ((0, Lp.j)(HU)) {
                const UU = (0, hU.s)(dU.code, "general:timeLeft"),
                  pU = (0, xp.T)(UU, Date.now(), HU + Lp.h);
                return `${cU("settingsMenu:hideSocialLocation")} (${cU("general:timeLeft",{time:pU})})`
              }
              return cU("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const UU = !(0, Lp.j)(HU);
              (0, LU.reportAnalyticsClick)({
                id: "social.hide_location",
                value: UU ? "on" : "off"
              }), iU(!0), Zp.e.setHideSocialLocation(bU, UU).then((() => {
                nU.e.set({
                  hideSocialLocationFrom: UU ? Date.now() : null
                })
              })).finally((() => {
                iU(!1)
              }))
            },
            checked: (0, Lp.j)(HU),
            disabled: SU
          }), lp.x && null === AU && !vU && (0, Dp.jsx)(Hp.b, {
            label: cU("directMessage:allowSetting"),
            onClick: UU => {
              (0, LU.reportAnalyticsClick)({
                id: "social.allow_direct_messages",
                value: UU ? "on" : "off"
              }), eU(!0), Zp.e.setDirectMessagesOff(bU, !UU).then((() => {
                nU.e.set({
                  directMessagesOff: !UU
                })
              })).catch((UU => {
                console.error("Failed to change whether friends can message the player", UU)
              })).finally((() => {
                eU(!1)
              }))
            },
            checked: !DU,
            disabled: jU
          }), mU && (0, Dp.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, Dp.jsx)("div", {
              className: "AccountSettingsLabel",
              children: cU("settingsMenu:socialLinks")
            }), oU && (0, Dp.jsx)(dp.c, {}), !oU && (0, Dp.jsx)(Ra.d, {
              socialLinks: yU,
              editable: !0,
              userContext: bU,
              onLinksUpdated: wU
            })]
          }), !aU && (0, Dp.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Dp.jsx)("div", {
              className: "AccountSettingsLabel",
              children: cU(JU ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, Dp.jsx)(Fp.b, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, Kp.h)(bU) && (0, Dp.jsxs)(Dp.Fragment, {
              children: [(0, Dp.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, Dp.jsx)(Kp.d, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, Dp.jsx)(dE, {})]
          }), aU && (0, Dp.jsx)(dE, {}), null !== NU && (0, Dp.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Dp.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Dp.jsx)(Bp.g, {
                tierId: NU.tier
              })
            }), (0, Dp.jsx)(Ha, {})]
          }), !xU && MU && (0, Dp.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Dp.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Dp.jsx)(Bp.g, {
                tierId: WU.id
              })
            }), null !== zU && (0, Dp.jsx)(Np.c, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: zU,
              timeLeft: BU ? uU : void 0
            }), (0, Dp.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, Dp.jsxs)(Up.j, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, ha.v)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, Dp.jsx)(Bp.h, {}), cU(null !== zU ? "store:upgradeToHyperRank" : RU.getKey)]
              }), null !== zU && (0, Dp.jsx)(kp, {
                className: "AccountSettingsHyperRankProlong"
              }), ZU]
            }), (0, Dp.jsx)(ka.c, {
              ...KU
            })]
          }), xU && (0, Dp.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Dp.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, Dp.jsx)(Bp.g, {
                tierId: WU.id
              }), GU && (0, Dp.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", GU, ")"]
              })]
            }), YU && (0, Dp.jsx)(Ha, {}), MU && lU && (0, Dp.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, xp.Bc)(bU.superRankInfo) && (0, Dp.jsx)(qa, {
                subscribable: WU.id === zp.e.id,
                days: qU.product.days,
                price: qU.price,
                buying: FU,
                onBuyDays: () => {
                  IU(qU.id, "accountSettings")
                }
              }), ZU]
            }), PU && (0, Dp.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: cU(PU)
            }), (0, Dp.jsx)(ka.c, {
              ...KU
            })]
          }), (0, Dp.jsx)(sa.b, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, Dp.jsx)(ia, {}), (0, Dp.jsx)(ya, {}), (0, Dp.jsx)(Ia, {}), sU.featureFlags.useSocialFeatures && (0, Dp.jsx)(nE, {})]
        })]
      })
    }));
    var KE = aU(5138),
      VE = aU(40185),
      bE = aU(6170),
      CE = aU(1628),
      rE = aU(1996),
      TE = aU(2820),
      fE = aU(14005),
      WE = aU(40200);

    function qE() {
      const {
        t: UU
      } = (0, hU.J)();
      return (0, TE.l)("localPlayerAlive") ? (0, Dp.jsx)(fE.d, {
        icon: "camera-alt",
        title: UU("screenshotMode:title"),
        sub: UU("screenshotMode:entrySub"),
        onClick: WE.f
      }) : null
    }
    var lE = aU(40206),
      RE = aU(40215);
    const FE = [.8, .9, 1, 1.1, 1.25];

    function PE(UU, pU) {
      if (null !== UU && "site" !== UU) return pU("disableChat" === UU ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    async function IE(UU) {
      if ("topRight" === UU) {
        const UU = Sp.NotificationProvider.showPromptPopup({
          title: "hudInfo:topRightPopupTitle",
          subtitle: "hudInfo:topRightNote",
          confirmText: "hudInfo:topRightPopupConfirm",
          confirmTooltip: "",
          cancelText: "general:cancel",
          cancelTooltip: "",
          unlockPointerKey: "hudInfoTopRightPopup"
        });
        if (!0 !== await UU.getResult()) return
      }
      nU.e.setClientEscMenuOptions({
        hudInfoPosition: UU
      })
    }
    const ZE = (0, EU.memo)((function(UU) {
      let {
        inGame: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: EU
      } = (0, hU.J)(), {
        clientEscMenuOptions: cU,
        showDebugOverlay: XU,
        isTouchScreen: dU
      } = (0, nU.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), DU = (0, HU.h)("hideCoordinates"), vU = (0, Ip.i)(), AU = (0, RE.e)(cU, dU);
      let MU = "settingsMenu:showCoordinates",
        KU = "settingsMenu:showChunkCoordinates";

      function VU(UU) {
        const pU = new Intl.DisplayNames([UU], {
          type: "language"
        }).of(UU);
        return pU.charAt(0).toUpperCase() + pU.slice(1)
      }
      return DU && (MU = "settingsMenu:showCoordinatesHidden", KU = "settingsMenu:showChunkCoordinatesHidden"), (0, Dp.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [pU && (0, KE.d)() && (0, Dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Dp.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: aU("settingsMenu:inviteLink")
          }), (0, Dp.jsx)(VE.f, {})]
        }), (0, Dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Dp.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: aU("settingsMenu:language")
          }), (0, Dp.jsx)(bE.d, {
            options: Object.entries(hU.m).map((UU => {
              let [pU, aU] = UU;
              return {
                label: (0, Dp.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, Dp.jsx)("img", {
                    src: aU.flagImg,
                    alt: "flag"
                  }), (0, Dp.jsxs)("span", {
                    children: [VU(pU), " ", (0, Dp.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", pU, ")"]
                    })]
                  })]
                }),
                value: pU
              }
            })),
            value: EU.code,
            onChange: UU => {
              CE.f.get().setCurrentLanguage(UU.value)
            }
          })]
        }), (0, Dp.jsx)(Hp.c, {
          label: aU("settingsMenu:uiSize"),
          options: FE.map((UU => ({
            value: String(UU),
            label: `${Math.round(100*UU)}%`
          }))),
          value: String(cU.uiSize),
          onChange: UU => {
            nU.e.setClientEscMenuOptions({
              uiSize: Number(UU)
            })
          },
          circleInfoText: aU("settingsMenu:uiSizeInfo")
        }), pU && dU && (0, lE.c)() && (0, Dp.jsx)(qE, {}), !(0, sU.isMobileApp)() && (0, rE.l)() && sU.featureFlags.useForceRotateForceFullscreenOverlay && (0, Dp.jsx)(Hp.b, {
          label: aU("settingsMenu:disableFullscreenMode"),
          checked: cU.disableFullscreen,
          onClick: UU => {
            nU.e.setClientEscMenuOptions({
              disableFullscreen: UU
            })
          }
        }), (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Dp.jsx)(Hp.b, {
            label: aU(MU),
            checked: cU.showCoordinates,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                showCoordinates: UU
              })
            },
            disabled: DU
          }), (0, Dp.jsx)(Hp.b, {
            label: aU(KU),
            checked: cU.showChunkCoordinates,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                showChunkCoordinates: UU
              })
            },
            disabled: DU
          }), (0, Dp.jsx)(Hp.b, {
            label: aU("settingsMenu:showFps"),
            checked: cU.showFPS,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                showFPS: UU
              })
            }
          }), cU.experimentalNewHud && (0, Dp.jsx)(Hp.c, {
            label: aU("hudInfo:position"),
            options: bU.Qb.filter((UU => (0, RE.c)(UU, dU))).map((UU => ({
              value: UU,
              label: aU(`hudInfo:${UU}`)
            }))),
            value: AU,
            onChange: UU => {
              IE(UU)
            },
            circleInfoText: aU("hudInfo:positionInfo"),
            note: "topRight" === AU ? aU("hudInfo:topRightNote") : void 0
          }), "site" !== vU && (0, Dp.jsx)(Hp.b, {
            label: aU("settingsMenu:showChat"),
            checked: null === vU && cU.showChat,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                showChat: UU
              })
            },
            disabled: null !== vU,
            note: PE(vU, aU)
          }), (0, Dp.jsx)(Hp.b, {
            label: aU("settingsMenu:showDebugOverlay"),
            checked: XU,
            onClick: UU => {
              nU.e.set({
                showDebugOverlay: UU
              })
            }
          }), (0, Dp.jsx)(Hp.b, {
            label: aU("settingsMenu:showNewItemIndicator"),
            checked: cU.showNewItemIndicator,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                showNewItemIndicator: UU
              })
            }
          }), (0, Dp.jsx)(Hp.b, {
            label: aU("settingsMenu:showTeamSymbols"),
            checked: cU.showTeamSymbols,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                showTeamSymbols: UU
              })
            },
            circleInfoText: aU("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, Dp.jsx)(Hp.b, {
          label: aU("settingsMenu:legacyNavigationBar"),
          checked: cU.legacyNavigationBar,
          onClick: UU => {
            nU.e.setClientEscMenuOptions({
              legacyNavigationBar: UU
            })
          },
          circleInfoText: aU("settingsMenu:legacyNavigationBarInfo")
        }), (0, Dp.jsx)(Hp.b, {
          label: aU("newHud:setting"),
          checked: cU.experimentalNewHud,
          onClick: UU => {
            nU.e.setClientEscMenuOptions({
              experimentalNewHud: UU
            }), (0, LU.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: UU ? "on" : "off"
            })
          },
          circleInfoText: aU("newHud:settingInfo")
        })]
      })
    }));

    function xE(UU) {
      return `${Math.round(100*UU)}%`
    }
    const zE = (0, EU.memo)((function() {
      const {
        t: UU
      } = (0, hU.J)(), {
        soundVolume: pU,
        musicVolume: aU,
        clientEscMenuOptions: EU
      } = (0, nU.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, Dp.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Dp.jsx)(Hp.f, {
            name: UU("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: aU,
            onChange: UU => {
              nU.e.set({
                musicVolume: Math.round(100 * UU) / 100
              })
            },
            format: xE
          }), (0, Dp.jsx)(Hp.f, {
            name: UU("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: pU,
            onChange: UU => {
              nU.e.set({
                soundVolume: Math.round(100 * UU) / 100
              })
            },
            format: xE
          })]
        }), (0, Dp.jsx)(Hp.b, {
          label: UU("settingsMenu:showSoundDirections"),
          checked: EU.showSoundDirections,
          onClick: UU => {
            nU.e.setClientEscMenuOptions({
              showSoundDirections: UU
            })
          },
          circleInfoText: UU("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var BE = aU(1161),
      uE = aU(3406),
      YE = aU(3399);
    const NE = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function LE() {
      const {
        t: UU
      } = (0, hU.J)(), pU = (0, UE.b)(), {
        mobilePushNotificationsCanAsk: aU
      } = (0, nU.o)(["mobilePushNotificationsCanAsk"]), [cU, XU] = (0, EU.useState)(null), [dU, HU] = (0, EU.useState)(!1), [sU, DU] = (0, EU.useState)(null), [vU, AU] = (0, EU.useState)(!1), MU = (0, EU.useCallback)((() => {
        (0, uE.c)().then((UU => {
          pU.current && (XU(UU), HU(!1))
        })).catch((UU => {
          console.error("Failed to load push notification targets:", UU), pU.current && HU(!0)
        }))
      }), [pU]), KU = (0, EU.useCallback)((() => {
        (0, YE.g)().then((UU => {
          pU.current && DU((() => UU))
        }))
      }), [pU]);
      (0, EU.useEffect)((() => {
        MU()
      }), [MU]), (0, EU.useEffect)((() => {
        KU()
      }), [KU, aU]), (0, VU.c)(uE.i, MU);
      const bU = null === cU ? [] : Object.keys(NE).filter((UU => cU[UU] > 0));
      return (0, Dp.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, Dp.jsx)("div", {
          className: "SliderText",
          children: UU("notificationSettings:pushNotifications")
        }), null === cU && dU && (0, Dp.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: UU("notificationSettings:pushTargetsLoadFailed")
        }), null !== cU && 0 === bU.length && (0, Dp.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: UU("notificationSettings:pushTargetsNone")
        }), bU.length > 0 && (0, Dp.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: bU.map((pU => {
            var aU;
            return (0, Dp.jsx)("li", {
              children: UU(NE[pU], {
                count: null !== (aU = null === cU || void 0 === cU ? void 0 : cU[pU]) && void 0 !== aU ? aU : 0
              })
            }, pU)
          }))
        }), null !== sU && (0, Dp.jsx)(Up.c, {
          className: "PushNotificationSettingsButton",
          loading: vU,
          onClick: () => {
            AU(!0), sU().catch((UU => {
              console.error("Failed to turn on push notifications:", UU)
            })).finally((() => {
              pU.current && (AU(!1), KU())
            }))
          },
          children: UU("notificationSettings:pushTurnOn")
        })]
      })
    }
    var GE = aU(5399),
      SE = aU(3377),
      iE = aU(2265);
    async function jE() {
      return "dailyDropReminderAsked_" + (await Mp.userContextManager.getCurrentUserContext()).whamm
    }

    function eE(UU) {
      return QE(UU).catch((UU => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", UU), null)))
    }
    async function QE(UU) {
      if (UU.remindersOn || (0, nU.h)(nU.e.get("gameState"))) return null;
      const pU = await jE();
      if (null !== lU.g.getItem(pU)) return null;
      const [aU, EU] = await Promise.all([(0, YE.g)().catch((UU => (console.error("Couldn't tell whether this device can take push notifications:", UU), null))), (0, uE.c)().then((UU => UU.app + UU.browser + UU.msnPlay > 0), (UU => (console.error("Couldn't tell where push notifications reach this account:", UU), !0)))]);
      return null !== aU || EU ? null !== aU && ((0, SE.d)() || (0, YE.j)()) ? null : {
        askedKey: pU,
        requester: aU
      } : null
    }

    function tE(UU, pU) {
      lU.g.setItem(UU.askedKey, !0), (0, YE.l)(), (0, GE.n)("daily_drop.remind", pU ? "yes" : "no"), pU && JE(UU.requester)
    }
    async function JE(UU) {
      const pU = (0, GE.p)({
          remindersOn: !0
        }),
        aU = null === UU ? Promise.resolve() : UU(),
        [EU, cU] = await Promise.allSettled([pU, aU]);
      "rejected" === EU.status && console.error("Failed to turn on Lucky Skin Block reminders:", EU.reason), "rejected" === cU.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", cU.reason), "rejected" !== EU.status && "rejected" !== cU.status || iE.k.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    async function yE(UU) {
      let pU = null;
      try {
        const aU = await jE();
        null === UU || UU.remindersOn || null !== lU.g.getItem(aU) || (pU = aU)
      } catch (EU) {
        console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", EU)
      }
      if (null === pU) return void await (0, SE.k)("dailyDrop");
      const aU = pU;
      await (0, SE.k)("dailyDrop", {
        copy: {
          title: "mobilePushNotifications:optInTitle",
          subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
        },
        onAllow: () => {
          lU.g.setItem(aU, !0), JE(null)
        }
      })
    }
    const kE = {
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
      oE = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function gE(UU) {
      let {
        setting: pU,
        value: aU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)(), XU = (0, UE.b)(), [dU, HU] = (0, EU.useState)(null), [sU, DU] = (0, EU.useState)(!1), [vU, AU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        "remindersOn" === pU && (0, YE.g)().then((UU => {
          XU.current && AU((() => UU))
        }), (UU => {
          console.error("Couldn't tell whether this device can take push notifications:", UU)
        }))
      }), [pU, XU]), (0, Dp.jsx)(Hp.b, {
        className: Wa()({
          DailyDropSettingFailed: sU
        }),
        label: cU(oE[pU].label),
        checked: null !== dU && void 0 !== dU ? dU : aU,
        note: sU ? cU("dailyDrop:settingFailed") : void 0,
        onClick: UU => {
          null === dU && (HU(UU), DU(!1), UU && null !== vU && vU().catch((UU => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", UU)
          })), (0, GE.n)("daily_drop.setting", `${oE[pU].reportAs}_${UU?"on":"off"}`), "remindersOn" === pU && jE().then((UU => {
            lU.g.setItem(UU, !0)
          }), (UU => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", UU)
          })), (0, GE.p)("hidden" === pU ? {
            hidden: UU
          } : {
            remindersOn: UU
          }).catch((UU => {
            console.error(`Failed to save the Lucky Skin Block's ${pU} setting:`, UU), XU.current && DU(!0)
          })).finally((() => {
            XU.current && HU(null)
          })))
        }
      })
    }
    const mE = (0, EU.memo)((function() {
      const {
        t: UU
      } = (0, hU.J)(), {
        clientEscMenuOptions: pU
      } = (0, nU.o)(["clientEscMenuOptions"]), {
        userContext: aU
      } = (0, XU.d)(), EU = aU.dailyDrop;
      return (0, Dp.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [sU.featureFlags.useSocialFeatures && (0, Dp.jsx)(Hp.c, {
          label: UU("notificationSettings:friendRequests"),
          options: BE.e.map((pU => ({
            value: pU,
            label: UU(kE[pU].label)
          }))),
          value: pU.friendRequestNotifications,
          onChange: UU => {
            nU.e.setClientEscMenuOptions({
              friendRequestNotifications: UU
            })
          },
          circleInfoText: (0, Dp.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: BE.e.map((pU => (0, Dp.jsxs)("div", {
              children: [(0, Dp.jsx)("b", {
                children: UU(kE[pU].label)
              }), ": ", UU(kE[pU].info)]
            }, pU)))
          })
        }), sU.featureFlags.useSocialFeatures && (0, Dp.jsx)(Hp.b, {
          label: UU("settingsMenu:showFriendOnlineToasts"),
          checked: pU.showFriendOnlineToasts,
          onClick: UU => {
            nU.e.setClientEscMenuOptions({
              showFriendOnlineToasts: UU
            })
          }
        }), null !== EU && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)(gE, {
            setting: "remindersOn",
            value: EU.remindersOn
          }), (0, Dp.jsx)(gE, {
            setting: "hidden",
            value: EU.hidden
          })]
        }), (0, Dp.jsx)(LE, {})]
      })
    }));
    var wE = aU(951),
      OE = aU(1041),
      Uc = aU(1111),
      pc = aU(11270),
      ac = aU(6593),
      Ec = aU(31),
      cc = aU(1193),
      Xc = aU(1215),
      dc = aU(1199);

    function Hc(UU, pU, aU) {
      return UU ? pU ? ["portrait", "landscape"] : ["portrait"] : aU ? ["landscape", "portrait"] : ["landscape"]
    }

    function sc(UU) {
      return "portrait" === UU ? "cameraFOVPortrait" : "cameraFOV"
    }

    function hc() {
      const {
        t: UU
      } = (0, hU.J)(), {
        clientEscMenuOptions: pU
      } = (0, nU.o)(["clientEscMenuOptions"]), aU = (0, dc.m)(cc.s), cU = (0, EU.useRef)({
        landscape: !1,
        portrait: !1
      });
      cU.current.landscape ||= (0, Xc.c)(), cU.current.portrait ||= (0, Xc.g)();
      const XU = Hc(aU, cU.current.landscape, cU.current.portrait);
      return (0, Dp.jsx)(Dp.Fragment, {
        children: XU.map((aU => {
          const EU = sc(aU),
            cU = "portrait" === aU || XU.length > 1,
            dU = UU("portrait" === aU ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Dp.jsx)(Hp.f, {
            name: cU ? `${UU("settingsMenu:fieldOfView")} (${dU})` : UU("settingsMenu:fieldOfView"),
            min: cc.k,
            max: cc.h,
            step: 1,
            initValue: pU[EU],
            onChange: UU => {
              nU.e.setClientEscMenuOptions("cameraFOVPortrait" === EU ? {
                cameraFOVPortrait: UU
              } : {
                cameraFOV: UU
              })
            }
          }, aU)
        }))
      })
    }

    function Dc(UU, pU) {
      return UU && !pU
    }

    function vc(UU, pU, aU, EU, cU, XU) {
      return XU ? {
        translationKey: "ios27WebGpuPause:graphicsLabel",
        checked: !1,
        disabled: !0
      } : Dc(aU, EU) && !0 === pU ? {
        translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
        checked: !0,
        disabled: !0
      } : {
        translationKey: !1 !== pU ? "settingsMenu:newWebGpu" : cU ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
        checked: UU && !1 !== pU,
        disabled: !0 !== pU
      }
    }
    var Ac = aU(7088),
      nc = aU(40223);

    function Mc() {
      var UU;
      const {
        t: pU
      } = (0, hU.J)(), {
        clientEscMenuOptions: aU
      } = (0, nU.o)(["clientEscMenuOptions"]), [cU, XU] = (0, EU.useState)(!1), [dU, HU] = (0, EU.useState)(!1), sU = () => {
        XU((0, nc.B)()), HU((0, Ac.g)("pixelScale"))
      };
      (0, EU.useEffect)((() => (sU(), (0, nc.K)(sU))), []), (0, VU.c)("appManagerUpdated|clientEscMenuOptions", sU);
      const DU = aU.pixelSmoothing && (dU || cU) ? (0, Dp.jsx)(Kc, {
        on: !dU
      }) : null;
      return (0, Dp.jsx)(Hp.f, {
        name: pU("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (UU = aU.pixelScale) && void 0 !== UU ? UU : 1,
        onChange: UU => {
          const pU = UU !== nU.e.get("clientEscMenuOptions").pixelScale || (0, nc.A)();
          pU && (0, Ac.i)("pixelScale"), nU.e.setClientEscMenuOptions({
            pixelScale: UU
          }), pU && (0, nc.f)()
        },
        circleInfoText: pU("settingsMenu:pixelScaleInfo"),
        note: cU ? pU("settingsMenu:pixelScaleLowered") : void 0,
        format: UU => `${UU}x`,
        labelAction: DU
      })
    }

    function Kc(UU) {
      let {
        on: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)();
      return (0, Dp.jsx)(Up.V, {
        ariaLabel: aU("settingsMenu:pixelScaleAutoLabel"),
        active: pU,
        pressed: pU,
        onClick: () => {
          pU ? (0, Ac.i)("pixelScale") : ((0, Ac.e)("pixelScale"), nU.e.setClientEscMenuOptions({
            pixelScale: (0, sU.getDeviceDefaultPixelScale)()
          })), (0, nc.f)()
        },
        children: aU("settingsMenu:pixelScaleAuto")
      })
    }
    var Vc = aU(40243),
      bc = aU(40249),
      Cc = aU(40254);

    function rc(UU) {
      var pU, aU, cU;
      let {
        minChunkAddDist: XU,
        getValue: dU,
        onChange: DU,
        setApplySettingsCallback: vU
      } = UU;
      const {
        t: AU
      } = (0, hU.J)(), {
        clientEscMenuOptions: MU
      } = (0, nU.o)(["clientEscMenuOptions", "showDistantNametags"]), [, KU] = (0, EU.useReducer)((UU => UU + 1), 0);
      (0, VU.c)("updatedChunkLoadDist", KU);
      const rU = (0, EU.useRef)(MU.antiAliasing),
        fU = (0, EU.useRef)(MU.useWebGpu),
        [WU, qU] = (0, EU.useState)(null),
        [RU, FU] = (0, EU.useState)(!1),
        [PU, IU] = (0, EU.useState)((() => (0, ac.i)(sU.featureFlags.settings.canUseShaderPacks))),
        [ZU] = (0, EU.useState)((() => nU.e.isWebGpuDefaultOff())),
        [xU] = (0, EU.useState)(OE.i),
        [YU] = (0, EU.useState)(Uc.h),
        [NU] = (0, EU.useState)((() => !0 === lU.g.getItem(bU.Nc)));
      (0, EU.useEffect)((() => {
        let UU = !1;
        return (0, sU.hasUsableWebGpuAdapter)().then((async pU => {
          const aU = !pU && await (0, Cc.g)();
          UU || (qU(pU || aU), FU(aU))
        })), (0, ac.o)(sU.featureFlags.settings.canUseShaderPacks) && (0, pc.e)().then((async pU => {
          const aU = null !== pU && await Tc(pU);
          UU || IU(aU)
        })), () => {
          UU = !0
        }
      }), []);
      const LU = (!(PU && !NU) || !RU) && WU,
        GU = vc(MU.useWebGpu, LU, PU, ZU, xU, YU),
        SU = (0, HU.h)("lightingOverride"),
        iU = !(0, CU.I)(SU);
      let jU = "settingsMenu:enableLighting";
      iU && (jU = SU ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const eU = UU => {
          var pU, aU;
          const EU = null !== (pU = UU.antiAliasing) && void 0 !== pU ? pU : MU.antiAliasing,
            cU = null !== (aU = UU.useWebGpu) && void 0 !== aU ? aU : MU.useWebGpu,
            XU = EU !== rU.current || cU !== fU.current;
          vU(XU ? Hp.h : null)
        },
        QU = (0, HU.h)("fogChunkDistanceOverride"),
        tU = (0, HU.h)("fogBlockDistanceOverride"),
        JU = !(0, CU.I)(QU) || !(0, CU.I)(tU),
        yU = JU ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [kU, oU] = (0, TU.b)(XU),
        [gU, mU] = (0, bc.d)(XU),
        wU = AU("settingsMenu:chunkLoadDistanceDeviceLimit"),
        OU = Math.min(null !== (pU = dU("chunkHorizAddDist")) && void 0 !== pU ? pU : XU[0], gU),
        [Up] = (0, EU.useState)((() => zU("chunkHorizAddDist"))),
        [pp] = (0, EU.useState)((() => zU("chunkVertAddDist"))),
        ap = !JU && uU(MU, OU);
      return (0, Dp.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Dp.jsx)(Hp.f, {
            name: AU("settingsMenu:horizontalChunkLoadDistance"),
            min: XU[0],
            max: kU,
            selectableMax: gU,
            cappedNote: wU,
            cappedNoteOnPush: !0,
            formatLabel: BU(gU, Up, XU),
            step: 1,
            initValue: OU,
            onChange: UU => {
              !0 === dU("showFog") && UU < dU("fogChunkDistance") && DU("fogChunkDistance", UU), DU("chunkHorizAddDist", UU, Up.toSave(UU, gU, XU)), Ec.n.Ov("updatedChunkLoadDist")
            },
            circleInfoText: AU("settingsMenu:chunkLoadDistanceInfo")
          }), (0, Dp.jsx)(Hp.f, {
            name: AU("settingsMenu:verticalChunkLoadDistance"),
            min: XU[1],
            max: oU,
            selectableMax: mU,
            cappedNote: wU,
            cappedNoteOnPush: !0,
            formatLabel: BU(mU, pp, XU),
            step: 1,
            initValue: Math.min(null !== (aU = dU("chunkVertAddDist")) && void 0 !== aU ? aU : XU[1], mU),
            onChange: UU => {
              DU("chunkVertAddDist", UU, pp.toSave(UU, mU, XU)), Ec.n.Ov("updatedChunkLoadDist")
            },
            circleInfoText: AU("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Dp.jsx)(Hp.b, {
            label: AU(yU),
            checked: MU.showFog,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                showFog: UU
              })
            },
            disabled: JU,
            className: Wa()({
              SettingBoxWarning: ap
            })
          }), (0, Dp.jsx)(Hp.f, {
            name: AU("settingsMenu:fogChunkDistance"),
            min: XU[0],
            max: wE.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (cU = MU.fogChunkDistance) && void 0 !== cU ? cU : XU[0],
            onChange: UU => {
              nU.e.setClientEscMenuOptions({
                fogChunkDistance: UU
              }), Ec.n.Ov("fogChunkDistanceChanged", UU)
            },
            circleInfoText: AU("settingsMenu:fogChunkDistanceInfo"),
            disabled: JU || !1 === dU("showFog"),
            className: Wa()({
              SettingBoxWarning: ap
            })
          }), ap && (0, Dp.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: AU("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Dp.jsx)(hc, {}), (0, Dp.jsx)(Mc, {})]
        }), (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Dp.jsx)(Hp.b, {
            label: AU("settingsMenu:chunkFadeIn"),
            checked: MU.chunkFadeIn,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                chunkFadeIn: UU
              })
            },
            circleInfoText: AU("settingsMenu:chunkFadeInInfo")
          }), sp.devTools.supports("chunkBorders") && (0, Dp.jsx)(Hp.b, {
            label: AU("settingsMenu:showChunkBorders"),
            checked: MU.showChunkBorders,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                showChunkBorders: UU
              })
            },
            circleInfoText: AU("settingsMenu:showChunkBordersInfo")
          }), (0, Dp.jsx)(Hp.b, {
            label: AU(jU),
            checked: MU.enableLighting,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                enableLighting: UU
              })
            },
            disabled: iU
          }), (0, Dp.jsx)(Hp.b, {
            label: AU("settingsMenu:disableViewBobbing"),
            checked: MU.disableBobbing,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                disableBobbing: UU
              })
            },
            circleInfoText: AU("settingsMenu:disableViewBobbingInfo")
          }), (0, Dp.jsx)(Hp.b, {
            label: AU("settingsMenu:antiAliasing"),
            checked: MU.antiAliasing,
            onClick: UU => {
              eU({
                antiAliasing: UU
              }), (0, Ac.i)("antiAliasing"), nU.e.setClientEscMenuOptions({
                antiAliasing: UU
              })
            },
            circleInfoText: AU("settingsMenu:antiAliasingInfo")
          }), (0, Dp.jsx)(Hp.b, {
            label: AU("settingsMenu:pixelSmoothing"),
            checked: MU.pixelSmoothing,
            onClick: UU => {
              nU.e.setClientEscMenuOptions({
                pixelSmoothing: UU
              })
            },
            circleInfoText: AU("settingsMenu:pixelSmoothingInfo")
          }), (0, Dp.jsx)(Hp.b, {
            label: AU("settingsMenu:distantNametags"),
            checked: (0, Vc.d)(),
            onClick: UU => {
              nU.e.set({
                showDistantNametags: UU
              })
            },
            circleInfoText: AU("settingsMenu:distantNametagsInfo")
          }), (0, Dp.jsx)(Hp.b, {
            label: AU(GU.translationKey),
            checked: GU.checked,
            onClick: UU => {
              eU({
                useWebGpu: UU
              }), nU.e.setWebGpuSettingByToggle(UU)
            },
            circleInfoText: AU("settingsMenu:newWebGpuInfo"),
            disabled: GU.disabled
          })]
        })]
      })
    }
    async function Tc(UU) {
      const [{
        isShaderPackActive: pU
      }, {
        loadPageShaderPackCompiler: EU
      }] = await Promise.all([aU.e(209).then((() => aU(11263))), Promise.all([aU.e(107), aU.e(205), aU.e(208)]).then((() => aU(11217)))]);
      return pU(UU, await EU())
    }
    var fc = aU(13986),
      Wc = aU(40258),
      qc = aU(13997),
      lc = aU(14009),
      Rc = aU(40265);
    const Fc = {
        color: 16777215,
        name: "white"
      },
      Pc = {
        color: 0,
        name: "black"
      },
      Ic = [Fc, {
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
      }, Pc],
      Zc = [Pc, Fc];

    function xc(UU) {
      return `${UU} px`
    }

    function zc(UU) {
      return `${UU}%`
    }

    function Bc(UU) {
      let {
        settings: pU,
        onChange: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), cU = (UU, EU) => {
        aU((0, Rc.y)(pU, UU, EU))
      }, XU = function(UU, aU) {
        let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xc;
        const {
          min: XU,
          max: dU,
          step: HU
        } = Rc.e[UU];
        return (0, Dp.jsx)(Hp.f, {
          name: aU,
          min: XU,
          max: dU,
          step: HU,
          initValue: pU[UU],
          format: EU,
          onChange: pU => {
            cU(UU, pU)
          }
        }, UU)
      }, dU = (UU, aU, XU) => (0, Dp.jsx)(lc.e, {
        label: UU,
        value: (0, Rc.m)(pU[aU]),
        swatches: XU.map((UU => {
          let {
            color: pU,
            name: aU
          } = UU;
          return {
            colour: (0, Rc.m)(pU),
            label: EU(`crosshairSettings:color_${aU}`)
          }
        })),
        customLabel: EU("crosshairSettings:customColor"),
        onChange: UU => {
          const pU = (0, Rc.t)(UU);
          null !== pU && cU(aU, pU)
        }
      }), HU = ["lines", "dot", "circle"].filter((UU => pU[UU])), sU = (UU, aU, EU) => (0, Dp.jsx)(Hp.b, {
        label: aU,
        checked: pU[UU],
        disabled: 1 === HU.length && HU[0] === UU,
        circleInfoText: EU,
        onClick: pU => {
          cU(UU, pU)
        }
      }, UU), DU = "shapes" === pU.style;
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [(0, Dp.jsx)(Hp.c, {
          label: EU("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: EU("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: EU("crosshairSettings:styleShapes")
          }],
          value: pU.style,
          onChange: UU => {
            cU("style", UU)
          }
        }), dU(EU("crosshairSettings:color"), "color", Ic), XU("opacity", EU("crosshairSettings:opacity"), zc), !DU && XU("size", EU("crosshairSettings:size"), zc), DU && (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [sU("lines", EU("crosshairSettings:lines")), pU.lines && XU("lineLength", EU("crosshairSettings:lineLength")), pU.lines && XU("lineThickness", EU("crosshairSettings:lineThickness")), pU.lines && XU("gap", EU("crosshairSettings:gap")), pU.lines && sU("tStyle", EU("crosshairSettings:tStyle"))]
        }), DU && (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [sU("dot", EU("crosshairSettings:dot")), pU.dot && XU("dotSize", EU("crosshairSettings:dotSize"))]
        }), DU && (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [sU("circle", EU("crosshairSettings:circle")), pU.circle && XU("circleRadius", EU("crosshairSettings:circleRadius")), pU.circle && XU("circleThickness", EU("crosshairSettings:circleThickness"))]
        }), (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [XU("outline", EU("crosshairSettings:outline"), (UU => UU > 0 ? xc(UU) : EU("crosshairSettings:off"))), pU.outline > 0 && dU(EU("crosshairSettings:outlineColor"), "outlineColor", Zc)]
        }), sU("growOnClick", EU("crosshairSettings:growOnClick")), DU && sU("forGuns", EU("crosshairSettings:forGuns"), EU("crosshairSettings:forGunsInfo"))]
      })
    }
    var uc = aU(1673),
      Yc = aU(8192),
      Nc = aU(8305),
      Lc = aU(8343),
      Gc = aU(8355);
    const Sc = ["sky", "grass", "stone", "sand", "snow", "night"],
      ic = "4rem";

    function jc(UU) {
      return {
        backgroundImage: `url(${UU})`,
        backgroundSize: `${ic} ${ic}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function ec(UU) {
      return {
        ...(() => {
          switch (UU) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return jc(Yc);
            case "stone":
              return jc(Nc);
            case "sand":
              return jc(Lc);
            case "snow":
              return jc(Gc);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Qc(UU) {
      return Object.freeze({
        ...Rc.g,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...UU
      })
    }
    const tc = [{
        id: "default",
        settings: Rc.g
      }, {
        id: "cross",
        settings: Qc({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Qc({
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
        settings: Qc({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Qc({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Qc({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Qc({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Qc({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      Jc = ["growOnClick", "forGuns"];

    function yc(UU, pU) {
      return {
        ...pU.settings,
        growOnClick: UU.growOnClick,
        forGuns: UU.forGuns
      }
    }

    function kc(UU) {
      var pU;
      return null !== (pU = tc.find((pU => (0, Rc.u)(pU.settings, UU, Jc)))) && void 0 !== pU ? pU : null
    }
    var oc = aU(40270);

    function gc(UU) {
      let {
        label: pU,
        selected: aU,
        onClick: EU,
        className: cU,
        style: XU,
        children: dU
      } = UU;
      return (0, Dp.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": aU,
        title: pU,
        "aria-label": pU,
        "data-pad-focusable": !0,
        className: Wa()("CrosshairBackdropSwatch", cU, {
          Selected: aU
        }),
        style: XU,
        onClick: EU,
        children: dU
      })
    }

    function mc(UU) {
      let {
        backdrop: pU,
        onChange: aU,
        game: EU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)();
      return (0, Dp.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": cU("crosshairSettings:background"),
        children: [EU && (0, Dp.jsx)(gc, {
          label: cU("crosshairSettings:bg_game"),
          selected: EU.selected,
          onClick: EU.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Dp.jsx)(Ep.d, {
            name: "cube"
          })
        }), Sc.map((UU => (0, Dp.jsx)(gc, {
          label: cU(`crosshairSettings:bg_${UU}`),
          selected: !(null !== EU && void 0 !== EU && EU.selected) && UU === pU,
          style: ec(UU),
          onClick: () => {
            aU(UU)
          }
        }, UU)))]
      })
    }

    function wc(UU) {
      let {
        settings: pU,
        touch: aU,
        backdrop: EU,
        onChange: cU
      } = UU;
      const {
        t: XU
      } = (0, hU.J)(), dU = kc(pU);
      return (0, Dp.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": XU("crosshairSettings:presets"),
        children: tc.map((UU => {
          const HU = (null === dU || void 0 === dU ? void 0 : dU.id) === UU.id;
          return (0, Dp.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": HU,
            "data-pad-focusable": !0,
            className: Wa()("CrosshairPreset", {
              Selected: HU
            }),
            onClick: () => {
              cU(yc(pU, UU))
            },
            children: [(0, Dp.jsx)("div", {
              className: "CrosshairPresetStage",
              style: ec(EU),
              children: (0, Dp.jsx)(oc.c, {
                settings: UU.settings,
                touch: aU,
                inPreview: !0
              })
            }), (0, Dp.jsx)("div", {
              className: "CrosshairPresetName",
              children: XU(`crosshairSettings:preset_${UU.id}`)
            })]
          }, UU.id)
        }))
      })
    }
    var Oc = aU(2354);

    function UX(UU, pU) {
      const [aU, cU] = (0, EU.useState)(!1), XU = () => {
        cU(!1)
      }, [dU, HU] = (0, EU.useState)(!1), sU = (0, EU.useRef)({
        growOnClick: UU.growOnClick,
        forGuns: UU.forGuns
      });
      (0, EU.useEffect)((() => {
        const pU = sU.current;
        sU.current = {
          growOnClick: UU.growOnClick,
          forGuns: UU.forGuns
        }, (UU.growOnClick && !pU.growOnClick || UU.forGuns && !pU.forGuns) && HU(!0)
      }), [UU.growOnClick, UU.forGuns]), (0, EU.useEffect)((() => {
        if (!dU) return;
        const UU = setTimeout((() => {
          HU(!1)
        }), 600);
        return () => {
          clearTimeout(UU)
        }
      }), [dU]);
      const hU = aU || dU;
      return {
        view: {
          pressed: hU,
          spread: hU && UU.forGuns && !UU.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: UU => {
            !UU.target.closest(pU) && (0, Oc.e)(UU.currentTarget, UU.pointerId) && cU(!0)
          },
          onPointerUp: XU,
          onPointerCancel: XU,
          onLostPointerCapture: XU
        }
      }
    }

    function pX(UU) {
      let {
        settings: pU,
        touch: aU,
        backdrop: EU,
        className: cU,
        children: XU,
        label: dU
      } = UU;
      const HU = UX(pU, ".CrosshairStageControls");
      return (0, Dp.jsxs)(la.e, {
        level: 2,
        className: Wa()("CrosshairStage", cU),
        style: ec(EU),
        ...HU.handlers,
        children: [(0, Dp.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": dU,
          children: (0, Dp.jsx)(oc.c, {
            settings: pU,
            touch: aU,
            inPreview: !0,
            ...HU.view
          })
        }), XU]
      })
    }
    var aX = aU(2016);
    const EX = "crosshairFullScreen";

    function cX(UU) {
      const pU = (0, EU.useRef)(UU);
      pU.current = UU, (0, EU.useEffect)((() => {
        window.history.pushState({
          ...window.history.state,
          [EX]: !0
        }, "");
        let UU = !1;
        const aU = () => {
          UU = !0, pU.current()
        };
        return window.addEventListener("popstate", aU), () => {
          var pU;
          window.removeEventListener("popstate", aU), !UU && null !== (pU = window.history.state) && void 0 !== pU && pU[EX] && window.history.back()
        }
      }), [])
    }

    function XX(UU) {
      let {
        settings: pU,
        touch: aU,
        backdrop: XU,
        onBackdrop: dU,
        inGame: HU,
        onChange: sU,
        onClose: DU
      } = UU;
      const {
        t: vU
      } = (0, hU.J)(), AU = (0, EU.useRef)(null);
      (0, uc.x)("popup", AU, DU), cX(DU);
      const MU = (0, EU.useRef)(DU);
      MU.current = DU, (0, EU.useEffect)((() => {
        function UU(UU) {
          "Escape" === UU.key && (UU.stopPropagation(), MU.current())
        }
        return window.addEventListener("keydown", UU, !0), () => {
          window.removeEventListener("keydown", UU, !0)
        }
      }), []);
      const KU = UX(pU, ".CrosshairFullScreenPanel"),
        [VU, bU] = (0, EU.useState)(!0),
        CU = VU && HU;
      (0, EU.useEffect)((() => {
        if (CU) return nU.e.set({
          crosshairGameView: !0
        }), () => {
          nU.e.set({
            crosshairGameView: !1
          })
        }
      }), [CU]);
      const [rU, TU] = (0, EU.useState)(!0);
      return (0, cU.createPortal)((0, Dp.jsxs)("div", {
        ref: AU,
        className: "CrosshairFullScreen",
        style: CU ? void 0 : ec(XU),
        ...KU.handlers,
        children: [(0, Dp.jsx)(oc.c, {
          settings: pU,
          touch: aU,
          inEditor: !0,
          ...KU.view
        }), (0, Dp.jsxs)(la.e, {
          level: 2,
          className: Wa()("CrosshairFullScreenPanel", {
            Collapsed: !rU
          }),
          children: [(0, Dp.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Dp.jsx)(mc, {
              backdrop: XU,
              onChange: UU => {
                bU(!1), dU(UU)
              },
              game: HU ? {
                selected: CU,
                onSelect: () => {
                  bU(!0)
                }
              } : void 0
            }), (0, Dp.jsx)(Up.V, {
              className: "CrosshairPanelToggle",
              ariaLabel: vU(rU ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                TU(!rU)
              },
              children: (0, Dp.jsx)(Ep.d, {
                name: rU ? "caret-up" : "pen"
              })
            }), (0, Dp.jsx)(Up.c, {
              className: "CrosshairFullScreenDone",
              onClick: DU,
              padDefaultFocus: !0,
              children: vU("crosshairSettings:done")
            })]
          }), rU && (0, Dp.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Dp.jsx)(wc, {
              settings: pU,
              touch: aU,
              backdrop: XU,
              onChange: sU
            }), (0, Dp.jsx)(Bc, {
              settings: pU,
              onChange: sU
            })]
          })]
        })]
      }), (0, aX.d)())
    }
    var dX = aU(5155),
      HX = aU(40283);

    function sX(UU) {
      let {
        settings: pU,
        onChange: aU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)(), XU = (0, HX.m)(pU), [dU, HU] = (0, dX.l)(), [sU, DU] = (0, EU.useState)(!1), vU = (0, EU.useRef)(null), [AU, nU] = (0, dX.l)(), [MU, KU] = (0, EU.useState)(!1);
      return (0, Dp.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, Dp.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, Dp.jsxs)(Up.V, {
            className: Wa()("CrosshairCopy", {
              ActiveSecondaryButton: dU
            }),
            onClick: () => {
              (0, dX.j)(XU, {
                useShareSheet: !1,
                onOutcome: UU => {
                  DU("failed" === UU), "copied" === UU && HU()
                }
              })
            },
            children: [(0, Dp.jsx)(Ep.d, {
              name: dU ? "check" : "copy"
            }), " ", cU(dU ? "general:copied" : "crosshairSettings:copy")]
          }), (0, Dp.jsx)(Xp.e, {
            className: "CrosshairPaste",
            domRef: vU,
            ariaLabel: cU("crosshairSettings:paste"),
            placeholderText: cU("crosshairSettings:paste"),
            onValueChange: UU => {
              const pU = (0, HX.i)(UU);
              KU(!pU && UU.trim().length >= HX.e), pU && (aU(pU), vU.current.value = "", nU())
            }
          })]
        }), sU && (0, Dp.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: XU,
          "aria-label": cU("crosshairSettings:copy"),
          onFocus: UU => {
            UU.currentTarget.select()
          }
        }), (0, Dp.jsxs)("div", {
          "aria-live": "polite",
          children: [MU && (0, Dp.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: cU("crosshairSettings:pasteInvalid")
          }), AU && !MU && (0, Dp.jsx)("div", {
            className: "CrosshairShareNote",
            children: cU("crosshairSettings:applied")
          })]
        })]
      })
    }
    var hX = aU(40286);
    let DX = "sky";

    function vX() {
      const {
        t: UU
      } = (0, hU.J)(), {
        isTouchScreen: pU,
        gameState: aU,
        clientEscMenuOptions: cU
      } = (0, nU.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), XU = (0, hX.j)(), [dU, HU] = (0, EU.useState)(DX), sU = UU => {
        DX = UU, HU(UU)
      }, [DU, vU] = (0, EU.useState)(!1);
      return (0, Dp.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Dp.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Dp.jsx)(pX, {
            className: "CrosshairPreviewStage",
            settings: XU,
            touch: pU,
            backdrop: dU,
            label: UU("crosshairSettings:preview"),
            children: (0, Dp.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Dp.jsx)(mc, {
                backdrop: dU,
                onChange: sU
              }), (0, Dp.jsxs)(Up.V, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  vU(!0)
                },
                children: [(0, Dp.jsx)(Ep.d, {
                  name: "expand"
                }), " ", UU("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Dp.jsx)("div", {
          className: "SettingBox",
          children: (0, Dp.jsx)(wc, {
            settings: XU,
            touch: pU,
            backdrop: dU,
            onChange: hX.h
          })
        }), (0, Dp.jsx)(sX, {
          settings: XU,
          onChange: hX.h
        }), pU && (0, Dp.jsx)(qc.e, {
          note: (0, Wc.g)(pU, cU.touchActionButtons) ? UU("crosshairSettings:touchNote") : void 0
        }), (0, Dp.jsx)(Bc, {
          settings: XU,
          onChange: hX.h
        }), DU && (0, Dp.jsx)(XX, {
          settings: XU,
          touch: pU,
          backdrop: dU,
          onBackdrop: sU,
          inGame: "inGame" === aU,
          onChange: hX.h,
          onClose: () => {
            vU(!1)
          }
        })]
      })
    }
    var AX = aU(13995),
      nX = aU(8885),
      MX = aU(40294),
      KX = aU(7397),
      VX = aU(2724),
      bX = aU(40296),
      CX = aU(11029),
      rX = aU(1163);

    function TX() {
      const {
        clientEscMenuOptions: UU
      } = (0, nU.o)(["clientEscMenuOptions"]), {
        recording: pU,
        clipping: aU,
        hasClipBuffer: EU
      } = (0, TE.l)("replayRecorder"), cU = (0, TE.j)("connectedGame", (UU => UU.replay)), XU = (0, KX.n)(), dU = !1 === (0, HU.h)("canRecordReplays"), sU = !(0, bX.h)(), hU = XU || cU, vU = !hU && !dU && !sU, AU = pU || vU, KU = vU, VU = KU && aU && !pU;

      function bU() {
        AU && DU.gameBridge.send("toggleRecording", null)
      }
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [(0, Dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Dp.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: pU ? (0, Dp.jsxs)(Dp.Fragment, {
              children: [(0, Dp.jsxs)(Up.K, {
                className: "ReplayViewerCategoryButton",
                onClick: bU,
                disabled: !AU,
                children: [(0, Dp.jsx)("span", {
                  children: "Stop Recording"
                }), (0, Dp.jsx)(VX.e, {
                  noaAction: "recordGame"
                })]
              }), (0, Dp.jsx)(MX.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, Dp.jsxs)(Up.c, {
              className: "ReplayViewerCategoryButton",
              onClick: bU,
              disabled: !AU,
              children: [(0, Dp.jsx)("span", {
                children: "Start Recording"
              }), (0, Dp.jsx)(VX.e, {
                noaAction: "recordGame"
              })]
            })
          }), sU && (0, Dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: CX.b.appCantSave.text
          }), dU && !sU && (0, Dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), hU && !pU && !sU && (0, Dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, Dp.jsx)(Hp.b, {
          label: "Include chat",
          checked: UU.includeReplayChat,
          disabled: sU,
          onClick: function(UU) {
            sU || nU.e.setClientEscMenuOptions({
              includeReplayChat: UU
            })
          },
          className: Wa()({
            SettingBoxDisabled: sU
          })
        }), (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Dp.jsx)(Hp.b, {
            label: "Enable clipping",
            checked: UU.enableClipping,
            disabled: !KU,
            onClick: function(UU) {
              KU && nU.e.setClientEscMenuOptions({
                enableClipping: UU
              })
            },
            className: Wa()({
              SettingBoxDisabled: !KU
            })
          }), (0, Dp.jsx)(Hp.f, {
            name: "Clip duration (seconds)",
            min: rX.j,
            max: rX.i,
            step: rX.c,
            initValue: UU.clipDurationSeconds,
            onChange: function(UU) {
              nU.e.setClientEscMenuOptions({
                clipDurationSeconds: UU
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !KU || !UU.enableClipping
          })]
        }), (0, Dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Dp.jsxs)(Up.c, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              VU && DU.gameBridge.send("saveClip", null)
            },
            disabled: !VU,
            children: [(0, Dp.jsx)("span", {
              children: "Record clip"
            }), (0, Dp.jsx)(VX.e, {
              noaAction: "recordClip"
            })]
          }), UU.enableClipping && !EU && KU && !pU && (0, Dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), pU && (0, Dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, Dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Dp.jsxs)(Up.c, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, KX.j)(!0), MU.d.close()
            },
            disabled: XU,
            children: [(0, Dp.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, Dp.jsx)(VX.e, {
              noaAction: "replayViewerOpen"
            })]
          }), XU && (0, Dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, Dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Dp.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, Dp.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }
    const fX = (0, EU.memo)((function() {
      const {
        enableReplayMode: UU
      } = (0, nU.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, Dp.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, Dp.jsx)(Hp.b, {
          label: "Replay Mode",
          checked: UU,
          note: UU ? void 0 : "You can still watch match replays.",
          onClick: UU => {
            nU.e.setClientEscMenuOptions({
              enableReplayMode: UU
            })
          }
        }), UU && (0, Dp.jsx)(TX, {})]
      })
    }));

    function WX(UU, pU) {
      const aU = 10 ** pU;
      return Math.round(UU * aU) / aU
    }

    function qX(UU, pU) {
      return `${WX(UU,1)}x${WX(pU,1)}`
    }

    function lX(UU, pU, aU, EU) {
      return `${qX(UU,pU)}+${WX(aU,1)}+${WX(EU,1)}`
    }

    function RX() {
      var UU, pU;
      const aU = [`inner ${qX(window.innerWidth,window.innerHeight)}`, `screen ${qX(window.screen.width,window.screen.height)}`],
        EU = window.visualViewport;
      EU && aU.push(`visual ${lX(EU.width,EU.height,EU.offsetLeft,EU.offsetTop)}@${WX(EU.scale,2)}`), aU.push(`dpr ${WX(window.devicePixelRatio,2)}`, "fullscreen " + ((0, rE.q)() ? "yes" : "no"));
      const cU = null === (UU = window.screen.orientation) || void 0 === UU ? void 0 : UU.type;
      cU && aU.push(`orientation ${cU}`);
      const XU = null !== (pU = document.getElementById("wasm-game-canvas")) && void 0 !== pU ? pU : document.getElementById("noa-canvas");
      if (XU) {
        const UU = XU.getBoundingClientRect(),
          pU = "hidden" === getComputedStyle(XU).visibility ? " hidden" : "";
        aU.push(`canvas ${lX(UU.width,UU.height,UU.left,UU.top)}${pU}`)
      } else aU.push("canvas none");
      return aU.join(" ")
    }
    let FX = null;

    function PX() {
      try {
        FX = RX()
      } catch (UU) {
        FX = null, console.warn("The player report's viewport wasn't read", UU)
      }
    }

    function IX() {
      var UU;
      return null !== (UU = FX) && void 0 !== UU ? UU : RX()
    }
    const ZX = ["bug", "feedback"],
      xX = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      zX = ["idea", "balance", "like", "dislike", "other"],
      BX = {
        bug: xX,
        feedback: zX
      },
      uX = ["minor", "moderate", "urgent"];

    function YX(UU, pU) {
      return void 0 === pU || null === pU ? "bug" !== UU : uX.includes(pU)
    }
    const NX = ["image/png", "image/jpeg", "image/webp"],
      LX = [...NX, "video/mp4", "video/webm"];

    function GX(UU) {
      return UU ? {
        maxAttachments: 2,
        contentTypes: NX
      } : {
        maxAttachments: 5,
        contentTypes: LX
      }
    }
    const SX = {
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
      iX = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var jX = aU(40301),
      eX = aU(1572);
    const QX = 1024 * Number.parseInt("32KB", 10),
      tX = ["recentErrors", "deviceLines"];

    function JX(UU) {
      var pU;
      return (new TextEncoder).encode(null !== (pU = JSON.stringify(UU)) && void 0 !== pU ? pU : "").length
    }

    function yX() {
      var UU, pU;
      const aU = null !== (UU = null === (pU = Mp.userContextManager.peekCurrentUserContext()) || void 0 === pU ? void 0 : pU.getMetricsCookies()) && void 0 !== UU ? UU : null;
      return QX - (null === aU ? 4096 : JX(aU) + 512)
    }

    function kX(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yX(),
        aU = UU;
      for (const EU of tX) {
        if (JX(aU) <= pU) break;
        const UU = {
          ...aU.context
        };
        delete UU[EU], aU = {
          ...aU,
          context: UU
        }
      }
      return aU
    }
    var oX = aU(463),
      gX = aU(768),
      mX = aU(2042),
      wX = aU(2395),
      OX = aU(8104),
      Ud = aU(2597),
      pd = aU(1846),
      Ed = aU(1297);
    async function cd(UU, pU) {
      let aU;
      const EU = new Promise((UU => {
        aU = setTimeout((() => {
          UU(!1)
        }), pU)
      }));
      try {
        return await Promise.race([UU.then((() => !0)), EU])
      } finally {
        clearTimeout(aU)
      }
    }
    var Xd = aU(1274),
      dd = aU(10610),
      Hd = aU(1705),
      sd = aU(8673),
      hd = aU(5061),
      Dd = aU(1849);
    const vd = [
      [hd.s.Keyboard, "typing"],
      [hd.s.KeysDisabled, "keys off"],
      [hd.s.LookFrozen, "look frozen"],
      [hd.s.ClicksSuppressed, "clicks swallowed"],
      [hd.s.Qte, "qte"],
      [hd.s.TouchControls, "touch controls"],
      [hd.s.Menu, "menu"],
      [hd.s.InventoryOpen, "inventory"],
      [hd.s.ScreenshotMode, "screenshot mode"]
    ];

    function Ad(UU) {
      return `${Math.max(0,Math.round(UU/1e3))}s`
    }

    function nd(UU) {
      try {
        return (0, dd.i)(UU).slice(0, 60)
      } catch {
        return `block ${UU}`
      }
    }

    function Md(UU, pU) {
      switch (UU[pU + sd.v.Rule]) {
        case sd.X.Default:
          return "game default";
        case sd.X.Cell:
          return "block rule";
        case sd.X.Type:
          return "block type rule";
        case sd.X.Area: {
          const aU = pU + sd.v.Area,
            [EU, cU, XU] = [UU[aU], UU[aU + 1], UU[aU + 2]];
          return cU >= 1e4 ? `area rule ${EU}x${XU} full height` : `area rule ${EU}x${cU}x${XU}`
        }
        default:
          return `rule ${UU[pU+sd.v.Rule]}`
      }
    }

    function Kd(UU) {
      const pU = UU[sd.v.Block];
      return 0 === pU ? "target none" : `target ${nd(pU)}, ${1===UU[sd.v.CanChange]?"can":"can't"} change it (${Md(UU,0)})`
    }

    function Vd(UU) {
      const pU = UU[sd.v.Refused + sd.v.Block],
        aU = 1 === UU[sd.v.Refused + sd.v.CanChange] ? ", can change it now" : "";
      return 0 === pU ? "" : ` on ${nd(pU)} (${Md(UU,sd.v.Refused)}${aU})`
    }

    function bd() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: pU,
        YM: aU,
        refusedAtMs: EU
      } = (0, Dd.o)();
      if (null === pU || pU.length < sd.v.Words) return;
      const cU = [Kd(pU)];
      if (null === aU) cU.push("pointer never locked");
      else {
        const pU = Ad(UU - aU.atMs),
          EU = null === aU.zC ? "" : ` after ${Ad(aU.zC)} on`;
        cU.push(aU.locked ? `pointer lock on ${pU}` : `pointer lock off ${pU}${EU}`)
      }
      cU.push(null === EU ? "no refusal" : `last refusal ${Ad(UU-EU)} ago${Vd(pU)}`);
      const XU = pU[sd.v.Undos];
      cU.push(0 === XU ? "no server undo" : `server undos ${XU} in a minute, last ${Ad(pU[sd.v.UndoAgeMs])} ago`), 1 === pU[sd.v.AltHeld] && cU.push("alt held"), 1 === pU[sd.v.BreakHeld] && cU.push("break held");
      const dU = pU[sd.v.Capture],
        HU = vd.filter((UU => {
          let [pU] = UU;
          return 0 !== (dU & pU)
        })).map((UU => {
          let [, pU] = UU;
          return pU
        }));
      cU.push(`capture ${0===HU.length?"none":HU.join("+")}`);
      const sU = (0, Hd.t)();
      return cU.push(`open menus ${0===sU.length?"none":sU.join("+")}`), cU.join("; ").slice(0, SX.breakStateLength)
    }
    var Cd = aU(2551);

    function rd() {
      const UU = SX.recentErrorFieldLength;
      return (0, Cd.q)().slice(-SX.recentErrors).map((pU => {
        let {
          atMs: aU,
          kind: EU,
          code: cU,
          message: XU,
          fingerprint: dU
        } = pU;
        const HU = {
          atMs: Math.round(aU),
          kind: EU.slice(0, UU),
          code: cU.slice(0, UU),
          message: XU
        };
        return null !== dU && (HU.fingerprint = dU), HU
      }))
    }
    async function Td() {
      let UU;
      return await cd((async () => {
        const pU = await aU.e(38).then((() => aU(14410)));
        await cd(pU.clientHintsRead, 300), UU = pU.debugDeviceLines().slice(0, SX.deviceLines).map((UU => UU.slice(0, SX.deviceLineLength)))
      })().catch((UU => {
        console.warn("The player report's device lines didn't load", UU)
      })), 1500), UU
    }

    function fd(UU) {
      if (null !== UU) try {
        return new URL(UU).host || void 0
      } catch {
        return
      }
    }
    async function Wd(UU) {
      const pU = SX,
        aU = (0, Ed.d)(),
        EU = {
          build: "" === aU ? String(oX.b) : `${oX.b}+${aU}`,
          client: Ud.n.client,
          site: rU.siteUsed,
          userAgent: navigator.userAgent.slice(0, pU.userAgentLength),
          language: CE.f.get().getCurrentLanguageCode()
        },
        cU = (0, Xd.x)();
      null !== cU && (EU.visitSessionId = cU);
      const XU = (0, mX.d)().route.slice(0, pU.routeLength);
      "" !== XU && (EU.route = XU), EU.viewport = IX().slice(0, pU.stringLength);
      const dU = (0, OX.i)();
      null !== dU && (EU.replayRecordingId = dU);
      const HU = wX.appBridge.appHello;
      if (HU) {
        EU.app = {
          platform: HU.platform
        };
        const UU = [HU.appVersion, "" === HU.build ? "" : `(${HU.build})`].filter(Boolean).join(" ");
        "" !== UU && (EU.app.version = UU.slice(0, pU.stringLength))
      }
      const sU = (0, Dd.q)();
      null !== sU.renderBackend && (EU.renderBackend = sU.renderBackend.slice(0, pU.stringLength));
      const hU = (0, pd.b)();
      if (null !== hU.gameNameWithVariation) {
        EU.game = hU.gameNameWithVariation, null !== hU.lobbyName && (EU.lobby = (0, gX.y)(hU.lobbyName) ? String(hU.lobbyName) : "private");
        const UU = fd(hU.websocketUrl);
        void 0 !== UU && (EU.serverId = UU.slice(0, pU.stringLength)), null !== sU.fps && (EU.fps = Math.round(10 * sU.fps) / 10), null !== sU.pingMs && (EU.pingMs = Math.round(sU.pingMs));
        const aU = bd();
        void 0 !== aU && (EU.breakState = aU)
      } else void 0 !== UU && "" !== UU && (EU.game = UU.slice(0, pU.stringLength));
      const DU = rd();
      DU.length > 0 && (EU.recentErrors = DU);
      const vU = await Td();
      return void 0 !== vU && (EU.deviceLines = vU), EU
    }
    var qd = aU(7434);

    function ld(UU) {
      const {
        maxAttachments: pU,
        contentTypes: aU
      } = GX(UU);
      return {
        maxFiles: pU,
        contentTypes: aU,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function Rd() {
      return ld(Fd())
    }

    function Fd() {
      var UU;
      const pU = null === (UU = Mp.userContextManager.peekCurrentUserContext()) || void 0 === UU ? void 0 : UU.signedInAccountId();
      return void 0 === pU || null === pU
    }

    function Pd(UU, pU) {
      let {
        kind: aU,
        category: EU,
        severity: cU,
        text: XU,
        files: dU
      } = UU;
      if (!(aU in BX)) return "invalid";
      if (!BX[aU].includes(EU)) return "badCategory";
      if (!YX(aU, cU)) return "badSeverity";
      if (XU.length < pU.minTextLength) return "textTooShort";
      if (XU.length > pU.maxTextLength) return "textTooLong";
      if (dU.length > pU.maxFiles) return "tooManyAttachments";
      for (const HU of dU) {
        if (!pU.contentTypes.includes(HU.type)) return "attachmentTypeNotAllowed";
        if (HU.size < 1) return "invalid";
        if (HU.size > pU.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function Id(UU, pU) {
      try {
        const aU = await fetch(UU.uploadUrl, {
            method: "PUT",
            headers: UU.headers,
            body: pU,
            credentials: "omit",
            referrerPolicy: "no-referrer",
            signal: (0, eX.A)(jX.s + (0, jX.u)(pU.size))
          }),
          EU = aU.ok || 412 === aU.status;
        return EU || console.warn(`A player report attachment's upload was answered ${aU.status}`), EU
      } catch (aU) {
        return console.warn("A player report attachment didn't upload", aU instanceof Error ? aU.name : ""), !1
      }
    }
    async function Zd(UU, pU) {
      const aU = new Set,
        EU = new Set;
      return await Promise.all(UU.map((async UU => {
        const cU = pU[UU.index];
        void 0 === cU || EU.has(UU.index) || (EU.add(UU.index), await Id(UU, cU) && aU.add(UU.index))
      }))), pU.flatMap(((UU, pU) => aU.has(pU) ? [] : [pU]))
    }

    function xd(UU) {
      return "string" === typeof UU && iX.includes(UU)
    }

    function zd(UU) {
      if (!(UU instanceof lp.c)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === UU.httpCode) {
        const pU = UU.responseBody,
          aU = xd(null === pU || void 0 === pU ? void 0 : pU.reason) ? pU.reason : "invalid";
        return "disabled" === aU ? ((0, qd.d)(), {
          ok: !1,
          reason: aU
        }) : "rateLimited" === aU ? {
          ok: !1,
          reason: aU
        } : {
          ok: !1,
          reason: "refused",
          refusal: aU
        }
      }
      return 429 === UU.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === UU.httpCode || 400 === UU.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function Bd(UU) {
      return (0, Mp.postJsonWithMetricsCookiesAndJsonResponse)(`${wa.clientSideServerUrls.indexUrl}/index/player-report/submit`, UU, {
        retries: 0
      })
    }
    async function ud(UU) {
      const pU = kX(UU);
      try {
        return await Bd(pU)
      } catch (aU) {
        const EU = kX(UU, 0);
        if (!(aU instanceof lp.c) || 413 !== aU.httpCode || JSON.stringify(EU) === JSON.stringify(pU)) throw aU;
        return await Bd(EU)
      }
    }
    async function Yd(UU) {
      try {
        if ((0, qd.h)()) return {
          ok: !1,
          reason: "disabled"
        };
        const aU = {
            ...UU,
            text: UU.text.trim(),
            files: [...UU.files]
          },
          EU = Pd(aU, Rd());
        if (null !== EU) return {
          ok: !1,
          reason: "refused",
          refusal: EU
        };
        const cU = aU.files.map((UU => ({
            contentType: UU.type,
            byteLength: UU.size
          }))),
          XU = await Wd(aU.game).catch((UU => (console.warn("A player report's context couldn't be read", UU), {}))),
          dU = {
            kind: aU.kind,
            category: aU.category,
            text: aU.text,
            attachments: cU,
            context: XU
          };
        let HU;
        void 0 !== aU.severity && (dU.severity = aU.severity);
        try {
          HU = await ud(dU)
        } catch (pU) {
          return zd(pU)
        }
        const sU = !0 === HU.attachmentsRefused,
          hU = sU ? [] : await Zd(Array.isArray(HU.uploads) ? HU.uploads : [], aU.files);
        return {
          ok: !0,
          reportId: String(HU.reportId),
          attachmentsFailed: hU.length,
          attachmentsRefused: sU
        }
      } catch (aU) {
        return console.warn("A player report couldn't be sent", aU instanceof Error ? aU.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var Nd = aU(5980),
      Ld = aU(7443);
    const Gd = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Sd = {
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
      jd = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      ed = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      Qd = {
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
      td = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Jd = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      yd = 1048576;

    function kd(UU) {
      return UU.contentTypes.some((UU => UU.startsWith("video/")))
    }

    function od(UU) {
      return {
        min: String(UU.minTextLength),
        max: String(UU.maxFiles),
        size: String(Math.floor(UU.maxFileBytes / yd))
      }
    }
    const gd = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function md(UU, pU) {
      return "attachmentTypeNotAllowed" !== UU || kd(pU) ? gd[UU] : "feedback:fileTypeImages"
    }
    var wd = aU(6898);
    const Od = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function UH(UU) {
      var pU;
      const aU = null === (pU = /\.([a-z0-9]+)$/i.exec(UU.name)) || void 0 === pU ? void 0 : pU[1].toLowerCase(),
        EU = "" === UU.type && void 0 !== aU ? Od[aU] : void 0;
      return void 0 === EU ? UU : new File([UU], UU.name, {
        type: EU,
        lastModified: UU.lastModified
      })
    }

    function pH(UU, pU) {
      return UU.contentTypes.some((UU => UU === pU))
    }

    function aH(UU, pU, aU) {
      const EU = [...UU];
      let cU = null;
      for (const XU of pU.map(UH)) {
        let UU = null;
        pH(aU, XU.type) ? 0 === XU.size ? UU = "invalid" : XU.size > aU.maxFileBytes ? UU = "attachmentTooLarge" : EU.length >= aU.maxFiles && (UU = "tooManyAttachments") : UU = "attachmentTypeNotAllowed", null === UU ? EU.push(XU) : cU ??= UU
      }
      return {
        files: EU,
        refusal: cU
      }
    }

    function EH(UU) {
      let {
        files: pU,
        onChange: aU,
        limits: cU,
        disabled: XU
      } = UU;
      const {
        t: dU
      } = (0, hU.J)(), HU = (0, EU.useRef)(null), [sU, DU] = (0, EU.useState)(null), vU = od(cU);
      return (0, Dp.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, Dp.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, Dp.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [kd(cU) && dU("feedback:attachHintClips", vU), !kd(cU) && dU("feedback:attachHintImages", vU)]
          }), (0, Dp.jsx)("input", {
            ref: HU,
            type: "file",
            accept: cU.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: UU => {
              var EU;
              const XU = Array.from(null !== (EU = UU.target.files) && void 0 !== EU ? EU : []);
              UU.target.value = "";
              const dU = aH(pU, XU, cU);
              DU(dU.refusal), aU(dU.files)
            }
          }), (0, Dp.jsx)(Up.c, {
            className: "PlayerFeedbackAttachButton",
            disabled: XU || pU.length >= cU.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, wd.g)(HU.current)
            },
            children: dU("feedback:attach")
          })]
        }), pU.length > 0 && (0, Dp.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: pU.map(((UU, EU) => {
            return (0, Dp.jsxs)(la.e, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, Dp.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: UU.name
              }), (0, Dp.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (cU = UU.size, cU >= yd ? `${(cU/yd).toFixed(1)} MB` : `${Math.max(1,Math.round(cU/1024))} KB`)
              }), (0, Dp.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": dU("feedback:removeFile", {
                  name: UU.name
                }),
                onClick: () => {
                  DU(null), aU(pU.filter(((UU, pU) => pU !== EU)))
                },
                children: (0, Dp.jsx)(Ep.d, {
                  name: "xmark"
                })
              })]
            }, `${EU}:${UU.name}`);
            var cU
          }))
        }), null !== sU && (0, Dp.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: dU(md(sU, cU), vU)
        })]
      })
    }

    function cH(UU) {
      "inGame" === UU ? (MU.d.openPage(bU.t.LOBBY_LEADERBOARD), iE.k.showMessage({
        translationKey: "feedback:reportPlayerInGame"
      })) : sU.featureFlags.useSocialFeatures ? (MU.d.openPage(bU.t.SOCIAL), iE.k.showMessage({
        translationKey: "feedback:reportPlayerOutOfGame"
      })) : iE.k.showMessage({
        translationKey: "general:reportFromGame"
      })
    }

    function XH(UU, pU, aU) {
      return UU.attachmentsRefused && pU > 0 ? "feedback:sentWithoutAttachments" : UU.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : Jd[aU]
    }

    function dH(UU, pU) {
      switch (UU.reason) {
        case "rateLimited":
          return "feedback:rateLimited";
        case "disabled":
          return "feedback:disabled";
        case "refused":
          return md(UU.refusal, pU);
        default:
          return "feedback:failed"
      }
    }

    function HH(UU) {
      let {
        onSent: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), {
        gameState: cU
      } = (0, nU.o)(["gameState"]), XU = Rd(), [dU] = (0, EU.useState)(Ld.g), {
        opened: HU
      } = dU, [DU, vU] = (0, EU.useState)(HU.kind), [AU, MU] = (0, EU.useState)(HU.categories), [KU, VU] = (0, EU.useState)(HU.severities), [bU, CU] = (0, EU.useState)(HU.text), [rU, TU] = (0, EU.useState)(HU.game), [fU, WU] = (0, EU.useState)([]), [qU, lU] = (0, EU.useState)(!1), [RU, FU] = (0, EU.useState)(null), [PU, IU] = (0, EU.useState)(0), ZU = (0, EU.useRef)(!0), xU = (0, EU.useRef)(!1), zU = (0, EU.useRef)(HU);
      zU.current = {
        kind: DU,
        categories: AU,
        severities: KU,
        text: bU,
        game: rU
      }, (0, EU.useEffect)((() => () => {
        ZU.current = !1, xU.current || (0, Ld.h)(zU.current, dU)
      }), [dU]);
      const BU = "bug" === DU,
        uU = AU[DU],
        YU = KU[DU],
        NU = bU.trim(),
        LU = NU.length >= XU.minTextLength,
        GU = null !== uU && LU && !qU,
        SU = "inGame" !== cU,
        iU = !(0, sU.isMobileApp)(),
        jU = od(XU),
        eU = async () => {
          if (null === uU || !GU) return;
          lU(!0), FU(null);
          const UU = rU.trim(),
            aU = {
              kind: DU,
              category: uU,
              ...null === YU ? {} : {
                severity: YU
              },
              text: NU,
              files: fU,
              ...SU && "" !== UU ? {
                game: UU
              } : {}
            },
            EU = zU.current;
          let cU;
          xU.current = !0, (0, Ld.k)(EU, dU.owner);
          try {
            cU = await Yd(aU)
          } catch (sU) {
            console.warn("The feedback form's report threw", sU), cU = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === cU.ok) return (0, Ld.b)(EU), iE.k.showMessage({
            translationKey: XH(cU, fU.length, DU)
          }), void pU();
          if (!ZU.current) {
            const UU = "disabled" === cU.reason ? "feedback:disabled" : (0, Ld.d)(EU) ? "feedback:failedKept" : "feedback:failed";
            return void iE.k.showMessage({
              translationKey: UU
            })
          }
          const HU = dH(cU, XU);
          xU.current = !1, lU(!1), FU(HU)
        }, QU = BU ? xX.map((UU => ({
          value: UU,
          label: aU(Sd[UU])
        }))) : zX.map((UU => ({
          value: UU,
          label: aU(jd[UU])
        })));
      return (0, Dp.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, Dp.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: qU,
          children: (0, Dp.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Dp.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Dp.jsx)(Nd.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: aU("feedback:title"),
                options: ZX.map((UU => ({
                  value: UU,
                  label: aU(Gd[UU])
                }))),
                value: DU,
                onChange: vU
              })
            }), (0, Dp.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Dp.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: aU("feedback:type")
              }), (0, Dp.jsx)(bE.d, {
                options: QU,
                value: null !== uU && void 0 !== uU ? uU : "",
                placeholder: aU("feedback:chooseType"),
                disabled: qU,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: UU => {
                  if (BU && "social" === UU.value) return IU(PU + 1), void cH(cU);
                  MU(BU ? {
                    ...AU,
                    bug: UU.value
                  } : {
                    ...AU,
                    feedback: UU.value
                  })
                }
              }, `${DU}-${PU}`)]
            }), (0, Dp.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Dp.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: aU(ed[DU])
              }), (0, Dp.jsx)(Nd.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: aU(ed[DU]),
                options: uX.map((UU => ({
                  value: UU,
                  label: aU(Qd[DU][UU])
                }))),
                value: YU,
                onChange: UU => {
                  VU({
                    ...KU,
                    [DU]: UU
                  })
                }
              })]
            }), SU && (0, Dp.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Dp.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: aU("general:game")
              }), (0, Dp.jsx)(Xp.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: HU.game,
                placeholderText: aU("feedback:gamePlaceholder"),
                ariaLabel: aU("feedback:gamePlaceholder"),
                onValueChange: TU
              })]
            }), (0, Dp.jsx)(Xp.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: XU.maxTextLength,
              defaultValue: HU.text,
              placeholderText: aU(td[DU]),
              ariaLabel: aU(td[DU]),
              onValueChange: CU
            }), (0, Dp.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Dp.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!LU && aU("feedback:tooShort", jU), LU && null === uU && aU("feedback:chooseTypeToSend")]
              }), (0, Dp.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${bU.length} / ${XU.maxTextLength}`
              })]
            }), iU && (0, Dp.jsx)(EH, {
              files: fU,
              onChange: WU,
              limits: XU,
              disabled: qU
            }), BU && (0, Dp.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: aU("feedback:playerReportNote")
            })]
          })
        }), null !== RU && (0, Dp.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: aU(RU, jU)
        }), (0, Dp.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, Dp.jsx)(Up.c, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              eU()
            },
            disabled: !GU,
            loading: qU,
            children: aU("feedback:send")
          })
        })]
      })
    }

    function sH() {
      const [UU, pU] = (0, EU.useState)(0);
      return (0, EU.useEffect)((() => {
        PX()
      }), []), (0, Dp.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Dp.jsx)(HH, {
          onSent: () => {
            pU((UU => UU + 1))
          }
        }, UU)
      })
    }
    var hH = aU(4982),
      DH = aU(4979);

    function vH() {
      MU.d.close()
    }

    function AH() {
      const [UU, pU] = (0, EU.useState)([]);
      return (0, EU.useEffect)((() => {
        let UU = !1;
        return (0, hH.d)().then((aU => {
          UU || pU(aU)
        })).catch((UU => {
          console.warn("Failed to load the update logs", UU)
        })), () => {
          UU = !0
        }
      }), []), (0, Dp.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Dp.jsx)("div", {
          className: "UpdateLogsContainer",
          children: UU.map(((UU, pU) => (0, Dp.jsx)(DH.g, {
            updateLog: UU,
            index: pU,
            close: vH
          }, pU)))
        })
      })
    }

    function nH() {
      return Promise.all([aU.e(107), aU.e(204), aU.e(205), aU.e(201)]).then((() => aU(45584))).then((UU => ({
        default: UU.ShaderPackCategory
      })), (UU => (console.error("Failed to load the shader pack settings", UU), {
        default: MH
      })))
    }

    function MH() {
      const {
        t: UU
      } = (0, hU.J)();
      return (0, Dp.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: UU("shaderPack:tabLoadFailed")
      })
    }
    const KH = (0, EU.lazy)((() => aU.e(358).then((() => aU(45571))).then((UU => ({
        default: UU.BloxdInformation
      }))))),
      VH = (0, EU.lazy)(nH);

    function bH() {
      const UU = new Date,
        pU = 6 * (UU.getMonth() + UU.getDate()) % bU.K.length;
      return [...bU.K, ...bU.K].slice(pU, pU + 6)
    }

    function CH() {
      const {
        t: UU
      } = (0, hU.J)(), [pU] = (0, EU.useState)(bH);
      return (0, Dp.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Dp.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: UU("settingsMenu:unblockedDomainsDescription")
          }), (0, Dp.jsx)("div", {
            className: "AlternativeDomainsList",
            children: pU.map((UU => (0, Dp.jsxs)(Up.c, {
              onClick: () => {
                window.open(`https://${UU}`)
              },
              children: [(0, Dp.jsx)(Ep.d, {
                name: "arrow-up-right-from-square"
              }), " ", UU]
            }, UU)))
          })]
        })
      })
    }
    const rH = (0, EU.memo)((function(UU) {
      let {
        tab: pU,
        inGame: aU,
        minChunkAddDist: cU,
        setApplySettingsCallback: XU
      } = UU;
      switch (pU) {
        case "account":
          return (0, Dp.jsx)(ME, {
            inGame: aU
          });
        case "general":
          return (0, Dp.jsx)(ZE, {
            inGame: aU
          });
        case "audio":
          return (0, Dp.jsx)(zE, {});
        case "notifications":
          return (0, Dp.jsx)(mE, {});
        case "graphics":
          return (0, Dp.jsx)(rc, {
            minChunkAddDist: cU,
            getValue: IU,
            onChange: YU,
            setApplySettingsCallback: XU
          });
        case "texturePack":
          return (0, Dp.jsx)(nX.c, {});
        case "EM":
          return (0, Dp.jsx)(EU.Suspense, {
            fallback: (0, Dp.jsx)(cp.b, {}),
            children: (0, Dp.jsx)(VH, {
              setApplySettingsCallback: XU
            })
          });
        case "controls":
          return (0, Dp.jsx)(fc.f, {});
        case "crosshair":
          return (0, Dp.jsx)(vX, {});
        case "controller":
          return (0, Dp.jsx)(AX.b, {});
        case "updateLog":
          return (0, Dp.jsx)(AH, {});
        case "information":
          return (0, Dp.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, Dp.jsx)("div", {
              className: "SettingBox",
              children: (0, Dp.jsx)(EU.Suspense, {
                fallback: (0, Dp.jsx)(cp.b, {}),
                children: (0, Dp.jsx)(KH, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, Dp.jsx)(CH, {});
        case "replayViewer":
          return (0, Dp.jsx)(fX, {});
        case "developerTools":
          return (0, Dp.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, Dp.jsx)(vp, {
              setApplySettingsCallback: XU
            })
          });
        case "feedback":
          return (0, Dp.jsx)(sH, {})
      }
    }));

    function TH(UU) {
      return UU ? "general" : "account"
    }
    const fH = new Map,
      WH = [2, 2],
      qH = (0, EU.memo)((function(UU) {
        let {
          show: pU
        } = UU;
        const {
          gameState: aU,
          openSettingsCategory: cU
        } = (0, nU.o)(["gameState", "openSettingsCategory"]), {
          userContext: lU
        } = (0, XU.d)(), {
          t: RU
        } = (0, hU.J)(), FU = (0, mU.e)(), PU = (0, EU.useContext)(wU.g).tabs, [ZU, xU] = (0, EU.useState)(null), zU = (0, EU.useRef)(null), BU = (0, HU.h)("minChunkAddDist"), uU = "inGame" === aU, [NU, LU] = (0, EU.useState)({
          tab: TH(uU),
          seq: 0
        }), GU = (0, EU.useRef)(0), [SU, iU] = (0, EU.useState)(null), jU = (0, EU.useRef)(SU);
        jU.current = SU;
        const [eU, QU] = (0, EU.useState)(!1), tU = (0, EU.useRef)(null), JU = (0, VU.e)(AU.g, (0, AU.b)()), yU = (UU, pU, aU) => {
          switch (UU) {
            case "replayViewer":
              return uU;
            case "developerTools":
              return (0, dU.e)(lU);
            case "texturePack":
              return sU.featureFlags.settings.canChangeTexturePack;
            case "EM":
              return sU.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return sU.featureFlags.useSocialFeatures || null !== lU.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== rU.siteUsed;
            case "controller":
              return sU.featureFlags.useControllerSupport && (JU || "controller" === pU);
            case "feedback":
              return aU;
            default:
              return !0
          }
        }, kU = NU.tab, oU = Object.keys(WU.d).filter((UU => yU(UU, kU, FU || eU))), Ep = oU.includes(kU) ? kU : TH(uU), [cp, Xp] = (0, EU.useState)(!1), dp = (0, EU.useRef)(null);
        if (cp !== pU)
          if (Xp(pU), GU.current++, pU) {
            var Hp;
            const UU = nU.e.get("openSettingsCategory");
            tU.current = UU, QU(FU);
            const pU = (0, qU.m)() ? fH.get(uU) : void 0,
              aU = dp.current,
              EU = aU && MU.d.stack().includes(aU.screen) ? aU.tab : null,
              cU = null !== (Hp = null !== UU && void 0 !== UU ? UU : EU) && void 0 !== Hp ? Hp : pU;
            dp.current = null, LU({
              tab: void 0 !== cU && yU(cU, cU, FU) ? cU : TH(uU),
              seq: NU.seq + 1
            }), iU(null)
          } else {
            const UU = MU.d.stack().find((UU => "page" === UU.kind && UU.page === bU.t.SETTINGS));
            dp.current = UU ? {
              tab: Ep,
              screen: UU
            } : null
          }(0, VU.c)("toggleFullCoordinateOverlay", (() => {
            const UU = IU("showCoordinates") && IU("showChunkCoordinates") && IU("showFPS");
            YU("showCoordinates", !UU), YU("showChunkCoordinates", !UU), YU("showFPS", !UU)
          }));
        const sp = null !== ZU && void 0 !== ZU ? ZU : PU;
        (0, EU.useEffect)((() => {
          if (pU && null !== sp) return gU(sp)
        }), [pU, sp]), (0, EU.useLayoutEffect)((() => {
          null !== zU.current && (zU.current.scrollTop = 0)
        }), [NU.seq]), (0, EU.useEffect)((() => {
          if ((0, CU.I)(BU)) return;
          const [UU, pU] = (0, vU.g)(), [aU, EU] = (0, TU.b)(BU), cU = (0, fU.e)(BU[0], UU, aU), XU = (0, fU.e)(BU[1], pU, EU);
          DU.gameBridge.send("setChunkAddDistance", {
            horizontal: cU,
            vertical: XU
          })
        }), [BU]);
        const hp = (0, EU.useCallback)((UU => {
            iU((() => UU))
          }), []),
          vp = (0, EU.useRef)(!1),
          Ap = (0, EU.useRef)(null),
          np = (0, EU.useCallback)((async () => {
            const UU = jU.current;
            if (null !== UU) {
              jU.current = null, iU(null), vp.current = !0;
              try {
                await UU()
              } finally {
                vp.current = !1;
                const UU = Ap.current;
                Ap.current = null, UU && (0, KU.B)(MU.d.stack()) === bU.t.SETTINGS && UU()
              }
            }
          }), []),
          Mp = (0, EU.useCallback)((async UU => {
            fH.set(uU, UU);
            const pU = ++GU.current;
            UU !== Ep && await np(), pU === GU.current && LU((pU => ({
              tab: UU,
              seq: pU.seq + 1
            })))
          }), [uU, Ep, np]);
        var Kp, Vp;
        return (0, EU.useEffect)((() => {
          if (null !== cU) {
            if (nU.e.set({
                openSettingsCategory: null
              }), tU.current === cU) return tU.current = null, void fH.set(uU, cU);
            Mp(cU)
          }
        }), [cU, uU, Mp]), (0, EU.useEffect)((() => {
          if (!pU) return;
          const UU = MU.d.registerHold((UU => vp.current ? (Ap.current = UU, !0) : null !== jU.current && (Ap.current = UU, np(), !0)));
          return () => {
            UU(), Ap.current = null, np()
          }
        }), [pU, np]), Kp = zU, Vp = pU && !uU, (0, EU.useLayoutEffect)((() => {
          const UU = Kp.current,
            pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SettingsMenuRight"),
            aU = document.querySelector(".EverythingMenuBarControls");
          if (!Vp || !UU || !pU || !aU || "undefined" === typeof ResizeObserver) return;
          const EU = document.documentElement.classList,
            cU = new ResizeObserver((() => {
              const cU = aU.querySelector(".StoreWallet .CurrencyIcon");
              EU.toggle(pp, ap(UU.getBoundingClientRect(), pU.getBoundingClientRect(), cU ? cU.getBoundingClientRect() : null))
            }));
          for (const XU of [UU, pU, aU]) cU.observe(XU);
          return () => {
            cU.disconnect(), EU.remove(pp)
          }
        }), [Kp, Vp]), pU ? (0, Dp.jsx)(OU.d, {
          tabs: oU.map((UU => ({
            value: UU,
            icon: WU.d[UU].icon,
            label: RU(WU.d[UU].displayName)
          }))),
          value: Ep,
          ariaLabel: RU("general:settings"),
          swipeable: !0,
          tabsRef: xU,
          tallTabs: !0,
          onChange: UU => {
            Mp(UU)
          },
          children: (0, Dp.jsx)("div", {
            ref: zU,
            className: "SettingsMenu",
            children: (0, Dp.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, Dp.jsx)(rH, {
                tab: Ep,
                inGame: uU,
                minChunkAddDist: null !== BU && void 0 !== BU ? BU : WH,
                setApplySettingsCallback: hp
              }, Ep), null !== SU && (0, Dp.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, Dp.jsx)(Up.c, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    np()
                  },
                  children: RU("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var lH = aU(3820),
      RH = aU(3834),
      FH = aU(40312);

    function PH() {
      var UU;
      const {
        userContext: pU
      } = (0, XU.d)();
      return (0, Dp.jsx)("div", {
        className: "CharacterCustomisationLoading",
        children: (0, Dp.jsx)(lH.d, {
          ip: !0,
          outfit: (0, RH.u)(pU.getPlayerCosmetics(), null === (UU = (0, FH.b)(pU)) || void 0 === UU ? void 0 : UU.triedOn)
        })
      })
    }
    var IH = aU(3852),
      ZH = aU(4186),
      xH = aU(40321),
      zH = aU(7997),
      BH = aU(5414);
    const uH = (0, EU.lazy)((() => (0, IH.d)((UU => UU.loadCharacterCustomisationUI()), (UU => UU.CharacterCustomisationUI))));

    function YH(UU) {
      let {
        mountKey: pU,
        ...aU
      } = UU;
      const {
        userContext: cU
      } = (0, XU.d)(), dU = (0, zH.e)(), {
        sections: HU,
        jump: sU,
        onSectionShown: hU
      } = aU;
      return (0, EU.useLayoutEffect)((() => {
        dU || null !== (0, FH.g)(nU.e.get("menuStack"), cU.whamm) || hU((0, xH.d)(HU, sU))
      }), [sU]), dU ? (0, Dp.jsx)(EU.Suspense, {
        fallback: (0, Dp.jsx)(PH, {}),
        children: (0, Dp.jsx)(uH, {
          ...aU
        }, pU)
      }) : (0, Dp.jsx)(PH, {})
    }
    const NH = "openCustomisationTab";

    function LH(UU) {
      var pU, aU, cU;
      let {
        show: dU
      } = UU;
      const {
        t: HU
      } = (0, hU.J)(), {
        userContext: sU
      } = (0, XU.d)(), DU = (0, va.usePurchasesAllowed)(), vU = (0, EU.useRef)(null);
      var AU, nU;
      sU !== Mp.NULL_USER_CONTEXT && (null === (pU = vU.current) || void 0 === pU ? void 0 : pU.whamm) !== sU.whamm && (vU.current = {
        whamm: sU.whamm,
        mountKey: (null !== (AU = null === (nU = vU.current) || void 0 === nU ? void 0 : nU.mountKey) && void 0 !== AU ? AU : -1) + 1
      });
      const [MU, KU] = (0, EU.useState)("characters"), [CU, rU] = (0, EU.useState)({
        tab: "characters",
        seq: 0
      }), TU = UU => {
        rU((pU => ({
          tab: UU,
          seq: pU.seq + 1
        })))
      };
      (0, VU.c)(NH, TU);
      const fU = null !== (0, BH.h)(),
        WU = sU.getOwnedCosmeticPacks(),
        qU = bU.rc.filter((UU => "pet" === UU || "aura" === UU || "hands" === UU || "walk" === UU ? fU || (0, ZH.q)(UU).some((pU => pU !== `${UU}_none` && (0, ZH.C)(UU, pU, WU))) : "cape" !== UU && "nameColour" !== UU || ((0, zp.d)(sU.getPlayerRanks()) || DU || "cape" === UU && (0, ZH.q)(UU).some((pU => !(0, ZH.t)(UU, pU) && (0, ZH.C)(UU, pU, WU)))))).join(),
        lU = (0, EU.useMemo)((() => qU.split(",")), [qU]);
      return dU ? (0, Dp.jsx)(OU.d, {
        tabs: lU.map((UU => ({
          value: UU,
          icon: bU.Q[UU],
          label: HU(bU.T[UU])
        }))),
        value: MU,
        ariaLabel: HU("general:customize"),
        reselectable: !0,
        onChange: TU,
        children: (0, Dp.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, Dp.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, Dp.jsx)(YH, {
              mountKey: null !== (aU = null === (cU = vU.current) || void 0 === cU ? void 0 : cU.mountKey) && void 0 !== aU ? aU : 0,
              sections: lU,
              jump: CU,
              onSectionShown: KU
            })
          })
        })
      }) : null
    }
    var GH = aU(40325),
      SH = aU(7812),
      iH = aU(7218),
      jH = aU(13863),
      eH = aU(40333),
      QH = aU(40345),
      tH = aU(4870),
      JH = aU(10582),
      yH = aU(2926),
      kH = aU(8768);

    function oH(UU) {
      let {
        item: pU,
        size: aU
      } = UU;
      const {
        image: EU,
        schematicId: cU,
        imageColour: XU
      } = pU;
      if (cU) return (0, Dp.jsx)("div", {
        className: "ShopSchematic",
        style: aU && {
          width: `${aU.width}rem`,
          height: `${aU.height}rem`
        },
        children: (0, Dp.jsx)(kH.c, {
          game: {
            schematicId: cU
          }
        })
      });
      if ((0, JH.h)(EU)) {
        const UU = aU && `${aU.height}rem`;
        return (0, Dp.jsx)("img", {
          src: Ga.o[EU],
          style: aU && {
            width: UU,
            height: UU
          },
          alt: EU,
          draggable: !1
        })
      }
      var dU, HU, sU;
      if ((0, yH.h)(EU)) return aU ? (0, Dp.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${aU.width}rem`,
          height: "0",
          minHeight: `${aU.height}rem`
        },
        children: (0, Dp.jsx)(yH.d, {
          itemName: EU,
          amount: null !== (dU = pU.amount) && void 0 !== dU ? dU : 0,
          amountFontSize: aU.height / 4 + "rem",
          enchantmentTier: null === (HU = pU.enchant) || void 0 === HU ? void 0 : HU.tier
        })
      }) : (0, Dp.jsx)(yH.d, {
        itemName: EU,
        amount: 0,
        enchantmentTier: null === (sU = pU.enchant) || void 0 === sU ? void 0 : sU.tier
      });
      const hU = EU.slice(-4);
      return ".jpg" === hU || ".png" === hU ? (0, Dp.jsx)(gH, {
        image: EU,
        width: null === aU || void 0 === aU ? void 0 : aU.width
      }) : (0, Dp.jsx)(Ep.d, {
        name: EU,
        className: "SelectedItemImage",
        style: {
          color: XU
        }
      })
    }

    function gH(UU) {
      let {
        image: pU,
        width: aU
      } = UU;
      const {
        gameNameWithVariation: EU
      } = (0, TE.l)("connectedGame"), cU = pU.endsWith(".jpg");
      return (0, Dp.jsx)("img", {
        className: Wa()({
          ShopPixelImage: !cU
        }),
        style: void 0 === aU ? void 0 : {
          width: `${cU?1.6*aU:aU}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,xp.Mb)(EU)}/${pU}`,
        alt: pU,
        draggable: !1
      })
    }

    function mH(UU, pU, aU) {
      const EU = pU ? UU : wH(UU);
      return (0, tH.k)(EU, aU) ? OH(EU) : EU
    }

    function wH(UU) {
      var pU, aU, EU, cU, XU;
      const dU = UU.ifHyperRankUnsold;
      return dU ? {
        ...UU,
        canBuy: null !== (pU = dU.canBuy) && void 0 !== pU ? pU : UU.canBuy,
        buyButtonText: null !== (aU = dU.buyButtonText) && void 0 !== aU ? aU : UU.buyButtonText,
        customTitle: null !== (EU = dU.customTitle) && void 0 !== EU ? EU : UU.customTitle,
        description: null !== (cU = dU.description) && void 0 !== cU ? cU : UU.description,
        hidden: null !== (XU = dU.hidden) && void 0 !== XU ? XU : UU.hidden
      } : UU
    }

    function OH(UU) {
      return {
        ...UU,
        ...UU.ifNoAds,
        buyButtonText: UU.isRewardedAd ? tH.e : UU.buyButtonText
      }
    }
    var Us = aU(3057),
      ps = aU(40136),
      as = aU(2716),
      Es = aU(40359),
      cs = aU(1639),
      Xs = aU(2351),
      ds = aU(13972),
      Hs = aU(5111),
      ss = aU(5115),
      hs = aU(40364),
      Ds = aU(13869),
      vs = aU(2358);
    const As = {
        normal: "0.8em",
        big: "1em"
      },
      ns = (0, EU.memo)((function(UU) {
        let {
          item: pU,
          amount: aU = 0,
          size: EU = "normal",
          tier: cU = null
        } = UU;
        return (0, Dp.jsx)("div", {
          className: Wa()("SmpSlot", `SmpSlot-${EU}`),
          children: pU && (0, Dp.jsx)(yH.d, {
            itemName: pU,
            amount: aU > 1 ? aU : 0,
            amountFontSize: As[EU],
            enchantmentTier: cU
          })
        })
      }));

    function Ms(UU) {
      let {
        enchant: pU
      } = UU;
      const aU = pU ? (0, eH.i)(pU.enchantments) : [];
      return 0 === aU.length ? null : (0, Dp.jsx)("small", {
        className: "SmpEnchantments",
        children: aU.map((UU => {
          let [aU, EU] = UU;
          return (0, Dp.jsxs)("span", {
            children: [(0, Dp.jsx)(as.c, {
              text: [{
                icon: (0, eH.d)(aU, null === pU || void 0 === pU ? void 0 : pU.enchantmentData)
              }]
            }), (0, eH.f)(aU, EU)]
          }, aU)
        }))
      })
    }

    function Ks(UU) {
      let {
        amount: pU,
        exact: aU = !1,
        className: EU
      } = UU;
      return (0, Dp.jsxs)("span", {
        className: Wa()("SmpGold", EU),
        children: [(0, Dp.jsx)("span", {
          className: "SmpCoin",
          children: (0, Dp.jsx)(yH.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), aU ? pU.toLocaleString("en-US") : (0, Ds.i)(pU)]
      })
    }

    function Vs(UU) {
      let {
        className: pU,
        children: aU
      } = UU;
      return (0, Dp.jsx)(la.e, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: pU,
        children: aU
      })
    }

    function bs(UU) {
      let {
        className: pU,
        children: aU,
        ...EU
      } = UU;
      return (0, Dp.jsx)(la.e, {
        ...EU,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: pU,
        children: aU
      })
    }

    function Cs(UU) {
      let {
        count: pU = 5,
        grid: aU = !1
      } = UU;
      return (0, Dp.jsx)("div", {
        className: aU ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: pU
        }, ((UU, pU) => (0, Dp.jsxs)(Vs, {
          className: Wa()(aU ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Dp.jsx)("div", {
            className: Wa()("SmpSlot", aU ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Dp.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Dp.jsx)("b", {}), (0, Dp.jsx)("small", {})]
          }), (0, Dp.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, pU)))
      })
    }

    function rs(UU) {
      let {
        title: pU,
        children: aU
      } = UU;
      return (0, Dp.jsxs)(la.e, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, Dp.jsx)("b", {
          children: pU
        }), aU && (0, Dp.jsx)("small", {
          children: aU
        })]
      })
    }

    function Ts(UU) {
      let {
        entry: pU
      } = UU;
      return (0, Dp.jsx)(rs, {
        title: (0, Dp.jsx)(as.c, {
          text: pU.item.customTitle
        }),
        children: (0, Dp.jsx)(as.c, {
          text: pU.item.description
        })
      })
    }

    function fs(UU) {
      return 0 === UU.options.length ? null : (0, Dp.jsx)(Nd.e, {
        ...UU,
        className: Wa()("SmpChoice", UU.className),
        reselectable: !0
      })
    }

    function Ws() {
      return (0, Dp.jsx)("span", {
        className: "SmpLoader",
        children: (0, Dp.jsx)(dp.c, {})
      })
    }

    function qs(UU) {
      let {
        value: pU,
        onChange: aU,
        min: cU = 1,
        max: XU,
        step: dU = 1,
        label: HU
      } = UU;
      const sU = (0, EU.useRef)(null),
        hU = (0, EU.useRef)(pU);
      hU.current = pU;
      const [DU, vU] = (0, EU.useState)(null), AU = UU => Math.max(cU, Math.min(XU, Math.floor(UU))), nU = UU => {
        const pU = hU.current,
          EU = "function" === typeof dU ? dU(pU, UU) : dU,
          cU = AU(pU + EU * UU);
        hU.current = cU, aU(cU)
      };
      (0, EU.useEffect)((() => {
        if (null === DU) return;
        let UU;
        const pU = () => {
            vU(null)
          },
          aU = setTimeout((() => {
            UU = setInterval((() => {
              nU(DU);
              const UU = hU.current;
              (DU > 0 ? UU >= XU : UU <= cU) && pU()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", pU), window.addEventListener("pointercancel", pU), window.addEventListener("blur", pU), () => {
          clearTimeout(aU), clearInterval(UU), window.removeEventListener("pointerup", pU), window.removeEventListener("pointercancel", pU), window.removeEventListener("blur", pU)
        }
      }), [DU]), (0, EU.useEffect)((() => {
        const UU = sU.current;
        UU && document.activeElement !== UU && UU.value !== String(pU) && (UU.value = String(pU))
      }), [pU]), (0, EU.useEffect)((() => {
        const UU = sU.current;
        if (!UU) return;
        const pU = () => {
          UU.value = String(hU.current)
        };
        return UU.addEventListener("blur", pU), () => {
          UU.removeEventListener("blur", pU)
        }
      }), []);
      const MU = UU => (0, Dp.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${UU>0?"More":"Less"} ${HU}`,
        disabled: UU > 0 ? pU >= XU : pU <= cU,
        onPointerDown: pU => {
          0 === pU.button && ((0, vs.o)(), nU(UU), vU(UU))
        },
        onKeyDown: pU => {
          "Enter" !== pU.key && " " !== pU.key || nU(UU)
        },
        onContextMenu: UU => {
          UU.preventDefault()
        },
        children: UU > 0 ? "+" : "\u2212"
      });
      return (0, Dp.jsxs)("div", {
        className: "SmpStepper",
        children: [MU(-1), (0, Dp.jsx)(Xp.e, {
          className: "SmpStepperInput",
          domRef: sU,
          defaultValue: String(pU),
          ariaLabel: HU,
          type: "text",
          blurOnEnter: !0,
          onValueChange: UU => {
            const pU = UU.replace(/[^\d]/g, "");
            sU.current && pU !== UU && (sU.current.value = pU), "" !== pU && aU(AU(Number(pU)))
          }
        }), MU(1)]
      })
    }

    function ls(UU) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, UU))) - 1))
    }
    var Rs = aU(40373),
      Fs = aU(789);
    const Ps = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    Fs.p, xp.Kc.length;
    new Map;
    var Is = aU(7096);

    function Zs(UU) {
      for (const pU in UU)
        if (UU[pU].smp) return !0;
      return !1
    }

    function xs(UU, pU) {
      var aU;
      return pU && (null === (aU = UU[pU]) || void 0 === aU ? void 0 : aU.smp) || null
    }

    function zs(UU, pU) {
      const aU = [];
      for (const cU of (0, hs.j)(UU)) {
        var EU;
        const XU = UU[cU];
        (null === (EU = XU.smp) || void 0 === EU ? void 0 : EU.kind) === pU && aU.push({
          key: cU,
          item: XU,
          meta: XU.smp
        })
      }
      return aU
    }

    function Bs(UU, pU) {
      var aU;
      return null !== (aU = zs(UU, pU)[0]) && void 0 !== aU ? aU : null
    }
    const us = "50% 0% 50% 0%",
      Ys = [{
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

    function Ns(UU) {
      const pU = UU - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: aU,
          suffix: EU
        }
        of Ys)
        if (pU >= aU) return `${Math.floor(pU/aU)}${EU}`;
      return "<1s"
    }

    function Ls(UU) {
      const pU = UU.match(/\d+/);
      return pU ? Number(pU[0]) : 0
    }

    function Gs(UU) {
      const pU = UU.map(jH.h),
        aU = [];
      return pU.forEach(((UU, EU) => {
        const cU = Ls(UU),
          XU = EU === pU.length - 1;
        (XU || 1 === cU || 10 === cU || 100 === cU) && aU.push({
          label: UU,
          quantity: cU,
          isAll: XU
        })
      })), aU
    }
    let Ss = null;

    function es() {
      var UU;
      let pU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const cU = `${(0,Is.k)()}\x1f${pU.join("\x1e")}\x1f${aU.join("\x1e")}\x1f${JSON.stringify(EU)}`;
      if ((null === (UU = Ss) || void 0 === UU ? void 0 : UU.key) === cU) return Ss.items;
      const XU = new Set(aU),
        dU = new Set,
        HU = [],
        sU = (UU, pU) => {
          var aU;
          if (!UU || dU.has(UU) || XU.has(UU)) return;
          dU.add(UU);
          const cU = null !== (aU = EU[UU]) && void 0 !== aU ? aU : UU;
          HU.push({
            name: UU,
            label: cU,
            lowerLabel: cU.toLowerCase(),
            lowerName: UU.toLowerCase(),
            category: pU
          })
        };
      for (const DU of (0, Rs.creativeItemIds)()) {
        var hU;
        if (!(0, Rs.itemIsDisabled)(DU, !0, !0, !1) && !(0, Rs.showOnlyInCreativeSearch)(DU)) sU((0, Is.h)(DU), null !== (hU = (0, Rs.creativeCategoryOf)(DU)) && void 0 !== hU ? hU : "other")
      }
      for (const DU of pU) sU(DU, "other");
      return Ss = {
        key: cU,
        items: HU
      }, HU
    }

    function Qs(UU) {
      const pU = new Map;
      for (const aU of UU) {
        let UU = pU.get(aU.category);
        UU || (UU = [], pU.set(aU.category, UU)), UU.push(aU)
      }
      return [...Ps, "other"].filter((UU => pU.has(UU))).map((UU => ({
        category: UU,
        items: pU.get(UU)
      })))
    }

    function ts(UU, pU) {
      const aU = pU.trim().toLowerCase();
      if (!aU) return [];
      const EU = UU => {
          if (UU === aU) return 0;
          if (UU.startsWith(aU)) return 1;
          const pU = UU.indexOf(aU);
          return -1 === pU ? -1 : 2 + pU
        },
        cU = [];
      for (const HU of UU) {
        const UU = [EU(HU.lowerLabel), EU(HU.lowerName)].filter((UU => -1 !== UU));
        UU.length && cU.push({
          item: HU,
          rank: Math.min(...UU)
        })
      }
      if (cU.length > 0) return cU.sort(((UU, pU) => UU.rank - pU.rank)).map((UU => UU.item));
      const XU = [...aU],
        dU = UU => {
          let pU = 0;
          for (const aU of XU) {
            if (pU = UU.indexOf(aU, pU), -1 === pU) return !1;
            pU++
          }
          return !0
        };
      return UU.filter((UU => dU(UU.lowerLabel) || dU(UU.lowerName)))
    }

    function ys(UU, pU) {
      var aU;
      return null !== (aU = null === UU || void 0 === UU ? void 0 : UU[pU]) && void 0 !== aU ? aU : pU
    }

    function ks(UU) {
      const pU = UU.userInput;
      if ("dropdown" !== (null === pU || void 0 === pU ? void 0 : pU.type) || 0 === pU.dropdownOptions.length) return null;
      const aU = pU.dropdownOptions.map(jH.h);
      return pU.initialValue && aU.includes(pU.initialValue) ? pU.initialValue : aU[aU.length - 1]
    }

    function os(UU, pU) {
      const aU = UU.userInput;
      return void 0 !== pU && "dropdown" === (null === aU || void 0 === aU ? void 0 : aU.type) && aU.dropdownOptions.map(jH.h).includes(pU) ? pU : ks(UU)
    }

    function gs(UU) {
      return void 0 === UU ? "" : JSON.stringify(UU)
    }
    const ms = (0, EU.createContext)(null);

    function ws() {
      return (0, EU.useContext)(ms)
    }
    var Os = aU(4031);
    const Uh = (0, EU.memo)((function(UU) {
        let {
          name: pU,
          label: aU,
          onPick: EU
        } = UU;
        return (0, Dp.jsxs)(bs, {
          className: "SmpCatalogueTile",
          title: aU,
          onClick: () => {
            EU(pU)
          },
          children: [(0, Dp.jsx)(ns, {
            item: pU,
            size: "big"
          }), (0, Dp.jsx)("span", {
            children: aU
          })]
        })
      })),
      ph = (0, EU.memo)((function(UU) {
        let {
          items: pU,
          query: aU,
          onPick: cU
        } = UU;
        const {
          t: XU
        } = (0, hU.J)(), [dU, HU] = (0, EU.useState)(new Set), sU = (0, EU.useMemo)((() => Qs(pU)), [pU]), DU = (0, EU.useMemo)((() => ts(pU, aU).slice(0, 60)), [pU, aU]);
        return aU.trim() ? 0 === DU.length ? (0, Dp.jsx)(rs, {
          title: XU("smpShop:noItemsFound", {
            query: aU.trim()
          }),
          children: XU("smpShop:tryShorterName")
        }) : (0, Dp.jsx)(Os.c, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: us,
          observerUpdateDeps: [aU],
          children: DU.map((UU => (0, Dp.jsx)(Uh, {
            name: UU.name,
            label: UU.label,
            onPick: cU
          }, UU.name)))
        }) : (0, Dp.jsx)(Dp.Fragment, {
          children: sU.map((UU => {
            let {
              category: pU,
              items: aU
            } = UU;
            const EU = dU.has(pU) || aU.length <= 48,
              sU = EU ? aU : aU.slice(0, 48);
            return (0, Dp.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Dp.jsxs)("h4", {
                children: [XU("other" === pU ? "smpShop:otherItems" : `creativeInventory:${pU}`), !EU && (0, Dp.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    HU(new Set([...dU, pU]))
                  },
                  children: XU("smpShop:showAll", {
                    count: aU.length
                  })
                })]
              }), (0, Dp.jsx)(Os.c, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: us,
                observerUpdateDeps: [EU],
                children: sU.map((UU => (0, Dp.jsx)(Uh, {
                  name: UU.name,
                  label: UU.label,
                  onPick: cU
                }, UU.name)))
              })]
            }, pU)
          }))
        })
      }));

    function ah(UU, pU) {
      var aU;
      const cU = ws(),
        [XU, dU] = (0, EU.useState)(void 0),
        HU = (0, EU.useRef)(void 0),
        sU = (0, EU.useRef)(0),
        hU = (0, EU.useRef)(void 0),
        DU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.meta.item) && void 0 !== aU ? aU : null,
        vU = !!UU && cU.isPending(UU.key);
      (0, EU.useEffect)((() => {
        if (!UU || vU || !pU || void 0 === XU || XU === DU) return;
        const aU = XU === HU.current && cU.gaveUpAt(UU.key) > sU.current && hU.current !== XU;
        (XU !== HU.current || aU) && cU.act(UU.key, null !== XU && void 0 !== XU ? XU : Ds.e, aU) && (aU && (hU.current = XU), HU.current = XU, sU.current = Date.now())
      }), [UU, vU, pU, XU, DU, cU]);
      const AU = (0, EU.useCallback)((UU => {
          HU.current = void 0, hU.current = void 0, dU(UU)
        }), []),
        nU = void 0 !== XU && XU !== DU && (vU || HU.current !== XU);
      return {
        searched: DU,
        shown: nU ? XU : DU,
        searchFor: AU,
        loading: nU || vU || null !== DU && !pU
      }
    }

    function Eh(UU, pU) {
      const {
        searched: aU,
        shown: cU,
        searchFor: XU,
        loading: dU
      } = ah(UU, pU), HU = (0, EU.useMemo)((() => es(null === UU || void 0 === UU ? void 0 : UU.meta.extra, null === UU || void 0 === UU ? void 0 : UU.meta.excluded, null === UU || void 0 === UU ? void 0 : UU.meta.names)), [null === UU || void 0 === UU ? void 0 : UU.meta.extra, null === UU || void 0 === UU ? void 0 : UU.meta.excluded, null === UU || void 0 === UU ? void 0 : UU.meta.names]), [sU, hU] = (0, EU.useState)(""), [DU, vU] = (0, EU.useState)(0), [AU, nU] = (0, EU.useState)("recent"), MU = (0, EU.useCallback)((UU => {
        hU(""), vU((UU => UU + 1)), XU(UU)
      }), [XU]), KU = "browse" === AU || "" !== sU.trim();
      return {
        searched: aU,
        shown: cU,
        searchFor: XU,
        loading: dU,
        catalogue: HU,
        names: null === UU || void 0 === UU ? void 0 : UU.meta.names,
        query: sU,
        setQuery: hU,
        searchBoxKey: DU,
        pickItem: MU,
        setView: nU,
        browsing: KU
      }
    }

    function ch(UU) {
      let {
        browser: pU,
        children: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), cU = ws();
      return (0, Dp.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Dp.jsx)("div", {
          className: "SmpSearch",
          children: (0, Dp.jsx)(Xp.e, {
            className: "SmpSearchInput",
            placeholderText: EU("smpShop:searchPlaceholder"),
            defaultValue: pU.query,
            onValueChange: UU => {
              pU.setQuery(UU), pU.searched && UU.trim() && pU.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const UU = ts(pU.catalogue, pU.query)[0];
              UU ? pU.pickItem(UU.name) : pU.query.trim() && cU.notify(EU("smpShop:noItemsFound", {
                query: pU.query.trim()
              }))
            }
          }, pU.searchBoxKey)
        }), aU]
      })
    }

    function Xh(UU) {
      let {
        browser: pU,
        recentLabel: aU,
        children: EU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)();
      return (0, Dp.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Dp.jsx)(fs, {
          options: [{
            value: "recent",
            label: aU
          }, {
            value: "browse",
            label: cU("smpShop:browseItems")
          }],
          value: pU.browsing ? "browse" : "recent",
          onChange: pU.setView,
          ariaLabel: cU("smpShop:show")
        }), !pU.browsing && EU]
      })
    }

    function dh(UU) {
      let {
        item: pU,
        names: aU,
        summary: EU,
        onBack: cU,
        children: XU
      } = UU;
      const {
        t: dU
      } = (0, hU.J)();
      return (0, Dp.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Dp.jsx)(Up.b, {
          className: "SmpBackButton",
          onClick: cU,
          children: dU("general:back")
        }), (0, Dp.jsx)(ns, {
          item: pU,
          size: "big"
        }), (0, Dp.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Dp.jsx)("b", {
            children: ys(aU, pU)
          }), EU && (0, Dp.jsx)("small", {
            children: EU
          })]
        }), XU]
      })
    }

    function Hh(UU) {
      let {
        browser: pU,
        className: aU,
        action: EU,
        above: cU,
        list: XU,
        summary: dU,
        recentLabel: HU,
        listControls: sU,
        onBack: hU
      } = UU;
      return (0, Dp.jsxs)("div", {
        className: Wa()("SmpScreen", aU),
        children: [(0, Dp.jsx)(ch, {
          browser: pU,
          children: EU
        }), pU.shown && (0, Dp.jsx)(dh, {
          item: pU.shown,
          names: pU.names,
          summary: !pU.loading && dU,
          onBack: () => {
            null === hU || void 0 === hU || hU(), pU.searchFor(null)
          },
          children: sU
        }), cU, pU.shown ? XU : (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)(Xh, {
            browser: pU,
            recentLabel: HU,
            children: sU
          }), pU.browsing ? (0, Dp.jsx)(ph, {
            items: pU.catalogue,
            query: pU.query,
            onPick: pU.pickItem
          }) : XU]
        })]
      })
    }

    function sh(UU, pU) {
      const aU = UU.map((UU => {
        let {
          meta: pU
        } = UU;
        return pU.pricePerItem
      }));
      return "min" === pU ? Math.min(...aU) : Math.max(...aU)
    }
    var hh = aU(11168);
    const Dh = (0, EU.memo)((function(UU) {
      var pU, aU, EU;
      const {
        t: cU
      } = (0, hU.J)(), XU = null === UU.seller, dU = UU.quantity * UU.pricePerItem;
      return (0, Dp.jsxs)(Vs, {
        className: UU.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Dp.jsx)(ns, {
          item: UU.item,
          amount: UU.quantity,
          size: UU.grid ? "big" : "normal",
          tier: null !== (pU = null === (aU = UU.enchant) || void 0 === aU ? void 0 : aU.tier) && void 0 !== pU ? pU : null
        }), (0, Dp.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Dp.jsx)("b", {
            children: (0, Dp.jsx)(as.c, {
              text: null !== (EU = UU.title) && void 0 !== EU ? EU : `${UU.quantity}x ${UU.item}`
            })
          }), (0, Dp.jsx)(Ms, {
            enchant: UU.enchant
          }), (0, Dp.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Dp.jsx)("span", {
              children: XU ? cU("smpShop:you") : (0, Dp.jsx)(as.c, {
                text: [{
                  entityName: UU.seller
                }]
              })
            }), (0, Dp.jsx)("span", {
              children: cU("smpShop:timeLeft", {
                time: Ns(UU.expiresAt)
              })
            })]
          })]
        }), (0, Dp.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Dp.jsx)(Ks, {
            amount: UU.pricePerItem
          }), (0, Dp.jsx)("small", {
            children: cU("smpShop:each")
          })]
        }), (0, Dp.jsx)(Up.c, {
          className: "SmpBuyButton",
          disabled: XU || !UU.canAfford && !UU.busy,
          loading: UU.busy,
          onClick: () => {
            UU.onBuy(UU.itemKey)
          },
          children: XU ? cU("smpShop:yours") : (0, Dp.jsx)(Ks, {
            amount: dU
          })
        })]
      })
    }));

    function vh() {
      const [UU, pU] = (0, hh.c)("smpMarketView", "list");
      return ["grid" === UU ? "grid" : "list", pU]
    }

    function Ah(UU) {
      let {
        view: pU,
        onChange: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return (0, Dp.jsx)(Nd.e, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: EU("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Dp.jsx)(Ep.d, {
            name: "list"
          }),
          ariaLabel: EU("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Dp.jsx)(Ep.d, {
            name: "grid-2"
          }),
          ariaLabel: EU("smpShop:gridView")
        }],
        value: pU,
        onChange: aU
      })
    }

    function nh(UU) {
      let {
        entries: pU,
        view: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), cU = ws(), XU = "grid" === aU;
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [!XU && (0, Dp.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Dp.jsx)("span", {}), (0, Dp.jsx)("span", {
            children: EU("smpShop:columnItem")
          }), (0, Dp.jsx)("span", {
            children: EU("smpShop:columnPriceEach")
          }), (0, Dp.jsx)("span", {
            children: EU("smpShop:columnTotal")
          })]
        }), (0, Dp.jsx)(Os.c, {
          lazyLoadedClassName: XU ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: us,
          observerUpdateDeps: [pU.length],
          children: pU.map((UU => {
            let {
              key: pU,
              item: aU,
              meta: EU
            } = UU;
            const dU = EU.quantity * EU.pricePerItem;
            return (0, Dp.jsx)(Dh, {
              itemKey: pU,
              item: EU.item,
              title: aU.customTitle,
              quantity: EU.quantity,
              pricePerItem: EU.pricePerItem,
              seller: EU.seller,
              expiresAt: EU.expiresAt,
              enchant: aU.enchant,
              busy: cU.isPending(pU) || null !== EU.seller && !1 === aU.canBuy,
              canAfford: cU.canAfford(aU, dU),
              grid: XU,
              onBuy: cU.act
            }, pU)
          }))
        }, aU)]
      })
    }
    const Mh = [1, 10, 100],
      Kh = [1, 10, 100, 999];

    function Vh(UU) {
      var pU, aU, cU, XU, dU, HU, sU, DU, vU, AU;
      const {
        t: nU
      } = (0, hU.J)(), MU = ws(), {
        creator: KU,
        mode: VU
      } = UU, [bU, CU] = (0, EU.useState)(null !== (pU = null === KU || void 0 === KU ? void 0 : KU.meta.item) && void 0 !== pU ? pU : null), [rU, TU] = (0, EU.useState)(1), [fU, WU] = (0, EU.useState)(0), [qU, lU] = (0, EU.useState)(""), [RU, FU] = (0, EU.useState)(0), PU = (0, EU.useRef)(bU), IU = (0, EU.useRef)(!1), [ZU, xU] = (0, EU.useState)(!1), zU = null !== (aU = null === KU || void 0 === KU ? void 0 : KU.meta.item) && void 0 !== aU ? aU : null, BU = null !== (cU = null === KU || void 0 === KU ? void 0 : KU.meta.owned) && void 0 !== cU ? cU : 0;
      (0, EU.useEffect)((() => {
        UU.searching || null === zU || zU === PU.current || (PU.current = zU, IU.current = !1, CU(zU), WU(0), TU("list" === VU ? Math.max(1, BU) : 1))
      }), [zU, UU.searching]);
      const uU = !!KU && !!bU && KU.meta.item === bU,
        YU = uU ? KU.meta.owned : null !== (XU = null === (dU = UU.inventory) || void 0 === dU || null === (HU = dU.find((UU => UU.item === bU))) || void 0 === HU ? void 0 : HU.quantity) && void 0 !== XU ? XU : 0,
        NU = "list" === VU ? Math.max(1, YU) : 45954,
        LU = null !== (sU = UU.prices[0]) && void 0 !== sU ? sU : null,
        GU = UU.prices.length ? Math.round(UU.prices.reduce(((UU, pU) => UU + pU), 0) / UU.prices.length) : null,
        SU = null === (DU = UU.inventory) || void 0 === DU || null === (vU = DU.find((UU => UU.item === bU))) || void 0 === vU ? void 0 : vU.sellPrice;
      (0, EU.useEffect)((() => {
        var UU;
        uU && (TU((UU => "list" === VU ? Math.min(Math.max(1, UU), Math.max(1, YU)) : UU)), IU.current || WU(null !== (UU = null !== LU && void 0 !== LU ? LU : GU) && void 0 !== UU ? UU : Math.max(1, null !== SU && void 0 !== SU ? SU : 1)))
      }), [uU, YU, bU, LU, GU]);
      const iU = UU => {
          IU.current = !0, WU(UU)
        },
        jU = pU => {
          var aU, EU, cU;
          PU.current = pU, IU.current = !1, xU(!1), lU(""), FU((UU => UU + 1)), CU(pU), WU(0), TU("list" === VU && null !== (aU = null === (EU = UU.inventory) || void 0 === EU || null === (cU = EU.find((UU => UU.item === pU))) || void 0 === cU ? void 0 : cU.quantity) && void 0 !== aU ? aU : 1), (null === KU || void 0 === KU ? void 0 : KU.meta.item) !== pU && UU.onPickItem(pU)
        },
        eU = rU * fU,
        QU = "list" === VU && null !== KU && void 0 !== KU && KU.meta.fee ? (0, Ds.j)(KU.meta.fee, eU) : 0,
        tU = !!KU && MU.isPending(KU.key),
        JU = uU && !UU.searching && rU >= 1 && fU >= 1 && ("order" === VU || YU >= rU) && !tU,
        yU = !!bU && !uU && !UU.searching && rU >= 1 && fU >= 1,
        kU = () => {
          JU ? MU.act(KU.key, `${rU}${Ds.h}${fU}`) : yU && (UU.onPickItem(bU), xU(!0))
        };
      (0, EU.useEffect)((() => {
        ZU && uU && !UU.searching && (xU(!1), kU())
      }), [ZU, uU, UU.searching]);
      const oU = !!bU && !uU && (UU.searching || ZU),
        gU = bU ? ys(UU.names, bU) : "",
        mU = (0, EU.useMemo)((() => ts(UU.catalogue, qU).slice(0, 8)), [UU.catalogue, qU]),
        wU = ("list" === VU ? Mh.filter((UU => UU < YU)) : Kh).map((UU => ({
          value: UU,
          label: String(UU)
        })));
      "list" === VU && YU > 0 && wU.push({
        value: YU,
        label: nU("smpShop:all", {
          count: YU
        })
      });
      const OU = [];
      return null !== LU && (LU > 1 && OU.push({
        value: LU - 1,
        label: nU("smpShop:undercut", {
          price: (0, Ds.i)(LU - 1)
        })
      }), OU.push({
        value: LU,
        label: nU("smpShop:lowest", {
          price: (0, Ds.i)(LU)
        })
      })), null !== GU && GU !== LU && OU.push({
        value: GU,
        label: nU("smpShop:average", {
          price: (0, Ds.i)(GU)
        })
      }), (0, Dp.jsxs)(la.e, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, Dp.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Dp.jsx)("b", {
            children: nU("list" === VU ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Dp.jsx)(bs, {
            className: "SmpIconButton",
            "aria-label": nU("smpShop:close"),
            onClick: UU.onClose,
            children: (0, Dp.jsx)(Ep.d, {
              name: "xmark"
            })
          })]
        }), "list" === VU && (0, Dp.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (AU = UU.inventory) && void 0 !== AU && AU.length ? UU.inventory.map((UU => {
            let {
              item: pU,
              quantity: aU
            } = UU;
            return (0, Dp.jsx)(bs, {
              title: pU,
              className: Wa()("SmpPickerSlot", {
                SmpPickerSlotOn: pU === bU
              }),
              onClick: () => {
                jU(pU)
              },
              children: (0, Dp.jsx)(ns, {
                item: pU,
                amount: aU
              })
            }, pU)
          })) : (0, Dp.jsx)("span", {
            className: "SmpMuted",
            children: nU("smpShop:nothingToList")
          })
        }), ("list" === VU || !bU) && (0, Dp.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Dp.jsx)(Xp.e, {
            className: "SmpSearchInput",
            placeholderText: nU("list" === VU ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: qU,
            onValueChange: lU,
            blurOnEnter: !0,
            onEnter: () => {
              mU[0] && jU(mU[0].name)
            }
          }, RU), mU.length > 0 && (0, Dp.jsx)("div", {
            className: "SmpPicker",
            children: mU.map((UU => {
              let {
                name: pU
              } = UU;
              return (0, Dp.jsx)(bs, {
                title: pU,
                className: Wa()("SmpPickerSlot", {
                  SmpPickerSlotOn: pU === bU
                }),
                onClick: () => {
                  jU(pU)
                },
                children: (0, Dp.jsx)(ns, {
                  item: pU
                })
              }, pU)
            }))
          })]
        }), bU && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsxs)("div", {
            className: "SmpPickedName",
            children: [gU, oU && (0, Dp.jsx)(Ws, {})]
          }), (0, Dp.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Dp.jsxs)("div", {
              className: "SmpField",
              children: [(0, Dp.jsxs)("span", {
                children: [nU("smpShop:quantity"), "list" === VU && uU && (0, Dp.jsx)("small", {
                  children: nU("smpShop:youHave", {
                    count: YU
                  })
                })]
              }), (0, Dp.jsx)(qs, {
                value: rU,
                onChange: TU,
                max: NU,
                label: nU("smpShop:quantity")
              }), (0, Dp.jsx)(fs, {
                options: wU,
                value: rU,
                onChange: TU,
                ariaLabel: nU("smpShop:quantity")
              })]
            }), (0, Dp.jsxs)("div", {
              className: "SmpField",
              children: [(0, Dp.jsx)("span", {
                children: nU("smpShop:pricePerItem")
              }), (0, Dp.jsx)(qs, {
                value: Math.max(1, fU),
                onChange: iU,
                max: 9999999,
                step: ls,
                label: nU("smpShop:pricePerItem")
              }), (0, Dp.jsx)(fs, {
                options: OU,
                value: fU,
                onChange: iU,
                ariaLabel: nU("smpShop:pricePerItem")
              })]
            })]
          }), "list" === VU && (0, Dp.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Dp.jsxs)("span", {
              children: [nU("smpShop:youGet"), " ", (0, Dp.jsx)(Ks, {
                amount: Math.max(0, eU - QU),
                exact: !0
              })]
            }), (0, Dp.jsx)("small", {
              children: QU > 0 ? nU("smpShop:listingFee", {
                fee: QU.toLocaleString("en-US")
              }) : nU("smpShop:listingRules")
            })]
          }), (0, Dp.jsx)(Up.m, {
            className: "SmpSubmit",
            disabled: !JU && !yU && !tU,
            loading: tU || oU || uU && UU.searching,
            onClick: kU,
            children: "list" === VU ? nU("smpShop:listButton", {
              count: rU,
              item: gU
            }) : (0, Dp.jsxs)(Dp.Fragment, {
              children: [nU("smpShop:orderButton", {
                count: rU,
                item: gU
              }), " ", fU >= 1 && (0, Dp.jsx)(Ks, {
                amount: eU
              })]
            })
          })]
        })]
      })
    }

    function bh(UU) {
      for (const pU in UU)
        if ("sell" === UU[pU].smp) return zs(UU[pU].items, "sell").filter((UU => {
          let {
            item: pU
          } = UU;
          return !pU.enchant
        })).map((UU => {
          let {
            meta: pU
          } = UU;
          return {
            item: pU.item,
            quantity: pU.quantity,
            sellPrice: pU.pricePerItem
          }
        }));
      return []
    }

    function Ch() {
      var UU;
      const {
        t: pU
      } = (0, hU.J)(), aU = ws(), cU = null === (UU = aU.shopInfo[aU.categoryKey]) || void 0 === UU ? void 0 : UU.items, XU = Bs(cU, "search"), dU = Bs(cU, "creator"), HU = zs(cU, "enchantedCreator"), sU = zs(cU, "listing"), DU = Bs(cU, "empty"), vU = Eh(XU, sU.length > 0 || null !== DU), {
        searched: AU,
        shown: nU,
        loading: MU
      } = vU, [KU, VU] = (0, EU.useState)(!1), [bU, CU] = vh(), rU = "grid" === bU, TU = (0, EU.useMemo)((() => sU.filter((UU => {
        let {
          meta: pU
        } = UU;
        return null !== pU.seller && pU.item === AU
      })).map((UU => {
        let {
          meta: pU
        } = UU;
        return pU.pricePerItem
      })).sort(((UU, pU) => UU - pU))), [sU, AU]), fU = (0, EU.useMemo)((() => {
        const UU = new Set(vU.catalogue.map((UU => {
          let {
            name: pU
          } = UU;
          return pU
        })));
        return bh(aU.shopInfo).filter((pU => {
          let {
            item: aU
          } = pU;
          return UU.has(aU)
        }))
      }), [aU.shopInfo, vU.catalogue]);
      return (0, Dp.jsx)(Hh, {
        browser: vU,
        className: "SmpMarketTab",
        recentLabel: pU("smpShop:recentlyListed"),
        action: (0, Dp.jsx)(Up.m, {
          className: "SmpSellButton",
          onClick: () => {
            VU((UU => !UU))
          },
          children: pU("smpShop:sell")
        }),
        above: KU && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)(Vh, {
            mode: "list",
            creator: dU,
            inventory: fU,
            catalogue: vU.catalogue,
            names: vU.names,
            searching: MU,
            prices: TU,
            onPickItem: vU.searchFor,
            onClose: () => {
              VU(!1)
            }
          }), HU.length > 0 && (0, Dp.jsx)(rh, {
            entries: HU
          })]
        }),
        listControls: (0, Dp.jsx)(Ah, {
          view: bU,
          onChange: CU
        }),
        summary: nU && (sU.length > 0 ? pU(1 === sU.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: sU.length,
          price: (0, Ds.i)(sh(sU, "min"))
        }) : pU("smpShop:noOneSelling", {
          item: ys(vU.names, nU)
        })),
        list: MU ? (0, Dp.jsx)(Cs, {
          grid: rU
        }) : sU.length > 0 ? (0, Dp.jsx)(nh, {
          entries: sU,
          view: bU
        }) : DU ? (0, Dp.jsx)(Ts, {
          entry: DU
        }) : (0, Dp.jsx)(Cs, {
          count: 3,
          grid: rU
        })
      })
    }

    function rh(UU) {
      let {
        entries: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), cU = ws(), [XU, dU] = (0, EU.useState)({});
      return (0, Dp.jsx)("div", {
        className: "SmpList",
        children: pU.map((UU => {
          var pU, EU, HU;
          let {
            key: sU,
            item: hU,
            meta: DU
          } = UU;
          const vU = null !== (pU = XU[sU]) && void 0 !== pU ? pU : 1;
          return (0, Dp.jsxs)(Vs, {
            className: "SmpRow",
            children: [(0, Dp.jsx)(ns, {
              item: DU.item,
              amount: DU.quantity,
              tier: null !== (EU = null === (HU = hU.enchant) || void 0 === HU ? void 0 : HU.tier) && void 0 !== EU ? EU : null
            }), (0, Dp.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Dp.jsx)("b", {
                children: (0, Dp.jsx)(as.c, {
                  text: hU.customTitle
                })
              }), (0, Dp.jsx)(Ms, {
                enchant: hU.enchant
              })]
            }), (0, Dp.jsx)(qs, {
              value: vU,
              onChange: UU => {
                dU({
                  ...XU,
                  [sU]: UU
                })
              },
              max: 9999999,
              step: ls,
              label: aU("smpShop:pricePerItem")
            }), (0, Dp.jsxs)(Up.m, {
              loading: cU.isPending(sU),
              onClick: () => {
                cU.act(sU, String(vU))
              },
              children: [aU("smpShop:list"), " ", (0, Dp.jsx)(Ks, {
                amount: vU
              })]
            })]
          }, sU)
        }))
      })
    }
    const Th = (0, EU.memo)((function(UU) {
      let {
        itemKey: pU,
        item: aU,
        quantity: EU,
        pricePerItem: cU,
        tier: XU,
        selected: dU,
        onSelect: HU
      } = UU;
      return (0, Dp.jsxs)(bs, {
        className: Wa()("SmpInventorySlot", {
          SmpInventorySlotOn: dU
        }),
        title: aU,
        onClick: () => {
          HU(pU)
        },
        children: [(0, Dp.jsx)(ns, {
          item: aU,
          amount: EU,
          tier: XU
        }), (0, Dp.jsx)(Ks, {
          amount: cU
        })]
      })
    }));

    function fh() {
      var UU;
      const {
        t: pU
      } = (0, hU.J)(), aU = ws(), cU = null === (UU = aU.shopInfo[aU.categoryKey]) || void 0 === UU ? void 0 : UU.items, XU = zs(cU, "sell"), dU = Bs(cU, "empty"), [HU, sU] = (0, EU.useState)(null), [DU, vU] = (0, EU.useState)({}), AU = XU.find((UU => {
        let {
          key: pU
        } = UU;
        return pU === HU
      }));
      return 0 === XU.length ? (0, Dp.jsx)("div", {
        className: "SmpScreen",
        children: (0, Dp.jsx)(rs, {
          title: dU ? (0, Dp.jsx)(as.c, {
            text: dU.item.customTitle
          }) : pU("smpShop:nothingToSell"),
          children: dU && (0, Dp.jsx)(as.c, {
            text: dU.item.description
          })
        })
      }) : (0, Dp.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Dp.jsx)("div", {
          className: "SmpInventoryGrid",
          children: XU.map((UU => {
            var pU, aU;
            let {
              key: EU,
              item: cU,
              meta: XU
            } = UU;
            return (0, Dp.jsx)(Th, {
              itemKey: EU,
              item: XU.item,
              quantity: XU.quantity,
              pricePerItem: XU.pricePerItem,
              tier: null !== (pU = null === (aU = cU.enchant) || void 0 === aU ? void 0 : aU.tier) && void 0 !== pU ? pU : null,
              selected: EU === HU,
              onSelect: sU
            }, EU)
          }))
        }), (0, Dp.jsx)(la.e, {
          level: 3,
          surface: "panel",
          className: Wa()("SmpSellBar", {
            SmpSellBarIdle: !AU
          }),
          children: AU ? (0, Dp.jsx)(Wh, {
            entry: AU,
            choice: os(AU.item, DU[AU.key]),
            onChoose: UU => {
              vU({
                ...DU,
                [AU.key]: UU
              })
            }
          }) : (0, Dp.jsx)("span", {
            className: "SmpMuted",
            children: pU("smpShop:tapToSell")
          })
        })]
      })
    }

    function Wh(UU) {
      var pU, aU, EU, cU;
      let {
        entry: XU,
        choice: dU,
        onChoose: HU
      } = UU;
      const {
        t: sU
      } = (0, hU.J)(), DU = ws(), {
        key: vU,
        item: AU,
        meta: nU
      } = XU, MU = Gs("dropdown" === (null === (pU = AU.userInput) || void 0 === pU ? void 0 : pU.type) ? AU.userInput.dropdownOptions : []), KU = null === dU ? 0 : -(0, jH.e)(AU, dU);
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [(0, Dp.jsx)(ns, {
          item: nU.item,
          amount: nU.quantity,
          tier: null !== (aU = null === (EU = AU.enchant) || void 0 === EU ? void 0 : EU.tier) && void 0 !== aU ? aU : null
        }), (0, Dp.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Dp.jsx)("b", {
            children: (0, Dp.jsx)(as.c, {
              text: null !== (cU = AU.customTitle) && void 0 !== cU ? cU : nU.item
            })
          }), (0, Dp.jsx)(Ms, {
            enchant: AU.enchant
          }), (0, Dp.jsx)("small", {
            children: sU("smpShop:sellEach", {
              count: nU.quantity
            })
          })]
        }), (0, Dp.jsx)(fs, {
          options: MU.map((UU => {
            let {
              label: pU,
              quantity: aU,
              isAll: EU
            } = UU;
            return {
              value: pU,
              label: EU ? sU("smpShop:all", {
                count: aU
              }) : String(aU)
            }
          })),
          value: dU,
          onChange: HU,
          ariaLabel: sU("smpShop:quantity")
        }), (0, Dp.jsxs)(Up.m, {
          loading: DU.isPending(vU),
          disabled: null === dU,
          onClick: () => {
            DU.act(vU, dU)
          },
          children: [sU("smpShop:sellButton"), " ", (0, Dp.jsx)(Ks, {
            amount: KU
          })]
        })]
      })
    }
    var qh = aU(4883),
      lh = aU(2955),
      Rh = aU(2857),
      Fh = aU(4876);

    function Ph(UU) {
      let {
        count: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), EU = (0, XU.d)().userContext.getPlayerRanks().includes(zp.e.rank), cU = (0, Rh.f)(), dU = EU ? qh.j : qh.h;
      return (0, Dp.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [aU(pU > dU ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: pU,
          limit: dU
        }), !EU && cU && (0, Dp.jsxs)(bs, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, Fh.o)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, Dp.jsx)(lh.e, {}), " ", aU("smpShop:hyperRankUpTo", {
            count: qh.j
          })]
        })]
      })
    }

    function Ih() {
      var UU;
      const {
        t: pU
      } = (0, hU.J)(), aU = ws(), EU = null === (UU = aU.shopInfo[aU.categoryKey]) || void 0 === UU ? void 0 : UU.items, cU = zs(EU, "collect"), XU = zs(EU, "myListing"), dU = (UU, pU) => aU.isPending(UU) || !1 === pU.canBuy;
      return (0, Dp.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Dp.jsx)("h3", {
          className: "SmpSectionTitle",
          children: pU("smpShop:readyToCollect")
        }), cU.length > 0 ? (0, Dp.jsx)("div", {
          className: "SmpList",
          children: cU.map((UU => {
            var EU, cU;
            let {
              key: XU,
              item: HU,
              meta: sU
            } = UU;
            return (0, Dp.jsxs)(Vs, {
              className: "SmpRow",
              children: [(0, Dp.jsx)(ns, {
                item: "sold" === sU.type ? "Gold Coin" : sU.item,
                amount: "sold" === sU.type ? 0 : sU.quantity,
                tier: null !== (EU = null === (cU = HU.enchant) || void 0 === cU ? void 0 : cU.tier) && void 0 !== EU ? EU : null
              }), (0, Dp.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Dp.jsx)("b", {
                  children: (0, Dp.jsx)(as.c, {
                    text: HU.customTitle
                  })
                }), (0, Dp.jsx)(Ms, {
                  enchant: HU.enchant
                }), (0, Dp.jsx)("small", {
                  children: (0, Dp.jsx)(as.c, {
                    text: HU.description
                  })
                })]
              }), (0, Dp.jsx)(Up.j, {
                loading: dU(XU, HU),
                onClick: () => {
                  aU.act(XU)
                },
                children: pU("smpShop:collect")
              })]
            }, XU)
          }))
        }) : (0, Dp.jsx)(rs, {
          title: pU("smpShop:nothingToCollect"),
          children: pU("smpShop:nothingToCollectHint")
        }), (0, Dp.jsx)(Ph, {
          count: XU.length
        }), XU.length > 0 ? (0, Dp.jsx)("div", {
          className: "SmpList",
          children: XU.map((UU => {
            var EU, cU;
            let {
              key: XU,
              item: HU,
              meta: sU
            } = UU;
            return (0, Dp.jsxs)(Vs, {
              className: "SmpRow",
              children: [(0, Dp.jsx)(ns, {
                item: sU.item,
                amount: sU.quantity,
                tier: null !== (EU = null === (cU = HU.enchant) || void 0 === cU ? void 0 : cU.tier) && void 0 !== EU ? EU : null
              }), (0, Dp.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Dp.jsx)("b", {
                  children: (0, Dp.jsx)(as.c, {
                    text: HU.customTitle
                  })
                }), (0, Dp.jsx)(Ms, {
                  enchant: HU.enchant
                }), (0, Dp.jsx)("small", {
                  children: pU("smpShop:timeLeft", {
                    time: Ns(sU.expiresAt)
                  })
                })]
              }), (0, Dp.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Dp.jsx)(Ks, {
                  amount: sU.pricePerItem
                }), (0, Dp.jsx)("small", {
                  children: pU("smpShop:each")
                })]
              }), (0, Dp.jsx)(Up.K, {
                loading: dU(XU, HU),
                onClick: () => {
                  aU.act(XU)
                },
                children: pU("smpShop:cancel")
              })]
            }, XU)
          }))
        }) : (0, Dp.jsx)(rs, {
          title: pU("smpShop:noActiveListings"),
          children: pU("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Zh(UU) {
      let {
        done: pU,
        of: aU
      } = UU;
      return (0, Dp.jsx)("span", {
        className: "SmpProgress",
        children: (0, Dp.jsx)("i", {
          style: {
            width: `${Math.min(100,pU/Math.max(1,aU)*100)}%`
          }
        })
      })
    }

    function xh(UU) {
      var pU, aU, EU;
      let {
        entry: cU,
        choice: XU,
        onChoose: dU
      } = UU;
      const {
        t: HU
      } = (0, hU.J)(), sU = ws(), {
        key: DU,
        item: vU,
        meta: AU
      } = cU, nU = "dropdown" === (null === (pU = vU.userInput) || void 0 === pU ? void 0 : pU.type) ? vU.userInput.dropdownOptions : [], MU = !0 === AU.processing, KU = null !== AU.creator && (AU.owned > 0 || MU), VU = KU && AU.owned > 0 ? Gs(nU) : [], bU = null === XU ? 0 : null !== (aU = null === (EU = VU.find((UU => UU.label === XU))) || void 0 === EU ? void 0 : EU.quantity) && void 0 !== aU ? aU : 0;
      return (0, Dp.jsxs)(Vs, {
        className: "SmpRow SmpOrderRow",
        children: [(0, Dp.jsx)(ns, {
          item: AU.item
        }), (0, Dp.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Dp.jsx)("b", {
            children: (0, Dp.jsx)(as.c, {
              text: vU.customTitle
            })
          }), (0, Dp.jsxs)("small", {
            children: [(0, Dp.jsx)(Ks, {
              amount: AU.pricePerItem
            }), " ", HU("smpShop:each"), " \xb7", " ", null === AU.creator ? HU("smpShop:you") : (0, Dp.jsx)(as.c, {
              text: [{
                entityName: AU.creator
              }]
            })]
          }), (0, Dp.jsx)(Zh, {
            done: AU.delivered,
            of: AU.wanted
          })]
        }), KU ? (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)(fs, {
            options: VU.map((UU => {
              let {
                label: pU,
                quantity: aU,
                isAll: EU
              } = UU;
              return {
                value: pU,
                label: EU ? HU("smpShop:max", {
                  count: aU
                }) : String(aU)
              }
            })),
            value: XU,
            onChange: dU,
            ariaLabel: HU("smpShop:quantity")
          }), (0, Dp.jsxs)(Up.m, {
            loading: sU.isPending(DU) || MU,
            disabled: null === XU,
            onClick: () => {
              sU.act(DU, XU)
            },
            children: [HU("smpShop:deliver"), " ", (0, Dp.jsx)(Ks, {
              amount: bU * AU.pricePerItem
            })]
          })]
        }) : (0, Dp.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === AU.creator ? HU("smpShop:yourOrder") : HU("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function zh() {
      var UU;
      const {
        t: pU
      } = (0, hU.J)(), aU = ws(), cU = null === (UU = aU.shopInfo[aU.categoryKey]) || void 0 === UU ? void 0 : UU.items, XU = Bs(cU, "search"), dU = Bs(cU, "creator"), HU = zs(cU, "order"), sU = Bs(cU, "empty"), DU = Eh(XU, HU.length > 0 || null !== sU), [vU, AU] = (0, EU.useState)(!1), [nU, MU] = (0, EU.useState)({});
      return (0, Dp.jsx)(Hh, {
        browser: DU,
        recentLabel: pU("smpShop:recentOrders"),
        action: (0, Dp.jsx)(Up.m, {
          onClick: () => {
            AU((UU => !UU))
          },
          children: pU("smpShop:createOrder")
        }),
        above: vU && (0, Dp.jsx)(Vh, {
          mode: "order",
          creator: dU,
          catalogue: DU.catalogue,
          names: DU.names,
          searching: DU.loading,
          prices: [],
          onPickItem: DU.searchFor,
          onClose: () => {
            AU(!1)
          }
        }),
        onBack: () => {
          AU(!1)
        },
        summary: HU.length > 0 && pU(1 === HU.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: HU.length,
          price: (0, Ds.i)(sh(HU, "max"))
        }),
        list: DU.loading ? (0, Dp.jsx)(Cs, {}) : HU.length > 0 ? (0, Dp.jsx)(Os.c, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: us,
          observerUpdateDeps: [HU.length],
          children: HU.map((UU => (0, Dp.jsx)(xh, {
            entry: UU,
            choice: os(UU.item, nU[UU.key]),
            onChoose: pU => {
              MU({
                ...nU,
                [UU.key]: pU
              })
            }
          }, UU.key)))
        }) : sU ? (0, Dp.jsx)(Ts, {
          entry: sU
        }) : (0, Dp.jsx)(Cs, {
          count: 3
        })
      })
    }

    function Bh() {
      var UU;
      const {
        t: pU
      } = (0, hU.J)(), aU = ws(), EU = zs(null === (UU = aU.shopInfo[aU.categoryKey]) || void 0 === UU ? void 0 : UU.items, "myOrder");
      return 0 === EU.length ? (0, Dp.jsx)("div", {
        className: "SmpScreen",
        children: (0, Dp.jsx)(rs, {
          title: pU("smpShop:noOrders"),
          children: pU("smpShop:noOrdersHint")
        })
      }) : (0, Dp.jsx)("div", {
        className: "SmpScreen",
        children: (0, Dp.jsx)("div", {
          className: "SmpList",
          children: EU.map((UU => {
            let {
              key: EU,
              item: cU,
              meta: XU
            } = UU;
            const dU = aU.isPending(EU) || !1 === cU.canBuy;
            return (0, Dp.jsxs)(Vs, {
              className: "SmpRow",
              children: [(0, Dp.jsx)(ns, {
                item: XU.item,
                amount: XU.collectable
              }), (0, Dp.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Dp.jsx)("b", {
                  children: (0, Dp.jsx)(as.c, {
                    text: cU.customTitle
                  })
                }), (0, Dp.jsxs)("small", {
                  children: [(0, Dp.jsx)(Ks, {
                    amount: XU.pricePerItem
                  }), " ", pU("smpShop:each"), XU.collectable > 0 && ` \xb7 ${pU("smpShop:readyCount",{count:XU.collectable})}`]
                }), (0, Dp.jsx)(Zh, {
                  done: XU.delivered,
                  of: XU.wanted
                })]
              }), XU.collectable > 0 ? (0, Dp.jsx)(Up.j, {
                loading: dU,
                onClick: () => {
                  aU.act(EU)
                },
                children: pU("smpShop:collectCount", {
                  count: XU.collectable
                })
              }) : (0, Dp.jsx)(Up.K, {
                loading: dU,
                onClick: () => {
                  aU.act(EU)
                },
                children: pU("smpShop:cancel")
              })]
            }, EU)
          }))
        })
      })
    }
    const uh = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Yh = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Nh(UU, pU) {
      let aU = !1;
      const EU = {};
      for (const cU in UU) pU(cU, UU[cU]) ? EU[cU] = UU[cU] : aU = !0;
      return aU ? EU : UU
    }

    function Lh(UU) {
      var pU, aU, cU, XU;
      const {
        show: dU,
        shopInfo: HU,
        selectedCategoryKey: sU
      } = UU, {
        t: DU
      } = (0, hU.J)(), vU = null !== sU && void 0 !== sU ? sU : "", AU = xs(HU, vU), nU = null === (pU = HU[vU]) || void 0 === pU ? void 0 : pU.items, MU = null !== AU, [KU, VU] = (0, EU.useState)({}), [bU, CU] = (0, EU.useState)([]), [rU, TU] = (0, EU.useState)(!1), [fU, WU] = (0, EU.useState)(null), [, qU] = (0, EU.useState)(0), lU = (0, EU.useRef)(0), RU = (0, EU.useRef)({}), FU = (0, EU.useRef)({
        items: nU,
        pending: KU,
        shopInfo: HU,
        active: MU,
        show: dU,
        canAfford: UU.canAfford,
        buy: UU.buy
      });
      FU.current = {
        items: nU,
        pending: KU,
        shopInfo: HU,
        active: MU,
        show: dU,
        canAfford: UU.canAfford,
        buy: UU.buy
      };
      const PU = (0, EU.useCallback)((UU => {
        lU.current++;
        const pU = lU.current;
        CU((aU => [{
          id: pU,
          text: UU
        }, ...aU].slice(0, 8))), WU(pU)
      }), []);
      (0, EU.useEffect)((() => {
        if (null === fU) return;
        const UU = setTimeout((() => {
          WU(null)
        }), hs.b);
        return () => {
          clearTimeout(UU)
        }
      }), [fU]), (0, EU.useEffect)((() => {
        const pU = UU.message;
        if (!pU) return;
        const {
          shopInfo: aU,
          active: EU,
          items: cU
        } = FU.current, XU = null !== pU.categoryKey ? null !== xs(aU, pU.categoryKey) : EU;
        (XU || EU) && PU(pU.text), XU && VU((UU => Nh(UU, (UU => {
          var pU, aU;
          return !uh.has(null === cU || void 0 === cU || null === (pU = cU[UU]) || void 0 === pU || null === (aU = pU.smp) || void 0 === aU ? void 0 : aU.kind)
        }))))
      }), [UU.message, PU]), (0, EU.useEffect)((() => {
        VU((UU => Nh(UU, ((UU, pU) => gs(null === nU || void 0 === nU ? void 0 : nU[UU]) === pU.snapshot))))
      }), [HU, nU]);
      const IU = Object.keys(KU).length > 0;
      (0, EU.useEffect)((() => {
        if (!IU) return;
        const UU = setInterval((() => {
          const {
            pending: UU,
            items: pU,
            show: aU
          } = FU.current;
          if (!aU) return;
          qU((UU => UU + 1));
          const EU = Date.now(),
            cU = Object.keys(UU).filter((aU => EU - UU[aU].at >= 12e3 && gs(null === pU || void 0 === pU ? void 0 : pU[aU]) === UU[aU].snapshot));
          if (0 === cU.length) return;
          const XU = cU.some((aU => {
            var EU, cU;
            return "search" !== (null === pU || void 0 === pU || null === (EU = pU[aU]) || void 0 === EU || null === (cU = EU.smp) || void 0 === cU ? void 0 : cU.kind) || UU[aU].resend
          }));
          for (const dU of cU) RU.current[dU] = EU;
          VU((UU => Nh(UU, (UU => !cU.includes(UU))))), XU && PU(DU("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(UU)
        }
      }), [IU]), (0, EU.useEffect)((() => {
        VU({})
      }), [vU]), (0, EU.useEffect)((() => {
        dU || TU(!1)
      }), [dU]);
      const ZU = (0, EU.useCallback)((function(UU, pU) {
          let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: EU,
            pending: cU,
            canAfford: XU,
            buy: dU
          } = FU.current, HU = null === EU || void 0 === EU ? void 0 : EU[UU];
          if (!HU || UU in cU || !1 === HU.canBuy) return !1;
          if (!XU(HU, (0, jH.e)(HU, pU))) return !1;
          dU(UU, HU, pU);
          const sU = {
            snapshot: gs(HU),
            at: Date.now(),
            resend: aU
          };
          return FU.current.pending = {
            ...FU.current.pending,
            [UU]: sU
          }, VU((pU => ({
            ...pU,
            [UU]: sU
          }))), !0
        }), []),
        xU = (0, EU.useMemo)((() => ({
          shopInfo: HU,
          categoryKey: vU,
          canAfford: UU.canAfford,
          isPending: UU => UU in KU,
          gaveUpAt: UU => {
            var pU;
            return null !== (pU = RU.current[UU]) && void 0 !== pU ? pU : 0
          },
          act: ZU,
          notify: PU
        })), [HU, vU, UU.canAfford, KU, ZU, PU]),
        zU = Math.min(...Object.values(KU).map((UU => UU.at))),
        BU = IU && Date.now() - zU > 1500,
        uU = bU.length > 1,
        YU = null !== (aU = null === (cU = HU[vU]) || void 0 === cU ? void 0 : cU.customTitle) && void 0 !== aU ? aU : vU,
        NU = null === (XU = HU[vU]) || void 0 === XU ? void 0 : XU.description;
      let LU = null;
      return "market" === AU ? LU = (0, Dp.jsx)(Ch, {}) : "sell" === AU ? LU = (0, Dp.jsx)(fh, {}) : "collect" === AU ? LU = (0, Dp.jsx)(Ih, {}) : "orders" === AU ? LU = (0, Dp.jsx)(zh, {}) : "myOrders" === AU && (LU = (0, Dp.jsx)(Bh, {})), (0, Dp.jsx)(ms.Provider, {
        value: xU,
        children: (0, Dp.jsx)("div", {
          className: "SmpShopHost",
          hidden: !MU,
          children: (0, Dp.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Dp.jsx)("header", {
              className: "SmpHeader",
              children: (0, Dp.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Dp.jsxs)("h2", {
                  children: [AU && (0, Dp.jsx)(Ep.d, {
                    name: Yh[AU]
                  }), DU(YU)]
                }), NU && (0, Dp.jsx)("p", {
                  children: (0, Dp.jsx)(as.c, {
                    text: NU
                  })
                })]
              })
            }), (0, Dp.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: dU && LU
            }), (0, Dp.jsxs)("button", {
              type: "button",
              className: Wa()("SmpStatus", {
                SmpStatusWaiting: IU,
                SmpStatusFresh: !IU && null !== fU,
                SmpStatusHasHistory: uU
              }),
              "aria-live": "polite",
              "aria-expanded": uU ? rU : void 0,
              onClick: () => {
                uU && TU((UU => !UU))
              },
              children: [IU ? (0, Dp.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Dp.jsx)(Ws, {}), DU(BU ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : bU[0] ? (0, Dp.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Dp.jsx)(as.c, {
                  text: bU[0].text
                })
              }, bU[0].id) : (0, Dp.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: DU("smpShop:ready")
              }), uU && (0, Dp.jsx)("small", {
                children: DU("smpShop:recentMessages", {
                  count: bU.length
                })
              })]
            }), rU && uU && (0, Dp.jsx)(la.e, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: bU.map((UU => (0, Dp.jsx)("div", {
                children: (0, Dp.jsx)(as.c, {
                  text: UU.text
                })
              }, UU.id)))
            })]
          })
        })
      })
    }
    var Gh = aU(2791),
      Sh = aU(10760);
    const ih = "\x1floadout";

    function jh(UU, pU) {
      var aU;
      return !!pU && !(null === (aU = UU[pU]) || void 0 === aU || !aU.loadout)
    }

    function eh(UU) {
      const pU = [];
      for (const aU in UU) {
        const EU = UU[aU].loadout;
        EU && pU.push({
          categoryKey: aU,
          config: EU
        })
      }
      return pU.sort(((UU, pU) => Qh(UU.config) - Qh(pU.config)))
    }

    function Qh(UU) {
      return "gun" === UU.slot ? 0 : UU.tier
    }

    function th(UU) {
      const pU = [];
      for (const aU of (0, hs.j)(UU)) UU[aU].loadout ? pU.includes(ih) || pU.push(ih) : pU.push(aU);
      return pU
    }

    function Jh(UU, pU) {
      const aU = [];
      for (const EU in UU) {
        const cU = UU[EU].loadout;
        (null === cU || void 0 === cU ? void 0 : cU.kind) === pU && aU.push({
          key: EU,
          item: UU[EU],
          meta: cU
        })
      }
      return aU.sort(((UU, pU) => {
        const aU = kh(UU.meta) - kh(pU.meta);
        return 0 !== aU ? aU : UU.meta.free !== pU.meta.free ? UU.meta.free ? -1 : 1 : UU.key.localeCompare(pU.key)
      }))
    }
    const yh = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function kh(UU) {
      return "gun" === UU.kind ? yh.indexOf(UU.gunClass) : 0
    }
    const oh = ["damage", "fireRate", "accuracy"];

    function gh(UU, pU) {
      var aU, EU, cU;
      const XU = Sh.d[UU];
      if (!XU) return null;
      const dU = {
        ...XU,
        ...pU
      };
      return {
        damage: dU.damage * (null !== (aU = dU.shotPelletCount) && void 0 !== aU ? aU : 1),
        fireRate: mh(dU.fireRate, null !== (EU = dU.burstCount) && void 0 !== EU ? EU : 1, null !== (cU = dU.burstDelay) && void 0 !== cU ? cU : 0),
        accuracy: -(dU.altInaccuracyStanding + dU.altInaccuracyFromShot),
        clipSize: dU.clipSize
      }
    }

    function mh(UU, pU, aU) {
      return 6e4 * pU / (6e4 / UU + (pU - 1) * aU)
    }

    function wh(UU) {
      const pU = {},
        aU = {};
      for (const cU of oh) {
        pU[cU] = -1 / 0, aU[cU] = 1 / 0;
        for (const EU in UU) pU[cU] = Math.max(pU[cU], UU[EU][cU]), aU[cU] = Math.min(aU[cU], UU[EU][cU])
      }
      const EU = {};
      for (const cU in UU) {
        EU[cU] = {};
        for (const XU of oh) EU[cU][XU] = Math.max(.06, Oh(XU, UU[cU][XU], pU[XU], aU[XU]))
      }
      return EU
    }

    function Oh(UU, pU, aU, EU) {
      if ("accuracy" !== UU) return aU <= 0 ? 1 : pU / aU;
      const cU = Math.sqrt(-EU) - Math.sqrt(-aU);
      return cU <= 0 ? 1 : 1 - (Math.sqrt(-pU) - Math.sqrt(-aU)) / cU * .94
    }

    function UD(UU, pU) {
      const aU = Math.max(Math.abs(UU), Math.abs(pU), 1);
      return Math.abs(UU - pU) / aU < .05 ? null : UU > pU ? "better" : "worse"
    }

    function pD(UU) {
      let {
        iconName: pU
      } = UU;
      return DU.gameBridge.lookup("isItemName", pU) ? (0, Dp.jsx)(yH.d, {
        itemName: pU,
        amount: 1
      }) : (0, Dp.jsx)(Ep.d, {
        name: pU,
        className: "2x"
      })
    }

    function aD(UU) {
      let {
        currency: pU,
        className: aU,
        iconRef: EU
      } = UU;
      return (0, Dp.jsx)("span", {
        ref: EU,
        className: aU,
        style: {
          color: pU.iconColour
        },
        children: (0, Dp.jsx)(pD, {
          iconName: pU.icon
        })
      })
    }
    const ED = {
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

    function cD(UU) {
      let {
        entry: pU,
        stats: aU,
        bars: EU,
        compared: cU,
        buy: XU,
        canAfford: dU,
        currency: HU
      } = UU;
      const {
        t: sU
      } = (0, hU.J)(), {
        meta: DU
      } = pU;
      return (0, Dp.jsxs)("div", {
        className: Wa()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: DU.equipped,
          LoadoutCardLocked: !DU.unlocked
        }),
        children: [!DU.unlocked && (0, Dp.jsx)(Ep.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Dp.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Dp.jsx)(yH.d, {
            itemName: DU.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Dp.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Dp.jsx)("b", {
            children: pU.key
          }), (0, Dp.jsxs)("small", {
            children: [sU(ED[DU.gunClass]), aU && (0, Dp.jsxs)(Dp.Fragment, {
              children: [" \xb7 ", sU("loadoutShop:rounds", {
                count: aU.clipSize
              })]
            })]
          })]
        }), aU && EU && (0, Dp.jsx)("div", {
          className: "LoadoutStats",
          children: oh.map((UU => {
            const pU = cU ? UD(aU[UU], cU[UU]) : null;
            return (0, Dp.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Dp.jsx)("span", {
                children: sU(`loadoutShop:${UU}`)
              }), (0, Dp.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Dp.jsx)("i", {
                  className: Wa()({
                    LoadoutBarBetter: "better" === pU,
                    LoadoutBarWorse: "worse" === pU
                  }),
                  style: {
                    width: 100 * EU[UU] + "%"
                  }
                })
              })]
            }, UU)
          }))
        }), (0, Dp.jsx)(dD, {
          entry: pU,
          buy: XU,
          canAfford: dU,
          currency: HU
        })]
      })
    }

    function XD(UU) {
      let {
        entry: pU,
        buy: aU,
        canAfford: EU,
        currency: cU
      } = UU;
      const {
        meta: XU
      } = pU;
      return (0, Dp.jsxs)("div", {
        className: Wa()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: XU.equipped,
          LoadoutCardLocked: !XU.unlocked
        }),
        children: [!XU.unlocked && (0, Dp.jsx)(Ep.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Dp.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Dp.jsx)(Ep.d, {
            name: XU.icon
          })
        }), (0, Dp.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Dp.jsx)("b", {
            children: pU.key
          }), (0, Dp.jsx)("small", {
            children: XU.description
          })]
        }), (0, Dp.jsx)(dD, {
          entry: pU,
          buy: aU,
          canAfford: EU,
          currency: cU
        })]
      })
    }

    function dD(UU) {
      let {
        entry: pU,
        buy: aU,
        canAfford: EU,
        currency: cU
      } = UU;
      const {
        t: XU
      } = (0, hU.J)(), {
        meta: dU,
        item: HU
      } = pU, sU = () => {
        aU(pU.key, HU)
      };
      return (0, Dp.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [dU.equipped && (0, Dp.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Dp.jsx)(Ep.d, {
            name: "check"
          }), XU("loadoutShop:equipped")]
        }), dU.unlocked && !dU.equipped && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)("span", {
            className: "LoadoutCardState",
            children: dU.free ? XU("loadoutShop:free") : XU("loadoutShop:owned")
          }), (0, Dp.jsx)(Up.c, {
            className: "LoadoutCardButton",
            disabled: !EU,
            onClick: sU,
            children: XU("loadoutShop:equip")
          })]
        }), !dU.unlocked && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsxs)("span", {
            className: Wa()("LoadoutPrice", {
              LoadoutPriceShort: !EU
            }),
            children: [cU && (0, Dp.jsx)(aD, {
              currency: cU,
              className: "LoadoutPriceIcon"
            }), HU.cost]
          }), (0, Dp.jsx)(Up.j, {
            className: "LoadoutCardButton",
            disabled: !EU,
            onClick: sU,
            children: XU("loadoutShop:unlock")
          })]
        })]
      })
    }

    function HD(UU) {
      let {
        shopInfo: pU,
        selectedCategoryKey: aU,
        selectCategory: cU,
        buy: XU,
        canAfford: dU,
        currencyAmounts: HU
      } = UU;
      const {
        t: sU
      } = (0, hU.J)(), DU = eh(pU), {
        loadout: vU,
        items: AU
      } = pU[aU], nU = UU => dU(UU, (0, jH.e)(UU, null)), MU = {
        buy: (UU, pU) => {
          nU(pU) && XU(UU, pU)
        },
        affordable: nU,
        currencyAmounts: HU
      };
      return (0, Dp.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Dp.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Dp.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Dp.jsx)("h2", {
              children: sU("loadoutShop:title")
            }), (0, Dp.jsx)("p", {
              children: sU("loadoutShop:subtitle")
            })]
          }), (0, Dp.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: DU.map((UU => {
              var XU, dU;
              const {
                config: sU
              } = UU;
              return (0, Dp.jsxs)(EU.Fragment, {
                children: ["perk" === sU.slot && (0, Dp.jsx)(hD, {
                  points: sU.points,
                  reached: (null !== (XU = null === HU || void 0 === HU || null === (dU = HU[sU.pointsCurrency]) || void 0 === dU ? void 0 : dU.amount) && void 0 !== XU ? XU : 0) >= sU.points
                }), (0, Dp.jsx)(DD, {
                  slot: UU,
                  items: pU[UU.categoryKey].items,
                  selected: UU.categoryKey === aU,
                  onClick: () => {
                    cU(UU.categoryKey)
                  }
                })]
              }, UU.categoryKey)
            }))
          }), (0, Dp.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === vU || void 0 === vU ? void 0 : vU.slot) && (0, Dp.jsx)(AD, {
              items: AU,
              ...MU
            }), "perk" === (null === vU || void 0 === vU ? void 0 : vU.slot) && (0, Dp.jsxs)(Dp.Fragment, {
              children: [(0, Dp.jsx)("p", {
                className: "LoadoutPickerNote",
                children: sU("loadoutShop:tierPicker", {
                  tier: vU.tier,
                  points: vU.points
                })
              }), (0, Dp.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Jh(AU, "perk").map((UU => (0, Dp.jsx)(XD, {
                  entry: UU,
                  buy: MU.buy,
                  canAfford: nU(UU.item),
                  currency: sD(HU, UU.item)
                }, UU.key)))
              })]
            })]
          })]
        })
      })
    }

    function sD(UU, pU) {
      return pU.currency ? null === UU || void 0 === UU ? void 0 : UU[pU.currency] : void 0
    }

    function hD(UU) {
      let {
        points: pU,
        reached: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return (0, Dp.jsxs)("div", {
        className: Wa()("LoadoutStep", {
          LoadoutStepReached: aU
        }),
        title: EU("loadoutShop:pointsTooltip", {
          points: pU
        }),
        children: [(0, Dp.jsx)(Ep.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Dp.jsxs)("span", {
          children: [aU && (0, Dp.jsx)(Ep.d, {
            name: "check"
          }), EU("loadoutShop:points", {
            points: pU
          })]
        })]
      })
    }

    function DD(UU) {
      let {
        slot: pU,
        items: aU,
        selected: EU,
        onClick: cU
      } = UU;
      const {
        t: XU
      } = (0, hU.J)(), {
        config: dU
      } = pU, HU = "gun" === dU.slot ? vD(Jh(aU, "gun")) : vD(Jh(aU, "perk")), sU = "gun" === dU.slot ? XU("loadoutShop:gun") : XU("loadoutShop:tier", {
        tier: dU.tier
      });
      return (0, Dp.jsxs)("button", {
        type: "button",
        className: Wa()("LoadoutSlot", {
          LoadoutSlotSelected: EU,
          LoadoutSlotEmpty: !HU
        }),
        "data-pad-tab": !0,
        "data-pad-selected": EU ? "true" : void 0,
        "aria-pressed": EU,
        onClick: cU,
        children: [(0, Dp.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === HU || void 0 === HU ? void 0 : HU.meta.kind) && (0, Dp.jsx)(yH.d, {
            itemName: HU.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === HU || void 0 === HU ? void 0 : HU.meta.kind) && (0, Dp.jsx)(Ep.d, {
            name: HU.meta.icon
          }), !HU && (0, Dp.jsx)(Ep.d, {
            name: "plus"
          })]
        }), (0, Dp.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Dp.jsx)("small", {
            children: sU
          }), (0, Dp.jsx)("b", {
            children: HU ? HU.key : XU("gun" === dU.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function vD(UU) {
      var pU;
      return null !== (pU = UU.find((UU => UU.meta.equipped))) && void 0 !== pU ? pU : null
    }

    function AD(UU) {
      let {
        items: pU,
        buy: aU,
        affordable: EU,
        currencyAmounts: cU
      } = UU;
      const {
        t: XU
      } = (0, hU.J)(), dU = Jh(pU, "gun"), HU = vD(dU), sU = {};
      for (const {
          meta: hU
        }
        of dU) {
        const UU = Gh.e.get(`${hU.gun}GunStats`),
          pU = gh(hU.gun, UU);
        pU && (sU[hU.gun] = pU)
      }
      const DU = wh(sU),
        vU = HU ? sU[HU.meta.gun] : void 0,
        [AU, nU] = XU("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [HU && (0, Dp.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [AU, (0, Dp.jsx)("b", {
            className: "LoadoutGold",
            children: HU.key
          }), nU]
        }), (0, Dp.jsx)("div", {
          className: "LoadoutGunGrid",
          children: dU.map((UU => (0, Dp.jsx)(cD, {
            entry: UU,
            stats: sU[UU.meta.gun],
            bars: DU[UU.meta.gun],
            compared: UU.meta.equipped ? void 0 : vU,
            buy: aU,
            canAfford: EU(UU.item),
            currency: sD(cU, UU.item)
          }, UU.key)))
        })]
      })
    }
    var nD = aU(2485),
      MD = aU(2362);
    const KD = (0, EU.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var VD = aU(6925),
      bD = aU(40378);

    function CD(UU) {
      var pU;
      const aU = (0, bD.h)(UU).find((UU => {
          let {
            tab: pU
          } = UU;
          return "quickBuy" === pU
        })),
        EU = aU && (null === (pU = UU[aU.categoryKey].bedwars) || void 0 === pU ? void 0 : pU.quickBuy);
      return aU && EU ? {
        categoryKey: aU.categoryKey,
        ...EU
      } : null
    }

    function rD(UU) {
      const pU = new Map;
      for (const {
          categoryKey: EU,
          tab: cU
        }
        of(0, bD.h)(UU)) {
        if (null === cU || "quickBuy" === cU) continue;
        const XU = UU[EU].items;
        for (const UU in XU) {
          var aU;
          const cU = null === (aU = XU[UU].bedwars) || void 0 === aU ? void 0 : aU.pin;
          void 0 === cU || pU.has(cU) || pU.set(cU, {
            categoryKey: EU,
            itemKey: UU
          })
        }
      }
      return pU
    }

    function TD(UU) {
      return (0, bD.M)(UU).filter((pU => {
        var aU;
        return void 0 === (null === (aU = UU[pU].bedwars) || void 0 === aU ? void 0 : aU.pin)
      }))
    }

    function fD(UU, pU) {
      return "quickBuy" === UU || Object.values(pU).some((UU => {
        var pU;
        return void 0 !== (null === (pU = UU.bedwars) || void 0 === pU ? void 0 : pU.pin)
      }))
    }

    function WD(UU, pU, aU) {
      return UU.includes(pU) ? UU.filter((UU => UU !== pU)) : UU.length < aU ? [...UU, pU] : null
    }

    function qD(UU, pU, aU) {
      const EU = UU.filter((UU => UU !== pU));
      return EU.splice(aU, 0, pU), EU
    }

    function lD(UU, pU) {
      return UU.length === pU.length && UU.every(((UU, aU) => UU === pU[aU]))
    }
    var RD = aU(40385);

    function FD(UU) {
      let {
        count: pU,
        max: aU,
        canReset: cU,
        onReset: XU,
        onDone: dU
      } = UU;
      const {
        t: HU
      } = (0, hU.J)(), [sU, DU] = (0, EU.useState)(!1);
      return (0, EU.useEffect)((() => {
        if (!sU) return;
        const UU = window.setTimeout((() => {
          DU(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(UU)
        }
      }), [sU]), (0, Dp.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, Dp.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: HU("bedwarsShop:editing")
        }), (0, Dp.jsxs)(la.e, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: Wa()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: pU >= aU
          }),
          title: HU("bedwarsShop:pinnedCount", {
            pinned: pU,
            max: aU
          }),
          children: [(0, Dp.jsx)(Ep.d, {
            name: "thumbs-up"
          }), pU, "/", aU]
        }), (0, Dp.jsxs)(la.e, {
          level: 3,
          surface: "raised",
          interactive: cU,
          as: "button",
          type: "button",
          className: Wa()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: sU
          }),
          disabled: !cU,
          "aria-label": HU("bedwarsShop:resetQuickBuy"),
          title: HU("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            sU ? (DU(!1), XU()) : DU(!0)
          },
          children: [(0, Dp.jsx)(Ep.d, {
            name: "rotate-left"
          }), sU && HU("bedwarsShop:resetConfirm")]
        }), (0, Dp.jsxs)(la.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: dU,
          children: [(0, Dp.jsx)(Ep.d, {
            name: "check"
          }), HU("bedwarsShop:done")]
        })]
      })
    }
    var PD = aU(40394),
      ID = aU(2034);

    function ZD(UU) {
      let {
        item: pU,
        state: aU,
        currency: EU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)();
      if ((0, bD.B)(aU)) {
        var XU;
        const UU = null === (XU = pU.bedwars) || void 0 === XU ? void 0 : XU.tiers,
          EU = void 0 !== UU && UU.owned >= UU.total;
        return (0, Dp.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, Dp.jsx)(Ep.d, {
            name: "done" === aU ? "check" : "xmark"
          }), EU && cU("bedwarsShop:max"), !EU && pU.buyButtonText && (0, Dp.jsx)(as.c, {
            text: pU.buyButtonText
          })]
        })
      }
      return (0, Dp.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [EU && (0, Dp.jsx)(aD, {
          currency: EU,
          className: "BedwarsTilePriceIcon"
        }), (0, Dp.jsx)("b", {
          children: (0, jH.e)(pU, null)
        }), "short" === aU && (0, Dp.jsx)(Ep.d, {
          name: "lock"
        })]
      })
    }

    function xD(UU) {
      let {
        paid: pU,
        price: aU
      } = UU;
      return (0, Dp.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, Dp.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * pU / aU + "%"
          }
        }), (0, Dp.jsxs)("b", {
          children: [pU, "/", aU]
        })]
      })
    }

    function zD(UU) {
      var pU;
      let {
        item: aU
      } = UU;
      return (0, Dp.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, Dp.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [aU.image && (0, Dp.jsx)(oH, {
            item: aU
          }), (null !== (pU = aU.amount) && void 0 !== pU ? pU : 0) > 1 && (0, Dp.jsx)("b", {
            className: "BedwarsTileAmount",
            children: aU.amount
          })]
        })
      })
    }

    function BD(UU) {
      var pU, aU, cU, XU, dU, HU;
      let {
        itemKey: sU,
        keyCode: DU,
        touch: vU,
        item: AU,
        state: nU,
        currency: MU,
        waiting: KU,
        actions: VU
      } = UU;
      const {
        t: bU
      } = (0, hU.J)(), CU = (0, EU.useRef)(null), rU = (0, EU.useRef)({
        itemKey: sU,
        state: nU,
        actions: VU
      });
      rU.current = {
        itemKey: sU,
        state: nU,
        actions: VU
      };
      const TU = (0, EU.useRef)(null),
        fU = (0, EU.useRef)(0),
        WU = (0, EU.useRef)(0),
        qU = (0, EU.useRef)(null),
        lU = (0, EU.useRef)(!1),
        RU = !0 === (null === (pU = AU.bedwars) || void 0 === pU ? void 0 : pU.stackable),
        FU = null === (aU = AU.bedwars) || void 0 === aU ? void 0 : aU.board,
        PU = () => {
          var UU, pU;
          window.clearTimeout(fU.current), window.clearInterval(WU.current), null === (UU = qU.current) || void 0 === UU || UU.abort(), qU.current = null, TU.current = null, null === (pU = CU.current) || void 0 === pU || pU.classList.remove("BedwarsTileHolding")
        };
      (0, EU.useEffect)((() => PU), []);
      const IU = UU => {
          const pU = CU.current;
          if (!TU.current || !pU) return;
          const aU = RU && "buy" === rU.current.state;
          if ((aU || UU) && (lU.current = !0, (0, vs.u)(), UU && rU.current.actions.showTip(rU.current.itemKey, pU), aU && rU.current.actions.attempt(rU.current.itemKey, pU, !1))) {
            pU.classList.add("BedwarsTileHolding");
            const UU = new AbortController;
            window.addEventListener("pointerdown", PU, {
              capture: !0,
              signal: UU.signal
            }), window.addEventListener("blur", PU, {
              signal: UU.signal
            }), document.addEventListener("visibilitychange", PU, {
              signal: UU.signal
            }), qU.current = UU;
            let aU = 0;
            WU.current = window.setInterval((() => {
              (++aU > 16 || !rU.current.actions.attempt(rU.current.itemKey, pU, !0)) && PU()
            }), 250)
          }
        },
        ZU = (0, bD.B)(nU);
      return (0, Dp.jsxs)(la.e, {
        as: "button",
        level: 3,
        interactive: !ZU,
        ref: CU,
        type: "button",
        className: Wa()("BedwarsTile", `BedwarsTile-${nU}`),
        "data-key-code": null !== DU && void 0 !== DU ? DU : void 0,
        "aria-disabled": ZU || void 0,
        "data-pad-repeat": null !== (cU = (0, ds.d)(AU)) && void 0 !== cU ? cU : void 0,
        "data-pad-repeat-wait": KU || void 0,
        onPointerDown: UU => {
          if (UU.button > 0 || (0, Xs.r)(UU.nativeEvent)) return;
          PU(), lU.current = !1, TU.current = {
            x: UU.clientX,
            y: UU.clientY
          };
          const pU = "mouse" !== UU.pointerType;
          fU.current = window.setTimeout((() => {
            IU(pU)
          }), 380)
        },
        onPointerMove: UU => {
          const pU = TU.current;
          !pU || lU.current || (0, ID.c)(pU, UU) || window.clearTimeout(fU.current)
        },
        onPointerUp: PU,
        onPointerCancel: PU,
        onPointerLeave: UU => {
          PU(), "mouse" === UU.pointerType && VU.showTip(null, null)
        },
        onPointerEnter: UU => {
          "mouse" === UU.pointerType && CU.current && VU.showTip(sU, CU.current)
        },
        onContextMenu: UU => {
          UU.preventDefault()
        },
        onClick: UU => {
          const pU = lU.current && UU.detail > 0;
          UU.detail > 0 && (lU.current = !1), pU || CU.current && VU.attempt(sU, CU.current, !1)
        },
        children: [(DU || vU || AU.badge) && (0, Dp.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [DU && (0, Dp.jsx)(VX.e, {
            keyCode: DU,
            padHidesKey: !0
          }), vU && (0, Dp.jsx)(la.e, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "data-click-sound": "off",
            "aria-hidden": "true",
            onPointerDown: UU => {
              UU.stopPropagation()
            },
            onClick: UU => {
              UU.stopPropagation(), VU.showTip(sU, CU.current)
            },
            children: (0, Dp.jsx)(Ep.d, {
              name: "circle-info"
            })
          }), AU.badge && (0, Dp.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, Dp.jsx)(as.c, {
              text: AU.badge.text
            })
          })]
        }), (null === (XU = AU.bedwars) || void 0 === XU ? void 0 : XU.tiers) && (0, Dp.jsx)(PD.e, {
          owned: AU.bedwars.tiers.owned,
          total: AU.bedwars.tiers.total
        }), (0, Dp.jsx)(zD, {
          item: AU
        }), (0, Dp.jsxs)("span", {
          className: "BedwarsTileName",
          children: [FU && bU(`bedwarsShop:${FU}`), !FU && (0, Dp.jsx)(as.c, {
            text: null !== (dU = AU.customTitle) && void 0 !== dU ? dU : sU
          })]
        }), FU && (0, Dp.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, Dp.jsx)(as.c, {
            text: AU.description
          })
        }), (null === (HU = AU.bedwars) || void 0 === HU ? void 0 : HU.chipIn) && (0, Dp.jsx)(xD, {
          paid: AU.bedwars.chipIn.paid,
          price: AU.bedwars.chipIn.price
        }), (0, Dp.jsx)(ZD, {
          item: AU,
          state: nU,
          currency: MU
        })]
      })
    }

    function uD(UU) {
      const [pU, aU] = (0, EU.useState)(null), cU = (0, EU.useRef)(null), XU = (0, EU.useRef)(null), dU = (0, EU.useRef)(!1), HU = (0, EU.useRef)(UU);
      HU.current = UU, (0, EU.useEffect)((() => () => {
        var UU;
        null === (UU = XU.current) || void 0 === UU || UU.abort()
      }), []);
      return {
        dragging: pU,
        ghostRef: cU,
        onPointerDown: (UU, pU) => {
          var EU;
          if (dU.current = !1, pU.button > 0 || (0, Xs.r)(pU.nativeEvent)) return;
          null === (EU = XU.current) || void 0 === EU || EU.abort();
          const sU = new AbortController;
          XU.current = sU;
          const hU = {
              x: pU.clientX,
              y: pU.clientY
            },
            DU = pU.pointerId;
          let vU = !1;
          window.addEventListener("pointermove", (pU => {
            if (pU.pointerId !== DU || !vU && (0, ID.c)(hU, pU)) return;
            vU || (vU = !0, (0, vs.u)(), aU({
              pin: UU,
              x: pU.clientX,
              y: pU.clientY
            }));
            const EU = cU.current;
            EU && (EU.style.left = `${pU.clientX}px`, EU.style.top = `${pU.clientY}px`), HU.current(UU, pU.clientX, pU.clientY)
          }), {
            signal: sU.signal
          });
          const AU = UU => {
            UU.pointerId === DU && (sU.abort(), vU && (dU.current = !0, aU(null)))
          };
          window.addEventListener("pointerup", AU, {
            signal: sU.signal
          }), window.addEventListener("pointercancel", AU, {
            signal: sU.signal
          })
        },
        endsDrag: () => {
          const UU = dU.current;
          return dU.current = !1, UU
        }
      }
    }

    function YD(UU) {
      UU.animate([{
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

    function ND(UU) {
      var pU, aU;
      let {
        itemKey: EU,
        item: cU,
        className: XU,
        corner: dU,
        extra: HU,
        bar: sU,
        ...hU
      } = UU;
      return (0, Dp.jsxs)(la.e, {
        as: "button",
        level: 3,
        type: "button",
        className: Wa()("BedwarsTile", "BedwarsEditTile", XU),
        onContextMenu: UU => {
          UU.preventDefault()
        },
        ...hU,
        children: [(0, Dp.jsx)("span", {
          className: "BedwarsTileCorner",
          children: dU
        }), HU, (null === (pU = cU.bedwars) || void 0 === pU ? void 0 : pU.tiers) && (0, Dp.jsx)(PD.e, {
          owned: cU.bedwars.tiers.owned,
          total: cU.bedwars.tiers.total
        }), (0, Dp.jsx)(zD, {
          item: cU
        }), (0, Dp.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, Dp.jsx)(as.c, {
            text: null !== (aU = cU.customTitle) && void 0 !== aU ? aU : EU
          })
        }), sU]
      })
    }

    function LD(UU) {
      let {
        shopInfo: pU,
        categoryKey: aU,
        editable: cU,
        draft: XU,
        setDraft: dU,
        touch: HU,
        tileStateOf: sU,
        currencyOf: DU,
        keyCodes: vU
      } = UU;
      const {
        t: AU
      } = (0, hU.J)(), nU = cU.maxPins, [MU, KU] = (0, EU.useState)(null), VU = null !== MU && XU.includes(MU) ? MU : null, bU = uD(((UU, pU, aU) => {
        var EU;
        const cU = null === (EU = document.elementFromPoint(pU, aU)) || void 0 === EU ? void 0 : EU.closest("[data-qb-slot]"),
          HU = cU ? Math.min(Number(cU.dataset.qbSlot), XU.length - 1) : -1; - 1 !== HU && XU[HU] !== UU && dU(qD(XU, UU, HU))
      })), CU = pU[aU].items;
      if (aU !== cU.categoryKey) return (0, Dp.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, bD.M)(CU).map((UU => {
          var pU;
          const aU = CU[UU],
            EU = null === (pU = aU.bedwars) || void 0 === pU ? void 0 : pU.pin,
            cU = void 0 !== EU && XU.includes(EU);
          return (0, Dp.jsx)(ND, {
            itemKey: UU,
            item: aU,
            className: Wa()({
              BedwarsEditTilePinned: cU,
              BedwarsEditTileOff: void 0 === EU || !cU && XU.length >= nU
            }),
            "aria-disabled": void 0 === EU || void 0,
            "aria-pressed": cU,
            corner: null,
            bar: (0, Dp.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, Dp.jsx)(Ep.d, {
                name: cU ? "check" : "plus"
              }), AU(cU ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: UU => {
              const pU = void 0 === EU ? null : WD(XU, EU, nU);
              pU ? dU(pU) : YD(UU.currentTarget)
            }
          }, UU)
        }))
      });
      const rU = rD(pU),
        TU = XU.flatMap((UU => {
          const aU = rU.get(UU);
          return aU ? [{
            pin: UU,
            ...aU,
            item: pU[aU.categoryKey].items[aU.itemKey]
          }] : []
        })),
        fU = TD(CU),
        WU = Math.max(0, nU - TU.length),
        qU = bU.dragging && rU.get(bU.dragging.pin),
        lU = UU => {
          null !== VU && dU(qD(XU, VU, Math.min(UU, XU.length - 1))), KU(null)
        };
      return (0, Dp.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [TU.map(((UU, pU) => {
          var aU, EU;
          let {
            pin: cU,
            itemKey: hU,
            item: nU
          } = UU;
          const MU = HU ? null : null !== (aU = vU[pU]) && void 0 !== aU ? aU : null;
          return (0, Dp.jsx)(ND, {
            itemKey: hU,
            item: nU,
            className: Wa()("BedwarsEditTileMovable", `BedwarsTile-${sU(nU)}`, {
              BedwarsEditTileSelected: VU === cU,
              BedwarsEditTileDragging: (null === (EU = bU.dragging) || void 0 === EU ? void 0 : EU.pin) === cU
            }),
            "data-qb-slot": pU,
            "data-pad-key": `quickBuy-${cU}`,
            "aria-pressed": VU === cU,
            corner: (0, Dp.jsxs)(Dp.Fragment, {
              children: [MU && (0, Dp.jsx)(VX.e, {
                keyCode: MU,
                padHidesKey: !0
              }), HU && (0, Dp.jsx)(Ep.d, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, Dp.jsx)(la.e, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "data-click-sound": "on",
              "aria-label": AU("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: UU => {
                UU.stopPropagation()
              },
              onClick: UU => {
                UU.stopPropagation(), KU(null), dU(XU.filter((UU => UU !== cU)))
              },
              children: (0, Dp.jsx)(Ep.d, {
                name: "xmark"
              })
            }),
            bar: (0, Dp.jsx)(ZD, {
              item: nU,
              state: sU(nU),
              currency: DU(nU)
            }),
            onPointerDown: UU => {
              bU.onPointerDown(cU, UU)
            },
            onClick: () => {
              bU.endsDrag() || (null === VU || VU === cU ? KU(VU === cU ? null : cU) : lU(pU))
            }
          }, cU)
        })), fU.map(((UU, pU) => {
          var aU;
          const EU = CU[UU],
            cU = HU ? null : null !== (aU = vU[TU.length + pU]) && void 0 !== aU ? aU : null;
          return (0, Dp.jsx)(ND, {
            itemKey: UU,
            item: EU,
            className: Wa()("BedwarsEditTileLocked", `BedwarsTile-${sU(EU)}`),
            "data-qb-slot": TU.length + pU,
            title: AU("bedwarsShop:luckyLocked"),
            corner: (0, Dp.jsxs)(Dp.Fragment, {
              children: [cU && (0, Dp.jsx)(VX.e, {
                keyCode: cU,
                padHidesKey: !0
              }), EU.badge && (0, Dp.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, Dp.jsx)(as.c, {
                  text: EU.badge.text
                })
              })]
            }),
            extra: (0, Dp.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, Dp.jsx)(Ep.d, {
                name: "lock"
              })
            }),
            bar: (0, Dp.jsx)(ZD, {
              item: EU,
              state: sU(EU),
              currency: DU(EU)
            }),
            onClick: UU => {
              null === VU ? YD(UU.currentTarget) : lU(XU.length - 1)
            }
          }, UU)
        })), Array.from({
          length: WU
        }, ((UU, pU) => (0, Dp.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": TU.length + fU.length + pU,
          children: (0, Dp.jsx)(Ep.d, {
            name: "plus"
          })
        }, pU))), bU.dragging && qU && (0, Dp.jsx)("span", {
          ref: bU.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: bU.dragging.x,
            top: bU.dragging.y
          },
          children: (0, Dp.jsx)(oH, {
            item: pU[qU.categoryKey].items[qU.itemKey]
          })
        })]
      })
    }
    var GD = aU(2794);
    const SD = {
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
      iD = new Map([
        [GD.j, "shield-halved"],
        [GD.n, "gavel"],
        [GD.q, "hammer"]
      ]);

    function jD(UU) {
      let {
        tabs: pU,
        labels: aU,
        named: EU,
        selectedCategoryKey: cU,
        selectCategory: XU,
        traderDot: dU,
        disabled: HU,
        editKey: sU,
        manageLobby: DU
      } = UU;
      const {
        t: vU
      } = (0, hU.J)();
      return (0, Dp.jsxs)("nav", {
        className: Wa()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: EU
        }),
        "data-pad-tabs": "2",
        children: [pU.map(((UU, pU) => {
          var sU;
          const {
            categoryKey: hU,
            tab: DU
          } = UU, vU = hU === cU, AU = aU[pU], nU = HU(UU);
          return (0, Dp.jsxs)(la.e, {
            level: 3,
            surface: "raised",
            interactive: !nU,
            as: "button",
            type: "button",
            className: Wa()("BedwarsShopTab", {
              BedwarsShopTabSelected: vU
            }),
            "aria-label": EU ? void 0 : AU,
            title: EU ? void 0 : AU,
            "aria-pressed": vU,
            disabled: nU,
            "data-pad-tab": !0,
            "data-pad-selected": vU ? "true" : void 0,
            "data-pad-default-focus": vU && (0, ds.h)(hU) || void 0,
            onClick: () => {
              XU(hU)
            },
            children: [(0, Dp.jsx)(Ep.d, {
              name: null === DU ? null !== (sU = iD.get(hU)) && void 0 !== sU ? sU : "list" : SD[DU]
            }), EU && (0, Dp.jsx)("span", {
              className: "BedwarsShopTabName",
              children: AU
            }), (0, bD.D)(DU) && !vU && dU && (0, Dp.jsx)(Us.c, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, hU)
        })), sU && (0, Dp.jsx)(la.e, {
          level: 3,
          surface: "raised",
          interactive: !sU.disabled,
          as: "button",
          type: "button",
          className: Wa()("BedwarsShopTab", {
            "BedwarsShopTabSelected BedwarsShopTabDone": sU.editing
          }),
          "aria-label": vU(sU.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: vU(sU.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": sU.editing,
          disabled: sU.disabled,
          onClick: sU.toggle,
          children: (0, Dp.jsx)(Ep.d, {
            name: sU.editing ? "check" : "pen"
          })
        }), DU && (0, Dp.jsx)(la.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": vU("lobbyManageEntry:manageLobby"),
          title: vU("lobbyManageEntry:manageLobby"),
          onClick: DU,
          "data-pad-destructive": !0,
          children: (0, Dp.jsx)(Ep.d, {
            name: "users-gear"
          })
        })]
      })
    }

    function eD(UU) {
      var pU;
      const aU = CD(UU),
        [cU, XU] = (0, EU.useState)(null),
        dU = (0, EU.useRef)(cU);
      dU.current = cU;
      const HU = null === aU || void 0 === aU ? void 0 : aU.pins,
        sU = (0, EU.useRef)(HU);
      sU.current = HU;
      const [hU, vU] = (0, EU.useState)(null), AU = () => {
        var UU;
        const pU = dU.current;
        if (!pU) return null;
        const aU = null !== (UU = sU.current) && void 0 !== UU ? UU : pU.from;
        return lD(pU.pins, pU.from) || lD(pU.pins, aU) ? null : (DU.gameBridge.send("saveBedwarsQuickBuy", {
          pins: pU.pins
        }), aU)
      }, nU = () => {
        const UU = AU();
        UU && vU(UU), XU(null)
      }, MU = null !== aU;
      (0, EU.useEffect)((() => {
        !MU && dU.current && nU()
      }), [MU]), (0, EU.useEffect)((() => () => {
        AU()
      }), []);
      const KU = null !== hU && void 0 !== HU && lD(HU, hU);
      return hU && !KU && vU(null), {
        editable: aU,
        saving: KU,
        draft: null !== (pU = null === cU || void 0 === cU ? void 0 : cU.pins) && void 0 !== pU ? pU : null,
        setDraft: UU => {
          XU((pU => pU && {
            from: pU.from,
            pins: UU
          }))
        },
        start: () => {
          aU && XU({
            from: aU.pins,
            pins: [...aU.pins]
          })
        },
        finish: nU
      }
    }

    function QD(UU) {
      let {
        scrollerRef: pU
      } = UU;
      const aU = (0, EU.useRef)(null),
        cU = (0, EU.useRef)(null);
      (0, EU.useEffect)((() => {
        const UU = pU.current,
          EU = aU.current,
          XU = cU.current;
        if (!UU || !EU || !XU) return;
        const dU = () => {
          const pU = UU.clientHeight / Math.max(1, UU.scrollHeight);
          EU.classList.toggle("BedwarsShopScrollbarIdle", UU.scrollHeight - UU.clientHeight <= 1);
          const aU = Math.max(28, Math.round(EU.clientHeight * Math.min(1, pU))),
            cU = Math.max(1, UU.scrollHeight - UU.clientHeight);
          XU.style.height = `${aU}px`, XU.style.transform = `translateY(${Math.round((EU.clientHeight-aU)*UU.scrollTop/cU)}px)`
        };
        dU(), UU.addEventListener("scroll", dU, {
          passive: !0
        });
        const HU = new ResizeObserver(dU);
        return HU.observe(UU), UU.firstElementChild && HU.observe(UU.firstElementChild), () => {
          UU.removeEventListener("scroll", dU), HU.disconnect()
        }
      }), [pU]);
      return (0, Dp.jsx)("div", {
        ref: aU,
        className: "BedwarsShopScrollbar",
        onPointerDown: UU => {
          const aU = pU.current,
            EU = cU.current;
          if (!aU || !EU || UU.target !== UU.currentTarget) return;
          const XU = UU.clientY < EU.getBoundingClientRect().top;
          aU.scrollBy({
            top: (XU ? -1 : 1) * aU.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, Dp.jsx)(la.e, {
          level: 2,
          surface: "control",
          ref: cU,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: UU => {
            const EU = pU.current,
              XU = aU.current,
              dU = cU.current;
            if (!EU || !XU || !dU) return;
            UU.preventDefault(), UU.stopPropagation(), dU.setPointerCapture(UU.pointerId);
            const HU = UU.clientY,
              sU = EU.scrollTop,
              hU = (EU.scrollHeight - EU.clientHeight) / Math.max(1, XU.clientHeight - dU.offsetHeight),
              DU = UU => {
                EU.scrollTop = sU + (UU.clientY - HU) * hU
              },
              vU = () => {
                dU.removeEventListener("pointermove", DU), dU.removeEventListener("pointerup", vU), dU.removeEventListener("pointercancel", vU)
              };
            dU.addEventListener("pointermove", DU), dU.addEventListener("pointerup", vU), dU.addEventListener("pointercancel", vU)
          }
        })
      })
    }
    var tD = aU(10837),
      JD = aU(5561),
      yD = aU(40396);

    function kD(UU) {
      let {
        currencyAmounts: pU,
        fx: aU,
        onFxEnd: EU
      } = UU;
      return (0, Dp.jsx)("div", {
        className: "BedwarsShopWallet",
        children: pU && oD(Object.keys(pU)).map((UU => {
          const cU = pU[UU];
          return cU.hidden ? null : (0, Dp.jsx)(gD, {
            currency: UU,
            info: cU,
            fx: aU.filter((pU => pU.currency === UU)),
            onFxEnd: EU
          }, UU)
        }))
      })
    }

    function oD(UU) {
      const pU = UU => {
        const pU = yD.c.indexOf(UU);
        return -1 === pU ? yD.c.length : pU
      };
      return [...UU].sort(((UU, aU) => pU(UU) - pU(aU)))
    }

    function gD(UU) {
      var pU;
      let {
        currency: aU,
        info: cU,
        fx: XU,
        onFxEnd: dU
      } = UU;
      const HU = (0, EU.useRef)(null),
        sU = (0, EU.useRef)(null);
      (0, JD.g)(aU, sU);
      const hU = (0, JD.h)(aU, cU.amount),
        DU = null === (pU = XU.findLast((UU => null === UU.amount))) || void 0 === pU ? void 0 : pU.id;
      return (0, EU.useEffect)((() => {
        var UU;
        void 0 !== DU && (null === (UU = HU.current) || void 0 === UU || UU.animate([{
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
      }), [DU]), (0, Dp.jsxs)(la.e, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: HU,
        className: Wa()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === hU
        }),
        title: aU,
        children: [(0, Dp.jsx)(aD, {
          currency: cU,
          className: "BedwarsShopChipIcon",
          iconRef: sU
        }), (0, Dp.jsx)("b", {
          children: (0, tD.e)(hU, 4)
        }), XU.map((UU => (0, Dp.jsx)("i", {
          className: null === UU.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            dU(UU.id)
          },
          children: null !== UU.amount && `-${UU.amount}`
        }, UU.id)))]
      })
    }
    const mD = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";

    function wD(UU, pU) {
      const [aU, cU] = (0, EU.useState)(""), [XU, dU] = (0, EU.useState)("measureIcons"), HU = (0, EU.useRef)(0), [sU, hU] = (0, EU.useState)(""), DU = `${aU}|${pU}`, vU = (0, EU.useRef)(null);
      return (0, EU.useLayoutEffect)((() => {
        const pU = UU.current;
        if (!pU) return;
        const aU = new ResizeObserver((() => {
          var UU, aU;
          const EU = pU.querySelector(mD);
          cU(`${pU.offsetWidth}:${null!==(UU=null===EU||void 0===EU?void 0:EU.offsetWidth)&&void 0!==UU?UU:0}x${null!==(aU=null===EU||void 0===EU?void 0:EU.offsetHeight)&&void 0!==aU?aU:0}`)
        }));
        return aU.observe(pU), vU.current = aU, () => {
          aU.disconnect(), vU.current = null
        }
      }), [UU]), (0, EU.useLayoutEffect)((() => {
        var pU;
        const aU = vU.current,
          EU = null === (pU = UU.current) || void 0 === pU ? void 0 : pU.querySelector(mD);
        if (aU && EU) return aU.observe(EU), () => {
          aU.unobserve(EU)
        }
      }), [UU, pU]), (0, EU.useLayoutEffect)((() => {
        dU("measureIcons")
      }), [aU, pU]), (0, EU.useLayoutEffect)((() => {
        const pU = UU.current;
        if (pU && 0 !== pU.offsetWidth)
          if ("measureIcons" === XU) HU.current = pU.offsetHeight, dU("measureNames");
          else if ("measureNames" === XU) {
          hU(DU);
          const UU = pU.querySelector(".BedwarsShopTabs"),
            aU = pU.getBoundingClientRect().right - parseFloat(getComputedStyle(pU).paddingRight),
            EU = pU.scrollWidth > pU.clientWidth + 1 || null !== UU && UU.getBoundingClientRect().right > aU + 1;
          dU(pU.offsetHeight > HU.current || EU ? "icons" : "names")
        }
      }), [XU, aU, UU, DU]), {
        named: "names" === XU || "measureNames" === XU,
        settled: ("names" === XU || "icons" === XU) && sU === DU
      }
    }

    function OD(UU, pU, aU, cU, XU) {
      const [dU, HU] = (0, EU.useState)(""), [sU, hU] = (0, EU.useState)(!1);
      return (0, EU.useLayoutEffect)((() => {
        const pU = UU.current;
        if (!pU) return;
        const aU = new ResizeObserver((() => {
          HU(`${pU.offsetWidth}x${pU.offsetHeight}`)
        }));
        return aU.observe(pU), () => {
          aU.disconnect()
        }
      }), [UU]), (0, EU.useLayoutEffect)((() => {
        hU(!1)
      }), [dU, cU]), (0, EU.useLayoutEffect)((() => {
        const UU = pU.current,
          EU = aU.current;
        !sU && XU && UU && EU && UU.offsetHeight > 0 && EU.offsetHeight > UU.offsetHeight + 1 && hU(!0)
      }), [pU, aU, sU, XU, dU, cU]), sU
    }
    const Uv = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let pv = !1;

    function av() {
      return !pv
    }

    function Ev(UU, pU) {
      const aU = (0, EU.useRef)(UU);
      aU.current = UU, (0, EU.useEffect)((() => {
        const UU = () => {
          pv = aU.current, pU(null)
        };
        return window.addEventListener("pointerdown", UU, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", UU, {
            capture: !0
          }), pv = !1
        }
      }), [pU])
    }
    const cv = ["upgrades", "luckyUpgrades"],
      Xv = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function dv(UU) {
      var pU, aU, cU;
      const {
        shopInfo: XU,
        selectedCategoryKey: dU,
        selectCategory: HU,
        canAfford: sU,
        currencyAmounts: DU,
        awaitingPurchase: vU,
        message: AU,
        renderCategoryRows: MU,
        manageLobby: KU
      } = UU, {
        t: VU
      } = (0, hU.J)(), {
        isTouchScreen: bU
      } = (0, nU.o)(["isTouchScreen"]), CU = !0 === (null === (pU = (0, RD.e)()) || void 0 === pU ? void 0 : pU.goldDot), rU = (0, EU.useContext)(KD), TU = (0, dc.m)(bD.g), fU = (0, bD.c)(XU, TU), WU = (0, bD.H)(XU, fU), qU = (0, bD.U)(XU, fU, TU), lU = (0, EU.useRef)(null), RU = (0, EU.useRef)(null), FU = (0, EU.useRef)(null), PU = (0, EU.useRef)(0), [IU, ZU] = (0, EU.useState)(null), [xU, zU] = (0, EU.useState)([]), [BU, uU] = (0, EU.useState)([]), YU = eD(XU), NU = YU.draft, LU = (0, bD.h)(XU), GU = (0, EU.useRef)(null), SU = LU.map((UU => {
        var pU;
        let {
          categoryKey: aU,
          tab: EU
        } = UU;
        return VU(null === EU ? null !== (pU = XU[aU].customTitle) && void 0 !== pU ? pU : aU : `bedwarsShop:${EU}`)
      })), iU = [...SU, KU && "manageLobby", YU.editable && "editQuickBuy", NU && "editing"].join(), jU = wD(GU, iU), eU = OD(lU, RU, FU, `${qU}|${iU}`, jU.settled), QU = null === (aU = LU.find((UU => UU.categoryKey === dU))) || void 0 === aU ? void 0 : aU.tab, tU = (0, bD.x)(null !== QU && void 0 !== QU ? QU : null), JU = XU[dU].items, yU = (0, bD.k)(JU), kU = (0, bD.M)(JU), oU = (0, bD.R)(XU, dU, TU), gU = UU => sU(UU, (0, jH.e)(UU, null)), mU = UU => UU.currency ? null === DU || void 0 === DU ? void 0 : DU[UU.currency] : void 0, wU = (0, EU.useRef)({
        props: UU,
        items: JU,
        selectedTab: QU
      });
      wU.current = {
        props: UU,
        items: JU,
        selectedTab: QU
      }, (0, EU.useEffect)((() => {
        var UU;
        null === (UU = RU.current) || void 0 === UU || UU.scrollTo({
          top: 0
        }), ZU(null)
      }), [dU]), (0, VD.c)((UU => !bU && Xv.includes(UU.code) && !UU.ctrlKey && !UU.altKey && !UU.metaKey && !(0, nD.isTypingInInput)()), (UU => {
        if (UU.stopPropagation(), !UU.repeat) {
          var pU;
          const aU = null === (pU = RU.current) || void 0 === pU ? void 0 : pU.querySelector(`.BedwarsTile[data-key-code="${UU.code}"]`);
          (0, MD.e)((() => {
            null === aU || void 0 === aU || aU.click()
          }))
        }
      }));
      const OU = UU => {
          zU((pU => [...pU, UU]))
        },
        Up = {
          attempt: (UU, pU, aU) => {
            const {
              props: EU,
              items: cU,
              selectedTab: XU
            } = wU.current, dU = cU[UU];
            if (!dU) return !1;
            if (aU && EU.awaitingPurchase) return !0;
            const HU = (0, jH.e)(dU, null),
              sU = (0, bD.P)(dU, EU.canAfford(dU, HU));
            if ("buy" !== sU) return pU.animate([{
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
            }), "short" === sU && dU.currency && OU({
              id: PU.current++,
              currency: dU.currency,
              amount: null
            }), !1;
            EU.buy(UU, dU), pU.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), dU.currency && HU > 0 && OU({
              id: PU.current++,
              currency: dU.currency,
              amount: HU
            });
            const hU = pU.querySelector(".BedwarsTileArtBox");
            if (hU && XU && !cv.includes(XU)) {
              const UU = hU.getBoundingClientRect(),
                pU = {
                  id: PU.current++,
                  item: dU,
                  left: UU.left,
                  top: UU.top,
                  size: UU.width,
                  drop: window.innerHeight - UU.top
                };
              uU((UU => [...UU, pU]))
            }
            return !0
          },
          showTip: (UU, pU) => {
            if (null === UU || null === pU) return void ZU(null);
            const aU = pU.getBoundingClientRect();
            ZU({
              itemKey: UU,
              left: aU.left + aU.width / 2,
              top: aU.top,
              bottom: aU.bottom
            })
          }
        },
        pp = (UU, pU, aU) => {
          var EU;
          const cU = JU[pU];
          return (0, Dp.jsx)(BD, {
            itemKey: pU,
            keyCode: null !== (EU = Xv[aU]) && void 0 !== EU ? EU : null,
            touch: bU,
            item: cU,
            state: (0, bD.P)(cU, gU(cU)),
            currency: mU(cU),
            waiting: vU,
            actions: Up
          }, UU)
        },
        ap = YU.editable,
        Ep = ap && {
          editing: null !== NU,
          disabled: YU.saving,
          toggle: () => {
            null === NU ? YU.start() : YU.finish(), HU(ap.categoryKey)
          }
        },
        cp = IU ? JU[IU.itemKey] : void 0;
      Ev(void 0 !== cp, ZU);
      const Xp = {
        "--bwRows": WU,
        "--bwCols": fU.columns,
        "--bwTileMinW": `${fU.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, Dp.jsxs)("div", {
        ref: lU,
        className: Wa()("BedwarsShopHost", {
          BedwarsShopTouch: bU,
          BedwarsShopScrolls: eU,
          BedwarsShopFullTiles: fU.fullTiles
        }),
        style: Xp,
        children: [(0, Dp.jsxs)(la.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Wa()("BedwarsShop", {
            BedwarsShopEditing: NU
          }),
          children: [(0, Dp.jsxs)("header", {
            ref: GU,
            className: "BedwarsShopHead",
            children: [(0, Dp.jsx)(jD, {
              tabs: LU,
              labels: SU,
              named: jU.named,
              selectedCategoryKey: dU,
              selectCategory: HU,
              traderDot: CU,
              disabled: UU => {
                let {
                  categoryKey: pU,
                  tab: aU
                } = UU;
                return null !== NU && !fD(aU, XU[pU].items)
              },
              editKey: Ep,
              manageLobby: KU
            }), NU && ap && Ep && (0, Dp.jsx)(FD, {
              count: NU.length,
              max: ap.maxPins,
              canReset: !lD(NU, ap.defaults),
              onReset: () => {
                YU.setDraft([...ap.defaults])
              },
              onDone: Ep.toggle
            }), !NU && (0, Dp.jsx)(kD, {
              currencyAmounts: DU,
              fx: xU,
              onFxEnd: UU => {
                zU((pU => pU.filter((pU => pU.id !== UU))))
              }
            }), (0, Dp.jsx)("div", {
              ref: rU,
              className: "BedwarsShopClose"
            })]
          }), (0, Dp.jsxs)(la.e, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": qU
            },
            children: [(0, Dp.jsx)("div", {
              ref: FU,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, Dp.jsx)("div", {
              ref: RU,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                ZU(null)
              },
              children: (0, Dp.jsxs)("div", {
                className: Wa()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, bD.p)(JU)
                }),
                children: [tU && (0, Dp.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: MU()
                }), yU.length > 0 && (0, Dp.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": yU.length
                  },
                  children: yU.map(((UU, pU) => {
                    let {
                      stat: aU,
                      itemKey: EU
                    } = UU;
                    return pp(aU, EU, pU)
                  }))
                }), NU && ap && !tU && (0, Dp.jsx)(LD, {
                  shopInfo: XU,
                  categoryKey: dU,
                  editable: ap,
                  draft: NU,
                  setDraft: YU.setDraft,
                  touch: bU,
                  tileStateOf: UU => (0, bD.P)(UU, gU(UU)),
                  currencyOf: mU,
                  keyCodes: Xv
                }, dU), !NU && !tU && (0, Dp.jsx)("div", {
                  className: Wa()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== oU
                  }),
                  style: null === oU ? void 0 : {
                    "--bwGridRows": oU
                  },
                  children: kU.map(((UU, pU) => pp(UU, UU, yU.length + pU)))
                })]
              })
            }), (0, Dp.jsx)(QD, {
              scrollerRef: RU
            })]
          }), AU]
        }), IU && cp && (0, Dp.jsxs)(la.e, {
          level: 3,
          surface: "page",
          className: Wa()("BedwarsShopTip", {
            BedwarsShopTipBelow: IU.top < 120
          }),
          style: {
            "--bwTipX": `${IU.left}px`,
            top: IU.top < 120 ? IU.bottom : IU.top
          },
          children: [(0, Dp.jsx)("b", {
            children: (0, Dp.jsx)(as.c, {
              text: null !== (cU = cp.customTitle) && void 0 !== cU ? cU : IU.itemKey
            })
          }), (0, Dp.jsx)(as.c, {
            text: cp.description
          })]
        }), BU.map((UU => (0, Dp.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: UU.left,
            top: UU.top,
            width: UU.size,
            height: UU.size,
            "--bwDrop": `${UU.drop}px`
          },
          onAnimationEnd: () => {
            uU((pU => pU.filter((pU => pU.id !== UU.id))))
          },
          children: UU.item.image && (0, Dp.jsx)(oH, {
            item: UU.item
          })
        }, UU.id)))]
      })
    }

    function Hv(UU) {
      let {
        currency: pU,
        info: aU,
        smaller: cU,
        show: XU
      } = UU;
      const dU = (0, EU.useRef)(null);
      (0, JD.g)(pU, dU, XU);
      const HU = (0, JD.h)(pU, aU.amount);
      return (0, Dp.jsxs)("div", {
        className: Wa()("ShopCurrencyDiv", {
          SmallText: cU
        }),
        children: [(0, Dp.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Dp.jsx)("div", {
            ref: dU,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: aU.iconColour
            },
            children: (0, Dp.jsx)(pD, {
              iconName: aU.icon
            })
          }), "\xa0", (0, tD.e)(HU, 6)]
        }), void 0 !== aU.subtext && aU.subtext.length > 0 && (0, Dp.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Dp.jsx)(as.c, {
            text: aU.subtext
          })
        })]
      })
    }
    class sv {
      constructor(UU) {
        this.info = UU
      }
      static fromShopInfo(UU) {
        const pU = {};
        for (const aU in UU) {
          const EU = !0 === UU[aU].redDot && !0 !== UU[aU].forceRemoveRedDot;
          pU[aU] = {
            redDot: EU,
            items: {}
          };
          for (const cU in UU[aU].items) {
            const EU = UU[aU].items[cU],
              XU = !0 === EU.redDot && !0 !== EU.forceRemoveRedDot;
            pU[aU].items[cU] = {
              redDot: XU
            }
          }
        }
        return new sv(pU)
      }
      anyCategoryHasRedDots() {
        for (const UU in this.info)
          if (this.categoryHasRedDot(UU)) return !0;
        return !1
      }
      doesCategoryExist(UU) {
        return !(0, CU.I)(this.info[UU])
      }
      categoryHasRedDot(UU) {
        return !0 === this.info[UU].redDot
      }
      updateCategoryRedDot(UU, pU) {
        this.info[UU].redDot = pU
      }
      doesItemExist(UU, pU) {
        return this.doesCategoryExist(UU) && !(0, CU.I)(this.info[UU].items[pU])
      }
      itemHasRedDot(UU, pU) {
        return !0 === this.info[UU].items[pU].redDot
      }
      updateItemRedDot(UU, pU, aU) {
        this.info[UU].items[pU].redDot = aU
      }
      shallowCopy() {
        return new sv(this.info)
      }
    }

    function hv(UU, pU) {
      return `${UU}\x1f${pU}`
    }

    function Dv(UU) {
      const pU = rU.siteUsedData[rU.siteUsed].adConfig.showRewardedAds,
        aU = {};
      let EU = null;
      for (const cU in UU) {
        const XU = UU[cU],
          dU = {};
        let HU = !1;
        for (const UU in XU.items) {
          const aU = XU.items[UU];
          (0, jH.k)(aU, pU) && (dU[UU] = aU, HU = !0)
        }
        HU && (aU[cU] = {
          ...XU,
          items: dU
        }, !0 === XU.autoSelectCategory && (EU = cU))
      }
      return {
        shopInfo: aU,
        autoSelectCategory: EU
      }
    }

    function vv(UU, pU, aU) {
      const EU = sv.fromShopInfo(UU);
      for (const HU in UU) {
        var cU;
        if (aU.doesCategoryExist(HU)) {
          (null === (cU = pU[HU]) || void 0 === cU ? void 0 : cU.redDot) === UU[HU].redDot && EU.updateCategoryRedDot(HU, aU.categoryHasRedDot(HU));
          for (const cU in UU[HU].items) {
            var XU, dU;
            aU.doesItemExist(HU, cU) && ((null === (XU = pU[HU]) || void 0 === XU || null === (dU = XU.items[cU]) || void 0 === dU ? void 0 : dU.redDot) === UU[HU].items[cU].redDot && EU.updateItemRedDot(HU, cU, aU.itemHasRedDot(HU, cU)))
          }
        }
      }
      return EU
    }

    function Av(UU, pU, aU, EU, cU) {
      if (null !== pU && !EU) return pU;
      if (null === aU || !UU[aU] || cU && !EU) {
        const pU = (0, bD.n)(UU);
        return pU.length > 0 ? pU[0] : null
      }
      return aU
    }

    function nv(UU) {
      return Object.keys(UU).length > 0
    }

    function Mv(UU, pU, aU) {
      if ((0, CU.I)(UU) || !nv(UU)) return {
        shopInfo: {},
        redDotInfo: sv.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: EU,
        autoSelectCategory: cU
      } = Dv(UU);
      return {
        shopInfo: EU,
        redDotInfo: vv(EU, pU.shopInfo, pU.redDotInfo),
        selectedCategoryKey: Av(EU, cU, pU.selectedCategoryKey, aU, (0, bD.t)(EU) && !(0, bD.t)(pU.shopInfo))
      }
    }

    function Kv(UU, pU, aU, EU, cU) {
      const XU = {},
        dU = (UU, pU, dU, HU) => {
          var sU, hU;
          const DU = hv(UU, pU),
            vU = null !== (sU = aU[DU]) && void 0 !== sU ? sU : aU[pU];
          if (null !== (hU = HU.userInput) && void 0 !== hU && hU.type) switch (HU.userInput.type) {
            case "dropdown": {
              var AU;
              const UU = !vU || !HU.userInput.dropdownOptions.some((UU => (0, jH.h)(UU) === vU)),
                pU = HU.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === dU || void 0 === dU || null === (AU = dU.userInput) || void 0 === AU ? void 0 : AU.type) || JSON.stringify(dU.userInput.dropdownOptions) !== JSON.stringify(HU.userInput.dropdownOptions)),
                aU = HU.userInput,
                EU = !(0, CU.I)(aU.initialValue) && aU.dropdownOptions.some((UU => (0, jH.h)(UU) === aU.initialValue));
              var nU;
              if (UU || pU)
                if (EU) XU[DU] = null !== (nU = HU.userInput.initialValue) && void 0 !== nU ? nU : null;
                else HU.userInput.dropdownOptions.length > 0 ? XU[DU] = (0, jH.h)(HU.userInput.dropdownOptions[0]) : XU[DU] = null;
              else XU[DU] = vU;
              return
            }
            case "text":
            case "number": {
              const UU = "number" !== HU.userInput.type || (0, jH.n)(HU, vU) ? vU : void 0;
              var MU, KU, VU;
              if ((null === dU || void 0 === dU ? void 0 : dU.userInput) !== HU.userInput) XU[DU] = null !== (MU = null !== (KU = HU.userInput.initialValue) && void 0 !== KU ? KU : UU) && void 0 !== MU ? MU : "";
              else XU[DU] = null !== (VU = null !== UU && void 0 !== UU ? UU : HU.userInput.initialValue) && void 0 !== VU ? VU : "";
              return
            }
            case "color":
              var bU, rU, TU;
              if ((null === dU || void 0 === dU ? void 0 : dU.userInput) !== HU.userInput) XU[DU] = null !== (bU = null !== (rU = HU.userInput.initialValue) && void 0 !== rU ? rU : vU) && void 0 !== bU ? bU : "#000000";
              else XU[DU] = null !== (TU = null !== vU && void 0 !== vU ? vU : HU.userInput.initialValue) && void 0 !== TU ? TU : "#000000";
              return;
            case "player": {
              const UU = (0, jH.i)(EU, cU, HU.userInput);
              return void(vU && UU.includes(vU) ? XU[DU] = vU : XU[DU] = UU.length > 0 ? UU[0] : null)
            }
          }
        };
      for (const sU in UU)
        for (const aU in UU[sU].items) {
          var HU;
          const EU = UU[sU].items[aU];
          dU(sU, aU, null === (HU = pU[sU]) || void 0 === HU ? void 0 : HU.items[aU], EU)
        }
      return XU
    }
    var Vv = aU(979);

    function bv(UU, pU, aU) {
      const cU = (0, EU.useRef)(null),
        XU = (0, EU.useRef)(null),
        dU = (0, TE.j)("connectedGame", (UU => UU.gameNameWithVariation)),
        HU = (0, EU.useRef)(dU),
        sU = (0, EU.useRef)(0),
        [hU, DU] = (0, EU.useState)(null),
        vU = (0, EU.useRef)(pU);
      vU.current = pU;
      const AU = (0, EU.useRef)(null);
      var nU;
      HU.current !== dU && (HU.current = dU, sU.current++, cU.current = null, null === (nU = AU.current) || void 0 === nU || nU.call(AU), AU.current = null);
      const MU = hU === sU.current;
      (0, EU.useEffect)((() => () => {
        var UU;
        null === (UU = AU.current) || void 0 === UU || UU.call(AU)
      }), []), (0, EU.useEffect)((() => {
        const pU = XU.current;
        if (UU || null === pU) return;
        (0, bE.h)(pU), document.activeElement instanceof HTMLElement && pU.contains(document.activeElement) && document.activeElement.blur();
        const aU = pU.closest(".ShopItemsWrapper");
        null !== aU && (aU.scrollTop = 0)
      }), [UU]), (0, EU.useLayoutEffect)((() => {
        MU && aU()
      }), [MU]);
      return {
        schedulePremount: () => {
          if (MU || null !== AU.current || !pU() || !(0, Vv.e)()) return;
          const UU = sU.current;
          AU.current = (0, Vv.i)((() => {
            AU.current = null, vU.current() && DU(UU)
          }))
        },
        itemsToDraw: (pU, aU) => {
          if (null !== cU.current && (!pU || !UU)) return cU.current;
          if (!UU && (!pU || !MU)) return null;
          const dU = (0, EU.cloneElement)(aU(), {
            ref: XU
          });
          return cU.current = dU, dU
        }
      }
    }
    const Cv = (0, EU.memo)((function(UU) {
      let {
        show: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), cU = (0, TE.j)("players", Wv), XU = (0, TE.j)("players", qv), dU = (0, Hs.e)(), {
        hideAds: sU
      } = (0, nU.o)(["hideAds"]), [vU, AU] = (0, EU.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: sv.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), KU = (0, EU.useRef)(""), CU = (0, EU.useRef)(null), rU = (0, EU.useRef)(0), TU = (0, EU.useRef)(null), fU = (0, EU.useRef)(void 0), WU = (0, EU.useRef)(null), qU = (0, EU.useRef)(vU), lU = (0, EU.useRef)(null), RU = (0, EU.useRef)(!1), FU = vU.redDotInfo.anyCategoryHasRedDots(), [PU, IU] = (0, EU.useState)(null), ZU = (0, EU.useRef)(!1);
      let xU = !1,
        zU = 0,
        BU = 0;
      if (vU.currencyAmounts) {
        for (const UU in vU.currencyAmounts) {
          var uU;
          const pU = vU.currencyAmounts[UU];
          pU.hidden || (zU++, (null === (uU = pU.subtext) || void 0 === uU ? void 0 : uU.length) > 0 && BU++)
        }
        xU = zU + BU > 4
      }(0, EU.useEffect)((() => {
        Ec.n.Ov("showShopIconRedDot", FU, !0)
      }), [FU]), (0, EU.useEffect)((() => {
        DU.gameBridge.send("setShopOpen", pU), pU || (clearTimeout(fU.current), AU((UU => UU.awaitingPurchase ? {
          ...UU,
          awaitingPurchase: !1
        } : UU)))
      }), [pU]), (0, EU.useEffect)((() => () => {
        DU.gameBridge.send("setShopOpen", !1), clearTimeout(fU.current)
      }), []), (0, EU.useEffect)((() => {
        var UU;
        qU.current = vU, (0, RD.b)((null !== (UU = lU.current) && void 0 !== UU ? UU : vU).shopInfo, vU.currencyAmounts)
      }), [vU]), (0, EU.useEffect)((() => {
        if (null === PU) return;
        return (0, Xs.e)("pointerdown", (UU => {
          const pU = UU.target;
          null !== pU && void 0 !== pU && pU.closest(".ShopItem") || IU(null)
        }))
      }), [PU]);
      const YU = UU => {
          AU((pU => ({
            ...pU,
            ...UU
          })))
        },
        NU = UU => {
          var pU;
          clearTimeout(null === (pU = vU.onBoughtInfo) || void 0 === pU ? void 0 : pU.timeout);
          const aU = setTimeout((() => {
            YU({
              onBoughtInfo: null
            })
          }), hs.b);
          KU.current = UU, YU({
            onBoughtInfo: {
              text: UU,
              timeout: aU,
              categoryKey: CU.current
            }
          })
        },
        LU = (UU, pU, aU) => {
          const EU = hv(UU, pU),
            cU = {
              ...vU.userInputsPerItem
            };
          cU[EU] = aU, YU({
            userInputsPerItem: cU
          })
        },
        GU = UU => {
          const pU = Mv(UU, vU, !0);
          return (!nv(pU.shopInfo) || RU.current && !(0, bD.t)(pU.shopInfo)) && MU.d.closePage(bU.t.SHOP), {
            ...pU,
            userInputsPerItem: Kv(pU.shopInfo, vU.shopInfo, vU.userInputsPerItem, cU, XU)
          }
        },
        SU = () => {
          var UU;
          return null !== (UU = lU.current) && void 0 !== UU ? UU : vU
        },
        iU = UU => {
          const pU = SU(),
            aU = Mv(UU, pU, !1);
          lU.current = aU, (0, RD.b)(aU.shopInfo, qU.current.currencyAmounts);
          const EU = aU.redDotInfo.anyCategoryHasRedDots();
          EU !== pU.redDotInfo.anyCategoryHasRedDots() && Ec.n.Ov("showShopIconRedDot", EU, !0)
        },
        jU = () => {
          const UU = lU.current;
          null !== UU && (lU.current = null, AU((pU => {
            const aU = Kv(UU.shopInfo, pU.shopInfo, pU.userInputsPerItem, cU, XU);
            return {
              ...pU,
              ...UU,
              userInputsPerItem: aU
            }
          })))
        },
        {
          schedulePremount: eU,
          itemsToDraw: QU
        } = bv(pU, (() => nv(SU().shopInfo)), jU),
        tU = (UU, pU, aU) => {
          const EU = vU.selectedCategoryKey,
            cU = hv(EU, UU),
            XU = null !== aU && void 0 !== aU ? aU : vU.userInputsPerItem[cU],
            dU = {
              categoryKey: EU,
              itemKey: UU,
              userInput: XU
            };
          if (CU.current = EU, pU.isRewardedAd) {
            const aU = (0, tH.k)(pU, sU);
            if (!(aU && TU.current !== cU) && Date.now() - rU.current < 5e3) return;
            (0, tH.i)(aU, (() => {
              var aU, EU, XU;
              console.log("bought rewarded ad");
              const HU = lU.current,
                sU = (null !== HU && void 0 !== HU ? HU : qU.current).shopInfo,
                hU = dU.categoryKey ? null === (aU = sU[dU.categoryKey]) || void 0 === aU ? void 0 : aU.items[UU] : null;
              if (!hU || !hU.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (EU = pU.userInput) || void 0 === EU ? void 0 : EU.type) === (null === hU || void 0 === hU || null === (XU = hU.userInput) || void 0 === XU ? void 0 : XU.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: vU,
                userInputsPerItem: AU
              } = qU.current, nU = kU.current;
              dU.userInput = (null === HU ? AU : Kv(HU.shopInfo, vU, AU, nU.playerIds, nU.localPlayerId))[cU], DU.gameBridge.send("buyShopItem", dU), pU.onBoughtMessage && NU(pU.onBoughtMessage)
            })), rU.current = Date.now(), TU.current = cU
          } else {
            DU.gameBridge.send("buyShopItem", dU), YU({
              awaitingPurchase: !0
            }), clearTimeout(fU.current), fU.current = setTimeout((() => {
              WU.current = null, YU({
                awaitingPurchase: !1
              })
            }), 1e3);
            const UU = (0, jH.e)(pU, XU);
            if (WU.current = null, !isNaN(UU) && (0, hs.e)(vU.currencyAmounts, pU.currency)) {
              0 !== UU && (WU.current = {
                currency: pU.currency,
                amountBefore: vU.currencyAmounts[pU.currency].amount
              });
              const aU = {
                ...vU.currencyAmounts
              };
              aU[pU.currency].amount -= UU, YU({
                currencyAmounts: aU
              })
            }
            pU.onBoughtMessage && NU(pU.onBoughtMessage)
          }
        },
        JU = (UU, pU) => {
          if (null === pU || !UU.shopInfo[pU]) return UU;
          let aU = UU.redDotInfo;
          return aU.categoryHasRedDot(pU) && (aU.updateCategoryRedDot(pU, !1), aU = aU.shallowCopy()), {
            ...UU,
            selectedCategoryKey: pU,
            redDotInfo: aU
          }
        },
        yU = UU => {
          jU(), AU((pU => JU(pU, UU)))
        };
      (0, VU.c)(ds.m, (() => {
        jU(), AU((UU => {
          const pU = (0, ds.o)((0, bD.n)(UU.shopInfo), UU.selectedCategoryKey, (pU => (0, ds.l)(UU.shopInfo[pU].items)));
          return pU === UU.selectedCategoryKey ? UU : JU(UU, pU)
        }))
      })), (0, VU.c)("showShopFromServer", (UU => {
        let {
          toggle: aU,
          Kp: EU
        } = UU;
        const cU = nv(SU().shopInfo);
        EU && yU(EU), !cU || aU && pU ? MU.d.closePage(bU.t.SHOP) : MU.d.openPage(bU.t.SHOP)
      })), (0, VU.c)(hs.h, (UU => {
        yU(UU), MU.d.openPage(bU.t.SHOP)
      })), (0, VU.c)("closeShopOnDamaged", (() => {
        pU && MU.d.close()
      })), (0, VU.c)("overShopInfo", (UU => {
        NU(UU)
      })), (0, HU.g)("currencyAmounts", (UU => {
        var pU;
        const aU = WU.current;
        aU && (null === UU || void 0 === UU || null === (pU = UU[aU.currency]) || void 0 === pU ? void 0 : pU.amount) === aU.amountBefore ? YU({
          currencyAmounts: UU
        }) : (WU.current = null, YU({
          currencyAmounts: UU,
          awaitingPurchase: !1
        }))
      })), (0, HU.g)("shopInfo", (UU => {
        if (!pU) return iU(UU), void eU();
        YU({
          ...GU(UU),
          awaitingPurchase: !1
        })
      })), (0, EU.useLayoutEffect)((() => {
        pU && (RU.current = (0, bD.t)(SU().shopInfo), jU())
      }), [pU]);
      const kU = (0, EU.useRef)({
        playerIds: cU,
        localPlayerId: XU
      });
      (0, EU.useEffect)((() => {
        kU.current.playerIds === cU && kU.current.localPlayerId === XU || (kU.current = {
          playerIds: cU,
          localPlayerId: XU
        }, pU ? AU((UU => {
          const pU = GU(UU.shopInfo);
          return {
            ...UU,
            ...pU
          }
        })) : iU(SU().shopInfo))
      }), [cU, XU]);
      const oU = vU.selectedCategoryKey,
        gU = (0, Rh.f)(),
        mU = (UU, pU) => (0, hs.c)(vU.currencyAmounts, UU, pU),
        wU = (UU, pU) => {
          var aU, EU, cU;
          const XU = hv(oU, UU),
            dU = mH(vU.shopInfo[oU].items[UU], gU, sU);
          if (dU.hidden) return null;
          const HU = vU.userInputsPerItem[XU],
            hU = (0, jH.e)(dU, HU),
            DU = mU(dU, hU),
            AU = dU.enchant,
            nU = AU ? (0, xp.pb)(null !== (aU = dU.customTitle) && void 0 !== aU ? aU : UU, {
              colour: xp.gb[AU.tier]
            }) : null !== (EU = dU.customTitle) && void 0 !== EU ? EU : UU,
            MU = pU => {
              const aU = null !== pU && void 0 !== pU ? pU : HU,
                EU = void 0 !== pU ? (0, jH.e)(dU, pU) : hU;
              mU(dU, EU) && null !== aU && tU(UU, dU, pU);
              let cU = vU.redDotInfo;
              cU.itemHasRedDot(oU, UU) && (cU.updateItemRedDot(oU, UU, !1), cU = cU.shallowCopy()), YU({
                redDotInfo: cU
              })
            };
          return dU.hyperRankOffer && !dU.userInput ? (0, Dp.jsx)(Es.d, {
            title: nU,
            buttonText: dU.buyButtonText,
            onClick: () => {
              MU()
            }
          }, XU) : (0, Dp.jsxs)(la.e, {
            level: 3,
            size: "medium",
            interactive: !dU.userInput && DU,
            className: Wa()("ShopItem", {
              ShopItemNoInput: !dU.userInput,
              ShopItemNoInputCanBuy: !dU.userInput && DU,
              ShopItemNoInputSelected: dU.isSelected,
              ShopItemEnchant: !!AU
            }),
            "data-pad-focusable": !dU.userInput || void 0,
            "data-pad-unavailable": !dU.userInput && !DU || void 0,
            "data-pad-repeat": null !== (cU = (0, ds.d)(dU)) && void 0 !== cU ? cU : void 0,
            "data-pad-repeat-wait": vU.awaitingPurchase || void 0,
            onClick: () => {
              if (AU && ZU.current) {
                if (PU !== XU) return void IU(XU);
                IU(null)
              }
              dU.userInput || MU()
            },
            onPointerDown: UU => {
              AU && (ZU.current = (0, QH.u)(UU))
            },
            onPointerEnter: UU => {
              AU && !(0, QH.u)(UU) && IU(XU)
            },
            onPointerLeave: UU => {
              AU && !(0, QH.u)(UU) && IU((UU => UU === XU ? null : UU))
            },
            style: {
              zIndex: Object.keys(vU.shopInfo[oU].items).length - pU
            },
            children: [vU.redDotInfo.itemHasRedDot(oU, UU) && (0, Dp.jsx)(Us.c, {
              top: "-6px",
              right: "-6px"
            }), dU.badge && (0, Dp.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Dp.jsx)("div", {
                className: Wa()("ShopBadgeMain", dU.badge.type),
                children: (0, Dp.jsx)(as.c, {
                  text: dU.badge.text
                })
              })
            }), (0, Dp.jsx)("div", {
              className: "ShopItemLeft",
              children: dU.image && (0, Dp.jsx)(oH, {
                item: dU,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, Dp.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Dp.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Dp.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Dp.jsx)(as.c, {
                    text: nU
                  })
                }), (0, Dp.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Dp.jsx)(as.c, {
                    text: dU.description
                  })
                })]
              }), dU.userInput && (0, Dp.jsxs)("div", {
                className: "ShopItemInputsContainer",
                "data-click-sound": "off",
                onClick: UU => {
                  UU.stopPropagation()
                },
                children: [(0, Dp.jsx)(Tv, {
                  item: dU,
                  currInput: HU,
                  updateInput: pU => {
                    LU(oU, UU, pU)
                  },
                  onSubmit: UU => {
                    MU(UU)
                  }
                }), ("dropdown" !== dU.userInput.type || !dU.userInput.autoSubmit) && (0, Dp.jsx)(Up.c, {
                  className: "ItemCostButton",
                  disabled: !DU && null !== HU,
                  onClick: () => {
                    MU()
                  },
                  children: (0, Dp.jsx)(rv, {
                    item: dU,
                    cost: hU,
                    currencyAmounts: vU.currencyAmounts
                  })
                })]
              })]
            }), !dU.userInput && (0, Dp.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Dp.jsx)(rv, {
                item: dU,
                cost: hU,
                currencyAmounts: vU.currencyAmounts
              })
            }), AU && PU === XU && (0, Dp.jsxs)(la.e, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Dp.jsx)(as.c, {
                text: nU
              }), (0, Dp.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Dp.jsx)(as.c, {
                  text: (0, eH.b)("", AU.enchantments, AU.enchantmentData)
                })
              })]
            })]
          }, XU)
        },
        OU = Zs(vU.shopInfo),
        pp = xs(vU.shopInfo, oU),
        ap = jh(vU.shopInfo, oU),
        Ep = () => {
          (0, ss.g)({
            page: (0, ss.c)(),
            source: "shop"
          })
        },
        cp = (0, bD.t)(vU.shopInfo),
        Xp = cp && pU,
        dp = () => {
          var UU;
          return (0, Dp.jsxs)(Dp.Fragment, {
            children: [(null === (UU = vU.shopInfo[oU]) || void 0 === UU ? void 0 : UU.description) && (0, Dp.jsx)(la.e, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, Dp.jsx)(as.c, {
                text: vU.shopInfo[oU].description
              })
            }), QU(null === lU.current, (() => {
              var UU;
              return (0, Dp.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, hs.j)(null === (UU = vU.shopInfo[oU]) || void 0 === UU ? void 0 : UU.items).map(((UU, pU) => wU(UU, pU)))
              })
            }))]
          })
        },
        Hp = (0, Dp.jsx)("div", {
          className: Wa()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== vU.onBoughtInfo
          }),
          children: (0, Dp.jsx)(as.c, {
            text: KU.current
          })
        });
      return (0, Dp.jsxs)(iH.d, {
        className: Wa()("Menu ShopBody", {
          ShopBodyBedwars: Xp
        }),
        show: pU,
        children: [Xp && vU.shopInfo[oU] && (0, Dp.jsx)(dv, {
          shopInfo: vU.shopInfo,
          selectedCategoryKey: oU,
          selectCategory: yU,
          buy: tU,
          canAfford: mU,
          currencyAmounts: vU.currencyAmounts,
          awaitingPurchase: vU.awaitingPurchase,
          message: Hp,
          renderCategoryRows: dp,
          manageLobby: dU ? Ep : null
        }), nv(vU.shopInfo) && !cp && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, Dp.jsx)(ps.d, {
              items: th(vU.shopInfo).map((UU => {
                var pU;
                return UU === ih ? {
                  id: UU,
                  title: aU("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: UU,
                  title: aU(null !== (pU = vU.shopInfo[UU].customTitle) && void 0 !== pU ? pU : UU),
                  redDot: vU.redDotInfo.categoryHasRedDot(UU)
                }
              })),
              link: dU ? {
                faIcon: "users-gear",
                title: aU("lobbyManageEntry:manageLobby"),
                onClick: Ep
              } : void 0,
              selectedItemId: ap ? ih : oU,
              onClick: UU => {
                UU !== ih ? yU(UU) : ap || yU(eh(vU.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, ds.h)(oU)
            }), (0, Dp.jsx)("div", {
              className: "MenuSideBarFooter",
              children: vU.currencyAmounts && Object.keys(vU.currencyAmounts).map((UU => {
                const aU = vU.currencyAmounts[UU];
                return aU.hidden ? null : (0, Dp.jsx)(Hv, {
                  currency: UU,
                  info: aU,
                  smaller: xU,
                  show: pU
                }, UU)
              }))
            })]
          }), (0, Dp.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [OU && (0, Dp.jsx)(Lh, {
              show: pU,
              shopInfo: vU.shopInfo,
              selectedCategoryKey: oU,
              buy: (UU, pU, aU) => {
                tU(UU, pU, aU)
              },
              canAfford: mU,
              message: vU.onBoughtInfo
            }), ap && pU && (0, Dp.jsxs)(Dp.Fragment, {
              children: [Hp, (0, Dp.jsx)(HD, {
                shopInfo: vU.shopInfo,
                selectedCategoryKey: oU,
                selectCategory: yU,
                buy: tU,
                canAfford: mU,
                currencyAmounts: vU.currencyAmounts
              })]
            }), null === pp && !ap && (0, Dp.jsxs)(Dp.Fragment, {
              children: [Hp, (0, Dp.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Dp.jsx)("div", {
                  className: "ShopItemsInner",
                  children: dp()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function rv(UU) {
      let {
        item: pU,
        cost: aU,
        currencyAmounts: EU
      } = UU;
      const cU = !isNaN(aU) && 0 !== aU && (0, hs.e)(EU, pU.currency);
      let XU = null;
      return pU.buyButtonText ? XU = pU.buyButtonText : cU ? (XU = aU, pU.sell && (XU = -1 * aU), XU = XU.toString()) : 0 === aU ? XU = "Free" : pU.isRewardedAd && (XU = "Watch ad"), (0, CU.I)(XU) || " " === XU ? null : (0, Dp.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [cU && (0, Dp.jsx)("div", {
          style: {
            color: EU[pU.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Dp.jsx)(pD, {
            iconName: EU[pU.currency].icon
          })
        }), (0, Dp.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Dp.jsx)(as.c, {
            text: XU
          })
        })]
      })
    }

    function Tv(UU) {
      let {
        item: pU,
        currInput: aU,
        updateInput: cU,
        onSubmit: XU
      } = UU;
      const {
        t: dU
      } = (0, hU.J)(), HU = (0, EU.useRef)(null);
      if ((0, EU.useEffect)((() => {
          const UU = HU.current;
          UU && UU.value !== aU && document.activeElement !== UU && (UU.value = null !== aU && void 0 !== aU ? aU : "")
        }), [aU]), !pU.userInput) return null;
      let DU = pU.userInput;
      if (sU.featureFlags.sanitizeShopInput && "text" === pU.userInput.type && (DU = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === DU.type || "number" === DU.type) {
        var vU, AU;
        console.assert(void 0 !== aU, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(pU)}`);
        const UU = "text" === DU.type && DU.wordCharsOnly;
        return (0, Dp.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Dp.jsx)(Xp.e, {
            className: "ShopItemUserInputText",
            placeholderText: dU(DU.placeholderText),
            defaultValue: aU,
            domRef: HU,
            onValueChange: (pU, aU) => {
              !0 === UU && (pU = (0, gX.Z)(pU)), HU.current.value = pU, cU(pU)
            },
            onEnter: XU,
            type: DU.type
          }, (null !== (vU = DU.initialValue) && void 0 !== vU ? vU : "") + (null !== (AU = DU.placeholderText) && void 0 !== AU ? AU : ""))
        })
      }
      if ("dropdown" === DU.type) {
        console.assert(void 0 !== aU, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(pU)}`);
        const UU = DU.autoSubmit;
        return (0, Dp.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Dp.jsx)(bE.d, {
            revealOnOpen: !0,
            options: DU.dropdownOptions.map((UU => (0, jH.h)(UU))),
            value: aU,
            onChange: pU => {
              let {
                value: aU
              } = pU;
              cU(aU), UU && XU(aU)
            }
          })
        })
      }
      return "player" === DU.type ? (0, Dp.jsx)(fv, {
        userInput: DU,
        currInput: aU,
        updateInput: cU
      }) : "color" === DU.type ? (0, Dp.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Dp.jsx)("input", {
          type: "color",
          value: aU,
          onChange: UU => {
            cU(UU.target.value)
          }
        })
      }) : null
    }

    function fv(UU) {
      let {
        userInput: pU,
        currInput: aU,
        updateInput: EU
      } = UU;
      const cU = (0, TE.l)("players"),
        XU = (0, TE.l)("hiddenPlayerNames"),
        dU = (0, jH.i)(cU.ids, cU.localId, pU);
      return (0, Dp.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Dp.jsx)(bE.d, {
          revealOnOpen: !0,
          options: dU.map((UU => {
            const {
              name: pU
            } = cU.byId[UU];
            return {
              value: UU,
              label: null === pU ? "" : (0, cs.d)(pU, XU)
            }
          })),
          value: aU,
          onChange: UU => {
            let {
              value: pU
            } = UU;
            EU(pU)
          }
        })
      })
    }

    function Wv(UU) {
      let {
        ids: pU
      } = UU;
      return pU
    }

    function qv(UU) {
      let {
        localId: pU
      } = UU;
      return pU
    }
    var lv = aU(40402),
      Rv = aU(40115);
    const Fv = (0, EU.lazy)((() => Promise.resolve().then((() => aU(8030))).then((UU => UU.inGameUiLoaded().then((() => ({
        default: UU.Lobbyleaderboard
      }))))))),
      Pv = (0, EU.lazy)((() => aU.e(154).then((() => aU(45590))).then((UU => ({
        default: UU.LobbyManageView
      })))));

    function Iv(UU) {
      let {
        show: pU
      } = UU;
      return pU ? (0, Dp.jsx)(Zv, {}) : null
    }

    function Zv() {
      const {
        t: UU
      } = (0, hU.J)(), pU = (0, Hs.e)(), aU = (0, HU.h)("lobbyTeamColumns"), [cU, XU] = (0, EU.useState)(aU ? "teams" : "lobby"), dU = [{
        value: "lobby",
        icon: "trophy",
        label: UU(aU ? "lobbyManage:allStats" : "general:lobby")
      }];
      return aU && dU.unshift({
        value: "teams",
        icon: "user-group",
        label: UU("lobbyManage:teams")
      }), (0, Dp.jsxs)(EU.Suspense, {
        fallback: (0, Dp.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, Dp.jsx)(dp.c, {})
        }),
        children: [pU && (0, Dp.jsx)(Pv, {
          leaderboard: (0, Dp.jsx)(Fv, {})
        }), !pU && (0, Dp.jsxs)(OU.c, {
          bleed: !0,
          children: [(0, Dp.jsx)(Rv.c, {
            tabs: dU,
            value: cU,
            ariaLabel: UU("general:lobby"),
            onChange: XU
          }), (0, Dp.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, Dp.jsx)(lv.d, {}), (0, Dp.jsx)(Fv, {
              fillsPage: !0,
              teamColumns: "teams" === cU ? aU : null
            })]
          })]
        })]
      })
    }
    var xv = aU(5328);
    const zv = (0, xv.c)() ? {
      Count: (0, EU.lazy)((() => Promise.all([aU.e(322), aU.e(317), aU.e(320), aU.e(324), aU.e(356), aU.e(357)]).then((() => aU(45559))).then((UU => ({
        default: UU.AchievementsTabCount
      }))))),
      Shown: (0, EU.lazy)((() => Promise.all([aU.e(322), aU.e(317), aU.e(320), aU.e(324), aU.e(356), aU.e(357)]).then((() => aU(45559))).then((UU => ({
        default: UU.AchievementsTabShown
      })))))
    } : null;
    const Bv = zv && {
      Label: function(UU) {
        let {
          nameClassName: pU,
          short: aU = !1
        } = UU;
        const {
          t: cU
        } = (0, hU.J)(), {
          Count: XU
        } = zv;
        return (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)("span", {
            className: pU,
            children: (0, Dp.jsx)("span", {
              children: cU(aU ? "achievementsTab:short" : "achievementsTab:name")
            })
          }), (0, Dp.jsx)(EU.Suspense, {
            fallback: null,
            children: (0, Dp.jsx)(XU, {})
          })]
        })
      },
      Shown: function(UU) {
        let {
          children: pU
        } = UU;
        const {
          Shown: aU
        } = zv;
        return (0, Dp.jsx)(EU.Suspense, {
          fallback: pU,
          children: (0, Dp.jsx)(aU, {
            children: pU
          })
        })
      }
    };
    var uv = aU(6907),
      Yv = aU(40130),
      Nv = aU(428),
      Lv = aU(3817),
      Gv = aU(3787);

    function Sv(UU, pU, aU) {
      var cU, XU;
      let dU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const HU = (0, EU.useRef)(null);
      return HU.current = null !== (cU = null !== (XU = null !== pU && void 0 !== pU ? pU : HU.current) && void 0 !== XU ? XU : iv(UU)) && void 0 !== cU ? cU : aU, (0, EU.useEffect)((() => {
        null === pU || dU || iv(UU) === pU || lU.g.setItem(UU, pU)
      }), [UU, pU, dU]), HU.current
    }

    function iv(UU) {
      const pU = lU.g.getItem(UU);
      return "boolean" === typeof pU ? pU : null
    }

    function jv(UU, pU) {
      const aU = (0, EU.useRef)(pU);
      return UU || (aU.current = pU), aU.current
    }

    function ev(UU, pU, aU) {
      const cU = (0, EU.useRef)(aU);
      cU.current = aU, (0, EU.useEffect)((() => {
        if (!UU) return;
        const aU = setTimeout((() => {
          cU.current()
        }), pU);
        return () => {
          clearTimeout(aU)
        }
      }), [UU, pU])
    }
    var Qv = aU(1207),
      tv = aU(40409);
    const Jv = {
      radius: 50,
      min: 36,
      max: 70
    };
    let yv = !1;

    function kv(UU) {
      const [pU, aU] = (0, EU.useState)(yv), cU = UU === Mp.NULL_USER_CONTEXT && !pU;
      return ev(cU, 1e4, (() => {
        yv = !0, aU(!0)
      })), cU
    }

    function ov() {
      var UU;
      const {
        userContext: pU
      } = (0, XU.d)(), aU = jv(pU === Mp.NULL_USER_CONTEXT, pU), cU = kv(aU), dU = (0, EU.useRef)(null), HU = (0, Qv.h)("(max-aspect-ratio: 2/3)"), [sU, hU] = (0, EU.useState)(!1), DU = (0, zH.e)(), vU = aU === Mp.NULL_USER_CONTEXT ? "" : aU.getPlayerName(), AU = aU.getPlayerRanks(), nU = null !== (UU = aU.getPlayerCosmetics().nameColour) && void 0 !== UU ? UU : Nv.b, MU = (0, EU.useMemo)((() => ({
        name: vU,
        ranks: AU,
        nameColour: nU
      })), [vU, AU, nU]), KU = aU.getPlayerCosmetics(), VU = JSON.stringify(KU);
      (0, EU.useEffect)((() => {
        var UU;
        null !== (UU = dU.current) && void 0 !== UU && UU.isReady() && dU.current.setAllCosmetics(KU)
      }), [VU, cU]);
      const bU = (0, Dp.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, Dp.jsx)(Gv.e, {
          cosmetics: KU
        })
      });
      if (sU) return (0, Dp.jsx)("div", {
        className: "PauseMenuCharacter",
        children: bU
      });
      const CU = HU ? void 0 : Jv;
      return DU ? (0, Dp.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, Dp.jsx)(Lv.c, {
          ref: dU,
          owner: "pauseMenu",
          nametag: MU,
          zoom: CU,
          loadingOutfit: KU,
          loadingAwaits: cU ? "outfit" : "nametag",
          still: !(0, tv.w)(KU),
          onReady: () => {
            dU.current.setAllCosmetics(KU)
          },
          onSetupFailed: () => {
            hU(!0)
          }
        })
      }) : (0, Dp.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, Dp.jsx)(lH.d, {
          zoom: CU,
          outfit: (0, RH.u)(KU, void 0)
        })
      })
    }
    var gv = aU(1448),
      mv = aU(3455),
      wv = aU(1466),
      Ov = aU(8392);

    function UA() {
      const {
        t: UU
      } = (0, hU.J)();
      return (0, rU.isDiscordClient)() ? (0, Dp.jsx)(Up.K, {
        onClick: () => {
          (0, Oa.r)()
        },
        children: (0, Dp.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Dp.jsx)(Ep.d, {
            name: "right-from-bracket"
          }), UU("settingsMenu:exitGame")]
        })
      }) : null
    }

    function pA() {
      const {
        userContext: UU
      } = (0, XU.d)(), pU = UU !== Mp.NULL_USER_CONTEXT, aU = pU && !UU.isLoggedIn(), EU = (0, Rp.j)({
        enabled: aU
      });
      return !(pU && !aU) && (EU && EU.length > 0)
    }

    function aA(UU) {
      let {
        shown: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), EU = pA();
      return jv(pU, Sv("hubOffersLogin", EU, (0, Rp.d)())) ? (0, Dp.jsx)(Up.c, {
        disabled: !1 === EU,
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          MU.d.openAccountSettings()
        },
        children: (0, Dp.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Dp.jsx)(Ep.d, {
            name: "triangle-exclamation"
          }), aU("auth:login")]
        })
      }) : null
    }

    function EA(UU) {
      var pU;
      let {
        onPressEarly: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), {
        userContext: cU,
        isUserContextUpdating: dU
      } = (0, XU.d)();
      (0, qp.l)();
      const HU = dU ? null : (0, qp.g)(cU, {
        holdsPress: !1
      });
      return (0, Dp.jsx)(Up.c, {
        padKey: "pauseMenu-profile",
        onPointerDown: null === HU || void 0 === HU ? void 0 : HU.onPointerDownCapture,
        touchPressOn: "pointerup",
        onClick: null !== (pU = null === HU || void 0 === HU ? void 0 : HU.onClick) && void 0 !== pU ? pU : aU,
        children: (0, Dp.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Dp.jsx)(Ep.d, {
            name: "user"
          }), (0, Dp.jsx)("span", {
            className: "PauseMenuIconName",
            children: EU("general:profile")
          })]
        })
      })
    }

    function cA(UU) {
      let {
        onBack: pU
      } = UU;
      const {
        userContext: aU,
        isUserContextUpdating: cU
      } = (0, XU.d)();
      return (0, EU.useEffect)((() => {
        cU || (0, qp.e)(aU)
      }), [aU, cU]), (0, Dp.jsx)("div", {
        className: "PauseMenuHubProfileOpening",
        children: (0, Dp.jsx)(Ov.f, {
          onBack: pU
        })
      })
    }

    function XA() {
      const {
        userContext: UU
      } = (0, XU.d)(), pU = UU.getPlayerCosmetics().profileEffect, aU = pU ? mv.e[pU] : void 0;
      return (0, Dp.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [aU && (0, Dp.jsx)(aU, {
          simple: !0
        }), (0, wv.d)().motion && (0, Dp.jsx)(gv.d, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var dA = aU(40415);

    function HA(UU) {
      let {
        canInvite: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), {
        shownLobbyName: EU
      } = (0, TE.l)("connectedGame"), cU = (0, dA.c)();
      return (0, Dp.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, Dp.jsx)(sA, {
          gameTitle: cU,
          lobbyName: EU
        }), pU && (0, Dp.jsxs)(Up.V, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: KE.j,
          children: [(0, Dp.jsx)(Ep.d, {
            name: "user-plus"
          }), aU("general:invite")]
        })]
      })
    }

    function sA(UU) {
      let {
        gameTitle: pU,
        lobbyName: aU
      } = UU;
      const cU = (0, EU.useRef)(null),
        [XU, dU] = (0, EU.useState)("closed"),
        [HU, sU] = (0, EU.useState)(!1);
      (0, EU.useLayoutEffect)((() => {
        const UU = cU.current,
          pU = new ResizeObserver((() => {
            const pU = Array.from(UU.children).some((UU => UU.scrollWidth > UU.clientWidth));
            sU(pU), pU || dU("closed")
          }));
        return pU.observe(UU), () => {
          pU.disconnect()
        }
      }), [pU, aU]);
      const hU = "closed" !== XU && HU;
      return (0, Dp.jsxs)("div", {
        className: Wa()("PauseMenuGameNames", {
          Expandable: HU
        }),
        ...HU ? (0, Up.bb)() : {},
        "aria-expanded": HU ? "open" === XU : void 0,
        onClick: HU ? () => {
          dU("open" === XU ? "closing" : "open")
        } : void 0,
        children: [(0, Dp.jsxs)("div", {
          ref: cU,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === XU || void 0,
          children: [(0, Dp.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === pU && (0, Dp.jsx)(dp.c, {}), pU]
          }), aU && (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, Dp.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: aU
            })]
          })]
        }), hU && (0, Dp.jsxs)("div", {
          className: Wa()("PauseMenuGameNamesFull", {
            Closing: "closing" === XU
          }),
          onAnimationEnd: () => {
            "closing" === XU && dU("closed")
          },
          children: [(0, Dp.jsxs)("div", {
            children: [null === pU && (0, Dp.jsx)(dp.c, {}), pU]
          }), aU && (0, Dp.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: aU
          })]
        })]
      })
    }

    function hA(UU) {
      const pU = (0, va.usePurchasesAnswer)(),
        {
          userContext: aU
        } = (0, XU.d)(),
        {
          storeAnswerOverdue: EU
        } = (0, nU.o)(["storeAnswerOverdue"]),
        cU = !0 === pU || null !== UU,
        dU = !cU && !EU && (null === pU || aU === Mp.NULL_USER_CONTEXT);
      return ev(dU, 1e4, (() => {
        nU.e.set({
          storeAnswerOverdue: !0
        })
      })), dU ? null : cU
    }

    function DA() {
      return (0, Dp.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function vA() {
      const UU = (0, ha.J)(),
        {
          view: pU
        } = (0, GE.t)(),
        {
          storeAnswerOverdue: aU
        } = (0, nU.o)(["storeAnswerOverdue"]),
        EU = hA(pU);
      return {
        shown: Sv("menuStoreShown", EU, !(0, va.isBillingStoreKnown)() || null !== (0, va.getBillingStore)(), aU && !1 === EU),
        badge: null !== UU && void 0 !== UU ? UU : "ready" === (null === pU || void 0 === pU ? void 0 : pU.kind) ? "dot" : null
      }
    }

    function AA(UU) {
      let {
        badge: pU
      } = UU;
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: ["new" === pU && (0, Dp.jsx)(DA, {}), "dot" === pU && (0, Dp.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var nA = aU(5077),
      MA = aU(5166),
      KA = aU(3847),
      VA = aU(8467);

    function bA(UU) {
      let {
        icon: pU,
        name: aU,
        shortName: EU = aU,
        padKey: cU,
        className: XU,
        analyticsClick: dU,
        onClick: HU,
        badges: sU,
        children: hU
      } = UU;
      return (0, Dp.jsx)(Up.V, {
        className: Wa()("PauseMenuIconButton", XU),
        title: aU,
        analyticsClick: dU,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: cU,
        onClick: HU,
        children: (0, Dp.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, Dp.jsx)(Ep.d, {
            name: pU
          }), EU && (0, Dp.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, Dp.jsx)("span", {
              children: EU
            })
          }), hU, sU && (0, Dp.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: sU
          })]
        })
      })
    }

    function CA(UU) {
      let {
        labelled: pU,
        open: aU,
        children: cU
      } = UU;
      const XU = (0, EU.useRef)(null);
      return (0, EU.useLayoutEffect)((() => {
        if (pU || !aU) return;
        const UU = XU.current;
        let EU = 1;
        const cU = new ResizeObserver((() => {
            const pU = UU.querySelectorAll(".PauseMenuIconButton");
            if (0 === pU.length || 0 === UU.clientWidth) return;
            const aU = getComputedStyle(pU[0]),
              cU = parseFloat(aU.fontSize),
              XU = parseFloat(aU.paddingLeft) + parseFloat(aU.paddingRight),
              dU = parseFloat(getComputedStyle(pU[0].querySelector(".PauseMenuIconFace")).columnGap),
              HU = [];
            for (const UU of pU) {
              const pU = UU.querySelector(".PauseMenuIconName"),
                aU = UU.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              HU.push({
                box: pU,
                width: pU.firstElementChild.getBoundingClientRect().width / EU,
                room: UU.clientWidth - XU - aU - dU - 1
              })
            }
            let sU = Math.max(Math.min(1, VA.c.minText / cU), Math.min(1, ...HU.map((UU => UU.room / UU.width))));
            const hU = (0, KA.b)() ? 1 : 4 / 3,
              DU = HU.every((UU => UU.room / UU.width * hU >= sU));
            UU.dataset.iconWords = DU ? "shown" : "none", DU || (sU = 1), Math.abs(sU - EU) > .001 && (EU = sU, UU.style.setProperty("--pauseMenuIconWordScale", String(EU)));
            for (const UU of HU) {
              const pU = UU.width * EU - UU.room,
                aU = DU && pU > .5;
              UU.box.toggleAttribute("data-scrolls", aU), aU && UU.box.style.setProperty("--pauseMenuIconWordShift", `${pU}px`)
            }
          })),
          dU = () => {
            cU.disconnect(), cU.observe(UU);
            for (const pU of UU.querySelectorAll(".PauseMenuIconFace > :first-child")) cU.observe(pU)
          };
        dU();
        const HU = new MutationObserver(dU);
        return HU.observe(UU, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", dU), () => {
          cU.disconnect(), HU.disconnect(), document.fonts.removeEventListener("loadingdone", dU), delete UU.dataset.iconWords, UU.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [pU, aU]), (0, Dp.jsx)("div", {
        ref: XU,
        className: Wa()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: pU
        }),
        children: cU
      })
    }

    function rA(UU) {
      let {
        action: pU
      } = UU;
      const {
        isTouchScreen: aU
      } = (0, nU.o)(["isTouchScreen"]), EU = (0, qU.z)();
      return aU && !EU ? null : (0, Dp.jsx)(VX.e, {
        className: "PauseMenuKey",
        noaAction: pU,
        padHidesKey: !0
      })
    }

    function TA(UU) {
      let {
        page: pU,
        icon: aU,
        Button: EU = Up.c,
        className: cU,
        title: XU,
        analyticsClick: dU,
        padDefaultFocus: HU,
        disabled: sU,
        children: hU
      } = UU;
      return (0, Dp.jsx)(EU, {
        className: cU,
        title: XU,
        analyticsClick: dU,
        padDefaultFocus: HU,
        disabled: sU,
        padKey: `pauseMenu-${pU}`,
        touchPressOn: "pointerup",
        onClick: () => {
          MU.d.openPage(pU)
        },
        children: (0, Dp.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Dp.jsx)(Ep.d, {
            name: aU
          }), hU]
        })
      })
    }

    function fA(UU) {
      let {
        page: pU,
        labelled: aU = !1,
        ...EU
      } = UU;
      return aU ? (0, Dp.jsxs)(TA, {
        page: pU,
        icon: EU.icon,
        className: EU.className,
        title: EU.name,
        analyticsClick: EU.analyticsClick,
        children: [EU.name && (0, Dp.jsx)("span", {
          className: "PauseMenuIconName",
          children: EU.name
        }), EU.children, EU.badges]
      }) : (0, Dp.jsx)(bA, {
        ...EU,
        padKey: `pauseMenu-${pU}`,
        onClick: () => {
          MU.d.openPage(pU)
        }
      })
    }

    function WA(UU) {
      let {
        shown: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), EU = vA();
      return jv(pU, EU.shown) ? (0, Dp.jsxs)(TA, {
        page: bU.t.COSMETIC_SHOP,
        icon: "store",
        className: "PauseMenuBadgedButton",
        Button: Up.E,
        disabled: !EU.shown,
        children: [aU("store:title"), (0, Dp.jsx)(AA, {
          badge: EU.badge
        })]
      }) : null
    }

    function qA(UU) {
      let {
        inGame: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)();
      return (0, BH.h)() ? (0, Dp.jsx)(fA, {
        page: bU.t.SEASON_PASS,
        icon: "ticket-perforated",
        name: aU("seasonPass:title"),
        shortName: aU("seasonPass:titleShort"),
        className: Wa()({
          PauseMenuChristmasButton: !pU && (0, wv.d)().theme
        }),
        labelled: !pU
      }) : null
    }

    function lA() {
      const UU = (0, nA.u)().length > 0;
      return (0, Dp.jsx)(HA, {
        canInvite: UU
      })
    }

    function RA(UU) {
      let {
        inGame: pU,
        keyBadge: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), cU = !!(0, HU.h)("canCustomiseChar");
      return pU && !cU ? null : (0, Dp.jsxs)(TA, {
        page: bU.t.CUSTOMISATION,
        icon: "shirt",
        children: [EU("general:customize"), aU && (0, Dp.jsx)(rA, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function FA() {
      const {
        t: UU
      } = (0, hU.J)();
      return (0, MA.b)() ? (0, Dp.jsx)(bA, {
        icon: nA.i.icon,
        name: UU("general:lobby"),
        padKey: `pauseMenu-${bU.t.LOBBY_LEADERBOARD}`,
        onClick: nA.i.open
      }) : null
    }

    function PA() {
      const {
        t: UU
      } = (0, hU.J)(), pU = (0, nA.x)();
      return null === pU ? null : (0, Dp.jsx)(bA, {
        icon: nA.m.icon,
        name: UU("general:tasksAndLeaderboards"),
        shortName: UU("tasks" === pU ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: nA.m.open
      })
    }

    function IA() {
      const {
        t: UU
      } = (0, hU.J)(), pU = (0, nA.q)();
      return pU ? (0, Dp.jsx)(bA, {
        icon: pU.icon,
        name: UU("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: pU.open
      }) : null
    }
    var ZA = aU(5385),
      xA = aU(40418);

    function zA(UU) {
      let {
        show: pU,
        open: aU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)(), {
        gameState: XU
      } = (0, nU.o)(["gameState"]), dU = "inGame" === XU, [HU, DU] = (0, EU.useState)(!1);
      (0, EU.useEffect)((() => {
        pU || DU(!1)
      }), [pU]);
      const vU = pU && !dU && HU,
        AU = pU && !vU,
        KU = Bv && (0, Dp.jsx)(fA, {
          page: bU.H,
          icon: "trophy",
          className: Wa()({
            PauseMenuBadgedButton: !dU
          }),
          labelled: !dU,
          children: (0, Dp.jsx)(Bv.Label, {
            nameClassName: "PauseMenuIconName",
            short: dU
          })
        }),
        VU = aU && KU && Bv && (0, Dp.jsx)(Bv.Shown, {
          children: KU
        }),
        CU = (0, Dp.jsxs)("div", {
          className: Wa()("PauseMenuScroll", {
            PauseMenuHub: !dU
          }),
          style: AU ? void 0 : {
            display: "none"
          },
          children: [!dU && (0, Dp.jsx)(XA, {}), (0, Dp.jsxs)("div", {
            className: "PauseMenu",
            children: [(0, Dp.jsxs)("div", {
              className: "PauseMenuMain",
              children: [(0, Dp.jsxs)("div", {
                className: "PauseMenuHeader",
                children: [(0, Dp.jsxs)("div", {
                  className: "PauseMenuHeaderLogo",
                  children: [(0, Dp.jsx)(dp.c, {
                    showFace: !0,
                    loading: !1
                  }), "bloxd.io"]
                }), dU && aU && (0, Dp.jsx)(lA, {})]
              }), dU && (0, Dp.jsx)(Up.j, {
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  MU.d.close(), (0, Hd.w)(Hd.e), Ec.n.Ov(uv.e)
                },
                children: (0, Dp.jsxs)("span", {
                  className: "PauseMenuButtonLabel",
                  children: [(0, Dp.jsx)(Ep.d, {
                    name: "play"
                  }), cU("general:resume")]
                })
              }), aU && (0, Dp.jsx)(WA, {
                shown: pU
              }), (0, Dp.jsxs)(TA, {
                page: bU.t.SETTINGS,
                icon: "gear",
                className: "PauseMenuSettings",
                padDefaultFocus: !dU,
                children: [cU("general:settings"), aU && (0, Dp.jsx)(rA, {
                  action: "OpenSettingsPage"
                })]
              }), dU && (0, Dp.jsx)(Yv.e, {
                className: "PauseMenuLeave",
                labelClassName: "PauseMenuButtonLabel"
              }), !dU && (0, Dp.jsx)(aA, {
                shown: pU
              }), !dU && (0, Dp.jsx)(UA, {}), (0, Dp.jsxs)(CA, {
                labelled: !dU,
                open: aU,
                children: [!dU && VU, dU && sU.featureFlags.useSocialFeatures && (0, Dp.jsx)(fA, {
                  page: bU.t.SOCIAL,
                  icon: "user-group",
                  name: cU("socialBar:social"),
                  analyticsClick: {
                    id: "social.open_menu",
                    value: "menu_tab"
                  },
                  badges: aU && (0, Dp.jsx)(ZA.c, {})
                }), aU && (0, Dp.jsx)(qA, {
                  inGame: dU
                }), dU && VU, !dU && (0, Dp.jsx)(EA, {
                  onPressEarly: () => {
                    DU(!0)
                  }
                }), (0, Dp.jsx)(FA, {}), dU && (0, Dp.jsx)(PA, {}), dU && (0, Dp.jsx)(IA, {})]
              })]
            }), (0, Dp.jsxs)("div", {
              className: "PauseMenuPlayer",
              children: [AU && (0, Dp.jsx)(ov, {}), (0, Dp.jsx)(RA, {
                inGame: dU,
                keyBadge: aU
              })]
            })]
          })]
        });
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [CU, vU && (0, Dp.jsx)(cA, {
          onBack: () => {
            DU(!1)
          }
        })]
      })
    }
    const BA = (0, EU.memo)((function(UU) {
      let {
        open: pU,
        show: aU
      } = UU;
      return (0, xA.e)(pU, {
        idleOnly: !0
      }) ? (0, Dp.jsx)(zA, {
        show: aU,
        open: pU
      }) : null
    }));
    aU(5593);
    var uA = aU(5932),
      YA = aU(2116),
      NA = aU(4990),
      LA = aU(5641),
      GA = aU(5612),
      SA = aU(5618),
      iA = aU(2020),
      jA = aU(5847),
      eA = aU(5647),
      QA = aU(5986),
      tA = aU(4201),
      JA = aU(6200),
      yA = aU(4193),
      kA = aU(3344),
      oA = aU(8041),
      gA = aU(5676);
    const mA = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function wA(UU) {
      const pU = (0, qU.z)(),
        cU = UU && !pU;
      (0, EU.useEffect)((() => {
        if (!cU) return;
        let UU = null,
          pU = null,
          EU = null;
        const XU = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, gA.getBillingClient)().purchaseUnderWay,
          dU = () => {
            var aU;
            null === (aU = EU) || void 0 === aU || aU(), EU = null, null !== UU && (clearTimeout(UU), UU = null), null !== pU && (clearTimeout(pU), pU = null)
          },
          HU = () => {
            (0, oA.r)(!1), (0, oA.n)(!1), dU(), UU = setTimeout((() => {
              UU = null, EU = (0, Vv.i)((() => {
                EU = null, XU() ? HU() : ((0, oA.r)(!0), pU = setTimeout((() => {
                  pU = null, EU = (0, Vv.i)((() => {
                    EU = null, XU() ? HU() : (0, oA.n)(!0)
                  }))
                }), 3e3), Promise.resolve().then((() => aU(8030))).then((UU => {
                  UU.startBackgroundGameSetup()
                }), (UU => {
                  console.warn("Background game setup: its chunk failed to load", UU)
                })))
              }))
            }), 2e3)
          };
        for (const aU of mA) window.addEventListener(aU, HU, {
          capture: !0,
          passive: !0
        });
        return HU(), () => {
          for (const UU of mA) window.removeEventListener(UU, HU, {
            capture: !0
          });
          dU(), (0, oA.r)(!1), (0, oA.n)(!1)
        }
      }), [cU])
    }

    function OA(UU, pU) {
      const [aU] = (0, EU.useState)(kA.l), [cU, XU] = (0, EU.useState)(!1);
      aU && pU && !cU && XU(!0), wA(aU && cU && UU)
    }
    var Un = aU(4129),
      pn = aU(6140),
      an = aU(6163),
      En = aU(6188),
      cn = aU(6191);

    function Xn(UU) {
      let {
        giftRecipient: pU,
        selfName: aU,
        inputRef: EU,
        pickerRef: cU
      } = UU;
      const {
        t: XU
      } = (0, hU.J)(), dU = (0, cn.j)(), {
        suggestions: HU,
        loaded: sU
      } = (0, cn.m)({
        selfName: aU,
        max: dU ? void 0 : 0
      }), {
        query: DU,
        via: vU,
        recipient: AU,
        recipientCosmetics: nU
      } = pU, MU = DU.trim().toLowerCase(), KU = "search" !== vU && MU ? HU.find((UU => UU.name.toLowerCase() === MU)) : void 0, VU = "" !== MU && !KU, {
        showPicker: bU,
        showChooseFriendLink: CU,
        typeNameInstead: rU,
        chooseFriendInstead: TU
      } = (0, cn.h)({
        pickerOn: dU,
        suggestions: HU,
        loaded: sU,
        typedName: VU,
        friendChosen: void 0 !== KU,
        inputRef: EU
      }), fU = (0, Dp.jsx)(an.d, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: XU("socialBar:enterPlayerName"),
        giftRecipient: pU,
        inputRef: EU,
        text: DU
      });
      return dU ? bU ? (0, Dp.jsx)(En.c, {
        className: "CosmeticShopGiftPicker",
        handleRef: cU,
        suggestions: HU,
        loaded: sU,
        chosenName: null !== (WU = null === KU || void 0 === KU ? void 0 : KU.name) && void 0 !== WU ? WU : null,
        chosenCosmetics: KU ? nU : null,
        pending: void 0 !== KU && "pending" === AU.status,
        onChoose: UU => {
          "gift" !== (0, tA.u)(DU) && (0, LU.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), pU.choose(UU.name, UU.kind)
        },
        onTypeNameInstead: rU
      }) : (0, Dp.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [fU, CU && (0, Dp.jsx)(En.b, {
          onClick: () => {
            TU(), VU && pU.clear()
          }
        })]
      }) : fU;
      var WU
    }
    var dn = aU(6120),
      Hn = aU(5941),
      sn = aU(2132),
      hn = aU(5625),
      Dn = aU(1618),
      vn = aU(7361),
      An = aU(6869),
      nn = aU(6443);

    function Mn(UU) {
      let {
        wearer: pU
      } = UU;
      return (0, Dp.jsx)(nn.d, {
        className: "HyperRankShowcase",
        wearer: pU,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Kn = aU(6092),
      Vn = aU(3756);
    const bn = aU.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Cn() {
      (0, Vn.k)(bn, {
        lowPriority: !1
      })
    }

    function rn() {
      const {
        t: UU
      } = (0, hU.J)(), [pU, aU] = (0, EU.useState)("starting"), cU = (0, EU.useRef)(null), XU = (0, UE.b)(), dU = (0, EU.useRef)(null), HU = (0, EU.useCallback)((() => {
        const UU = cU.current;
        null !== UU.error && UU.load();
        const pU = UU.play();
        dU.current = pU, pU.catch((UU => {
          (0, vn.c)("Failed to play Super Rank video", UU), XU.current && dU.current === pU && aU("failed")
        }))
      }), [XU]);
      return (0, EU.useEffect)((() => {
        const UU = cU.current;
        let pU;

        function aU() {
          clearTimeout(pU), pU = setTimeout(HU, 3e3)
        }
        return HU(), UU.addEventListener("ended", aU), () => {
          clearTimeout(pU), UU.removeEventListener("ended", aU)
        }
      }), [HU]), (0, Dp.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Dp.jsx)("video", {
          ref: cU,
          src: (0, Dn.i)(`${wa.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`),
          poster: bn,
          muted: !0,
          playsInline: !0,
          controls: "playing" === pU,
          onPlaying: () => {
            aU("playing")
          },
          onError: () => {
            aU("failed")
          }
        }), ("failed" === pU || "loading" === pU) && (0, Dp.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Dp.jsx)(Up.c, {
            ariaLabel: UU("general:play"),
            loading: "loading" === pU,
            onClick: () => {
              aU("loading"), HU()
            },
            touchPressOn: "pointerup",
            children: (0, Dp.jsx)(Ep.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function Tn(UU) {
      let {
        tierId: pU,
        wearer: aU,
        onBack: EU,
        cta: cU,
        recipient: XU,
        afterCta: dU
      } = UU;
      const {
        t: HU
      } = (0, hU.J)(), sU = "hyper" === (0, Bp.k)(pU).look;
      return (0, Dp.jsxs)("div", {
        className: Wa()("StoreSuperRankDetail", {
          StoreHyperRankDetail: sU
        }),
        children: [(0, Dp.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Dp.jsx)(Up.b, {
            className: "StoreDetailBackButton",
            onClick: EU,
            padBack: !0,
            showPress: !0,
            children: HU("general:back")
          }), (0, Dp.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Dp.jsx)(Bp.g, {
              tierId: pU
            })
          }), XU]
        }), (0, Dp.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [sU && (0, Dp.jsx)(Mn, {
            wearer: aU
          }), !sU && (0, Dp.jsx)(rn, {}), (0, Dp.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [sU && (0, Dp.jsx)(Kn.d, {}), !sU && (0, Dp.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Dp.jsx)(An.b, {
                tierId: pU
              })
            }), (0, Dp.jsxs)("div", {
              className: "StoreTileActions",
              children: [cU, dU]
            })]
          })]
        })]
      })
    }
    var fn = aU(6252),
      Wn = aU(6260),
      qn = aU(5951);

    function Rn() {
      const {
        t: UU
      } = (0, hU.J)();
      return (0, Dp.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Dp.jsxs)("li", {
          children: [(0, Dp.jsx)(Ep.d, {
            name: "check"
          }), (0, Dp.jsx)(dn.c, {
            text: UU("store:colourfulNames")
          })]
        }), (0, Dp.jsxs)("li", {
          children: [(0, Dp.jsx)(Ep.d, {
            name: "check"
          }), UU("store:perkCapes")]
        }), (0, Dp.jsxs)("li", {
          children: [(0, Dp.jsx)(Ep.d, {
            name: "check"
          }), UU((0, jp.d)().key)]
        }), (0, Dp.jsxs)("li", {
          children: [(0, Dp.jsx)(Ep.d, {
            name: "check"
          }), UU("store:perkFriends", {
            count: (0, Lp.c)(["super"])
          })]
        })]
      })
    }

    function Fn(UU, pU) {
      return 1 === pU ? UU("store:oneDayLeft") : UU("store:daysLeft", {
        days: pU
      })
    }

    function Pn(UU) {
      let {
        daysLeft: pU,
        totalDays: aU,
        urgent: EU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)(), XU = aU > 0 ? Math.min(1, Math.max(.03, pU / aU)) : 1;
      return (0, Dp.jsxs)("div", {
        className: Wa()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: EU
        }),
        children: [(0, Dp.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Fn(cU, pU)
        }), (0, Dp.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Dp.jsx)("i", {
            style: {
              width: 100 * XU + "%"
            }
          })
        })]
      })
    }

    function In(UU) {
      var pU;
      let {
        state: aU,
        urgent: cU,
        daysLeft: XU,
        totalDays: dU,
        recipientHasSuperRank: HU,
        busy: sU,
        highlight: DU,
        onOpen: vU,
        onAct: AU,
        onNeedRecipient: nU,
        wearer: MU,
        live: KU,
        portrait: VU,
        half: bU = !1
      } = UU;
      const {
        t: CU
      } = (0, hU.J)(), rU = Date.now(), TU = (0, Bp.q)(rU), fU = "hyper" === TU.look, WU = (0, BH.d)(), qU = fU ? void 0 : Cn, lU = (0, dn.n)(aU), RU = (0, Bp.u)(rU), {
        days: FU
      } = RU.product, PU = CU("store:recipientHasSuperRank", {
        giftDays: FU
      }), IU = null === (pU = Ca("subscribed" === aU)) || void 0 === pU ? void 0 : pU.text, ZU = fU && !lU && "subscribed" !== aU && "pending" !== aU && (0, va.subscriptionsSold)(), [xU, zU] = (0, EU.useState)(!0), [BU, uU] = (0, EU.useState)(!1), YU = null !== (0, hn.d)(SA.f), NU = (0, EU.useContext)(Wn.b), LU = (0, EU.useRef)(null);
      return (0, qn.c)(LU), (0, Dp.jsx)(la.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: Wa()("StoreTile StoreSuperRankTile", {
          StoreTileGift: lU,
          BoxLiftByOffset: lU,
          StoreSuperRankTileUrgent: cU,
          StoreSuperRankTileWithChip: HU,
          StoreSuperRankTileGiftReady: "gift" === aU,
          StoreHyperRankTile: fU,
          StoreHyperRankTileHalf: bU,
          StoreHyperRankTileButtonsAside: bU || null === WU,
          StoreHyperRankTileInGameAds: bU && (0, jp.g)(),
          StoreHyperRankTileWeekly: ZU && BU,
          StoreHyperRankTileStopped: fU && YU
        }),
        ...(0, dn.k)(CU(TU.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: qU,
        onFocus: qU,
        onClick: vU,
        children: (0, Dp.jsxs)("div", {
          className: "StoreTileClip",
          children: [fU && (0, Dp.jsx)(nn.d, {
            className: "StoreHyperRankTileStage",
            wearer: MU,
            active: KU && !NU,
            turnable: !0
          }), !fU && (0, Dp.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${TU.artUrl})`
            }
          }), lU && (0, Dp.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, Dp.jsxs)("div", {
            className: "StoreTileContent",
            children: [HU && (0, Dp.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: PU,
              children: PU
            }), (0, Dp.jsx)("div", {
              ref: LU,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, Dp.jsx)(Bp.g, {
                tierId: (0, Yp.f)(rU).id
              })
            }), lU && (0, Dp.jsx)("div", {
              className: "StoreTilePitch",
              children: CU("store:giftPitch", {
                days: FU
              })
            }), "recharge" === aU && (0, Dp.jsx)(Pn, {
              daysLeft: XU,
              totalDays: dU,
              urgent: cU
            }), IU && (0, Dp.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, Dp.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: IU
              })
            }), fU && (0, Dp.jsx)(Kn.h, {
              portrait: VU,
              summary: bU
            }), !fU && (0, Dp.jsx)(Rn, {}), (0, Dp.jsxs)("div", {
              className: "StoreTileActions",
              children: [ZU && (0, Dp.jsx)(Ta.e, {
                onOfferedChange: zU,
                onWeeklyShownChange: uU,
                advertisesPass: !0
              }), (0, sn.i)(RU.product.tierId, rU) && (0, Dp.jsx)(dn.g, {
                state: aU,
                item: "superRank",
                price: RU.price,
                busy: sU,
                highlight: DU,
                quiet: ZU && xU,
                onAct: AU,
                onNeedRecipient: nU
              }), (0, Dp.jsx)(fn.e, {
                button: "superGems"
              }), "needsRecipient" === aU && (0, Dp.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: CU("store:pickRecipientFirst")
              }), cU && (0, Dp.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === XU ? CU((0, jp.d)().endsInOneDayKey) : CU((0, jp.d)().endsInDaysKey, {
                  days: XU
                })
              })]
            })]
          })]
        })
      })
    }
    var Zn = aU(2108),
      xn = aU(1432),
      zn = aU(6076),
      Bn = aU(2032),
      un = aU(2125),
      Yn = aU(40427);

    function Nn(UU) {
      let {
        character: pU,
        drawn: aU,
        onDrawn: cU
      } = UU;
      const XU = (0, EU.useRef)(null);
      if ((0, EU.useContext)(Wn.b)) return null;
      const dU = (0, Yn.d)(pU);
      return (0, Dp.jsx)("div", {
        className: Wa()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: aU
        }),
        children: (0, Dp.jsx)(Lv.c, {
          ref: XU,
          framing: "store",
          turntableFromYaw: aU ? dU.yaw : null,
          loadingCover: aU,
          onReady: () => {
            var UU, aU;
            null === (UU = XU.current) || void 0 === UU || UU.setOrbit(dU), null === (aU = XU.current) || void 0 === aU || aU.setAllCosmetics(un.c[pU].cosmetics)
          },
          onDrawn: cU
        })
      })
    }
    var Ln = aU(5902),
      Gn = aU(5908);
    const Sn = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      jn = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function en(UU) {
      var pU;
      let {
        tile: aU,
        seasonPass: cU,
        canGoLive: XU,
        live: dU,
        busy: HU,
        highlight: sU,
        onLiveStart: DU,
        onLiveEnd: vU,
        onOpen: AU,
        onAct: nU,
        onNeedRecipient: MU
      } = UU;
      const {
        t: KU
      } = (0, hU.J)(), {
        pack: VU,
        state: bU
      } = aU, CU = YA.b[VU], rU = (0, YA.e)(VU), TU = (0, Un.k)(VU), fU = jA.j[TU], WU = jn.has(TU), {
        tier: qU
      } = CU, lU = (0, Gn.i)(VU), RU = "legendary" === qU || "mythic" === qU || "ultra" === qU, FU = (0, EU.useRef)(null);
      (0, Bn.c)(FU, "epic" === qU || RU || WU);
      const [PU, IU] = (0, EU.useState)(!1);
      return !dU && PU && IU(!1), (0, Dp.jsx)(la.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: FU,
        className: Wa()("StoreCharacterCard", Sn[qU], {
          StoreCharacterCardOwned: "owned" === bU || "recipientOwns" === bU,
          StoreCharacterCardGift: (0, dn.n)(bU),
          BoxLiftByOffset: (0, dn.n)(bU),
          StoreCharacterCardItem: void 0 === rU
        }),
        onPointerMove: UU => {
          "mouse" !== UU.pointerType || 0 === UU.movementX && 0 === UU.movementY || !XU || dU || void 0 === rU || DU()
        },
        onPointerLeave: vU,
        children: (0, Dp.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, Dp.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: fU && (0, Dp.jsx)(fU, {
              simple: !0
            })
          }), RU && (0, Dp.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, Dp.jsxs)(Tp.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, Zn.i)({
              kind: "pack",
              pack: VU
            }, Date.now()),
            "data-store-item": VU,
            onClick: UU => {
              (0, xn.c)(UU) && (UU.preventDefault(), AU())
            },
            children: [(0, Dp.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, Dp.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, Dp.jsx)("div", {
                className: Wa()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: PU
                }),
                style: {
                  backgroundImage: `url(${(0,Un.w)(VU)})`
                }
              }), dU && void 0 !== rU && (0, Dp.jsx)(Nn, {
                character: rU,
                drawn: PU,
                onDrawn: () => {
                  IU(!0)
                }
              })]
            }), (0, Dp.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (pU = CU.displayName) && void 0 !== pU ? pU : VU
            }), (0, Dp.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, Dp.jsx)(Ln.c, {
                tier: qU
              }), lU.length > 0 && (0, Dp.jsx)("span", {
                className: Wa()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: lU.length > 1
                }),
                children: lU.map((UU => {
                  let {
                    icon: pU,
                    label: aU
                  } = UU;
                  return (0, Dp.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, Dp.jsx)(Ep.d, {
                      name: pU,
                      className: "StoreCharacterAnimatedIcon"
                    }), aU]
                  }, pU)
                }))
              }), null !== cU && (0, zn.K)(cU, VU) && (0, Dp.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: KU("store:inBlockPass", {
                  emoji: cU.emoji
                })
              })]
            })]
          }), (0, Dp.jsx)("div", {
            className: "StoreCharacterScrim"
          }), WU && (0, Dp.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, Dp.jsx)(DA, {})
          }), (0, Dp.jsx)(Gn.e, {
            labels: lU,
            iconOnly: !0,
            className: Wa()({
              PackAnimationBadgesBelowOwned: "owned" === bU
            })
          }), "owned" === bU && (0, Dp.jsx)("span", {
            className: "StoreCharacterOwned",
            title: KU("general:owned"),
            "aria-label": KU("general:owned"),
            children: (0, Dp.jsx)(Ep.d, {
              name: "check"
            })
          }), (0, Dp.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, Dp.jsx)(dn.g, {
              state: bU,
              item: VU,
              price: (0, NA.c)(VU),
              busy: HU,
              highlight: sU,
              onAct: nU,
              onNeedRecipient: MU
            })
          })]
        })
      })
    }

    function Qn(UU) {
      let {
        tiles: pU,
        busy: aU,
        highlightItem: cU,
        onOpen: XU,
        onAct: dU,
        onNeedRecipient: HU,
        livePack: sU,
        setLivePack: hU
      } = UU;
      const [DU] = (0, EU.useState)(kA.l), vU = (0, BH.d)();
      return (0, Dp.jsx)("div", {
        className: "StoreCharacterGrid",
        children: pU.map((UU => (0, Dp.jsx)(en, {
          tile: UU,
          seasonPass: vU,
          canGoLive: !DU,
          live: sU === UU.pack,
          busy: aU,
          highlight: cU === UU.pack,
          onLiveStart: () => {
            hU(UU.pack)
          },
          onLiveEnd: () => {
            hU((pU => pU === UU.pack ? null : pU))
          },
          onOpen: () => {
            XU(UU.pack)
          },
          onAct: () => {
            dU(UU.pack)
          },
          onNeedRecipient: HU
        }, UU.pack)))
      })
    }
    const tn = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      Jn = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();

    function yn(UU, pU) {
      const aU = new Map(UU.map((UU => [UU.pack, UU]))),
        EU = UU => UU.flatMap((UU => {
          const pU = aU.get(UU);
          return pU ? [pU] : []
        })),
        cU = EU(tn),
        XU = pU ? cU.slice(0, cU.length - cU.length % 2) : cU,
        dU = new Set([...tn, ...Jn]),
        HU = UU.filter((UU => !dU.has(UU.pack)));
      return {
        featured: XU,
        rest: [...cU.slice(XU.length), ...EU(Jn), ...HU]
      }
    }
    var kn = aU(851);
    const gn = new URLSearchParams(window.location.search).has("storeFeatured"),
      mn = gn || "featured" === kn.b.store_featured_v1;
    var wn = aU(40443),
      On = aU(10940),
      UM = aU(10945),
      pM = aU(10931),
      aM = aU(5047);
    const EM = [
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

    function cM(UU) {
      let {
        count: pU,
        lit: aU = pU
      } = UU;
      const EU = EM[Math.min(pU, 10) - 1];
      let cU = 0;
      return (0, Dp.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": EU.length,
          "--clusterWidest": Math.max(...EU)
        },
        "aria-hidden": !0,
        children: EU.map(((UU, pU) => (0, Dp.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: UU
          }, (() => {
            const UU = cU++;
            return (0, Dp.jsx)("img", {
              className: Wa()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: UU >= aU
              }),
              style: {
                "--coreIndex": UU
              },
              src: aM.e,
              alt: "",
              draggable: !1
            }, UU)
          }))
        }, pU)))
      })
    }

    function XM() {
      return (0, Dp.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((UU, pU) => (0, Dp.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * pU + 22.5 + "deg"
          }
        }, pU)))
      })
    }
    var dM = aU(10902);

    function HM(UU) {
      let {
        cluster: pU,
        burstFrom: aU = null,
        children: EU
      } = UU;
      return (0, Dp.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, Dp.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, Dp.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== aU && performance.now() - aU < 1200 && (0, Dp.jsx)(XM, {}, aU), (0, Dp.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((UU, pU) => (0, Dp.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, pU)))
          }), pU]
        }), (0, Dp.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: EU
        })]
      })
    }

    function sM(UU) {
      const [pU, aU] = (0, EU.useState)(null), cU = (0, EU.useRef)(null);
      return (0, EU.useEffect)((() => {
        null === UU ? aU(null) : null !== cU.current && UU > cU.current && aU(performance.now()), cU.current = UU
      }), [UU]), pU
    }

    function hM(UU, pU) {
      return aU => {
        let {
          game: EU,
          fewestCores: cU
        } = aU;
        return cU <= UU && !pU.some((UU => {
          let {
            schematicId: pU
          } = UU;
          return pU === EU.schematicId
        }))
      }
    }

    function DM(UU) {
      let {
        games: pU,
        joinable: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return 0 === pU.length ? null : (0, Dp.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, Dp.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: EU("memberCores:storeGames")
        }), (0, Dp.jsx)(dM.b, {
          games: pU,
          layout: "card",
          joinable: aU,
          analyticsValue: "game",
          onClick: MU.c
        })]
      })
    }

    function vM(UU) {
      var pU, aU;
      let {
        offer: {
          games: cU,
          levels: XU
        },
        active: dU,
        waiting: HU,
        onSubscribed: sU,
        onNoneSold: DU
      } = UU;
      const {
        t: vU
      } = (0, hU.J)(), {
        plans: AU,
        loadFailed: nU,
        retry: MU,
        purchaseUnderWay: KU,
        subscribeHeld: VU,
        notice: bU,
        subscribePlan: CU
      } = (0, ua.b)(bp.c), [rU, TU] = (0, EU.useState)(null), fU = 0 === (null === AU || void 0 === AU ? void 0 : AU.length) && null === bU;
      (0, EU.useEffect)((() => {
        fU && DU()
      }), [fU, DU]);
      const WU = null !== (pU = null === (aU = (0, On.i)(AU, rU)) || void 0 === aU ? void 0 : aU.cores) && void 0 !== pU ? pU : XU[0];
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [(0, Dp.jsx)(HM, {
          cluster: (0, Dp.jsx)(cM, {
            count: WU
          }, WU),
          children: (0, Ea.O)(WU)
        }), (0, Dp.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [nU && (0, Dp.jsx)(On.e, {
            retry: MU
          }), !nU && (0, Dp.jsx)(On.d, {
            plans: HU ? null : AU,
            loadingLevels: XU,
            mM: {
              cores: rU,
              set: TU
            },
            actionLabel: UU => vU("payments:subscribe", {
              price: UU
            }),
            busy: KU,
            paymentPending: VU,
            notice: bU,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: UU => {
              CU(UU, "memberCores").then((UU => {
                "completed" === (null === UU || void 0 === UU ? void 0 : UU.kind) && sU()
              }))
            }
          })]
        }), (0, Dp.jsx)(DM, {
          games: cU,
          joinable: hM(WU, dU)
        })]
      })
    }

    function AM(UU) {
      var pU, aU, cU;
      let {
        games: XU,
        mine: dU,
        subscription: HU,
        awaitingCores: sU,
        arrivedAt: DU,
        canJoin: vU
      } = UU;
      const {
        t: AU
      } = (0, hU.J)(), nU = (0, ua.i)(HU), [KU, VU] = (0, EU.useState)(null), bU = null !== (pU = null === dU || void 0 === dU ? void 0 : dU.ownedCores) && void 0 !== pU ? pU : 0, CU = null !== (aU = null === dU || void 0 === dU ? void 0 : dU.freeCores) && void 0 !== aU ? aU : 0, rU = bU > 0 && null !== KU && KU > bU && null !== nU && void 0 !== nU && nU.levels.includes(KU) ? KU : null, TU = null === rU ? 0 : rU - bU, fU = null !== (cU = null === dU || void 0 === dU ? void 0 : dU.active) && void 0 !== cU ? cU : [], WU = (0, Dp.jsx)(DM, {
        games: XU,
        joinable: hM(CU + TU, fU)
      }, "games");
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [(0, Dp.jsxs)(HM, {
          burstFrom: DU,
          cluster: (0, Dp.jsx)(cM, {
            count: null !== rU && void 0 !== rU ? rU : Math.max(bU, 1),
            lit: CU + TU
          }, `${bU}/${CU}/${rU}`),
          children: [null !== rU && (0, Ea.O)(rU), null === rU && null !== dU && bU > 0 && (0, Dp.jsx)(pM.b, {
            mine: dU,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === bU && sU && AU("creatorPurchase:awaitingCores")]
        }), vU && WU, (0, Dp.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== nU && (0, Dp.jsx)(UM.d, {
            upgrading: nU,
            quiet: vU,
            mM: {
              cores: KU,
              set: VU
            }
          }), (0, Dp.jsx)(Up.e, {
            className: "StoreMemberCoresMine",
            to: Na.g,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: MU.c,
            children: AU("memberCores:title")
          })]
        }), !vU && WU]
      })
    }
    const nM = (0, EU.memo)((function(UU) {
      var pU, aU, cU, dU;
      let {
        offer: HU,
        onNoneSold: sU
      } = UU;
      const {
        t: DU
      } = (0, hU.J)(), vU = (0, EU.useRef)(null);
      (0, Bn.c)(vU);
      const {
        data: AU,
        failed: nU
      } = (0, za.k)(), MU = sM(null === AU ? null : AU.ownedCores), KU = (0, ca.f)(Ba.s, !0), {
        userContext: VU
      } = (0, XU.d)(), bU = (0, EU.useRef)(VU.whamm);
      bU.current = VU.whamm;
      const [CU, rU] = (0, EU.useState)(void 0), TU = CU === VU.whamm;
      (0, wn.c)({
        waiting: TU,
        store: za.e,
        data: AU,
        arrived: UU => {
          var pU;
          return (null !== (pU = null === UU || void 0 === UU ? void 0 : UU.ownedCores) && void 0 !== pU ? pU : 0) > 0
        },
        onArrived: () => {
          rU(void 0)
        },
        onGaveUp: () => {
          rU(void 0)
        }
      });
      const fU = (null !== (pU = null === AU || void 0 === AU ? void 0 : AU.ownedCores) && void 0 !== pU ? pU : 0) > 0 || null !== KU.subscription || TU,
        WU = HU.games.some(hM(null !== (aU = null === AU || void 0 === AU ? void 0 : AU.freeCores) && void 0 !== aU ? aU : 0, null !== (cU = null === AU || void 0 === AU ? void 0 : AU.active) && void 0 !== cU ? cU : []));
      return (0, Dp.jsxs)(la.e, {
        ref: vU,
        level: 3,
        size: "medium",
        surface: "content",
        className: Wa()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: WU
        }),
        "data-store-item": "memberCores",
        children: [(0, Dp.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, Dp.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, Dp.jsx)(Ep.d, {
              name: "gamepad"
            }), DU("memberCores:stepJoin")]
          }), (0, Dp.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, Dp.jsx)(Ep.d, {
              name: "star"
            }), DU("memberCores:stepPerks")]
          })]
        }), !fU && (0, Dp.jsx)(vM, {
          offer: HU,
          active: null !== (dU = null === AU || void 0 === AU ? void 0 : AU.active) && void 0 !== dU ? dU : [],
          waiting: !KU.loaded && !KU.loadFailed || null === AU && !nU,
          onSubscribed: () => {
            rU(bU.current), KU.reload()
          },
          onNoneSold: sU
        }), fU && (0, Dp.jsx)(AM, {
          games: HU.games,
          mine: AU,
          subscription: KU,
          awaitingCores: TU,
          arrivedAt: MU,
          canJoin: WU
        })]
      })
    }));
    var MM = aU(40449),
      KM = aU(5026),
      VM = aU(40451),
      bM = aU(4999),
      CM = aU(5014);

    function rM() {
      (0, CM.g)(), Ja()
    }

    function TM() {
      const {
        t: UU
      } = (0, hU.J)();
      return (0, Dp.jsxs)(la.e, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, Dp.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, Dp.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: VM.g,
            alt: "",
            draggable: !1
          }), (0, Dp.jsx)(Ep.d, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, Dp.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: UU("giftCard:subline")
        }), (0, Dp.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, Dp.jsxs)(Up.j, {
            className: "GiftCardStoreTileBuy",
            onClick: bM.e,
            ariaLabel: UU("giftCard:storeTileBuyLabel"),
            children: [UU("general:buy"), " ", (0, Dp.jsx)(Ep.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, Dp.jsx)(Up.V, {
            className: "GiftCardStoreTileRedeem",
            onClick: rM,
            children: UU("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var fM = aU(4136);

    function WM() {
      const {
        t: UU
      } = (0, hU.J)(), pU = (0, Sa.g)(), [aU, cU] = (0, EU.useState)(!1), XU = (0, EU.useCallback)((() => {
        cU(!0)
      }), []);
      return null === pU || aU ? null : (0, Dp.jsxs)(Dp.Fragment, {
        children: [(0, Dp.jsx)(MM.c, {
          title: UU("memberCores:planName")
        }), (0, Dp.jsx)(nM, {
          offer: pU,
          onNoneSold: XU
        })]
      })
    }

    function qM(UU) {
      let {
        mountAtOnce: pU,
        children: aU
      } = UU;
      const cU = (0, EU.useRef)(null),
        [XU, dU] = (0, EU.useState)(pU),
        HU = (0, zH.e)();
      return (0, EU.useLayoutEffect)((() => {
        const UU = cU.current;
        UU && UU.getBoundingClientRect().top < UU.parentElement.getBoundingClientRect().bottom && dU(!0)
      }), []), XU || HU ? (0, Dp.jsx)(Dp.Fragment, {
        children: aU
      }) : (0, Dp.jsx)("div", {
        ref: cU
      })
    }

    function lM(UU) {
      const [pU, aU] = (0, EU.useState)(null), [cU, XU] = (0, EU.useState)(UU.hidden);
      cU !== UU.hidden && (XU(UU.hidden), UU.hidden || aU(null));
      const dU = (0, zH.e)(),
        HU = (0, EU.useRef)(!1);
      return (dU || UU.mountAtOnce || UU.hidden) && (HU.current = !0), HU.current ? (0, Dp.jsx)(Wn.b.Provider, {
        value: UU.hidden,
        children: (0, Dp.jsx)(IM, {
          ...UU,
          livePack: pU,
          setLivePack: aU
        })
      }) : (0, Dp.jsx)(FM, {
        layout: UU.layout,
        portrait: UU.portrait,
        bundlesShown: null === UU.bundleGift || !(0, sU.isMobileApp)(),
        dailyDrop: !!UU.dailyDropTile,
        dealBanner: UU.dealBanner ? UU.dealPackCount : 0
      })
    }

    function RM(UU) {
      let {
        count: pU,
        className: aU
      } = UU;
      return (0, Dp.jsx)(Dp.Fragment, {
        children: Array.from({
          length: pU
        }, ((UU, pU) => (0, Dp.jsx)("div", {
          className: Wa()("StoreSkeletonBlock", aU)
        }, pU)))
      })
    }

    function FM(UU) {
      let {
        layout: pU,
        portrait: aU,
        bundlesShown: EU,
        dailyDrop: cU,
        dealBanner: XU
      } = UU;
      const {
        t: dU
      } = (0, hU.J)(), {
        packTiles: HU,
        featuredTiles: sU,
        otherCharacterTiles: DU,
        featuredBand: vU,
        rankHalf: AU
      } = PM(pU, aU), nU = EU ? (0, fM.d)().length : 0, MU = null !== pU.superRank && (0, Dp.jsx)("div", {
        className: Wa()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, Bp.q)(Date.now()).look,
          StoreSkeletonRankHalf: AU,
          StoreSkeletonRankEnding: !AU && pU.superRank.urgent && (0, va.subscriptionsSold)()
        })
      }), KU = (0, Dp.jsx)(RM, {
        count: XU > 0 ? 1 : 0,
        className: Wa()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: XU > 1
        })
      }), VU = (0, Dp.jsx)(RM, {
        count: nU,
        className: "StoreSkeletonBundle"
      });
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [(nU > 0 || cU || XU > 0) && (0, Dp.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!cU && KU, (nU > 0 || cU) && (0, Dp.jsxs)("div", {
            className: Wa()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === nU
            }),
            children: [cU && (0, Dp.jsx)(RM, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), cU && XU > 0 && (0, Dp.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: KU
            }), nU > 0 && (0, Dp.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: VU
            })]
          })]
        }), MU && !AU && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)(MM.c, {
            title: dU("store:rank")
          }), MU]
        }), vU && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)(MM.c, {
            title: dU("store:featured")
          }), (0, Dp.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, Dp.jsxs)("div", {
              className: Wa()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: AU
              }),
              style: {
                "--featuredCount": sU.length
              },
              children: [AU && MU, (0, Dp.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, Dp.jsx)(RM, {
                  count: sU.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), HU.length > 0 && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)(MM.c, {
            title: dU("store:bundles")
          }), (0, Dp.jsx)("div", {
            className: "StorePackGrid",
            children: (0, Dp.jsx)(RM, {
              count: HU.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, Dp.jsx)(MM.c, {
          title: dU("store:characters")
        }), (0, Dp.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, Dp.jsx)(RM, {
            count: DU.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function PM(UU, pU) {
      const aU = UU.packs.filter((UU => void 0 === (0, YA.e)(UU.pack) && !(0, YA.i)(UU.pack))),
        EU = UU.packs.filter((UU => void 0 !== (0, YA.e)(UU.pack))),
        cU = UU.packs.filter((UU => (0, YA.i)(UU.pack))),
        {
          featured: XU,
          rest: dU
        } = mn ? yn(EU, pU) : {
          featured: [],
          rest: EU
        },
        HU = XU.length > 0;
      return {
        packTiles: aU,
        itemTiles: cU,
        featuredTiles: XU,
        otherCharacterTiles: dU,
        featuredBand: HU,
        rankHalf: HU && null !== UU.superRank && "hyper" === (0, Bp.q)(Date.now()).look
      }
    }
    const IM = (0, EU.memo)(ZM, ((UU, pU) => pU.hidden));

    function ZM(UU) {
      let {
        layout: pU,
        livePack: aU,
        setLivePack: cU,
        mountAtOnce: XU,
        bundleGift: dU,
        superRankTotalDays: HU,
        busy: sU,
        highlightItem: DU,
        onOpen: vU,
        onAct: AU,
        onNeedRecipient: nU,
        dailyDropTile: MU,
        dealBanner: KU,
        rankWearer: VU,
        portrait: bU,
        memberCoresShown: CU
      } = UU;
      const {
        t: rU
      } = (0, hU.J)(), TU = (0, KM.n)(), {
        packTiles: fU,
        itemTiles: WU,
        featuredTiles: qU,
        otherCharacterTiles: lU,
        featuredBand: RU,
        rankHalf: FU
      } = PM(pU, bU);
      (0, EU.useEffect)((() => {
        !gn && (0, kn.g)("store_featured_v1") && (0, kn.k)("store_featured_v1")
      }), []);
      const PU = null === aU,
        IU = null !== pU.superRank && (0, Dp.jsx)(In, {
          state: pU.superRank.state,
          urgent: pU.superRank.urgent,
          daysLeft: pU.superRankDaysLeft,
          totalDays: HU,
          recipientHasSuperRank: pU.recipientHasSuperRank,
          wearer: VU,
          live: PU,
          portrait: bU,
          half: FU,
          busy: sU,
          highlight: "superRank" === DU,
          onOpen: () => {
            vU("superRank")
          },
          onAct: () => {
            AU("superRank")
          },
          onNeedRecipient: nU
        });
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [(0, Dp.jsx)(Hn.d, {
          className: "StoreSuperGems",
          gift: dU,
          highlightSku: DU,
          leadingTile: MU,
          afterLeadingTile: KU
        }), IU && !FU && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)(MM.c, {
            title: rU("store:rank")
          }), IU]
        }), RU && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)(MM.c, {
            title: rU("store:featured")
          }), (0, Dp.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, Dp.jsxs)("div", {
              className: Wa()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: FU
              }),
              style: {
                "--featuredCount": qU.length
              },
              children: [FU && IU, (0, Dp.jsx)(Qn, {
                tiles: qU,
                busy: sU,
                highlightItem: DU,
                onOpen: vU,
                onAct: AU,
                onNeedRecipient: nU,
                livePack: aU,
                setLivePack: cU
              })]
            })
          })]
        }), (0, Dp.jsxs)(qM, {
          mountAtOnce: XU,
          children: [fU.length > 0 && (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsx)(MM.c, {
              title: rU("store:bundles")
            }), (0, Dp.jsx)("div", {
              className: "StorePackGrid",
              children: fU.map((UU => (0, Dp.jsx)(dn.b, {
                pack: UU.pack,
                state: UU.state,
                busy: sU,
                onOpen: () => {
                  vU(UU.pack)
                },
                onAct: () => {
                  AU(UU.pack)
                },
                onNeedRecipient: nU
              }, UU.pack)))
            })]
          }), (0, Dp.jsxs)(qM, {
            mountAtOnce: XU,
            children: [(0, Dp.jsx)(MM.c, {
              title: rU("store:characters")
            }), (0, Dp.jsx)(Qn, {
              tiles: lU,
              busy: sU,
              highlightItem: DU,
              onOpen: vU,
              onAct: AU,
              onNeedRecipient: nU,
              livePack: aU,
              setLivePack: cU
            }), WU.length > 0 && (0, Dp.jsxs)(Dp.Fragment, {
              children: [(0, Dp.jsx)(MM.c, {
                title: rU("store:premiumItems")
              }), (0, Dp.jsx)(Qn, {
                tiles: WU,
                busy: sU,
                highlightItem: DU,
                onOpen: vU,
                onAct: AU,
                onNeedRecipient: nU,
                livePack: aU,
                setLivePack: cU
              })]
            }), TU && (0, Dp.jsxs)(Dp.Fragment, {
              children: [(0, Dp.jsx)(MM.c, {
                title: rU("giftCard:storeTileTitle")
              }), (0, Dp.jsx)(TM, {})]
            }), CU && (0, Dp.jsx)(WM, {})]
          })]
        })]
      })
    }
    var xM = aU(39981),
      zM = aU(5005);

    function BM(UU) {
      let {
        giftName: pU,
        onChooseRecipient: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return pU ? (0, Dp.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: EU("store:giftFor", {
          name: pU
        }),
        children: [tA.b, " ", EU("store:giftFor", {
          name: pU
        })]
      }) : (0, Dp.jsxs)("div", {
        ...(0, Up.bb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: aU,
        children: [tA.b, " ", EU("store:chooseRecipient")]
      })
    }

    function uM(UU) {
      return (0, Yp.b)(Date.now()) ? (0, Dp.jsx)(NM, {
        ...UU
      }) : (0, Dp.jsx)(YM, {
        ...UU
      })
    }

    function YM(UU) {
      let {
        state: pU,
        wearer: aU,
        mode: EU,
        giftName: cU,
        busy: XU,
        highlight: dU,
        purchaseError: HU,
        onBack: sU,
        onChooseRecipient: DU,
        onAct: vU
      } = UU;
      const {
        t: AU
      } = (0, hU.J)(), nU = Ca("gift" !== EU);
      return (0, Dp.jsx)(Tn, {
        tierId: zp.t.id,
        wearer: aU,
        onBack: sU,
        recipient: "gift" === EU && (0, Dp.jsx)(BM, {
          giftName: cU,
          onChooseRecipient: DU
        }),
        cta: (0, Dp.jsx)(dn.g, {
          state: pU,
          item: "superRank",
          price: (0, Bp.u)(Date.now()).price,
          busy: XU,
          highlight: dU,
          onAct: vU,
          onNeedRecipient: DU
        }),
        afterCta: (0, Dp.jsxs)(Dp.Fragment, {
          children: [nU && (0, Dp.jsx)("span", {
            className: "StoreTileNote",
            children: nU.text
          }), (null === nU || void 0 === nU ? void 0 : nU.manageUrl) && (0, Dp.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: nU.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: UU => {
              (0, zM.d)(UU, nU.manageUrl)
            },
            children: AU("payments:manageSubscription")
          }), HU && (0, Dp.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: AU(HU)
          })]
        })
      })
    }

    function NM(UU) {
      let {
        state: pU,
        daysLeft: aU,
        wearer: cU,
        mode: XU,
        giftName: dU,
        busy: HU,
        highlight: sU,
        purchaseError: DU,
        onBack: vU,
        onChooseRecipient: AU,
        onAct: nU
      } = UU;
      const {
        t: MU
      } = (0, hU.J)(), KU = Date.now(), VU = "gift" !== XU, bU = VU && "subscribed" === pU, CU = VU && !bU && "pending" !== pU && (0, va.subscriptionsSold)(), [rU, TU] = (0, EU.useState)(!0);
      return (0, Dp.jsx)(Tn, {
        tierId: zp.e.id,
        wearer: cU,
        onBack: vU,
        recipient: !VU && (0, Dp.jsx)(BM, {
          giftName: dU,
          onChooseRecipient: AU
        }),
        cta: (0, Dp.jsxs)(Dp.Fragment, {
          children: ["recharge" === pU && aU > 0 && (0, Dp.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: Fn(MU, aU)
          }), CU && (0, Dp.jsx)(Ta.e, {
            onOfferedChange: TU,
            prefetch: !0,
            advertisesPass: !0
          }), VU && (0, Dp.jsx)(Ha, {}), !bU && (0, sn.i)(zp.e.id, KU) && (0, Dp.jsx)(dn.g, {
            state: pU,
            item: "superRank",
            price: (0, Bp.u)(KU).price,
            busy: HU,
            highlight: sU,
            quiet: CU && rU,
            onAct: nU,
            onNeedRecipient: AU
          })]
        }),
        afterCta: (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)(fn.e, {
            button: "superGems"
          }), DU && (0, Dp.jsx)("span", {
            className: "StoreTileNote StoreDetailNote StoreTileNoteError",
            children: MU(DU)
          })]
        })
      })
    }
    var LM = aU(5863);

    function GM(UU, pU, aU) {
      const {
        state: cU,
        view: XU
      } = (0, GE.t)(), [dU, HU] = (0, EU.useState)(!1), [sU, hU] = (0, EU.useState)(!1), [DU, vU] = (0, EU.useState)(null), AU = (0, EU.useRef)(null), nU = (0, EU.useRef)(!1), KU = pU && "ready" === (null === XU || void 0 === XU ? void 0 : XU.kind);
      (0, EU.useEffect)((() => {
        UU ? KU && !nU.current && (nU.current = !0, (0, GE.n)("daily_drop.shown", "tile")) : nU.current = !1
      }), [UU, KU]), (0, EU.useEffect)((() => {
        UU || (fU(), hU(!1))
      }), [UU]);
      const VU = (0, EU.useRef)(!1),
        CU = null !== DU;
      (0, EU.useEffect)((() => {
        UU && !1 === aU ? VU.current ? MU.d.closePage(bU.t.COSMETIC_SHOP) : CU || MU.d.openPage(bU.t.CUSTOMISATION) : VU.current = UU && null === aU
      }), [UU, aU, CU]);
      const rU = (0, EU.useRef)(!1),
        TU = (0, EU.useRef)(UU);

      function fU() {
        null !== AU.current && (AU.current = null, vU(null))
      }
      return TU.current = UU, {
        state: cU,
        view: XU,
        claiming: dU,
        claimFailed: sU,
        reveal: DU,
        open: async function() {
          if (!rU.current) {
            rU.current = !0, HU(!0), hU(!1);
            try {
              const {
                state: UU,
                drop: pU
              } = await (0, GE.c)();
              if (null === UU || null === pU) return;
              if (!TU.current) return;
              (0, GE.n)("daily_drop.open", pU), AU.current = {
                state: UU,
                drop: pU
              }, vU(AU.current)
            } catch (UU) {
              console.error("Failed to claim the Lucky Skin Block", UU), TU.current && hU(!0)
            } finally {
              rU.current = !1, HU(!1)
            }
          }
        },
        closeReveal: fU
      }
    }
    var SM = aU(5516);

    function iM(UU) {
      let {
        state: pU,
        view: aU,
        claiming: cU,
        onOpen: XU
      } = UU;
      const {
        t: dU
      } = (0, hU.J)(), HU = (0, EU.useRef)(null), sU = "ready" === aU.kind;
      return (0, Bn.c)(HU, sU), (0, Dp.jsxs)(la.e, {
        level: 3,
        ref: HU,
        className: Wa()("DailyDropTile", {
          DailyDropTileReady: sU
        }),
        children: [sU && (0, Dp.jsx)(Us.c, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Dp.jsx)("div", {
          className: "DailyDropTileTitle",
          children: dU("dailyDrop:name")
        }), (0, Dp.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Dp.jsx)(SM.d, {
            className: "DailyDropTileBlock"
          }), (0, Dp.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Dp.jsx)("span", {
              children: dU("dailyDrop:basicItems")
            }), " ", (0, Dp.jsx)("span", {
              children: dU("dailyDrop:collected", {
                count: pU.collected.length,
                total: pU.total
              })
            })]
          })]
        }), "ready" === aU.kind && (0, Dp.jsx)(Up.j, {
          className: "DailyDropTileOpen",
          onClick: XU,
          loading: cU,
          children: dU("dailyDrop:open")
        }), "waiting" === aU.kind && (0, Dp.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: dU("dailyDrop:nextIn", {
            count: aU.hours
          })
        })]
      })
    }
    var jM = aU(3791);
    const eM = Math.PI / 180;

    function QM() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
      const pU = [],
        aU = new Set;
      for (let EU = UU / 2; EU >= 1 && Number.isInteger(EU); EU /= 2)
        for (let cU = 0; cU < UU; cU += EU) aU.has(cU) || (aU.add(cU), pU.push(cU));
      for (let EU = 0; EU < UU; EU++) aU.has(EU) || pU.push(EU);
      return pU
    }

    function tM(UU) {
      return UU / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function JM(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const EU = (UU / (2 * Math.PI / aU) % aU + aU) % aU;
      let cU = null,
        XU = 1 / 0;
      for (let dU = 0; dU < aU; dU++) {
        if (!pU[dU]) continue;
        const UU = Math.abs(dU - EU),
          HU = Math.min(UU, aU - UU);
        HU < XU && (cU = dU, XU = HU)
      }
      return cU
    }

    function yM(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const EU = JM(UU, pU, aU);
      if (null === EU) return UU;
      const cU = tM(EU, aU) - UU;
      return UU + cU - 2 * Math.PI * Math.round(cU / (2 * Math.PI))
    }
    const kM = 32;

    function oM(UU) {
      if (0 === UU.width || 0 === UU.height) return !0;
      const pU = document.createElement("canvas");
      pU.width = kM, pU.height = kM;
      const aU = pU.getContext("2d", {
        willReadFrequently: !0
      });
      if (!aU) return !0;
      aU.drawImage(UU, 0, 0, kM, kM);
      const {
        data: EU
      } = aU.getImageData(0, 0, kM, kM);
      for (let cU = 3; cU < EU.length; cU += 4)
        if (EU[cU] > 0) return !1;
      return !0
    }

    function gM(UU) {
      UU.width = 0, UU.height = 0
    }

    function mM() {
      return "hidden" === document.visibilityState
    }
    async function wM(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (mM() ? new Promise((UU => {
          const pU = () => {
            mM() || (document.removeEventListener("visibilitychange", pU), UU())
          };
          document.addEventListener("visibilitychange", pU)
        })) : Promise.resolve());
        const aU = Math.min(pU(), 1e3);
        if (aU <= 0) return null;
        const EU = await UU.captureFrame(aU);
        if (null !== EU || !mM()) return null !== EU && oM(EU) ? (gM(EU), null) : EU
      }
    }
    async function OM(UU, pU) {
      const aU = performance.now();
      let EU = 0,
        cU = mM() ? aU : null;
      const XU = () => {
          mM() ? cU ??= performance.now() : null !== cU && (EU += performance.now() - cU, cU = null)
        },
        dU = () => {
          const UU = performance.now();
          return 3e3 - (UU - aU - EU - (null === cU ? 0 : UU - cU))
        };
      document.addEventListener("visibilitychange", XU);
      try {
        let aU = await wM(UU);
        for (; null === aU && pU() && dU() > 0;) aU = await wM(UU, dU);
        return aU
      } finally {
        document.removeEventListener("visibilitychange", XU)
      }
    }

    function UK(UU) {
      let {
        cosmetics: pU
      } = UU;
      return (0, Dp.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Dp.jsx)(Gv.e, {
          cosmetics: pU
        })
      })
    }

    function pK(UU) {
      let {
        worn: pU,
        rX: aU,
        TX: cU,
        prompting: XU,
        className: dU
      } = UU;
      const {
        t: HU
      } = (0, hU.J)(), sU = (0, EU.useRef)(null), [DU, vU] = (0, EU.useState)(null), [AU, nU] = (0, EU.useState)(!1), MU = (0, EU.useMemo)((() => ({
        ...pU,
        [aU]: cU
      })), [pU, aU, cU]), KU = (0, EU.useRef)([]), VU = (0, EU.useRef)(null), bU = (0, EU.useRef)(0), CU = (0, EU.useRef)(null), rU = (0, EU.useRef)(!0), TU = (0, EU.useCallback)((() => {
        const UU = VU.current,
          pU = KU.current,
          aU = JM(bU.current, pU),
          EU = null === aU ? null : pU[aU],
          cU = null === UU || void 0 === UU ? void 0 : UU.getContext("2d");
        UU && EU && cU && (UU.width === EU.width && UU.height === EU.height || (UU.width = EU.width, UU.height = EU.height), cU.clearRect(0, 0, UU.width, UU.height), cU.drawImage(EU, 0, 0))
      }), []);
      async function fU(UU, pU) {
        const aU = performance.now(),
          EU = () => sU.current === UU;
        let cU = 0;
        for (const XU of QM()) {
          if (!EU()) break;
          UU.turnCamera(tM(XU));
          const aU = 0 === XU ? await OM(pU, EU) : await wM(pU);
          if (!EU()) {
            null !== aU && gM(aU);
            break
          }
          if (null !== aU) KU.current[XU] = aU, cU++, 0 === XU && vU("stills");
          else if (0 === XU) break
        }
        cU > 0 && console.info(`Lucky Skin Block's Before: ${cU} stills in ${Math.round(performance.now()-aU)} ms`)
      }
      async function WU() {
        const UU = sU.current;
        if (!UU) return;
        const pU = UU.getDevTools();
        try {
          pU && await fU(UU, pU)
        } catch (XU) {
          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", XU)
        } finally {
          rU.current = !1
        }
        if (sU.current !== UU) return;
        KU.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, GE.n)("daily_drop.before_head", "no_front_still"), vU("head")), null === CU.current && (bU.current = yM(bU.current, KU.current)), UU.turnCamera(bU.current), TU(), UU.updateCosmetic(aU, cU);
        const EU = new Promise((UU => {
          setTimeout(UU, 1e4)
        }));
        await Promise.race([UU.ensureReadyForCapture(aU), EU]).catch((UU => {
          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", UU)
        })), sU.current === UU && nU(!0)
      }

      function qU(UU) {
        var pU, aU;
        (null === (pU = CU.current) || void 0 === pU ? void 0 : pU.pointerId) === UU.pointerId && (CU.current = null, rU.current || (bU.current = yM(bU.current, KU.current), TU(), null === (aU = sU.current) || void 0 === aU || aU.turnCamera(bU.current)))
      }(0, EU.useEffect)((() => {
        "stills" === DU && TU()
      }), [DU, TU]), (0, EU.useEffect)((() => () => {
        for (const UU of KU.current) UU && gM(UU);
        KU.current = []
      }), []);
      const lU = XU,
        RU = lU ? {
          onPointerDown: UU => {
            null === CU.current && (UU.currentTarget.setPointerCapture(UU.pointerId), CU.current = {
              pointerId: UU.pointerId,
              startX: UU.clientX,
              startTurn: bU.current
            })
          },
          onPointerMove: UU => {
            const pU = CU.current;
            var aU;
            null !== pU && pU.pointerId === UU.pointerId && (bU.current = pU.startTurn - (UU.clientX - pU.startX) * eM, TU(), rU.current || null === (aU = sU.current) || void 0 === aU || aU.turnCamera(bU.current))
          },
          onPointerUp: qU,
          onPointerCancel: qU
        } : {};
      return (0, Dp.jsxs)("div", {
        className: Wa()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: lU
        }, dU),
        children: [(0, Dp.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Dp.jsxs)(la.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...RU,
            children: ["stills" === DU && (0, Dp.jsx)("canvas", {
              ref: VU,
              className: "DailyDropRevealBeforeStill"
            }), "head" === DU && (0, Dp.jsx)(UK, {
              cosmetics: pU
            }), null === DU && (0, Dp.jsx)(lH.h, {
              outfit: pU
            })]
          }), (0, Dp.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: HU("dailyDrop:before")
          })]
        }), (0, Dp.jsx)(Ep.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Dp.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Dp.jsxs)(la.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, Dp.jsx)("div", {
              className: Wa()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: AU
              }),
              children: (0, Dp.jsx)(Lv.c, {
                ref: sU,
                loadingCover: !1,
                onReady: () => {
                  var UU, aU;
                  null === (UU = sU.current) || void 0 === UU || UU.resetCamera(), null === (aU = sU.current) || void 0 === aU || aU.setAllCosmetics(pU)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    WU()
                  }))
                }
              })
            }), !AU && (0, Dp.jsx)(lH.h, {
              outfit: MU
            }), (0, Dp.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...RU
            })]
          }), (0, Dp.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: HU("dailyDrop:after")
          })]
        })]
      })
    }
    const aK = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      EK = {
        opening: 900,
        shrinking: 700
      };

    function cK(UU) {
      let {
        drop: pU,
        onClose: aU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)(), {
        userContext: dU
      } = (0, XU.d)(), {
        state: HU,
        view: sU
      } = (0, GE.t)(), [DU, vU] = (0, EU.useState)("closed"), [AU] = (0, EU.useState)((() => ({
        ...dU.getPlayerCosmetics()
      }))), [KU] = (0, EU.useState)((() => (0, GE.e)(pU, AU))), [VU, CU] = (0, EU.useState)(!1), [rU, TU] = (0, EU.useState)(!1), [fU] = (0, EU.useState)((() => null === HU ? Promise.resolve(null) : eE(HU))), [WU, qU] = (0, EU.useState)(null), lU = (0, UE.b)(), {
        gameState: RU
      } = (0, nU.o)(["gameState"]);
      async function FU() {
        (0, GE.n)("daily_drop.equip", pU), CU(!0), TU(!1);
        try {
          await (0, GE.d)(dU, KU.rX, KU.TX)
        } catch (UU) {
          return console.error("Failed to equip the Lucky Skin Block's piece", UU), CU(!1), void TU(!0)
        }
        await PU()
      }
      async function PU() {
        const UU = await fU;
        lU.current && (null === UU ? (aU(), yE(HU)) : ((0, SE.f)(), qU(UU), vU("remind")))
      }

      function IU(UU) {
        null !== WU && tE(WU, UU), aU()
      }(0, EU.useEffect)((() => {
        (0, GE.n)("daily_drop.reveal_step", DU)
      }), [DU]), (0, EU.useEffect)((() => {
        const UU = EK[DU];
        if (void 0 === UU) return;
        const pU = setTimeout((() => {
          vU(aK[DU])
        }), UU);
        return () => {
          clearTimeout(pU)
        }
      }), [DU]);
      const ZU = cU(`dailyDrop:kind_${KU.rX}`),
        xU = HU && cU("dailyDrop:collected", {
          count: HU.collected.length,
          total: HU.total
        }),
        zU = "revealed" === DU || "shrinking" === DU,
        BU = "equip" !== DU && "remind" !== DU;
      return (0, Dp.jsx)(SH.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === DU ? () => {
          IU(!1)
        } : aU,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Dp.jsxs)(la.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Wa()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === DU,
            DailyDropRevealShrinking: "shrinking" === DU,
            DailyDropRevealFiguresShown: "shrinking" === DU || "equip" === DU || "remind" === DU
          }),
          children: [(0, Dp.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Dp.jsx)(pK, {
              className: "DailyDropRevealStageFigures",
              worn: AU,
              rX: KU.rX,
              TX: KU.TX,
              prompting: !BU
            }), ("closed" === DU || "opening" === DU) && (0, Dp.jsx)(SM.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === DU
            }), zU && (0, Dp.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Dp.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,jM.k)(KU.rX,KU.TX).previewTex}.png`,
                alt: ZU,
                draggable: !1
              })
            })]
          }), BU && (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Dp.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: zU ? ZU : cU("dailyDrop:name")
              }), "closed" === DU && (0, Dp.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: cU("dailyDrop:tapToOpen")
              }), "revealed" === DU && (0, Dp.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: cU("dailyDrop:tapToContinue")
              })]
            }), (0, Dp.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-click-sound": "off",
              "data-pad-default-focus": !0,
              "aria-label": cU("closed" === DU ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                vU(aK[DU])
              }
            })]
          }), "equip" === DU && (0, Dp.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Dp.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: ZU
            }), (0, Dp.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: cU("dailyDrop:equipQuestion")
            }), (0, Dp.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Dp.jsx)(Up.c, {
                className: "DailyDropRevealButton",
                disabled: VU,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, GE.n)("daily_drop.not_now", pU), PU()
                },
                children: cU("dailyDrop:notNow")
              }), (0, Dp.jsx)(Up.c, {
                className: "DailyDropRevealButton",
                loading: VU,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  FU()
                },
                children: cU("dailyDrop:equip")
              })]
            }), rU && (0, Dp.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: cU("dailyDrop:equipFailed")
            }), !(0, nU.h)(RU) && (0, Dp.jsxs)(ea.d, {
              disabled: VU,
              onClick: () => {
                var UU;
                (0, GE.n)("daily_drop.customise", pU), UU = KU.rX, (0, FH.f)(), Ec.n.Ov(NH, UU), MU.d.openPage(bU.t.CUSTOMISATION), aU()
              },
              children: [cU("dailyDrop:customise"), " ", (0, Dp.jsx)(Ep.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), xU && (0, Dp.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [xU, "waiting" === (null === sU || void 0 === sU ? void 0 : sU.kind) && ` \xb7 ${cU("dailyDrop:nextInInline",{count:sU.hours})}`]
            })]
          }), "remind" === DU && (0, Dp.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Dp.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: cU("dailyDrop:remindTitle")
            }), (0, Dp.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: cU("dailyDrop:remindSubtitle")
            }), (0, Dp.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Dp.jsx)(Up.c, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  IU(!1)
                },
                children: cU("dailyDrop:remindNo")
              }), (0, Dp.jsx)(Up.j, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  IU(!0)
                },
                children: cU("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var XK = aU(6278);

    function dK(UU, pU) {
      const {
        t: aU
      } = (0, hU.J)(), EU = hA((0, GE.t)().view), cU = GM(UU, pU, EU), XU = null !== cU.view || null !== cU.reveal;
      return {
        shown: XU || null !== EU ? XU : null,
        tile: cU.state && cU.view && (0, Dp.jsx)(iM, {
          state: cU.state,
          view: cU.view,
          claiming: cU.claiming,
          onOpen: cU.open
        }),
        claimFailed: cU.claimFailed && (0, Dp.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: aU("dailyDrop:claimFailed")
        }),
        reveal: cU.reveal && (0, Dp.jsx)(cK, {
          drop: cU.reveal.drop,
          onClose: cU.closeReveal
        })
      }
    }

    function HK(UU) {
      let {
        show: pU
      } = UU;
      const aU = dK(pU, pU);
      return (0, ha.C)(pU && !0 === aU.shown, (0, ha.F)(), (UU => {
        (0, GE.n)("daily_drop.store_only_open", UU)
      })), pU && !1 !== aU.shown ? null === aU.shown ? (0, Dp.jsx)(cp.b, {}) : (0, Dp.jsx)(OU.c, {
        className: "Store",
        children: (0, Dp.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [aU.claimFailed, aU.tile && (0, Dp.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [aU.tile, (0, Dp.jsx)(XK.d, {})]
          }), aU.reveal]
        })
      }) : null
    }
    var sK = aU(2185),
      hK = aU(6326),
      DK = aU(7609),
      vK = aU(1702);

    function AK(UU) {
      if (!(0, Zn.m)(window.location.pathname)) return void UU();
      let pU = 0;
      const aU = () => {
        pU++, (0, Zn.m)(window.location.pathname) && pU < 60 ? requestAnimationFrame(aU) : ((0, Zn.m)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(UU))
      };
      requestAnimationFrame(aU)
    }

    function nK(UU) {
      let {
        close: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), [cU, XU] = (0, EU.useState)(!1), dU = (HU = window.location.origin, sU = aU("giftCard:heading"), {
        link: `${HU}${sK.h}`,
        text: sU
      });
      var HU, sU;
      return (0, Dp.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, Dp.jsx)(vK.c, {
          children: aU("giftCardExitPrompt:title")
        }), (0, Dp.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: aU("giftCardExitPrompt:text")
        }), (0, Dp.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, Dp.jsxs)(Up.j, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, bM.e)(), pU()
            },
            children: [aU("giftCardExitPrompt:view"), " ", (0, Dp.jsx)(Ep.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, Dp.jsx)(hK.e, {
            getLink: () => dU.link,
            shareText: dU.text,
            label: UU => UU ? (0, Dp.jsxs)(Dp.Fragment, {
              children: [(0, Dp.jsx)(Ep.d, {
                name: "up-from-bracket"
              }), " ", aU("giftCardExitPrompt:share")]
            }) : (0, Dp.jsxs)(Dp.Fragment, {
              children: [(0, Dp.jsx)(Ep.d, {
                name: "copy"
              }), " ", aU("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, Dp.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, Dp.jsx)(DK.b, {
            checked: cU,
            onChange: UU => {
              var pU;
              pU = UU.target.checked, XU(pU), (0, CM.j)(pU)
            }
          }), aU("giftCardExitPrompt:neverAgain")]
        }), (0, Dp.jsx)(Up.K, {
          className: "GiftCardExitPromptCancel",
          onClick: pU,
          children: aU("general:cancel")
        })]
      })
    }

    function MK(UU) {
      const pU = (0, KM.n)(),
        aU = (0, EU.useRef)(null);
      (0, EU.useEffect)((() => {
        if (UU) return void(aU.current = (0, CM.d)());
        const EU = aU.current;
        if (null === EU) return;
        aU.current = null;
        const cU = () => {
            var UU, pU;
            return "pause" === (null !== (UU = null === (pU = (0, KU.M)(nU.e.get("menuStack"))) || void 0 === pU ? void 0 : pU.kind) && void 0 !== UU ? UU : "pause")
          },
          XU = () => (0, nU.h)(nU.e.get("gameState")),
          dU = (0, CM.o)(Date.now());
        (0, CM.c)({
          giftCardsInStore: pU,
          menuClosed: cU(),
          inGame: XU(),
          idleVisit: (0, CM.r)(EU) && "giftCardRedeem" !== (0, ha.j)(),
          ...(0, CM.h)(),
          today: dU
        }) && AK((() => {
          cU() && !XU() && (0, CM.h)().lastShownDay !== dU && ((0, CM.k)(dU), Sp.NotificationProvider.showCustomPopup({
            body: UU => (0, Dp.jsx)(nK, {
              close: UU
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [UU])
    }
    var KK = aU(5530),
      VK = aU(5962),
      bK = aU(40480),
      CK = aU(40490);

    function rK(UU) {
      let {
        view: pU,
        highlight: aU,
        scrollSignal: cU,
        onScrolledIntoView: XU
      } = UU;
      const {
        t: dU
      } = (0, hU.J)(), {
        purchaseUnderWay: HU,
        notice: sU,
        needsLogin: DU,
        buyPack: vU
      } = (0, CK.d)("banner");
      (0, KK.S)(pU.arm, "banner");
      const AU = (0, EU.useRef)(null);
      return (0, EU.useEffect)((() => {
        var UU;
        cU > 0 && (null === (UU = AU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        }), XU())
      }), [cU]), (0, Dp.jsxs)(la.e, {
        level: 3,
        size: "medium",
        ref: AU,
        className: "NewPlayerDealBanner",
        children: [(0, Dp.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Dp.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: dU("newPlayerDeal:title")
          }), (0, Dp.jsx)(bK.d, {
            endsAt: pU.endsAt
          })]
        }), (0, Dp.jsx)(bK.f, {
          view: pU,
          needsLogin: DU,
          busy: HU,
          highlight: aU,
          onBuy: UU => {
            vU(pU, UU)
          }
        }), (0, Dp.jsx)(VK.c, {
          notice: sU,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    aU(40485);
    var TK = aU(5532);

    function fK(UU) {
      let {
        wallet: pU,
        close: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return (0, Dp.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Dp.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Dp.jsx)("span", {
            children: EU("newPlayerDeal:giftable")
          }), (0, Dp.jsx)(Ga.j, {
            amount: (0, ip.getGiftableBalance)(pU)
          }), (0, Dp.jsx)("span", {
            children: EU("newPlayerDeal:ungiftable")
          }), (0, Dp.jsx)(Ga.j, {
            amount: pU.ungiftable
          })]
        }), (0, Dp.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: EU("newPlayerDeal:ungiftableWhy")
        }), (0, Dp.jsx)(Up.j, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: aU,
          children: EU("general:ok")
        })]
      })
    }

    function WK(UU) {
      Sp.NotificationProvider.showCustomPopup({
        body: pU => (0, Dp.jsx)(fK, {
          wallet: UU,
          close: pU
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    async function qK(UU) {
      var pU;
      if ("gift" === (null === (pU = (0, TK.m)()) || void 0 === pU ? void 0 : pU.show)) return void WK(TK.c);
      const aU = await (0, ip.getPremiumCurrencyWallet)();
      null !== aU && aU.ungiftable > 0 && UU() && WK(aU)
    }
    const lK = {
        kind: "board"
      },
      RK = {
        display: "none"
      };
    let FK = !1;

    function PK(UU) {
      return "superRank" === UU.kind ? "superRank" : "pack" === UU.kind ? UU.pack : null
    }

    function IK(UU) {
      let {
        show: pU,
        onHomepage: aU,
        onPackPage: cU
      } = UU;
      const {
        userContext: dU
      } = (0, XU.d)(), HU = (0, MU.h)();
      OA(pU && HU && aU, cU), (0, EU.useEffect)((() => {
        HU && (0, xM.prefetchStoreOffers)(aU)
      }), [HU, aU]), (0, EU.useEffect)((() => {
        HU && !pU && aU && (0, Un.y)()
      }), [HU, pU, aU]);
      const sU = Date.now(),
        hU = (0, tA.w)({
          superRankDaysLeft: (0, tA.y)(dU.superRankInfo, (0, Bp.u)(sU).product.tierId, sU),
          openedThisSession: FK || pU,
          seenNewItems: (0, ha.m)()
        });
      return (0, EU.useEffect)((() => {
        (0, ha.A)(hU)
      }), [hU]), null
    }(0, ha.z)(xM.prefetchStoreOffers);
    const ZK = (0, EU.memo)((function(UU) {
      var pU, aU;
      let {
        show: cU
      } = UU;
      const {
        t: dU
      } = (0, hU.J)(), {
        userContext: HU
      } = (0, XU.d)(), sU = (0, va.usePurchasesAllowed)(), DU = HU !== Mp.NULL_USER_CONTEXT, vU = (0, JA.p)(HU, cU), [AU, MU] = (0, uA.e)(), {
        pageTabs: KU
      } = (0, EU.useContext)(wU.g), {
        page: VU,
        urlMode: bU,
        goTo: CU
      } = (0, yA.c)(), rU = PK(VU), {
        gameState: TU
      } = (0, nU.o)(["gameState"]), fU = "landingPage" === TU;
      (0, pa.g)(cU), MK(cU);
      const WU = (0, KM.n)(),
        [qU, lU] = (0, EU.useState)(0),
        RU = (0, EU.useRef)(0),
        [FU, PU] = (0, EU.useState)(null),
        [IU, ZU] = (0, EU.useState)(null),
        [xU, zU] = (0, EU.useState)(null),
        [BU, uU] = (0, EU.useState)(null),
        [YU, NU] = (0, EU.useState)(0),
        GU = (0, EU.useRef)(null),
        SU = (0, EU.useRef)(null),
        [iU, jU] = (0, EU.useState)(!1),
        eU = (0, EU.useRef)(null),
        QU = (0, EU.useRef)(null),
        tU = (0, EU.useRef)(null),
        JU = (0, EU.useRef)(null),
        yU = (0, EU.useRef)(!1),
        kU = (0, EU.useRef)(0);
      (0, EU.useEffect)((() => () => {
        kU.current++
      }), [cU, VU.kind]);
      const oU = (0, ha.F)(),
        gU = (0, EU.useRef)(0);

      function mU() {
        lU((UU => UU + 1))
      }(0, EU.useEffect)((() => {
        if (cU) {
          if (FK = !0, (0, ha.t)(), oU && oU.seq !== gU.current) {
            var UU;
            gU.current = oU.seq, "loginResume" !== oU.source && (0, ha.B)();
            const pU = (0, ha.d)(oU);
            bU || CU(pU), uU(null !== (UU = oU.highlight) && void 0 !== UU ? UU : null);
            const aU = "newPlayerDeal" === oU.source || "loginResume" === oU.source && void 0 !== oU.highlight && (0, KK.f)(HU).includes(oU.highlight);
            NU((UU => aU ? UU + 1 : 0)), ZU(null), "gift" === oU.mode && oU.giftRecipientName ? vU.choose(oU.giftRecipientName, "prefilled") : vU.clear(), "gift" !== oU.mode || oU.giftRecipientName || mU()
          }
        } else NU(0)
      }), [cU, oU]), (0, ha.C)(cU, oU, (UU => {
        (0, LU.reportAnalyticsClick)({
          id: "store.open",
          value: UU
        })
      }));
      const Up = (0, KK.O)(),
        pp = null !== BU && null === Up && null === (0, KK.i)((0, KK.b)(HU)) && (0, KK.f)(HU).includes(BU);
      (0, EU.useEffect)((() => {
        if (!BU) return;
        const UU = setTimeout((() => {
          uU(null)
        }), pp ? 15e3 : 4e3);
        return () => {
          clearTimeout(UU)
        }
      }), [BU, pp]), (0, EU.useLayoutEffect)((() => {
        if (!cU) return tU.current = null, void(JU.current = null);
        var UU, pU;
        if (rU) return tU.current = rU, void(null === (UU = SU.current) || void 0 === UU || null === (pU = UU.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === pU || pU.focus());
        const aU = GU.current;
        if (aU && tU.current) {
          const UU = JU.current;
          null !== UU && (aU.scrollTop = UU);
          const pU = aU.querySelector(`[data-store-item="${tU.current}"]`);
          if (pU) {
            const EU = pU.getBoundingClientRect(),
              cU = aU.getBoundingClientRect();
            pU.focus({
              preventScroll: null !== UU && EU.bottom > cU.top && EU.top < cU.bottom
            })
          }
          tU.current = null
        }
      }), [rU, cU]), (0, EU.useEffect)((() => {
        ZU(null), SA.f.set(null)
      }), [vU.query, rU]), (0, EU.useEffect)((() => {
        if (!xU) return;
        const UU = setTimeout((() => {
          zU(null)
        }), 8e3);
        return () => {
          clearTimeout(UU)
        }
      }), [xU]);
      const ap = HU.superRankInfo,
        Ep = HU.getOwnedCosmeticPacks(),
        cp = (0, tA.u)(vU.query),
        Xp = (0, tA.f)({
          mode: cp,
          playerKnown: DU,
          superRankInfo: ap,
          soldTierId: (0, Bp.u)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Ep,
          packs: YA.o,
          recipient: vU.recipient
        }),
        dp = HU.isLoggedIn();
      (0, EU.useEffect)((() => {
        if (!dp || !cU) return;
        const UU = (0, KK.f)(HU),
          pU = (0, ha.B)((pU => !0 !== pU.newPlayerDeal && !UU.includes(pU.item))),
          aU = pU && (0, tA.q)(pU, YA.o);
        pU && aU && ((0, LU.reportAnalyticsClick)({
          id: "store.login_resume",
          value: pU.item
        }), (0, ha.v)(aU))
      }), [dp, cU]);
      const Hp = cU && "gift" === cp,
        sp = (0, EU.useRef)(Hp);
      sp.current = Hp;
      const hp = "none" !== vU.recipient.status,
        vp = (0, EU.useRef)(!1);
      (0, EU.useEffect)((() => {
        Hp ? hp && !vp.current && (vp.current = !0, qK((() => sp.current))) : vp.current = !1
      }), [Hp, hp]);
      const Ap = "self" === cp,
        np = dK(cU, cU && Ap && "board" === VU.kind),
        Kp = (0, Dp.jsx)(IK, {
          show: cU,
          onHomepage: fU,
          onPackPage: "pack" === VU.kind
        });
      if (!cU || !sU) return iU && jU(!1), (0, Dp.jsx)(Dp.Fragment, {
        children: Kp
      });
      const Vp = MU > AU,
        Cp = Vp && AU <= 700,
        rp = !Cp && MU <= 420,
        Tp = "gift" === cp ? (0, tA.m)(vU.recipient) : null,
        fp = null !== FU,
        Wp = "gift" === cp ? {
          name: Tp,
          cosmetics: vU.recipientCosmetics,
          gift: !0
        } : {
          name: DU && HU.getPlayerName() || null,
          cosmetics: HU.getPlayerCosmetics(),
          gift: !1
        };

      function qp(UU, pU) {
        (0, LU.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${pU?"gift":"self"}:${UU}`
        }), pU && (vU.recordGift(pU.name, UU), lp(pU))
      }

      function lp(UU) {
        (0, JA.l)({
          name: UU.name,
          cosmetics: UU.cosmetics
        }), CU(lK), zU((pU => {
          var aU;
          return {
            name: UU.name,
            seq: (null !== (aU = null === pU || void 0 === pU ? void 0 : pU.seq) && void 0 !== aU ? aU : 0) + 1
          }
        }))
      }
      async function Rp(UU) {
        var pU, aU;
        if (yU.current) return;
        ZU(null), uU(null);
        const EU = "gift" === cp ? {
          name: (0, tA.m)(vU.recipient),
          cosmetics: vU.recipientCosmetics
        } : null;
        if (EU && !EU.name) return void mU();
        const cU = "superRank" === UU ? (0, Bp.u)(Date.now()).id : (0, NA.b)(UU),
          XU = (0, ha.j)();
        yU.current = !0;
        const dU = "superRank" !== UU || (0, GA.e)();
        if (!0 !== dU) {
          PU(UU);
          const pU = kU.current,
            aU = await dU;
          if (PU(null), kU.current !== pU) return void(yU.current = !1);
          if (!aU.stands) return yU.current = !1, void(0, SA.c)("superGems", aU.says)
        }
        const HU = await (0, eA.f)(cU, null !== (pU = null === EU || void 0 === EU ? void 0 : EU.name) && void 0 !== pU ? pU : null, bp.g, XU);
        if (yU.current = !1, !HU) return;
        PU(UU);
        const sU = await ip.premiumCurrencyWalletStore.purchase(cU, null !== (aU = null === EU || void 0 === EU ? void 0 : EU.name) && void 0 !== aU ? aU : null, HU, XU);
        if (PU(null), sU) return sU === LA.h.rankTierNotSold && (0, pa.b)(cU), void ZU(sU);
        qp(UU, EU), EU ? (0, QA.i)(HU) : (0, LM.b)(cU)
      }
      const Fp = Wa()("Store", {
        StoreGift: "gift" === cp,
        StorePortrait: Cp,
        StoreCompact: rp
      });
      let Pp = null;
      if ("pack" === VU.kind) {
        const UU = VU.pack,
          pU = Xp.packs.find((pU => pU.pack === UU)),
          aU = "error" === vU.recipient.status ? vU.recipient.error : null,
          EU = null !== IU && void 0 !== IU ? IU : aU;
        Pp = (0, Dp.jsx)(OU.c, {
          ref: SU,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, Dp.jsx)(jA.d, {
            pack: UU,
            onBack: () => {
              CU(lK)
            },
            onPurchased: () => {
              qp(UU, null)
            },
            giftCta: pU && (0, Dp.jsx)(dn.g, {
              state: "gift" === cp ? pU.state : "needsRecipient",
              item: UU,
              price: (Ip = UU, "superRank" === Ip ? (0, Bp.u)(Date.now()).price : (0, NA.c)(Ip)),
              busy: fp,
              onAct: () => {
                Rp(UU)
              },
              onNeedRecipient: () => {
                eU.current ? eU.current.focus() : QU.current ? QU.current.open() : (CU(lK), mU())
              },
              highlight: BU === UU
            }),
            giftNote: EU && dU(EU),
            recipientInput: (0, Dp.jsx)(Xn, {
              giftRecipient: vU,
              selfName: DU ? HU.getPlayerName() : "",
              inputRef: eU,
              pickerRef: QU
            }),
            onBuyForYourself: vU.clear,
            ownedPacks: Ep,
            startAsGift: "gift" === cp,
            highlightCta: BU === UU
          }, UU)
        })
      }
      var Ip;
      "superRank" === VU.kind && null !== Xp.superRank && (Pp = (0, Dp.jsx)(OU.c, {
        ref: SU,
        className: Wa()(Fp, "StoreDetailView"),
        clearFoot: !0,
        children: (0, Dp.jsx)(uM, {
          state: Xp.superRank.state,
          daysLeft: Xp.superRankDaysLeft,
          wearer: Wp,
          mode: cp,
          giftName: Tp,
          busy: fp,
          highlight: "superRank" === BU,
          purchaseError: IU,
          onBack: () => {
            CU(lK)
          },
          onChooseRecipient: () => {
            CU(lK), mU()
          },
          onAct: () => {
            Rp("superRank")
          }
        })
      }));
      const Zp = null === Pp;
      if (Zp && !iU && jU(!0), !Zp && !iU) return (0, Dp.jsxs)(Dp.Fragment, {
        children: [Kp, Pp]
      });
      const xp = (0, Dp.jsx)(pn.e, {
        selfName: DU ? HU.getPlayerName() : "",
        giftRecipient: vU,
        suggestionsVersion: null !== (pU = null === xU || void 0 === xU ? void 0 : xU.seq) && void 0 !== pU ? pU : 0,
        pulseSignal: Zp ? qU : 0,
        focusedSignalRef: RU,
        disabled: fp || !DU,
        self: WU ? "menu" : "radio",
        onAskForName: mU
      });
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [Kp, Pp, (0, Dp.jsx)(OU.c, {
          className: Fp,
          style: Zp ? void 0 : RK,
          children: (0, Dp.jsxs)("div", {
            ref: GU,
            className: "StoreScroller",
            onScroll: UU => {
              Zp && (JU.current = UU.currentTarget.scrollTop)
            },
            children: [(Vp || KU) && xp, !Vp && !KU && Zp && (0, Dp.jsx)(wU.f, {
              children: (0, Dp.jsx)("div", {
                className: Wa()("StoreBarControls", {
                  StoreCompact: rp
                }),
                children: xp
              })
            }), xU && (0, Dp.jsxs)(la.e, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              "data-click-sound": "on",
              onClick: () => {
                zU(null)
              },
              children: [(0, Dp.jsx)(iA.b, {
                showSignal: xU.seq
              }), tA.b, " ", dU("store:giftSent", {
                name: xU.name
              })]
            }, xU.seq), !xU && IU && (0, Dp.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: dU(IU)
            }), Ap && np.claimFailed, (0, Dp.jsx)(lM, {
              layout: Xp,
              hidden: !Zp,
              mountAtOnce: null !== tU.current,
              bundleGift: "gift" === cp ? {
                recipientName: Tp,
                lookingUp: "pending" === vU.recipient.status,
                busy: fp,
                onNeedRecipient: mU,
                onSent: UU => {
                  (0, LU.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), lp({
                    name: UU,
                    cosmetics: vU.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, tA.C)(ap),
              busy: fp,
              highlightItem: BU,
              onOpen: function(UU) {
                (0, LU.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: UU
                }), CU((0, ha.h)(UU))
              },
              onAct: Rp,
              onNeedRecipient: mU,
              dailyDropTile: Ap && np.tile,
              rankWearer: Wp,
              portrait: Cp,
              memberCoresShown: "self" === cp && fU,
              dealPackCount: null !== (aU = null === Up || void 0 === Up ? void 0 : Up.packs.length) && void 0 !== aU ? aU : 0,
              dealBanner: "self" === cp && null !== Up && (0, Dp.jsx)(rK, {
                view: Up,
                highlight: BU,
                scrollSignal: YU,
                onScrolledIntoView: () => {
                  NU(0)
                }
              })
            }), np.reveal]
          })
        })]
      })
    }));
    var xK = aU(13742),
      zK = aU(6505),
      BK = aU(7283),
      uK = aU(6713);

    function YK(UU) {
      const {
        userContext: pU
      } = (0, XU.d)(), aU = Sv("menuAdForRanks", pU !== Mp.NULL_USER_CONTEXT ? (0, BK.d)(pU.getPlayerRanks()) : null, !0), EU = !(0, sU.isMobileApp)() && (0, uK.n)() && aU;
      return {
        shown: jv(UU, EU) && UU,
        mountsAd: EU
      }
    }
    var NK = aU(3331),
      LK = aU(3873),
      GK = aU(1906),
      SK = aU(6312),
      iK = aU(4070),
      jK = aU(4053);

    function eK(UU) {
      let {
        children: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)();
      return (0, Dp.jsxs)(iK.b, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, Dp.jsx)(jK.f, {
          label: (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsx)(Ep.d, {
              name: "user-group"
            }), " ", aU("socialBar:party")]
          })
        }), (0, Dp.jsx)(SK.c, {}), pU]
      })
    }
    var QK = aU(6402),
      tK = aU(4038),
      JK = aU(6413),
      yK = aU(4062),
      kK = aU(4023),
      oK = aU(3438),
      gK = aU(5029),
      mK = aU(3272),
      wK = aU(3370),
      OK = aU(2834),
      UV = aU(6397),
      pV = aU(6392),
      aV = aU(4105),
      EV = aU(1328),
      cV = aU(4016),
      XV = aU(4095),
      dV = aU(4007);

    function HV() {
      var UU;
      const {
        t: pU
      } = (0, hU.J)(), aU = (0, Ip.i)(), {
        conversations: EU = [],
        canStart: cU = !1
      } = null !== (UU = (0, cV.i)()) && void 0 !== UU ? UU : {};
      if (0 === EU.length && !cU || null !== aU) return null;
      const XU = EU.filter((UU => {
        let {
          isUnread: pU
        } = UU;
        return pU
      })).length;
      return (0, Dp.jsxs)(iK.b, {
        className: "SocialMenuBox SocialMenuMessages",
        children: [(0, Dp.jsx)(jK.f, {
          label: (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsx)(Ep.d, {
              name: "comment-dots"
            }), " ", pU("conversation:messages")]
          }),
          meta: XU > 0 ? (0, Dp.jsx)(jK.b, {
            count: XU
          }) : void 0
        }), EU.slice(0, 3).map((UU => (0, Dp.jsx)(XV.e, {
          conversation: UU,
          analyticsValue: "social_menu",
          onClick: () => {
            (0, dV.b)({
              kind: "conversation",
              id: UU.id
            })
          }
        }, UU.id))), (0, Dp.jsx)(Up.V, {
          className: "SmallTextLight",
          onClick: () => {
            (0, dV.b)({
              kind: "list"
            })
          },
          children: pU("conversation:openMessages")
        })]
      })
    }

    function sV(UU) {
      Ma.e.removeFriendFromState(UU)
    }

    function hV(UU) {
      let {
        friends: pU,
        loading: aU,
        followsLeader: EU,
        showHiddenLocationWarning: cU
      } = UU;
      const {
        t: dU
      } = (0, hU.J)(), {
        userContext: HU
      } = (0, XU.d)();
      return (0, Dp.jsxs)(iK.b, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, Dp.jsx)(jK.f, {
          label: (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsx)(Ep.d, {
              name: OK.b
            }), " ", dU("socialBar:friends")]
          }),
          meta: (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsx)(jK.b, {
              count: pU.length
            }), pU.length >= (0, Lp.c)(HU.getPlayerRanks()) && (0, Dp.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: dU("socialBar:limitReached")
            })]
          })
        }), cU && (0, Dp.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, Dp.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, Dp.jsx)(Ep.d, {
              name: "info-circle"
            })
          }), (0, Dp.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: dU("socialBar:locationIsHidden")
          })]
        }), aU && (0, Dp.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, Dp.jsx)(dp.c, {})
        }), !aU && 0 === pU.length && (0, Dp.jsx)(yK.e, {
          icon: "user-plus",
          children: dU("socialBar:noFriends")
        }), !aU && pU.length > 0 && (0, Dp.jsx)("div", {
          className: "PlayerRows",
          children: (0, Dp.jsx)(Os.c, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [pU],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: pU.map(((UU, aU) => (0, Dp.jsx)(tK.h, {
              playerSocialPreview: UU,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: sV,
              zIndex: pU.length - aU,
              children: (0, Dp.jsx)(tK.e, {
                friend: UU,
                followsLeader: EU,
                analyticsSurface: "social_menu"
              })
            }, `${UU.name}_${UU.isError}`)))
          })
        })]
      })
    }
    var DV = aU(6369);

    function vV(UU) {
      let {
        show: pU
      } = UU;
      return pU ? (0, Dp.jsx)(AV, {}) : null
    }

    function AV() {
      const {
        t: UU
      } = (0, hU.J)(), {
        followsLeader: pU,
        partyInformation: aU
      } = (0, NK.g)(), {
        loading: cU,
        friends: XU,
        requests: dU,
        invites: HU,
        sameNetwork: sU
      } = (0, Ma.k)(), {
        hideSocialLocationFrom: DU
      } = (0, nU.o)(["hideSocialLocationFrom"]), vU = EV.g && (0, Lp.j)(DU), [AU, MU] = (0, EU.useState)(aV.p);
      (0, EU.useEffect)((() => {
        (0, aV.e)()
      }), []);
      const KU = (0, LK.g)(),
        VU = dU.map((UU => UU.name)),
        {
          state: bU,
          recentRequesters: CU
        } = (0, oK.k)(),
        rU = new Map([...("loaded" === bU.status ? bU.recentPlayers : []).map((UU => [UU.preview.name, UU])), ...CU.map((UU => [UU.name, UU]))]);
      return (0, Dp.jsx)(OU.c, {
        children: (0, Dp.jsx)("div", {
          className: "SocialMenu",
          ref: KU,
          children: (0, Dp.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, Dp.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, Dp.jsx)(eK, {
                children: !(0, DV.c)() && (0, Dp.jsx)(QK.e, {
                  title: UU("socialBar:inviteFriendsToParty"),
                  players: (0, QK.j)(XU, aU),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, Dp.jsxs)(iK.b, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, Dp.jsx)(jK.f, {
                  label: (0, Dp.jsxs)(Dp.Fragment, {
                    children: [(0, Dp.jsx)(Ep.d, {
                      name: "user-plus"
                    }), " ", UU("socialBar:addFriend")]
                  })
                }), (0, Dp.jsx)(pV.b, {
                  analyticsValue: "social_menu"
                }), (0, Dp.jsx)(UV.e, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), (0, Dp.jsx)(HV, {}), HU.length > 0 && (0, Dp.jsxs)(iK.b, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, Dp.jsx)(jK.f, {
                  label: (0, Dp.jsxs)(Dp.Fragment, {
                    children: [(0, Dp.jsx)(Ep.d, {
                      name: "bell"
                    }), " ", UU("socialBar:invites")]
                  }),
                  meta: (0, Dp.jsx)(jK.b, {
                    count: HU.length
                  })
                }), HU.map((pU => (0, Dp.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, Dp.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, Dp.jsx)(gK.d, {
                      invite: pU
                    })
                  }), (0, Dp.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, Dp.jsx)(gK.f, {
                      invite: pU
                    })
                  }), (0, Dp.jsx)(Up.j, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, mK.f)(pU)
                    },
                    analyticsClick: (0, mK.h)(pU, !0, "social_menu"),
                    children: "playRequest" === pU.destination.kind ? UU("general:accept") : UU("general:join")
                  }), (0, Dp.jsx)(GK.g, {
                    tooltipInner: (0, Dp.jsx)(Dp.Fragment, {
                      children: UU("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, Dp.jsx)(Up.e, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === AU || void 0 === AU ? void 0 : AU.kind) && AU.inviteId === pU.id,
                      onClick: () => {
                        Ma.e.declineInvite(pU.id)
                      },
                      analyticsClick: (0, mK.h)(pU, !1, "social_menu"),
                      children: (0, Dp.jsx)(Ep.d, {
                        name: "xmark"
                      })
                    })
                  })]
                }, pU.id)))]
              }), (0, Dp.jsxs)(iK.b, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, Dp.jsx)(jK.f, {
                  label: (0, Dp.jsxs)(Dp.Fragment, {
                    children: [(0, Dp.jsx)(Ep.d, {
                      name: OK.d
                    }), " ", UU("socialBar:requests")]
                  }),
                  meta: (0, Dp.jsxs)(Dp.Fragment, {
                    children: [(0, Dp.jsx)(jK.b, {
                      count: dU.length
                    }), dU.length === Lp.p && (0, Dp.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: UU("socialBar:limitReached")
                    })]
                  })
                }), cU && (0, Dp.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, Dp.jsx)(dp.c, {})
                }), !cU && 0 === dU.length && (0, Dp.jsx)(yK.e, {
                  icon: "user-check",
                  children: UU("socialBar:noFriendRequests")
                }), !cU && dU.length > 0 && (0, Dp.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, Dp.jsx)(Os.c, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [dU],
                    children: dU.map(((pU, aU) => {
                      const EU = rU.get(pU.name);
                      return (0, Dp.jsxs)(tK.h, {
                        playerSocialPreview: pU,
                        zIndex: dU.length - aU,
                        padDefaultFocus: (0, aV.m)(AU, pU.name, aU),
                        status: EU && (0, Dp.jsx)(kK.b, {
                          gameNameWithVariation: EU.gameNameWithVariation,
                          isPrivateLobby: EU.isPrivateLobby
                        }),
                        children: [(0, Dp.jsx)(GK.g, {
                          tooltipInner: (0, Dp.jsx)(Dp.Fragment, {
                            children: UU("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, Dp.jsx)(Up.c, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              MU((0, aV.i)(VU, aU)), (0, wK.d)(pU.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, Dp.jsx)(Ep.d, {
                              name: "check"
                            })
                          })
                        }), (0, Dp.jsx)(GK.g, {
                          tooltipInner: (0, Dp.jsx)(Dp.Fragment, {
                            children: UU("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, Dp.jsx)(Up.e, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              MU((0, aV.i)(VU, aU)), (0, wK.d)(pU.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, Dp.jsx)(Ep.d, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${pU.name}_${pU.isError}`)
                    }))
                  })
                })]
              }), (0, Dp.jsx)(kK.e, {}), EV.g && !cU && sU.length > 0 && (0, Dp.jsxs)(iK.b, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, Dp.jsx)(jK.f, {
                  label: (0, Dp.jsxs)(Dp.Fragment, {
                    children: [(0, Dp.jsx)(Ep.d, {
                      name: "wifi"
                    }), " ", UU("socialBar:sameNetwork")]
                  }),
                  meta: (0, Dp.jsx)(jK.b, {
                    count: sU.length
                  })
                }), (0, Dp.jsx)(JK.d, {
                  players: sU,
                  friends: XU,
                  followsLeader: pU
                })]
              })]
            }), (0, Dp.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, Dp.jsx)(hV, {
                friends: XU,
                loading: cU,
                followsLeader: pU,
                showHiddenLocationWarning: vU
              })
            })]
          })
        })
      })
    }
    var nV = aU(5461),
      MV = aU(4111),
      KV = aU(5418),
      VV = aU(2141),
      bV = aU(5405);
    let CV = null,
      rV = 0;

    function TV(UU) {
      var pU;
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const EU = (0, bV.A)(aU),
        cU = (0, VV.h)(EU);
      if (null === cU) return null;
      if ((null === (pU = CV) || void 0 === pU ? void 0 : pU.config) !== cU || CV.state.hasHyperRank !== UU || rV !== (0, bV.e)()) {
        rV = (0, bV.e)();
        const pU = {
          seasonId: cU.seasonId,
          seasonNumber: cU.seasonNumber,
          xp: 0,
          endsInMs: cU.endsAtMs - EU,
          claimEndsInMs: cU.endsAtMs + cU.claimGraceMs - EU,
          hasHyperRank: UU,
          claimedFree: [],
          claimedHyper: [],
          xpBoost: null
        };
        CV = {
          ...(0, KV.f)(cU, pU, aU),
          claimable: [],
          placeholder: !0
        }
      }
      return CV
    }
    var fV = aU(40494),
      WV = aU(1243),
      qV = aU(6078);

    function lV(UU) {
      let {
        count: pU,
        claiming: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return 0 === pU ? null : (0, Dp.jsx)(Up.j, {
        className: "SeasonPassClaimAllButton",
        loading: aU,
        onClick: () => {
          BH.b.claimAll().catch((UU => {
            console.error("Failed to claim all season pass rewards", UU)
          }))
        },
        children: EU("seasonPass:claimAll", {
          count: pU
        })
      })
    }

    function RV(UU) {
      let {
        view: pU,
        claiming: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), {
        userContext: cU
      } = (0, XU.d)(), {
        config: dU,
        state: HU,
        tier: sU,
        xpIntoTier: DU,
        xpForNextTier: vU,
        placeholder: AU
      } = pU, nU = Date.now(), MU = (0, KV.r)(pU, nU), KU = sU >= dU.tierCount, VU = !AU && MU && !KU && vU > 0, bU = vU > 0 && !KU ? Math.min(100, DU / vU * 100) : 100, CU = (0, KV.j)(pU, nU);
      return (0, Dp.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, Dp.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, Dp.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, Dp.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: EU("seasonPass:titleSeason", {
                season: (0, zn.F)(EU, HU.seasonId)
              })
            }), (0, Dp.jsx)(GK.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, Dp.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Dp.jsx)("li", {
                  children: EU("seasonPass:infoEarnXp", {
                    xp: fV.d
                  })
                }), (0, Dp.jsx)("li", {
                  children: EU("seasonPass:infoTiers", {
                    xp: dU.xpPerTier,
                    tiers: dU.tierCount
                  })
                }), (0, Dp.jsx)("li", {
                  children: EU("seasonPass:infoTracks")
                }), (0, Dp.jsx)("li", {
                  children: EU("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, Dp.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, Dp.jsx)(Ep.d, {
              name: "hourglass"
            }), " ", MU ? EU("seasonPass:endsIn", {
              time: (0, qV.b)((pU.endsAtMs - nU) / 6e4)
            }) : (0, zn.d)(pU.claimEndsAtMs, EU, nU)]
          })]
        }), (0, Dp.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Dp.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Dp.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: EU("seasonPass:tier"),
              "aria-label": AU ? void 0 : `${EU("seasonPass:tier")} ${sU}`,
              children: !AU && sU
            }), (0, Dp.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": AU ? void 0 : Math.round(bU),
              "aria-busy": AU,
              children: [(0, Dp.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${bU}%`
                }
              }), (0, Dp.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!AU && KU && EU("seasonPass:passComplete"), VU && EU("seasonPass:xpProgress", {
                  xp: DU,
                  xpForNextTier: vU
                })]
              })]
            }), VU && (0, Dp.jsxs)(Dp.Fragment, {
              children: [(0, Dp.jsx)(Ep.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Dp.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: sU + 1
              })]
            })]
          }), (0, Dp.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [MU && !KU && CU && (0, Dp.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Dp.jsx)(Ep.d, {
                name: "angles-up"
              }), " ", EU("seasonPass:xpBoostActive", {
                multiplier: CU.multiplier,
                time: (0, qV.b)(Math.ceil((CU.endsAtMs - nU) / 6e4))
              })]
            }), MU && !KU && !CU && (0, Dp.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: EU("seasonPass:playToEarn")
            }), cU.type === WV.c.ANONYMOUS && (0, Dp.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: EU("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Dp.jsx)(lV, {
          count: pU.claimable.length,
          claiming: aU
        })]
      })
    }
    var FV = aU(6098),
      PV = aU(5959),
      IV = aU(40500),
      ZV = aU(40514),
      xV = aU(40507);

    function zV(UU) {
      let {
        view: pU
      } = UU;
      const {
        t: aU,
        selectedLanguage: cU
      } = (0, hU.J)(), {
        config: XU,
        state: dU
      } = pU, HU = XU.tierCount, sU = (0, KV.r)(pU) ? (0, nV.h)(XU, dU.xp, HU) : null, [DU, vU] = (0, EU.useState)(null), AU = (0, EU.useRef)(!0);
      if ((0, EU.useEffect)((() => (AU.current = !0, () => {
          AU.current = !1
        })), []), null === sU && null === DU) return null;
      const nU = async UU => {
        const pU = (0, nV.f)(XU, {
          tier: HU,
          track: dU.hasHyperRank ? "hyper" : "free"
        });
        if (!await (0, xV.e)(aU, cU.code, pU, HU, UU)) return;
        vU(UU);
        const EU = await (0, xV.g)(HU, UU);
        AU.current && vU(null), null !== EU && iE.k.showMessage({
          translationKey: EU
        })
      };
      return (0, Dp.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, Dp.jsx)(GK.g, {
          tooltipInner: (0, Dp.jsx)("div", {
            className: "CircleInfoTooltip",
            children: aU(dU.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, Dp.jsx)(Up.j, {
            loading: null !== DU,
            onClick: () => {
              null !== sU && null === DU && nU(sU)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${HU}:${sU}`
            },
            children: (0, Dp.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [aU("seasonPass:unlockAll"), (0, Dp.jsx)("span", {
                children: "\xb7"
              }), (0, Dp.jsx)(Ga.j, {
                amount: null !== sU && void 0 !== sU ? sU : DU
              })]
            })
          })
        })
      })
    }
    var BV = aU(40521),
      uV = aU(6142),
      YV = aU(40127),
      NV = aU(7965);
    const LV = {
      display: "none"
    };

    function GV(UU) {
      const [pU, aU] = (0, EU.useState)({
        show: UU,
        key: 0,
        hiddenKeys: []
      });
      pU.show !== UU && aU(UU ? {
        ...pU,
        show: UU
      } : {
        show: UU,
        key: pU.key + 1,
        hiddenKeys: [...pU.hiddenKeys, pU.key]
      });
      const cU = pU.hiddenKeys.length > 0;
      return (0, EU.useEffect)((() => {
        if (cU) return (0, Vv.i)((() => {
          aU((UU => ({
            ...UU,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [cU]), UU ? {
        keys: [...pU.hiddenKeys, pU.key],
        shownKey: pU.key
      } : {
        keys: pU.hiddenKeys,
        shownKey: null
      }
    }
    const SV = {
        left: 1,
        right: 1
      },
      iV = {
        left: 0,
        right: 0
      };

    function jV(UU, pU, aU, EU, cU) {
      const XU = Math.max(0, Math.min(1, cU));
      if (UU < pU) return SV;
      const dU = EU && pU < aU;
      return UU === pU ? dU ? {
        left: 1,
        right: Math.min(1, 2 * XU)
      } : SV : dU && UU === pU + 1 ? {
        left: 0 === pU ? XU : Math.max(0, 2 * XU - 1),
        right: 0
      } : iV
    }

    function eV(UU) {
      var pU, aU;
      let {
        view: cU,
        claimingKeys: dU,
        hyperWaitingCount: HU,
        onClaim: sU,
        hidden: DU = !1
      } = UU;
      const {
        t: vU
      } = (0, hU.J)(), AU = (0, EU.useRef)(null), nU = (0, EU.useRef)(null);
      (0, Bn.c)(nU);
      const {
        config: MU,
        tier: KU,
        xpIntoTier: VU,
        xpForNextTier: bU,
        state: CU
      } = cU, rU = (0, XU.d)().userContext.getOwnedCosmeticPacks(), TU = (0, KV.r)(cU), fU = (0, ZV.j)(CU.hasHyperRank, TU), WU = (0, EU.useRef)(!1);
      (0, EU.useLayoutEffect)((() => {
        cU.placeholder || (WU.current = !1)
      }), [cU.placeholder]);
      const qU = null !== (pU = null === (aU = cU.claimable[0]) || void 0 === aU ? void 0 : aU.tier) && void 0 !== pU ? pU : Math.min(KU + 1, MU.tierCount),
        {
          drawn: lU,
          allDrawn: RU,
          show: FU,
          showAll: PU
        } = (0, NV.g)(MU.tierCount, QV, DU),
        IU = (0, EU.useRef)(null);
      (0, EU.useLayoutEffect)((() => {
        const UU = AU.current;
        if (!WU.current) {
          const pU = UU.querySelector(`[data-tier="${qU}"]`).getBoundingClientRect(),
            aU = UU.getBoundingClientRect();
          UU.scrollLeft += pU.left - aU.left - .3 * UU.clientWidth, UU.scrollTop += pU.top - aU.top - .3 * UU.clientHeight, IU.current = {
            left: UU.scrollLeft,
            top: UU.scrollTop
          }
        }
        RU || FU((0, NV.d)(UU, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [qU, cU.placeholder]), (0, EU.useLayoutEffect)((() => {
        if (RU) return;
        const UU = AU.current;
        return (0, NV.f)(UU, (() => {
          FU((0, NV.d)(UU, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [RU, FU]), (0, YV.b)(AU, {
        onWheel: () => {
          WU.current = !0
        }
      });
      const ZU = (0, uV.d)(),
        xU = bU > 0 ? VU / bU : 1;
      return (0, Dp.jsxs)("div", {
        className: Wa()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !CU.hasHyperRank
        }),
        style: DU ? LV : void 0,
        children: [(0, Dp.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Dp.jsxs)("div", {
            className: Wa()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !CU.hasHyperRank || fU
            }),
            ref: nU,
            children: [(0, Dp.jsx)(PV.e, {
              track: "hyper",
              name: vU("seasonPass:hyperTrack"),
              locked: !CU.hasHyperRank
            }), (0, Dp.jsx)(ZV.b, {
              waitingCount: HU,
              hasHyperRank: CU.hasHyperRank,
              accruing: TU
            })]
          }), (0, Dp.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, Dp.jsx)(PV.e, {
              track: "free",
              name: vU("seasonPass:freeTrack")
            })
          })]
        }), (0, Dp.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: AU,
          ...ZU,
          onPointerDown: UU => {
            WU.current = !0, ZU.onPointerDown(UU)
          },
          onScroll: UU => {
            const pU = IU.current,
              {
                scrollLeft: aU,
                scrollTop: EU
              } = UU.currentTarget;
            RU || (null === pU || void 0 === pU ? void 0 : pU.left) === aU && pU.top === EU || PU()
          },
          children: (0, Dp.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [MU.tiers.map((UU => {
              const pU = UU.tier,
                aU = tV(pU, KU, TU),
                EU = "earning" === aU,
                XU = pU === MU.tierCount,
                HU = jV(pU, KU, MU.tierCount, TU, xU);
              return (0, Dp.jsx)(JV, {
                tierRewards: UU,
                final: XU,
                drawTiles: XU || pU >= lU.from && pU <= lU.to,
                nodeState: aU,
                roadFillLeft: HU.left,
                roadFillRight: HU.right,
                progress: EU ? xU : 0,
                freeState: cU.tileState({
                  tier: pU,
                  track: "free"
                }),
                hyperState: cU.tileState({
                  tier: pU,
                  track: "hyper"
                }),
                freeClaiming: dU.has((0, KV.u)({
                  tier: pU,
                  track: "free"
                })),
                hyperClaiming: dU.has((0, KV.u)({
                  tier: pU,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, zn.i)(MU, {
                  tier: pU,
                  track: "free"
                }, rU),
                hyperOwnedSuperGems: (0, zn.i)(MU, {
                  tier: pU,
                  track: "hyper"
                }, rU),
                hasHyperRank: CU.hasHyperRank,
                onClaim: sU
              }, pU)
            })), !cU.placeholder && (0, Dp.jsx)(zV, {
              view: cU
            })]
          })
        })]
      })
    }
    const QV = 2;

    function tV(UU, pU, aU) {
      return UU <= pU ? "reached" : aU && UU === pU + 1 ? "earning" : "locked"
    }
    const JV = (0, EU.memo)((function(UU) {
      let {
        tierRewards: pU,
        final: aU,
        drawTiles: EU,
        nodeState: cU,
        roadFillLeft: XU,
        roadFillRight: dU,
        progress: HU,
        freeState: sU,
        hyperState: hU,
        freeClaiming: DU,
        hyperClaiming: vU,
        freeOwnedSuperGems: AU,
        hyperOwnedSuperGems: nU,
        hasHyperRank: MU,
        onClaim: KU
      } = UU;
      const {
        tier: VU
      } = pU;
      return (0, Dp.jsxs)("div", {
        className: Wa()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: aU
        }),
        "data-tier": VU,
        children: [(0, Dp.jsx)(oV, {
          tier: VU,
          track: "hyper",
          reward: EU ? pU.hyper : null,
          tileState: hU,
          claiming: vU,
          ownedSuperGems: nU,
          hyperMark: kV(MU, hU),
          final: aU,
          onClaim: KU
        }), (0, Dp.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Dp.jsx)(yV, {
            side: "left",
            fill: XU
          }), (0, Dp.jsx)(yV, {
            side: "right",
            fill: dU
          }), (0, Dp.jsx)(BV.b, {
            tier: VU,
            state: cU,
            progress: HU
          })]
        }), (0, Dp.jsx)(oV, {
          tier: VU,
          track: "free",
          reward: EU ? pU.free : null,
          tileState: sU,
          claiming: DU,
          ownedSuperGems: AU,
          hyperMark: null,
          final: aU,
          onClaim: KU
        })]
      })
    }));

    function yV(UU) {
      let {
        side: pU,
        fill: aU
      } = UU;
      return (0, Dp.jsx)("span", {
        className: Wa()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === pU,
          SeasonPassTrackRoadRight: "right" === pU,
          SeasonPassTrackRoadFilled: aU >= 1
        }),
        children: aU > 0 && aU < 1 && (0, Dp.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": aU
          }
        })
      })
    }

    function kV(UU, pU) {
      return UU ? null : "claimed" === pU ? "bolt" : "padlock"
    }

    function oV(UU) {
      let {
        tier: pU,
        track: aU,
        reward: EU,
        tileState: cU,
        claiming: XU,
        ownedSuperGems: dU,
        hyperMark: HU,
        final: sU,
        onClaim: DU
      } = UU;
      const {
        t: vU
      } = (0, hU.J)();
      return EU ? (0, Dp.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${aU}`,
        children: (0, Dp.jsx)(FV.g, {
          reward: EU,
          tileState: cU,
          track: aU,
          size: "large",
          onClaim: () => {
            DU({
              tier: pU,
              track: aU
            })
          },
          claiming: XU,
          hyperMark: HU,
          ownedSuperGems: dU,
          onPreview: () => {
            (0, IV.g)(EU, {
              tier: pU,
              track: aU
            })
          },
          children: sU && (0, Dp.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: vU("seasonPass:finalReward")
          })
        })
      }) : (0, Dp.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${aU}`
      })
    }
    var gV = aU(5467),
      mV = (aU(40528), aU(7928)),
      wV = aU(5915);

    function OV(UU, pU) {
      return null === UU ? {
        name: pU("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Ub(UU)
    }

    function Ub(UU) {
      var pU;
      return {
        name: null !== (pU = YA.b[UU].displayName) && void 0 !== pU ? pU : UU,
        previewUrl: (0, wV.e)(UU)
      }
    }

    function pb(UU) {
      let {
        className: pU,
        onBeforeOpen: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return (0, va.usePurchasesAllowed)() ? (0, Dp.jsxs)(Up.j, {
        className: pU,
        onClick: () => {
          null === aU || void 0 === aU || aU(), (0, ha.v)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, Dp.jsx)(Ep.d, {
          name: "gift"
        }), " ", EU("store:sendGift")]
      }) : null
    }

    function ab(UU, pU, aU) {
      let EU = null;
      return null !== aU && (EU = aU.unlocked[pU] ? 0 : UU.superGems - aU.superGems), {
        pack: UU.pack,
        earnedBy: (0, Dp.jsx)(Ga.j, {
          amount: UU.superGems
        }),
        toGo: EU
      }
    }

    function Eb(UU, pU) {
      (0, IV.e)((0, Dp.jsx)(cb, {
        prize: UU,
        accruing: pU
      }))
    }

    function cb(UU) {
      let {
        prize: {
          pack: pU,
          earnedBy: aU,
          toGo: cU,
          topPlaces: XU
        },
        accruing: dU
      } = UU;
      const {
        t: HU
      } = (0, hU.J)(), sU = null !== (0, BH.d)() && dU, DU = OV(pU, HU), vU = (0, EU.useMemo)((() => null === pU ? null : (0, zn.l)(pU)), [pU]), AU = Xb(HU, cU, sU);
      return (0, Dp.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Dp.jsx)(vK.c, {
          children: DU.name
        }), (0, Dp.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Dp.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: aU
          }), (0, Dp.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, Dp.jsx)(Ep.d, {
              name: "gift"
            }), HU("seasonPass:giftingTab")]
          })]
        }), (0, Dp.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== vU && (0, Dp.jsx)(IV.b, {
            outfit: vU
          }), null === vU && (0, Dp.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Dp.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== DU.previewUrl && (0, Dp.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: DU.previewUrl,
                alt: "",
                draggable: !1
              }), null === DU.previewUrl && (0, Dp.jsx)(Ep.d, {
                name: "crown"
              })]
            })
          })]
        }), null === pU && (0, Dp.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: HU(sU ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== pU && void 0 !== XU && (0, Dp.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, Dp.jsx)(Ln.c, {
            tier: YA.b[pU].tier
          }), HU(sU ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: XU
          })]
        }), null !== AU && (0, Dp.jsxs)("div", {
          className: Wa()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === cU
          }),
          children: [(0, Dp.jsx)(Ep.d, {
            name: 0 === cU ? "check" : "lock"
          }), AU]
        }), 0 !== cU && sU && (0, Dp.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, Dp.jsx)(pb, {
            onBeforeOpen: IV.d
          })
        })]
      })
    }

    function Xb(UU, pU, aU) {
      return null === pU ? null : 0 === pU ? UU("seasonPass:giftingUnlocked") : aU ? UU("seasonPass:giftingPreviewLocked", {
        superGems: pU.toLocaleString()
      }) : UU("seasonPass:seasonOver")
    }
    var db = aU(6271);

    function Hb(UU) {
      let {
        config: pU,
        own: aU,
        accruing: EU,
        endsAtMs: cU
      } = UU;
      const {
        t: XU,
        selectedLanguage: dU
      } = (0, hU.J)(), HU = (0, va.usePurchasesAllowed)(), sU = (0, db.g)(EU && HU), DU = cU + 1743e5;
      let vU = XU("seasonPass:giftingExplainerText");
      if (!EU && (0, bV.A)() < DU + 21e5) {
        const UU = (0, hU.g)(dU.code, "seasonPass:giftingOverResultsText", DU, {
          day: "numeric",
          month: "short"
        });
        vU = XU("seasonPass:giftingOverResultsText", {
          date: UU
        })
      } else EU || (vU = XU("seasonPass:giftingOverText"));
      return (0, Dp.jsxs)(la.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, Dp.jsxs)("div", {
          children: [(0, Dp.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, Dp.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: XU("seasonPass:giftingExplainerTitle")
            }), (0, Dp.jsx)(GK.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, Dp.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Dp.jsx)("li", {
                  children: XU(EU ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, Dp.jsx)("li", {
                  children: XU("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, Dp.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: vU
          })]
        }), (0, Dp.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [pU.tiers.map(((UU, pU) => (0, Dp.jsx)(sb, {
            prize: ab(UU, pU, aU),
            accruing: EU
          }, UU.pack))), (0, Dp.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), pU.topPacks.map(((UU, pU) => {
            let {
              pack: cU,
              places: dU
            } = UU;
            return (0, Dp.jsx)(sb, {
              prize: {
                pack: cU,
                earnedBy: XU("seasonPass:giftingTopPlaces", {
                  places: dU
                }),
                toGo: null !== aU && void 0 !== aU && aU.topPacksOwned[pU] ? 0 : null,
                topPlaces: dU
              },
              accruing: EU
            }, cU)
          })), (0, Dp.jsx)(sb, {
            prize: {
              pack: null,
              earnedBy: XU("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: EU
          })]
        }), EU && (0, Dp.jsx)(pb, {
          className: "SeasonGiftingExplainerCta"
        }), sU && (0, Dp.jsx)(db.c, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function sb(UU) {
      let {
        prize: pU,
        accruing: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)(), cU = OV(pU.pack, EU);
      return (0, Dp.jsxs)("button", {
        type: "button",
        className: Wa()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === pU.pack
        }),
        onClick: () => {
          Eb(pU, aU)
        },
        children: [(0, Dp.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== cU.previewUrl && (0, Dp.jsx)("img", {
            src: cU.previewUrl,
            alt: "",
            draggable: !1
          }), null === cU.previewUrl && (0, Dp.jsx)(Ep.d, {
            name: "crown"
          })]
        }), (0, Dp.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: cU.name
        }), (0, Dp.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: pU.earnedBy
        })]
      })
    }
    aU(40532);
    var hb = aU(5057),
      Db = aU(5456),
      vb = aU(3450);

    function Ab(UU) {
      var pU, aU;
      let {
        leaderboard: EU,
        config: cU,
        accruing: dU
      } = UU;
      const {
        t: HU
      } = (0, hU.J)(), sU = (0, mV.h)(EU), DU = (0, wV.e)((0, hb.i)(cU).pack), {
        userContext: vU
      } = (0, XU.d)(), AU = (0, hb.q)(cU.tiers, EU.own.superGems, vU.playerHasRank("developer"), !0 === EU.totalsForAll) ? EU.own.superGems : null, nU = cU.tiers.length, MU = void 0 !== EU.around && EU.around.length > 0 ? EU.around : null, KU = null !== MU && MU[0].rank > (null !== (pU = null === (aU = EU.entries.at(-1)) || void 0 === aU ? void 0 : aU.rank) && void 0 !== pU ? pU : 0) + 1;
      return (0, Dp.jsxs)(la.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, Dp.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: HU("seasonPass:giftingLeaderboard")
        }), 0 === EU.entries.length && (0, Dp.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: HU(dU ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), EU.entries.length > 0 && (0, Dp.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: EU.entries.map((UU => (0, Dp.jsx)(nb, {
            entry: UU,
            totalsForAll: !0 === EU.totalsForAll,
            config: cU,
            accruing: dU,
            topPackUrl: DU,
            lastTier: nU
          }, UU.player.name)))
        }), null !== MU && (0, Dp.jsxs)("div", {
          className: Wa()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === EU.totalsForAll
          }),
          children: [KU && (0, Dp.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, Dp.jsx)(Ep.d, {
              name: "ellipsis"
            })
          }), (0, Dp.jsx)("ol", {
            className: Wa()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !KU
            }),
            role: "list",
            children: MU.map((UU => (0, Dp.jsx)(nb, {
              entry: UU,
              totalsForAll: !0 === EU.totalsForAll,
              config: cU,
              accruing: dU,
              topPackUrl: DU,
              lastTier: nU
            }, UU.player.name)))
          })]
        }), null === MU && null !== sU && (0, Dp.jsxs)("div", {
          className: Wa()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === EU.totalsForAll
          }),
          children: ["number" === typeof sU && (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsx)("span", {
              className: "SeasonGiftingRank",
              children: sU.toLocaleString()
            }), (0, Dp.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: HU("seasonPass:giftingYou")
            })]
          }), "unnumbered" === sU && (0, Dp.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: HU("seasonPass:giftingYou")
          }), "unranked" === sU && (0, Dp.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: HU("seasonPass:giftingNotRanked", {
              places: Db.e.toLocaleString()
            })
          }), (0, Dp.jsx)(Vb, {
            superGems: AU,
            lastTier: nU
          })]
        })]
      })
    }

    function nb(UU) {
      let {
        entry: pU,
        totalsForAll: aU,
        config: EU,
        accruing: cU,
        topPackUrl: XU,
        lastTier: dU
      } = UU;
      const {
        t: HU
      } = (0, hU.J)();
      return (0, Dp.jsxs)("li", {
        className: Wa()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: pU.isOwn,
          SeasonGiftingRowTop: null !== pU.topPlace
        }),
        children: [(0, Dp.jsx)("span", {
          className: "SeasonGiftingRank",
          children: pU.rank.toLocaleString()
        }), (0, Dp.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Dp.jsx)(vb.g, {
            playerSocialPreview: {
              ...pU.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), aU && (0, Dp.jsx)(Kb, {
          topPlace: pU.topPlace,
          config: EU,
          accruing: cU
        }), !aU && (0, Dp.jsxs)(Dp.Fragment, {
          children: [1 === pU.topPlace && (0, Dp.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: HU("seasonPass:giftingWinsCharacter"),
            "aria-label": HU("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, Dp.jsx)(Ep.d, {
              name: "crown"
            })
          }), null !== pU.topPlace && null !== XU && (0, Dp.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: XU,
            alt: HU("seasonPass:giftingWinsCape"),
            title: HU("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, Dp.jsx)(Vb, {
          superGems: pU.superGems,
          lastTier: dU
        })]
      })
    }
    const Mb = {
      seasonGifting1GiftBot: "robot"
    };

    function Kb(UU) {
      let {
        topPlace: pU,
        config: aU,
        accruing: EU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)(), dU = (0, XU.d)().userContext.getOwnedCosmeticPacks();
      if (null === pU) return null;
      const HU = [];
      1 === pU && HU.push({
        key: "ultra",
        name: cU("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: cU("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const sU = [...aU.topPacks].sort(((UU, pU) => UU.places - pU.places));
      for (const {
          pack: XU,
          places: hU
        }
        of sU)
        if (pU <= hU) {
          var DU;
          const UU = Ub(XU);
          HU.push({
            key: XU,
            name: UU.name,
            previewUrl: UU.previewUrl,
            icon: null !== (DU = Mb[XU]) && void 0 !== DU ? DU : null,
            prize: {
              pack: XU,
              earnedBy: cU("seasonPass:giftingTopPlaces", {
                places: hU
              }),
              toGo: dU.includes(XU) ? 0 : null,
              topPlaces: hU
            }
          })
        } return (0, Dp.jsx)(Dp.Fragment, {
        children: HU.map((UU => {
          let {
            key: pU,
            name: aU,
            previewUrl: cU,
            icon: XU,
            prize: dU
          } = UU;
          return (0, Dp.jsxs)("button", {
            type: "button",
            className: Wa()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === XU
            }),
            title: aU,
            "aria-label": aU,
            onClick: () => {
              Eb(dU, EU)
            },
            children: [null !== XU && (0, Dp.jsx)(Ep.d, {
              name: XU
            }), null === XU && null !== cU && (0, Dp.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: cU,
              alt: "",
              draggable: !1
            })]
          }, pU)
        }))
      })
    }

    function Vb(UU) {
      let {
        superGems: pU,
        lastTier: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return null === pU ? (0, Dp.jsx)(GK.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: EU("seasonPass:giftingTotalsHidden", {
          tier: aU
        })
      }) : (0, Dp.jsx)(Ga.j, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: pU
      })
    }

    function bb(UU) {
      var pU, aU;
      let {
        config: cU,
        own: XU,
        accruing: dU
      } = UU;
      const {
        t: HU
      } = (0, hU.J)(), sU = null !== (pU = null === XU || void 0 === XU ? void 0 : XU.superGems) && void 0 !== pU ? pU : 0, DU = null !== (aU = null === XU || void 0 === XU ? void 0 : XU.unlocked) && void 0 !== aU ? aU : [], vU = cU.tiers[cU.tiers.length - 1], AU = null !== XU && DU.every(Boolean), nU = Math.min((0, hb.e)(cU.tiers, sU), cU.tiers.length - 1);
      return (0, Dp.jsxs)(la.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, Dp.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, Dp.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: HU("seasonPass:giftingYourGifts")
          }), AU && dU && (0, Dp.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: HU("seasonPass:giftingAllUnlocked")
          }), !dU && (0, Dp.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: HU("seasonPass:seasonOver")
          })]
        }), null !== XU && (0, Dp.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": HU("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": vU.superGems,
          "aria-valuenow": Math.min(sU, vU.superGems),
          "aria-valuetext": HU("seasonPass:giftingTotalA11y", {
            superGems: sU.toLocaleString()
          })
        }), (0, Dp.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: cU.tiers.map(((UU, pU) => {
            const aU = Ub(UU.pack),
              hU = (0, mV.d)(cU.tiers, pU, sU);
            return (0, Dp.jsxs)(EU.Fragment, {
              children: [(0, Dp.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, Dp.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * hU + "%"
                  }
                }), null !== XU && pU === nU && (0, Dp.jsx)(la.e, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": hU
                  },
                  children: (0, Dp.jsx)(Ga.j, {
                    amount: sU
                  })
                })]
              }), (0, Dp.jsxs)("button", {
                type: "button",
                className: Wa()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: DU[pU]
                }),
                onClick: () => {
                  Eb(ab(UU, pU, XU), dU)
                },
                children: [(0, Dp.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, Dp.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: HU("seasonPass:previewTier", {
                      tier: pU + 1
                    })
                  }), null !== aU.previewUrl && (0, Dp.jsx)("img", {
                    src: aU.previewUrl,
                    alt: "",
                    draggable: !1
                  }), DU[pU] && (0, Dp.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: HU("seasonPass:giftingUnlocked"),
                    children: (0, Dp.jsx)(Ep.d, {
                      name: "check"
                    })
                  })]
                }), (0, Dp.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: aU.name
                }), (0, Dp.jsx)(Ga.j, {
                  className: "SeasonGiftingRoadAmount",
                  amount: UU.superGems
                })]
              })]
            }, UU.pack)
          }))
        })]
      })
    }

    function Cb(UU) {
      let {
        message: pU,
        onRetry: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return (0, Dp.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, Dp.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: pU
        }), (0, Dp.jsx)(Up.c, {
          className: "SeasonPassScreenRetry",
          onClick: aU,
          children: EU("seasonPass:retry")
        })]
      })
    }
    var rb = aU(7935);

    function Tb(UU) {
      let {
        seasonId: pU,
        config: aU,
        accruing: EU,
        endsAtMs: cU
      } = UU;
      const {
        t: dU
      } = (0, hU.J)(), {
        state: HU,
        retry: sU
      } = (0, rb.b)(pU, !0), DU = (0, XU.d)().userContext.getOwnedCosmeticPacks(), vU = "loaded" === HU.status ? {
        superGems: HU.leaderboard.own.superGems,
        unlocked: (0, mV.k)(aU.tiers, HU.leaderboard.own.superGems, DU),
        topPacksOwned: aU.topPacks.map((UU => {
          let {
            pack: pU
          } = UU;
          return DU.includes(pU)
        }))
      } : null;
      return (0, Dp.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, Dp.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === HU.status && (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsx)(bb, {
              config: aU,
              own: null,
              accruing: EU
            }), (0, Dp.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, Dp.jsx)(dp.c, {})
            })]
          }), "error" === HU.status && (0, Dp.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Dp.jsx)(Cb, {
              message: dU("seasonPass:errorLoadGifting"),
              onRetry: sU
            })
          }), "loaded" === HU.status && null !== vU && (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsx)(bb, {
              config: aU,
              own: vU,
              accruing: EU
            }), (0, Dp.jsx)(Ab, {
              leaderboard: HU.leaderboard,
              config: aU,
              accruing: EU
            })]
          })]
        }), (0, Dp.jsx)(Hb, {
          config: aU,
          own: vU,
          accruing: EU,
          endsAtMs: cU
        })]
      })
    }
    var fb = aU(11328);

    function Wb(UU) {
      let {
        show: pU
      } = UU;
      const {
        keys: aU,
        shownKey: EU
      } = GV(pU);
      return (0, Dp.jsx)(Dp.Fragment, {
        children: aU.map((UU => (0, Dp.jsx)(qb, {
          show: UU === EU
        }, UU)))
      })
    }

    function qb(UU) {
      let {
        show: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), cU = (0, BH.g)();
      (0, EU.useEffect)((() => pU ? IV.d : void 0), [pU]);
      const [dU, HU] = (0, MV.e)(pU, (UU => {
        (0, LU.reportAnalyticsClick)({
          id: "season_pass.open",
          value: UU
        })
      })), {
        userContext: sU
      } = (0, XU.d)(), DU = "loaded" === cU.status ? cU.view : "noSeason" === cU.status ? null : TV(sU.getPlayerRanks().includes("hyper"));
      return (0, Dp.jsxs)(OU.c, {
        className: "SeasonPassScreen",
        style: pU ? void 0 : LV,
        bleed: !0,
        children: [null === DU && "loading" === cU.status && (0, Dp.jsx)(dp.c, {}), null === DU && "error" === cU.status && (0, Dp.jsx)(lb, {}), "noSeason" === cU.status && (0, Dp.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Dp.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, zn.g)(aU)
          })
        }), null !== DU && (0, Dp.jsx)(Fb, {
          show: pU,
          view: DU,
          claimingKeys: "loaded" === cU.status ? cU.claimingKeys : Rb,
          loadFailed: "error" === cU.status,
          tab: dU,
          onTabChange: HU
        })]
      })
    }

    function lb() {
      const {
        t: UU
      } = (0, hU.J)();
      return (0, Dp.jsx)(Cb, {
        message: UU("seasonPass:errorLoad"),
        onRetry: () => {
          BH.b.retry()
        }
      })
    }
    const Rb = new Set;

    function Fb(UU) {
      let {
        show: pU,
        view: aU,
        claimingKeys: cU,
        loadFailed: XU,
        tab: dU,
        onTabChange: HU
      } = UU;
      const {
        t: sU
      } = (0, hU.J)(), DU = aU.config.gifting, vU = null !== DU && "gifting" === dU, AU = (0, KV.i)(aU), nU = cU.size > 0, MU = (0, gV.w)(), KU = (0, EU.useRef)({
        view: aU,
        itemsEnabled: MU
      });
      KU.current = {
        view: aU,
        itemsEnabled: MU
      };
      const VU = (0, EU.useCallback)((UU => {
          const {
            view: pU,
            itemsEnabled: aU
          } = KU.current, EU = (0, nV.f)(pU.config, UU);
          null !== EU && (0, KV.s)(EU, pU, aU) ? (0, IV.g)(EU, UU) : Pb(UU)
        }), []),
        {
          body: bU,
          pageTabs: CU
        } = (0, EU.useContext)(wU.g);
      (0, fb.h)(bU, pU && null !== DU && CU, (UU => {
        HU(1 === UU ? "gifting" : "pass")
      }));
      const {
        keys: rU,
        shownKey: TU
      } = GV(!vU && !XU);
      return (0, Dp.jsxs)("div", {
        className: Wa()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: vU,
          SeasonPassScreenPlaceholder: aU.placeholder
        }),
        children: [(0, Dp.jsx)(RV, {
          view: aU,
          claiming: nU
        }), pU && null !== DU && !CU && (0, Dp.jsx)(Rv.c, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: sU("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: sU("seasonPass:giftingTab")
          }],
          value: dU,
          ariaLabel: sU("seasonPass:title"),
          onChange: HU,
          swipeable: !0
        }), vU && (0, Dp.jsx)(Tb, {
          seasonId: aU.state.seasonId,
          config: DU,
          accruing: (0, KV.r)(aU),
          endsAtMs: aU.config.endsAtMs
        }, aU.state.seasonId), !vU && XU && (0, Dp.jsx)(lb, {}), rU.map((UU => {
          const XU = !pU || UU !== TU;
          return (0, Dp.jsxs)(EU.Fragment, {
            children: [(0, Dp.jsx)(eV, {
              view: aU,
              claimingKeys: cU,
              hyperWaitingCount: AU,
              onClaim: VU,
              hidden: XU
            }), (0, Dp.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: XU ? LV : void 0,
              children: [(0, Dp.jsx)(lV, {
                count: aU.claimable.length,
                claiming: nU
              }), (0, Dp.jsx)(ZV.b, {
                waitingCount: AU,
                hasHyperRank: aU.state.hasHyperRank,
                accruing: (0, KV.r)(aU)
              })]
            })]
          }, UU)
        }))]
      })
    }

    function Pb(UU) {
      BH.b.claim(UU).catch((UU => {
        console.error("Failed to claim season pass reward", UU)
      }))
    }
    var Ib = aU(5553);

    function Zb() {
      return (0, Dp.jsx)(Ib.d, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var xb = aU(1666);

    function zb(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return aU => (0, Dp.jsxs)(Dp.Fragment, {
        children: [(0, Dp.jsx)("span", {
          className: aU,
          children: UU
        }), pU]
      })
    }

    function Bb(UU) {
      return (0, KU.u)((0, KU.C)(UU))
    }

    function ub() {
      const {
        t: UU
      } = (0, hU.J)(), {
        gameState: pU
      } = (0, nU.o)(["gameState"]), aU = (0, BH.h)(), EU = vA(), cU = !!(0, HU.h)("canCustomiseChar"), XU = (0, MA.b)(), dU = "inGame" === pU, DU = UU => () => {
        MU.d.openPage(UU)
      }, vU = [{
        key: Bb(bU.t.SETTINGS),
        page: bU.t.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: UU("general:settings"),
        name: zb(UU("general:settings")),
        open: DU(bU.t.SETTINGS),
        Shown: null
      }];
      if (dU && !cU || vU.push({
          key: Bb(bU.t.CUSTOMISATION),
          page: bU.t.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: UU("general:customize"),
          name: zb(UU("general:customize")),
          open: DU(bU.t.CUSTOMISATION),
          Shown: null
        }), sU.featureFlags.useSocialFeatures && vU.push({
          key: Bb(bU.t.SOCIAL),
          page: bU.t.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: UU("socialBar:social"),
          name: zb(UU("socialBar:social"), (0, Dp.jsx)(ZA.c, {})),
          open: () => {
            (0, LU.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), MU.d.openPage(bU.t.SOCIAL)
          },
          Shown: null
        }), aU) {
        const pU = null !== aU.gifting;
        vU.push({
          key: Bb(bU.t.SEASON_PASS),
          page: bU.t.SEASON_PASS,
          seasonPassTab: pU ? "pass" : null,
          icon: "ticket-perforated",
          title: UU("seasonPass:title"),
          name: zb(UU("seasonPass:title")),
          open: () => {
            (0, MV.c)("menuTab")
          },
          Shown: null
        }), pU && vU.push({
          key: `${Bb(bU.t.SEASON_PASS)}_gifting`,
          page: bU.t.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: UU("seasonPass:giftingTab"),
          name: zb(UU("seasonPass:giftingTab")),
          open: () => {
            (0, MV.c)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (Bv) {
        const {
          Label: UU,
          Shown: pU
        } = Bv;
        vU.push({
          key: Bb(bU.H),
          page: bU.H,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: pU => (0, Dp.jsx)(UU, {
            nameClassName: pU
          }),
          open: DU(bU.H),
          Shown: pU
        })
      }
      return EU.shown && vU.push({
        key: Bb(bU.t.COSMETIC_SHOP),
        page: bU.t.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: UU("store:title"),
        name: zb(UU("store:title"), (0, Dp.jsx)(AA, {
          badge: EU.badge
        })),
        open: DU(bU.t.COSMETIC_SHOP),
        Shown: null
      }), XU && vU.push({
        key: Bb(bU.t.LOBBY_LEADERBOARD),
        page: bU.t.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: nA.i.icon,
        title: UU("general:lobby"),
        name: zb(UU("general:lobby")),
        open: nA.i.open,
        Shown: null
      }), vU
    }

    function Yb(UU) {
      let {
        entry: pU,
        children: aU
      } = UU;
      const {
        Shown: EU
      } = pU;
      return null === EU ? (0, Dp.jsx)(Dp.Fragment, {
        children: aU
      }) : (0, Dp.jsx)(EU, {
        children: aU
      })
    }

    function Nb(UU, pU, aU) {
      return UU.page === pU && (null === UU.seasonPassTab || UU.seasonPassTab === aU)
    }
    var Lb = aU(1473);
    const Gb = ["full", "named", "compact", "icons"];

    function Sb(UU, pU) {
      (0, EU.useLayoutEffect)((() => {
        if (!UU || !pU) return;
        const aU = UU.parentElement,
          EU = () => pU.offsetWidth <= UU.clientWidth + 1,
          cU = new ResizeObserver((() => {
            var UU;
            if ((0, Lb.v)(window.innerWidth, window.innerHeight)) return void(aU.dataset.pageTabs = "dropdown");
            let pU = Gb.indexOf(null !== (UU = aU.dataset.pageTabs) && void 0 !== UU ? UU : "");
            if (-1 === pU && (pU = void 0 === aU.dataset.pageTabs ? 0 : Gb.length - 1, aU.dataset.pageTabs = Gb[pU]), EU()) {
              for (; pU > 0; pU--)
                if (aU.dataset.pageTabs = Gb[pU - 1], !EU()) return void(aU.dataset.pageTabs = Gb[pU])
            } else {
              for (pU++; pU < Gb.length; pU++)
                if (aU.dataset.pageTabs = Gb[pU], EU()) return;
              aU.dataset.pageTabs = "dropdown"
            }
          }));
        cU.observe(aU), cU.observe(UU), cU.observe(pU);
        for (const pU of aU.children)
          if (pU !== UU) {
            cU.observe(pU);
            for (const UU of pU.children) cU.observe(UU)
          } return () => {
          cU.disconnect(), delete aU.dataset.pageTabs
        }
      }), [UU, pU])
    }

    function ib(UU) {
      var pU;
      let {
        entry: aU,
        open: EU,
        joined: cU,
        inGame: XU
      } = UU;
      const dU = {
          ...XU ? {
            role: "button"
          } : (0, Up.bb)({
            focusOnClick: !1
          }),
          ...xb.e
        },
        HU = (0, ID.f)((UU => {
          (0, Up.X)(UU.currentTarget), EU || aU.open()
        }), "pointerup");
      return (0, Dp.jsxs)("div", {
        ...dU,
        ...(0, LU.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: aU.key
        }, EU),
        onPointerDown: UU => {
          dU.onPointerDown(UU), HU.onPointerDown(UU)
        },
        onPointerUp: UU => {
          dU.onPointerUp(UU), HU.onPointerUp(UU)
        },
        onClick: HU.onClick,
        title: null !== (pU = aU.title) && void 0 !== pU ? pU : void 0,
        "aria-current": EU ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": EU ? "true" : void 0,
        className: Wa()("MenuPageTab", {
          MenuPageTabOpen: EU,
          MenuPageTabJoined: cU
        }),
        children: [(0, Dp.jsx)(Ep.d, {
          name: aU.icon,
          fixedWidth: !0
        }), aU.name("MenuPageTabName")]
      })
    }

    function jb(UU) {
      let {
        page: pU
      } = UU;
      const {
        t: aU
      } = (0, hU.J)(), {
        gameState: cU
      } = (0, nU.o)(["gameState"]), XU = ub(), dU = (0, MV.f)(), [HU, sU] = (0, EU.useState)(null), [DU, vU] = (0, EU.useState)(null);
      Sb(HU, DU);
      const AU = "inGame" === cU;
      return (0, Dp.jsx)("div", {
        ref: sU,
        className: "MenuPageTabs",
        children: (0, Dp.jsx)("div", {
          ref: vU,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": aU("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: XU.map(((UU, aU) => (0, Dp.jsx)(Yb, {
            entry: UU,
            children: (0, Dp.jsx)(ib, {
              entry: UU,
              open: Nb(UU, pU, dU),
              joined: aU > 0 && XU[aU - 1].page === UU.page,
              inGame: AU
            })
          }, UU.key)))
        })
      })
    }
    var eb = aU(2231);

    function Qb(UU) {
      let {
        entryKey: pU,
        onCount: aU
      } = UU;
      return (0, EU.useEffect)((() => (aU(pU, 1), () => {
        aU(pU, -1)
      })), [pU, aU]), null
    }

    function tb(UU) {
      let {
        entry: pU,
        onTouchPick: aU
      } = UU;
      const EU = (0, ID.f)((() => {
        aU(pU)
      }), "pointerup");
      return (0, Dp.jsxs)("div", {
        ...xb.e,
        onPointerDown: UU => {
          xb.e.onPointerDown(UU), EU.onPointerDown(UU)
        },
        onPointerUp: UU => {
          xb.e.onPointerUp(UU), EU.onPointerUp(UU)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, Dp.jsx)(Ep.d, {
          name: pU.icon,
          fixedWidth: !0
        }), pU.name("MenuPageTabsDropdownRowName")]
      })
    }

    function Jb(UU) {
      var pU, aU;
      let {
        page: cU
      } = UU;
      const {
        t: XU
      } = (0, hU.J)(), {
        gameState: dU
      } = (0, nU.o)(["gameState"]), HU = ub(), sU = (0, MV.f)(), DU = (0, EU.useRef)(null), [vU, AU] = (0, EU.useState)((() => new Map)), MU = (0, EU.useCallback)(((UU, pU) => {
        AU((aU => {
          var EU;
          return new Map(aU).set(UU, (null !== (EU = aU.get(UU)) && void 0 !== EU ? EU : 0) + pU)
        }))
      }), []);
      (0, EU.useEffect)((() => {
        const UU = DU.current;
        return (0, eb.e)((() => (0, eb.u)() && (0, bE.h)(UU)))
      }), []), (0, EU.useEffect)((() => {
        const UU = DU.current,
          pU = new ResizeObserver((pU => {
            let [aU] = pU;
            0 === aU.contentRect.height && (0, bE.h)(UU)
          }));
        return pU.observe(UU), () => {
          pU.disconnect()
        }
      }), []);
      const KU = HU.filter((UU => null !== UU.Shown)),
        VU = HU.filter((UU => {
          var pU;
          return null === UU.Shown || (null !== (pU = vU.get(UU.key)) && void 0 !== pU ? pU : 0) > 0
        })),
        bU = HU.find((UU => Nb(UU, cU, sU))),
        CU = UU => {
          UU !== bU && ((0, LU.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: UU.key
          }), UU.open())
        },
        rU = UU => {
          (0, bE.h)(DU.current), CU(UU)
        };
      return (0, Dp.jsxs)("div", {
        ref: DU,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: UU => {
          (0, Up.X)(UU.currentTarget)
        },
        children: [KU.map((UU => (0, Dp.jsx)(Yb, {
          entry: UU,
          children: (0, Dp.jsx)(Qb, {
            entryKey: UU.key,
            onCount: MU
          })
        }, UU.key))), (0, Dp.jsx)(bE.d, {
          options: VU.map((UU => ({
            value: UU.key,
            label: (0, Dp.jsx)(tb, {
              entry: UU,
              onTouchPick: rU
            })
          }))),
          value: null !== (pU = null === bU || void 0 === bU ? void 0 : bU.key) && void 0 !== pU ? pU : "",
          label: (0, Dp.jsxs)(Dp.Fragment, {
            children: [(0, Dp.jsx)(Ep.d, {
              name: null !== (aU = null === bU || void 0 === bU ? void 0 : bU.icon) && void 0 !== aU ? aU : "layer-group",
              fixedWidth: !0
            }), (0, Dp.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === bU || void 0 === bU ? void 0 : bU.name("MenuPageTabsDropdownName"), void 0 === bU && (0, Dp.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: XU("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== dU,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: UU => {
            const pU = VU.find((pU => pU.key === UU.value));
            CU(pU)
          }
        })]
      })
    }
    var yb = aU(40535),
      kb = aU(4954),
      ob = aU(40537),
      gb = aU(40545),
      mb = aU(40550),
      wb = aU(1441);
    const Ob = (0, EU.lazy)((() => Promise.all([aU.e(149), aU.e(272), aU.e(273), aU.e(151)]).then((() => aU(43497))).then((UU => ({
      default: UU.CodeEditor
    })))));

    function UC() {
      MU.d.openPage(bU.t.WORLD_CODE)
    }

    function pC() {
      null === MU.d.topDialog() ? MU.d.close() : MU.d.closePage(bU.t.WORLD_CODE)
    }
    const aC = (0, EU.memo)((function(UU) {
        let {
          show: pU
        } = UU;
        const {
          gameState: aU
        } = (0, nU.o)(["gameState"]);
        return "inGame" === aU && (0, Dp.jsx)(EU.Suspense, {
          fallback: null,
          children: (0, Dp.jsx)(Ob, {
            show: pU,
            onOpen: UC,
            onClose: pC,
            isLobbyCode: !0
          })
        })
      })),
      EC = (0, xv.c)() ? (0, EU.lazy)((() => Promise.all([aU.e(322), aU.e(317), aU.e(320), aU.e(324), aU.e(356), aU.e(357)]).then((() => aU(45559))))) : null,
      cC = (0, EU.memo)((function() {
        const {
          t: UU
        } = (0, hU.J)(), {
          gameState: pU,
          crosshairGameView: aU,
          everythingMenuOverLoadingScreen: XU,
          worldPanelHud: dU
        } = (0, nU.o)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), HU = (0, yb.d)("legacyNavigationBar"), sU = (0, MU.n)(), DU = (0, wb.e)(sU), vU = (0, KU.B)(DU), AU = (0, KU.r)(DU), VU = (0, KU.q)(sU), CU = (0, KU.h)(sU), TU = "inGame" === pU, fU = (0, va.usePurchasesAllowed)(), [WU, qU] = (0, EU.useState)(null), lU = (0, EU.useRef)(null), RU = (0, KU.m)(sU, bU.t.CUSTOMISATION);
        (0, EU.useEffect)((() => {
          RU && (0, LU.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, kb.g)()
          })
        }), [RU]), (0, EU.useEffect)((() => {
          !CU && nU.e.get("everythingMenuOverLoadingScreen") && nU.e.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [CU]);
        const FU = vU === bU.t.SHOP,
          PU = (0, EU.useRef)(null),
          IU = (0, EU.useCallback)((() => null !== PU.current && (0, xK.h)(PU.current)), []);
        (0, EU.useEffect)((() => MU.d.registerStepBack(IU)), [IU]);
        const ZU = CU && !aU && null === (0, KU.J)(sU),
          xU = YK(ZU && vU !== bU.t.COSMETIC_SHOP && vU !== bU.t.WORLD_CODE),
          zU = !TU,
          BU = ZU && zU;
        let uU = zU || vU === bU.H ? "1" : "0.85";
        null !== dU && (uU = "0"), (0, EU.useLayoutEffect)((() => {
          if (BU) return nU.e.set({
            menuCoversPage: !0
          }), () => {
            nU.e.set({
              menuCoversPage: !1
            })
          }
        }), [BU]), (0, gb.b)("EverythingMenuShown", ZU), (0, gb.b)("EverythingMenuCoversPage", BU);
        const YU = (0, EU.useRef)(null),
          NU = ZU && TU;
        (0, ob.c)(YU, NU && AU, ".PauseMenuLeave", "leave"), (0, ob.c)(YU, NU, ".EverythingMenuBody", "menu");
        const GU = null !== vU && !FU,
          SU = GU && vU !== bU.t.WORLD_CODE && HU,
          [iU, jU] = (0, EU.useState)(null),
          [eU, QU] = (0, EU.useState)(null),
          tU = (0, EU.useMemo)((() => ({
            page: iU,
            tabs: eU,
            body: PU,
            pageTabs: SU
          })), [iU, eU, SU]),
          [JU, yU] = (0, EU.useState)(0),
          kU = JU > 0;
        (0, ob.c)(YU, NU && GU, kU ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const oU = (0, Dp.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: QU
          }),
          gU = (0, Dp.jsx)("div", {
            className: Wa()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== WU,
              EverythingMenuCloseButtonInBar: GU
            }),
            "data-click-sound": "on",
            onClick: () => {
              MU.d.closeTop()
            },
            children: (0, Dp.jsx)(Up.f, {
              className: "EverythingMenuCloseButton",
              padBack: null === WU
            })
          });
        return (0, Dp.jsx)(GH.c, {
          showing: CU,
          globallyUniqueKey: Hd.e,
          alwaysMountChildren: !0,
          keepsMovement: FU,
          doGameplayStartStopOnShow: TU && vU !== bU.t.WORLD_CODE,
          children: (0, Dp.jsx)(iH.d, {
            className: Wa()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: XU,
              EverythingMenuWorldTouchControl: "touchControls" === dU
            }),
            show: ZU,
            children: (0, Dp.jsx)(SH.e, {
              close: () => {
                MU.d.back()
              },
              escDoesExit: vU !== bU.t.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== WU ? Uv : void 0,
              closeOnPressBackground: av,
              children: (0, Dp.jsxs)("div", {
                className: Wa()("EverythingMenu", {
                  EverythingMenuWithBar: GU && !kU,
                  EverythingMenuWithAd: xU.shown
                }),
                ref: YU,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": uU
                },
                children: [(null !== vU && !GU || AU && !TU) && null === WU && gU, null !== vU && null !== WU && (0, cU.createPortal)(gU, WU), (0, Dp.jsx)("div", {
                  ref: PU,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, Dp.jsx)(wU.g.Provider, {
                    value: tU,
                    children: (0, Dp.jsxs)(wU.e.Provider, {
                      value: yU,
                      children: [(VU || TU) && (0, Dp.jsx)(BA, {
                        open: VU,
                        show: AU
                      }), (0, Dp.jsx)(qH, {
                        show: vU === bU.t.SETTINGS
                      }), (0, Dp.jsx)(LH, {
                        show: vU === bU.t.CUSTOMISATION
                      }), (0, Dp.jsx)(KD.Provider, {
                        value: qU,
                        children: (0, Dp.jsx)(EU.Suspense, {
                          fallback: null,
                          children: (0, Dp.jsx)(Cv, {
                            show: FU
                          })
                        })
                      }), (0, Dp.jsx)(Iv, {
                        show: vU === bU.t.LOBBY_LEADERBOARD
                      }), fU && (0, Dp.jsx)(ZK, {
                        show: vU === bU.t.COSMETIC_SHOP
                      }), !fU && (0, Dp.jsx)(HK, {
                        show: vU === bU.t.COSMETIC_SHOP
                      }), (0, Dp.jsx)(vV, {
                        show: vU === bU.t.SOCIAL
                      }), (0, Dp.jsx)(Wb, {
                        show: vU === bU.t.SEASON_PASS
                      }), (0, Dp.jsx)(aC, {
                        show: vU === bU.t.WORLD_CODE
                      }), EC && vU === bU.H && (0, Dp.jsx)(EU.Suspense, {
                        fallback: (0, Dp.jsx)(cp.b, {}),
                        children: (0, Dp.jsx)(EC, {})
                      })]
                    })
                  })
                }), GU && (0, Dp.jsxs)("div", {
                  className: Wa()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: kU,
                    EverythingMenuBarWithPageTabs: SU
                  }),
                  "data-taps-while-playing": "touchControls" === dU ? "" : void 0,
                  children: [(0, Dp.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!kU && (0, Dp.jsx)(Yv.g, {
                      place: "bar"
                    }), SU && (0, Dp.jsx)(Jb, {
                      page: vU
                    }), SU && oU, (0, Dp.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: jU
                    })]
                  }), !SU && oU, SU && (0, Dp.jsx)(jb, {
                    page: vU
                  }), (0, Dp.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!TU && (0, rU.isDiscordClient)() && (0, Dp.jsx)(Up.K, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, Oa.r)()
                      },
                      children: UU("settingsMenu:exitGame")
                    }), fU && (0, Dp.jsx)(Zb, {}), null === WU && gU]
                  })]
                }), (0, Dp.jsx)(EU.Suspense, {
                  fallback: null,
                  children: (0, Dp.jsx)(mb.c, {})
                }), (xU.mountsAd || xU.shown) && (0, Dp.jsx)(iH.d, {
                  ref: lU,
                  className: Wa()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: FU
                  }),
                  show: xU.shown,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: xU.mountsAd && (0, Dp.jsx)(zK.e, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: lU
                    },
                    showing: xU.shown,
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
  40451: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      g: () => DU
    });
    const EU = aU.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      cU = aU.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      XU = aU.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      dU = aU.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      HU = aU.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      sU = new Map([
        [2100, EU],
        [5250, XU],
        [11e3, dU],
        [22e3, HU]
      ]);

    function hU(UU) {
      return sU.get(UU)
    }
    const DU = cU
  },
  40333: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      d: () => dU,
      f: () => HU,
      i: () => XU
    });
    var EU = aU(153),
      cU = aU(40338);

    function XU(UU) {
      return Object.entries(UU).sort(((UU, pU) => pU[1] - UU[1]))
    }

    function dU(UU, pU) {
      var aU, EU;
      return null !== (aU = null === pU || void 0 === pU || null === (EU = pU[UU]) || void 0 === EU ? void 0 : EU.icon) && void 0 !== aU ? aU : `${UU} Enchantment`
    }

    function HU(UU, pU) {
      var aU;
      return `${UU}\xa0${null!==(aU=(0,EU.B)(pU))&&void 0!==aU?aU:pU}`
    }

    function sU(UU, pU, aU) {
      const sU = XU(pU),
        hU = (0, EU.pb)(UU);
      hU.push(UU ? "\n\n" : "\n");
      for (const [EU, cU] of sU) hU.push({
        icon: dU(EU, aU),
        style: {
          fontSize: "1.5rem"
        }
      }), hU.push({
        str: `${HU(EU,cU)}\n`
      });
      hU.push({
        str: "\n"
      });
      for (const [EU, XU] of sU) {
        var DU, vU;
        const UU = dU(EU, aU),
          pU = null !== (DU = null === aU || void 0 === aU || null === (vU = aU[EU]) || void 0 === vU ? void 0 : vU.description) && void 0 !== DU ? DU : (0, cU.i)(EU);
        hU.push({
          icon: UU,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), hU.push({
          str: pU,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), hU.push({
          str: "\n"
        })
      }
      return hU
    }
  },
  40409: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => AU,
      g: () => nU,
      j: () => vU,
      m: () => CU,
      p: () => KU,
      s: () => MU,
      t: () => bU,
      w: () => rU
    });
    var EU = aU(438),
      cU = aU(789),
      XU = aU(3791),
      dU = aU(5911),
      HU = aU(40413),
      sU = aU(7266);
    const hU = 420,
      DU = 200,
      vU = 120,
      AU = .146,
      nU = 16;

    function MU(UU, pU) {
      const aU = (UU - 2 * nU) / sU.b,
        EU = Math.floor(Math.min(pU, hU, aU));
      return EU >= DU ? EU : 0
    }

    function KU(UU, pU) {
      const aU = UU.slice(-EU.b.length),
        cU = new Uint32Array(EU.b.length);
      for (let dU = 0; dU < EU.b.length; dU++) {
        var XU;
        const UU = null !== (XU = aU[dU]) && void 0 !== XU ? XU : null,
          EU = null === UU ? void 0 : pU(UU.name);
        void 0 !== EU && (cU[dU] = EU | TU(UU) << 16)
      }
      return cU
    }
    const VU = 15;

    function bU(UU, pU, aU) {
      return aU || !UU && !pU ? "still" : UU && pU ? "glint_animated" : UU ? "glint" : "animated"
    }

    function CU(UU) {
      return UU.some((UU => UU >>> 16 > 0))
    }

    function rU(UU) {
      const pU = void 0 !== UU.pet && null !== (0, HU.k)(UU.pet),
        aU = void 0 !== UU.aura && null !== (0, HU.h)(UU.aura);
      return !(!pU && !aU) || cU.o.some((pU => {
        var aU, EU;
        const cU = UU[pU],
          HU = void 0 === cU || null === (aU = (0, XU.k)(pU, cU)) || void 0 === aU ? void 0 : aU.attachments;
        return null !== (EU = null === HU || void 0 === HU ? void 0 : HU.some((UU => {
          var pU;
          return void 0 !== UU.animation || void 0 !== (0, dU.e)(null !== (pU = UU.texture) && void 0 !== pU ? pU : UU.modelGlb)
        }))) && void 0 !== EU && EU
      }))
    }

    function TU(UU) {
      var pU, aU;
      const EU = null === UU || void 0 === UU || null === (pU = UU.attributes) || void 0 === pU || null === (aU = pU.customAttributes) || void 0 === aU ? void 0 : aU.enchantmentTier,
        cU = "string" === typeof EU ? /^Tier ([1-5])$/.exec(EU) : null;
      return null === cU ? 0 : Number(cU[1])
    }
  },
  40345: (UU, pU, aU) => {
    aU.d(pU, {
      D: () => VU,
      b: () => MU,
      d: () => lU,
      e: () => WU,
      i: () => vU,
      k: () => AU,
      o: () => qU,
      q: () => KU,
      u: () => bU,
      y: () => fU,
      z: () => nU
    });
    var EU = aU(438),
      cU = aU(467),
      XU = aU(455),
      dU = aU(153),
      HU = aU(4807),
      sU = aU(40350),
      hU = aU(5405),
      DU = aU(40333);

    function vU(UU, pU) {
      var aU;
      let {
        player: EU,
        chestOrCreative: cU
      } = UU;
      var XU;
      return pU < EU.length ? null !== (XU = EU[pU]) && void 0 !== XU ? XU : null : null !== (aU = cU[pU - EU.length]) && void 0 !== aU ? aU : null
    }

    function AU(UU, pU) {
      return UU.creative && !UU.chest && pU >= UU.player.length
    }

    function nU(UU, pU) {
      var aU, cU;
      const XU = UU.player.length;
      if (pU >= XU || !UU.chest) return [0, XU - EU.b.length];
      const [dU, HU] = null !== (aU = null === (cU = (0, sU.b)(UU.chest.type)) || void 0 === cU ? void 0 : cU.quickMoveRange) && void 0 !== aU ? aU : [0, UU.chest.numSlots];
      return [XU + dU, XU + HU]
    }

    function MU(UU) {
      var pU;
      return null !== (pU = UU.amount) && void 0 !== pU ? pU : 0
    }

    function KU(UU) {
      return 0 === UU.button || void 0 === UU.button
    }

    function VU(UU) {
      return !!UU.shiftKey
    }

    function bU(UU) {
      return "touches" in UU || "touch" === UU.pointerType || "pen" === UU.pointerType
    }

    function CU(UU, pU) {
      var aU;
      if (void 0 === UU || null !== (aU = pU.customAttributes) && void 0 !== aU && aU.author) return UU;
      const EU = (0, cU.Fc)(UU);
      return EU.every((UU => "string" === typeof UU)) ? UU : EU.map((UU => "string" === typeof UU ? UU : {
        icon: UU.icon,
        style: {
          fontSize: "1.5em"
        }
      }))
    }
    const rU = new Set,
      TU = 50;

    function fU(UU, pU) {
      var aU;
      const EU = null === (aU = UU[pU]) || void 0 === aU ? void 0 : aU.displayName;
      return (0, XU.I)(EU) ? "string" !== typeof pU ? "" : (!rU.has(pU) && rU.size < TU && (rU.add(pU), console.warn(`No item called "${pU}", so its hover shows the name as given`)), pU) : EU
    }

    function WU(UU, pU, aU) {
      var EU, cU, sU, vU, AU, nU, MU, KU, VU, bU, rU, TU, WU, qU;
      const lU = UU.attributes,
        RU = null !== (EU = null === (cU = pU[UU.name]) || void 0 === cU ? void 0 : cU.rootName) && void 0 !== EU ? EU : UU.name,
        FU = null !== (sU = null !== (vU = lU.customDisplayName) && void 0 !== vU ? vU : null === (AU = pU[UU.name]) || void 0 === AU ? void 0 : AU.displayName) && void 0 !== sU ? sU : fU(pU, RU);
      let PU = FU;
      const IU = null === (nU = lU.customAttributes) || void 0 === nU ? void 0 : nU.enchantmentTier;
      IU && (PU = (0, dU.pb)(FU, {
        colour: dU.gb[IU]
      }));
      const ZU = null !== (MU = null !== (KU = null !== (VU = CU(lU.customDescription, lU)) && void 0 !== VU ? VU : null === (bU = pU[UU.name]) || void 0 === bU ? void 0 : bU.description) && void 0 !== KU ? KU : null === (rU = pU[RU]) || void 0 === rU ? void 0 : rU.description) && void 0 !== MU ? MU : "";
      let xU = ZU;
      if (null !== (TU = lU.customAttributes) && void 0 !== TU && TU.enchantments) xU = (0, DU.b)(ZU, lU.customAttributes.enchantments, lU.customAttributes.enchantmentData);
      else if (aU[RU]) xU = (0, dU.pb)(ZU), xU.push({
        str: "\n"
      }), xU.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (WU = lU.customAttributes) && void 0 !== WU && WU.mobSettings) {
        var zU, BU;
        const UU = lU.customAttributes.mobSettings;
        var uU, YU;
        if (xU = [], (0, XU.I)(lU.customAttributes.health) || (xU.push({
            str: "\n"
          }), xU.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), xU.push({
            str: " "
          }), xU.push({
            str: lU.customAttributes.health.toString()
          }), (0, XU.I)(UU.maxHealth) || (xU.push({
            str: "/"
          }), xU.push({
            str: UU.maxHealth.toString()
          }))), !(0, XU.I)(UU.attackDamage) && UU.attackDamage > 0 && (xU.push({
            str: "\n"
          }), xU.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), xU.push({
            str: " "
          }), xU.push({
            str: UU.attackDamage.toString()
          })), !(0, XU.I)(UU.secondaryAttackDamage) && UU.secondaryAttackDamage > 0 && (xU.push({
            str: "\n"
          }), xU.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), xU.push({
            str: " "
          }), xU.push({
            str: UU.secondaryAttackDamage.toString()
          })), (0, XU.I)(UU.baseRunningSpeed) || (xU.push({
            str: "\n"
          }), xU.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), xU.push({
            str: " "
          }), xU.push({
            str: UU.baseRunningSpeed.toFixed(2)
          })), "Saddled" === UU.metaInfo) xU.push({
          str: "\n"
        }), xU.push({
          str: {
            translationKey: "general:has"
          }
        }), xU.push({
          str: " "
        }), xU.push({
          icon: null !== (uU = null === (YU = UU.tameInfo) || void 0 === YU ? void 0 : YU.saddleItemName) && void 0 !== uU ? uU : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (xU.push({
            str: "\n"
          }), xU.push({
            str: "\n"
          }), UU.petInfo && null !== (zU = UU.tameInfo) && void 0 !== zU && zU.supportsFriendship) {
          const pU = HU.c.getIconsFromFriendshipPoints(UU.petInfo.friendshipPoints);
          for (const UU of pU) xU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          xU.push({
            str: "\n"
          });
          const aU = HU.c.getMobHungerLevel(UU.petInfo.lastFedAt, (0, hU.A)());
          for (const UU of HU.c.hungerLevelIcons[aU]) xU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          xU.push({
            str: " "
          }), xU.push({
            str: HU.c.hungerLevelTranslations[aU],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (UU.tameInfo && null !== (BU = UU.tameInfo) && void 0 !== BU && BU.supportsFriendship) {
          var NU, LU;
          let pU = null !== (NU = UU.tameInfo.likedFoods) && void 0 !== NU ? NU : [];
          xU.push({
            str: "\n"
          }), xU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: HU.c.feedTextColours[HU.c.MobFoodType.Superliked]
            }
          }), xU.push({
            str: " "
          }), null !== (LU = UU.petInfo) && void 0 !== LU && LU.superlikedFoodKnown ? (xU.push({
            icon: UU.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), pU = pU.filter((pU => pU !== UU.petInfo.superlikedFood))) : xU.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), xU.push({
            str: "\n"
          }), xU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: HU.c.feedTextColours[HU.c.MobFoodType.Liked]
            }
          }), xU.push({
            str: " "
          });
          for (const UU of pU) xU.push({
            icon: UU,
            style: {
              fontSize: "1.5em"
            }
          });
          xU.push({
            str: "\n"
          }), xU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: HU.c.feedTextColours[HU.c.MobFoodType.Neutral]
            }
          }), xU.push({
            str: " "
          });
          for (const aU of null !== (GU = UU.tameInfo.neutralFoods) && void 0 !== GU ? GU : []) {
            var GU;
            xU.push({
              icon: aU,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          xU.push({
            str: "\n"
          }), xU.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: HU.c.feedTextColours[HU.c.MobFoodType.Disliked]
            }
          }), xU.push({
            str: " "
          });
          for (const aU of null !== (SU = UU.tameInfo.dislikedFoods) && void 0 !== SU ? SU : []) {
            var SU;
            xU.push({
              icon: aU,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        xU.length > 0 ? (xU.shift(), xU.unshift(...(0, dU.pb)(ZU))) : xU = (0, dU.pb)(ZU)
      }
      return {
        name: PU,
        desc: xU,
        fontStyle: null !== (qU = lU.customAttributes) && void 0 !== qU && qU.author ? "italic" : "normal"
      }
    }

    function qU(UU, pU, aU, EU) {
      const cU = vU(UU, aU),
        XU = vU(UU, EU);
      if (!cU) return !1;
      const dU = pU[cU.name].armourReduction,
        HU = pU[XU.name].armourReduction;
      if (HU === dU) {
        var sU, hU, DU, AU;
        const UU = null !== (sU = null === (hU = cU.attributes.customAttributes) || void 0 === hU ? void 0 : hU.enchantmentTier) && void 0 !== sU ? sU : "Tier 0",
          pU = null !== (DU = null === (AU = XU.attributes.customAttributes) || void 0 === AU ? void 0 : AU.enchantmentTier) && void 0 !== DU ? DU : "Tier 0";
        return parseInt(UU.replace("Tier ", "")) >= parseInt(pU.replace("Tier ", ""))
      }
      return dU > HU
    }

    function lU(UU) {
      let pU;
      if ("number" === typeof UU) {
        const aU = document.querySelector(`[data-inven-idx="${UU}"]`);
        if (!aU) return null;
        pU = aU.getBoundingClientRect()
      } else pU = UU.getBoundingClientRect();
      return {
        x: pU.left + pU.width / 2,
        y: pU.top + pU.height / 2
      }
    }
  },
  40185: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => KU,
      f: () => VU,
      h: () => bU
    });
    var EU = aU(1651),
      cU = aU(76),
      XU = aU(1832),
      dU = aU(7812),
      HU = aU(1702),
      sU = aU(3452),
      hU = aU(1609),
      DU = aU(5138),
      vU = aU(2820),
      AU = aU(40192),
      nU = aU(2027),
      MU = aU(1455);

    function KU(UU) {
      let {
        show: pU,
        onClose: aU
      } = UU;
      const {
        t: cU
      } = (0, hU.J)(), {
        requestedGameNameWithVariation: XU,
        lobbyName: AU,
        shownLobbyName: KU
      } = (0, vU.l)("connectedGame"), bU = (0, sU.d)(XU, AU, !1);
      return (0, DU.d)() && (0, MU.jsx)(dU.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: pU,
        close: aU,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, MU.jsxs)(EU.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, MU.jsx)(HU.c, {
            children: cU("worldSocial:title")
          }), (0, MU.jsxs)("div", {
            className: "InviteLinkBoxGame",
            children: [(0, MU.jsx)("div", {
              className: "SmallTextBold",
              children: null === bU ? (0, MU.jsx)(nU.c, {}) : bU
            }), (0, MU.jsxs)("div", {
              className: "InviteLinkBoxLobby",
              children: [cU("homePage:lobbyName"), ": ", KU]
            })]
          }), (0, MU.jsx)(VU, {})]
        })
      })
    }

    function VU() {
      const {
        t: UU
      } = (0, hU.J)(), pU = bU(!0);
      return (0, MU.jsx)(AU.b, {
        kind: "link",
        text: pU,
        label: UU("settingsMenu:inviteLink"),
        clickId: "invite_link.copy_link"
      })
    }

    function bU(UU) {
      const [pU, aU] = (0, cU.useState)(null);
      return (0, cU.useEffect)((() => {
        if (!UU) return;
        let pU = !0;
        return (0, XU.z)().then((UU => {
          pU && aU(UU)
        })).catch((UU => {
          console.error("Failed to get invite link:", UU)
        })), () => {
          pU = !1
        }
      }), [UU]), pU
    }
  },
  40192: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => KU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(2265),
      sU = aU(28),
      hU = aU(2038),
      DU = aU(5155),
      vU = aU(2018),
      AU = aU(1932),
      nU = aU(1651),
      MU = aU(1455);

    function KU(UU) {
      let {
        kind: pU,
        text: aU,
        label: cU,
        clickId: KU,
        pending: VU = !1,
        extraButton: bU
      } = UU;
      const {
        t: CU
      } = (0, dU.J)(), {
        isTouchScreen: rU
      } = (0, sU.o)(["isTouchScreen"]), [TU] = (0, EU.useState)(rU), [fU, WU] = (0, DU.l)(), qU = (0, EU.useRef)(null), lU = TU && "link" === pU && (0, DU.f)(), RU = UU => {
        null !== aU && (0, DU.j)(aU, {
          useShareSheet: UU,
          shareText: CU("socialBar:worldLinkShareText"),
          onOutcome: UU => {
            if ((0, hU.reportAnalyticsClick)({
                id: KU,
                value: "copied" === UU && "code" === pU ? "code" : UU
              }), "copied" === UU) WU();
            else if ("failed" === UU) {
              var aU;
              null === (aU = qU.current) || void 0 === aU || aU.focus(), HU.k.showMessage({
                translationKey: "partyBar:copyFailed"
              })
            }
          }
        })
      };
      return (0, MU.jsxs)("div", {
        className: XU()("InviteLinkRow", {
          InviteLinkRowShares: lU
        }),
        children: ["code" === pU && (0, MU.jsx)("span", {
          className: "InviteLinkRowCodeLabel",
          children: cU
        }), (0, MU.jsx)(nU.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: qU,
          className: "InviteLinkRowLink",
          readOnly: !0,
          value: null !== aU && void 0 !== aU ? aU : "",
          "aria-label": cU,
          onFocus: UU => {
            UU.currentTarget.select()
          }
        }), (0, MU.jsxs)(vU.c, {
          className: "InviteLinkRowCopy",
          disabled: VU || null === aU,
          onClick: () => {
            RU(!1)
          },
          children: [(0, MU.jsx)(AU.d, {
            name: fU ? "check" : "copy"
          }), " ", CU(fU ? "general:copied" : "general:copy")]
        }), bU, lU && (0, MU.jsxs)(vU.c, {
          className: "InviteLinkRowShare",
          disabled: VU || null === aU,
          onClick: () => {
            RU(!0)
          },
          children: [(0, MU.jsx)(AU.d, {
            name: "up-from-bracket"
          }), " ", CU("worldSocial:share")]
        })]
      })
    }
  },
  40115: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => bU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(89),
      HU = aU(40119),
      sU = aU(40102),
      hU = aU(11328),
      DU = aU(6170),
      vU = aU(5980),
      AU = aU(1473),
      nU = aU(40127),
      MU = aU(1199),
      KU = aU(6185),
      VU = aU(1455);

    function bU(UU) {
      let {
        tabs: pU,
        value: aU,
        onChange: EU,
        ariaLabel: bU,
        reselectable: CU,
        rowRef: rU,
        swipeable: TU = !1,
        dropdown: fU = !1
      } = UU;
      const WU = (0, XU.useRef)(null),
        qU = null !== rU && void 0 !== rU ? rU : WU,
        {
          tabs: lU,
          body: RU,
          pageTabs: FU
        } = (0, XU.useContext)(sU.g);
      (0, hU.h)(RU, TU && null !== lU, (UU => {
        const cU = pU.findIndex((UU => UU.value === aU)),
          XU = pU[cU + UU];
        void 0 !== XU && EU(XU.value)
      }));
      const PU = (0, MU.m)(AU.v),
        IU = pU.length > 1 && (PU || fU || FU),
        ZU = FU && pU.length < 2;
      if ((0, nU.b)(qU, {
          attached: null !== lU && !ZU
        }), (0, XU.useLayoutEffect)((() => {
          const UU = qU.current,
            pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".SegmentedToggleOptionSelected");
          UU && pU && (0, KU.d)(UU, pU, "x")
        }), [aU, lU, qU, IU]), null === lU || ZU) return null;
      const xU = pU.map((UU => ({
        value: UU.value,
        label: (0, VU.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": UU.value,
          children: [(0, VU.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, VU.jsx)(HU.d, {
              icon: UU.icon
            })
          }), (0, VU.jsx)("span", {
            className: "MenuBarTabLabel",
            children: UU.label
          })]
        }),
        ariaLabel: UU.label
      })));
      return (0, dU.createPortal)((0, VU.jsxs)("div", {
        ref: qU,
        className: cU()({
          MenuBarTabsDropdown: IU,
          MenuBarTabs: !IU
        }),
        children: [IU && (0, VU.jsx)(DU.d, {
          options: xU,
          value: aU,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: UU => {
            EU(UU.value)
          }
        }), !IU && (0, VU.jsx)(vU.e, {
          options: xU,
          value: aU,
          padTabs: "2",
          ariaLabel: bU,
          reselectable: CU,
          onChange: EU
        })]
      }), lU)
    }
  },
  40111: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => MU,
      d: () => KU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(40102),
      HU = aU(40115),
      sU = aU(40130),
      hU = aU(40136),
      DU = aU(1473),
      vU = aU(1199),
      AU = aU(6185),
      nU = aU(1455);
    const MU = (0, XU.forwardRef)((function(UU, pU) {
      let {
        className: aU,
        bleed: EU = !1,
        clearFoot: XU = !1,
        ...dU
      } = UU;
      return (0, nU.jsx)("div", {
        ref: pU,
        className: cU()("FullScreenMenu", {
          FullScreenMenuBleed: EU,
          FullScreenMenuClearFoot: XU
        }, aU),
        ...dU
      })
    }));

    function KU(UU) {
      let {
        tabs: pU,
        value: aU,
        onChange: EU,
        ariaLabel: MU,
        reselectable: KU = !1,
        swipeable: VU = !1,
        tabsRef: bU,
        tallTabs: CU = !1,
        children: rU
      } = UU;
      const TU = (0, vU.m)(DU.h),
        {
          pageTabs: fU
        } = (0, XU.useContext)(dU.g);
      (0, dU.j)(!TU && !fU);
      const WU = (0, XU.useRef)(null),
        qU = (0, XU.useCallback)((UU => {
          WU.current = UU, null === bU || void 0 === bU || bU(UU)
        }), [bU]);
      return (0, XU.useLayoutEffect)((() => {
        const UU = WU.current,
          pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".ActiveMenuSideBarBodyTab");
        UU && pU && (0, AU.d)(UU, pU, "y")
      }), [aU, TU]), (0, nU.jsxs)("div", {
        className: cU()("TabbedMenu", {
          TabbedMenuTabsInBar: TU,
          TabbedMenuUnderBar: fU && !TU
        }),
        children: [TU && (0, nU.jsx)(HU.c, {
          tabs: pU,
          value: aU,
          onChange: EU,
          ariaLabel: MU,
          reselectable: KU,
          swipeable: VU,
          dropdown: !0
        }), !TU && (0, nU.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!fU && (0, nU.jsx)(sU.g, {
            place: "tabs"
          }), (0, nU.jsx)("div", {
            ref: qU,
            className: "TabbedMenuTabs",
            children: (0, nU.jsx)(hU.d, {
              items: pU.map((UU => ({
                id: UU.value,
                title: UU.label,
                icon: UU.icon,
                redDot: !1
              }))),
              selectedItemId: aU,
              ariaLabel: MU,
              onClick: UU => {
                (UU !== aU || KU) && EU(UU)
              },
              tall: CU
            })
          })]
        }), (0, nU.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: rU
        })]
      })
    }
  },
  40130: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => KU,
      g: () => VU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(28),
      HU = aU(13963),
      sU = aU(1428),
      hU = aU(1441),
      DU = aU(1436),
      vU = aU(1609),
      AU = aU(1932),
      nU = aU(2018),
      MU = aU(1455);

    function KU(UU) {
      let {
        className: pU,
        labelClassName: aU,
        quiet: EU,
        titled: cU,
        analyticsClick: XU
      } = UU;
      const {
        t: dU
      } = (0, vU.J)(), sU = dU("settingsMenu:exitGame");
      return (0, MU.jsx)(nU.K, {
        quiet: EU,
        className: pU,
        analyticsClick: XU,
        title: cU ? sU : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, HU.b)()
        },
        children: (0, MU.jsxs)("span", {
          className: aU,
          children: [(0, MU.jsx)(AU.d, {
            name: "right-from-bracket"
          }), (0, MU.jsx)("span", {
            className: "LeaveLobbyText",
            children: sU
          })]
        })
      })
    }
    const VU = (0, EU.memo)((function(UU) {
      let {
        place: pU
      } = UU;
      const {
        gameState: aU
      } = (0, dU.o)(["gameState"]), EU = (0, DU.M)((0, hU.e)((0, sU.n)()));
      return "inGame" !== aU || "page" !== (null === EU || void 0 === EU ? void 0 : EU.kind) ? null : (0, MU.jsx)(KU, {
        quiet: !0,
        className: XU()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === pU,
          MenuPageLeaveOnTabs: "tabs" === pU
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === pU,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, DU.u)(EU)
        }
      })
    }))
  },
  40480: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => KU,
      f: () => bU
    });
    aU(40485);
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(1651),
      sU = aU(2018),
      hU = aU(5548),
      DU = aU(1932),
      vU = aU(5038),
      AU = aU(5941),
      nU = aU(4129),
      MU = aU(1455);

    function KU(UU) {
      let {
        endsAt: pU,
        className: aU,
        children: EU
      } = UU;
      return (0, MU.jsxs)(HU.e, {
        level: 2,
        as: "span",
        className: XU()("NewPlayerDealClock", aU),
        children: [(0, MU.jsx)(DU.d, {
          name: "hourglass"
        }), (0, MU.jsx)(hU.f, {
          toTime: pU
        }), EU]
      })
    }

    function VU(UU) {
      let {
        offered: pU,
        needsLogin: aU,
        busy: EU,
        highlight: cU,
        lit: hU,
        onBuy: DU
      } = UU;
      const {
        t: KU
      } = (0, dU.J)(), {
        pack: VU
      } = pU, bU = (0, AU.f)(pU.package), CU = KU("newPlayerDeal:split", {
        usual: VU.usualGems.toLocaleString(),
        bonus: (VU.gems - VU.usualGems).toLocaleString()
      });
      return (0, MU.jsxs)(HU.e, {
        level: 2,
        className: XU()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: cU
        }),
        children: [(0, MU.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [hU && (0, MU.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, MU.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, MU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, MU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, MU.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, MU.jsx)("img", {
            src: nU.d[pU.tier],
            alt: "",
            draggable: !1
          }), (0, MU.jsx)(HU.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: KU("newPlayerDeal:tag")
          })]
        }), (0, MU.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, MU.jsx)(vU.j, {
            className: "NewPlayerDealPackAmount",
            amount: VU.gems
          }), hU && (0, MU.jsx)(HU.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: CU
          }), !hU && (0, MU.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: CU
          })]
        }), (0, MU.jsx)(sU.j, {
          className: "NewPlayerDealBuy",
          loading: EU,
          onClick: DU,
          ariaLabel: KU("newPlayerDeal:buyLabel", {
            amount: VU.gems.toLocaleString(),
            price: bU
          }),
          children: KU(aU ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: bU
          })
        })]
      })
    }

    function bU(UU) {
      let {
        view: pU,
        needsLogin: aU,
        busy: cU,
        highlight: sU,
        lit: hU = !1,
        limitBelow: DU = !0,
        onBuy: vU
      } = UU;
      const {
        t: AU
      } = (0, dU.J)();
      return (0, MU.jsxs)("div", {
        className: XU()("NewPlayerDealPacks", pU.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [pU.packs.map(((UU, pU) => (0, MU.jsxs)(EU.Fragment, {
          children: [pU > 0 && (0, MU.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, MU.jsx)("i", {})
          }), (0, MU.jsx)(VU, {
            offered: UU,
            needsLogin: aU,
            busy: cU,
            highlight: sU === UU.pack.packageId,
            lit: hU,
            onBuy: () => {
              vU(UU)
            }
          })]
        }, UU.pack.packageId))), DU && (0, MU.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, MU.jsx)(HU.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: AU("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40490: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => ZU,
      d: () => zU,
      g: () => PU
    });
    aU(40485);
    var EU = aU(5641),
      cU = aU(2038),
      XU = aU(5633),
      dU = aU(5729),
      HU = aU(5808),
      sU = aU(5784),
      hU = aU(5676),
      DU = aU(1609),
      vU = aU(1897),
      AU = aU(1482),
      nU = aU(2018),
      MU = aU(1932),
      KU = aU(5038),
      VU = aU(5559),
      bU = aU(5735),
      CU = aU(5530),
      rU = aU(5532),
      TU = aU(5536),
      fU = aU(1455);
    const WU = new HU.c(hU.getBillingClient, hU.addPurchaseRecordListener);

    function qU(UU, pU) {
      return (null === UU || !(0, CU.s)(UU)) && ((0, cU.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${pU.pack.packageId}`
      }), null !== UU && (0, CU.x)(UU), (0, bU.o)() || ZU(pU.pack.gems), !0)
    }

    function lU(UU, pU, aU) {
      const cU = (0, CU.b)(pU);
      switch (UU.kind) {
        case "completed":
          qU(cU, aU);
          break;
        case "pending":
        case "blocked":
          WU.followForPage(UU.intentId, (() => {
            VU.premiumCurrencyWalletStore.refresh(), qU(cU, aU)
          }));
          break;
        case "unknownPackage":
          (0, CU.K)(pU, null);
          break;
        case "failed":
          UU.errorKey === EU.h.newPlayerDealUnavailable && (0, CU.K)(pU, null)
      }
    }
    const RU = "newPlayerDeal";

    function FU(UU, pU) {
      const aU = UU.packs[pU];
      return void 0 === aU ? null : {
        pkg: aU.package,
        hostInput: (0, sU.d)(RU, null)
      }
    }

    function PU(UU, pU) {
      const aU = null === (0, rU.m)() && !pU;
      (0, sU.j)(aU ? FU(UU, 0) : null), (0, sU.j)(aU ? FU(UU, 1) : null)
    }

    function IU(UU) {
      return {
        sku: UU.pack.packageId,
        tier: UU.tier,
        amount: UU.pack.gems,
        bonusPercent: 0,
        package: UU.package
      }
    }

    function ZU(UU) {
      vU.NotificationProvider.showCustomPopup({
        body: pU => (0, fU.jsx)(xU, {
          gems: UU,
          close: pU
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function xU(UU) {
      let {
        gems: pU,
        close: aU
      } = UU;
      const {
        t: EU
      } = (0, DU.J)();
      return (0, fU.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, fU.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, fU.jsx)(MU.d, {
            name: "circle-check"
          }), (0, fU.jsx)(KU.j, {
            amount: pU
          }), (0, fU.jsx)("span", {
            children: EU("newPlayerDeal:added")
          })]
        }), (0, fU.jsx)(nU.j, {
          className: "NewPlayerDealAddedOk",
          onClick: aU,
          children: EU("general:ok")
        })]
      })
    }

    function zU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: aU
      } = (0, AU.d)(), EU = (UU, aU) => {
        pU(), (0, XU.d)(UU, aU, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: cU,
        notice: HU,
        buy: sU
      } = (0, dU.e)(EU), DU = (0, hU.usePageBillingEligible)(aU), vU = (0, rU.m)(), nU = null === vU ? !DU : vU.guest && !aU.isLoggedIn();
      return {
        purchaseUnderWay: cU,
        notice: HU,
        needsLogin: nU,
        buyPack: function(pU, cU) {
          (0, CU.E)("new_player_deal.buy", (0, TU.b)(pU.arm, UU, cU.pack.packageId)), null === vU ? sU(IU(cU), null, RU, {
            followPending: !1
          }).then((UU => {
            lU(UU, aU, cU)
          })) : nU ? EU(cU.pack.packageId, null) : qU((0, CU.b)(aU), cU) && (0, bU.o)() && (0, bU.v)({
            amount: cU.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: cU.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40550: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => RU,
      d: () => PU,
      e: () => FU
    });
    var EU = aU(76),
      cU = aU(467),
      XU = aU(5093),
      dU = aU(1651),
      HU = aU(2018),
      sU = aU(1932),
      hU = aU(1609),
      DU = aU(28),
      vU = aU(1436),
      AU = aU(40552),
      nU = aU(11017),
      MU = aU(40554);
    const KU = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function VU(UU, pU) {
      const aU = 0 === UU.kills ? null : pU(1 === UU.kills && UU.finalKill ? "postMatch:potgFinalKill" : KU[Math.min(UU.kills, KU.length - 1)]);
      if (0 === UU.beds) return null !== aU && void 0 !== aU ? aU : "";
      if (null === aU) return 1 === UU.beds ? pU("postMatch:potgBedBreak") : pU("postMatch:potgBedBreaks", {
        count: String(UU.beds)
      });
      const EU = 1 === UU.beds ? pU("postMatch:potgBedBreakJoined") : pU("postMatch:potgBedBreaks", {
        count: String(UU.beds)
      });
      return pU("postMatch:potgKillsAndBeds", {
        kills: aU,
        beds: EU
      })
    }
    var bU = aU(40561),
      CU = aU(1455);
    let rU = null;
    const TU = new Set;

    function fU(UU) {
      rU = UU;
      for (const pU of TU) pU()
    }

    function WU() {
      const [UU, pU] = (0, EU.useState)(rU);
      return (0, EU.useEffect)((() => {
        const UU = () => {
          pU(rU)
        };
        return TU.add(UU), UU(), () => {
          TU.delete(UU)
        }
      }), []), UU
    }

    function qU() {
      const UU = FU(),
        pU = WU(),
        aU = (0, bU.e)(),
        EU = (0, AU.i)(),
        {
          isUiHidden: cU
        } = (0, DU.o)(["isUiHidden"]);
      return null === UU || pU === UU.key || aU || EU || cU ? null : UU
    }

    function lU() {
      const {
        isTouchScreen: UU,
        menuStack: pU
      } = (0, DU.o)(["isTouchScreen", "menuStack"]);
      return !UU && (0, vU.h)(pU) && !(0, vU.m)(pU, cU.t.SHOP) && !(0, vU.m)(pU, cU.t.WORLD_CODE)
    }

    function RU() {
      const UU = qU(),
        pU = lU(),
        {
          crosshairGameView: aU
        } = (0, DU.o)(["crosshairGameView"]);
      return null === UU || !pU || aU ? null : (0, CU.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, CU.jsx)(PU, {
          offer: UU,
          close: () => {
            fU(UU.key)
          }
        })
      })
    }

    function FU() {
      const UU = (0, XU.h)("matchReplay");
      return null !== UU && (0, nU.i)(UU.key) ? null : UU
    }

    function PU(UU) {
      let {
        offer: pU,
        close: aU
      } = UU;
      const {
        t: EU
      } = (0, hU.J)();
      return (0, CU.jsxs)(dU.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== pU.play && (0, CU.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, CU.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: EU("postMatch:playOfTheGame", {
              name: pU.play.name
            })
          }), (0, CU.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: VU(pU.play, EU)
          })]
        }), (0, CU.jsxs)(HU.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var UU, aU;
            (0, nU.o)(pU.key, null !== (UU = null === (aU = pU.play) || void 0 === aU ? void 0 : aU.playerEntityId) && void 0 !== UU ? UU : null).catch(MU.c)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, CU.jsx)(sU.d, {
            name: "play"
          }), " ", null !== pU.play ? EU("postMatch:watch") : EU("postMatch:watchMatch")]
        }), void 0 !== aU && (0, CU.jsx)(HU.f, {
          className: "MatchReplayCardClose",
          onClick: aU,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  40561: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => VU,
      c: () => bU,
      e: () => sU,
      i: () => DU,
      k: () => AU,
      n: () => KU
    });
    var EU = aU(76),
      cU = aU(1709),
      XU = aU(28);
    let dU = !1;
    const HU = new cU.b;

    function sU() {
      const [UU, pU] = (0, EU.useState)(dU);
      return (0, EU.useEffect)((() => (pU(dU), HU.add(pU))), []), UU
    }
    const hU = 800;

    function DU(UU) {
      return rU(UU + hU)
    }
    const vU = 600;

    function AU(UU) {
      return rU(UU + vU)
    }
    let nU = 0,
      MU = 0;

    function KU(UU) {
      (0, EU.useEffect)((() => {
        if (UU) return CU(nU + 1, MU), () => {
          CU(nU - 1, MU)
        }
      }), [UU])
    }

    function VU(UU) {
      (0, EU.useEffect)((() => {
        if (UU) return XU.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          XU.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [UU])
    }

    function bU(UU) {
      (0, EU.useEffect)((() => {
        if (UU) return CU(nU, MU + 1), () => {
          CU(nU, MU - 1)
        }
      }), [UU])
    }

    function CU(UU, pU) {
      nU = UU, MU = pU, XU.e.set({
        isUiHiddenByPostMatch: UU > 0
      });
      const aU = UU + pU > 0;
      aU !== dU && (dU = aU, HU.forEach((UU => {
        UU(aU)
      })))
    }

    function rU(UU) {
      const [pU, aU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        const pU = UU - performance.now();
        if (pU <= 0) return void aU(UU);
        const EU = window.setTimeout((() => {
          aU(UU)
        }), pU);
        return () => {
          window.clearTimeout(EU)
        }
      }), [UU]), pU === UU || performance.now() >= UU
    }
  },
  40294: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(2820),
      HU = aU(1455);

    function sU(UU) {
      const pU = Math.floor(UU / 3600),
        aU = Math.floor(UU % 3600 / 60),
        EU = Math.floor(UU % 60),
        cU = `${aU.toString().padStart(2,"0")}:${EU.toString().padStart(2,"0")}`;
      return pU > 0 ? `${pU}:${cU}` : cU
    }
    const hU = (0, EU.memo)((function(UU) {
      let {
        className: pU
      } = UU;
      const {
        recording: aU,
        seconds: EU
      } = (0, dU.l)("replayRecorder");
      return aU ? (0, HU.jsxs)("div", {
        className: XU()("RecordingIndicator", pU),
        "data-camera-keeper": "",
        children: [(0, HU.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, HU.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, HU.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: sU(EU)
        })]
      }) : null
    }))
  },
  40554: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      c: () => HU,
      e: () => dU
    });
    var EU = aU(1897),
      cU = aU(11029);
    const XU = "Failed to load recording";

    function dU(UU, pU, aU) {
      var XU;
      console.error(pU), EU.NotificationProvider.showAlertPopup({
        title: UU,
        subtitle: null !== (XU = (0, cU.k)(pU)) && void 0 !== XU ? XU : aU,
        confirmText: "OK"
      })
    }

    function HU(UU) {
      dU(XU, UU, cU.b.cantOpen.text)
    }
  },
  40552: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      i: () => dU
    });
    var EU = aU(2820),
      cU = aU(5625),
      XU = aU(7397);

    function dU() {
      const UU = (0, XU.n)(),
        pU = (0, EU.j)("replay", (UU => null !== UU));
      return UU || pU
    }

    function HU() {
      const UU = dU(),
        pU = (0, cU.d)(XU.h),
        aU = (0, EU.j)("connectedGame", (UU => UU.replay));
      return UU || pU || aU
    }
  },
  40521: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1455);
    const dU = 21,
      HU = 2 * Math.PI * dU;

    function sU(UU) {
      let {
        tier: pU,
        state: aU,
        progress: EU,
        size: sU = "large"
      } = UU;
      const hU = cU()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === sU,
        SeasonPassTierNodeLarge: "large" === sU,
        SeasonPassTierNodeReached: "reached" === aU,
        SeasonPassTierNodeEarning: "earning" === aU
      });
      if ("earning" !== aU || "large" === sU) return (0, XU.jsx)("span", {
        className: hU,
        children: (0, XU.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: pU
        })
      });
      const DU = Math.max(0, Math.min(1, EU));
      return (0, XU.jsxs)("span", {
        className: hU,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * DU),
        children: [(0, XU.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, XU.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, XU.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: dU
          }), (0, XU.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: dU,
            strokeDasharray: `${DU*HU} ${HU}`,
            transform: "rotate(-90 28 28)"
          }), (0, XU.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, XU.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: pU
        })]
      })
    }
  },
  8892: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => bU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(8840),
      HU = aU(2027),
      sU = aU(1609),
      hU = aU(6955),
      DU = aU(7111),
      vU = aU(1932),
      AU = aU(6957),
      nU = aU(8895),
      MU = aU(8916),
      KU = aU(1455);

    function VU(UU, pU) {
      const EU = UU.modelOverrides;
      EU && aU.e(304).then((() => aU(40594))).then((aU => {
        let {
          packDisplayName: cU,
          refusedPackModels: XU,
          packModelSummary: dU
        } = aU;
        const HU = cU(UU.metaData),
          sU = dU(HU, XU(HU, EU, !1));
        sU && pU(sU)
      })).catch((UU => {
        console.error("Checking the texture pack's models failed:", UU)
      }))
    }

    function bU(UU) {
      let {
        folderName: pU,
        onTexturePackUpdated: aU,
        disabled: cU = !1,
        maxFileSizeMb: bU,
        packOwner: CU
      } = UU;
      const {
        t: rU
      } = (0, sU.J)(), [TU, fU] = (0, EU.useState)(!1), [WU, qU] = (0, EU.useState)(null), [lU, RU] = (0, EU.useState)([]), FU = (0, EU.useRef)(null);
      async function PU(UU) {
        fU(!0), RU([]), FU.current = null;
        try {
          const {
            texturePackJson: pU,
            warnings: EU
          } = await (0, hU.p)(UU);
          if ("customGame" === CU && (0, DU.m)(pU)) return void qU(rU(DU.c));
          if (void 0 !== bU) {
            const UU = JSON.stringify(pU).length / 1048576;
            if (UU > bU) return void qU(rU("customTexturePack:packTooBig", {
              size: UU.toFixed(1),
              max: bU
            }))
          }
          qU(null);
          const cU = EU.map((UU => {
            let {
              translationKey: pU,
              params: aU
            } = UU;
            return (0, nU.l)(rU, pU, aU)
          }));
          RU(cU), aU(pU), FU.current = pU, VU(pU, (UU => {
            FU.current === pU && RU([...cU, UU])
          }))
        } catch (pU) {
          if (pU instanceof AU.e) {
            const UU = "customTexturePack:invalidPack" !== pU.translationKey || (0, MU.f)() ? pU.translationKey : "customTexturePack:invalidPackZip";
            qU((0, nU.l)(rU, UU, pU.params))
          } else console.error("Couldn't read the texture pack", pU), qU(rU("customTexturePack:errorTitle"))
        } finally {
          fU(!1)
        }
      }
      const {
        getRootProps: IU,
        getInputProps: ZU,
        isDragActive: xU,
        open: zU
      } = (0, dU.e)({
        onDrop: PU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: cU
      });
      return (0, KU.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, KU.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [rU("settingsMenu:customTextureWarning"), ".", (0, KU.jsx)("br", {}), rU("settingsMenu:viewDocumentation"), ":", " ", (0, KU.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), WU && (0, KU.jsxs)("div", {
          className: "CustomTextureError",
          children: [rU("general:error"), ": ", WU]
        }), lU.length > 0 && (0, KU.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, KU.jsx)("div", {
            children: rU("customTexturePack:loadedWithSkips")
          }), lU.map((UU => (0, KU.jsx)("div", {
            children: UU
          }, UU)))]
        }), (0, KU.jsxs)("div", {
          ...IU({
            className: XU()("CustomTextureFolderUpload", {
              ActiveDrag: xU,
              Disabled: cU
            })
          }),
          children: [(0, KU.jsx)("input", {
            ...ZU({
              webkitdirectory: "true"
            })
          }), TU && (0, KU.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, KU.jsx)(HU.c, {})
          }), !TU && !xU && pU && (0, KU.jsxs)(KU.Fragment, {
            children: [(0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, KU.jsx)(vU.d, {
                name: "folder-image"
              })
            }), (0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: pU
            })]
          }), !TU && (xU || !pU) && (0, KU.jsxs)(KU.Fragment, {
            children: [(0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, KU.jsx)(vU.d, {
                name: "up-from-bracket"
              })
            }), (0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: rU((0, MU.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !TU && (0, KU.jsx)(MU.e, {
            disabled: cU,
            openFolderPicker: zU,
            onFiles: UU => {
              PU(UU)
            }
          })]
        })]
      })
    }
  },
  8916: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      f: () => hU
    });
    var EU = aU(76),
      cU = aU(2018),
      XU = aU(1609),
      dU = aU(106),
      HU = aU(6898),
      sU = aU(1455);

    function hU() {
      return !(0, dU.isMobile)()
    }

    function DU(UU) {
      let {
        disabled: pU,
        openFolderPicker: aU,
        onFiles: dU
      } = UU;
      const {
        t: DU
      } = (0, XU.J)(), vU = (0, EU.useRef)(null);
      return (0, sU.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, sU.jsx)("input", {
          ref: vU,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(UU) {
            const pU = Array.from(UU.target.files);
            UU.target.value = "", dU(pU)
          }
        }), hU() && (0, sU.jsx)(cU.c, {
          disabled: pU,
          onClick: aU,
          children: DU("general:chooseFolder")
        }), (0, sU.jsx)(cU.c, {
          disabled: pU,
          onClick: () => {
            (0, HU.g)(vU.current)
          },
          children: DU("general:chooseZip")
        })]
      })
    }
  },
  40010: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => nU
    });
    var EU = aU(76),
      cU = aU(1641),
      XU = aU(1609),
      dU = aU(106),
      HU = aU(40018),
      sU = aU(1482),
      hU = aU(2018),
      DU = aU(2370),
      vU = aU(1932),
      AU = aU(1455);

    function nU(UU) {
      var pU;
      let {
        onRenamed: aU,
        passEscape: nU = !1,
        autoFocus: MU = !1
      } = UU;
      const {
        t: KU
      } = (0, XU.J)(), {
        userContext: VU
      } = (0, sU.d)(), [bU, CU] = (0, EU.useState)(null !== (pU = VU.getPlayerName()) && void 0 !== pU ? pU : ""), [rU, TU] = (0, EU.useState)(null), [fU, WU] = (0, EU.useState)(!1), qU = (0, EU.useRef)(null), lU = (0, EU.useRef)(aU);
      lU.current = aU;
      const RU = (0, EU.useRef)(!0);

      function FU(UU) {
        UU !== bU && ((0, cU.k)(UU) ? (UU = (0, cU.m)(UU), TU(KU("homePage:nameCharacters"))) : TU(null), qU.current && qU.current.value.slice(0, cU.g) !== UU && (qU.current.value = UU), CU(UU))
      }
      return (0, EU.useEffect)((() => (RU.current = !0, () => {
        RU.current = !1
      })), []), (0, EU.useEffect)((() => {
        var UU;
        CU(null !== (UU = VU.getPlayerName()) && void 0 !== UU ? UU : "")
      }), [VU]), (0, EU.useEffect)((() => {
        const UU = qU.current;
        MU && UU && (UU.focus(), UU.setSelectionRange(UU.value.length, UU.value.length))
      }), []), (0, AU.jsxs)(AU.Fragment, {
        children: [(0, AU.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, AU.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [dU.featureFlags.canChangeName && (0, AU.jsx)(DU.e, {
              className: "EnterName",
              placeholderText: KU("homePage:enterName"),
              maxLength: cU.g,
              defaultValue: bU,
              onValueChange: UU => {
                FU(UU)
              },
              forcedText: fU || !dU.featureFlags.canChangeName ? bU : null,
              blurOnEnter: !0,
              passEscape: nU,
              domRef: qU
            }), (0, AU.jsx)(hU.c, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                FU((0, cU.d)())
              },
              children: (0, AU.jsx)(vU.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !dU.featureFlags.canChangeName && (0, AU.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, cU.b)(bU, !dU.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, AU.jsx)(hU.c, {
            className: "ChooseNameButton",
            disabled: fU || bU === VU.getPlayerName(),
            onClick: () => {
              bU.length < cU.j ? TU(KU("homePage:changeNameMinLengthError", {
                length: cU.j
              })) : bU.length > cU.g ? TU(KU("homePage:changeNameMaxLengthError", {
                length: cU.g
              })) : (WU(!0), TU(null), (0, HU.f)(VU, bU).then((UU => {
                var pU;
                "changed" === UU.outcome && (null === (pU = lU.current) || void 0 === pU || pU.call(lU, UU.name));
                RU.current && (WU(!1), "taken" === UU.outcome ? TU(KU("homePage:nameTaken")) : "refused" === UU.outcome ? TU(UU.message) : "failed" === UU.outcome && TU(KU((0, HU.d)(UU.failure))))
              })))
            },
            children: KU("general:choose")
          })]
        }), rU && (0, AU.jsx)("div", {
          className: "ChooseAccNameError",
          children: rU
        })]
      })
    }
  },
  8885: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => KU,
      g: () => VU
    });
    var EU = aU(6955),
      cU = aU(3255),
      XU = aU(76),
      dU = aU(1423),
      HU = aU.n(dU),
      sU = aU(1651),
      hU = aU(2027),
      DU = aU(6952),
      vU = aU(1897),
      AU = aU(8892),
      nU = aU(8919),
      MU = aU(1455);

    function KU() {
      var UU;
      const [, pU] = (0, XU.useReducer)((UU => UU + 1), 0);

      function aU(UU) {
        DU.d.setFromJson(UU, "player");
        const aU = DU.d.saveTexturePack(),
          EU = DU.d.toJson();
        aU.then((UU => {
          UU && (0, nU.d)(EU)
        })), pU()
      }
      async function dU(UU) {
        if (DU.d.getId() !== UU.metaData.id) {
          if (DU.d.getId() === cU.u.CUSTOM && DU.d.getFromFolderName()) {
            const UU = vU.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await UU.getResult()) return
          }
          aU(UU)
        }
      }
      const HU = EU.e,
        sU = [HU, ...Object.values(cU.u).filter((UU => UU !== HU))];
      return (0, MU.jsx)(MU.Fragment, {
        children: (0, MU.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, MU.jsx)("div", {
            className: "TexturePackList",
            children: sU.map((UU => (0, MU.jsx)(VU, {
              id: UU,
              isSelected: UU === DU.d.getId(),
              setSelected: dU
            }, UU)))
          }), DU.d.getId() === cU.u.CUSTOM && (0, MU.jsx)(AU.e, {
            folderName: null !== (UU = DU.d.getFromFolderName()) && void 0 !== UU ? UU : null,
            onTexturePackUpdated: function(UU) {
              aU(UU)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function VU(UU) {
      let {
        id: pU,
        isSelected: aU,
        setSelected: dU,
        disabled: DU = !1
      } = UU;
      const [vU, AU] = (0, XU.useState)(!0), [nU, KU] = (0, XU.useState)(""), [VU, bU] = (0, XU.useState)(""), [CU, rU] = (0, XU.useState)(""), TU = (0, XU.useRef)({});
      return (0, XU.useEffect)((() => {
        (0, EU.m)(pU).then((UU => {
          var pU;
          UU && (TU.current = UU, AU(!1), KU(TU.current.metaData.name), bU(TU.current.metaData.author), rU(null !== (pU = TU.current.metaData.previewImage) && void 0 !== pU ? pU : ""))
        })).catch((UU => {
          console.warn(`Failed to fetch texture pack ${pU}`, UU)
        }))
      }), [pU]), (0, MU.jsxs)(sU.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": DU || void 0,
        className: HU()("TexturePack", {
          Selected: aU,
          Custom: pU === cU.u.CUSTOM,
          Disabled: DU
        }),
        onClick: () => {
          vU || DU || dU(TU.current)
        },
        children: [(0, MU.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: CU ? `url(${CU})` : void 0
          }
        }), vU && (0, MU.jsx)("div", {
          className: "TexturePackName",
          children: (0, MU.jsx)(hU.c, {})
        }), !vU && nU && (0, MU.jsx)("div", {
          className: "TexturePackName",
          children: nU
        }), !vU && VU && (0, MU.jsx)("div", {
          className: "TexturePackAuthor",
          children: VU
        })]
      })
    }
  },
  8895: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      h: () => dU,
      l: () => XU
    });
    var EU = aU(8898);
    const cU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];

    function XU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EU = {};
      for (const cU in aU) EU[cU] = `\0${cU}\0`;
      return UU(pU, EU).replace(/\0(\w+)\0/g, ((UU, pU) => aU[pU]))
    }

    function dU(UU) {
      return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
    }

    function HU(UU) {
      const pU = new Map(UU.map((UU => [sU(UU).join("."), UU])));
      if (0 === pU.size) return [];
      const aU = DU([...pU.values()]);
      return 0 === aU[0].length ? [] : aU
    }

    function sU(UU) {
      return cU.map((pU => pU(UU)))
    }
    const hU = cU.map((UU => new Set(EU.f.map(UU)).size));

    function DU(UU) {
      const pU = cU.map((pU => new Set(UU.map(pU)))),
        aU = pU.reduce(((UU, pU) => UU * pU.size), 1),
        EU = pU.every(((UU, pU) => 1 === UU.size || UU.size === hU[pU]));
      if (aU === UU.length && EU) return [cU.filter(((UU, aU) => 1 === pU[aU].size)).map((pU => pU(UU[0])))];
      let XU = null;
      for (let dU = 0; dU < cU.length; dU++) {
        if (1 === pU[dU].size) continue;
        const aU = vU(UU, cU[dU]).flatMap(DU);
        (null === XU || aU.length < XU.length) && (XU = aU)
      }
      return XU
    }

    function vU(UU, pU) {
      const aU = new Map;
      for (const cU of UU) {
        var EU;
        const UU = pU(cU);
        aU.set(UU, [...null !== (EU = aU.get(UU)) && void 0 !== EU ? EU : [], cU])
      }
      return [...aU.values()]
    }
  },
  40359: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => AU
    });
    var EU = aU(1651),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(2038),
      HU = aU(2034),
      sU = aU(2955),
      hU = aU(2716),
      DU = aU(1455);

    function vU(UU) {
      return Array.isArray(UU) ? UU.map((UU => "object" === typeof UU && "style" in UU && UU.style ? {
        ...UU,
        style: {
          ...UU.style,
          colour: void 0,
          color: void 0
        }
      } : UU)) : UU
    }

    function AU(UU) {
      var pU, aU;
      let {
        title: cU,
        buttonText: AU,
        onClick: nU,
        analyticsClick: MU,
        touchPressOn: KU,
        compact: VU = !1
      } = UU;
      return (0, DU.jsxs)(EU.e, {
        level: 2,
        className: XU()("ShopHyperOffer", {
          Compact: VU
        }),
        "data-pad-focusable": !0,
        ...(0, dU.getAnalyticsClickAttributes)(MU),
        ...KU ? (0, HU.f)(nU, KU) : {
          onClick: nU
        },
        children: [(0, DU.jsx)(sU.e, {
          className: "ShopHyperOfferLogo"
        }), (0, DU.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, DU.jsx)(hU.c, {
            text: null !== (pU = vU(cU)) && void 0 !== pU ? pU : ""
          })
        }), !VU && void 0 !== AU && (0, DU.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, DU.jsx)(hU.c, {
            text: null !== (aU = vU(AU)) && void 0 !== aU ? aU : ""
          })
        })]
      })
    }
  },
  40024: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      h: () => DU
    });
    var EU = aU(1609),
      cU = aU(106),
      XU = aU(8025),
      dU = aU(1482),
      HU = aU(2018),
      sU = aU(1932),
      hU = aU(1455);

    function DU(UU) {
      return cU.featureFlags.useLogin && (null !== UU.loggedInInfo || UU.isLoggedIn())
    }

    function vU(UU) {
      let {
        className: pU
      } = UU;
      const {
        t: aU
      } = (0, EU.J)(), {
        userContext: cU
      } = (0, dU.d)();
      return DU(cU) ? (0, hU.jsxs)(HU.K, {
        onClick: () => {
          (0, XU.g)(cU.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: cU.type
        },
        className: pU,
        children: [(0, hU.jsx)(sU.d, {
          name: "right-from-bracket"
        }), aU("auth:signOut")]
      }) : null
    }
  },
  40027: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => bU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(7905),
      dU = aU(1609),
      HU = aU(1932),
      sU = aU(2018),
      hU = aU(2056),
      DU = aU(1897),
      vU = aU(5299),
      AU = aU(1651),
      nU = aU(1455);
    const MU = {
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

    function KU(UU) {
      let {
        platform: pU
      } = UU;
      const aU = "youtube" === pU;
      return (0, nU.jsxs)("span", {
        className: cU()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: aU
        }),
        children: [aU && (0, nU.jsx)(vU.d, {
          variant: "white"
        }), !aU && (0, nU.jsx)(HU.d, {
          name: MU[pU].icon,
          kit: "brands"
        })]
      })
    }

    function VU(UU) {
      let {
        platform: pU,
        link: aU,
        editable: EU,
        userContext: cU,
        onLinksUpdated: vU
      } = UU;
      const {
        t: VU
      } = (0, dU.J)(), bU = MU[pU];
      if (!aU && !EU) return null;

      function CU() {
        var UU;
        if (!cU || !vU) return;
        DU.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: bU.name
            }
          },
          prefixText: XU.A[pU],
          placeholderText: "playBloxd",
          initialValue: null !== (UU = null === aU || void 0 === aU ? void 0 : aU.handle) && void 0 !== UU ? UU : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: aU ? "general:remove" : void 0
        }).getResult().then((async UU => {
          if ("notificationTornDown" !== UU && null !== UU) try {
            "submit" === UU.type ? await hU.e.setSocialLink(cU, pU, UU.value) : await hU.e.clearSocialLink(cU, pU), vU()
          } catch (aU) {
            console.error("Failed to update social link", aU), DU.NotificationProvider.showAlertPopup({
              title: aU.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (aU) {
        const UU = `@${aU.handle}`;
        return (0, nU.jsxs)(AU.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": bU.color
          },
          href: aU.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, nU.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, nU.jsx)(KU, {
              platform: pU
            }), (0, nU.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, nU.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: UU
              })
            })]
          }), EU && (0, nU.jsx)(AU.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, sU.bb)({
              stopPropagation: !0
            }),
            onClick: UU => {
              UU.stopPropagation(), UU.preventDefault(), CU()
            },
            children: (0, nU.jsx)(HU.d, {
              name: "pen-to-square"
            })
          }), !EU && (0, nU.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, nU.jsx)(HU.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, nU.jsxs)(AU.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": bU.color
        },
        ...(0, sU.bb)(),
        onClick: () => {
          CU()
        },
        children: [(0, nU.jsx)(KU, {
          platform: pU
        }), (0, nU.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, nU.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: bU.name
          }), (0, nU.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: VU("homePage:profileSocialLinkAdd")
          })]
        }), (0, nU.jsx)(AU.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, nU.jsx)(HU.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function bU(UU) {
      let {
        socialLinks: pU,
        editable: aU = !1,
        userContext: EU,
        onLinksUpdated: cU
      } = UU;
      if (!aU && 0 === pU.length) return null;
      const dU = new Map(pU.map((UU => [UU.platform, UU]))),
        HU = aU ? XU.w : pU.map((UU => UU.platform));
      return (0, nU.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, nU.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: HU.map((UU => (0, nU.jsx)(VU, {
            platform: UU,
            link: dU.get(UU),
            editable: aU,
            userContext: EU,
            onLinksUpdated: cU
          }, UU)))
        })
      })
    }
  },
  40449: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU
    });
    var EU = aU(1455);

    function cU(UU) {
      let {
        title: pU
      } = UU;
      return (0, EU.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, EU.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: pU
        })
      })
    }
  },
  39981: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      prefetchStoreOffers: () => HU
    });
    var EU = aU(28),
      cU = aU(5660),
      XU = aU(2497),
      dU = aU(10914);

    function HU(UU) {
      let pU = !1;
      (0, XU.d)((() => {
        (0, cU.i)();
        (pU || void 0 === UU ? "landingPage" === EU.e.get("gameState") : UU) && (0, dU.d)()
      })), pU = !0
    }
  },
  40325: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(7820),
      cU = aU(7807);

    function XU(UU) {
      let {
        children: pU,
        showing: aU,
        globallyUniqueKey: XU,
        alwaysMountChildren: dU = !1,
        doGameplayStartStopOnShow: HU = !0,
        keepsMovement: sU = !1
      } = UU;
      return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
    }
  },
  40136: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1932),
      dU = aU(3057),
      HU = aU(2018),
      sU = aU(40119),
      hU = aU(1455);

    function DU(UU) {
      let {
        items: pU,
        link: aU,
        onClick: EU,
        selectedItemId: DU,
        padStartsOnTab: vU = !0,
        ariaLabel: AU,
        tall: nU = !1
      } = UU;
      return (0, hU.jsxs)("div", {
        className: cU()("MenuSideBarBody", {
          MenuSideBarBodyTall: nU
        }),
        "data-pad-tabs": "2",
        children: [(0, hU.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": AU,
          children: pU.map((UU => (0, hU.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": UU.id,
            "data-pad-selected": DU === UU.id ? "true" : void 0,
            "data-pad-default-focus": vU && DU === UU.id || void 0,
            "aria-pressed": DU === UU.id,
            className: cU()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: DU === UU.id
            }),
            onMouseDown: HU.$,
            onClick: () => {
              EU(UU.id)
            },
            children: [void 0 !== UU.icon && (0, hU.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, hU.jsx)(sU.d, {
                icon: UU.icon
              })
            }), (0, hU.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: UU.title
            }), UU.redDot && (0, hU.jsx)(dU.c, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, UU.id)))
        }), aU && (0, hU.jsxs)("div", {
          ...(0, HU.bb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: aU.onClick,
          children: [(0, hU.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, hU.jsx)(XU.d, {
              name: aU.faIcon
            })
          }), (0, hU.jsx)("div", {
            children: aU.title
          }), (0, hU.jsx)(XU.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  40394: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1455);

    function dU(UU) {
      let {
        owned: pU,
        total: aU
      } = UU;
      return aU <= 1 ? null : (0, XU.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: aU
        }, ((UU, aU) => (0, XU.jsx)("span", {
          className: cU()("TierPip", {
            Filled: aU < pU
          })
        }, aU)))
      })
    }
  },
  40415: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU
    });
    var EU = aU(144),
      cU = aU(2820),
      XU = aU(5093),
      dU = aU(3452);

    function HU() {
      const {
        requestedGameNameWithVariation: UU,
        gameNameWithVariation: pU,
        lobbyName: aU
      } = (0, cU.l)("connectedGame"), HU = (0, dU.d)(UU, aU, !1), sU = (0, XU.h)("customVariationTitle") || (0, EU.p)(pU || UU || "");
      return null !== HU && sU ? `${HU} ${sU}` : HU
    }
  },
  40535: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU
    });
    var EU = aU(76),
      cU = aU(28),
      XU = aU(2010);

    function dU(UU) {
      const [pU, aU] = (0, EU.useState)((() => cU.e.get("clientEscMenuOptions")[UU]));
      return (0, XU.c)("appManagerUpdated|clientEscMenuOptions", (pU => {
        aU(pU[UU])
      })), pU
    }
  },
  11168: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    var EU = aU(76),
      cU = aU(43);

    function XU(UU, pU) {
      var aU;
      const [XU, dU] = (0, EU.useState)(null !== (aU = cU.g.getItem(UU)) && void 0 !== aU ? aU : pU);
      return [XU, pU => {
        cU.g.setItem(UU, pU), dU(pU)
      }]
    }
  },
  40418: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU
    });
    var EU = aU(76),
      cU = aU(979);
    const XU = 2e3,
      dU = 1e3;

    function HU(UU) {
      let {
        idleOnly: pU = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [aU, HU] = (0, EU.useState)(UU);
      return UU && !aU && HU(!0), (0, EU.useEffect)((() => {
        if (aU) return;
        if (pU) return (0, cU.e)() ? (0, cU.i)((() => {
          HU(!0)
        })) : void 0;
        let UU = !0;
        const EU = () => {
            UU && (UU = !1, HU(!0))
          },
          sU = "function" === typeof window.requestIdleCallback,
          hU = sU ? window.requestIdleCallback(EU, {
            timeout: XU
          }) : void 0,
          DU = setTimeout(EU, sU ? XU : dU);
        return () => {
          UU = !1, clearTimeout(DU), void 0 !== hU && window.cancelIdleCallback(hU)
        }
      }), [aU, pU]), aU
    }
  },
  40545: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(76);

    function cU(UU, pU) {
      (0, EU.useLayoutEffect)((() => {
        if (!pU) return;
        const aU = document.documentElement.classList;
        return aU.add(UU), () => {
          aU.remove(UU)
        }
      }), [UU, pU])
    }
  },
  40127: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(76);

    function cU(UU) {
      let {
        attached: pU = !0,
        onWheel: aU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const cU = (0, EU.useRef)(aU);
      cU.current = aU, (0, EU.useEffect)((() => {
        if (!pU) return;
        const aU = UU.current;

        function EU(UU) {
          var pU;
          null === (pU = cU.current) || void 0 === pU || pU.call(cU), Math.abs(UU.deltaY) <= Math.abs(UU.deltaX) || aU.scrollWidth <= aU.clientWidth || (UU.preventDefault(), aU.scrollLeft += UU.deltaY)
        }
        return aU.addEventListener("wheel", EU, {
          passive: !1
        }), () => {
          aU.removeEventListener("wheel", EU)
        }
      }), [UU, pU])
    }
  },
  40385: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => DU,
      e: () => vU
    });
    var EU = aU(13863),
      cU = aU(31),
      XU = aU(2010),
      dU = aU(40364),
      HU = aU(40378);
    const sU = "bedwarsShopKey";
    let hU = null;

    function DU(UU, pU) {
      const aU = (0, HU.K)(UU, (UU => (0, dU.c)(pU, UU, (0, EU.e)(UU, null))));
      JSON.stringify(aU) !== JSON.stringify(hU) && (hU = aU, cU.n.Ov(sU, aU, !0))
    }

    function vU() {
      return (0, XU.e)(sU, hU)
    }
  },
  40378: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => DU,
      D: () => IU,
      H: () => bU,
      K: () => zU,
      M: () => lU,
      P: () => qU,
      R: () => fU,
      U: () => rU,
      c: () => VU,
      g: () => sU,
      h: () => AU,
      k: () => RU,
      n: () => nU,
      p: () => WU,
      t: () => vU,
      x: () => hU
    });
    var EU = aU(40382),
      cU = aU(40364),
      XU = aU(1473);
    const dU = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      HU = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function sU(UU, pU) {
      return (0, XU.v)(UU, pU) ? "upright" : (0, XU.k)(UU, pU) ? "phone" : "wide"
    }

    function hU(UU) {
      return null === UU || "recycle" === UU
    }

    function DU(UU) {
      return "done" === UU || "lost" === UU
    }

    function vU(UU) {
      return Object.keys(UU).some((pU => !!UU[pU].bedwars))
    }

    function AU(UU) {
      const pU = [],
        aU = [];
      for (const EU of (0, cU.j)(UU)) {
        const cU = UU[EU].bedwars;
        cU ? pU.push({
          categoryKey: EU,
          tab: cU.tab
        }) : aU.push({
          categoryKey: EU,
          tab: null
        })
      }
      return [...pU, ...aU]
    }

    function nU(UU) {
      return AU(UU).map((UU => {
        let {
          categoryKey: pU
        } = UU;
        return pU
      }))
    }

    function MU(UU, pU) {
      var aU, EU;
      return null !== (aU = null === (EU = AU(UU).find((UU => {
        let {
          tab: aU
        } = UU;
        return pU(aU)
      }))) || void 0 === EU ? void 0 : EU.categoryKey) && void 0 !== aU ? aU : null
    }

    function KU(UU) {
      for (const aU in UU) {
        var pU;
        const EU = null === (pU = UU[aU].bedwars) || void 0 === pU ? void 0 : pU.grid;
        if (EU) return EU
      }
      return null
    }

    function VU(UU, pU) {
      const aU = KU(UU);
      return aU ? "upright" === pU ? {
        ...HU,
        columns: aU.uprightColumns,
        fullTiles: !0
      } : "phone" === pU ? {
        columns: aU.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...dU,
        columns: aU.columns
      } : "upright" === pU ? HU : dU
    }

    function bU(UU, pU) {
      return KU(UU) ? pU.maxRows : Math.min(pU.maxRows, FU(UU, pU))
    }

    function CU(UU, pU, aU) {
      const EU = new Map;
      for (const {
          categoryKey: cU,
          tab: XU
        }
        of AU(UU)) {
        if (hU(XU)) continue;
        const dU = UU[cU].items,
          HU = Math.max(1, TU(dU, pU.columns, fU(UU, cU, aU))),
          sU = WU(dU) ? HU : 0;
        EU.set(`${HU}:${sU}`, {
          rows: HU,
          chipRows: sU
        })
      }
      return [...EU.values()]
    }

    function rU(UU, pU, aU) {
      return `max(${[{rows:bU(UU,pU),chipRows:0},...CU(UU,pU,aU)].map((UU=>{let{rows:pU,chipRows:aU}=UU;return`
      $ {
        pU
      }*
      var (--bwTileH) + $ {
        aU
      }*
      var (--bwChipH) + $ {
        pU - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function TU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const EU = null !== aU && void 0 !== aU ? aU : Math.ceil(lU(UU).length / pU);
      return RU(UU).length > 0 ? EU + 1 : EU
    }

    function fU(UU, pU, aU) {
      var EU;
      const cU = KU(UU);
      return "upright" === aU && cU && null !== (EU = UU[pU].bedwars) && void 0 !== EU && EU.transposeUpright ? cU.columns : null
    }

    function WU(UU) {
      return Object.values(UU).some((UU => {
        var pU;
        return void 0 !== (null === (pU = UU.bedwars) || void 0 === pU ? void 0 : pU.chipIn)
      }))
    }

    function qU(UU, pU) {
      const aU = UU.bedwars;
      return null !== aU && void 0 !== aU && aU.lost ? "lost" : !1 === UU.canBuy || null !== aU && void 0 !== aU && aU.tiers && aU.tiers.owned >= aU.tiers.total ? "done" : pU ? "buy" : "short"
    }

    function lU(UU) {
      return (0, cU.j)(UU).filter((pU => {
        var aU;
        return !(null !== (aU = UU[pU].bedwars) && void 0 !== aU && aU.board)
      }))
    }

    function RU(UU) {
      const pU = [];
      for (const cU of EU.g)
        for (const EU in UU) {
          var aU;
          (null === (aU = UU[EU].bedwars) || void 0 === aU ? void 0 : aU.board) === cU && pU.push({
            stat: cU,
            itemKey: EU
          })
        }
      return pU
    }

    function FU(UU, pU) {
      let {
        columns: aU
      } = pU, EU = 1;
      for (const {
          categoryKey: cU,
          tab: XU
        }
        of AU(UU)) hU(XU) || (EU = Math.max(EU, TU(UU[cU].items, aU)));
      return EU
    }
    const PU = ["quickBuy", "luckyBlocks"];

    function IU(UU) {
      return null !== UU && PU.includes(UU)
    }

    function ZU(UU) {
      var pU;
      return null !== (pU = MU(UU, IU)) && void 0 !== pU ? pU : MU(UU, (UU => "upgrades" === UU))
    }

    function xU(UU, pU) {
      const aU = MU(UU, IU);
      return null !== aU && Object.values(UU[aU].items).some(pU)
    }

    function zU(UU, pU) {
      return vU(UU) ? {
        opens: ZU(UU),
        goldDot: xU(UU, pU)
      } : null
    }
  },
  40270: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => fU
    });
    aU(40279);
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(40265);

    function HU(UU, pU) {
      return Math.max(1, Math.round(UU * pU))
    }

    function sU(UU, pU) {
      const aU = pU * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        EU = hU(UU, pU),
        cU = vU(UU.lineThickness * aU, EU),
        XU = HU(UU.lineLength, aU),
        dU = Math.round(UU.gap * aU),
        sU = UU.outline > 0 ? HU(UU.outline, aU) : 0,
        MU = [];
      if (UU.lines && (MU.push({
          x: cU + dU,
          y: 0,
          w: XU,
          h: cU,
          arm: "right"
        }), MU.push({
          x: -dU - XU,
          y: 0,
          w: XU,
          h: cU,
          arm: "left"
        }), MU.push({
          x: 0,
          y: cU + dU,
          w: cU,
          h: XU,
          arm: "down"
        }), UU.tStyle || MU.push({
          x: 0,
          y: -dU - XU,
          w: cU,
          h: XU,
          arm: "up"
        }), 0 === dU && MU.push({
          x: 0,
          y: 0,
          w: cU,
          h: cU
        })), UU.dot) {
        const pU = vU(UU.dotSize * aU, EU),
          XU = UU.lines && 0 === dU && UU.dotSize > UU.lineThickness ? Math.max(pU, cU + 2) : pU,
          HU = (cU - XU) / 2;
        MU.push({
          x: HU,
          y: HU,
          w: XU,
          h: XU
        })
      }
      const KU = MU.map((UU => ({
        ...UU,
        x: UU.x - sU,
        y: UU.y - sU,
        w: UU.w + 2 * sU,
        h: UU.h + 2 * sU
      })));
      let VU = null,
        bU = null;
      if (UU.circle) {
        const pU = HU(UU.circleThickness, aU),
          XU = AU(DU(UU, aU), EU),
          dU = (cU - XU) / 2;
        VU = nU(dU, XU, pU), sU > 0 && (bU = nU(dU - sU, XU + 2 * sU, pU + 2 * sU))
      }
      return {
        cell: cU,
        fills: MU,
        outlines: sU > 0 ? KU : [],
        ring: VU,
        ringOutline: bU
      }
    }

    function hU(UU, pU) {
      return UU.lines ? HU(UU.lineThickness, pU) % 2 : UU.dot ? HU(UU.dotSize, pU) % 2 : DU(UU, pU) % 2
    }

    function DU(UU, pU) {
      return Math.round(UU.circleRadius * pU * 2 + HU(UU.circleThickness, pU))
    }

    function vU(UU, pU) {
      return Math.max(2 - pU, 2 * Math.round((UU - pU) / 2) + pU)
    }

    function AU(UU, pU) {
      return UU + (UU % 2 === pU ? 0 : 1)
    }

    function nU(UU, pU, aU) {
      const EU = 2 * aU >= pU - 1;
      return {
        x: UU,
        y: UU,
        size: pU,
        border: Math.min(aU, Math.floor(pU / 2)),
        filled: EU
      }
    }

    function MU(UU, pU, aU) {
      const EU = Math.round((UU.left + UU.width / 2) * aU - pU / 2),
        cU = Math.round((UU.top + UU.height / 2) * aU - pU / 2);
      return {
        x: EU / aU - UU.left,
        y: cU / aU - UU.top
      }
    }
    var KU = aU(4855),
      VU = aU(1455);
    const bU = 1.4,
      CU = .999,
      rU = .001;

    function TU(UU) {
      return String(UU ? CU : rU)
    }

    function fU(UU) {
      return "classic" === UU.settings.style ? (0, VU.jsx)(lU, {
        ...UU
      }) : (0, VU.jsx)(uU, {
        ...UU
      })
    }
    const WU = .125;

    function qU(UU, pU) {
      const aU = {};
      if (UU.color !== dU.g.color && (aU.color = (0, dU.m)(UU.color)), UU.opacity !== dU.g.opacity && (aU.opacity = UU.opacity / 100), UU.outline !== dU.g.outline || UU.outlineColor !== dU.g.outlineColor) {
        const pU = UU.outline,
          EU = (0, dU.m)(UU.outlineColor);
        aU.textShadow = pU > 0 ? `-${pU}px 0 ${EU}, 0 ${pU}px ${EU}, ${pU}px 0 ${EU}, 0 -${pU}px ${EU}` : "none"
      }
      if (UU.size !== dU.g.size) {
        const EU = UU.size / 100;
        aU.fontSize = pU ? `calc(max(1.3rem, 18px) * ${EU})` : `calc(1.3rem * ${EU})`, aU.marginTop = `-${WU}em`, aU.transformOrigin = `50% calc(50% + ${WU}em)`
      }
      return aU
    }

    function lU(UU) {
      let {
        settings: pU,
        touch: aU,
        inPreview: EU,
        inEditor: dU,
        pressed: HU = !1,
        pressRef: sU
      } = UU;
      const hU = (0, XU.useRef)(null),
        DU = (0, XU.useRef)(null),
        vU = void 0 !== sU && pU.growOnClick;
      (0, XU.useLayoutEffect)((() => {
        if (sU && vU) return sU.current = UU => {
          hU.current && DU.current && (hU.current.style.opacity = TU(!UU), DU.current.style.opacity = TU(UU))
        }, () => {
          sU.current = null
        }
      }), [sU, vU]);
      const AU = UU => (0, VU.jsx)("div", {
        className: cU()("Crosshair", {
          Touch: aU,
          CrosshairInPreview: EU,
          CrosshairInEditor: dU || EU
        }),
        style: {
          transform: UU ? `scale(${bU})` : "scale(1)",
          ...qU(pU, aU)
        },
        children: "+"
      });
      return vU ? (0, VU.jsxs)(VU.Fragment, {
        children: [(0, VU.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: hU,
          style: {
            opacity: TU(!HU)
          },
          children: AU(!1)
        }), (0, VU.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: DU,
          style: {
            opacity: TU(HU)
          },
          children: AU(!0)
        })]
      }) : AU(HU && pU.growOnClick)
    }

    function RU(UU, pU) {
      return UU / pU + "px"
    }

    function FU(UU, pU, aU, EU) {
      return {
        ...ZU(UU, pU, aU),
        width: RU(UU.w, aU),
        height: RU(UU.h, aU),
        background: EU
      }
    }

    function PU(UU, pU, aU) {
      return {
        left: RU(UU.x, pU),
        top: RU(UU.y, pU),
        width: RU(UU.size, pU),
        height: RU(UU.size, pU),
        borderWidth: RU(UU.border, pU),
        borderColor: aU,
        background: UU.filled ? aU : void 0
      }
    }
    const IU = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function ZU(UU, pU, aU) {
      const [EU, cU] = UU.arm ? IU[UU.arm] : [0, 0], XU = Math.round(pU * aU);
      return {
        left: RU(UU.x + EU * XU, aU),
        top: RU(UU.y + cU * XU, aU)
      }
    }

    function xU(UU) {
      return UU.arm ? {
        "data-arm": UU.arm,
        "data-x": UU.x,
        "data-y": UU.y
      } : {}
    }

    function zU(UU) {
      return {
        x: Number(UU.dataset.x),
        y: Number(UU.dataset.y),
        arm: UU.dataset.arm
      }
    }

    function BU(UU) {
      const [pU, aU] = (0, XU.useState)({
        box: {
          left: 0,
          top: 0,
          width: 0,
          height: 0
        },
        dpr: 1
      });
      return (0, XU.useLayoutEffect)((() => {
        const pU = UU.current;
        if (!pU) return;
        const EU = () => {
          const UU = pU.getBoundingClientRect(),
            EU = window.devicePixelRatio || 1;
          aU((pU => pU.dpr === EU && pU.box.left === UU.left && pU.box.top === UU.top && pU.box.width === UU.width && pU.box.height === UU.height ? pU : {
            box: {
              left: UU.left,
              top: UU.top,
              width: UU.width,
              height: UU.height
            },
            dpr: EU
          }))
        };
        EU();
        const cU = new ResizeObserver(EU);
        cU.observe(pU);
        const XU = (0, KU.k)(EU);
        return window.addEventListener("scroll", EU, !0), () => {
          cU.disconnect(), XU(), window.removeEventListener("scroll", EU, !0)
        }
      }), [UU]), pU
    }

    function uU(UU) {
      let {
        settings: pU,
        inPreview: aU,
        inEditor: EU,
        pressed: HU = !1,
        spread: hU,
        spreadRef: DU
      } = UU;
      const vU = (0, XU.useRef)(null),
        {
          box: AU,
          dpr: nU
        } = BU(vU),
        KU = (0, XU.useRef)(nU);
      KU.current = nU;
      const CU = sU(pU, nU, HU && pU.growOnClick ? bU : 1),
        rU = MU(AU, CU.cell, nU),
        TU = (0, dU.m)(pU.color),
        fU = (0, dU.m)(pU.outlineColor),
        WU = (0, XU.useRef)(0);
      (0, XU.useLayoutEffect)((() => {
        if (DU) return DU.current = UU => {
          var pU;
          WU.current = UU, null === (pU = vU.current) || void 0 === pU || pU.querySelectorAll("[data-arm]").forEach((pU => {
            Object.assign(pU.style, ZU(zU(pU), UU, KU.current))
          }))
        }, () => {
          DU.current = null
        }
      }), [DU]);
      const qU = null !== hU && void 0 !== hU ? hU : WU.current;
      return (0, VU.jsx)("div", {
        ref: vU,
        className: cU()("CrosshairShapes", {
          CrosshairInPreview: aU,
          CrosshairInEditor: EU || aU,
          CrosshairSpreads: void 0 !== DU
        }),
        children: (0, VU.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: rU.x,
            top: rU.y,
            opacity: pU.opacity / 100
          },
          children: (0, VU.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [CU.ringOutline && (0, VU.jsx)("div", {
              className: "CrosshairRing",
              style: PU(CU.ringOutline, nU, fU)
            }), CU.outlines.map(((UU, pU) => (0, VU.jsx)("div", {
              className: "CrosshairPart",
              ...xU(UU),
              style: FU(UU, qU, nU, fU)
            }, `o${pU}`))), CU.ring && (0, VU.jsx)("div", {
              className: "CrosshairRing",
              style: PU(CU.ring, nU, TU)
            }), CU.fills.map(((UU, pU) => (0, VU.jsx)("div", {
              className: "CrosshairPart",
              ...xU(UU),
              style: FU(UU, qU, nU, TU)
            }, `f${pU}`)))]
          })
        })
      })
    }
  },
  40283: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      i: () => bU,
      m: () => VU
    });
    var EU = aU(40265);
    const cU = "XH1-",
      XU = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      dU = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      HU = ["color", "outlineColor"],
      sU = 1 + 3 * HU.length + dU.length + 1,
      hU = Math.ceil(8 * sU / Math.log2(62)),
      DU = cU.length + hU;

    function vU(UU) {
      let pU = 90;
      for (const aU of UU) pU = 31 * pU + aU & 255;
      return pU
    }
    const AU = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      nU = BigInt(AU.length);

    function MU(UU, pU) {
      let aU = 0n;
      for (const cU of UU) aU = aU << 8n | BigInt(cU);
      let EU = "";
      for (let cU = 0; cU < pU; cU++) EU = AU[Number(aU % nU)] + EU, aU /= nU;
      return EU
    }

    function KU(UU, pU) {
      let aU = 0n;
      for (const cU of UU) {
        const UU = AU.indexOf(cU);
        if (UU < 0) return null;
        aU = aU * nU + BigInt(UU)
      }
      if (aU >> BigInt(8 * pU) !== 0n) return null;
      const EU = [];
      for (let cU = 0; cU < pU; cU++) EU.unshift(Number(0xffn & aU)), aU >>= 8n;
      return EU
    }

    function VU(UU) {
      let pU = "shapes" === UU.style ? 1 : 0;
      XU.forEach(((aU, EU) => {
        UU[aU] && (pU |= 1 << EU + 1)
      }));
      const aU = [pU];
      for (const cU of HU) {
        const pU = (0, EU.i)(cU, UU[cU]);
        aU.push(pU >> 16 & 255, pU >> 8 & 255, 255 & pU)
      }
      for (const cU of dU) {
        const {
          min: pU,
          step: XU
        } = EU.e[cU];
        aU.push(Math.round(((0, EU.i)(cU, UU[cU]) - pU) / XU))
      }
      return aU.push(vU(aU)), cU + MU(aU, hU)
    }

    function bU(UU) {
      for (const pU of UU.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${hU}})`, "gi"))) {
        const UU = CU(KU(pU[1], sU));
        if (UU) return UU
      }
      return null
    }

    function CU(UU) {
      if (!UU || UU.length !== sU || vU(UU.slice(0, -1)) !== UU[UU.length - 1]) return null;
      const pU = UU[0],
        aU = {
          ...EU.g,
          style: 1 & pU ? "shapes" : "classic"
        };
      XU.forEach(((UU, EU) => {
        aU[UU] = 0 !== (pU & 1 << EU + 1)
      }));
      let cU = 1;
      for (const EU of HU) aU[EU] = UU[cU] << 16 | UU[cU + 1] << 8 | UU[cU + 2], cU += 3;
      for (const XU of dU) {
        const {
          min: pU,
          step: dU
        } = EU.e[XU];
        aU[XU] = (0, EU.i)(XU, pU + UU[cU] * dU), cU++
      }
      return aU
    }
  },
  40265: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU,
      g: () => cU,
      i: () => XU,
      m: () => hU,
      q: () => sU,
      t: () => DU,
      u: () => HU,
      y: () => dU
    });
    const EU = {
        opacity: {
          min: 5,
          max: 100,
          step: 1
        },
        outline: {
          min: 0,
          max: 4,
          step: .1
        },
        size: {
          min: 25,
          max: 400,
          step: 5
        },
        lineLength: {
          min: .5,
          max: 40,
          step: .5
        },
        lineThickness: {
          min: .5,
          max: 10,
          step: .5
        },
        gap: {
          min: 0,
          max: 40,
          step: .5
        },
        dotSize: {
          min: .5,
          max: 12,
          step: .5
        },
        circleRadius: {
          min: 1,
          max: 60,
          step: .5
        },
        circleThickness: {
          min: .5,
          max: 6,
          step: .5
        },
        color: {
          min: 0,
          max: 16777215,
          step: 1
        },
        outlineColor: {
          min: 0,
          max: 16777215,
          step: 1
        }
      },
      cU = Object.freeze({
        style: "classic",
        color: 16777215,
        opacity: 100,
        outline: 1.2,
        outlineColor: 0,
        growOnClick: !0,
        size: 100,
        lines: !0,
        lineLength: 6,
        lineThickness: 2,
        gap: 3,
        tStyle: !1,
        dot: !1,
        dotSize: 2,
        circle: !1,
        circleRadius: 10,
        circleThickness: 1,
        forGuns: !1
      });

    function XU(UU, pU) {
      var aU;
      const {
        min: XU,
        max: dU,
        step: HU
      } = EU[UU];
      if (!Number.isFinite(pU)) return cU[UU];
      const sU = (null !== (aU = String(HU).split(".")[1]) && void 0 !== aU ? aU : "").length,
        hU = Number((Math.round(pU / HU) * HU).toFixed(sU));
      return Math.min(dU, Math.max(XU, hU))
    }

    function dU(UU, pU, aU) {
      const EU = "number" === typeof aU ? XU(pU, aU) : aU;
      return {
        ...UU,
        [pU]: EU
      }
    }

    function HU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(cU).every((EU => aU.includes(EU) || UU[EU] === pU[EU]))
    }

    function sU(UU) {
      return HU(UU, cU)
    }

    function hU(UU) {
      return `#${UU.toString(16).padStart(6,"0")}`
    }

    function DU(UU) {
      const pU = /^#?([0-9a-f]{6})$/i.exec(UU.trim());
      return pU ? parseInt(pU[1], 16) : null
    }
  },
  40286: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU,
      h: () => vU,
      i: () => AU,
      j: () => nU
    });
    var EU = aU(76),
      cU = aU(43),
      XU = aU(40283),
      dU = aU(40265);
    const HU = "crosshairCode";
    let sU = null;
    const hU = new Set;

    function DU() {
      if (null === sU) {
        var UU;
        const pU = cU.g.getItem(HU);
        sU = null !== (UU = "string" === typeof pU ? (0, XU.i)(pU) : null) && void 0 !== UU ? UU : dU.g
      }
      return sU
    }

    function vU(UU) {
      sU = UU, (0, dU.q)(UU) ? cU.g.removeItem(HU) : cU.g.setItem(HU, (0, XU.m)(UU));
      for (const pU of hU) pU()
    }

    function AU(UU) {
      return hU.add(UU), () => {
        hU.delete(UU)
      }
    }

    function nU() {
      const [UU, pU] = (0, EU.useState)(DU);
      return (0, EU.useEffect)((() => {
        const UU = () => {
          pU(DU())
        };
        return UU(), AU(UU)
      }), []), UU
    }
  },
  40312: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => CU,
      f: () => nU,
      g: () => bU,
      k: () => rU,
      m: () => fU
    });
    var EU = aU(76),
      cU = aU(467),
      XU = aU(28),
      dU = aU(1436),
      HU = aU(5483),
      sU = aU(5489),
      hU = aU(31);
    let DU = null;

    function vU(UU, pU) {
      const aU = (0, dU.m)(UU, cU.t.CUSTOMISATION) && (0, dU.B)(UU) !== cU.t.CUSTOMISATION;
      DU = aU ? pU : null
    }

    function AU(UU) {
      null === DU || (0, dU.m)(UU, cU.t.CUSTOMISATION) || (DU = null)
    }

    function nU() {
      DU = null
    }

    function MU(UU) {
      const pU = UU.getOwnedCosmeticPacks(),
        aU = (0, sU.c)(UU.dailyDrop, pU);
      return (UU, EU) => (0, HU.u)(UU, EU, pU) || (0, sU.d)(aU, UU, EU)
    }

    function KU(UU, pU) {
      const aU = {};
      for (const EU of Object.keys(UU)) {
        const cU = UU[EU];
        void 0 !== cU && pU(EU, cU) && (aU[EU] = cU)
      }
      return aU
    }

    function VU(UU, pU, aU, EU, cU) {
      const XU = {},
        dU = {};
      let HU = !1,
        sU = !1;
      for (const DU of Object.keys(UU)) {
        const hU = UU[DU];
        if (void 0 === hU || aU[DU] !== EU[DU]) continue;
        const vU = cU(DU, hU);
        pU[DU] !== hU || vU ? (XU[DU] = hU, dU[DU] = vU, HU ||= vU) : sU = !0
      }
      if (!HU) return {};
      if (!sU) return XU;
      const hU = {};
      for (const DU of Object.keys(XU)) dU[DU] && (hU[DU] = XU[DU]);
      return hU
    }

    function bU(UU, pU) {
      return null === DU || (0, dU.B)(UU) !== cU.t.CUSTOMISATION || DU.account !== pU ? null : DU
    }

    function CU(UU) {
      const pU = bU(XU.e.get("menuStack"), UU.whamm);
      if (null === pU) return null;
      const aU = VU(pU.triedOn, pU.lockedThen, pU.worn, UU.getPlayerCosmetics(), MU(UU));
      return {
        ...pU,
        triedOn: aU
      }
    }

    function rU(UU) {
      (0, EU.useEffect)((() => {
        nU()
      }), []);
      const [pU] = (0, EU.useState)((() => CU(UU)));
      return pU
    }

    function TU(UU, pU, aU, EU) {
      return {
        ...pU,
        account: UU.whamm,
        scrollTop: aU,
        worn: {
          ...UU.getPlayerCosmetics()
        },
        lockedThen: KU(pU.triedOn, EU)
      }
    }

    function fU(UU, pU, aU) {
      const cU = (0, EU.useRef)({
        userContext: UU,
        state: pU,
        scrollTop: aU
      });
      cU.current = {
        userContext: UU,
        state: pU,
        scrollTop: aU
      }, (0, EU.useEffect)((() => () => {
        const UU = cU.current;
        vU(XU.e.get("menuStack"), TU(UU.userContext, UU.state, UU.scrollTop(), MU(UU.userContext)))
      }), [])
    }
    hU.n.subscribe("appManagerUpdated|menuStack", (UU => {
      AU(UU)
    }))
  },
  40215: (UU, pU, aU) => {
    function EU(UU, pU) {
      return pU || "hotbar" !== UU
    }

    function cU(UU, pU) {
      const aU = UU.hudInfoPosition;
      return null !== aU && EU(aU, pU) ? aU : "bottomLeft"
    }
    aU.d(pU, {
      c: () => EU,
      e: () => cU
    })
  },
  40102: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      f: () => HU,
      g: () => XU,
      j: () => sU
    });
    var EU = aU(76),
      cU = aU(89);
    const XU = (0, EU.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      dU = (0, EU.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function HU(UU) {
      let {
        children: pU
      } = UU;
      const aU = (0, EU.useContext)(XU).page;
      return null === aU ? null : (0, cU.createPortal)(pU, aU)
    }

    function sU(UU) {
      const pU = (0, EU.useContext)(dU);
      (0, EU.useLayoutEffect)((() => {
        if (UU) return pU((UU => UU + 1)), () => {
          pU((UU => UU - 1))
        }
      }), [UU, pU])
    }
  },
  40119: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU
    });
    var EU = aU(1932),
      cU = aU(1455);

    function XU(UU) {
      let {
        icon: pU
      } = UU;
      return "string" === typeof pU ? (0, cU.jsx)(EU.d, {
        name: pU
      }) : (0, cU.jsx)(pU, {})
    }
  },
  11328: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => AU
    });
    var EU = aU(76);
    const cU = "data-tab-swipe-ignore",
      XU = {
        [cU]: ""
      },
      dU = 60,
      HU = 2.5,
      sU = 700,
      hU = 24,
      DU = `input, textarea, select, [contenteditable], [${cU}]`;

    function vU(UU, pU) {
      for (let aU = UU; null !== aU && aU !== pU; aU = aU.parentElement)
        if (aU.scrollWidth > aU.clientWidth + 1) {
          const UU = getComputedStyle(aU).overflowX;
          if ("auto" === UU || "scroll" === UU) return !0
        } return !1
    }

    function AU(UU, pU, aU) {
      const cU = (0, EU.useRef)(aU);
      cU.current = aU, (0, EU.useEffect)((() => {
        const aU = UU.current;
        if (!pU || null === aU) return;
        let EU = null;
        const XU = UU => {
            EU = null;
            const pU = UU.touches[0];
            1 !== UU.touches.length || !(UU.target instanceof Element) || pU.clientX < hU || pU.clientX > window.innerWidth - hU || null !== UU.target.closest(DU) || (EU = {
              x: pU.clientX,
              y: pU.clientY,
              time: UU.timeStamp,
              target: UU.target
            })
          },
          AU = UU => {
            const pU = EU;
            if (EU = null, null === pU || UU.touches.length > 0 || UU.timeStamp - pU.time > sU) return;
            const XU = UU.changedTouches[0],
              hU = XU.clientX - pU.x,
              DU = XU.clientY - pU.y;
            Math.abs(hU) >= dU && Math.abs(hU) >= HU * Math.abs(DU) && !vU(pU.target, aU) && cU.current(hU < 0 ? 1 : -1)
          },
          nU = () => {
            EU = null
          };
        return aU.addEventListener("touchstart", XU, {
          passive: !0
        }), aU.addEventListener("touchend", AU, {
          passive: !0
        }), aU.addEventListener("touchcancel", nU, {
          passive: !0
        }), () => {
          aU.removeEventListener("touchstart", XU), aU.removeEventListener("touchend", AU), aU.removeEventListener("touchcancel", nU)
        }
      }), [UU, pU])
    }
  },
  40203: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      f: () => EU
    });
    const EU = "image/jpeg",
      cU = "jpg"
  },
  40206: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU,
      g: () => hU,
      k: () => DU
    });
    var EU = aU(2395),
      cU = aU(7013),
      XU = aU(106),
      dU = aU(2489),
      HU = aU(40203);

    function sU() {
      return !(0, XU.isMobileApp)() || EU.appBridge.supports("photos")
    }
    async function hU(UU) {
      var pU, aU;
      if ((0, XU.isMobileApp)()) {
        const {
          saved: pU
        } = await EU.appBridge.request("photos.save", {
          data: await (0, cU.f)(UU),
          mimeType: HU.f
        });
        return pU ? "saved" : "denied"
      }
      return (0, XU.isIOS)() && null !== (pU = (aU = navigator).canShare) && void 0 !== pU && pU.call(aU, {
        files: [UU]
      }) ? DU(UU) : ((0, dU.e)(UU, UU.name), "saved")
    }
    async function DU(UU) {
      try {
        return await navigator.share({
          files: [UU]
        }), "shared"
      } catch (pU) {
        if (pU instanceof DOMException && "AbortError" === pU.name) return "Fp";
        if (pU instanceof DOMException && "NotAllowedError" === pU.name) return "needsTap";
        throw pU
      }
    }
  },
  40200: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => KU,
      f: () => VU,
      i: () => bU,
      j: () => TU
    });
    var EU = aU(28),
      cU = aU(40144),
      XU = aU(2231),
      dU = aU(13930);
    const HU = 64,
      sU = 8;

    function hU(UU) {
      for (let pU = 0; pU < UU.length; pU += 4)
        if (UU[pU] > sU || UU[pU + 1] > sU || UU[pU + 2] > sU) return !1;
      return !0
    }
    async function DU(UU) {
      try {
        const pU = await createImageBitmap(UU, {
          resizeWidth: HU,
          resizeHeight: HU,
          resizeQuality: "high"
        });
        try {
          const UU = document.createElement("canvas");
          UU.width = HU, UU.height = HU;
          const aU = UU.getContext("2d", {
            willReadFrequently: !0
          });
          return aU.drawImage(pU, 0, 0, HU, HU), hU(aU.getImageData(0, 0, HU, HU).data)
        } finally {
          pU.close()
        }
      } catch (pU) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", pU), !1
      }
    }
    var vU = aU(40203);
    const AU = 8294400,
      nU = .92,
      MU = 3;
    class KU extends Error {
      constructor(UU) {
        super(`The photo came out blank ${UU} times`), this.name = "BlankPhotoError"
      }
    }

    function VU() {
      (0, XU.l)(), EU.e.set({
        screenshotMode: !0
      })
    }

    function bU() {
      EU.e.set({
        screenshotMode: !1
      })
    }

    function CU(UU, pU, aU) {
      const EU = Math.max(1, UU),
        cU = Math.max(1, pU),
        XU = Math.min(Math.max(1, aU), Math.sqrt(AU / (EU * cU)));
      return {
        width: Math.round(EU * XU),
        height: Math.round(cU * XU),
        scale: XU
      }
    }
    async function rU(UU, pU) {
      let aU = 0;
      for (; aU < MU;) {
        let cU;
        try {
          cU = await UU()
        } catch (EU) {
          if (0 === aU) throw EU;
          return {
            outcome: "failed",
            error: EU,
            blanks: aU
          }
        }
        if (!await pU(cU)) return {
          outcome: "saved",
          blob: cU,
          blanks: aU
        };
        aU++
      }
      return {
        outcome: "refused",
        blanks: aU
      }
    }
    async function TU() {
      const UU = performance.now(),
        pU = await rU((async () => {
          const {
            width: UU,
            height: pU,
            scale: aU
          } = CU(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await cU.devTools.capturePhoto(UU, pU, {
            scale: aU,
            type: vU.f,
            quality: nU
          })).blob
        }), DU);
      if (pU.blanks > 0) {
        const EU = (0, dU.c)();
        aU.e(359).then((() => aU(45575))).then((aU => {
          let {
            reportBlankPhoto: cU
          } = aU;
          cU(pU.blanks, pU.outcome, UU, EU)
        })).catch((UU => {
          console.warn("Screenshot mode: couldn't report a blank photo", UU)
        }))
      }
      switch (pU.outcome) {
        case "saved":
          return new File([pU.blob], fU(new Date), {
            type: vU.f
          });
        case "refused":
          throw new KU(pU.blanks);
        case "failed":
          throw pU.error
      }
    }

    function fU(UU) {
      const pU = UU => String(UU).padStart(2, "0");
      return `bloxd-${`${UU.getFullYear()}${pU(UU.getMonth()+1)}${pU(UU.getDate())}`}-${`${pU(UU.getHours())}${pU(UU.getMinutes())}${pU(UU.getSeconds())}`}.${vU.e}`
    }
  },
  40364: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      c: () => XU,
      e: () => cU,
      h: () => sU,
      j: () => dU
    });
    var EU = aU(455);

    function cU(UU, pU) {
      return !(0, EU.I)(pU) && !(0, EU.I)(UU) && pU in UU
    }

    function XU(UU, pU, aU) {
      var cU, XU;
      return (isNaN(aU) || (0, EU.I)(pU.currency) || !(0, EU.I)(UU) && pU.currency in UU && aU <= UU[pU.currency].amount) && (null === (cU = pU.canBuy) || void 0 === cU || cU) && !(null !== (XU = pU.hidden) && void 0 !== XU && XU)
    }

    function dU(UU) {
      return UU ? Object.keys(UU).sort(((pU, aU) => {
        var EU, cU, XU, dU;
        const HU = (null !== (EU = null === (cU = UU[aU]) || void 0 === cU ? void 0 : cU.sortPriority) && void 0 !== EU ? EU : 0) - (null !== (XU = null === (dU = UU[pU]) || void 0 === dU ? void 0 : dU.sortPriority) && void 0 !== XU ? XU : 0);
        return 0 !== HU ? HU : pU.localeCompare(aU)
      })) : []
    }
    const HU = 3e3,
      sU = "openShopOnCategory"
  },
  40537: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      c: () => HU
    });
    var EU = aU(76),
      cU = aU(8450),
      XU = aU(106),
      dU = aU(2820);

    function HU(UU, pU, aU, dU) {
      (0, EU.useEffect)((() => {
        var EU;
        const HU = (0, cU.d)();
        if (!pU || null === HU || (0, XU.isMobileApp)()) return;
        const sU = null === (EU = UU.current) || void 0 === EU ? void 0 : EU.querySelector(aU);
        return sU ? HU(sU, dU) : void 0
      }), [UU, pU, aU, dU])
    }

    function sU(UU) {
      const pU = (0, EU.useRef)(null);
      return HU(pU, UU, ".InvenBody", (0, dU.j)("inventory", (UU => null !== UU.chest)) ? "chest" : "inventory"), pU
    }
  },
  40321: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      f: () => hU
    });
    var EU = aU(76);
    const cU = 48,
      XU = 2,
      dU = 30,
      HU = CSS.supports("content-visibility", "auto");

    function sU(UU, pU) {
      return 0 !== pU.seq && UU.includes(pU.tab) ? pU.tab : UU[0]
    }

    function hU(UU, pU, aU) {
      let hU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const DU = (0, EU.useRef)(null),
        vU = (0, EU.useRef)(null !== hU && void 0 !== hU ? hU : 0),
        AU = (0, EU.useRef)(hU),
        nU = (0, EU.useRef)(new Map),
        MU = (0, EU.useRef)(null),
        KU = (0, EU.useRef)(null),
        [VU, bU] = (0, EU.useState)(new Set);

      function CU() {
        null !== KU.current && (cancelAnimationFrame(KU.current), KU.current = null)
      }

      function rU(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dU;
        const HU = DU.current,
          sU = HU.scrollTop,
          hU = UU();
        HU.scrollTop = hU, vU.current = pU ? hU : HU.scrollTop;
        const AU = HU.scrollTop === sU ? EU + 1 : 0;
        if (cU <= 1 || AU > XU && (!pU || Math.abs(HU.scrollTop - hU) < 1)) return KU.current = null, void aU();
        KU.current = requestAnimationFrame((() => {
          rU(UU, pU, aU, AU, cU - 1)
        }))
      }

      function TU() {
        if (null !== KU.current) return;
        const pU = DU.current;
        vU.current = pU.scrollTop;
        const EU = pU.getBoundingClientRect().top,
          XU = pU.scrollTop + pU.clientHeight >= pU.scrollHeight - 2;
        let dU = UU[0];
        for (const aU of UU) {
          const UU = nU.current.get(aU);
          UU && (XU || UU.getBoundingClientRect().top <= EU + cU) && (dU = aU)
        }
        dU !== MU.current && (MU.current = dU, aU(dU))
      }
      return (0, EU.useEffect)((() => {
        if (HU) return;
        const UU = new Map;
        for (const [aU, EU] of nU.current) UU.set(EU, aU);
        const pU = new IntersectionObserver((pU => {
          const aU = pU.filter((UU => UU.isIntersecting));
          aU.length > 0 && bU((pU => {
            const EU = new Set(pU);
            for (const cU of aU) EU.add(UU.get(cU.target));
            return EU
          }))
        }), {
          root: DU.current,
          rootMargin: "100% 0px"
        });
        for (const aU of UU.keys()) pU.observe(aU);
        return () => {
          pU.disconnect()
        }
      }), [UU]), (0, EU.useLayoutEffect)((() => {
        const EU = AU.current;
        if (AU.current = null, null !== EU) return rU((() => EU), !0, TU), CU;
        const cU = 0 === pU.seq || UU.includes(pU.tab) || null === MU.current ? sU(UU, pU) : MU.current;
        MU.current = cU, aU(cU);
        const XU = nU.current.get(pU.tab);
        if (0 !== pU.seq && XU) {
          const UU = DU.current;
          rU((() => UU.scrollTop + XU.getBoundingClientRect().top - UU.getBoundingClientRect().top), !1, (() => {}))
        }
        return CU
      }), [pU]), {
        listRef: DU,
        scrollTop: () => vU.current,
        listProps: {
          onScroll: TU,
          onWheel: CU,
          onTouchStart: CU,
          onPointerDown: CU,
          onKeyDown: CU
        },
        isSectionDrawn: UU => HU || VU.has(UU),
        sectionRef: UU => pU => {
          pU ? nU.current.set(UU, pU) : nU.current.delete(UU)
        }
      }
    }
  },
  40413: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU,
      h: () => sU,
      k: () => HU
    });
    var EU = aU(139);
    const cU = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let XU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      dU = cU;
    new Map, new Map, new Map;

    function HU(UU) {
      var pU;
      return null !== (pU = (0, EU.c)(XU, UU)) && void 0 !== pU ? pU : null
    }

    function sU(UU) {
      var pU;
      return null !== (pU = (0, EU.c)(dU, UU)) && void 0 !== pU ? pU : null
    }

    function hU(UU, pU) {
      const aU = UU[pU];
      return void 0 === aU || null === ("pet" === pU ? HU(aU) : sU(aU)) ? null : aU
    }
  },
  40296: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      d: () => dU,
      h: () => sU,
      j: () => hU,
      l: () => HU
    });
    var EU = aU(106),
      cU = aU(2489);
    const XU = ".bloxdreplay",
      dU = "application/octet-stream";

    function HU() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${XU}`
    }

    function sU() {
      return !(0, EU.isMobileApp)()
    }

    function hU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HU();
      return (0, cU.e)(new Blob([UU], {
        type: dU
      }), pU), pU
    }
  },
  11045: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      d: () => XU
    });
    var EU = aU(11029);
    let cU = {
      open: async () => {
        throw new Error(EU.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function XU(UU) {
      cU = UU
    }

    function dU() {
      return cU
    }
  },
  11029: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      e: () => hU,
      g: () => DU,
      k: () => sU
    });
    var EU = aU(31);
    const cU = 1500,
      XU = 1e3,
      dU = {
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
      HU = new Set(Object.values(dU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function sU(UU) {
      return UU instanceof Error && HU.has(UU.message) ? UU.message : void 0
    }

    function hU(UU) {
      EU.n.Ov("hideBottomMessage", UU.text)
    }

    function DU(UU) {
      var pU;
      const aU = null !== (pU = UU.timeoutMs) && void 0 !== pU ? pU : "Error" === UU.type ? cU : XU;
      EU.n.Ov("showBottomMessage", {
        message: UU.text,
        timeoutLength: aU,
        type: UU.type
      })
    }
  },
  11048: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU,
      g: () => HU,
      i: () => hU
    });
    var EU = aU(11034);
    const cU = (new TextEncoder).encode("BLXFOLLO"),
      XU = "w",
      dU = "m";

    function HU(UU, pU) {
      if (null === pU || !EU.c.test(pU.Uc)) return UU;
      const aU = (new TextEncoder).encode(`${pU.whole?XU:dU}${pU.Uc}`),
        HU = new Uint8Array(UU.length + aU.length + 1 + cU.length);
      return HU.set(UU), HU.set(aU, UU.length), HU[UU.length + aU.length] = aU.length, HU.set(cU, UU.length + aU.length + 1), HU
    }

    function sU(UU) {
      const pU = UU.length - cU.length - 1,
        aU = cU.every(((aU, EU) => UU[pU + 1 + EU] === aU));
      return pU < 0 || !aU || UU[pU] > pU ? -1 : pU
    }

    function hU(UU) {
      const pU = sU(UU);
      return pU < 0 ? UU : UU.subarray(0, pU - UU[pU])
    }

    function DU(UU) {
      const pU = sU(UU);
      if (pU < 0) return null;
      const aU = (new TextDecoder).decode(UU.subarray(pU - UU[pU], pU)),
        cU = aU.slice(1);
      return (aU[0] === XU || aU[0] === dU) && EU.c.test(cU) ? {
        Uc: cU,
        whole: aU[0] === XU
      } : null
    }

    function vU(UU, pU) {
      var aU;
      const EU = null !== (aU = pU.followEntityId) && void 0 !== aU ? aU : null;
      return null !== EU ? {
        Uc: EU,
        whole: !0 === pU.fromStart
      } : void 0 === pU.matchKey ? DU(UU) : null
    }
  },
  40258: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU,
      g: () => cU
    });
    var EU = aU(28);

    function cU(UU, pU) {
      return UU && !pU
    }

    function XU() {
      return cU(EU.e.get("isTouchScreen"), EU.e.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  13744: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      f: () => EU
    });
    const EU = "controllerOpenKeyboard",
      cU = "controllerKeyboardVisible"
  },
  13875: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => CU,
      f: () => WU,
      g: () => fU,
      j: () => TU,
      n: () => qU,
      r: () => lU
    });
    var EU = aU(153),
      cU = aU(76),
      XU = aU(2010),
      dU = aU(1609),
      HU = aU(31),
      sU = aU(43),
      hU = aU(13872);
    const DU = "quickChatPhrases",
      vU = "quickChatCustomPhrasesChanged",
      AU = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      nU = UU => {
        if ("string" !== typeof UU) return null;
        const pU = UU.trim().slice(0, EU.Vc).trim();
        return "" === pU || pU.startsWith("/") ? null : pU
      },
      MU = UU => {
        const pU = {};
        if (!Array.isArray(UU)) return pU;
        for (const aU of UU) {
          if (!Array.isArray(aU)) continue;
          const UU = hU.f.find((UU => AU[UU] === aU[0])),
            EU = nU(aU[1]);
          void 0 !== UU && null !== EU && (pU[UU] = EU)
        }
        return pU
      },
      KU = UU => hU.f.flatMap((pU => {
        const aU = UU[pU];
        return void 0 === aU ? [] : [
          [AU[pU], aU]
        ]
      }));
    let VU = MU(sU.g.getItem(DU));
    const bU = () => {
      VU = MU(sU.g.getItem(DU))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (UU => {
      UU.key !== sU.g.userKeyToStorageKey(DU) && null !== UU.key || (bU(), HU.n.Ov(vU, VU))
    }));
    const CU = () => VU,
      rU = UU => {
        VU = UU;
        const pU = KU(UU);
        0 === pU.length ? sU.g.removeItem(DU) : sU.g.setItem(DU, pU), HU.n.Ov(vU, UU)
      },
      TU = (UU, pU, aU) => {
        const EU = nU(pU),
          cU = {
            ...VU
          };
        null === EU || EU === aU ? delete cU[UU] : cU[UU] = EU, cU[UU] !== VU[UU] && rU(cU)
      },
      fU = UU => {
        if (void 0 !== VU[UU]) {
          const pU = {
            ...VU
          };
          delete pU[UU], rU(pU)
        }
      },
      WU = () => {
        Object.keys(VU).length > 0 && rU({})
      },
      qU = () => (0, XU.e)(vU, VU),
      lU = () => {
        const {
          t: UU
        } = (0, dU.J)(), pU = qU();
        return (0, cU.useMemo)((() => hU.f.map((aU => {
          var EU;
          return null !== (EU = pU[aU]) && void 0 !== EU ? EU : UU(aU)
        }))), [UU, pU])
      }
  },
  13872: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => EU,
      i: () => cU
    });
    const EU = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const cU = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(UU) {
          return !(UU - this.lastSendMs < 2e3) && (this.lastSendMs = UU, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      XU = (UU, pU, aU) => {
        if (!UU.startsWith("/")) return [];
        const EU = [];
        for (let cU = pU.length - 1; cU >= 0 && EU.length < aU; cU--) {
          const aU = pU[cU].trim();
          aU.startsWith(UU) && aU !== UU && !EU.includes(aU) && EU.push(aU)
        }
        return EU
      }
  },
  40402: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = (0, aU(1961).k)((UU => UU.PadLobbyShortcuts))
  },
  13963: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU
    });
    var EU = aU(28),
      cU = aU(3233),
      XU = aU(1897),
      dU = aU(1944);
    const HU = async () => {
      if ((0, dU.m)()) {
        if (!0 !== await XU.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== EU.e.get("gameState")) return
      }(0, cU.f)()
    }
  },
  8450: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU,
      e: () => cU
    });
    let EU = null;

    function cU(UU) {
      EU = UU
    }

    function XU() {
      return EU
    }
  },
  40150: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU
    });
    const EU = new Set(["chunkBorders"])
  },
  40144: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      coreDevTools: () => cU,
      devTools: () => XU
    });
    var EU = aU(1715);
    const cU = {
      tools: aU(40150).b,
      downloadScene: async () => {
        throw new Error("This client can't download the scene")
      },
      setAmbientLightIntensity: async () => {
        throw new Error("This client can't set the ambient light")
      },
      capturePhoto: async () => {
        throw new Error("No game is drawing yet")
      }
    };
    const XU = new class {
      constructor() {
        this.host = cU
      }
      setHost(UU) {
        this.host = null !== UU && void 0 !== UU ? UU : cU
      }
      supports(UU) {
        return this.host.tools.has(UU)
      }
      downloadScene(UU, pU) {
        return this.host.downloadScene(UU, pU)
      }
      setAmbientLightIntensity(UU) {
        return this.host.setAmbientLightIntensity(UU)
      }
      capturePhoto(UU, pU, aU) {
        return this.host.capturePhoto(UU, pU, aU)
      }
    };
    (0, EU.ub)((() => {
      XU.setHost(cU)
    }))
  },
  40435: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => hU
    });
    var EU = aU(2125),
      cU = aU(3828);

    function XU(UU) {
      var pU;
      return {
        ...cU.b.store,
        yaw: cU.b.store.yaw + (null !== (pU = EU.c[UU].previewYaw) && void 0 !== pU ? pU : 0)
      }
    }

    function dU(UU, pU) {
      UU instanceof Promise ? UU.then(pU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : pU(UU)
    }
    class HU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, dU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var pU;
        this.view = UU, null === (pU = this.opened) || void 0 === pU || pU.show(UU)
      }
      resize(UU, pU) {
        var aU;
        this.size = {
          width: UU,
          height: pU
        }, null === (aU = this.opened) || void 0 === aU || aU.resize(UU, pU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class sU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), dU(UU, (UU => {
          if (this.closed) UU.close();
          else {
            this.opened = UU, null !== this.size && UU.resize(...this.size);
            for (const [pU, aU] of this.cosmetics) UU.setCosmetic(pU, aU);
            null !== this.armour && UU.setArmour(this.armour), this.still && UU.setStill(!0), this.sceneShown && UU.showScene(!0), this.parked && UU.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, pU) {
        var aU;
        this.cosmetics.set(UU, pU), null === (aU = this.opened) || void 0 === aU || aU.setCosmetic(UU, pU)
      }
      setNametag(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setNametag(UU)
      }
      async untilNametagSet() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilNametagSet) || void 0 === pU ? void 0 : pU.call(UU))
      }
      playEmote(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.playEmote(UU)
      }
      setArmour(UU) {
        var pU;
        this.armour = UU, null === (pU = this.opened) || void 0 === pU || pU.setArmour(UU)
      }
      showScene(UU) {
        var pU;
        this.sceneShown = UU, null === (pU = this.opened) || void 0 === pU || pU.showScene(UU)
      }
      setParked(UU) {
        var pU;
        this.parked = UU, null === (pU = this.opened) || void 0 === pU || pU.setParked(UU)
      }
      setStill(UU) {
        var pU;
        this.still = UU, null === (pU = this.opened) || void 0 === pU || pU.setStill(UU)
      }
      setOrbit(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      setZoom(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setZoom(UU)
      }
      async untilDrawn(UU) {
        var pU;
        await this.ready, await (null === (pU = this.opened) || void 0 === pU ? void 0 : pU.untilDrawn(UU))
      }
      async untilShown() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilShown) || void 0 === pU ? void 0 : pU.call(UU))
      }
      lastShown() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.lastShown()) && void 0 !== UU ? UU : null
      }
      drawWaitState() {
        var UU, pU, aU;
        return null === this.opened ? {
          opened: "false"
        } : null !== (UU = null === (pU = (aU = this.opened).drawWaitState) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : {}
      }
      cantDraw() {
        var UU, pU, aU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU || null === (aU = pU.cantDraw) || void 0 === aU ? void 0 : aU.call(pU)) && void 0 !== UU && UU
      }
      resize() {
        for (var UU, pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        this.size = aU, null === (UU = this.opened) || void 0 === UU || UU.resize(...aU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const hU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(UU) {
        return new HU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new HU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new HU(this.current().openMobLineup(UU))
      }
      client() {
        return this.current().client
      }
      openCharacter(UU, pU) {
        return new sU(this.current().openCharacter(UU, pU))
      }
    }
  },
  40427: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU.e,
      f: () => XU,
      g: () => EU.h
    });
    var EU = aU(40435);
    class cU {
      constructor() {
        this.client = "wasm"
      }
      open(UU) {
        return aU.e(236).then((() => aU(14034))).then((UU => UU.loadWasmPreviews())).then((() => {
          const pU = EU.h.hostNow();
          if (pU === this) throw new Error("the wasm client's previews set no host");
          return UU(pU)
        }))
      }
      openMob(UU) {
        return this.open((pU => pU.openMob(UU)))
      }
      openPet(UU) {
        return this.open((pU => pU.openPet(UU)))
      }
      openMobLineup(UU) {
        return this.open((pU => pU.openMobLineup(UU)))
      }
      openCharacter(UU, pU) {
        return this.open((aU => aU.openCharacter(UU, pU)))
      }
    }

    function XU(UU) {
      return EU.h.openMobLineup(UU)
    }
    EU.h.setDefaultHost((() => new cU))
  },
  40350: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU,
      e: () => XU
    });
    const EU = new Map;

    function cU(UU) {
      var pU;
      return null === UU ? null : null !== (pU = EU.get(UU)) && void 0 !== pU ? pU : null
    }

    function XU(UU, pU) {
      return EU.set(UU, pU), () => {
        EU.get(UU) === pU && EU.delete(UU)
      }
    }
  },
  40396: (UU, pU, aU) => {
    aU.d(pU, {
      C: () => sU,
      D: () => DU,
      E: () => CU,
      c: () => XU,
      d: () => cU,
      h: () => HU,
      j: () => vU,
      l: () => hU,
      p: () => dU,
      q: () => KU,
      s: () => VU,
      t: () => rU,
      u: () => nU,
      y: () => AU
    });
    var EU = aU(153);
    const cU = "bedwarsHud:",
      XU = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function dU(UU) {
      if ("" !== UU) return {
        "--team": (0, EU.J)(UU),
        "--teamText": (0, EU.N)(UU)
      }
    }

    function HU(UU) {
      return `${(0,EU.H)(UU)} Bed`
    }

    function sU(UU) {
      const pU = /^_?(\w+) Bed$/.exec(UU);
      return pU ? (0, EU.A)(pU[1]) : null
    }

    function hU(UU, pU) {
      return UU(`${cU}team_${pU}`)
    }

    function DU(UU, pU) {
      return [...UU.filter((UU => {
        let [aU] = UU;
        return aU === pU
      })), ...UU.filter((UU => {
        let [aU] = UU;
        return aU !== pU
      }))]
    }

    function vU(UU, pU) {
      return UU(`${cU}phase_${pU}`)
    }

    function AU(UU) {
      switch (UU) {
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

    function nU(UU) {
      return "slowerRespawns" === UU ? "hourglass" : "shield-halved"
    }
    const MU = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function KU(UU, pU, aU) {
      return MU.has(pU) ? UU(`${cU}upgrade_${pU}`, {
        level: (0, EU.B)(aU)
      }) : UU("alarm" === pU && aU >= 2 ? `${cU}upgrade_recallAlarm` : `${cU}upgrade_${pU}`)
    }

    function VU(UU) {
      return UU.chest ? null : XU.map((pU => {
        let aU = 0;
        for (const cU of UU.player) {
          var EU;
          if ((null === cU || void 0 === cU ? void 0 : cU.name) === pU) aU += null !== (EU = cU.amount) && void 0 !== EU ? EU : 1
        }
        return aU
      })).join(",")
    }

    function bU(UU) {
      return UU.split(",").map(Number)
    }

    function CU(UU, pU) {
      const aU = null === pU ? void 0 : bU(pU);
      return Object.fromEntries(XU.map(((pU, EU) => {
        var cU;
        const XU = UU[pU],
          dU = null !== (cU = null === XU || void 0 === XU ? void 0 : XU.amount) && void 0 !== cU ? cU : 0,
          HU = null === XU || void 0 === XU ? void 0 : XU.inventoryAmount;
        return [pU, aU && void 0 !== HU ? Math.max(0, dU + aU[EU] - HU) : dU]
      })))
    }

    function rU(UU, pU) {
      const aU = bU(pU);
      return XU.every(((pU, EU) => {
        var cU;
        return (null === (cU = UU[pU]) || void 0 === cU ? void 0 : cU.inventoryAmount) === aU[EU]
      }))
    }
  },
  8898: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU.i,
      f: () => cU,
      j: () => EU.m
    });
    var EU = aU(8907);
    const cU = [!1, !0].flatMap((UU => ["terrain", "liquid", "model", "sky"].map((pU => ({
      strict: UU,
      program: pU
    })))))
  },
  11270: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      e: () => XU
    });
    var EU = aU(43);
    const cU = "shaderPack";
    async function XU() {
      var UU;
      let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (UU = await EU.f.getItem(cU, pU)) && void 0 !== UU ? UU : null
    }
  },
  14002: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      f: () => sU
    });
    var EU = aU(28),
      cU = aU(1846),
      XU = aU(106);
    const dU = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function HU() {
      return (0, XU.isMobile)() && "function" === typeof navigator.vibrate
    }
    const sU = new class {
      constructor(UU) {
        this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(UU, pU) {
        var aU;
        if (!this.deps.enabled()) return;
        const EU = dU[UU],
          cU = null !== pU && void 0 !== pU ? pU : EU.pattern;
        if (null === cU) return void console.warn("No vibration pattern for", UU);
        const XU = this.deps.now();
        XU - this.lastAnyAt < 40 && EU.priority < this.playingPriority || XU - (null !== (aU = this.lastAt.get(UU)) && void 0 !== aU ? aU : -1 / 0) < EU.minGapMs || XU < this.playingUntil && EU.priority < this.playingPriority || (this.lastAt.set(UU, XU), this.lastAnyAt = XU, this.playingUntil = XU + cU.reduce(((UU, pU) => UU + pU), 0), this.playingPriority = EU.priority, this.deps.vibrate(cU))
      }
    }({
      vibrate: UU => {
        navigator.vibrate([...UU])
      },
      now: () => performance.now(),
      enabled: () => HU() && EU.e.get("isTouchScreen") && EU.e.get("clientEscMenuOptions").vibration && !(0, cU.f)()
    })
  },
  40018: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => CU,
      d: () => hU,
      f: () => KU,
      i: () => MU
    });
    var EU = aU(434),
      cU = aU(1641),
      XU = aU(1577),
      dU = aU(1484),
      HU = aU(2476);
    const sU = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function hU(UU) {
      return sU[UU]
    }

    function DU(UU) {
      return (0, HU.b)(UU) ? "outdated" : UU instanceof EU.c ? 429 === UU.httpCode ? "busy" : "server" : "offline"
    }

    function vU(UU, pU, aU) {
      return (0, dU.postJsonWithMetricsCookiesAndJsonResponse)(`${XU.clientSideServerUrls.indexUrl}${pU}`, aU, {
        retries: 3
      }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", pU, UU), {
        outcome: "failed",
        failure: DU(UU)
      })))
    }

    function AU(UU) {
      return "outcome" in UU && "failed" === UU.outcome
    }

    function nU(UU) {
      return console.error("Error when trying to get with new name from DB", UU), {
        outcome: "refused",
        message: UU
      }
    }
    async function MU(UU) {
      const pU = await vU(UU, "/index/name/random", {});
      return AU(pU) ? pU : "err" in pU ? nU(pU.err) : (UU.setPlayerName(pU.name), {
        outcome: "changed",
        name: pU.name
      })
    }
    async function KU(UU, pU) {
      const aU = await vU(UU, "/index/name/update", {
        name: pU
      });
      return AU(aU) ? aU : "err" in aU ? nU(aU.err) : aU.nameExists ? {
        outcome: "taken"
      } : (UU.setPlayerName(pU), {
        outcome: "changed",
        name: pU
      })
    }

    function VU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const EU = 1 === pU ? 1 : 10 ** (pU - 1),
        XU = String(EU + Math.floor(aU() * (10 ** pU - EU)));
      return `${UU.slice(0,cU.g-pU)}${XU}`
    }
    const bU = [1, 2, 3, 4];
    async function CU(UU, pU) {
      const aU = await KU(UU, pU);
      if ("taken" !== aU.outcome) return aU;
      for (const EU of bU) {
        const aU = VU(pU, EU),
          cU = await KU(UU, aU);
        if ("taken" !== cU.outcome) return cU
      }
      return {
        outcome: "taken"
      }
    }
  },
  40249: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      e: () => XU,
      i: () => dU
    });
    var EU = aU(40100);
    let cU = null;

    function XU(UU) {
      cU = null === UU ? null : {
        ...UU
      }
    }

    function dU(UU) {
      return null === cU ? UU : {
        horizontal: Math.min(UU.horizontal, cU.horizontal),
        vertical: Math.min(UU.vertical, cU.vertical)
      }
    }

    function HU(UU) {
      const [pU, aU] = (0, EU.b)(UU);
      return null === cU ? [pU, aU] : [Math.max(UU[0], Math.min(pU, cU.horizontal)), Math.max(UU[1], Math.min(aU, cU.vertical))]
    }
  },
  40243: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      h: () => hU
    });
    var EU = aU(28);
    const cU = 24,
      XU = "farNametags",
      dU = 1e5;

    function HU() {
      const UU = new URLSearchParams(window.location.search).get(XU),
        pU = null === UU || "" === UU ? NaN : Number(UU);
      return Number.isFinite(pU) && pU >= 0 ? Math.min(pU, dU) : null
    }

    function sU() {
      var UU;
      return null === (UU = EU.e.get("showDistantNametags")) || void 0 === UU || UU
    }

    function hU() {
      var UU;
      return null !== (UU = HU()) && void 0 !== UU ? UU : sU() ? 0 : cU
    }
  },
  8923: (UU, pU, aU) => {
    function EU(UU, pU) {
      return dU(UU, pU)
    }

    function cU(UU, pU) {
      return dU(XU(UU), XU(pU))
    }

    function XU(UU) {
      var pU, aU, EU, cU, XU;
      return {
        textureOverrides: null !== (pU = UU.textureOverrides) && void 0 !== pU ? pU : {},
        modelOverrides: null !== (aU = UU.modelOverrides) && void 0 !== aU ? aU : {},
        skyBoxes: null !== (EU = UU.skyBoxes) && void 0 !== EU ? EU : {},
        customCss: null !== (cU = UU.customCss) && void 0 !== cU ? cU : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (XU = UU.animations) && void 0 !== XU ? XU : {}
      }
    }

    function dU(UU, pU) {
      if (UU === pU) return !0;
      if ("object" !== typeof UU || "object" !== typeof pU || null === UU || null === pU || Array.isArray(UU) !== Array.isArray(pU)) return !1;
      const aU = UU,
        EU = pU,
        cU = Object.keys(aU);
      return cU.length === Object.keys(EU).length && cU.every((UU => Object.prototype.hasOwnProperty.call(EU, UU) && dU(aU[UU], EU[UU])))
    }
    aU.d(pU, {
      d: () => cU,
      g: () => EU
    })
  },
  8919: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      f: () => HU
    });
    var EU = aU(3255),
      cU = aU(8923);
    let XU = null;

    function dU(UU) {
      XU = {
        pack: UU.metaData.id === EU.e ? null : UU
      }
    }

    function HU(UU) {
      return !(null === XU || !(0, cU.g)(XU.pack, UU)) && (XU = null, !0)
    }
  },
  10594: (UU, pU, aU) => {
    function EU(UU) {
      let pU = XU[UU];
      const aU = UU.split(" ");
      if (aU.splice(aU.length - 2, 2), aU.length > 0) {
        const UU = aU.join(" "),
          EU = cU[UU];
        EU && (pU = EU)
      }
      return pU
    }
    aU.d(pU, {
      b: () => XU,
      c: () => EU
    });
    const cU = {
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
      XU = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10776: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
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
  10837: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => dU
    });
    const EU = [{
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

    function cU(UU) {
      let pU, aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof UU) {
        if (!Number.isFinite(UU)) return "0";
        if (Math.abs(UU) < 100) {
          const pU = UU < 0 ? "-" : "",
            aU = Math.abs(UU);
          return aU >= 10 ? `${pU}${aU.toFixed(1).replace(/\.0$/,"")}` : `${pU}${aU.toFixed(2).replace(/\.?0+$/,"")}`
        }
        pU = BigInt(Math.floor(UU))
      } else pU = UU;
      const cU = pU < 0n ? -pU : pU,
        XU = pU < 0n ? "-" : "",
        dU = cU.toString();
      if (dU.length <= aU) return `${XU}${dU}`;
      const HU = 3 * Math.floor((dU.length - 1) / 3);
      if (HU < 3) return `${XU}${dU}`;
      if (HU > 3 * EU.length) {
        const UU = dU[0],
          pU = dU.slice(1, 3).replace(/0+$/, "");
        return `${XU}${pU?`${UU}.${pU}`:UU}e${dU.length-1}`
      }
      const {
        threshold: sU,
        suffix: hU
      } = EU[EU.length - HU / 3], DU = cU / sU, vU = Number(1000n * (cU % sU) / sU), AU = Number(DU) + vU / 1e3;
      let nU;
      return nU = AU >= 100 ? Math.floor(AU).toString() : AU >= 10 ? AU.toFixed(1).replace(/\.0$/, "") : AU.toFixed(2).replace(/\.?0+$/, ""), `${XU}${nU}${hU}`
    }
    const XU = EU.map((UU => {
      let {
        threshold: pU,
        suffix: aU
      } = UU;
      return {
        threshold: Number(pU),
        suffix: aU
      }
    })).filter((UU => {
      let {
        threshold: pU
      } = UU;
      return Number.isFinite(pU)
    }));

    function dU(UU) {
      const pU = Math.abs(UU),
        aU = UU < 0 ? "-" : "";
      for (const {
          threshold: EU,
          suffix: cU
        }
        of XU)
        if (pU >= EU) {
          const UU = pU / EU;
          if (UU >= 1e3) return `${aU}${pU.toExponential(2).replace("e+","e")}`;
          let XU;
          return XU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${aU}${XU}${cU}`
        } return `${aU}${pU}`
    }
  },
  40100: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(951);

    function cU(UU) {
      return [Math.max(EU.f.maxChunkHorizAddDistance, UU[0]), Math.max(EU.f.maxChunkVertAddDistance, UU[1])]
    }
  },
  10582: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      d: () => bU,
      h: () => MU,
      j: () => vU,
      n: () => AU
    });
    var EU = aU(10591),
      cU = aU(10602),
      XU = aU(10594),
      dU = aU(139);
    const HU = new Set(["Air", "Unloaded", "temp"]),
      sU = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      hU = new Set(EU.f);

    function DU(UU) {
      var pU;
      return !HU.has(UU) && !sU.test(UU) && (null === (pU = (0, dU.c)(cU.i, UU)) || void 0 === pU ? void 0 : pU.name) === UU
    }

    function vU(UU) {
      return hU.has(UU)
    }

    function AU(UU) {
      return DU(UU) || vU(UU)
    }
    const nU = ["SuperGem", "MemberCore"];

    function MU(UU) {
      return nU.includes(UU)
    }
    let KU = null;

    function VU() {
      return null === KU && (cU.h.finish(), KU = Object.keys(cU.i).filter(DU).sort(((UU, pU) => Number(void 0 === cU.i[UU].type) - Number(void 0 === cU.i[pU].type)))), KU
    }

    function bU(UU) {
      var pU, aU;
      return ("GrayscaleArmour" === (null === (pU = (0, dU.c)(cU.i, UU)) || void 0 === pU ? void 0 : pU.type) || Object.hasOwn(XU.b, UU)) && null !== (aU = (0, XU.c)(UU)) && void 0 !== aU ? aU : null
    }
  },
  10591: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      f: () => cU
    });
    const EU = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      cU = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10752: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      d: () => XU
    });
    var EU = aU(10663);
    const cU = "Air",
      XU = new EU.d(cU, 0, "", (0, EU.o)(""))
  },
  11034: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      g: () => dU,
      k: () => cU,
      o: () => nU
    });
    const EU = {
      reason: "matchNotKept"
    };

    function cU(UU) {
      return "object" === typeof UU && null !== UU && UU.reason === EU.reason
    }
    const XU = "replays/m/",
      dU = 7776e6,
      HU = "A-Za-z0-9_",
      sU = new RegExp(`^${XU.replace(/\//g,"\\/")}\\d{8}\\/[${HU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function hU(UU) {
      return "string" === typeof UU && sU.test(UU)
    }
    const DU = /^[0-9A-Za-z_-]{1,24}$/;
    const vU = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${sU.source})|(${vU.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function AU(UU) {
      return "string" === typeof UU && vU.test(UU)
    }

    function nU(UU) {
      return hU(UU) || AU(UU)
    }
  },
  40494: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = 10
  },
  40310: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      e: () => cU,
      f: () => HU,
      i: () => XU,
      k: () => dU
    });
    const EU = 4194304,
      cU = 16777216,
      XU = 25,
      dU = 4096,
      HU = 8192
  },
  40301: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => sU,
      g: () => cU,
      j: () => HU,
      m: () => dU,
      p: () => DU,
      s: () => hU,
      u: () => vU
    });
    var EU = aU(40310);
    const cU = "/v1/part",
      XU = "/v1/finish",
      dU = "/v1/release",
      HU = "/v1/relay",
      sU = EU.b,
      hU = 6e4,
      DU = 15e3;

    function vU(UU) {
      return Math.ceil(UU / 16384 * 1e3)
    }
  },
  13863: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      h: () => XU,
      i: () => HU,
      k: () => cU,
      n: () => vU
    });
    var EU = aU(13869);

    function cU(UU, pU) {
      return !UU.hidden && (pU || !UU.isRewardedAd)
    }

    function XU(UU) {
      return "object" === typeof UU ? UU.option : UU
    }

    function dU(UU, pU) {
      var aU;
      if ("dropdown" === (null === (aU = UU.userInput) || void 0 === aU ? void 0 : aU.type) && "object" === typeof UU.userInput.dropdownOptions[0]) {
        for (const aU of UU.userInput.dropdownOptions)
          if (XU(aU) === pU) return "object" === typeof aU ? aU.cost : UU.cost;
        console.error("Didn't find matching option for dropdown item. Item:", UU, "input:", pU)
      }
      return UU.cost
    }

    function HU(UU, pU, aU) {
      var EU;
      const cU = null !== (EU = aU.excludedPlayers) && void 0 !== EU ? EU : [pU];
      return UU.filter((UU => !cU.includes(UU)))
    }
    const sU = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      hU = 32;

    function DU(UU) {
      return UU.length <= hU && sU.test(UU)
    }

    function vU(UU, pU) {
      var aU, cU, XU, dU;
      return "number" === (null === (aU = UU.userInput) || void 0 === aU ? void 0 : aU.type) && "string" === typeof pU && (!("" !== pU && pU !== UU.userInput.initialValue && !DU(pU)) || "creator" === (null === (cU = UU.smp) || void 0 === cU ? void 0 : cU.kind) && null !== (XU = null === (dU = (0, EU.n)(pU)) || void 0 === dU ? void 0 : dU.every(DU)) && void 0 !== XU && XU)
    }
  },
  13869: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => EU,
      i: () => sU,
      j: () => dU,
      n: () => cU
    });
    const EU = "|";

    function cU(UU) {
      const pU = UU.indexOf(EU);
      return -1 === pU ? null : [UU.slice(0, pU), UU.slice(pU + 1)]
    }
    const XU = "*";

    function dU(UU, pU) {
      const aU = Math.max(0, pU - UU.taxFreeAllowance);
      return Math.ceil(Math.round(aU * UU.rate * 1e6) / 1e6)
    }
    const HU = [{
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

    function sU(UU) {
      for (const {
          threshold: pU,
          suffix: aU
        }
        of HU)
        if (UU >= pU) {
          const EU = UU / pU;
          return EU >= 100 ? `${Math.floor(EU)}${aU}` : EU >= 10 ? `${EU.toFixed(1).replace(/\.0$/,"")}${aU}` : `${EU.toFixed(2).replace(/\.?0+$/,"")}${aU}`
        } return String(UU)
    }
  },
  40382: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      g: () => cU
    });
    const EU = "bedwarsQuickBuy",
      cU = ["damage", "protection", "generator"]
  },
  40279: () => {},
  40485: () => {},
  8907: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => nU,
      d: () => HU,
      e: () => dU,
      i: () => EU,
      k: () => VU,
      l: () => AU,
      m: () => cU,
      q: () => XU,
      u: () => DU,
      x: () => vU
    });
    const EU = 5;

    function cU(UU) {
      return UU === EU
    }

    function XU(UU) {
      return [...UU.features]
    }
    const dU = 262144,
      HU = 256,
      sU = 256;

    function hU(UU) {
      if (0 === UU.length) return "The pack has no .wgsl files.";
      if (UU.length > HU) return `The pack has more than ${HU} .wgsl files.`;
      const pU = new Set;
      for (const {
          path: aU
        }
        of UU) {
        const UU = MU(aU);
        if (null !== UU) return UU;
        if (pU.has(aU)) return `The pack has two files at ${aU}.`;
        pU.add(aU)
      }
      return nU(UU) > dU ? `The pack's .wgsl files are over ${dU/1024} KB in total.` : null
    }

    function DU(UU) {
      if ("object" !== typeof UU || null === UU || Array.isArray(UU)) return "The pack has no files.";
      const pU = [];
      for (const [aU, EU] of Object.entries(UU)) {
        if ("string" !== typeof EU) return `${aU} isn't text.`;
        pU.push({
          path: aU,
          source: EU
        })
      }
      return pU.sort(((UU, pU) => AU(UU.path, pU.path))), hU(pU) ?? pU
    }

    function vU(UU) {
      const pU = {};
      for (const aU of UU) pU[aU.path] = aU.source;
      return pU
    }

    function AU(UU, pU) {
      return UU < pU ? -1 : UU > pU ? 1 : 0
    }

    function nU(UU) {
      const pU = new TextEncoder;
      let aU = 0;
      for (const {
          source: EU
        }
        of UU) aU += pU.encode(EU).byteLength;
      return aU
    }

    function MU(UU) {
      if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
      if (UU.length > sU) return `A file path is over ${sU} characters.`;
      if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
      return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
    }
    const KU = /^(.*)\[rot\[([1-4])$/;

    function VU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const EU = new Map;
      pU.forEach(((UU, pU) => {
        let {
          numAnimStates: aU,
          animStartIdx: cU
        } = UU;
        for (let XU = 1; XU < aU; XU++) EU.set(cU + XU - 1, pU)
      }));
      const cU = Object.entries(UU),
        XU = new Map;
      for (const [MU, VU] of cU) {
        const UU = KU.exec(MU);
        "1" === UU?.[2] && XU.set(UU[1], VU + 1)
      }
      const dU = UU => {
          const pU = KU.exec(UU);
          return pU && XU.has(pU[1]) ? {
            root: pU[1],
            rotation: Number(pU[2]) - 1
          } : null
        },
        HU = new Set(cU.map((UU => {
          let [pU] = UU;
          return dU(pU)?.root ?? pU
        }))),
        sU = (UU, aU) => {
          const EU = UU.replace(/_?0$/, "");
          return (pU[aU]?.numAnimStates ?? 0) > 1 && !HU.has(EU) ? EU : UU
        },
        hU = new Map;
      for (const [MU, KU] of cU) hU.set(KU, sU(dU(MU)?.root ?? MU, KU));
      const DU = cU.reduce(((UU, pU) => {
          let [, aU] = pU;
          return Math.max(UU, aU + 1)
        }), 0),
        vU = Array.from({
          length: DU
        }, ((UU, pU) => ({
          id: pU + 1,
          rotation: 0
        }))),
        AU = new Map,
        nU = new Map;
      for (const [MU, KU] of cU) {
        const UU = dU(MU),
          pU = EU.get(KU);
        if (void 0 !== pU) {
          const aU = hU.get(pU);
          nU.set(MU, {
            name: MU,
            texture: aU,
            kind: "frame"
          }), UU && !nU.has(UU.root) && nU.set(UU.root, {
            name: UU.root,
            texture: aU,
            kind: "frame"
          });
          continue
        }
        const aU = hU.get(KU),
          cU = UU?.root ?? MU;
        if (aU !== cU && nU.set(cU, {
            name: cU,
            texture: aU,
            kind: "frame"
          }), UU) {
          const pU = XU.get(UU.root);
          vU[KU] = {
            id: pU,
            rotation: UU.rotation
          }, AU.set(aU, pU), nU.set(MU, {
            name: MU,
            texture: aU,
            kind: "rotation"
          })
        } else AU.set(aU, KU + 1)
      }
      for (const MU of AU.keys()) nU.delete(MU);
      for (const [MU, KU] of aU) {
        const UU = AU.get(KU);
        void 0 === UU || AU.has(MU) || (AU.set(MU, UU), nU.delete(MU))
      }
      return {
        named: [...AU].sort(((UU, pU) => {
          let [aU] = UU, [EU] = pU;
          return aU < EU ? -1 : aU > EU ? 1 : 0
        })).map((UU => {
          let [pU, aU] = UU;
          return {
            name: pU,
            id: aU
          }
        })),
        aliases: [...nU.values()],
        layers: vU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);