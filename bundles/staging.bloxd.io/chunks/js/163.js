export const id = 163;
export const ids = [163, 296];
export const modules = {
  40141: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(50);
    const xm = 2e3,
      Am = 10;

    function Dm(mm) {
      let {
        waiting: Hm,
        store: Um,
        data: Dm,
        arrived: Bm,
        onArrived: Pm,
        onGaveUp: Lm
      } = mm;
      const Fm = (0, dm.useRef)({
        arrived: Bm,
        onArrived: Pm,
        onGaveUp: Lm
      });
      Fm.current = {
        arrived: Bm,
        onArrived: Pm,
        onGaveUp: Lm
      }, (0, dm.useEffect)((() => {
        Hm && Fm.current.arrived(Dm) && Fm.current.onArrived()
      }), [Hm, Dm]), (0, dm.useEffect)((() => {
        if (!Hm) return;
        let mm, dm = !1,
          Dm = 0;
        const Bm = () => {
            mm = setTimeout((() => {
              Pm()
            }), xm)
          },
          Pm = async () => {
            Dm++, await Um.refresh(), dm || Fm.current.arrived(Um.getState().data) || (Dm >= Am ? Fm.current.onGaveUp() : Bm())
          };
        return Bm(), () => {
          dm = !0, clearTimeout(mm)
        }
      }), [Hm, Um])
    }
  },
  39810: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      EverythingMenu: () => Rl
    });
    var dm = Um(50),
      xm = Um(65),
      Am = Um(1376),
      Dm = Um(1172),
      Bm = Um(4965),
      Pm = Um(92),
      Lm = Um(1471),
      Fm = Um(2704),
      hm = Um(7589),
      bm = Um(1875),
      am = Um(14),
      km = Um(1321),
      Rm = Um(1336),
      lm = Um(1934),
      Im = Um(483),
      Nm = Um(469),
      sm = Um(843),
      pm = Um(39817),
      Mm = Um(2658),
      Km = Um(5843),
      Qm = Um(1867),
      qm = Um(25),
      cm = Um(7430);
    const Xm = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function tm(mm) {
      return Xm.has(mm) ? Fm.gameBridge.lookup("kp", null) : null
    }

    function jm(mm) {
      if (!(0, Nm.L)(am.d.get("clientEscMenuOptions")[mm])) return am.d.get("clientEscMenuOptions")[mm];
      const Hm = tm(mm);
      return null !== Hm ? Hm[Xm.get(mm)] : qm.f.getItem(mm)
    }

    function Zm(mm, Hm, Um) {
      return null !== Um && mm >= Hm && Um > mm
    }

    function Cm(mm) {
      let Hm, Um = null;
      const dm = {
        own(dm) {
          const xm = function(mm, Hm) {
            if ((0, Nm.L)(qm.f.getItem(mm))) return null;
            const Um = "vertical" === Xm.get(mm) ? 1 : 0;
            return (0, Mm.c)((0, hm.h)()[Um], Hm[Um], (0, pm.d)(Hm)[Um])
          }(mm, dm);
          return void 0 !== Hm && xm === Hm || (Um = xm), Um
        },
        toSave(mm, Um, xm) {
          const Am = dm.own(xm);
          return Hm = Zm(mm, Um, Am) ? Am : mm, Hm
        }
      };
      return dm
    }

    function nm(mm, Hm, Um) {
      return dm => {
        const xm = Hm.own(Um);
        return Zm(dm, mm, xm) ? `\u2066${`${xm}\xa0\u2192\xa0${dm}`}\u2069` : String(dm)
      }
    }

    function om(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm;
      if ("useTouchControls" === mm) return void(0, cm.b)(Hm);
      mm in am.d.get("clientEscMenuOptions") && am.d.setClientEscMenuOptions({
        [mm]: Hm
      });
      const dm = tm(mm);
      null !== dm && Fm.gameBridge.send("setChunkAddDistance", {
        ...dm,
        [Xm.get(mm)]: Hm
      }), qm.f.setItem(mm, Um)
    }
    var zm = Um(906),
      Jm = Um(1972);
    const um = /party\s*voice/i;
    let Tm = !1;

    function em(mm) {
      return Object.keys(mm).some((mm => mm.startsWith("__reactFiber$")))
    }
    const Sm = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function rm(mm) {
      var Hm;
      return (null !== (Hm = mm.textContent) && void 0 !== Hm ? Hm : "").replace(/\s+/g, " ").trim()
    }

    function gm(mm) {
      for (const Hm of function(mm) {
          const Hm = new Set;
          for (const Um of mm.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) Hm.add(Um);
          for (const Um of [mm, ...mm.querySelectorAll(Sm)])
            for (const mm of Um.children) Hm.add(mm);
          return [...Hm]
        }(mm))
        if (!em(Hm) || !Hm.matches(Sm) && um.test(rm(Hm))) return Hm;
      return null
    }

    function ym(mm) {
      return mm.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const Em = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Vm(mm) {
      const Hm = document.createTreeWalker(mm, NodeFilter.SHOW_TEXT, {
        acceptNode: mm => {
          var Hm, Um;
          return Em.has(null !== (Hm = null === (Um = mm.parentElement) || void 0 === Um ? void 0 : Um.tagName.toUpperCase()) && void 0 !== Hm ? Hm : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let Am = Hm.nextNode(); null !== Am; Am = Hm.nextNode()) {
        var Um;
        const mm = (null !== (Um = Am.textContent) && void 0 !== Um ? Um : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== mm) {
          var dm, xm;
          return (null !== (dm = null === (xm = mm.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === xm ? void 0 : xm[0]) && void 0 !== dm ? dm : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Wm(mm, Hm) {
      const Um = ym(Hm).slice(0, 40) || "blank";
      return `${(ym(mm.toLowerCase())||"none").slice(0,Math.max(23,zm.Ab-1-Um.length))}:${Um}`.slice(0, zm.Ab)
    }
    var Om = Um(7250),
      fm = Um(39822),
      Gm = Um(39828),
      wm = Um(1946),
      Ym = Um(1844),
      im = Um(7897),
      mH = Um(2317),
      HH = Um(1957),
      UH = Um(11135),
      dH = Um(39861),
      xH = Um(5165),
      AH = Um(1361);

    function DH(mm) {
      let {
        setApplySettingsCallback: Hm
      } = mm;
      const {
        clientEscMenuOptions: Um
      } = (0, am.l)(["clientEscMenuOptions"]), [xm, Am] = (0, dm.useState)(!1), [Dm, Bm] = (0, dm.useState)(!1), [Pm, Lm] = (0, dm.useState)(6400), [Fm, hm] = (0, dm.useState)(3600), [bm, km] = (0, dm.useState)(!1), [Rm, lm] = (0, dm.useState)(!1);

      function Im(mm) {
        const Hm = "screenshot" === mm ? Bm : Am;
        Hm(!0);
        const Um = bm ? "normals" : Rm ? "depth" : null;
        dH.devTools.downloadScene(mm, {
          width: Pm,
          height: Fm,
          colouring: Um
        }).catch((mm => {
          console.error("Couldn't download the scene", mm)
        })).finally((() => {
          Hm(!1)
        }))
      }
      return (0, AH.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, AH.jsxs)("div", {
          className: "SettingBox",
          children: [(0, AH.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, AH.jsx)(wm.d, {
            onClick: xH.h,
            children: "Open Console"
          })]
        }), (0, AH.jsx)(UH.c, {
          label: "Disable Ambient Occlusion",
          checked: Um.disableAmbientOcclusion,
          onClick: mm => {
            am.d.setClientEscMenuOptions({
              disableAmbientOcclusion: mm
            }), Hm(UH.i)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), dH.devTools.supports("ambientLight") && (0, AH.jsx)(UH.f, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Um.ambientLightIntensity,
          onChange: mm => {
            dH.devTools.setAmbientLightIntensity(mm).then((() => {
              am.d.setClientEscMenuOptions({
                ambientLightIntensity: mm
              })
            })).catch((mm => {
              console.error("Couldn't set the ambient light", mm)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), dH.devTools.supports("weaponRaycasts") && (0, AH.jsx)(UH.c, {
          label: "Show Weapon Raycasts",
          checked: Um.showWeaponRaycasts,
          onClick: mm => {
            am.d.setClientEscMenuOptions({
              showWeaponRaycasts: mm
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, AH.jsx)(UH.c, {
          label: "Hide Nametags",
          checked: Um.hideNametags,
          onClick: mm => {
            am.d.setClientEscMenuOptions({
              hideNametags: mm
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), dH.devTools.supports("sceneDownload") && (0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, AH.jsx)(UH.c, {
            label: "Apply normal-based coloring",
            checked: bm,
            onClick: mm => {
              km(mm), mm && lm(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, AH.jsx)(UH.c, {
            label: "Apply depth-based coloring",
            checked: Rm,
            onClick: mm => {
              lm(mm), mm && km(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, AH.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, AH.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, AH.jsx)(mH.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (mm, Hm) => {
                const Um = parseInt(mm) || 6400;
                Lm(Um)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: Pm.toString()
            }), (0, AH.jsx)("span", {
              children: "X"
            }), (0, AH.jsx)(mH.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (mm, Hm) => {
                const Um = parseInt(mm) || 3600;
                hm(Um)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: Fm.toString()
            }), (0, AH.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, AH.jsxs)(wm.d, {
                onClick: () => {
                  Im("screenshot")
                },
                disabled: Dm,
                children: [Dm && (0, AH.jsx)(HH.e, {}), "Download Screenshot"]
              }), (0, AH.jsxs)(wm.d, {
                onClick: () => {
                  Im("glb")
                },
                disabled: xm,
                children: [xm && (0, AH.jsx)(HH.e, {}), "Download GLB"]
              })]
            })]
          }), (0, AH.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var BH = Um(4741),
      PH = Um(6311),
      LH = Um(1385),
      FH = Um(39741),
      hH = Um(5604),
      bH = Um(5626),
      aH = Um(1533),
      kH = Um(785),
      RH = Um(1997),
      lH = Um(5190);

    function IH() {
      const {
        t: mm
      } = (0, Lm.I)(), {
        userContext: Hm
      } = (0, Am.e)(), Um = (0, RH.useNavigatePreserveSearch)();
      return (0, AH.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, AH.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, aH.c)(Hm.getPlayerName(), !Pm.featureFlags.canSeeRealPlayerNames)
        }), (0, AH.jsxs)(wm.X, {
          className: "AccountSettingsEditName",
          title: mm("playerProfile:changeName"),
          onClick: () => {
            (0, lH.h)(), Um((0, kH.h)({
              name: Hm.getPlayerName()
            }), {
              state: lH.c
            })
          },
          children: [(0, AH.jsx)(Ym.d, {
            name: "pen"
          }), " ", mm("general:edit")]
        })]
      })
    }
    var NH = Um(5179),
      sH = Um(454),
      pH = Um(2951),
      MH = Um(3076),
      KH = Um(39730),
      QH = Um(7181),
      qH = Um(1988),
      cH = Um(151),
      vH = Um(436),
      XH = Um(4850),
      tH = Um(2860),
      jH = Um(7395),
      ZH = Um(1497),
      CH = Um(5417),
      nH = Um(1814),
      oH = Um(5352),
      zH = Um(5926),
      JH = Um(5837);

    function uH(mm) {
      let {
        preview: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), dm = (0, zH.b)().retiredRankRefundTextKey, xm = (0, JH.j)(Hm, dm), Am = Hm.premiumCurrency.toLocaleString();
      return (0, AH.jsx)(AH.Fragment, {
        children: Um(dm, {
          time: xm,
          amount: Am,
          superFriendLimit: (0, ZH.e)([vH.p.rank]),
          friendLimit: (0, ZH.e)([])
        })
      })
    }

    function TH(mm, Hm) {
      nH.NotificationProvider.showAlertPopup({
        title: mm,
        textOpts: Hm,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function eH(mm, Hm, Um) {
      const dm = Hm instanceof sH.b ? Hm.errorMessageForUser : null;
      null === dm && console.error(`Retired rank refund: ${mm} failed:`, Hm), TH(null !== dm && void 0 !== dm ? dm : Um)
    }

    function SH(mm) {
      let {
        className: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), [xm, Am] = (0, dm.useState)(!1);
      return (0, AH.jsx)(wm.e, {
        className: Hm,
        loading: xm,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          Am(!0), async function() {
            let mm;
            try {
              mm = await (0, CH.g)()
            } catch (Hm) {
              return void eH("loading the preview", Hm, "store:rankCheckFailed")
            }
            if (!0 === await nH.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, AH.jsx)(uH, {
                  preview: mm
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const mm = await (0, CH.k)();
              (await LH.userContextManager.getCurrentUserContext()).setRanks(mm.ranks), oH.premiumCurrencyWalletStore.refresh(), TH("store:retiredRankRefunded", {
                title: {
                  amount: mm.premiumCurrency.toLocaleString()
                }
              })
            } catch (Hm) {
              eH("refunding", Hm, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            Am(!1)
          }))
        },
        children: Um("store:retiredRankRefund")
      })
    }
    var rH = Um(1739),
      gH = Um(5430),
      yH = Um(7380),
      EH = Um(7387);
    var VH = Um(7264),
      WH = Um(5610),
      OH = Um(5494),
      fH = Um(2838),
      GH = Um(10740);
    var wH = Um(5826);

    function YH(mm) {
      var Hm;
      let {
        className: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), xm = function() {
        const {
          userContext: mm
        } = (0, Am.e)(), {
          superRankInfo: Hm
        } = mm, Um = (0, cH.mc)(Hm) ? Hm.tier : null, dm = null === Um ? null : (0, vH.g)(Um), xm = null === dm ? null : {
          entitlementId: dm,
          placementId: (0, XH.j)(vH.d.id).placementId,
          renewalPlacementIdOf: mm => (0, OH.d)({
            productId: mm
          }) ? fH.y : null
        }, Dm = (0, GH.g)(xm, null !== Um || mm.ranksMayChange);
        return {
          ...Dm,
          tierId: null === Dm.subscription ? null : Um
        }
      }(), Dm = null === xm.tierId ? "" : dm((0, XH.j)(xm.tierId).nameKey), Bm = null === (Hm = xm.subscription) || void 0 === Hm ? void 0 : Hm.info, Pm = void 0 !== Bm && (0, OH.d)({
        productId: (0, GH.e)(Bm)
      });
      return (0, AH.jsx)(wH.f, {
        management: xm,
        name: Dm,
        weeklyName: Pm ? dm("store:weeklyPlan", {
          rank: Dm
        }) : null,
        className: Um
      })
    }
    var iH = Um(5812),
      mU = Um(4052),
      HU = Um(5383),
      UU = Um(2803),
      dU = Um(5467),
      xU = Um(3393),
      AU = Um(2191),
      DU = Um(5514),
      BU = Um(5815),
      PU = Um(5803);

    function LU(mm) {
      const {
        t: Hm,
        selectedLanguage: Um
      } = (0, Lm.I)(), {
        userContext: xm
      } = (0, Am.e)(), {
        superRankInfo: Dm
      } = xm, Bm = (0, UU.usePurchasesAllowed)(), Pm = mm && ((0, cH.mc)(Dm) || xm.ranksMayChange) && Bm, {
        accountId: Fm,
        data: hm
      } = (0, xU.f)(DU.b, Pm);
      if ((0, dm.useEffect)((() => {
          if (Pm) return DU.b.watchAccount(), DU.b.refreshOnPush(AU.d, "billing")
        }), [Pm]), !Pm || !(0, cH.mc)(Dm) || null === hm || Fm !== xm.whamm) return null;
      const bm = (0, vH.g)(Dm.tier),
        am = null === bm ? null : (0, PU.b)(hm, bm, Date.now());
      if (null === am) return null;
      const km = am.renews ? "store:renewsOn" : "store:endsOn",
        Rm = (0, Lm.h)(Um.code, km, am.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        lm = (0, UU.getBillingStore)(),
        Im = null !== lm && (0, dU.j)(lm) ? (0, BU.g)(hm, lm) : null;
      return {
        text: Hm(km, {
          date: Rm
        }),
        manageUrl: Im
      }
    }
    var FU = Um(5910),
      hU = Um(6010),
      bU = Um(1319),
      aU = Um.n(bU);

    function kU(mm) {
      let {
        subscribable: Hm,
        days: Um,
        price: xm,
        buying: Am,
        onBuyDays: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Lm.I)(), [Pm, Fm] = (0, dm.useState)(UU.subscriptionsSold), hm = (0, FU.f)(Hm && Pm), bm = Hm && Pm && !hm;
      return (0, AH.jsxs)(AH.Fragment, {
        children: [Hm && (0, AH.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, AH.jsx)(hU.d, {
            onOfferedChange: Fm,
            source: "accountSettings"
          })
        }), bm && (0, AH.jsx)(FU.e, {
          days: Um,
          price: xm,
          disabled: Am,
          onClick: Dm
        }), !bm && (0, AH.jsxs)(wm.h, {
          className: aU()("AccountSettingsHyperRankProlong", {
            GemSalientB: hm
          }),
          loading: Am,
          onClick: Dm,
          children: [(0, AH.jsx)(XH.g, {}), Bm("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Um,
            price: xm
          })]
        })]
      })
    }
    var RU = Um(1544),
      lU = Um(39750),
      IU = Um(6243),
      NU = Um(4904);

    function sU() {
      const {
        t: mm
      } = (0, Lm.I)(), {
        data: Hm,
        failed: Um
      } = (0, xU.f)(IU.g, !0);
      return 0 === (null === Hm || void 0 === Hm ? void 0 : Hm.length) || null === Hm && !Um ? null : (0, AH.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, AH.jsx)("div", {
          className: "AccountSettingsLabel",
          children: mm("paymentHistory:title")
        }), null === Hm && Um && (0, AH.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: mm("paymentHistory:loadFailed")
        }), null !== Hm && (0, AH.jsx)("ul", {
          className: "PaymentHistoryList",
          children: Hm.map((Hm => (0, AH.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, AH.jsx)(NU.e, {
              entry: Hm
            }), (0, AH.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, AH.jsx)("div", {
                children: (0, NU.i)(mm, Hm)
              }), (0, AH.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(Hm.at).toLocaleDateString(), "number" === typeof Hm.orderId && ` \xb7 ${mm("paymentHistory:order",{orderId:Hm.orderId})}`]
              })]
            })]
          }, (0, IU.e)(Hm))))
        })]
      })
    }
    var pU = Um(2829),
      MU = Um(5790),
      KU = Um(10725),
      QU = Um(10733),
      qU = Um(10738),
      cU = Um(10771),
      vU = Um(3338),
      XU = Um(10747),
      tU = Um(4911),
      jU = Um(10765);

    function ZU() {
      return pU.j ? (0, AH.jsx)(CU, {}) : null
    }

    function CU() {
      var mm, Hm;
      const {
        t: Um
      } = (0, Lm.I)(), {
        data: dm,
        failed: xm
      } = (0, KU.g)(), Am = (0, GH.g)(QU.p, !0), Dm = null !== (mm = null === dm || void 0 === dm ? void 0 : dm.active) && void 0 !== mm ? mm : [], Bm = (0, qU.g)(Am), Pm = (0, QU.n)(Am.subscription, null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm.movingTo) && void 0 !== Hm ? Hm : null, Dm), Fm = null !== dm && (dm.ownedCores > 0 || Dm.length > 0) || null !== Am.subscription && (null !== dm || xm), hm = null !== dm && Am.loaded && !Fm, bm = (0, jU.i)(hm);
      return Fm || null !== bm ? (0, AH.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, AH.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, AH.jsx)(tU.c, {}), Um("memberCores:planName"), null !== dm && dm.ownedCores > 0 && (0, AH.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", Um("memberCores:freeCount", {
              free: String(dm.freeCores),
              owned: String(dm.ownedCores)
            }), ")"]
          })]
        }), null !== bm && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)("div", {
            className: "SettingNote",
            children: Um("memberCores:getNote")
          }), (0, AH.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, AH.jsxs)(wm.h, {
              className: "AccountSettingsMemberCoresAction",
              to: vU.d,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: km.c,
              children: [(0, AH.jsx)(tU.c, {}), Um("memberCores:fromPrice", {
                price: (0, MU.e)(Um, bm.smallestPlan, "long")
              })]
            })
          })]
        }), Fm && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)(XU.e, {
            management: Am,
            backsMemberships: null === dm || Dm.length > 0
          }), null === dm && (0, AH.jsx)("div", {
            className: "SettingNote",
            children: Um("memberCores:loadFailed")
          }), Dm.length > 0 && (0, AH.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, KU.e)(dm, Am) && (0, AH.jsx)("div", {
              className: "SettingNote",
              children: Um("memberCores:coresEnded")
            }), Dm.map((mm => {
              var Hm;
              return (0, AH.jsx)(cU.c, {
                delegation: mm,
                endsAt: null !== (Hm = Pm.get(mm.delegationId)) && void 0 !== Hm ? Hm : null,
                compact: !0
              }, mm.delegationId)
            }))]
          }), (0, AH.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, AH.jsx)(wm.e, {
              className: "AccountSettingsMemberCoresAction",
              to: vU.d,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: km.c,
              children: Um("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var nU = Um(3097),
      oU = Um(39870),
      zU = Um(39872);

    function JU() {
      nH.NotificationProvider.showCustomPopup({
        body: mm => (0, AH.jsx)(zU.b, {
          initialCode: null,
          onSpend: () => {
            mm(), (0, mU.r)({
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

    function uU() {
      const {
        t: mm
      } = (0, Lm.I)();
      return (0, oU.g)() ? (0, AH.jsxs)("div", {
        className: "SettingBox",
        children: [(0, AH.jsx)("div", {
          className: "AccountSettingsLabel",
          children: mm("giftCardRedeem:settingsLabel")
        }), (0, AH.jsx)(nU.b, {
          onClick: JU,
          children: mm("giftCardRedeem:link")
        })]
      }) : null
    }
    var TU = Um(6017),
      eU = Um(1506),
      SU = Um(7861),
      rU = Um(1120),
      gU = Um(1478),
      yU = Um(1748),
      EU = Um(3135),
      VU = Um(5108);
    const WU = {
      appStore: {
        name: BU.k.appStore,
        ...Im.Ac.appStore
      },
      googlePlay: {
        name: BU.k.googlePlay,
        ...Im.Ac.googlePlay
      },
      discord: {
        name: BU.k.discord,
        ...Im.Ac.discord
      }
    };

    function OU(mm) {
      let {
        warnings: Hm,
        subscriptions: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return (0, AH.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Hm.map((mm => (0, AH.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: dm(mm)
        }, mm))), null === Um && (0, AH.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: dm("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Um && Um.length > 0 && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: dm("auth:deleteAccountStoreSubscriptions")
          }), (0, AH.jsx)(VU.c, {
            className: "DeleteAccountSubtitleLinks",
            links: Um.map((mm => {
              let {
                store: Hm,
                managementUrl: Um
              } = mm;
              return {
                ...WU[Hm],
                url: Um
              }
            }))
          })]
        })]
      })
    }

    function fU(mm) {
      let {
        deletion: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: dm
      } = (0, Lm.I)(), xm = mm => null === mm ? "" : (0, Lm.h)(dm.code, Hm.message, mm, {
        dateStyle: "medium"
      });
      return (0, AH.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Um(Hm.message, {
          date: xm(Hm.erasesAt),
          until: xm(Hm.keptUntil),
          reviewDate: xm(Hm.reviewAt)
        }), (0, AH.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Um("auth:accountDeletionFooter")
        })]
      })
    }
    var GU = Um(7911);

    function wU() {
      const {
        userContext: mm,
        isUserContextUpdating: Hm
      } = (0, Am.e)(), {
        t: Um
      } = (0, Lm.I)(), [xm, Dm] = (0, dm.useState)(!1), [Bm, Fm] = (0, dm.useState)(null), [hm, bm] = (0, dm.useState)(null), km = (0, EU.b)(), Rm = Hm || xm, lm = xm || Hm && (null === hm || void 0 === hm ? void 0 : hm.account) === mm.whamm;
      return (0, AH.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, AH.jsxs)(nU.b, {
          onClick: async function() {
            if (!xm) {
              Dm(!0);
              try {
                const Hm = await async function() {
                  const [Hm, dm] = await Promise.all([(0, BU.b)(), iU(mm)]);
                  if (!km.current) return eU.e.ok();
                  const xm = (0, aH.c)(mm.getPlayerName(), !Pm.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await nH.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: xm
                        }
                      },
                      subtitle: (0, AH.jsx)(OU, {
                        warnings: YU(mm.hasLogin(), dm),
                        subscriptions: Hm
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: dm ? Um("auth:deleteAccountTypedConfirm", {
                        playerName: xm
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return eU.e.ok();
                  const Am = await (0, LH.postJsonWithMetricsCookiesAndJsonResponse)(`${gU.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: am.d.get("gameState")
                  }, {
                    retries: 3
                  }, mm.getMetricsCookies());
                  if (Am.error) return eU.e.error(Am.error);
                  const {
                    deletion: Dm
                  } = Am;
                  return await nH.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, AH.jsx)(fU, {
                      deletion: Dm
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, sm.isDiscordClient)() && (0, yU.r)("User deleted their account"), GU.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), bm({
                    account: mm.whamm
                  }), (0, SU.f)(mm.whamm, {
                    keepStoredGuest: !0
                  }), eU.e.ok()
                }(), dm = Hm.isError() ? Hm.asError().message : null;
                Fm(dm)
              } catch (Hm) {
                console.error("Failed to delete account:", Hm), Fm(Um("auth:genericDeleteAccountError"))
              }
              Dm(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: Rm,
          children: [Um("auth:deleteAccount"), lm ? (0, AH.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, AH.jsx)(HH.e, {})
          }) : (0, AH.jsx)(Ym.d, {
            name: "arrow-up-right-from-square"
          })]
        }), Bm && (0, AH.jsx)("div", {
          className: "DeleteAccountError",
          children: Bm
        })]
      })
    }

    function YU(mm, Hm) {
      const Um = mm ? ["auth:deleteAccountPromptWarning"] : [Hm ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, sm.isDiscordClient)() ? [...Um, "auth:discordActivityKickWarning"] : Um
    }
    async function iU(mm) {
      try {
        const {
          accountCreatedAt: Hm
        } = await (0, rU.i)(qH.d.getPlayerProfile(mm, {
          lowerCaseName: mm.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== Hm && Date.now() - Hm >= 7 * cH.g
      } catch (Hm) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Hm), !0
      }
    }
    var md = Um(3387),
      Hd = Um(3846),
      Ud = Um(3842);

    function dd() {
      const {
        t: mm
      } = (0, Lm.I)(), {
        blockNonFriends: Hm
      } = (0, am.l)(["blockNonFriends"]), {
        userContext: Um
      } = (0, Am.e)(), [xm, Dm] = (0, dm.useState)(!1), [Bm, Pm] = (0, dm.useState)(!1);
      return (0, AH.jsx)(UH.c, {
        label: mm("settingsMenu:blockNonFriends"),
        circleInfoText: mm("settingsMenu:blockNonFriendsInfo"),
        note: Bm ? mm("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: Hm,
        disabled: xm,
        onClick: mm => {
          (0, Jm.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: mm ? "on" : "off"
          }), Dm(!0), Pm(!1), qH.d.setBlockNonFriends(Um, mm).then((() => {
            am.d.set({
              blockNonFriends: mm
            })
          })).catch((mm => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", mm), Pm(!0)
          })).finally((() => {
            Dm(!1)
          }))
        }
      })
    }

    function xd() {
      const {
        t: mm
      } = (0, Lm.I)(), {
        data: Hm,
        failed: Um
      } = (0, xU.f)(md.e, !0), dm = null === Hm ? null : (0, md.g)(Hm);
      return (0, AH.jsxs)(AH.Fragment, {
        children: [(0, AH.jsx)(dd, {}), (0, AH.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, AH.jsx)("div", {
            className: "AccountSettingsLabel",
            children: mm("settingsMenu:blockedAndIgnoredPlayers")
          }), null === dm && !Um && (0, AH.jsx)(HH.e, {}), null === dm && Um && (0, AH.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [mm("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, AH.jsx)(wm.d, {
              className: "SmallTextLight",
              onClick: () => {
                md.e.refresh()
              },
              children: mm("general:tryAgain")
            })]
          }), 0 === (null === dm || void 0 === dm ? void 0 : dm.length) && (0, AH.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: mm("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== dm && dm.length > 0 && (0, AH.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: dm.map((Hm => {
              let {
                name: Um,
                exclusion: dm
              } = Hm;
              const xm = Ud.h[dm];
              return (0, AH.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, AH.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: Um
                }), (0, AH.jsx)(wm.e, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, Hd.c)(xm, Um, {
                      chatMessage: null
                    })
                  },
                  children: mm(Ud.l[xm].text)
                })]
              }, Um)
            }))
          })]
        })]
      })
    }
    const Ad = (0, dm.memo)((function(mm) {
      var Hm;
      let {
        inGame: Um
      } = mm;
      const {
        t: xm,
        selectedLanguage: Dm
      } = (0, Lm.I)(), {
        hideSocialLocationFrom: Bm,
        directMessagesOff: Fm,
        accountTooNewToDirectMessage: hm
      } = (0, am.l)(["hideSocialLocationFrom", "directMessagesOff", "accountTooNewToDirectMessage"]), bm = (0, QH.k)(), km = (0, UU.usePurchasesAllowed)(), Rm = (0, TU.j)();
      (0, WH.i)();
      const lm = (0, BH.e)(),
        {
          userContext: Im,
          isUserContextUpdating: Nm
        } = (0, Am.e)();
      (0, NH.m)();
      const sm = (0, cH._b)((0, Lm.s)(Dm.code, "general:timeLeft"), Im.superRankInfo),
        pm = null === (Hm = LU(!0)) || void 0 === Hm ? void 0 : Hm.text,
        Mm = Date.now(),
        Km = (0, tH.j)(Mm),
        Qm = (0, XH.q)(Mm),
        qm = (0, tH.i)(Mm),
        cm = (0, XH.j)(Km.id),
        {
          purchasing: Xm,
          error: tm,
          purchase: jm
        } = (0, hH.e)(bH.e),
        Zm = qm && (0, AH.jsxs)(wm.h, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, HU.b)({
              productId: Qm.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, AH.jsx)(XH.g, {}), xm(cm.giftKey)]
        }),
        Cm = (0, XH.i)(Im.getPlayerRanks(), Mm),
        nm = (0, XH.m)(Im.superRankInfo, Mm),
        om = function() {
          var mm;
          return (0, gH.d)(rH.ob, (null !== (mm = (0, EH.e)()) && void 0 !== mm ? mm : yH.l).settingsLine)
        }(),
        zm = (0, VH.c)(null !== nm && void 0 !== nm ? nm : Mm, "superRankEnds:settingsLine"),
        um = Km.id !== vH.p.id || (0, cH.mc)(Im.superRankInfo),
        Tm = um && !Cm && (0, cH.mc)(Im.superRankInfo) ? Im.superRankInfo : null,
        em = sm ? xm("general:timeLeft", {
          time: sm
        }) : !(um && km) && pm,
        [Sm, rm] = (0, dm.useState)(!1),
        [gm, ym] = (0, dm.useState)(!1),
        Em = (0, dm.useRef)(null);
      (0, PH.e)(Em, Um);
      const Vm = (0, pH.i)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Wm = Im !== LH.NULL_USER_CONTEXT && !Im.isLoggedIn() && 0 !== (null === Vm || void 0 === Vm ? void 0 : Vm.length),
        [Om, fm] = (0, dm.useState)([]),
        [Gm, im] = (0, dm.useState)(!1),
        mH = Im.playerHasRank("youtuber"),
        dH = (0, dm.useCallback)((() => qH.d.getPlayerProfile(Im, {
          lowerCaseName: Im.getPlayerName().toLowerCase()
        }).then((mm => {
          fm(mm.socialLinks)
        })).catch((mm => {
          console.error("Failed to refresh social links", mm)
        }))), [Im]);
      (0, dm.useEffect)((() => {
        const mm = setInterval(lm, 1e3);
        return () => {
          clearInterval(mm)
        }
      }), [lm]), (0, dm.useEffect)((() => {
        if (!mH || Nm) return;
        let mm = !1;
        return im(!0), fm([]), qH.d.getPlayerProfile(Im, {
          lowerCaseName: Im.getPlayerName().toLowerCase()
        }).then((Hm => {
          mm || fm(Hm.socialLinks)
        })).catch((mm => {
          console.error("Failed to load social links", mm)
        })).finally((() => {
          mm || im(!1)
        })), () => {
          mm = !0
        }
      }), [mH, Nm, Im]);
      const xH = (0, AH.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [xm("homePage:discordNamePopupTitle"), (0, AH.jsxs)(RH.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, kH.h)({
            name: Im.getPlayerName()
          }),
          showPress: !0,
          ...(0, NH.i)(Im, {
            closeMenus: !Um,
            plainClicksOnly: !0
          }),
          children: [(0, AH.jsx)(Ym.d, {
            name: "arrow-up-right-from-square"
          }), " ", xm(Um ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, AH.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Um && (0, AH.jsx)(RU.d, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: xm("settingsMenu:accountSettingsInGameWarning")
        }), Um && (0, AH.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [xH, (0, AH.jsx)(IH, {})]
        }), (0, AH.jsxs)("div", {
          ref: Em,
          className: aU()("AccountSettingsLockable", {
            AccountSettingsLocked: Um
          }),
          "data-pad-ignore": Um || void 0,
          children: [!Um && (0, AH.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [xH, (0, AH.jsx)(KH.e, {})]
          }), (0, AH.jsx)(UH.c, {
            label: (() => {
              if ((0, ZH.k)(Bm)) {
                const mm = (0, Lm.s)(Dm.code, "general:timeLeft"),
                  Hm = (0, cH.O)(mm, Date.now(), Bm + ZH.i);
                return `${xm("settingsMenu:hideSocialLocation")} (${xm("general:timeLeft",{time:Hm})})`
              }
              return xm("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const mm = !(0, ZH.k)(Bm);
              (0, Jm.reportAnalyticsClick)({
                id: "social.hide_location",
                value: mm ? "on" : "off"
              }), rm(!0), qH.d.setHideSocialLocation(Im, mm).then((() => {
                am.d.set({
                  hideSocialLocationFrom: mm ? Date.now() : null
                })
              })).finally((() => {
                rm(!1)
              }))
            },
            checked: (0, ZH.k)(Bm),
            disabled: Sm
          }), sH.w && null === bm && !hm && (0, AH.jsx)(UH.c, {
            label: xm("directMessage:allowSetting"),
            onClick: mm => {
              (0, Jm.reportAnalyticsClick)({
                id: "social.allow_direct_messages",
                value: mm ? "on" : "off"
              }), ym(!0), qH.d.setDirectMessagesOff(Im, !mm).then((() => {
                am.d.set({
                  directMessagesOff: !mm
                })
              })).catch((mm => {
                console.error("Failed to change whether friends can message the player", mm)
              })).finally((() => {
                ym(!1)
              }))
            },
            checked: !Fm,
            disabled: gm
          }), mH && (0, AH.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, AH.jsx)("div", {
              className: "AccountSettingsLabel",
              children: xm("settingsMenu:socialLinks")
            }), Gm && (0, AH.jsx)(HH.e, {}), !Gm && (0, AH.jsx)(lU.d, {
              socialLinks: Om,
              editable: !0,
              userContext: Im,
              onLinksUpdated: dH
            })]
          }), !Um && (0, AH.jsxs)("div", {
            className: "SettingBox",
            children: [(0, AH.jsx)("div", {
              className: "AccountSettingsLabel",
              children: xm(Wm ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, AH.jsx)(MH.d, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, FH.f)(Im) && (0, AH.jsxs)(AH.Fragment, {
              children: [(0, AH.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, AH.jsx)(FH.c, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, AH.jsx)(wU, {})]
          }), Um && (0, AH.jsx)(wU, {}), null !== Tm && (0, AH.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, AH.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, AH.jsx)(XH.f, {
                tierId: Tm.tier
              })
            }), (0, AH.jsx)(YH, {})]
          }), !Cm && km && (0, AH.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, AH.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, AH.jsx)(XH.f, {
                tierId: Km.id
              })
            }), null !== nm && (0, AH.jsx)(jH.d, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: nm,
              timeLeft: om ? zm : void 0
            }), (0, AH.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, AH.jsxs)(wm.h, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, mU.r)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, AH.jsx)(XH.g, {}), xm(null !== nm ? "store:upgradeToHyperRank" : cm.getKey)]
              }), null !== nm && (0, AH.jsx)(SH, {
                className: "AccountSettingsHyperRankProlong"
              }), Zm]
            }), (0, AH.jsx)(TU.c, {
              ...Rm
            })]
          }), Cm && (0, AH.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, AH.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, AH.jsx)(XH.f, {
                tierId: Km.id
              }), em && (0, AH.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", em, ")"]
              })]
            }), um && (0, AH.jsx)(YH, {}), km && qm && (0, AH.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, cH.mc)(Im.superRankInfo) && (0, AH.jsx)(kU, {
                subscribable: Km.id === vH.d.id,
                days: Qm.product.days,
                price: Qm.price,
                buying: Xm,
                onBuyDays: () => {
                  jm(Qm.id, "accountSettings")
                }
              }), Zm]
            }), tm && (0, AH.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: xm(tm)
            }), (0, AH.jsx)(TU.c, {
              ...Rm
            })]
          }), (0, AH.jsx)(iH.c, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, AH.jsx)(ZU, {}), (0, AH.jsx)(uU, {}), (0, AH.jsx)(sU, {}), Pm.featureFlags.useSocialFeatures && (0, AH.jsx)(xd, {})]
        })]
      })
    }));
    var Dd = Um(39895),
      Bd = Um(5958),
      Pd = Um(1511),
      Ld = Um(1918),
      Fd = Um(2755),
      hd = Um(13813),
      bd = Um(39908);

    function kd() {
      const {
        t: mm
      } = (0, Lm.I)();
      return (0, Fd.h)("localPlayerAlive") ? (0, AH.jsx)(hd.d, {
        icon: "camera-alt",
        title: mm("screenshotMode:title"),
        sub: mm("screenshotMode:entrySub"),
        onClick: bd.f
      }) : null
    }
    var Rd = Um(39913),
      ld = Um(39920);
    const Id = [.8, .9, 1, 1.1, 1.25];

    function Nd(mm, Hm) {
      if (null !== mm && "site" !== mm) return Hm("disableChat" === mm ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const sd = (0, dm.memo)((function(mm) {
      let {
        inGame: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: dm
      } = (0, Lm.I)(), {
        clientEscMenuOptions: xm,
        showDebugOverlay: Am,
        isTouchScreen: Dm
      } = (0, am.l)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Fm = (0, Bm.n)("hideCoordinates"), hm = (0, QH.k)(), bm = (0, ld.i)(xm, Dm);
      let km = "settingsMenu:showCoordinates",
        Rm = "settingsMenu:showChunkCoordinates";

      function lm(mm) {
        const Hm = new Intl.DisplayNames([mm], {
          type: "language"
        }).of(mm);
        return Hm.charAt(0).toUpperCase() + Hm.slice(1)
      }
      return Fm && (km = "settingsMenu:showCoordinatesHidden", Rm = "settingsMenu:showChunkCoordinatesHidden"), (0, AH.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Hm && Pm.featureFlags.canUseInviteLinks && (0, AH.jsxs)("div", {
          className: "SettingBox",
          children: [(0, AH.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: Um("settingsMenu:inviteLink")
          }), (0, AH.jsx)(Dd.i, {})]
        }), (0, AH.jsxs)("div", {
          className: "SettingBox",
          children: [(0, AH.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: Um("settingsMenu:language")
          }), (0, AH.jsx)(Bd.d, {
            options: Object.entries(Lm.l).map((mm => {
              let [Hm, Um] = mm;
              return {
                label: (0, AH.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, AH.jsx)("img", {
                    src: Um.flagImg,
                    alt: "flag"
                  }), (0, AH.jsxs)("span", {
                    children: [lm(Hm), " ", (0, AH.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", Hm, ")"]
                    })]
                  })]
                }),
                value: Hm
              }
            })),
            value: dm.code,
            onChange: mm => {
              Pd.f.get().setCurrentLanguage(mm.value)
            }
          })]
        }), (0, AH.jsx)(UH.d, {
          label: Um("settingsMenu:uiSize"),
          options: Id.map((mm => ({
            value: String(mm),
            label: `${Math.round(100*mm)}%`
          }))),
          value: String(xm.uiSize),
          onChange: mm => {
            am.d.setClientEscMenuOptions({
              uiSize: Number(mm)
            })
          },
          circleInfoText: Um("settingsMenu:uiSizeInfo")
        }), Hm && Dm && (0, Rd.c)() && (0, AH.jsx)(kd, {}), !(0, Pm.isMobileApp)() && (0, Ld.l)() && Pm.featureFlags.useForceRotateForceFullscreenOverlay && (0, AH.jsx)(UH.c, {
          label: Um("settingsMenu:disableFullscreenMode"),
          checked: xm.disableFullscreen,
          onClick: mm => {
            am.d.setClientEscMenuOptions({
              disableFullscreen: mm
            })
          }
        }), (0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, AH.jsx)(UH.c, {
            label: Um(km),
            checked: xm.showCoordinates,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                showCoordinates: mm
              })
            },
            disabled: Fm
          }), (0, AH.jsx)(UH.c, {
            label: Um(Rm),
            checked: xm.showChunkCoordinates,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                showChunkCoordinates: mm
              })
            },
            disabled: Fm
          }), (0, AH.jsx)(UH.c, {
            label: Um("settingsMenu:showFps"),
            checked: xm.showFPS,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                showFPS: mm
              })
            }
          }), xm.experimentalNewHud && (0, AH.jsx)(UH.d, {
            label: Um("hudInfo:position"),
            options: Im.Nb.filter((mm => (0, ld.e)(mm, Dm))).map((mm => ({
              value: mm,
              label: Um(`hudInfo:${mm}`)
            }))),
            value: bm,
            onChange: mm => {
              !async function(mm) {
                if ("topRight" === mm) {
                  const mm = nH.NotificationProvider.showPromptPopup({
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
                am.d.setClientEscMenuOptions({
                  hudInfoPosition: mm
                })
              }(mm)
            },
            circleInfoText: Um("hudInfo:positionInfo"),
            note: "topRight" === bm ? Um("hudInfo:topRightNote") : void 0
          }), "site" !== hm && (0, AH.jsx)(UH.c, {
            label: Um("settingsMenu:showChat"),
            checked: null === hm && xm.showChat,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                showChat: mm
              })
            },
            disabled: null !== hm,
            note: Nd(hm, Um)
          }), (0, AH.jsx)(UH.c, {
            label: Um("settingsMenu:showDebugOverlay"),
            checked: Am,
            onClick: mm => {
              am.d.set({
                showDebugOverlay: mm
              })
            }
          }), (0, AH.jsx)(UH.c, {
            label: Um("settingsMenu:showNewItemIndicator"),
            checked: xm.showNewItemIndicator,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                showNewItemIndicator: mm
              })
            }
          }), (0, AH.jsx)(UH.c, {
            label: Um("settingsMenu:showTeamSymbols"),
            checked: xm.showTeamSymbols,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                showTeamSymbols: mm
              })
            },
            circleInfoText: Um("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, AH.jsx)(UH.c, {
          label: Um("settingsMenu:legacyNavigationBar"),
          checked: xm.legacyNavigationBar,
          onClick: mm => {
            am.d.setClientEscMenuOptions({
              legacyNavigationBar: mm
            })
          },
          circleInfoText: Um("settingsMenu:legacyNavigationBarInfo")
        }), (0, AH.jsx)(UH.c, {
          label: Um("newHud:setting"),
          checked: xm.experimentalNewHud,
          onClick: mm => {
            am.d.setClientEscMenuOptions({
              experimentalNewHud: mm
            }), (0, Jm.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: mm ? "on" : "off"
            })
          },
          circleInfoText: Um("newHud:settingInfo")
        })]
      })
    }));

    function pd(mm) {
      return `${Math.round(100*mm)}%`
    }
    const Md = (0, dm.memo)((function() {
      const {
        t: mm
      } = (0, Lm.I)(), {
        soundVolume: Hm,
        musicVolume: Um,
        clientEscMenuOptions: dm
      } = (0, am.l)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, AH.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, AH.jsx)(UH.f, {
            name: mm("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Um,
            onChange: mm => {
              am.d.set({
                musicVolume: Math.round(100 * mm) / 100
              })
            },
            format: pd
          }), (0, AH.jsx)(UH.f, {
            name: mm("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Hm,
            onChange: mm => {
              am.d.set({
                soundVolume: Math.round(100 * mm) / 100
              })
            },
            format: pd
          })]
        }), (0, AH.jsx)(UH.c, {
          label: mm("settingsMenu:showSoundDirections"),
          checked: dm.showSoundDirections,
          onClick: mm => {
            am.d.setClientEscMenuOptions({
              showSoundDirections: mm
            })
          },
          circleInfoText: mm("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var Kd = Um(1090),
      Qd = Um(3353),
      qd = Um(3343);
    const cd = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function vd() {
      const {
        t: mm
      } = (0, Lm.I)(), Hm = (0, EU.b)(), {
        mobilePushNotificationsCanAsk: Um
      } = (0, am.l)(["mobilePushNotificationsCanAsk"]), [xm, Am] = (0, dm.useState)(null), [Dm, Bm] = (0, dm.useState)(!1), [Pm, Fm] = (0, dm.useState)(null), [hm, bm] = (0, dm.useState)(!1), km = (0, dm.useCallback)((() => {
        (0, Qd.d)().then((mm => {
          Hm.current && (Am(mm), Bm(!1))
        })).catch((mm => {
          console.error("Failed to load push notification targets:", mm), Hm.current && Bm(!0)
        }))
      }), [Hm]), Rm = (0, dm.useCallback)((() => {
        (0, qd.d)().then((mm => {
          Hm.current && Fm((() => mm))
        }))
      }), [Hm]);
      (0, dm.useEffect)((() => {
        km()
      }), [km]), (0, dm.useEffect)((() => {
        Rm()
      }), [Rm, Um]), (0, lm.e)(Qd.h, km);
      const Im = null === xm ? [] : Object.keys(cd).filter((mm => xm[mm] > 0));
      return (0, AH.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, AH.jsx)("div", {
          className: "SliderText",
          children: mm("notificationSettings:pushNotifications")
        }), null === xm && Dm && (0, AH.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: mm("notificationSettings:pushTargetsLoadFailed")
        }), null !== xm && 0 === Im.length && (0, AH.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: mm("notificationSettings:pushTargetsNone")
        }), Im.length > 0 && (0, AH.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Im.map((Hm => {
            var Um;
            return (0, AH.jsx)("li", {
              children: mm(cd[Hm], {
                count: null !== (Um = null === xm || void 0 === xm ? void 0 : xm[Hm]) && void 0 !== Um ? Um : 0
              })
            }, Hm)
          }))
        }), null !== Pm && (0, AH.jsx)(wm.d, {
          className: "PushNotificationSettingsButton",
          loading: hm,
          onClick: () => {
            bm(!0), Pm().catch((mm => {
              console.error("Failed to turn on push notifications:", mm)
            })).finally((() => {
              Hm.current && (bm(!1), Rm())
            }))
          },
          children: mm("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Xd = Um(5206),
      td = Um(3320),
      jd = Um(2202);
    async function Zd() {
      return "dailyDropReminderAsked_" + (await LH.userContextManager.getCurrentUserContext()).whamm
    }

    function Cd(mm) {
      return async function(mm) {
        if (mm.remindersOn || (0, am.e)(am.d.get("gameState"))) return null;
        const Hm = await Zd();
        if (null !== qm.f.getItem(Hm)) return null;
        const [Um, dm] = await Promise.all([(0, qd.d)().catch((mm => (console.error("Couldn't tell whether this device can take push notifications:", mm), null))), nd()]);
        if (null === Um && !dm) return null;
        if (null !== Um && ((0, td.d)() || (0, qd.e)())) return null;
        return {
          askedKey: Hm,
          requester: Um
        }
      }(mm).catch((mm => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", mm), null)))
    }

    function nd() {
      return (0, Qd.d)().then((mm => mm.app + mm.browser + mm.msnPlay > 0), (mm => (console.error("Couldn't tell where push notifications reach this account:", mm), !0)))
    }
    async function od(mm) {
      const Hm = (0, Xd.u)({
          remindersOn: !0
        }),
        Um = null === mm ? Promise.resolve() : mm(),
        [dm, xm] = await Promise.allSettled([Hm, Um]);
      "rejected" === dm.status && console.error("Failed to turn on Lucky Skin Block reminders:", dm.reason), "rejected" === xm.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", xm.reason), "rejected" !== dm.status && "rejected" !== xm.status || jd.h.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const zd = {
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
      Jd = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function ud(mm) {
      let {
        setting: Hm,
        value: Um
      } = mm;
      const {
        t: xm
      } = (0, Lm.I)(), Am = (0, EU.b)(), [Dm, Bm] = (0, dm.useState)(null), [Pm, Fm] = (0, dm.useState)(!1), [hm, bm] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        "remindersOn" === Hm && (0, qd.d)().then((mm => {
          Am.current && bm((() => mm))
        }), (mm => {
          console.error("Couldn't tell whether this device can take push notifications:", mm)
        }))
      }), [Hm, Am]), (0, AH.jsx)(UH.c, {
        className: aU()({
          DailyDropSettingFailed: Pm
        }),
        label: xm(Jd[Hm].label),
        checked: null !== Dm && void 0 !== Dm ? Dm : Um,
        note: Pm ? xm("dailyDrop:settingFailed") : void 0,
        onClick: mm => {
          null === Dm && (Bm(mm), Fm(!1), mm && null !== hm && hm().catch((mm => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", mm)
          })), (0, Xd.r)("daily_drop.setting", `${Jd[Hm].reportAs}_${mm?"on":"off"}`), "remindersOn" === Hm && Zd().then((mm => {
            qm.f.setItem(mm, !0)
          }), (mm => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", mm)
          })), (0, Xd.u)("hidden" === Hm ? {
            hidden: mm
          } : {
            remindersOn: mm
          }).catch((mm => {
            console.error(`Failed to save the Lucky Skin Block's ${Hm} setting:`, mm), Am.current && Fm(!0)
          })).finally((() => {
            Am.current && Bm(null)
          })))
        }
      })
    }
    const Td = (0, dm.memo)((function() {
      const {
        t: mm
      } = (0, Lm.I)(), {
        clientEscMenuOptions: Hm
      } = (0, am.l)(["clientEscMenuOptions"]), {
        userContext: Um
      } = (0, Am.e)(), dm = Um.dailyDrop;
      return (0, AH.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Pm.featureFlags.useSocialFeatures && (0, AH.jsx)(UH.d, {
          label: mm("notificationSettings:friendRequests"),
          options: Kd.b.map((Hm => ({
            value: Hm,
            label: mm(zd[Hm].label)
          }))),
          value: Hm.friendRequestNotifications,
          onChange: mm => {
            am.d.setClientEscMenuOptions({
              friendRequestNotifications: mm
            })
          },
          circleInfoText: (0, AH.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Kd.b.map((Hm => (0, AH.jsxs)("div", {
              children: [(0, AH.jsx)("b", {
                children: mm(zd[Hm].label)
              }), ": ", mm(zd[Hm].info)]
            }, Hm)))
          })
        }), Pm.featureFlags.useSocialFeatures && (0, AH.jsx)(UH.c, {
          label: mm("settingsMenu:showFriendOnlineToasts"),
          checked: Hm.showFriendOnlineToasts,
          onClick: mm => {
            am.d.setClientEscMenuOptions({
              showFriendOnlineToasts: mm
            })
          }
        }), null !== dm && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)(ud, {
            setting: "remindersOn",
            value: dm.remindersOn
          }), (0, AH.jsx)(ud, {
            setting: "hidden",
            value: dm.hidden
          })]
        }), (0, AH.jsx)(vd, {})]
      })
    }));
    var ed = Um(911),
      Sd = Um(977),
      rd = Um(1045),
      gd = Um(11114),
      yd = Um(6409),
      Ed = Um(17),
      Vd = Um(1131),
      Wd = Um(1153),
      Od = Um(1140);

    function fd() {
      const {
        t: mm
      } = (0, Lm.I)(), {
        clientEscMenuOptions: Hm
      } = (0, am.l)(["clientEscMenuOptions"]), Um = (0, Od.l)(Vd.o), xm = (0, dm.useRef)({
        landscape: !1,
        portrait: !1
      });
      xm.current.landscape ||= (0, Wd.e)(), xm.current.portrait ||= (0, Wd.g)();
      const Am = function(mm, Hm, Um) {
        return mm ? Hm ? ["portrait", "landscape"] : ["portrait"] : Um ? ["landscape", "portrait"] : ["landscape"]
      }(Um, xm.current.landscape, xm.current.portrait);
      return (0, AH.jsx)(AH.Fragment, {
        children: Am.map((Um => {
          const dm = function(mm) {
              return "portrait" === mm ? "cameraFOVPortrait" : "cameraFOV"
            }(Um),
            xm = "portrait" === Um || Am.length > 1,
            Dm = mm("portrait" === Um ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, AH.jsx)(UH.f, {
            name: xm ? `${mm("settingsMenu:fieldOfView")} (${Dm})` : mm("settingsMenu:fieldOfView"),
            min: Vd.j,
            max: Vd.f,
            step: 1,
            initValue: Hm[dm],
            onChange: mm => {
              am.d.setClientEscMenuOptions("cameraFOVPortrait" === dm ? {
                cameraFOVPortrait: mm
              } : {
                cameraFOV: mm
              })
            }
          }, Um)
        }))
      })
    }
    var Gd = Um(6886),
      wd = Um(39925);

    function Yd() {
      var mm;
      const {
        t: Hm
      } = (0, Lm.I)(), {
        clientEscMenuOptions: Um
      } = (0, am.l)(["clientEscMenuOptions"]), [xm, Am] = (0, dm.useState)(!1), [Dm, Bm] = (0, dm.useState)(!1), Pm = () => {
        Am((0, wd.C)()), Bm((0, Gd.e)("pixelScale"))
      };
      (0, dm.useEffect)((() => (Pm(), (0, wd.J)(Pm))), []), (0, lm.e)("appManagerUpdated|clientEscMenuOptions", Pm);
      const Fm = Um.pixelSmoothing && (Dm || xm) ? (0, AH.jsx)(mx, {
        on: !Dm
      }) : null;
      return (0, AH.jsx)(UH.f, {
        name: Hm("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (mm = Um.pixelScale) && void 0 !== mm ? mm : 1,
        onChange: mm => {
          const Hm = mm !== am.d.get("clientEscMenuOptions").pixelScale || (0, wd.A)();
          Hm && (0, Gd.f)("pixelScale"), am.d.setClientEscMenuOptions({
            pixelScale: mm
          }), Hm && (0, wd.e)()
        },
        circleInfoText: Hm("settingsMenu:pixelScaleInfo"),
        note: xm ? Hm("settingsMenu:pixelScaleLowered") : void 0,
        format: mm => `${mm}x`,
        labelAction: Fm
      })
    }

    function mx(mm) {
      let {
        on: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)();
      return (0, AH.jsx)(wm.X, {
        ariaLabel: Um("settingsMenu:pixelScaleAutoLabel"),
        active: Hm,
        pressed: Hm,
        onClick: () => {
          Hm ? (0, Gd.f)("pixelScale") : ((0, Gd.d)("pixelScale"), am.d.setClientEscMenuOptions({
            pixelScale: (0, Pm.getDeviceDefaultPixelScale)()
          })), (0, wd.e)()
        },
        children: Um("settingsMenu:pixelScaleAuto")
      })
    }
    var Hx = Um(39938),
      Ux = Um(39942),
      dx = Um(39948);

    function xx(mm) {
      var Hm, xm, Am;
      let {
        minChunkAddDist: Dm,
        getValue: Fm,
        onChange: hm,
        setApplySettingsCallback: bm
      } = mm;
      const {
        t: km
      } = (0, Lm.I)(), {
        clientEscMenuOptions: Rm
      } = (0, am.l)(["clientEscMenuOptions", "showDistantNametags"]), [, sm] = (0, dm.useReducer)((mm => mm + 1), 0);
      (0, lm.e)("updatedChunkLoadDist", sm);
      const Mm = (0, dm.useRef)(Rm.antiAliasing),
        Km = (0, dm.useRef)(Rm.useWebGpu),
        [Qm, cm] = (0, dm.useState)(null),
        [Xm, tm] = (0, dm.useState)(!1),
        [jm, Zm] = (0, dm.useState)((() => (0, yd.f)(Pm.featureFlags.settings.canUseShaderPacks))),
        [om] = (0, dm.useState)((() => am.d.isWebGpuDefaultOff())),
        [zm] = (0, dm.useState)(Sd.f),
        [Jm] = (0, dm.useState)(rd.i),
        [um] = (0, dm.useState)((() => !0 === qm.f.getItem(Im.Uc)));
      (0, dm.useEffect)((() => {
        let mm = !1;
        return (0, Pm.hasUsableWebGpuAdapter)().then((async Hm => {
          const Um = !Hm && await (0, dx.f)();
          mm || (cm(Hm || Um), tm(Um))
        })), (0, yd.l)(Pm.featureFlags.settings.canUseShaderPacks) && (0, gd.f)().then((async Hm => {
          const dm = null !== Hm && await async function(mm) {
            const [{
              isShaderPackActive: Hm
            }, {
              loadPageShaderPackCompiler: dm
            }] = await Promise.all([Um.e(207).then((() => Um(11107))), Promise.all([Um.e(106), Um.e(203), Um.e(206)]).then((() => Um(11061)))]);
            return Hm(mm, await dm())
          }(Hm);
          mm || Zm(dm)
        })), () => {
          mm = !0
        }
      }), []);
      const Tm = (!(jm && !um) || !Xm) && Qm,
        em = function(mm, Hm, Um, dm, xm, Am) {
          return Am ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(mm, Hm) {
            return mm && !Hm
          }(Um, dm) && !0 === Hm ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== Hm ? "settingsMenu:newWebGpu" : xm ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: mm && !1 !== Hm,
            disabled: !0 !== Hm
          }
        }(Rm.useWebGpu, Tm, jm, om, zm, Jm),
        Sm = (0, Bm.n)("lightingOverride"),
        rm = !(0, Nm.L)(Sm);
      let gm = "settingsMenu:enableLighting";
      rm && (gm = Sm ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const ym = mm => {
          var Hm, Um;
          const dm = null !== (Hm = mm.antiAliasing) && void 0 !== Hm ? Hm : Rm.antiAliasing,
            xm = null !== (Um = mm.useWebGpu) && void 0 !== Um ? Um : Rm.useWebGpu,
            Am = dm !== Mm.current || xm !== Km.current;
          bm(Am ? UH.i : null)
        },
        Em = (0, Bm.n)("fogChunkDistanceOverride"),
        Vm = (0, Bm.n)("fogBlockDistanceOverride"),
        Wm = !(0, Nm.L)(Em) || !(0, Nm.L)(Vm),
        Om = Wm ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [fm, Gm] = (0, pm.d)(Dm),
        [wm, Ym] = (0, Ux.b)(Dm),
        im = km("settingsMenu:chunkLoadDistanceDeviceLimit"),
        mH = Math.min(null !== (Hm = Fm("chunkHorizAddDist")) && void 0 !== Hm ? Hm : Dm[0], wm),
        [HH] = (0, dm.useState)((() => Cm("chunkHorizAddDist"))),
        [xH] = (0, dm.useState)((() => Cm("chunkVertAddDist"))),
        DH = !Wm && function(mm, Hm) {
          return !0 === mm.showFog && mm.fogChunkDistance > Hm
        }(Rm, mH);
      return (0, AH.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, AH.jsx)(UH.f, {
            name: km("settingsMenu:horizontalChunkLoadDistance"),
            min: Dm[0],
            max: fm,
            selectableMax: wm,
            cappedNote: im,
            cappedNoteOnPush: !0,
            formatLabel: nm(wm, HH, Dm),
            step: 1,
            initValue: mH,
            onChange: mm => {
              !0 === Fm("showFog") && mm < Fm("fogChunkDistance") && hm("fogChunkDistance", mm), hm("chunkHorizAddDist", mm, HH.toSave(mm, wm, Dm)), Ed.l.Oh("updatedChunkLoadDist")
            },
            circleInfoText: km("settingsMenu:chunkLoadDistanceInfo")
          }), (0, AH.jsx)(UH.f, {
            name: km("settingsMenu:verticalChunkLoadDistance"),
            min: Dm[1],
            max: Gm,
            selectableMax: Ym,
            cappedNote: im,
            cappedNoteOnPush: !0,
            formatLabel: nm(Ym, xH, Dm),
            step: 1,
            initValue: Math.min(null !== (xm = Fm("chunkVertAddDist")) && void 0 !== xm ? xm : Dm[1], Ym),
            onChange: mm => {
              hm("chunkVertAddDist", mm, xH.toSave(mm, Ym, Dm)), Ed.l.Oh("updatedChunkLoadDist")
            },
            circleInfoText: km("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, AH.jsx)(UH.c, {
            label: km(Om),
            checked: Rm.showFog,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                showFog: mm
              })
            },
            disabled: Wm,
            className: aU()({
              SettingBoxWarning: DH
            })
          }), (0, AH.jsx)(UH.f, {
            name: km("settingsMenu:fogChunkDistance"),
            min: Dm[0],
            max: ed.h.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (Am = Rm.fogChunkDistance) && void 0 !== Am ? Am : Dm[0],
            onChange: mm => {
              am.d.setClientEscMenuOptions({
                fogChunkDistance: mm
              }), Ed.l.Oh("fogChunkDistanceChanged", mm)
            },
            circleInfoText: km("settingsMenu:fogChunkDistanceInfo"),
            disabled: Wm || !1 === Fm("showFog"),
            className: aU()({
              SettingBoxWarning: DH
            })
          }), DH && (0, AH.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: km("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, AH.jsx)(fd, {}), (0, AH.jsx)(Yd, {})]
        }), (0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, AH.jsx)(UH.c, {
            label: km("settingsMenu:chunkFadeIn"),
            checked: Rm.chunkFadeIn,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                chunkFadeIn: mm
              })
            },
            circleInfoText: km("settingsMenu:chunkFadeInInfo")
          }), dH.devTools.supports("chunkBorders") && (0, AH.jsx)(UH.c, {
            label: km("settingsMenu:showChunkBorders"),
            checked: Rm.showChunkBorders,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                showChunkBorders: mm
              })
            },
            circleInfoText: km("settingsMenu:showChunkBordersInfo")
          }), (0, AH.jsx)(UH.c, {
            label: km(gm),
            checked: Rm.enableLighting,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                enableLighting: mm
              })
            },
            disabled: rm
          }), (0, AH.jsx)(UH.c, {
            label: km("settingsMenu:disableViewBobbing"),
            checked: Rm.disableBobbing,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                disableBobbing: mm
              })
            },
            circleInfoText: km("settingsMenu:disableViewBobbingInfo")
          }), (0, AH.jsx)(UH.c, {
            label: km("settingsMenu:antiAliasing"),
            checked: Rm.antiAliasing,
            onClick: mm => {
              ym({
                antiAliasing: mm
              }), (0, Gd.f)("antiAliasing"), am.d.setClientEscMenuOptions({
                antiAliasing: mm
              })
            },
            circleInfoText: km("settingsMenu:antiAliasingInfo")
          }), (0, AH.jsx)(UH.c, {
            label: km("settingsMenu:pixelSmoothing"),
            checked: Rm.pixelSmoothing,
            onClick: mm => {
              am.d.setClientEscMenuOptions({
                pixelSmoothing: mm
              })
            },
            circleInfoText: km("settingsMenu:pixelSmoothingInfo")
          }), (0, AH.jsx)(UH.c, {
            label: km("settingsMenu:distantNametags"),
            checked: (0, Hx.c)(),
            onClick: mm => {
              am.d.set({
                showDistantNametags: mm
              })
            },
            circleInfoText: km("settingsMenu:distantNametagsInfo")
          }), (0, AH.jsx)(UH.c, {
            label: km(em.translationKey),
            checked: em.checked,
            onClick: mm => {
              ym({
                useWebGpu: mm
              }), am.d.setWebGpuSettingByToggle(mm)
            },
            circleInfoText: km("settingsMenu:newWebGpuInfo"),
            disabled: em.disabled
          })]
        })]
      })
    }
    var Ax = Um(13772),
      Dx = Um(39951),
      Bx = Um(13786),
      Px = Um(13816),
      Lx = Um(39959);
    const Fx = {
        color: 16777215,
        name: "white"
      },
      hx = {
        color: 0,
        name: "black"
      },
      bx = [Fx, {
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
      }, hx],
      ax = [hx, Fx];

    function kx(mm) {
      return `${mm} px`
    }

    function Rx(mm) {
      return `${mm}%`
    }

    function lx(mm) {
      let {
        settings: Hm,
        onChange: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), xm = (mm, dm) => {
        Um((0, Lx.o)(Hm, mm, dm))
      }, Am = function(mm, Um) {
        let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kx;
        const {
          min: Am,
          max: Dm,
          step: Bm
        } = Lx.b[mm];
        return (0, AH.jsx)(UH.f, {
          name: Um,
          min: Am,
          max: Dm,
          step: Bm,
          initValue: Hm[mm],
          format: dm,
          onChange: Hm => {
            xm(mm, Hm)
          }
        }, mm)
      }, Dm = (mm, Um, Am) => (0, AH.jsx)(Px.b, {
        label: mm,
        value: (0, Lx.h)(Hm[Um]),
        swatches: Am.map((mm => {
          let {
            color: Hm,
            name: Um
          } = mm;
          return {
            colour: (0, Lx.h)(Hm),
            label: dm(`crosshairSettings:color_${Um}`)
          }
        })),
        customLabel: dm("crosshairSettings:customColor"),
        onChange: mm => {
          const Hm = (0, Lx.m)(mm);
          null !== Hm && xm(Um, Hm)
        }
      }), Bm = ["lines", "dot", "circle"].filter((mm => Hm[mm])), Pm = (mm, Um, dm) => (0, AH.jsx)(UH.c, {
        label: Um,
        checked: Hm[mm],
        disabled: 1 === Bm.length && Bm[0] === mm,
        circleInfoText: dm,
        onClick: Hm => {
          xm(mm, Hm)
        }
      }, mm), Fm = "shapes" === Hm.style;
      return (0, AH.jsxs)(AH.Fragment, {
        children: [(0, AH.jsx)(UH.d, {
          label: dm("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: dm("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: dm("crosshairSettings:styleShapes")
          }],
          value: Hm.style,
          onChange: mm => {
            xm("style", mm)
          }
        }), Dm(dm("crosshairSettings:color"), "color", bx), Am("opacity", dm("crosshairSettings:opacity"), Rx), !Fm && Am("size", dm("crosshairSettings:size"), Rx), Fm && (0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Pm("lines", dm("crosshairSettings:lines")), Hm.lines && Am("lineLength", dm("crosshairSettings:lineLength")), Hm.lines && Am("lineThickness", dm("crosshairSettings:lineThickness")), Hm.lines && Am("gap", dm("crosshairSettings:gap")), Hm.lines && Pm("tStyle", dm("crosshairSettings:tStyle"))]
        }), Fm && (0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Pm("dot", dm("crosshairSettings:dot")), Hm.dot && Am("dotSize", dm("crosshairSettings:dotSize"))]
        }), Fm && (0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Pm("circle", dm("crosshairSettings:circle")), Hm.circle && Am("circleRadius", dm("crosshairSettings:circleRadius")), Hm.circle && Am("circleThickness", dm("crosshairSettings:circleThickness"))]
        }), (0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Am("outline", dm("crosshairSettings:outline"), (mm => mm > 0 ? kx(mm) : dm("crosshairSettings:off"))), Hm.outline > 0 && Dm(dm("crosshairSettings:outlineColor"), "outlineColor", ax)]
        }), Pm("growOnClick", dm("crosshairSettings:growOnClick")), Fm && Pm("forGuns", dm("crosshairSettings:forGuns"), dm("crosshairSettings:forGunsInfo"))]
      })
    }
    var Ix = Um(1559),
      Nx = Um(8015),
      sx = Um(8149),
      px = Um(8194),
      Mx = Um(8207);
    const Kx = ["sky", "grass", "stone", "sand", "snow", "night"],
      Qx = "4rem";

    function qx(mm) {
      return {
        backgroundImage: `url(${mm})`,
        backgroundSize: `${Qx} ${Qx}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function cx(mm) {
      return {
        ...(() => {
          switch (mm) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return qx(Nx);
            case "stone":
              return qx(sx);
            case "sand":
              return qx(px);
            case "snow":
              return qx(Mx);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function vx(mm) {
      return Object.freeze({
        ...Lx.c,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...mm
      })
    }
    const Xx = [{
        id: "default",
        settings: Lx.c
      }, {
        id: "cross",
        settings: vx({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: vx({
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
        settings: vx({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: vx({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: vx({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: vx({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: vx({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      tx = ["growOnClick", "forGuns"];
    var jx = Um(39961);

    function Zx(mm) {
      let {
        label: Hm,
        selected: Um,
        onClick: dm,
        className: xm,
        style: Am,
        children: Dm
      } = mm;
      return (0, AH.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Um,
        title: Hm,
        "aria-label": Hm,
        "data-pad-focusable": !0,
        className: aU()("CrosshairBackdropSwatch", xm, {
          Selected: Um
        }),
        style: Am,
        onClick: dm,
        children: Dm
      })
    }

    function Cx(mm) {
      let {
        backdrop: Hm,
        onChange: Um,
        game: dm
      } = mm;
      const {
        t: xm
      } = (0, Lm.I)();
      return (0, AH.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": xm("crosshairSettings:background"),
        children: [dm && (0, AH.jsx)(Zx, {
          label: xm("crosshairSettings:bg_game"),
          selected: dm.selected,
          onClick: dm.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, AH.jsx)(Ym.d, {
            name: "cube"
          })
        }), Kx.map((mm => (0, AH.jsx)(Zx, {
          label: xm(`crosshairSettings:bg_${mm}`),
          selected: !(null !== dm && void 0 !== dm && dm.selected) && mm === Hm,
          style: cx(mm),
          onClick: () => {
            Um(mm)
          }
        }, mm)))]
      })
    }

    function nx(mm) {
      let {
        settings: Hm,
        touch: Um,
        backdrop: dm,
        onChange: xm
      } = mm;
      const {
        t: Am
      } = (0, Lm.I)(), Dm = function(mm) {
        var Hm;
        return null !== (Hm = Xx.find((Hm => (0, Lx.n)(Hm.settings, mm, tx)))) && void 0 !== Hm ? Hm : null
      }(Hm);
      return (0, AH.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Am("crosshairSettings:presets"),
        children: Xx.map((mm => {
          const Bm = (null === Dm || void 0 === Dm ? void 0 : Dm.id) === mm.id;
          return (0, AH.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": Bm,
            "data-pad-focusable": !0,
            className: aU()("CrosshairPreset", {
              Selected: Bm
            }),
            onClick: () => {
              xm(function(mm, Hm) {
                return {
                  ...Hm.settings,
                  growOnClick: mm.growOnClick,
                  forGuns: mm.forGuns
                }
              }(Hm, mm))
            },
            children: [(0, AH.jsx)("div", {
              className: "CrosshairPresetStage",
              style: cx(dm),
              children: (0, AH.jsx)(jx.b, {
                settings: mm.settings,
                touch: Um,
                inPreview: !0
              })
            }), (0, AH.jsx)("div", {
              className: "CrosshairPresetName",
              children: Am(`crosshairSettings:preset_${mm.id}`)
            })]
          }, mm.id)
        }))
      })
    }
    var ox = Um(2300);

    function zx(mm, Hm) {
      const [Um, xm] = (0, dm.useState)(!1), Am = () => {
        xm(!1)
      }, [Dm, Bm] = (0, dm.useState)(!1), Pm = (0, dm.useRef)({
        growOnClick: mm.growOnClick,
        forGuns: mm.forGuns
      });
      (0, dm.useEffect)((() => {
        const Hm = Pm.current;
        Pm.current = {
          growOnClick: mm.growOnClick,
          forGuns: mm.forGuns
        }, (mm.growOnClick && !Hm.growOnClick || mm.forGuns && !Hm.forGuns) && Bm(!0)
      }), [mm.growOnClick, mm.forGuns]), (0, dm.useEffect)((() => {
        if (!Dm) return;
        const mm = setTimeout((() => {
          Bm(!1)
        }), 600);
        return () => {
          clearTimeout(mm)
        }
      }), [Dm]);
      const Lm = Um || Dm;
      return {
        view: {
          pressed: Lm,
          spread: Lm && mm.forGuns && !mm.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: mm => {
            !mm.target.closest(Hm) && (0, ox.b)(mm.currentTarget, mm.pointerId) && xm(!0)
          },
          onPointerUp: Am,
          onPointerCancel: Am,
          onLostPointerCapture: Am
        }
      }
    }

    function Jx(mm) {
      let {
        settings: Hm,
        touch: Um,
        backdrop: dm,
        className: xm,
        children: Am,
        label: Dm
      } = mm;
      const Bm = zx(Hm, ".CrosshairStageControls");
      return (0, AH.jsxs)(RU.d, {
        level: 2,
        className: aU()("CrosshairStage", xm),
        style: cx(dm),
        ...Bm.handlers,
        children: [(0, AH.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Dm,
          children: (0, AH.jsx)(jx.b, {
            settings: Hm,
            touch: Um,
            inPreview: !0,
            ...Bm.view
          })
        }), Am]
      })
    }
    var ux = Um(1943);
    const Tx = "crosshairFullScreen";

    function ex(mm) {
      let {
        settings: Hm,
        touch: Um,
        backdrop: Am,
        onBackdrop: Dm,
        inGame: Bm,
        onChange: Pm,
        onClose: Fm
      } = mm;
      const {
        t: hm
      } = (0, Lm.I)(), bm = (0, dm.useRef)(null);
      (0, Ix.v)("popup", bm, Fm),
      function(mm) {
        const Hm = (0, dm.useRef)(mm);
        Hm.current = mm, (0, dm.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Tx]: !0
          }, "");
          let mm = !1;
          const Um = () => {
            mm = !0, Hm.current()
          };
          return window.addEventListener("popstate", Um), () => {
            var Hm;
            window.removeEventListener("popstate", Um), !mm && null !== (Hm = window.history.state) && void 0 !== Hm && Hm[Tx] && window.history.back()
          }
        }), [])
      }(Fm);
      const km = (0, dm.useRef)(Fm);
      km.current = Fm, (0, dm.useEffect)((() => {
        function mm(mm) {
          "Escape" === mm.key && (mm.stopPropagation(), km.current())
        }
        return window.addEventListener("keydown", mm, !0), () => {
          window.removeEventListener("keydown", mm, !0)
        }
      }), []);
      const Rm = zx(Hm, ".CrosshairFullScreenPanel"),
        [lm, Im] = (0, dm.useState)(!0),
        Nm = lm && Bm;
      (0, dm.useEffect)((() => {
        if (Nm) return am.d.set({
          crosshairGameView: !0
        }), () => {
          am.d.set({
            crosshairGameView: !1
          })
        }
      }), [Nm]);
      const [sm, pm] = (0, dm.useState)(!0);
      return (0, xm.createPortal)((0, AH.jsxs)("div", {
        ref: bm,
        className: "CrosshairFullScreen",
        style: Nm ? void 0 : cx(Am),
        ...Rm.handlers,
        children: [(0, AH.jsx)(jx.b, {
          settings: Hm,
          touch: Um,
          inEditor: !0,
          ...Rm.view
        }), (0, AH.jsxs)(RU.d, {
          level: 2,
          className: aU()("CrosshairFullScreenPanel", {
            Collapsed: !sm
          }),
          children: [(0, AH.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, AH.jsx)(Cx, {
              backdrop: Am,
              onChange: mm => {
                Im(!1), Dm(mm)
              },
              game: Bm ? {
                selected: Nm,
                onSelect: () => {
                  Im(!0)
                }
              } : void 0
            }), (0, AH.jsx)(wm.X, {
              className: "CrosshairPanelToggle",
              ariaLabel: hm(sm ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                pm(!sm)
              },
              children: (0, AH.jsx)(Ym.d, {
                name: sm ? "caret-up" : "pen"
              })
            }), (0, AH.jsx)(wm.d, {
              className: "CrosshairFullScreenDone",
              onClick: Fm,
              padDefaultFocus: !0,
              children: hm("crosshairSettings:done")
            })]
          }), sm && (0, AH.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, AH.jsx)(nx, {
              settings: Hm,
              touch: Um,
              backdrop: Am,
              onChange: Pm
            }), (0, AH.jsx)(lx, {
              settings: Hm,
              onChange: Pm
            })]
          })]
        })]
      }), (0, ux.e)())
    }
    var Sx = Um(6127),
      rx = Um(39970);

    function gx(mm) {
      let {
        settings: Hm,
        onChange: Um
      } = mm;
      const {
        t: xm
      } = (0, Lm.I)(), Am = (0, rx.g)(Hm), [Dm, Bm] = (0, Sx.k)(), [Pm, Fm] = (0, dm.useState)(!1), hm = (0, dm.useRef)(null), [bm, am] = (0, Sx.k)(), [km, Rm] = (0, dm.useState)(!1);
      return (0, AH.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, AH.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, AH.jsxs)(wm.X, {
            className: aU()("CrosshairCopy", {
              ActiveSecondaryButton: Dm
            }),
            onClick: () => {
              (0, Sx.g)(Am, {
                useShareSheet: !1,
                onOutcome: mm => {
                  Fm("failed" === mm), "copied" === mm && Bm()
                }
              })
            },
            children: [(0, AH.jsx)(Ym.d, {
              name: Dm ? "check" : "copy"
            }), " ", xm(Dm ? "general:copied" : "crosshairSettings:copy")]
          }), (0, AH.jsx)(mH.b, {
            className: "CrosshairPaste",
            domRef: hm,
            ariaLabel: xm("crosshairSettings:paste"),
            placeholderText: xm("crosshairSettings:paste"),
            onValueChange: mm => {
              const Hm = (0, rx.e)(mm);
              Rm(!Hm && mm.trim().length >= rx.d), Hm && (Um(Hm), hm.current.value = "", am())
            }
          })]
        }), Pm && (0, AH.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Am,
          "aria-label": xm("crosshairSettings:copy"),
          onFocus: mm => {
            mm.currentTarget.select()
          }
        }), (0, AH.jsxs)("div", {
          "aria-live": "polite",
          children: [km && (0, AH.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: xm("crosshairSettings:pasteInvalid")
          }), bm && !km && (0, AH.jsx)("div", {
            className: "CrosshairShareNote",
            children: xm("crosshairSettings:applied")
          })]
        })]
      })
    }
    var yx = Um(39979);
    let Ex = "sky";

    function Vx() {
      const {
        t: mm
      } = (0, Lm.I)(), {
        isTouchScreen: Hm,
        gameState: Um,
        clientEscMenuOptions: xm
      } = (0, am.l)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Am = (0, yx.l)(), [Dm, Bm] = (0, dm.useState)(Ex), Pm = mm => {
        Ex = mm, Bm(mm)
      }, [Fm, hm] = (0, dm.useState)(!1);
      return (0, AH.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, AH.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, AH.jsx)(Jx, {
            className: "CrosshairPreviewStage",
            settings: Am,
            touch: Hm,
            backdrop: Dm,
            label: mm("crosshairSettings:preview"),
            children: (0, AH.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, AH.jsx)(Cx, {
                backdrop: Dm,
                onChange: Pm
              }), (0, AH.jsxs)(wm.X, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  hm(!0)
                },
                children: [(0, AH.jsx)(Ym.d, {
                  name: "expand"
                }), " ", mm("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, AH.jsx)("div", {
          className: "SettingBox",
          children: (0, AH.jsx)(nx, {
            settings: Am,
            touch: Hm,
            backdrop: Dm,
            onChange: yx.g
          })
        }), (0, AH.jsx)(gx, {
          settings: Am,
          onChange: yx.g
        }), Hm && (0, AH.jsx)(Bx.d, {
          note: (0, Dx.e)(Hm, xm.touchActionButtons) ? mm("crosshairSettings:touchNote") : void 0
        }), (0, AH.jsx)(lx, {
          settings: Am,
          onChange: yx.g
        }), Fm && (0, AH.jsx)(ex, {
          settings: Am,
          touch: Hm,
          backdrop: Dm,
          onBackdrop: Pm,
          inGame: "inGame" === Um,
          onChange: yx.g,
          onClose: () => {
            hm(!1)
          }
        })]
      })
    }
    var Wx = Um(13778),
      Ox = Um(8803),
      fx = Um(39982),
      Gx = Um(7214),
      wx = Um(2663),
      Yx = Um(39986),
      ix = Um(10885),
      mA = Um(1093);
    const HA = (0, dm.memo)((function() {
      const {
        clientEscMenuOptions: mm
      } = (0, am.l)(["clientEscMenuOptions"]), {
        recording: Hm,
        clipping: Um,
        hasClipBuffer: xm
      } = (0, Fd.h)("replayRecorder"), Am = (0, Fd.g)("connectedGame", (mm => mm.replay)), Dm = (0, Gx.i)(), Pm = !1 === (0, Bm.n)("canRecordReplays"), Lm = !(0, Yx.i)();
      (0, dm.useEffect)((() => {
        Fm.gameBridge.send("setRecorderPrefs", {
          clipping: mm.enableClipping,
          clipSeconds: mm.clipDurationSeconds
        })
      }), [mm.enableClipping, mm.clipDurationSeconds]);
      const hm = Dm || Am,
        bm = !hm && !Pm && !Lm,
        Rm = Hm || bm,
        lm = bm,
        Im = lm && Um && !Hm;

      function Nm() {
        Rm && Fm.gameBridge.send("toggleRecording", null)
      }
      return (0, AH.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, AH.jsxs)("div", {
          className: "SettingBox",
          children: [(0, AH.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Hm ? (0, AH.jsxs)(AH.Fragment, {
              children: [(0, AH.jsxs)(wm.N, {
                className: "ReplayViewerCategoryButton",
                onClick: Nm,
                disabled: !Rm,
                children: [(0, AH.jsx)("span", {
                  children: "Stop Recording"
                }), (0, AH.jsx)(wx.e, {
                  noaAction: "recordGame"
                })]
              }), (0, AH.jsx)(fx.c, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, AH.jsxs)(wm.d, {
              className: "ReplayViewerCategoryButton",
              onClick: Nm,
              disabled: !Rm,
              children: [(0, AH.jsx)("span", {
                children: "Start Recording"
              }), (0, AH.jsx)(wx.e, {
                noaAction: "recordGame"
              })]
            })
          }), Lm && (0, AH.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: ix.c.appCantSave.text
          }), Pm && !Lm && (0, AH.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), hm && !Hm && !Lm && (0, AH.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, AH.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, AH.jsx)(UH.c, {
            label: "Enable clipping",
            checked: mm.enableClipping,
            disabled: !lm,
            onClick: function(mm) {
              lm && am.d.setClientEscMenuOptions({
                enableClipping: mm
              })
            },
            className: aU()({
              SettingBoxDisabled: !lm
            })
          }), (0, AH.jsx)(UH.f, {
            name: "Clip duration (seconds)",
            min: mA.i,
            max: mA.h,
            step: mA.c,
            initValue: mm.clipDurationSeconds,
            onChange: function(mm) {
              am.d.setClientEscMenuOptions({
                clipDurationSeconds: mm
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !lm || !mm.enableClipping
          })]
        }), (0, AH.jsxs)("div", {
          className: "SettingBox",
          children: [(0, AH.jsxs)(wm.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Im && Fm.gameBridge.send("saveClip", null)
            },
            disabled: !Im,
            children: [(0, AH.jsx)("span", {
              children: "Record clip"
            }), (0, AH.jsx)(wx.e, {
              noaAction: "recordClip"
            })]
          }), mm.enableClipping && !xm && lm && !Hm && (0, AH.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Hm && (0, AH.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, AH.jsxs)("div", {
          className: "SettingBox",
          children: [(0, AH.jsxs)(wm.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Gx.h)(!0), km.d.close()
            },
            disabled: Dm,
            children: [(0, AH.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, AH.jsx)(wx.e, {
              noaAction: "replayViewerOpen"
            })]
          }), Dm && (0, AH.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, AH.jsxs)("div", {
          className: "SettingBox",
          children: [(0, AH.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, AH.jsx)("iframe", {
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

    function UA(mm, Hm) {
      const Um = 10 ** Hm;
      return Math.round(mm * Um) / Um
    }

    function dA(mm, Hm) {
      return `${UA(mm,1)}x${UA(Hm,1)}`
    }

    function xA(mm, Hm, Um, dm) {
      return `${dA(mm,Hm)}+${UA(Um,1)}+${UA(dm,1)}`
    }

    function AA() {
      var mm, Hm;
      const Um = [`inner ${dA(window.innerWidth,window.innerHeight)}`, `screen ${dA(window.screen.width,window.screen.height)}`],
        dm = window.visualViewport;
      dm && Um.push(`visual ${xA(dm.width,dm.height,dm.offsetLeft,dm.offsetTop)}@${UA(dm.scale,2)}`), Um.push(`dpr ${UA(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Ld.p)() ? "yes" : "no"));
      const xm = null === (mm = window.screen.orientation) || void 0 === mm ? void 0 : mm.type;
      xm && Um.push(`orientation ${xm}`);
      const Am = null !== (Hm = document.getElementById("wasm-game-canvas")) && void 0 !== Hm ? Hm : document.getElementById("noa-canvas");
      if (Am) {
        const mm = Am.getBoundingClientRect(),
          Hm = "hidden" === getComputedStyle(Am).visibility ? " hidden" : "";
        Um.push(`canvas ${xA(mm.width,mm.height,mm.left,mm.top)}${Hm}`)
      } else Um.push("canvas none");
      return Um.join(" ")
    }
    let DA = null;
    const BA = ["bug", "feedback"],
      PA = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      LA = ["idea", "balance", "like", "dislike", "other"],
      FA = {
        bug: PA,
        feedback: LA
      },
      hA = ["minor", "moderate", "urgent"];
    const bA = ["image/png", "image/jpeg", "image/webp"],
      aA = [...bA, "video/mp4", "video/webm"];
    const kA = {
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
      RA = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var lA = Um(39991),
      IA = Um(1493);
    const NA = 1024 * Number.parseInt("32KB", 10),
      sA = ["recentErrors", "deviceLines"];

    function pA(mm) {
      var Hm;
      return (new TextEncoder).encode(null !== (Hm = JSON.stringify(mm)) && void 0 !== Hm ? Hm : "").length
    }

    function MA(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var mm, Hm;
          const Um = null !== (mm = null === (Hm = LH.userContextManager.peekCurrentUserContext()) || void 0 === Hm ? void 0 : Hm.getMetricsCookies()) && void 0 !== mm ? mm : null;
          return NA - (null === Um ? 4096 : pA(Um) + 512)
        }(),
        Um = mm;
      for (const dm of sA) {
        if (pA(Um) <= Hm) break;
        const mm = {
          ...Um.context
        };
        delete mm[dm], Um = {
          ...Um,
          context: mm
        }
      }
      return Um
    }
    var KA = Um(478),
      QA = Um(780),
      qA = Um(1974),
      cA = Um(2347),
      vA = Um(7944),
      XA = Um(2544),
      tA = Um(1762),
      jA = Um(1207);
    async function ZA(mm, Hm) {
      let Um;
      const dm = new Promise((mm => {
        Um = setTimeout((() => {
          mm(!1)
        }), Hm)
      }));
      try {
        return await Promise.race([mm.then((() => !0)), dm])
      } finally {
        clearTimeout(Um)
      }
    }
    var CA = Um(1197),
      nA = Um(10466),
      oA = Um(1592),
      zA = Um(8576),
      JA = Um(4938),
      uA = Um(1764);
    const TA = [
      [JA.z.Keyboard, "typing"],
      [JA.z.KeysDisabled, "keys off"],
      [JA.z.LookFrozen, "look frozen"],
      [JA.z.ClicksSuppressed, "clicks swallowed"],
      [JA.z.Qte, "qte"],
      [JA.z.TouchControls, "touch controls"],
      [JA.z.Menu, "menu"],
      [JA.z.InventoryOpen, "inventory"],
      [JA.z.ScreenshotMode, "screenshot mode"]
    ];

    function eA(mm) {
      return `${Math.max(0,Math.round(mm/1e3))}s`
    }

    function SA(mm) {
      try {
        return (0, nA.i)(mm).slice(0, 60)
      } catch {
        return `block ${mm}`
      }
    }

    function rA(mm, Hm) {
      switch (mm[Hm + zA.o.Rule]) {
        case zA.T.Default:
          return "game default";
        case zA.T.Cell:
          return "block rule";
        case zA.T.Type:
          return "block type rule";
        case zA.T.Area: {
          const Um = Hm + zA.o.Area,
            [dm, xm, Am] = [mm[Um], mm[Um + 1], mm[Um + 2]];
          return xm >= 1e4 ? `area rule ${dm}x${Am} full height` : `area rule ${dm}x${xm}x${Am}`
        }
        default:
          return `rule ${mm[Hm+zA.o.Rule]}`
      }
    }

    function gA(mm) {
      const Hm = mm[zA.o.Block];
      return 0 === Hm ? "target none" : `target ${SA(Hm)}, ${1===mm[zA.o.CanChange]?"can":"can't"} change it (${rA(mm,0)})`
    }

    function yA() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: Hm,
        Lk: Um,
        refusedAtMs: dm
      } = (0, uA.t)();
      if (null === Hm || Hm.length < zA.o.Words) return;
      const xm = [gA(Hm)];
      if (null === Um) xm.push("pointer never locked");
      else {
        const Hm = eA(mm - Um.atMs),
          dm = null === Um.vN ? "" : ` after ${eA(Um.vN)} on`;
        xm.push(Um.locked ? `pointer lock on ${Hm}` : `pointer lock off ${Hm}${dm}`)
      }
      xm.push(null === dm ? "no refusal" : `last refusal ${eA(mm-dm)} ago${function(mm){const Hm=mm[zA.o.Refused+zA.o.Block],Um=1===mm[zA.o.Refused+zA.o.CanChange]?", can change it now":"";return 0===Hm?"":` on ${SA(Hm)} (${rA(mm,zA.o.Refused)}${Um})`}(Hm)}`);
      const Am = Hm[zA.o.Undos];
      xm.push(0 === Am ? "no server undo" : `server undos ${Am} in a minute, last ${eA(Hm[zA.o.UndoAgeMs])} ago`), 1 === Hm[zA.o.AltHeld] && xm.push("alt held"), 1 === Hm[zA.o.BreakHeld] && xm.push("break held");
      const Dm = Hm[zA.o.Capture],
        Bm = TA.filter((mm => {
          let [Hm] = mm;
          return 0 !== (Dm & Hm)
        })).map((mm => {
          let [, Hm] = mm;
          return Hm
        }));
      xm.push(`capture ${0===Bm.length?"none":Bm.join("+")}`);
      const Pm = (0, oA.t)();
      return xm.push(`open menus ${0===Pm.length?"none":Pm.join("+")}`), xm.join("; ").slice(0, kA.breakStateLength)
    }
    var EA = Um(2507);
    async function VA(mm) {
      const Hm = kA,
        dm = (0, jA.f)(),
        xm = {
          build: "" === dm ? String(KA.d) : `${KA.d}+${dm}`,
          client: XA.p.client,
          site: sm.siteUsed,
          userAgent: navigator.userAgent.slice(0, Hm.userAgentLength),
          language: Pd.f.get().getCurrentLanguageCode()
        },
        Am = (0, CA.t)();
      null !== Am && (xm.visitSessionId = Am);
      const Dm = (0, qA.c)().route.slice(0, Hm.routeLength);
      "" !== Dm && (xm.route = Dm), xm.viewport = function() {
        var mm;
        return null !== (mm = DA) && void 0 !== mm ? mm : AA()
      }().slice(0, Hm.stringLength);
      const Bm = (0, vA.j)();
      null !== Bm && (xm.replayRecordingId = Bm);
      const Pm = cA.appBridge.appHello;
      if (Pm) {
        xm.app = {
          platform: Pm.platform
        };
        const mm = [Pm.appVersion, "" === Pm.build ? "" : `(${Pm.build})`].filter(Boolean).join(" ");
        "" !== mm && (xm.app.version = mm.slice(0, Hm.stringLength))
      }
      const Lm = (0, uA.w)();
      null !== Lm.renderBackend && (xm.renderBackend = Lm.renderBackend.slice(0, Hm.stringLength));
      const Fm = (0, tA.b)();
      if (null !== Fm.gameNameWithVariation) {
        xm.game = Fm.gameNameWithVariation, null !== Fm.lobbyName && (xm.lobby = (0, QA.C)(Fm.lobbyName) ? String(Fm.lobbyName) : "private");
        const mm = function(mm) {
          if (null !== mm) try {
            return new URL(mm).host || void 0
          } catch {
            return
          }
        }(Fm.websocketUrl);
        void 0 !== mm && (xm.serverId = mm.slice(0, Hm.stringLength)), null !== Lm.fps && (xm.fps = Math.round(10 * Lm.fps) / 10), null !== Lm.pingMs && (xm.pingMs = Math.round(Lm.pingMs));
        const Um = yA();
        void 0 !== Um && (xm.breakState = Um)
      } else void 0 !== mm && "" !== mm && (xm.game = mm.slice(0, Hm.stringLength));
      const hm = function() {
        const mm = kA.recentErrorFieldLength;
        return (0, EA.p)().slice(-kA.recentErrors).map((Hm => {
          let {
            atMs: Um,
            kind: dm,
            code: xm,
            message: Am,
            fingerprint: Dm
          } = Hm;
          const Bm = {
            atMs: Math.round(Um),
            kind: dm.slice(0, mm),
            code: xm.slice(0, mm),
            message: Am
          };
          return null !== Dm && (Bm.fingerprint = Dm), Bm
        }))
      }();
      hm.length > 0 && (xm.recentErrors = hm);
      const bm = await async function() {
        let mm;
        return await ZA((async () => {
          const Hm = await Um.e(38).then((() => Um(14247)));
          await ZA(Hm.clientHintsRead, 300), mm = Hm.debugDeviceLines().slice(0, kA.deviceLines).map((mm => mm.slice(0, kA.deviceLineLength)))
        })().catch((mm => {
          console.warn("The player report's device lines didn't load", mm)
        })), 1500), mm
      }();
      return void 0 !== bm && (xm.deviceLines = bm), xm
    }
    var WA = Um(7252);

    function OA(mm) {
      const {
        maxAttachments: Hm,
        contentTypes: Um
      } = function(mm) {
        return mm ? {
          maxAttachments: 2,
          contentTypes: bA
        } : {
          maxAttachments: 5,
          contentTypes: aA
        }
      }(mm);
      return {
        maxFiles: Hm,
        contentTypes: Um,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function fA() {
      return OA(function() {
        var mm;
        const Hm = null === (mm = LH.userContextManager.peekCurrentUserContext()) || void 0 === mm ? void 0 : mm.signedInAccountId();
        return void 0 === Hm || null === Hm
      }())
    }

    function GA(mm, Hm) {
      let {
        kind: Um,
        category: dm,
        severity: xm,
        text: Am,
        files: Dm
      } = mm;
      if (!(Um in FA)) return "invalid";
      if (!FA[Um].includes(dm)) return "badCategory";
      if (! function(mm, Hm) {
          return void 0 === Hm || null === Hm ? "bug" !== mm : hA.includes(Hm)
        }(Um, xm)) return "badSeverity";
      if (Am.length < Hm.minTextLength) return "textTooShort";
      if (Am.length > Hm.maxTextLength) return "textTooLong";
      if (Dm.length > Hm.maxFiles) return "tooManyAttachments";
      for (const Bm of Dm) {
        if (!Hm.contentTypes.includes(Bm.type)) return "attachmentTypeNotAllowed";
        if (Bm.size < 1) return "invalid";
        if (Bm.size > Hm.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function wA(mm, Hm) {
      const Um = new Set,
        dm = new Set;
      return await Promise.all(mm.map((async mm => {
        const xm = Hm[mm.index];
        void 0 === xm || dm.has(mm.index) || (dm.add(mm.index), await async function(mm, Hm) {
          try {
            const Um = await fetch(mm.uploadUrl, {
                method: "PUT",
                headers: mm.headers,
                body: Hm,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, IA.D)(lA.u + (0, lA.y)(Hm.size))
              }),
              dm = Um.ok || 412 === Um.status;
            return dm || console.warn(`A player report attachment's upload was answered ${Um.status}`), dm
          } catch (Um) {
            return console.warn("A player report attachment didn't upload", Um instanceof Error ? Um.name : ""), !1
          }
        }(mm, xm) && Um.add(mm.index))
      }))), Hm.flatMap(((mm, Hm) => Um.has(Hm) ? [] : [Hm]))
    }

    function YA(mm) {
      if (!(mm instanceof sH.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === mm.httpCode) {
        const Hm = mm.responseBody,
          Um = function(mm) {
            return "string" === typeof mm && RA.includes(mm)
          }(null === Hm || void 0 === Hm ? void 0 : Hm.reason) ? Hm.reason : "invalid";
        return "disabled" === Um ? ((0, WA.e)(), {
          ok: !1,
          reason: Um
        }) : "rateLimited" === Um ? {
          ok: !1,
          reason: Um
        } : {
          ok: !1,
          reason: "refused",
          refusal: Um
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

    function iA(mm) {
      return (0, LH.postJsonWithMetricsCookiesAndJsonResponse)(`${gU.clientSideServerUrls.indexUrl}/index/player-report/submit`, mm, {
        retries: 0
      })
    }
    async function mD(mm) {
      try {
        if ((0, WA.m)()) return {
          ok: !1,
          reason: "disabled"
        };
        const Um = {
            ...mm,
            text: mm.text.trim(),
            files: [...mm.files]
          },
          dm = GA(Um, fA());
        if (null !== dm) return {
          ok: !1,
          reason: "refused",
          refusal: dm
        };
        const xm = Um.files.map((mm => ({
            contentType: mm.type,
            byteLength: mm.size
          }))),
          Am = await VA(Um.game).catch((mm => (console.warn("A player report's context couldn't be read", mm), {}))),
          Dm = {
            kind: Um.kind,
            category: Um.category,
            text: Um.text,
            attachments: xm,
            context: Am
          };
        let Bm;
        void 0 !== Um.severity && (Dm.severity = Um.severity);
        try {
          Bm = await async function(mm) {
            const Hm = MA(mm);
            try {
              return await iA(Hm)
            } catch (Um) {
              const dm = MA(mm, 0);
              if (!(Um instanceof sH.b) || 413 !== Um.httpCode || JSON.stringify(dm) === JSON.stringify(Hm)) throw Um;
              return await iA(dm)
            }
          }(Dm)
        } catch (Hm) {
          return YA(Hm)
        }
        const Pm = !0 === Bm.attachmentsRefused,
          Lm = Pm ? [] : await wA(Array.isArray(Bm.uploads) ? Bm.uploads : [], Um.files);
        return {
          ok: !0,
          reportId: String(Bm.reportId),
          attachmentsFailed: Lm.length,
          attachmentsRefused: Pm
        }
      } catch (Um) {
        return console.warn("A player report couldn't be sent", Um instanceof Error ? Um.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var HD = Um(5755),
      UD = Um(7257);
    const dD = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      xD = {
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
      AD = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      DD = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      BD = {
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
      PD = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      LD = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      FD = 1048576;

    function hD(mm) {
      return mm.contentTypes.some((mm => mm.startsWith("video/")))
    }

    function bD(mm) {
      return {
        min: String(mm.minTextLength),
        max: String(mm.maxFiles),
        size: String(Math.floor(mm.maxFileBytes / FD))
      }
    }
    const aD = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function kD(mm, Hm) {
      return "attachmentTypeNotAllowed" !== mm || hD(Hm) ? aD[mm] : "feedback:fileTypeImages"
    }
    var RD = Um(6691);
    const lD = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function ID(mm) {
      var Hm;
      const Um = null === (Hm = /\.([a-z0-9]+)$/i.exec(mm.name)) || void 0 === Hm ? void 0 : Hm[1].toLowerCase(),
        dm = "" === mm.type && void 0 !== Um ? lD[Um] : void 0;
      return void 0 === dm ? mm : new File([mm], mm.name, {
        type: dm,
        lastModified: mm.lastModified
      })
    }

    function ND(mm, Hm) {
      return mm.contentTypes.some((mm => mm === Hm))
    }

    function sD(mm) {
      let {
        files: Hm,
        onChange: Um,
        limits: xm,
        disabled: Am
      } = mm;
      const {
        t: Dm
      } = (0, Lm.I)(), Bm = (0, dm.useRef)(null), [Pm, Fm] = (0, dm.useState)(null), hm = bD(xm);
      return (0, AH.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, AH.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, AH.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [hD(xm) && Dm("feedback:attachHintClips", hm), !hD(xm) && Dm("feedback:attachHintImages", hm)]
          }), (0, AH.jsx)("input", {
            ref: Bm,
            type: "file",
            accept: xm.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: mm => {
              var dm;
              const Am = Array.from(null !== (dm = mm.target.files) && void 0 !== dm ? dm : []);
              mm.target.value = "";
              const Dm = function(mm, Hm, Um) {
                const dm = [...mm];
                let xm = null;
                for (const Am of Hm.map(ID)) {
                  let mm = null;
                  ND(Um, Am.type) ? 0 === Am.size ? mm = "invalid" : Am.size > Um.maxFileBytes ? mm = "attachmentTooLarge" : dm.length >= Um.maxFiles && (mm = "tooManyAttachments") : mm = "attachmentTypeNotAllowed", null === mm ? dm.push(Am) : xm ??= mm
                }
                return {
                  files: dm,
                  refusal: xm
                }
              }(Hm, Am, xm);
              Fm(Dm.refusal), Um(Dm.files)
            }
          }), (0, AH.jsx)(wm.d, {
            className: "PlayerFeedbackAttachButton",
            disabled: Am || Hm.length >= xm.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, RD.g)(Bm.current)
            },
            children: Dm("feedback:attach")
          })]
        }), Hm.length > 0 && (0, AH.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Hm.map(((mm, dm) => {
            return (0, AH.jsxs)(RU.d, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, AH.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: mm.name
              }), (0, AH.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (xm = mm.size, xm >= FD ? `${(xm/FD).toFixed(1)} MB` : `${Math.max(1,Math.round(xm/1024))} KB`)
              }), (0, AH.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Dm("feedback:removeFile", {
                  name: mm.name
                }),
                onClick: () => {
                  Fm(null), Um(Hm.filter(((mm, Hm) => Hm !== dm)))
                },
                children: (0, AH.jsx)(Ym.d, {
                  name: "xmark"
                })
              })]
            }, `${dm}:${mm.name}`);
            var xm
          }))
        }), null !== Pm && (0, AH.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Dm(kD(Pm, xm), hm)
        })]
      })
    }

    function pD(mm, Hm, Um) {
      return mm.attachmentsRefused && Hm > 0 ? "feedback:sentWithoutAttachments" : mm.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : LD[Um]
    }

    function MD(mm) {
      let {
        onSent: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), {
        gameState: xm
      } = (0, am.l)(["gameState"]), Am = fA(), [Dm] = (0, dm.useState)(UD.e), {
        opened: Bm
      } = Dm, [Fm, hm] = (0, dm.useState)(Bm.kind), [bm, Rm] = (0, dm.useState)(Bm.categories), [lm, Nm] = (0, dm.useState)(Bm.severities), [sm, pm] = (0, dm.useState)(Bm.text), [Mm, Km] = (0, dm.useState)(Bm.game), [Qm, qm] = (0, dm.useState)([]), [cm, Xm] = (0, dm.useState)(!1), [tm, jm] = (0, dm.useState)(null), [Zm, Cm] = (0, dm.useState)(0), nm = (0, dm.useRef)(!0), om = (0, dm.useRef)(!1), zm = (0, dm.useRef)(Bm);
      zm.current = {
        kind: Fm,
        categories: bm,
        severities: lm,
        text: sm,
        game: Mm
      }, (0, dm.useEffect)((() => () => {
        nm.current = !1, om.current || (0, UD.h)(zm.current, Dm)
      }), [Dm]);
      const Jm = "bug" === Fm,
        um = bm[Fm],
        Tm = lm[Fm],
        em = sm.trim(),
        Sm = em.length >= Am.minTextLength,
        rm = null !== um && Sm && !cm,
        gm = "inGame" !== xm,
        ym = !(0, Pm.isMobileApp)(),
        Em = bD(Am),
        Vm = async () => {
          if (null === um || !rm) return;
          Xm(!0), jm(null);
          const mm = Mm.trim(),
            Um = {
              kind: Fm,
              category: um,
              ...null === Tm ? {} : {
                severity: Tm
              },
              text: em,
              files: Qm,
              ...gm && "" !== mm ? {
                game: mm
              } : {}
            },
            dm = zm.current;
          let xm;
          om.current = !0, (0, UD.i)(dm, Dm.owner);
          try {
            xm = await mD(Um)
          } catch (Pm) {
            console.warn("The feedback form's report threw", Pm), xm = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === xm.ok) return (0, UD.c)(dm), jd.h.showMessage({
            translationKey: pD(xm, Qm.length, Fm)
          }), void Hm();
          if (!nm.current) {
            const mm = "disabled" === xm.reason ? "feedback:disabled" : (0, UD.d)(dm) ? "feedback:failedKept" : "feedback:failed";
            return void jd.h.showMessage({
              translationKey: mm
            })
          }
          const Bm = function(mm, Hm) {
            switch (mm.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return kD(mm.refusal, Hm);
              default:
                return "feedback:failed"
            }
          }(xm, Am);
          om.current = !1, Xm(!1), jm(Bm)
        }, Wm = Jm ? PA.map((mm => ({
          value: mm,
          label: Um(xD[mm])
        }))) : LA.map((mm => ({
          value: mm,
          label: Um(AD[mm])
        })));
      return (0, AH.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, AH.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: cm,
          children: (0, AH.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, AH.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, AH.jsx)(HD.e, {
                className: "PlayerFeedbackKind",
                ariaLabel: Um("feedback:title"),
                options: BA.map((mm => ({
                  value: mm,
                  label: Um(dD[mm])
                }))),
                value: Fm,
                onChange: hm
              })
            }), (0, AH.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, AH.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Um("feedback:type")
              }), (0, AH.jsx)(Bd.d, {
                options: Wm,
                value: null !== um && void 0 !== um ? um : "",
                placeholder: Um("feedback:chooseType"),
                disabled: cm,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: mm => {
                  if (Jm && "social" === mm.value) return Cm(Zm + 1), void
                  function(mm) {
                    "inGame" === mm ? (km.d.openPage(Im.q.LOBBY_LEADERBOARD), jd.h.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : Pm.featureFlags.useSocialFeatures ? (km.d.openPage(Im.q.SOCIAL), jd.h.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : jd.h.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(xm);
                  Rm(Jm ? {
                    ...bm,
                    bug: mm.value
                  } : {
                    ...bm,
                    feedback: mm.value
                  })
                }
              }, `${Fm}-${Zm}`)]
            }), (0, AH.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, AH.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Um(DD[Fm])
              }), (0, AH.jsx)(HD.e, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Um(DD[Fm]),
                options: hA.map((mm => ({
                  value: mm,
                  label: Um(BD[Fm][mm])
                }))),
                value: Tm,
                onChange: mm => {
                  Nm({
                    ...lm,
                    [Fm]: mm
                  })
                }
              })]
            }), gm && (0, AH.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, AH.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Um("general:game")
              }), (0, AH.jsx)(mH.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Bm.game,
                placeholderText: Um("feedback:gamePlaceholder"),
                ariaLabel: Um("feedback:gamePlaceholder"),
                onValueChange: Km
              })]
            }), (0, AH.jsx)(mH.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: Am.maxTextLength,
              defaultValue: Bm.text,
              placeholderText: Um(PD[Fm]),
              ariaLabel: Um(PD[Fm]),
              onValueChange: pm
            }), (0, AH.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, AH.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!Sm && Um("feedback:tooShort", Em), Sm && null === um && Um("feedback:chooseTypeToSend")]
              }), (0, AH.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${sm.length} / ${Am.maxTextLength}`
              })]
            }), ym && (0, AH.jsx)(sD, {
              files: Qm,
              onChange: qm,
              limits: Am,
              disabled: cm
            }), Jm && (0, AH.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Um("feedback:playerReportNote")
            })]
          })
        }), null !== tm && (0, AH.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Um(tm, Em)
        }), (0, AH.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, AH.jsx)(wm.d, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Vm()
            },
            disabled: !rm,
            loading: cm,
            children: Um("feedback:send")
          })
        })]
      })
    }

    function KD() {
      const [mm, Hm] = (0, dm.useState)(0);
      return (0, dm.useEffect)((() => {
        ! function() {
          try {
            DA = AA()
          } catch (mm) {
            DA = null, console.warn("The player report's viewport wasn't read", mm)
          }
        }()
      }), []), (0, AH.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, AH.jsx)(MD, {
          onSent: () => {
            Hm((mm => mm + 1))
          }
        }, mm)
      })
    }
    var QD = Um(4843),
      qD = Um(4837);

    function cD() {
      km.d.close()
    }

    function vD() {
      const [mm, Hm] = (0, dm.useState)([]);
      return (0, dm.useEffect)((() => {
        let mm = !1;
        return (0, QD.d)().then((Um => {
          mm || Hm(Um)
        })).catch((mm => {
          console.warn("Failed to load the update logs", mm)
        })), () => {
          mm = !0
        }
      }), []), (0, AH.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, AH.jsx)("div", {
          className: "UpdateLogsContainer",
          children: mm.map(((mm, Hm) => (0, AH.jsx)(qD.e, {
            updateLog: mm,
            index: Hm,
            close: cD
          }, Hm)))
        })
      })
    }

    function XD() {
      return Promise.all([Um.e(106), Um.e(202), Um.e(203), Um.e(199)]).then((() => Um(45394))).then((mm => ({
        default: mm.ShaderPackCategory
      })), (mm => (console.error("Failed to load the shader pack settings", mm), {
        default: tD
      })))
    }

    function tD() {
      const {
        t: mm
      } = (0, Lm.I)();
      return (0, AH.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: mm("shaderPack:tabLoadFailed")
      })
    }
    const jD = (0, dm.lazy)((() => Um.e(354).then((() => Um(45387))).then((mm => ({
        default: mm.BloxdInformation
      }))))),
      ZD = (0, dm.lazy)(XD);

    function CD() {
      const mm = new Date,
        Hm = 6 * (mm.getMonth() + mm.getDate()) % Im.G.length;
      return [...Im.G, ...Im.G].slice(Hm, Hm + 6)
    }

    function nD() {
      const {
        t: mm
      } = (0, Lm.I)(), [Hm] = (0, dm.useState)(CD);
      return (0, AH.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, AH.jsxs)("div", {
          className: "SettingBox",
          children: [(0, AH.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: mm("settingsMenu:unblockedDomainsDescription")
          }), (0, AH.jsx)("div", {
            className: "AlternativeDomainsList",
            children: Hm.map((mm => (0, AH.jsxs)(wm.d, {
              onClick: () => {
                window.open(`https://${mm}`)
              },
              children: [(0, AH.jsx)(Ym.d, {
                name: "arrow-up-right-from-square"
              }), " ", mm]
            }, mm)))
          })]
        })
      })
    }
    const oD = (0, dm.memo)((function(mm) {
      let {
        tab: Hm,
        inGame: Um,
        minChunkAddDist: xm,
        setApplySettingsCallback: Am
      } = mm;
      switch (Hm) {
        case "account":
          return (0, AH.jsx)(Ad, {
            inGame: Um
          });
        case "general":
          return (0, AH.jsx)(sd, {
            inGame: Um
          });
        case "audio":
          return (0, AH.jsx)(Md, {});
        case "notifications":
          return (0, AH.jsx)(Td, {});
        case "graphics":
          return (0, AH.jsx)(xx, {
            minChunkAddDist: xm,
            getValue: jm,
            onChange: om,
            setApplySettingsCallback: Am
          });
        case "texturePack":
          return (0, AH.jsx)(Ox.c, {});
        case "ya":
          return (0, AH.jsx)(dm.Suspense, {
            fallback: (0, AH.jsx)(im.b, {}),
            children: (0, AH.jsx)(ZD, {
              setApplySettingsCallback: Am
            })
          });
        case "controls":
          return (0, AH.jsx)(Ax.d, {});
        case "crosshair":
          return (0, AH.jsx)(Vx, {});
        case "controller":
          return (0, AH.jsx)(Wx.e, {});
        case "updateLog":
          return (0, AH.jsx)(vD, {});
        case "information":
          return (0, AH.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, AH.jsx)("div", {
              className: "SettingBox",
              children: (0, AH.jsx)(dm.Suspense, {
                fallback: (0, AH.jsx)(im.b, {}),
                children: (0, AH.jsx)(jD, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, AH.jsx)(nD, {});
        case "replayViewer":
          return (0, AH.jsx)(HA, {});
        case "developerTools":
          return (0, AH.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, AH.jsx)(DH, {
              setApplySettingsCallback: Am
            })
          });
        case "feedback":
          return (0, AH.jsx)(KD, {})
      }
    }));

    function zD(mm) {
      return mm ? "general" : "account"
    }
    const JD = new Map,
      uD = [2, 2],
      TD = (0, dm.memo)((function(mm) {
        let {
          show: Hm
        } = mm;
        const {
          gameState: Um,
          openSettingsCategory: xm
        } = (0, am.l)(["gameState", "openSettingsCategory"]), {
          userContext: qm
        } = (0, Am.e)(), {
          t: cm
        } = (0, Lm.I)(), Xm = (0, Om.b)(), tm = (0, dm.useContext)(fm.f).tabs, [Zm, Cm] = (0, dm.useState)(null), nm = (0, dm.useRef)(null), zm = (0, Bm.n)("minChunkAddDist"), um = "inGame" === Um, [em, Sm] = (0, dm.useState)({
          tab: zD(um),
          seq: 0
        }), rm = (0, dm.useRef)(0), [ym, Em] = (0, dm.useState)(null), Ym = (0, dm.useRef)(ym);
        Ym.current = ym;
        const [im, mH] = (0, dm.useState)(!1), HH = (0, dm.useRef)(null), UH = (0, lm.h)(bm.j, (0, bm.e)()), dH = (mm, Hm, Um) => {
          switch (mm) {
            case "replayViewer":
              return um;
            case "developerTools":
              return (0, Dm.g)(qm);
            case "texturePack":
              return Pm.featureFlags.settings.canChangeTexturePack;
            case "ya":
              return Pm.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Pm.featureFlags.useSocialFeatures || null !== qm.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== sm.siteUsed;
            case "controller":
              return Pm.featureFlags.useControllerSupport && (UH || "controller" === Hm);
            case "feedback":
              return Um;
            default:
              return !0
          }
        }, xH = em.tab, DH = Object.keys(Km.b).filter((mm => dH(mm, xH, Xm || im))), BH = DH.includes(xH) ? xH : zD(um), [PH, LH] = (0, dm.useState)(!1), FH = (0, dm.useRef)(null);
        if (PH !== Hm)
          if (LH(Hm), rm.current++, Hm) {
            var hH;
            const mm = am.d.get("openSettingsCategory");
            HH.current = mm, mH(Xm);
            const Hm = (0, Qm.n)() ? JD.get(um) : void 0,
              Um = FH.current,
              dm = Um && km.d.stack().includes(Um.screen) ? Um.tab : null,
              xm = null !== (hH = null !== mm && void 0 !== mm ? mm : dm) && void 0 !== hH ? hH : Hm;
            FH.current = null, Sm({
              tab: void 0 !== xm && dH(xm, xm, Xm) ? xm : zD(um),
              seq: em.seq + 1
            }), Em(null)
          } else {
            const mm = km.d.stack().find((mm => "page" === mm.kind && mm.page === Im.q.SETTINGS));
            FH.current = mm ? {
              tab: BH,
              screen: mm
            } : null
          }(0, lm.e)("toggleFullCoordinateOverlay", (() => {
            const mm = jm("showCoordinates") && jm("showChunkCoordinates") && jm("showFPS");
            om("showCoordinates", !mm), om("showChunkCoordinates", !mm), om("showFPS", !mm)
          }));
        const bH = null !== Zm && void 0 !== Zm ? Zm : tm;
        (0, dm.useEffect)((() => {
          if (Hm && null !== bH) return function(mm) {
            if (Tm) return () => {};
            let Hm = null,
              Um = null;
            const dm = () => {
                var mm;
                null !== Um && (clearTimeout(Um), Um = null), null === (mm = Hm) || void 0 === mm || mm.disconnect(), Hm = null
              },
              xm = () => {
                const Hm = gm(mm);
                null !== Hm && (Tm = !0, dm(), (0, Jm.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Wm(window.location.hostname, Vm(Hm))
                }))
              };
            return Um = setTimeout((() => {
              Um = null, xm(), Tm || (Hm = new MutationObserver(xm), Hm.observe(mm, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), dm
          }(bH)
        }), [Hm, bH]), (0, dm.useLayoutEffect)((() => {
          null !== nm.current && (nm.current.scrollTop = 0)
        }), [em.seq]), (0, dm.useEffect)((() => {
          if ((0, Nm.L)(zm)) return;
          const [mm, Hm] = (0, hm.h)(), [Um, dm] = (0, pm.d)(zm), xm = (0, Mm.c)(zm[0], mm, Um), Am = (0, Mm.c)(zm[1], Hm, dm);
          Fm.gameBridge.send("setChunkAddDistance", {
            horizontal: xm,
            vertical: Am
          })
        }), [zm]);
        const aH = (0, dm.useCallback)((mm => {
            Em((() => mm))
          }), []),
          kH = (0, dm.useRef)(!1),
          RH = (0, dm.useRef)(null),
          lH = (0, dm.useCallback)((async () => {
            const mm = Ym.current;
            if (null !== mm) {
              Ym.current = null, Em(null), kH.current = !0;
              try {
                await mm()
              } finally {
                kH.current = !1;
                const mm = RH.current;
                RH.current = null, mm && (0, Rm.F)(km.d.stack()) === Im.q.SETTINGS && mm()
              }
            }
          }), []),
          IH = (0, dm.useCallback)((async mm => {
            JD.set(um, mm);
            const Hm = ++rm.current;
            mm !== BH && await lH(), Hm === rm.current && Sm((Hm => ({
              tab: mm,
              seq: Hm.seq + 1
            })))
          }), [um, BH, lH]);
        return (0, dm.useEffect)((() => {
          if (null !== xm) {
            if (am.d.set({
                openSettingsCategory: null
              }), HH.current === xm) return HH.current = null, void JD.set(um, xm);
            IH(xm)
          }
        }), [xm, um, IH]), (0, dm.useEffect)((() => {
          if (!Hm) return;
          const mm = km.d.registerHold((mm => kH.current ? (RH.current = mm, !0) : null !== Ym.current && (RH.current = mm, lH(), !0)));
          return () => {
            mm(), RH.current = null, lH()
          }
        }), [Hm, lH]), Hm ? (0, AH.jsx)(Gm.h, {
          tabs: DH.map((mm => ({
            value: mm,
            icon: Km.b[mm].icon,
            label: cm(Km.b[mm].displayName)
          }))),
          value: BH,
          ariaLabel: cm("general:settings"),
          swipeable: !0,
          tabsRef: Cm,
          tallTabs: !0,
          onChange: mm => {
            IH(mm)
          },
          children: (0, AH.jsx)("div", {
            ref: nm,
            className: "SettingsMenu",
            children: (0, AH.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, AH.jsx)(oD, {
                tab: BH,
                inGame: um,
                minChunkAddDist: null !== zm && void 0 !== zm ? zm : uD,
                setApplySettingsCallback: aH
              }, BH), null !== ym && (0, AH.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, AH.jsx)(wm.d, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    lH()
                  },
                  children: cm("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var eD = Um(3777);

    function SD() {
      const {
        userContext: mm
      } = (0, Am.e)();
      return (0, AH.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, AH.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, AH.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, AH.jsx)(eD.e, {
            outfit: mm.getPlayerCosmetics()
          })
        })]
      })
    }
    var rD = Um(3811),
      gD = Um(4105),
      yD = Um(40001),
      ED = Um(5218);
    const VD = (0, dm.lazy)((() => (0, rD.e)((mm => mm.loadCharacterCustomisationUI()), (mm => mm.CharacterCustomisationUI)))),
      WD = "openCustomisationTab";

    function OD(mm) {
      var Hm, Um, xm;
      let {
        show: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Lm.I)(), {
        userContext: Pm
      } = (0, Am.e)(), Fm = (0, UU.usePurchasesAllowed)(), hm = (0, dm.useRef)(null);
      var bm, am;
      Pm !== LH.NULL_USER_CONTEXT && (null === (Hm = hm.current) || void 0 === Hm ? void 0 : Hm.whamm) !== Pm.whamm && (hm.current = {
        whamm: Pm.whamm,
        mountKey: (null !== (bm = null === (am = hm.current) || void 0 === am ? void 0 : am.mountKey) && void 0 !== bm ? bm : -1) + 1
      });
      const [km, Rm] = (0, dm.useState)("characters"), [Nm, sm] = (0, dm.useState)({
        tab: "characters",
        seq: 0
      }), pm = mm => {
        sm((Hm => ({
          tab: mm,
          seq: Hm.seq + 1
        })))
      };
      (0, lm.e)(WD, pm);
      const Mm = null !== (0, ED.l)(),
        Km = Pm.getOwnedCosmeticPacks(),
        Qm = Im.tc.filter((mm => "pet" === mm || "aura" === mm || "hands" === mm || "walk" === mm ? Mm || (0, gD.p)(mm).some((Hm => Hm !== `${mm}_none` && (0, gD.C)(mm, Hm, Km))) : "cape" !== mm && "nameColour" !== mm || ((0, vH.c)(Pm.getPlayerRanks()) || Fm || "cape" === mm && (0, gD.p)(mm).some((Hm => !(0, gD.u)(mm, Hm) && (0, gD.C)(mm, Hm, Km)))))).join(),
        qm = (0, dm.useMemo)((() => Qm.split(",")), [Qm]);
      return Dm ? (0, AH.jsx)(Gm.h, {
        tabs: qm.map((mm => ({
          value: mm,
          icon: Im.R[mm],
          label: Bm(Im.V[mm])
        }))),
        value: km,
        ariaLabel: Bm("general:customize"),
        reselectable: !0,
        onChange: pm,
        children: (0, AH.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, AH.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, AH.jsx)(dm.Suspense, {
              fallback: (0, AH.jsx)(SD, {}),
              children: (0, AH.jsx)(VD, {
                sections: qm,
                jump: Nm,
                onSectionShown: Rm
              }, null !== (Um = null === (xm = hm.current) || void 0 === xm ? void 0 : xm.mountKey) && void 0 !== Um ? Um : 0)
            })
          })
        })
      }) : null
    }
    var fD = Um(40010),
      GD = Um(7639),
      wD = Um(7047),
      YD = Um(13645),
      iD = Um(40013),
      mB = Um(40030),
      HB = Um(10445),
      UB = Um(2888),
      dB = Um(8672);

    function xB(mm) {
      let {
        item: Hm,
        size: Um
      } = mm;
      const {
        image: dm,
        schematicId: xm,
        imageColour: Am
      } = Hm;
      if (xm) return (0, AH.jsx)("div", {
        className: "ShopSchematic",
        style: Um && {
          width: `${Um.width}rem`,
          height: `${Um.height}rem`
        },
        children: (0, AH.jsx)(dB.c, {
          game: {
            schematicId: xm
          }
        })
      });
      if ((0, HB.k)(dm)) {
        const mm = Um && `${Um.height}rem`;
        return (0, AH.jsx)("img", {
          src: tU.i[dm],
          style: Um && {
            width: mm,
            height: mm
          },
          alt: dm,
          draggable: !1
        })
      }
      var Dm, Bm, Pm;
      if ((0, UB.e)(dm)) return Um ? (0, AH.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Um.width}rem`,
          height: "0",
          minHeight: `${Um.height}rem`
        },
        children: (0, AH.jsx)(UB.c, {
          itemName: dm,
          amount: null !== (Dm = Hm.amount) && void 0 !== Dm ? Dm : 0,
          amountFontSize: Um.height / 4 + "rem",
          enchantmentTier: null === (Bm = Hm.enchant) || void 0 === Bm ? void 0 : Bm.tier
        })
      }) : (0, AH.jsx)(UB.c, {
        itemName: dm,
        amount: 0,
        enchantmentTier: null === (Pm = Hm.enchant) || void 0 === Pm ? void 0 : Pm.tier
      });
      const Lm = dm.slice(-4);
      return ".jpg" === Lm || ".png" === Lm ? (0, AH.jsx)(AB, {
        image: dm,
        width: null === Um || void 0 === Um ? void 0 : Um.width
      }) : (0, AH.jsx)(Ym.d, {
        name: dm,
        className: "SelectedItemImage",
        style: {
          color: Am
        }
      })
    }

    function AB(mm) {
      let {
        image: Hm,
        width: Um
      } = mm;
      const {
        gameNameWithVariation: dm
      } = (0, Fd.h)("connectedGame"), xm = Hm.endsWith(".jpg");
      return (0, AH.jsx)("img", {
        className: aU()({
          ShopPixelImage: !xm
        }),
        style: void 0 === Um ? void 0 : {
          width: `${xm?1.6*Um:Um}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,cH.Db)(dm)}/${Hm}`,
        alt: Hm,
        draggable: !1
      })
    }
    var DB = Um(3008),
      BB = Um(39852),
      PB = Um(2660),
      LB = Um(40041),
      FB = Um(1526),
      hB = Um(2297),
      bB = Um(13760),
      aB = Um(4983),
      kB = Um(4989),
      RB = Um(40045);
    const lB = [{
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

    function IB(mm) {
      for (const {
          threshold: Hm,
          suffix: Um
        }
        of lB)
        if (mm >= Hm) {
          const dm = mm / Hm;
          return dm >= 100 ? `${Math.floor(dm)}${Um}` : dm >= 10 ? `${dm.toFixed(1).replace(/\.0$/,"")}${Um}` : `${dm.toFixed(2).replace(/\.?0+$/,"")}${Um}`
        } return String(mm)
    }
    var NB = Um(2302);
    const sB = {
        normal: "0.8em",
        big: "1em"
      },
      pB = (0, dm.memo)((function(mm) {
        let {
          item: Hm,
          amount: Um = 0,
          size: dm = "normal",
          tier: xm = null
        } = mm;
        return (0, AH.jsx)("div", {
          className: aU()("SmpSlot", `SmpSlot-${dm}`),
          children: Hm && (0, AH.jsx)(UB.c, {
            itemName: Hm,
            amount: Um > 1 ? Um : 0,
            amountFontSize: sB[dm],
            enchantmentTier: xm
          })
        })
      }));

    function MB(mm) {
      let {
        enchant: Hm
      } = mm;
      const Um = Hm ? (0, iD.l)(Hm.enchantments) : [];
      return 0 === Um.length ? null : (0, AH.jsx)("small", {
        className: "SmpEnchantments",
        children: Um.map((mm => {
          let [Um, dm] = mm;
          return (0, AH.jsxs)("span", {
            children: [(0, AH.jsx)(PB.d, {
              text: [{
                icon: (0, iD.h)(Um, null === Hm || void 0 === Hm ? void 0 : Hm.enchantmentData)
              }]
            }), (0, iD.k)(Um, dm)]
          }, Um)
        }))
      })
    }

    function KB(mm) {
      let {
        amount: Hm,
        exact: Um = !1,
        className: dm
      } = mm;
      return (0, AH.jsxs)("span", {
        className: aU()("SmpGold", dm),
        children: [(0, AH.jsx)("span", {
          className: "SmpCoin",
          children: (0, AH.jsx)(UB.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Um ? Hm.toLocaleString("en-US") : IB(Hm)]
      })
    }

    function QB(mm) {
      let {
        className: Hm,
        children: Um
      } = mm;
      return (0, AH.jsx)(RU.d, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: Hm,
        children: Um
      })
    }

    function qB(mm) {
      let {
        className: Hm,
        children: Um,
        ...dm
      } = mm;
      return (0, AH.jsx)(RU.d, {
        ...dm,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: Hm,
        children: Um
      })
    }

    function cB(mm) {
      let {
        count: Hm = 5,
        grid: Um = !1
      } = mm;
      return (0, AH.jsx)("div", {
        className: Um ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Hm
        }, ((mm, Hm) => (0, AH.jsxs)(QB, {
          className: aU()(Um ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, AH.jsx)("div", {
            className: aU()("SmpSlot", Um ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, AH.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, AH.jsx)("b", {}), (0, AH.jsx)("small", {})]
          }), (0, AH.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Hm)))
      })
    }

    function vB(mm) {
      let {
        title: Hm,
        children: Um
      } = mm;
      return (0, AH.jsxs)(RU.d, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, AH.jsx)("b", {
          children: Hm
        }), Um && (0, AH.jsx)("small", {
          children: Um
        })]
      })
    }

    function XB(mm) {
      let {
        entry: Hm
      } = mm;
      return (0, AH.jsx)(vB, {
        title: (0, AH.jsx)(PB.d, {
          text: Hm.item.customTitle
        }),
        children: (0, AH.jsx)(PB.d, {
          text: Hm.item.description
        })
      })
    }

    function tB(mm) {
      return 0 === mm.options.length ? null : (0, AH.jsx)(HD.e, {
        ...mm,
        className: aU()("SmpChoice", mm.className),
        reselectable: !0
      })
    }

    function jB() {
      return (0, AH.jsx)("span", {
        className: "SmpLoader",
        children: (0, AH.jsx)(HH.e, {})
      })
    }

    function ZB(mm) {
      let {
        value: Hm,
        onChange: Um,
        min: xm = 1,
        max: Am,
        step: Dm = 1,
        label: Bm
      } = mm;
      const Pm = (0, dm.useRef)(null),
        Lm = (0, dm.useRef)(Hm);
      Lm.current = Hm;
      const [Fm, hm] = (0, dm.useState)(null), bm = mm => Math.max(xm, Math.min(Am, Math.floor(mm))), am = mm => {
        const Hm = Lm.current,
          dm = "function" === typeof Dm ? Dm(Hm, mm) : Dm,
          xm = bm(Hm + dm * mm);
        Lm.current = xm, Um(xm)
      };
      (0, dm.useEffect)((() => {
        if (null === Fm) return;
        let mm;
        const Hm = () => {
            hm(null)
          },
          Um = setTimeout((() => {
            mm = setInterval((() => {
              am(Fm);
              const mm = Lm.current;
              (Fm > 0 ? mm >= Am : mm <= xm) && Hm()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Hm), window.addEventListener("pointercancel", Hm), window.addEventListener("blur", Hm), () => {
          clearTimeout(Um), clearInterval(mm), window.removeEventListener("pointerup", Hm), window.removeEventListener("pointercancel", Hm), window.removeEventListener("blur", Hm)
        }
      }), [Fm]), (0, dm.useEffect)((() => {
        const mm = Pm.current;
        mm && document.activeElement !== mm && mm.value !== String(Hm) && (mm.value = String(Hm))
      }), [Hm]), (0, dm.useEffect)((() => {
        const mm = Pm.current;
        if (!mm) return;
        const Hm = () => {
          mm.value = String(Lm.current)
        };
        return mm.addEventListener("blur", Hm), () => {
          mm.removeEventListener("blur", Hm)
        }
      }), []);
      const km = mm => (0, AH.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${mm>0?"More":"Less"} ${Bm}`,
        disabled: mm > 0 ? Hm >= Am : Hm <= xm,
        onPointerDown: Hm => {
          0 === Hm.button && ((0, NB.k)(), am(mm), hm(mm))
        },
        onKeyDown: Hm => {
          "Enter" !== Hm.key && " " !== Hm.key || am(mm)
        },
        onContextMenu: mm => {
          mm.preventDefault()
        },
        children: mm > 0 ? "+" : "\u2212"
      });
      return (0, AH.jsxs)("div", {
        className: "SmpStepper",
        children: [km(-1), (0, AH.jsx)(mH.b, {
          className: "SmpStepperInput",
          domRef: Pm,
          defaultValue: String(Hm),
          ariaLabel: Bm,
          type: "text",
          blurOnEnter: !0,
          onValueChange: mm => {
            const Hm = mm.replace(/[^\d]/g, "");
            Pm.current && Hm !== mm && (Pm.current.value = Hm), "" !== Hm && Um(bm(Number(Hm)))
          }
        }), km(1)]
      })
    }

    function CB(mm) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, mm))) - 1))
    }
    var nB = Um(40051),
      oB = Um(793);
    const zB = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    oB.u, cH.tc.length;
    new Map;
    var JB = Um(6897);

    function uB(mm, Hm) {
      var Um;
      return Hm && (null === (Um = mm[Hm]) || void 0 === Um ? void 0 : Um.smp) || null
    }

    function TB(mm, Hm) {
      const Um = [];
      for (const xm of (0, RB.l)(mm)) {
        var dm;
        const Am = mm[xm];
        (null === (dm = Am.smp) || void 0 === dm ? void 0 : dm.kind) === Hm && Um.push({
          key: xm,
          item: Am,
          meta: Am.smp
        })
      }
      return Um
    }

    function eB(mm, Hm) {
      var Um;
      return null !== (Um = TB(mm, Hm)[0]) && void 0 !== Um ? Um : null
    }
    const SB = "50% 0% 50% 0%",
      rB = [{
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

    function gB(mm) {
      const Hm = mm - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Um,
          suffix: dm
        }
        of rB)
        if (Hm >= Um) return `${Math.floor(Hm/Um)}${dm}`;
      return "<1s"
    }

    function yB(mm) {
      const Hm = mm.map(YD.f),
        Um = [];
      return Hm.forEach(((mm, dm) => {
        const xm = function(mm) {
            const Hm = mm.match(/\d+/);
            return Hm ? Number(Hm[0]) : 0
          }(mm),
          Am = dm === Hm.length - 1;
        (Am || 1 === xm || 10 === xm || 100 === xm) && Um.push({
          label: mm,
          quantity: xm,
          isAll: Am
        })
      })), Um
    }
    let EB = null;

    function VB(mm, Hm) {
      const Um = Hm.trim().toLowerCase();
      if (!Um) return [];
      const dm = mm => {
          if (mm === Um) return 0;
          if (mm.startsWith(Um)) return 1;
          const Hm = mm.indexOf(Um);
          return -1 === Hm ? -1 : 2 + Hm
        },
        xm = [];
      for (const Bm of mm) {
        const mm = [dm(Bm.lowerLabel), dm(Bm.lowerName)].filter((mm => -1 !== mm));
        mm.length && xm.push({
          item: Bm,
          rank: Math.min(...mm)
        })
      }
      if (xm.length > 0) return xm.sort(((mm, Hm) => mm.rank - Hm.rank)).map((mm => mm.item));
      const Am = [...Um],
        Dm = mm => {
          let Hm = 0;
          for (const Um of Am) {
            if (Hm = mm.indexOf(Um, Hm), -1 === Hm) return !1;
            Hm++
          }
          return !0
        };
      return mm.filter((mm => Dm(mm.lowerLabel) || Dm(mm.lowerName)))
    }

    function WB(mm, Hm) {
      var Um;
      return null !== (Um = null === mm || void 0 === mm ? void 0 : mm[Hm]) && void 0 !== Um ? Um : Hm
    }

    function OB(mm, Hm) {
      const Um = mm.userInput;
      return void 0 !== Hm && "dropdown" === (null === Um || void 0 === Um ? void 0 : Um.type) && Um.dropdownOptions.map(YD.f).includes(Hm) ? Hm : function(mm) {
        const Hm = mm.userInput;
        if ("dropdown" !== (null === Hm || void 0 === Hm ? void 0 : Hm.type) || 0 === Hm.dropdownOptions.length) return null;
        const Um = Hm.dropdownOptions.map(YD.f);
        return Hm.initialValue && Um.includes(Hm.initialValue) ? Hm.initialValue : Um[Um.length - 1]
      }(mm)
    }

    function fB(mm) {
      return void 0 === mm ? "" : JSON.stringify(mm)
    }
    const GB = (0, dm.createContext)(null);

    function wB() {
      return (0, dm.useContext)(GB)
    }
    var YB = Um(3971);
    const iB = (0, dm.memo)((function(mm) {
        let {
          name: Hm,
          label: Um,
          onPick: dm
        } = mm;
        return (0, AH.jsxs)(qB, {
          className: "SmpCatalogueTile",
          title: Um,
          onClick: () => {
            dm(Hm)
          },
          children: [(0, AH.jsx)(pB, {
            item: Hm,
            size: "big"
          }), (0, AH.jsx)("span", {
            children: Um
          })]
        })
      })),
      mP = (0, dm.memo)((function(mm) {
        let {
          items: Hm,
          query: Um,
          onPick: xm
        } = mm;
        const {
          t: Am
        } = (0, Lm.I)(), [Dm, Bm] = (0, dm.useState)(new Set), Pm = (0, dm.useMemo)((() => function(mm) {
          const Hm = new Map;
          for (const Um of mm) {
            let mm = Hm.get(Um.category);
            mm || (mm = [], Hm.set(Um.category, mm)), mm.push(Um)
          }
          return [...zB, "other"].filter((mm => Hm.has(mm))).map((mm => ({
            category: mm,
            items: Hm.get(mm)
          })))
        }(Hm)), [Hm]), Fm = (0, dm.useMemo)((() => VB(Hm, Um).slice(0, 60)), [Hm, Um]);
        return Um.trim() ? 0 === Fm.length ? (0, AH.jsx)(vB, {
          title: Am("smpShop:noItemsFound", {
            query: Um.trim()
          }),
          children: Am("smpShop:tryShorterName")
        }) : (0, AH.jsx)(YB.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: SB,
          observerUpdateDeps: [Um],
          children: Fm.map((mm => (0, AH.jsx)(iB, {
            name: mm.name,
            label: mm.label,
            onPick: xm
          }, mm.name)))
        }) : (0, AH.jsx)(AH.Fragment, {
          children: Pm.map((mm => {
            let {
              category: Hm,
              items: Um
            } = mm;
            const dm = Dm.has(Hm) || Um.length <= 48,
              Pm = dm ? Um : Um.slice(0, 48);
            return (0, AH.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, AH.jsxs)("h4", {
                children: [Am("other" === Hm ? "smpShop:otherItems" : `creativeInventory:${Hm}`), !dm && (0, AH.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Bm(new Set([...Dm, Hm]))
                  },
                  children: Am("smpShop:showAll", {
                    count: Um.length
                  })
                })]
              }), (0, AH.jsx)(YB.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: SB,
                observerUpdateDeps: [dm],
                children: Pm.map((mm => (0, AH.jsx)(iB, {
                  name: mm.name,
                  label: mm.label,
                  onPick: xm
                }, mm.name)))
              })]
            }, Hm)
          }))
        })
      }));

    function HP(mm, Hm) {
      const {
        searched: Um,
        shown: xm,
        searchFor: Am,
        loading: Dm
      } = function(mm, Hm) {
        var Um;
        const xm = wB(),
          [Am, Dm] = (0, dm.useState)(void 0),
          Bm = (0, dm.useRef)(void 0),
          Pm = (0, dm.useRef)(0),
          Lm = (0, dm.useRef)(void 0),
          Fm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.meta.item) && void 0 !== Um ? Um : null,
          hm = !!mm && xm.isPending(mm.key);
        (0, dm.useEffect)((() => {
          if (!mm || hm || !Hm || void 0 === Am || Am === Fm) return;
          const Um = Am === Bm.current && xm.gaveUpAt(mm.key) > Pm.current && Lm.current !== Am;
          (Am !== Bm.current || Um) && xm.act(mm.key, null !== Am && void 0 !== Am ? Am : "*", Um) && (Um && (Lm.current = Am), Bm.current = Am, Pm.current = Date.now())
        }), [mm, hm, Hm, Am, Fm, xm]);
        const bm = (0, dm.useCallback)((mm => {
            Bm.current = void 0, Lm.current = void 0, Dm(mm)
          }), []),
          am = void 0 !== Am && Am !== Fm && (hm || Bm.current !== Am);
        return {
          searched: Fm,
          shown: am ? Am : Fm,
          searchFor: bm,
          loading: am || hm || null !== Fm && !Hm
        }
      }(mm, Hm), Bm = (0, dm.useMemo)((() => function() {
        var mm;
        let Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const xm = `${(0,JB.k)()}\x1f${Hm.join("\x1e")}\x1f${Um.join("\x1e")}\x1f${JSON.stringify(dm)}`;
        if ((null === (mm = EB) || void 0 === mm ? void 0 : mm.key) === xm) return EB.items;
        const Am = new Set(Um),
          Dm = new Set,
          Bm = [],
          Pm = (mm, Hm) => {
            var Um;
            if (!mm || Dm.has(mm) || Am.has(mm)) return;
            Dm.add(mm);
            const xm = null !== (Um = dm[mm]) && void 0 !== Um ? Um : mm;
            Bm.push({
              name: mm,
              label: xm,
              lowerLabel: xm.toLowerCase(),
              lowerName: mm.toLowerCase(),
              category: Hm
            })
          };
        for (const Fm of (0, nB.creativeItemIds)()) {
          var Lm;
          (0, nB.itemIsDisabled)(Fm, !0, !0, !1) || (0, nB.showOnlyInCreativeSearch)(Fm) || Pm((0, JB.i)(Fm), null !== (Lm = (0, nB.creativeCategoryOf)(Fm)) && void 0 !== Lm ? Lm : "other")
        }
        for (const Fm of Hm) Pm(Fm, "other");
        return EB = {
          key: xm,
          items: Bm
        }, Bm
      }(null === mm || void 0 === mm ? void 0 : mm.meta.extra, null === mm || void 0 === mm ? void 0 : mm.meta.excluded, null === mm || void 0 === mm ? void 0 : mm.meta.names)), [null === mm || void 0 === mm ? void 0 : mm.meta.extra, null === mm || void 0 === mm ? void 0 : mm.meta.excluded, null === mm || void 0 === mm ? void 0 : mm.meta.names]), [Pm, Lm] = (0, dm.useState)(""), [Fm, hm] = (0, dm.useState)(0), [bm, am] = (0, dm.useState)("recent"), km = (0, dm.useCallback)((mm => {
        Lm(""), hm((mm => mm + 1)), Am(mm)
      }), [Am]), Rm = "browse" === bm || "" !== Pm.trim();
      return {
        searched: Um,
        shown: xm,
        searchFor: Am,
        loading: Dm,
        catalogue: Bm,
        names: null === mm || void 0 === mm ? void 0 : mm.meta.names,
        query: Pm,
        setQuery: Lm,
        searchBoxKey: Fm,
        pickItem: km,
        setView: am,
        browsing: Rm
      }
    }

    function UP(mm) {
      let {
        browser: Hm,
        children: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), xm = wB();
      return (0, AH.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, AH.jsx)("div", {
          className: "SmpSearch",
          children: (0, AH.jsx)(mH.b, {
            className: "SmpSearchInput",
            placeholderText: dm("smpShop:searchPlaceholder"),
            defaultValue: Hm.query,
            onValueChange: mm => {
              Hm.setQuery(mm), Hm.searched && mm.trim() && Hm.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const mm = VB(Hm.catalogue, Hm.query)[0];
              mm ? Hm.pickItem(mm.name) : Hm.query.trim() && xm.notify(dm("smpShop:noItemsFound", {
                query: Hm.query.trim()
              }))
            }
          }, Hm.searchBoxKey)
        }), Um]
      })
    }

    function dP(mm) {
      let {
        browser: Hm,
        recentLabel: Um,
        children: dm
      } = mm;
      const {
        t: xm
      } = (0, Lm.I)();
      return (0, AH.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, AH.jsx)(tB, {
          options: [{
            value: "recent",
            label: Um
          }, {
            value: "browse",
            label: xm("smpShop:browseItems")
          }],
          value: Hm.browsing ? "browse" : "recent",
          onChange: Hm.setView,
          ariaLabel: xm("smpShop:show")
        }), !Hm.browsing && dm]
      })
    }

    function xP(mm) {
      let {
        item: Hm,
        names: Um,
        summary: dm,
        onBack: xm,
        children: Am
      } = mm;
      const {
        t: Dm
      } = (0, Lm.I)();
      return (0, AH.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, AH.jsx)(wm.b, {
          className: "SmpBackButton",
          onClick: xm,
          children: Dm("general:back")
        }), (0, AH.jsx)(pB, {
          item: Hm,
          size: "big"
        }), (0, AH.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, AH.jsx)("b", {
            children: WB(Um, Hm)
          }), dm && (0, AH.jsx)("small", {
            children: dm
          })]
        }), Am]
      })
    }

    function AP(mm) {
      let {
        browser: Hm,
        className: Um,
        action: dm,
        above: xm,
        list: Am,
        summary: Dm,
        recentLabel: Bm,
        listControls: Pm,
        onBack: Lm
      } = mm;
      return (0, AH.jsxs)("div", {
        className: aU()("SmpScreen", Um),
        children: [(0, AH.jsx)(UP, {
          browser: Hm,
          children: dm
        }), Hm.shown && (0, AH.jsx)(xP, {
          item: Hm.shown,
          names: Hm.names,
          summary: !Hm.loading && Dm,
          onBack: () => {
            null === Lm || void 0 === Lm || Lm(), Hm.searchFor(null)
          },
          children: Pm
        }), xm, Hm.shown ? Am : (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)(dP, {
            browser: Hm,
            recentLabel: Bm,
            children: Pm
          }), Hm.browsing ? (0, AH.jsx)(mP, {
            items: Hm.catalogue,
            query: Hm.query,
            onPick: Hm.pickItem
          }) : Am]
        })]
      })
    }

    function DP(mm, Hm) {
      const Um = mm.map((mm => {
        let {
          meta: Hm
        } = mm;
        return Hm.pricePerItem
      }));
      return "min" === Hm ? Math.min(...Um) : Math.max(...Um)
    }
    var BP = Um(11022);
    const PP = (0, dm.memo)((function(mm) {
      var Hm, Um, dm;
      const {
        t: xm
      } = (0, Lm.I)(), Am = null === mm.seller, Dm = mm.quantity * mm.pricePerItem;
      return (0, AH.jsxs)(QB, {
        className: mm.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, AH.jsx)(pB, {
          item: mm.item,
          amount: mm.quantity,
          size: mm.grid ? "big" : "normal",
          tier: null !== (Hm = null === (Um = mm.enchant) || void 0 === Um ? void 0 : Um.tier) && void 0 !== Hm ? Hm : null
        }), (0, AH.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, AH.jsx)("b", {
            children: (0, AH.jsx)(PB.d, {
              text: null !== (dm = mm.title) && void 0 !== dm ? dm : `${mm.quantity}x ${mm.item}`
            })
          }), (0, AH.jsx)(MB, {
            enchant: mm.enchant
          }), (0, AH.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, AH.jsx)("span", {
              children: Am ? xm("smpShop:you") : (0, AH.jsx)(PB.d, {
                text: [{
                  entityName: mm.seller
                }]
              })
            }), (0, AH.jsx)("span", {
              children: xm("smpShop:timeLeft", {
                time: gB(mm.expiresAt)
              })
            })]
          })]
        }), (0, AH.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, AH.jsx)(KB, {
            amount: mm.pricePerItem
          }), (0, AH.jsx)("small", {
            children: xm("smpShop:each")
          })]
        }), (0, AH.jsx)(wm.d, {
          className: "SmpBuyButton",
          disabled: Am || !mm.canAfford && !mm.busy,
          loading: mm.busy,
          onClick: () => {
            mm.onBuy(mm.itemKey)
          },
          children: Am ? xm("smpShop:yours") : (0, AH.jsx)(KB, {
            amount: Dm
          })
        })]
      })
    }));

    function LP(mm) {
      let {
        view: Hm,
        onChange: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return (0, AH.jsx)(HD.e, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: dm("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, AH.jsx)(Ym.d, {
            name: "list"
          }),
          ariaLabel: dm("smpShop:listView")
        }, {
          value: "grid",
          label: (0, AH.jsx)(Ym.d, {
            name: "grid-2"
          }),
          ariaLabel: dm("smpShop:gridView")
        }],
        value: Hm,
        onChange: Um
      })
    }

    function FP(mm) {
      let {
        entries: Hm,
        view: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), xm = wB(), Am = "grid" === Um;
      return (0, AH.jsxs)(AH.Fragment, {
        children: [!Am && (0, AH.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, AH.jsx)("span", {}), (0, AH.jsx)("span", {
            children: dm("smpShop:columnItem")
          }), (0, AH.jsx)("span", {
            children: dm("smpShop:columnPriceEach")
          }), (0, AH.jsx)("span", {
            children: dm("smpShop:columnTotal")
          })]
        }), (0, AH.jsx)(YB.e, {
          lazyLoadedClassName: Am ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: SB,
          observerUpdateDeps: [Hm.length],
          children: Hm.map((mm => {
            let {
              key: Hm,
              item: Um,
              meta: dm
            } = mm;
            const Dm = dm.quantity * dm.pricePerItem;
            return (0, AH.jsx)(PP, {
              itemKey: Hm,
              item: dm.item,
              title: Um.customTitle,
              quantity: dm.quantity,
              pricePerItem: dm.pricePerItem,
              seller: dm.seller,
              expiresAt: dm.expiresAt,
              enchant: Um.enchant,
              busy: xm.isPending(Hm) || null !== dm.seller && !1 === Um.canBuy,
              canAfford: xm.canAfford(Um, Dm),
              grid: Am,
              onBuy: xm.act
            }, Hm)
          }))
        }, Um)]
      })
    }
    const hP = [1, 10, 100],
      bP = [1, 10, 100, 999];

    function aP(mm) {
      var Hm, Um, xm, Am, Dm, Bm, Pm, Fm, hm, bm;
      const {
        t: am
      } = (0, Lm.I)(), km = wB(), {
        creator: Rm,
        mode: lm
      } = mm, [Im, Nm] = (0, dm.useState)(null !== (Hm = null === Rm || void 0 === Rm ? void 0 : Rm.meta.item) && void 0 !== Hm ? Hm : null), [sm, pm] = (0, dm.useState)(1), [Mm, Km] = (0, dm.useState)(0), [Qm, qm] = (0, dm.useState)(""), [cm, Xm] = (0, dm.useState)(0), tm = (0, dm.useRef)(Im), jm = (0, dm.useRef)(!1), [Zm, Cm] = (0, dm.useState)(!1), nm = null !== (Um = null === Rm || void 0 === Rm ? void 0 : Rm.meta.item) && void 0 !== Um ? Um : null, om = null !== (xm = null === Rm || void 0 === Rm ? void 0 : Rm.meta.owned) && void 0 !== xm ? xm : 0;
      (0, dm.useEffect)((() => {
        mm.searching || null === nm || nm === tm.current || (tm.current = nm, jm.current = !1, Nm(nm), Km(0), pm("list" === lm ? Math.max(1, om) : 1))
      }), [nm, mm.searching]);
      const zm = !!Rm && !!Im && Rm.meta.item === Im,
        Jm = zm ? Rm.meta.owned : null !== (Am = null === (Dm = mm.inventory) || void 0 === Dm || null === (Bm = Dm.find((mm => mm.item === Im))) || void 0 === Bm ? void 0 : Bm.quantity) && void 0 !== Am ? Am : 0,
        um = "list" === lm ? Math.max(1, Jm) : 45954,
        Tm = null !== (Pm = mm.prices[0]) && void 0 !== Pm ? Pm : null,
        em = mm.prices.length ? Math.round(mm.prices.reduce(((mm, Hm) => mm + Hm), 0) / mm.prices.length) : null,
        Sm = null === (Fm = mm.inventory) || void 0 === Fm || null === (hm = Fm.find((mm => mm.item === Im))) || void 0 === hm ? void 0 : hm.sellPrice;
      (0, dm.useEffect)((() => {
        var mm;
        zm && (pm((mm => "list" === lm ? Math.min(Math.max(1, mm), Math.max(1, Jm)) : mm)), jm.current || Km(null !== (mm = null !== Tm && void 0 !== Tm ? Tm : em) && void 0 !== mm ? mm : Math.max(1, null !== Sm && void 0 !== Sm ? Sm : 1)))
      }), [zm, Jm, Im, Tm, em]);
      const rm = mm => {
          jm.current = !0, Km(mm)
        },
        gm = Hm => {
          var Um, dm, xm;
          tm.current = Hm, jm.current = !1, Cm(!1), qm(""), Xm((mm => mm + 1)), Nm(Hm), Km(0), pm("list" === lm && null !== (Um = null === (dm = mm.inventory) || void 0 === dm || null === (xm = dm.find((mm => mm.item === Hm))) || void 0 === xm ? void 0 : xm.quantity) && void 0 !== Um ? Um : 1), (null === Rm || void 0 === Rm ? void 0 : Rm.meta.item) !== Hm && mm.onPickItem(Hm)
        },
        ym = sm * Mm,
        Em = "list" === lm && null !== Rm && void 0 !== Rm && Rm.meta.fee ? function(mm, Hm) {
          const Um = Math.max(0, Hm - mm.taxFreeAllowance);
          return Math.ceil(Math.round(Um * mm.rate * 1e6) / 1e6)
        }(Rm.meta.fee, ym) : 0,
        Vm = !!Rm && km.isPending(Rm.key),
        Wm = zm && !mm.searching && sm >= 1 && Mm >= 1 && ("order" === lm || Jm >= sm) && !Vm,
        Om = !!Im && !zm && !mm.searching && sm >= 1 && Mm >= 1,
        fm = () => {
          Wm ? km.act(Rm.key, `${sm}|${Mm}`) : Om && (mm.onPickItem(Im), Cm(!0))
        };
      (0, dm.useEffect)((() => {
        Zm && zm && !mm.searching && (Cm(!1), fm())
      }), [Zm, zm, mm.searching]);
      const Gm = !!Im && !zm && (mm.searching || Zm),
        im = Im ? WB(mm.names, Im) : "",
        HH = (0, dm.useMemo)((() => VB(mm.catalogue, Qm).slice(0, 8)), [mm.catalogue, Qm]),
        UH = ("list" === lm ? hP.filter((mm => mm < Jm)) : bP).map((mm => ({
          value: mm,
          label: String(mm)
        })));
      "list" === lm && Jm > 0 && UH.push({
        value: Jm,
        label: am("smpShop:all", {
          count: Jm
        })
      });
      const dH = [];
      return null !== Tm && (Tm > 1 && dH.push({
        value: Tm - 1,
        label: am("smpShop:undercut", {
          price: IB(Tm - 1)
        })
      }), dH.push({
        value: Tm,
        label: am("smpShop:lowest", {
          price: IB(Tm)
        })
      })), null !== em && em !== Tm && dH.push({
        value: em,
        label: am("smpShop:average", {
          price: IB(em)
        })
      }), (0, AH.jsxs)(RU.d, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, AH.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, AH.jsx)("b", {
            children: am("list" === lm ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, AH.jsx)(qB, {
            className: "SmpIconButton",
            "aria-label": am("smpShop:close"),
            onClick: mm.onClose,
            children: (0, AH.jsx)(Ym.d, {
              name: "xmark"
            })
          })]
        }), "list" === lm && (0, AH.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (bm = mm.inventory) && void 0 !== bm && bm.length ? mm.inventory.map((mm => {
            let {
              item: Hm,
              quantity: Um
            } = mm;
            return (0, AH.jsx)(qB, {
              title: Hm,
              className: aU()("SmpPickerSlot", {
                SmpPickerSlotOn: Hm === Im
              }),
              onClick: () => {
                gm(Hm)
              },
              children: (0, AH.jsx)(pB, {
                item: Hm,
                amount: Um
              })
            }, Hm)
          })) : (0, AH.jsx)("span", {
            className: "SmpMuted",
            children: am("smpShop:nothingToList")
          })
        }), ("list" === lm || !Im) && (0, AH.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, AH.jsx)(mH.b, {
            className: "SmpSearchInput",
            placeholderText: am("list" === lm ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: Qm,
            onValueChange: qm,
            blurOnEnter: !0,
            onEnter: () => {
              HH[0] && gm(HH[0].name)
            }
          }, cm), HH.length > 0 && (0, AH.jsx)("div", {
            className: "SmpPicker",
            children: HH.map((mm => {
              let {
                name: Hm
              } = mm;
              return (0, AH.jsx)(qB, {
                title: Hm,
                className: aU()("SmpPickerSlot", {
                  SmpPickerSlotOn: Hm === Im
                }),
                onClick: () => {
                  gm(Hm)
                },
                children: (0, AH.jsx)(pB, {
                  item: Hm
                })
              }, Hm)
            }))
          })]
        }), Im && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsxs)("div", {
            className: "SmpPickedName",
            children: [im, Gm && (0, AH.jsx)(jB, {})]
          }), (0, AH.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, AH.jsxs)("div", {
              className: "SmpField",
              children: [(0, AH.jsxs)("span", {
                children: [am("smpShop:quantity"), "list" === lm && zm && (0, AH.jsx)("small", {
                  children: am("smpShop:youHave", {
                    count: Jm
                  })
                })]
              }), (0, AH.jsx)(ZB, {
                value: sm,
                onChange: pm,
                max: um,
                label: am("smpShop:quantity")
              }), (0, AH.jsx)(tB, {
                options: UH,
                value: sm,
                onChange: pm,
                ariaLabel: am("smpShop:quantity")
              })]
            }), (0, AH.jsxs)("div", {
              className: "SmpField",
              children: [(0, AH.jsx)("span", {
                children: am("smpShop:pricePerItem")
              }), (0, AH.jsx)(ZB, {
                value: Math.max(1, Mm),
                onChange: rm,
                max: 9999999,
                step: CB,
                label: am("smpShop:pricePerItem")
              }), (0, AH.jsx)(tB, {
                options: dH,
                value: Mm,
                onChange: rm,
                ariaLabel: am("smpShop:pricePerItem")
              })]
            })]
          }), "list" === lm && (0, AH.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, AH.jsxs)("span", {
              children: [am("smpShop:youGet"), " ", (0, AH.jsx)(KB, {
                amount: Math.max(0, ym - Em),
                exact: !0
              })]
            }), (0, AH.jsx)("small", {
              children: Em > 0 ? am("smpShop:listingFee", {
                fee: Em.toLocaleString("en-US")
              }) : am("smpShop:listingRules")
            })]
          }), (0, AH.jsx)(wm.k, {
            className: "SmpSubmit",
            disabled: !Wm && !Om && !Vm,
            loading: Vm || Gm || zm && mm.searching,
            onClick: fm,
            children: "list" === lm ? am("smpShop:listButton", {
              count: sm,
              item: im
            }) : (0, AH.jsxs)(AH.Fragment, {
              children: [am("smpShop:orderButton", {
                count: sm,
                item: im
              }), " ", Mm >= 1 && (0, AH.jsx)(KB, {
                amount: ym
              })]
            })
          })]
        })]
      })
    }

    function kP() {
      var mm;
      const {
        t: Hm
      } = (0, Lm.I)(), Um = wB(), xm = null === (mm = Um.shopInfo[Um.categoryKey]) || void 0 === mm ? void 0 : mm.items, Am = eB(xm, "search"), Dm = eB(xm, "creator"), Bm = TB(xm, "enchantedCreator"), Pm = TB(xm, "listing"), Fm = eB(xm, "empty"), hm = HP(Am, Pm.length > 0 || null !== Fm), {
        searched: bm,
        shown: am,
        loading: km
      } = hm, [Rm, lm] = (0, dm.useState)(!1), [Im, Nm] = function() {
        const [mm, Hm] = (0, BP.d)("smpMarketView", "list");
        return ["grid" === mm ? "grid" : "list", Hm]
      }(), sm = "grid" === Im, pm = (0, dm.useMemo)((() => Pm.filter((mm => {
        let {
          meta: Hm
        } = mm;
        return null !== Hm.seller && Hm.item === bm
      })).map((mm => {
        let {
          meta: Hm
        } = mm;
        return Hm.pricePerItem
      })).sort(((mm, Hm) => mm - Hm))), [Pm, bm]), Mm = (0, dm.useMemo)((() => {
        const mm = new Set(hm.catalogue.map((mm => {
          let {
            name: Hm
          } = mm;
          return Hm
        })));
        return function(mm) {
          for (const Hm in mm)
            if ("sell" === mm[Hm].smp) return TB(mm[Hm].items, "sell").filter((mm => {
              let {
                item: Hm
              } = mm;
              return !Hm.enchant
            })).map((mm => {
              let {
                meta: Hm
              } = mm;
              return {
                item: Hm.item,
                quantity: Hm.quantity,
                sellPrice: Hm.pricePerItem
              }
            }));
          return []
        }(Um.shopInfo).filter((Hm => {
          let {
            item: Um
          } = Hm;
          return mm.has(Um)
        }))
      }), [Um.shopInfo, hm.catalogue]);
      return (0, AH.jsx)(AP, {
        browser: hm,
        className: "SmpMarketTab",
        recentLabel: Hm("smpShop:recentlyListed"),
        action: (0, AH.jsx)(wm.k, {
          className: "SmpSellButton",
          onClick: () => {
            lm((mm => !mm))
          },
          children: Hm("smpShop:sell")
        }),
        above: Rm && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)(aP, {
            mode: "list",
            creator: Dm,
            inventory: Mm,
            catalogue: hm.catalogue,
            names: hm.names,
            searching: km,
            prices: pm,
            onPickItem: hm.searchFor,
            onClose: () => {
              lm(!1)
            }
          }), Bm.length > 0 && (0, AH.jsx)(RP, {
            entries: Bm
          })]
        }),
        listControls: (0, AH.jsx)(LP, {
          view: Im,
          onChange: Nm
        }),
        summary: am && (Pm.length > 0 ? Hm(1 === Pm.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Pm.length,
          price: IB(DP(Pm, "min"))
        }) : Hm("smpShop:noOneSelling", {
          item: WB(hm.names, am)
        })),
        list: km ? (0, AH.jsx)(cB, {
          grid: sm
        }) : Pm.length > 0 ? (0, AH.jsx)(FP, {
          entries: Pm,
          view: Im
        }) : Fm ? (0, AH.jsx)(XB, {
          entry: Fm
        }) : (0, AH.jsx)(cB, {
          count: 3,
          grid: sm
        })
      })
    }

    function RP(mm) {
      let {
        entries: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), xm = wB(), [Am, Dm] = (0, dm.useState)({});
      return (0, AH.jsx)("div", {
        className: "SmpList",
        children: Hm.map((mm => {
          var Hm, dm, Bm;
          let {
            key: Pm,
            item: Lm,
            meta: Fm
          } = mm;
          const hm = null !== (Hm = Am[Pm]) && void 0 !== Hm ? Hm : 1;
          return (0, AH.jsxs)(QB, {
            className: "SmpRow",
            children: [(0, AH.jsx)(pB, {
              item: Fm.item,
              amount: Fm.quantity,
              tier: null !== (dm = null === (Bm = Lm.enchant) || void 0 === Bm ? void 0 : Bm.tier) && void 0 !== dm ? dm : null
            }), (0, AH.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, AH.jsx)("b", {
                children: (0, AH.jsx)(PB.d, {
                  text: Lm.customTitle
                })
              }), (0, AH.jsx)(MB, {
                enchant: Lm.enchant
              })]
            }), (0, AH.jsx)(ZB, {
              value: hm,
              onChange: mm => {
                Dm({
                  ...Am,
                  [Pm]: mm
                })
              },
              max: 9999999,
              step: CB,
              label: Um("smpShop:pricePerItem")
            }), (0, AH.jsxs)(wm.k, {
              loading: xm.isPending(Pm),
              onClick: () => {
                xm.act(Pm, String(hm))
              },
              children: [Um("smpShop:list"), " ", (0, AH.jsx)(KB, {
                amount: hm
              })]
            })]
          }, Pm)
        }))
      })
    }
    const lP = (0, dm.memo)((function(mm) {
      let {
        itemKey: Hm,
        item: Um,
        quantity: dm,
        pricePerItem: xm,
        tier: Am,
        selected: Dm,
        onSelect: Bm
      } = mm;
      return (0, AH.jsxs)(qB, {
        className: aU()("SmpInventorySlot", {
          SmpInventorySlotOn: Dm
        }),
        title: Um,
        onClick: () => {
          Bm(Hm)
        },
        children: [(0, AH.jsx)(pB, {
          item: Um,
          amount: dm,
          tier: Am
        }), (0, AH.jsx)(KB, {
          amount: xm
        })]
      })
    }));

    function IP() {
      var mm;
      const {
        t: Hm
      } = (0, Lm.I)(), Um = wB(), xm = null === (mm = Um.shopInfo[Um.categoryKey]) || void 0 === mm ? void 0 : mm.items, Am = TB(xm, "sell"), Dm = eB(xm, "empty"), [Bm, Pm] = (0, dm.useState)(null), [Fm, hm] = (0, dm.useState)({}), bm = Am.find((mm => {
        let {
          key: Hm
        } = mm;
        return Hm === Bm
      }));
      return 0 === Am.length ? (0, AH.jsx)("div", {
        className: "SmpScreen",
        children: (0, AH.jsx)(vB, {
          title: Dm ? (0, AH.jsx)(PB.d, {
            text: Dm.item.customTitle
          }) : Hm("smpShop:nothingToSell"),
          children: Dm && (0, AH.jsx)(PB.d, {
            text: Dm.item.description
          })
        })
      }) : (0, AH.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, AH.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Am.map((mm => {
            var Hm, Um;
            let {
              key: dm,
              item: xm,
              meta: Am
            } = mm;
            return (0, AH.jsx)(lP, {
              itemKey: dm,
              item: Am.item,
              quantity: Am.quantity,
              pricePerItem: Am.pricePerItem,
              tier: null !== (Hm = null === (Um = xm.enchant) || void 0 === Um ? void 0 : Um.tier) && void 0 !== Hm ? Hm : null,
              selected: dm === Bm,
              onSelect: Pm
            }, dm)
          }))
        }), (0, AH.jsx)(RU.d, {
          level: 3,
          surface: "panel",
          className: aU()("SmpSellBar", {
            SmpSellBarIdle: !bm
          }),
          children: bm ? (0, AH.jsx)(NP, {
            entry: bm,
            choice: OB(bm.item, Fm[bm.key]),
            onChoose: mm => {
              hm({
                ...Fm,
                [bm.key]: mm
              })
            }
          }) : (0, AH.jsx)("span", {
            className: "SmpMuted",
            children: Hm("smpShop:tapToSell")
          })
        })]
      })
    }

    function NP(mm) {
      var Hm, Um, dm, xm;
      let {
        entry: Am,
        choice: Dm,
        onChoose: Bm
      } = mm;
      const {
        t: Pm
      } = (0, Lm.I)(), Fm = wB(), {
        key: hm,
        item: bm,
        meta: am
      } = Am, km = yB("dropdown" === (null === (Hm = bm.userInput) || void 0 === Hm ? void 0 : Hm.type) ? bm.userInput.dropdownOptions : []), Rm = null === Dm ? 0 : -(0, YD.e)(bm, Dm);
      return (0, AH.jsxs)(AH.Fragment, {
        children: [(0, AH.jsx)(pB, {
          item: am.item,
          amount: am.quantity,
          tier: null !== (Um = null === (dm = bm.enchant) || void 0 === dm ? void 0 : dm.tier) && void 0 !== Um ? Um : null
        }), (0, AH.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, AH.jsx)("b", {
            children: (0, AH.jsx)(PB.d, {
              text: null !== (xm = bm.customTitle) && void 0 !== xm ? xm : am.item
            })
          }), (0, AH.jsx)(MB, {
            enchant: bm.enchant
          }), (0, AH.jsx)("small", {
            children: Pm("smpShop:sellEach", {
              count: am.quantity
            })
          })]
        }), (0, AH.jsx)(tB, {
          options: km.map((mm => {
            let {
              label: Hm,
              quantity: Um,
              isAll: dm
            } = mm;
            return {
              value: Hm,
              label: dm ? Pm("smpShop:all", {
                count: Um
              }) : String(Um)
            }
          })),
          value: Dm,
          onChange: Bm,
          ariaLabel: Pm("smpShop:quantity")
        }), (0, AH.jsxs)(wm.k, {
          loading: Fm.isPending(hm),
          disabled: null === Dm,
          onClick: () => {
            Fm.act(hm, Dm)
          },
          children: [Pm("smpShop:sellButton"), " ", (0, AH.jsx)(KB, {
            amount: Rm
          })]
        })]
      })
    }
    var sP = Um(4779),
      pP = Um(2923),
      MP = Um(2794),
      KP = Um(4771);

    function QP(mm) {
      let {
        count: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), dm = (0, Am.e)().userContext.getPlayerRanks().includes(vH.d.rank), xm = (0, MP.f)(), Dm = dm ? sP.l : sP.f;
      return (0, AH.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Um(Hm > Dm ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Hm,
          limit: Dm
        }), !dm && xm && (0, AH.jsxs)(qB, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, KP.s)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, AH.jsx)(pP.b, {}), " ", Um("smpShop:hyperRankUpTo", {
            count: sP.l
          })]
        })]
      })
    }

    function qP() {
      var mm;
      const {
        t: Hm
      } = (0, Lm.I)(), Um = wB(), dm = null === (mm = Um.shopInfo[Um.categoryKey]) || void 0 === mm ? void 0 : mm.items, xm = TB(dm, "collect"), Am = TB(dm, "myListing"), Dm = (mm, Hm) => Um.isPending(mm) || !1 === Hm.canBuy;
      return (0, AH.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, AH.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Hm("smpShop:readyToCollect")
        }), xm.length > 0 ? (0, AH.jsx)("div", {
          className: "SmpList",
          children: xm.map((mm => {
            var dm, xm;
            let {
              key: Am,
              item: Bm,
              meta: Pm
            } = mm;
            return (0, AH.jsxs)(QB, {
              className: "SmpRow",
              children: [(0, AH.jsx)(pB, {
                item: "sold" === Pm.type ? "Gold Coin" : Pm.item,
                amount: "sold" === Pm.type ? 0 : Pm.quantity,
                tier: null !== (dm = null === (xm = Bm.enchant) || void 0 === xm ? void 0 : xm.tier) && void 0 !== dm ? dm : null
              }), (0, AH.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, AH.jsx)("b", {
                  children: (0, AH.jsx)(PB.d, {
                    text: Bm.customTitle
                  })
                }), (0, AH.jsx)(MB, {
                  enchant: Bm.enchant
                }), (0, AH.jsx)("small", {
                  children: (0, AH.jsx)(PB.d, {
                    text: Bm.description
                  })
                })]
              }), (0, AH.jsx)(wm.h, {
                loading: Dm(Am, Bm),
                onClick: () => {
                  Um.act(Am)
                },
                children: Hm("smpShop:collect")
              })]
            }, Am)
          }))
        }) : (0, AH.jsx)(vB, {
          title: Hm("smpShop:nothingToCollect"),
          children: Hm("smpShop:nothingToCollectHint")
        }), (0, AH.jsx)(QP, {
          count: Am.length
        }), Am.length > 0 ? (0, AH.jsx)("div", {
          className: "SmpList",
          children: Am.map((mm => {
            var dm, xm;
            let {
              key: Am,
              item: Bm,
              meta: Pm
            } = mm;
            return (0, AH.jsxs)(QB, {
              className: "SmpRow",
              children: [(0, AH.jsx)(pB, {
                item: Pm.item,
                amount: Pm.quantity,
                tier: null !== (dm = null === (xm = Bm.enchant) || void 0 === xm ? void 0 : xm.tier) && void 0 !== dm ? dm : null
              }), (0, AH.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, AH.jsx)("b", {
                  children: (0, AH.jsx)(PB.d, {
                    text: Bm.customTitle
                  })
                }), (0, AH.jsx)(MB, {
                  enchant: Bm.enchant
                }), (0, AH.jsx)("small", {
                  children: Hm("smpShop:timeLeft", {
                    time: gB(Pm.expiresAt)
                  })
                })]
              }), (0, AH.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, AH.jsx)(KB, {
                  amount: Pm.pricePerItem
                }), (0, AH.jsx)("small", {
                  children: Hm("smpShop:each")
                })]
              }), (0, AH.jsx)(wm.N, {
                loading: Dm(Am, Bm),
                onClick: () => {
                  Um.act(Am)
                },
                children: Hm("smpShop:cancel")
              })]
            }, Am)
          }))
        }) : (0, AH.jsx)(vB, {
          title: Hm("smpShop:noActiveListings"),
          children: Hm("smpShop:noActiveListingsHint")
        })]
      })
    }

    function cP(mm) {
      let {
        done: Hm,
        of: Um
      } = mm;
      return (0, AH.jsx)("span", {
        className: "SmpProgress",
        children: (0, AH.jsx)("i", {
          style: {
            width: `${Math.min(100,Hm/Math.max(1,Um)*100)}%`
          }
        })
      })
    }

    function vP(mm) {
      var Hm, Um, dm;
      let {
        entry: xm,
        choice: Am,
        onChoose: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Lm.I)(), Pm = wB(), {
        key: Fm,
        item: hm,
        meta: bm
      } = xm, am = "dropdown" === (null === (Hm = hm.userInput) || void 0 === Hm ? void 0 : Hm.type) ? hm.userInput.dropdownOptions : [], km = !0 === bm.processing, Rm = null !== bm.creator && (bm.owned > 0 || km), lm = Rm && bm.owned > 0 ? yB(am) : [], Im = null === Am ? 0 : null !== (Um = null === (dm = lm.find((mm => mm.label === Am))) || void 0 === dm ? void 0 : dm.quantity) && void 0 !== Um ? Um : 0;
      return (0, AH.jsxs)(QB, {
        className: "SmpRow SmpOrderRow",
        children: [(0, AH.jsx)(pB, {
          item: bm.item
        }), (0, AH.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, AH.jsx)("b", {
            children: (0, AH.jsx)(PB.d, {
              text: hm.customTitle
            })
          }), (0, AH.jsxs)("small", {
            children: [(0, AH.jsx)(KB, {
              amount: bm.pricePerItem
            }), " ", Bm("smpShop:each"), " \xb7", " ", null === bm.creator ? Bm("smpShop:you") : (0, AH.jsx)(PB.d, {
              text: [{
                entityName: bm.creator
              }]
            })]
          }), (0, AH.jsx)(cP, {
            done: bm.delivered,
            of: bm.wanted
          })]
        }), Rm ? (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)(tB, {
            options: lm.map((mm => {
              let {
                label: Hm,
                quantity: Um,
                isAll: dm
              } = mm;
              return {
                value: Hm,
                label: dm ? Bm("smpShop:max", {
                  count: Um
                }) : String(Um)
              }
            })),
            value: Am,
            onChange: Dm,
            ariaLabel: Bm("smpShop:quantity")
          }), (0, AH.jsxs)(wm.k, {
            loading: Pm.isPending(Fm) || km,
            disabled: null === Am,
            onClick: () => {
              Pm.act(Fm, Am)
            },
            children: [Bm("smpShop:deliver"), " ", (0, AH.jsx)(KB, {
              amount: Im * bm.pricePerItem
            })]
          })]
        }) : (0, AH.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === bm.creator ? Bm("smpShop:yourOrder") : Bm("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function XP() {
      var mm;
      const {
        t: Hm
      } = (0, Lm.I)(), Um = wB(), xm = null === (mm = Um.shopInfo[Um.categoryKey]) || void 0 === mm ? void 0 : mm.items, Am = eB(xm, "search"), Dm = eB(xm, "creator"), Bm = TB(xm, "order"), Pm = eB(xm, "empty"), Fm = HP(Am, Bm.length > 0 || null !== Pm), [hm, bm] = (0, dm.useState)(!1), [am, km] = (0, dm.useState)({});
      return (0, AH.jsx)(AP, {
        browser: Fm,
        recentLabel: Hm("smpShop:recentOrders"),
        action: (0, AH.jsx)(wm.k, {
          onClick: () => {
            bm((mm => !mm))
          },
          children: Hm("smpShop:createOrder")
        }),
        above: hm && (0, AH.jsx)(aP, {
          mode: "order",
          creator: Dm,
          catalogue: Fm.catalogue,
          names: Fm.names,
          searching: Fm.loading,
          prices: [],
          onPickItem: Fm.searchFor,
          onClose: () => {
            bm(!1)
          }
        }),
        onBack: () => {
          bm(!1)
        },
        summary: Bm.length > 0 && Hm(1 === Bm.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Bm.length,
          price: IB(DP(Bm, "max"))
        }),
        list: Fm.loading ? (0, AH.jsx)(cB, {}) : Bm.length > 0 ? (0, AH.jsx)(YB.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: SB,
          observerUpdateDeps: [Bm.length],
          children: Bm.map((mm => (0, AH.jsx)(vP, {
            entry: mm,
            choice: OB(mm.item, am[mm.key]),
            onChoose: Hm => {
              km({
                ...am,
                [mm.key]: Hm
              })
            }
          }, mm.key)))
        }) : Pm ? (0, AH.jsx)(XB, {
          entry: Pm
        }) : (0, AH.jsx)(cB, {
          count: 3
        })
      })
    }

    function tP() {
      var mm;
      const {
        t: Hm
      } = (0, Lm.I)(), Um = wB(), dm = TB(null === (mm = Um.shopInfo[Um.categoryKey]) || void 0 === mm ? void 0 : mm.items, "myOrder");
      return 0 === dm.length ? (0, AH.jsx)("div", {
        className: "SmpScreen",
        children: (0, AH.jsx)(vB, {
          title: Hm("smpShop:noOrders"),
          children: Hm("smpShop:noOrdersHint")
        })
      }) : (0, AH.jsx)("div", {
        className: "SmpScreen",
        children: (0, AH.jsx)("div", {
          className: "SmpList",
          children: dm.map((mm => {
            let {
              key: dm,
              item: xm,
              meta: Am
            } = mm;
            const Dm = Um.isPending(dm) || !1 === xm.canBuy;
            return (0, AH.jsxs)(QB, {
              className: "SmpRow",
              children: [(0, AH.jsx)(pB, {
                item: Am.item,
                amount: Am.collectable
              }), (0, AH.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, AH.jsx)("b", {
                  children: (0, AH.jsx)(PB.d, {
                    text: xm.customTitle
                  })
                }), (0, AH.jsxs)("small", {
                  children: [(0, AH.jsx)(KB, {
                    amount: Am.pricePerItem
                  }), " ", Hm("smpShop:each"), Am.collectable > 0 && ` \xb7 ${Hm("smpShop:readyCount",{count:Am.collectable})}`]
                }), (0, AH.jsx)(cP, {
                  done: Am.delivered,
                  of: Am.wanted
                })]
              }), Am.collectable > 0 ? (0, AH.jsx)(wm.h, {
                loading: Dm,
                onClick: () => {
                  Um.act(dm)
                },
                children: Hm("smpShop:collectCount", {
                  count: Am.collectable
                })
              }) : (0, AH.jsx)(wm.N, {
                loading: Dm,
                onClick: () => {
                  Um.act(dm)
                },
                children: Hm("smpShop:cancel")
              })]
            }, dm)
          }))
        })
      })
    }
    const jP = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      ZP = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function CP(mm, Hm) {
      let Um = !1;
      const dm = {};
      for (const xm in mm) Hm(xm, mm[xm]) ? dm[xm] = mm[xm] : Um = !0;
      return Um ? dm : mm
    }

    function nP(mm) {
      var Hm, Um, xm, Am;
      const {
        show: Dm,
        shopInfo: Bm,
        selectedCategoryKey: Pm
      } = mm, {
        t: Fm
      } = (0, Lm.I)(), hm = null !== Pm && void 0 !== Pm ? Pm : "", bm = uB(Bm, hm), am = null === (Hm = Bm[hm]) || void 0 === Hm ? void 0 : Hm.items, km = null !== bm, [Rm, lm] = (0, dm.useState)({}), [Im, Nm] = (0, dm.useState)([]), [sm, pm] = (0, dm.useState)(!1), [Mm, Km] = (0, dm.useState)(null), [, Qm] = (0, dm.useState)(0), qm = (0, dm.useRef)(0), cm = (0, dm.useRef)({}), Xm = (0, dm.useRef)({
        items: am,
        pending: Rm,
        shopInfo: Bm,
        active: km,
        show: Dm,
        canAfford: mm.canAfford,
        buy: mm.buy
      });
      Xm.current = {
        items: am,
        pending: Rm,
        shopInfo: Bm,
        active: km,
        show: Dm,
        canAfford: mm.canAfford,
        buy: mm.buy
      };
      const tm = (0, dm.useCallback)((mm => {
        qm.current++;
        const Hm = qm.current;
        Nm((Um => [{
          id: Hm,
          text: mm
        }, ...Um].slice(0, 8))), Km(Hm)
      }), []);
      (0, dm.useEffect)((() => {
        if (null === Mm) return;
        const mm = setTimeout((() => {
          Km(null)
        }), RB.b);
        return () => {
          clearTimeout(mm)
        }
      }), [Mm]), (0, dm.useEffect)((() => {
        const Hm = mm.message;
        if (!Hm) return;
        const {
          shopInfo: Um,
          active: dm,
          items: xm
        } = Xm.current, Am = null !== Hm.categoryKey ? null !== uB(Um, Hm.categoryKey) : dm;
        (Am || dm) && tm(Hm.text), Am && lm((mm => CP(mm, (mm => {
          var Hm, Um;
          return !jP.has(null === xm || void 0 === xm || null === (Hm = xm[mm]) || void 0 === Hm || null === (Um = Hm.smp) || void 0 === Um ? void 0 : Um.kind)
        }))))
      }), [mm.message, tm]), (0, dm.useEffect)((() => {
        lm((mm => CP(mm, ((mm, Hm) => fB(null === am || void 0 === am ? void 0 : am[mm]) === Hm.snapshot))))
      }), [Bm, am]);
      const jm = Object.keys(Rm).length > 0;
      (0, dm.useEffect)((() => {
        if (!jm) return;
        const mm = setInterval((() => {
          const {
            pending: mm,
            items: Hm,
            show: Um
          } = Xm.current;
          if (!Um) return;
          Qm((mm => mm + 1));
          const dm = Date.now(),
            xm = Object.keys(mm).filter((Um => dm - mm[Um].at >= 12e3 && fB(null === Hm || void 0 === Hm ? void 0 : Hm[Um]) === mm[Um].snapshot));
          if (0 === xm.length) return;
          const Am = xm.some((Um => {
            var dm, xm;
            return "search" !== (null === Hm || void 0 === Hm || null === (dm = Hm[Um]) || void 0 === dm || null === (xm = dm.smp) || void 0 === xm ? void 0 : xm.kind) || mm[Um].resend
          }));
          for (const Dm of xm) cm.current[Dm] = dm;
          lm((mm => CP(mm, (mm => !xm.includes(mm))))), Am && tm(Fm("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(mm)
        }
      }), [jm]), (0, dm.useEffect)((() => {
        lm({})
      }), [hm]), (0, dm.useEffect)((() => {
        Dm || pm(!1)
      }), [Dm]);
      const Zm = (0, dm.useCallback)((function(mm, Hm) {
          let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: dm,
            pending: xm,
            canAfford: Am,
            buy: Dm
          } = Xm.current, Bm = null === dm || void 0 === dm ? void 0 : dm[mm];
          if (!Bm || mm in xm || !1 === Bm.canBuy) return !1;
          if (!Am(Bm, (0, YD.e)(Bm, Hm))) return !1;
          Dm(mm, Bm, Hm);
          const Pm = {
            snapshot: fB(Bm),
            at: Date.now(),
            resend: Um
          };
          return Xm.current.pending = {
            ...Xm.current.pending,
            [mm]: Pm
          }, lm((Hm => ({
            ...Hm,
            [mm]: Pm
          }))), !0
        }), []),
        Cm = (0, dm.useMemo)((() => ({
          shopInfo: Bm,
          categoryKey: hm,
          canAfford: mm.canAfford,
          isPending: mm => mm in Rm,
          gaveUpAt: mm => {
            var Hm;
            return null !== (Hm = cm.current[mm]) && void 0 !== Hm ? Hm : 0
          },
          act: Zm,
          notify: tm
        })), [Bm, hm, mm.canAfford, Rm, Zm, tm]),
        nm = Math.min(...Object.values(Rm).map((mm => mm.at))),
        om = jm && Date.now() - nm > 1500,
        zm = Im.length > 1,
        Jm = null !== (Um = null === (xm = Bm[hm]) || void 0 === xm ? void 0 : xm.customTitle) && void 0 !== Um ? Um : hm,
        um = null === (Am = Bm[hm]) || void 0 === Am ? void 0 : Am.description;
      let Tm = null;
      return "market" === bm ? Tm = (0, AH.jsx)(kP, {}) : "sell" === bm ? Tm = (0, AH.jsx)(IP, {}) : "collect" === bm ? Tm = (0, AH.jsx)(qP, {}) : "orders" === bm ? Tm = (0, AH.jsx)(XP, {}) : "myOrders" === bm && (Tm = (0, AH.jsx)(tP, {})), (0, AH.jsx)(GB.Provider, {
        value: Cm,
        children: (0, AH.jsx)("div", {
          className: "SmpShopHost",
          hidden: !km,
          children: (0, AH.jsxs)("div", {
            className: "SmpShop",
            children: [(0, AH.jsx)("header", {
              className: "SmpHeader",
              children: (0, AH.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, AH.jsxs)("h2", {
                  children: [bm && (0, AH.jsx)(Ym.d, {
                    name: ZP[bm]
                  }), Fm(Jm)]
                }), um && (0, AH.jsx)("p", {
                  children: (0, AH.jsx)(PB.d, {
                    text: um
                  })
                })]
              })
            }), (0, AH.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: Dm && Tm
            }), (0, AH.jsxs)("button", {
              type: "button",
              className: aU()("SmpStatus", {
                SmpStatusWaiting: jm,
                SmpStatusFresh: !jm && null !== Mm,
                SmpStatusHasHistory: zm
              }),
              "aria-live": "polite",
              "aria-expanded": zm ? sm : void 0,
              onClick: () => {
                zm && pm((mm => !mm))
              },
              children: [jm ? (0, AH.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, AH.jsx)(jB, {}), Fm(om ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : Im[0] ? (0, AH.jsx)("span", {
                className: "SmpStatusText",
                children: (0, AH.jsx)(PB.d, {
                  text: Im[0].text
                })
              }, Im[0].id) : (0, AH.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Fm("smpShop:ready")
              }), zm && (0, AH.jsx)("small", {
                children: Fm("smpShop:recentMessages", {
                  count: Im.length
                })
              })]
            }), sm && zm && (0, AH.jsx)(RU.d, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: Im.map((mm => (0, AH.jsx)("div", {
                children: (0, AH.jsx)(PB.d, {
                  text: mm.text
                })
              }, mm.id)))
            })]
          })
        })
      })
    }
    var oP = Um(2727),
      zP = Um(10598);
    const JP = "\x1floadout";

    function uP(mm) {
      const Hm = [];
      for (const Um in mm) {
        const dm = mm[Um].loadout;
        dm && Hm.push({
          categoryKey: Um,
          config: dm
        })
      }
      return Hm.sort(((mm, Hm) => TP(mm.config) - TP(Hm.config)))
    }

    function TP(mm) {
      return "gun" === mm.slot ? 0 : mm.tier
    }

    function eP(mm) {
      const Hm = [];
      for (const Um of (0, RB.l)(mm)) mm[Um].loadout ? Hm.includes(JP) || Hm.push(JP) : Hm.push(Um);
      return Hm
    }

    function SP(mm, Hm) {
      const Um = [];
      for (const dm in mm) {
        const xm = mm[dm].loadout;
        (null === xm || void 0 === xm ? void 0 : xm.kind) === Hm && Um.push({
          key: dm,
          item: mm[dm],
          meta: xm
        })
      }
      return Um.sort(((mm, Hm) => {
        const Um = gP(mm.meta) - gP(Hm.meta);
        return 0 !== Um ? Um : mm.meta.free !== Hm.meta.free ? mm.meta.free ? -1 : 1 : mm.key.localeCompare(Hm.key)
      }))
    }
    const rP = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function gP(mm) {
      return "gun" === mm.kind ? rP.indexOf(mm.gunClass) : 0
    }
    const yP = ["damage", "fireRate", "accuracy"];

    function EP(mm, Hm) {
      var Um, dm, xm;
      const Am = zP.c[mm];
      if (!Am) return null;
      const Dm = {
        ...Am,
        ...Hm
      };
      return {
        damage: Dm.damage * (null !== (Um = Dm.shotPelletCount) && void 0 !== Um ? Um : 1),
        fireRate: VP(Dm.fireRate, null !== (dm = Dm.burstCount) && void 0 !== dm ? dm : 1, null !== (xm = Dm.burstDelay) && void 0 !== xm ? xm : 0),
        accuracy: -(Dm.altInaccuracyStanding + Dm.altInaccuracyFromShot),
        clipSize: Dm.clipSize
      }
    }

    function VP(mm, Hm, Um) {
      return 6e4 * Hm / (6e4 / mm + (Hm - 1) * Um)
    }

    function WP(mm, Hm, Um, dm) {
      if ("accuracy" !== mm) return Um <= 0 ? 1 : Hm / Um;
      const xm = Math.sqrt(-dm) - Math.sqrt(-Um);
      return xm <= 0 ? 1 : 1 - (Math.sqrt(-Hm) - Math.sqrt(-Um)) / xm * .94
    }

    function OP(mm) {
      let {
        iconName: Hm
      } = mm;
      return Fm.gameBridge.lookup("isItemName", Hm) ? (0, AH.jsx)(UB.c, {
        itemName: Hm,
        amount: 1
      }) : (0, AH.jsx)(Ym.d, {
        name: Hm,
        className: "2x"
      })
    }

    function fP(mm) {
      let {
        currency: Hm,
        className: Um,
        iconRef: dm
      } = mm;
      return (0, AH.jsx)("span", {
        ref: dm,
        className: Um,
        style: {
          color: Hm.iconColour
        },
        children: (0, AH.jsx)(OP, {
          iconName: Hm.icon
        })
      })
    }
    const GP = {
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

    function wP(mm) {
      let {
        entry: Hm,
        stats: Um,
        bars: dm,
        compared: xm,
        buy: Am,
        canAfford: Dm,
        currency: Bm
      } = mm;
      const {
        t: Pm
      } = (0, Lm.I)(), {
        meta: Fm
      } = Hm;
      return (0, AH.jsxs)("div", {
        className: aU()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Fm.equipped,
          LoadoutCardLocked: !Fm.unlocked
        }),
        children: [!Fm.unlocked && (0, AH.jsx)(Ym.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, AH.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, AH.jsx)(UB.c, {
            itemName: Fm.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, AH.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, AH.jsx)("b", {
            children: Hm.key
          }), (0, AH.jsxs)("small", {
            children: [Pm(GP[Fm.gunClass]), Um && (0, AH.jsxs)(AH.Fragment, {
              children: [" \xb7 ", Pm("loadoutShop:rounds", {
                count: Um.clipSize
              })]
            })]
          })]
        }), Um && dm && (0, AH.jsx)("div", {
          className: "LoadoutStats",
          children: yP.map((mm => {
            const Hm = xm ? function(mm, Hm) {
              const Um = Math.max(Math.abs(mm), Math.abs(Hm), 1);
              return Math.abs(mm - Hm) / Um < .05 ? null : mm > Hm ? "better" : "worse"
            }(Um[mm], xm[mm]) : null;
            return (0, AH.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, AH.jsx)("span", {
                children: Pm(`loadoutShop:${mm}`)
              }), (0, AH.jsx)("div", {
                className: "LoadoutBar",
                children: (0, AH.jsx)("i", {
                  className: aU()({
                    LoadoutBarBetter: "better" === Hm,
                    LoadoutBarWorse: "worse" === Hm
                  }),
                  style: {
                    width: 100 * dm[mm] + "%"
                  }
                })
              })]
            }, mm)
          }))
        }), (0, AH.jsx)(iP, {
          entry: Hm,
          buy: Am,
          canAfford: Dm,
          currency: Bm
        })]
      })
    }

    function YP(mm) {
      let {
        entry: Hm,
        buy: Um,
        canAfford: dm,
        currency: xm
      } = mm;
      const {
        meta: Am
      } = Hm;
      return (0, AH.jsxs)("div", {
        className: aU()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Am.equipped,
          LoadoutCardLocked: !Am.unlocked
        }),
        children: [!Am.unlocked && (0, AH.jsx)(Ym.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, AH.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, AH.jsx)(Ym.d, {
            name: Am.icon
          })
        }), (0, AH.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, AH.jsx)("b", {
            children: Hm.key
          }), (0, AH.jsx)("small", {
            children: Am.description
          })]
        }), (0, AH.jsx)(iP, {
          entry: Hm,
          buy: Um,
          canAfford: dm,
          currency: xm
        })]
      })
    }

    function iP(mm) {
      let {
        entry: Hm,
        buy: Um,
        canAfford: dm,
        currency: xm
      } = mm;
      const {
        t: Am
      } = (0, Lm.I)(), {
        meta: Dm,
        item: Bm
      } = Hm, Pm = () => {
        Um(Hm.key, Bm)
      };
      return (0, AH.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [Dm.equipped && (0, AH.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, AH.jsx)(Ym.d, {
            name: "check"
          }), Am("loadoutShop:equipped")]
        }), Dm.unlocked && !Dm.equipped && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)("span", {
            className: "LoadoutCardState",
            children: Dm.free ? Am("loadoutShop:free") : Am("loadoutShop:owned")
          }), (0, AH.jsx)(wm.d, {
            className: "LoadoutCardButton",
            disabled: !dm,
            onClick: Pm,
            children: Am("loadoutShop:equip")
          })]
        }), !Dm.unlocked && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsxs)("span", {
            className: aU()("LoadoutPrice", {
              LoadoutPriceShort: !dm
            }),
            children: [xm && (0, AH.jsx)(fP, {
              currency: xm,
              className: "LoadoutPriceIcon"
            }), Bm.cost]
          }), (0, AH.jsx)(wm.h, {
            className: "LoadoutCardButton",
            disabled: !dm,
            onClick: Pm,
            children: Am("loadoutShop:unlock")
          })]
        })]
      })
    }

    function mL(mm) {
      let {
        shopInfo: Hm,
        selectedCategoryKey: Um,
        selectCategory: xm,
        buy: Am,
        canAfford: Dm,
        currencyAmounts: Bm
      } = mm;
      const {
        t: Pm
      } = (0, Lm.I)(), Fm = uP(Hm), {
        loadout: hm,
        items: bm
      } = Hm[Um], am = mm => Dm(mm, (0, YD.e)(mm, null)), km = {
        buy: (mm, Hm) => {
          am(Hm) && Am(mm, Hm)
        },
        affordable: am,
        currencyAmounts: Bm
      };
      return (0, AH.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, AH.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, AH.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, AH.jsx)("h2", {
              children: Pm("loadoutShop:title")
            }), (0, AH.jsx)("p", {
              children: Pm("loadoutShop:subtitle")
            })]
          }), (0, AH.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Fm.map((mm => {
              var Am, Dm;
              const {
                config: Pm
              } = mm;
              return (0, AH.jsxs)(dm.Fragment, {
                children: ["perk" === Pm.slot && (0, AH.jsx)(UL, {
                  points: Pm.points,
                  reached: (null !== (Am = null === Bm || void 0 === Bm || null === (Dm = Bm[Pm.pointsCurrency]) || void 0 === Dm ? void 0 : Dm.amount) && void 0 !== Am ? Am : 0) >= Pm.points
                }), (0, AH.jsx)(dL, {
                  slot: mm,
                  items: Hm[mm.categoryKey].items,
                  selected: mm.categoryKey === Um,
                  onClick: () => {
                    xm(mm.categoryKey)
                  }
                })]
              }, mm.categoryKey)
            }))
          }), (0, AH.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === hm || void 0 === hm ? void 0 : hm.slot) && (0, AH.jsx)(AL, {
              items: bm,
              ...km
            }), "perk" === (null === hm || void 0 === hm ? void 0 : hm.slot) && (0, AH.jsxs)(AH.Fragment, {
              children: [(0, AH.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Pm("loadoutShop:tierPicker", {
                  tier: hm.tier,
                  points: hm.points
                })
              }), (0, AH.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: SP(bm, "perk").map((mm => (0, AH.jsx)(YP, {
                  entry: mm,
                  buy: km.buy,
                  canAfford: am(mm.item),
                  currency: HL(Bm, mm.item)
                }, mm.key)))
              })]
            })]
          })]
        })
      })
    }

    function HL(mm, Hm) {
      return Hm.currency ? null === mm || void 0 === mm ? void 0 : mm[Hm.currency] : void 0
    }

    function UL(mm) {
      let {
        points: Hm,
        reached: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return (0, AH.jsxs)("div", {
        className: aU()("LoadoutStep", {
          LoadoutStepReached: Um
        }),
        title: dm("loadoutShop:pointsTooltip", {
          points: Hm
        }),
        children: [(0, AH.jsx)(Ym.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, AH.jsxs)("span", {
          children: [Um && (0, AH.jsx)(Ym.d, {
            name: "check"
          }), dm("loadoutShop:points", {
            points: Hm
          })]
        })]
      })
    }

    function dL(mm) {
      let {
        slot: Hm,
        items: Um,
        selected: dm,
        onClick: xm
      } = mm;
      const {
        t: Am
      } = (0, Lm.I)(), {
        config: Dm
      } = Hm, Bm = "gun" === Dm.slot ? xL(SP(Um, "gun")) : xL(SP(Um, "perk")), Pm = "gun" === Dm.slot ? Am("loadoutShop:gun") : Am("loadoutShop:tier", {
        tier: Dm.tier
      });
      return (0, AH.jsxs)("button", {
        type: "button",
        className: aU()("LoadoutSlot", {
          LoadoutSlotSelected: dm,
          LoadoutSlotEmpty: !Bm
        }),
        "data-pad-tab": !0,
        "data-pad-selected": dm ? "true" : void 0,
        "aria-pressed": dm,
        onClick: xm,
        children: [(0, AH.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Bm || void 0 === Bm ? void 0 : Bm.meta.kind) && (0, AH.jsx)(UB.c, {
            itemName: Bm.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Bm || void 0 === Bm ? void 0 : Bm.meta.kind) && (0, AH.jsx)(Ym.d, {
            name: Bm.meta.icon
          }), !Bm && (0, AH.jsx)(Ym.d, {
            name: "plus"
          })]
        }), (0, AH.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, AH.jsx)("small", {
            children: Pm
          }), (0, AH.jsx)("b", {
            children: Bm ? Bm.key : Am("gun" === Dm.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function xL(mm) {
      var Hm;
      return null !== (Hm = mm.find((mm => mm.meta.equipped))) && void 0 !== Hm ? Hm : null
    }

    function AL(mm) {
      let {
        items: Hm,
        buy: Um,
        affordable: dm,
        currencyAmounts: xm
      } = mm;
      const {
        t: Am
      } = (0, Lm.I)(), Dm = SP(Hm, "gun"), Bm = xL(Dm), Pm = {};
      for (const {
          meta: Lm
        }
        of Dm) {
        const mm = oP.c.get(`${Lm.gun}GunStats`),
          Hm = EP(Lm.gun, mm);
        Hm && (Pm[Lm.gun] = Hm)
      }
      const Fm = function(mm) {
          const Hm = {},
            Um = {};
          for (const xm of yP) {
            Hm[xm] = -1 / 0, Um[xm] = 1 / 0;
            for (const dm in mm) Hm[xm] = Math.max(Hm[xm], mm[dm][xm]), Um[xm] = Math.min(Um[xm], mm[dm][xm])
          }
          const dm = {};
          for (const xm in mm) {
            dm[xm] = {};
            for (const Am of yP) dm[xm][Am] = Math.max(.06, WP(Am, mm[xm][Am], Hm[Am], Um[Am]))
          }
          return dm
        }(Pm),
        hm = Bm ? Pm[Bm.meta.gun] : void 0,
        [bm, am] = Am("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, AH.jsxs)(AH.Fragment, {
        children: [Bm && (0, AH.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [bm, (0, AH.jsx)("b", {
            className: "LoadoutGold",
            children: Bm.key
          }), am]
        }), (0, AH.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Dm.map((mm => (0, AH.jsx)(wP, {
            entry: mm,
            stats: Pm[mm.meta.gun],
            bars: Fm[mm.meta.gun],
            compared: mm.meta.equipped ? void 0 : hm,
            buy: Um,
            canAfford: dm(mm.item),
            currency: HL(xm, mm.item)
          }, mm.key)))
        })]
      })
    }
    var DL = Um(2438),
      BL = Um(2308);
    const PL = (0, dm.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var LL = Um(6720),
      FL = Um(40059);

    function hL(mm, Hm, Um) {
      const dm = mm.filter((mm => mm !== Hm));
      return dm.splice(Um, 0, Hm), dm
    }

    function bL(mm, Hm) {
      return mm.length === Hm.length && mm.every(((mm, Um) => mm === Hm[Um]))
    }
    var aL = Um(40069);

    function kL(mm) {
      let {
        count: Hm,
        max: Um,
        canReset: xm,
        onReset: Am,
        onDone: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Lm.I)(), [Pm, Fm] = (0, dm.useState)(!1);
      return (0, dm.useEffect)((() => {
        if (!Pm) return;
        const mm = window.setTimeout((() => {
          Fm(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(mm)
        }
      }), [Pm]), (0, AH.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, AH.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: Bm("bedwarsShop:editing")
        }), (0, AH.jsxs)(RU.d, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: aU()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: Hm >= Um
          }),
          title: Bm("bedwarsShop:pinnedCount", {
            pinned: Hm,
            max: Um
          }),
          children: [(0, AH.jsx)(Ym.d, {
            name: "thumbs-up"
          }), Hm, "/", Um]
        }), (0, AH.jsxs)(RU.d, {
          level: 3,
          surface: "raised",
          interactive: xm,
          as: "button",
          type: "button",
          className: aU()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Pm
          }),
          disabled: !xm,
          "aria-label": Bm("bedwarsShop:resetQuickBuy"),
          title: Bm("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Pm ? (Fm(!1), Am()) : Fm(!0)
          },
          children: [(0, AH.jsx)(Ym.d, {
            name: "rotate-left"
          }), Pm && Bm("bedwarsShop:resetConfirm")]
        }), (0, AH.jsxs)(RU.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: Dm,
          children: [(0, AH.jsx)(Ym.d, {
            name: "check"
          }), Bm("bedwarsShop:done")]
        })]
      })
    }
    var RL = Um(40075),
      lL = Um(1968);

    function IL(mm) {
      let {
        item: Hm,
        state: Um,
        currency: dm
      } = mm;
      const {
        t: xm
      } = (0, Lm.I)();
      if ((0, FL.u)(Um)) {
        var Am;
        const mm = null === (Am = Hm.bedwars) || void 0 === Am ? void 0 : Am.tiers,
          dm = void 0 !== mm && mm.owned >= mm.total;
        return (0, AH.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, AH.jsx)(Ym.d, {
            name: "done" === Um ? "check" : "xmark"
          }), dm && xm("bedwarsShop:max"), !dm && Hm.buyButtonText && (0, AH.jsx)(PB.d, {
            text: Hm.buyButtonText
          })]
        })
      }
      return (0, AH.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [dm && (0, AH.jsx)(fP, {
          currency: dm,
          className: "BedwarsTilePriceIcon"
        }), (0, AH.jsx)("b", {
          children: (0, YD.e)(Hm, null)
        }), "short" === Um && (0, AH.jsx)(Ym.d, {
          name: "lock"
        })]
      })
    }

    function NL(mm) {
      let {
        paid: Hm,
        price: Um
      } = mm;
      return (0, AH.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, AH.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * Hm / Um + "%"
          }
        }), (0, AH.jsxs)("b", {
          children: [Hm, "/", Um]
        })]
      })
    }

    function sL(mm) {
      var Hm;
      let {
        item: Um
      } = mm;
      return (0, AH.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, AH.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Um.image && (0, AH.jsx)(xB, {
            item: Um
          }), (null !== (Hm = Um.amount) && void 0 !== Hm ? Hm : 0) > 1 && (0, AH.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Um.amount
          })]
        })
      })
    }

    function pL(mm) {
      var Hm, Um, xm, Am, Dm, Bm;
      let {
        itemKey: Pm,
        keyCode: Fm,
        touch: hm,
        item: bm,
        state: am,
        currency: km,
        waiting: Rm,
        actions: lm
      } = mm;
      const {
        t: Im
      } = (0, Lm.I)(), Nm = (0, dm.useRef)(null), sm = (0, dm.useRef)({
        itemKey: Pm,
        state: am,
        actions: lm
      });
      sm.current = {
        itemKey: Pm,
        state: am,
        actions: lm
      };
      const pm = (0, dm.useRef)(null),
        Mm = (0, dm.useRef)(0),
        Km = (0, dm.useRef)(0),
        Qm = (0, dm.useRef)(null),
        qm = (0, dm.useRef)(!1),
        cm = !0 === (null === (Hm = bm.bedwars) || void 0 === Hm ? void 0 : Hm.stackable),
        Xm = null === (Um = bm.bedwars) || void 0 === Um ? void 0 : Um.board,
        tm = () => {
          var mm, Hm;
          window.clearTimeout(Mm.current), window.clearInterval(Km.current), null === (mm = Qm.current) || void 0 === mm || mm.abort(), Qm.current = null, pm.current = null, null === (Hm = Nm.current) || void 0 === Hm || Hm.classList.remove("BedwarsTileHolding")
        };
      (0, dm.useEffect)((() => tm), []);
      const jm = (0, FL.u)(am);
      return (0, AH.jsxs)(RU.d, {
        as: "button",
        level: 3,
        interactive: !jm,
        ref: Nm,
        type: "button",
        className: aU()("BedwarsTile", `BedwarsTile-${am}`),
        "data-key-code": null !== Fm && void 0 !== Fm ? Fm : void 0,
        "aria-disabled": jm || void 0,
        "data-pad-repeat": null !== (xm = (0, bB.d)(bm)) && void 0 !== xm ? xm : void 0,
        "data-pad-repeat-wait": Rm || void 0,
        onPointerDown: mm => {
          if (mm.button > 0 || (0, hB.r)(mm.nativeEvent)) return;
          tm(), qm.current = !1, pm.current = {
            x: mm.clientX,
            y: mm.clientY
          };
          const Hm = "mouse" !== mm.pointerType;
          Mm.current = window.setTimeout((() => {
            (mm => {
              const Hm = Nm.current;
              if (!pm.current || !Hm) return;
              const Um = cm && "buy" === sm.current.state;
              if ((Um || mm) && (qm.current = !0, (0, NB.s)(), mm && sm.current.actions.showTip(sm.current.itemKey, Hm), Um && sm.current.actions.attempt(sm.current.itemKey, Hm, !1))) {
                Hm.classList.add("BedwarsTileHolding");
                const mm = new AbortController;
                window.addEventListener("pointerdown", tm, {
                  capture: !0,
                  signal: mm.signal
                }), window.addEventListener("blur", tm, {
                  signal: mm.signal
                }), document.addEventListener("visibilitychange", tm, {
                  signal: mm.signal
                }), Qm.current = mm;
                let Um = 0;
                Km.current = window.setInterval((() => {
                  (++Um > 16 || !sm.current.actions.attempt(sm.current.itemKey, Hm, !0)) && tm()
                }), 250)
              }
            })(Hm)
          }), 380)
        },
        onPointerMove: mm => {
          const Hm = pm.current;
          !Hm || qm.current || (0, lL.b)(Hm, mm) || window.clearTimeout(Mm.current)
        },
        onPointerUp: tm,
        onPointerCancel: tm,
        onPointerLeave: mm => {
          tm(), "mouse" === mm.pointerType && lm.showTip(null, null)
        },
        onPointerEnter: mm => {
          "mouse" === mm.pointerType && Nm.current && lm.showTip(Pm, Nm.current)
        },
        onContextMenu: mm => {
          mm.preventDefault()
        },
        onClick: mm => {
          const Hm = qm.current && mm.detail > 0;
          mm.detail > 0 && (qm.current = !1), Hm || Nm.current && lm.attempt(Pm, Nm.current, !1)
        },
        children: [(Fm || hm || bm.badge) && (0, AH.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Fm && (0, AH.jsx)(wx.e, {
            keyCode: Fm,
            padHidesKey: !0
          }), hm && (0, AH.jsx)(RU.d, {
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
              mm.stopPropagation(), lm.showTip(Pm, Nm.current)
            },
            children: (0, AH.jsx)(Ym.d, {
              name: "circle-info"
            })
          }), bm.badge && (0, AH.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, AH.jsx)(PB.d, {
              text: bm.badge.text
            })
          })]
        }), (null === (Am = bm.bedwars) || void 0 === Am ? void 0 : Am.tiers) && (0, AH.jsx)(RL.e, {
          owned: bm.bedwars.tiers.owned,
          total: bm.bedwars.tiers.total
        }), (0, AH.jsx)(sL, {
          item: bm
        }), (0, AH.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Xm && Im(`bedwarsShop:${Xm}`), !Xm && (0, AH.jsx)(PB.d, {
            text: null !== (Dm = bm.customTitle) && void 0 !== Dm ? Dm : Pm
          })]
        }), Xm && (0, AH.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, AH.jsx)(PB.d, {
            text: bm.description
          })
        }), (null === (Bm = bm.bedwars) || void 0 === Bm ? void 0 : Bm.chipIn) && (0, AH.jsx)(NL, {
          paid: bm.bedwars.chipIn.paid,
          price: bm.bedwars.chipIn.price
        }), (0, AH.jsx)(IL, {
          item: bm,
          state: am,
          currency: km
        })]
      })
    }

    function ML(mm) {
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

    function KL(mm) {
      var Hm, Um;
      let {
        itemKey: dm,
        item: xm,
        className: Am,
        corner: Dm,
        extra: Bm,
        bar: Pm,
        ...Lm
      } = mm;
      return (0, AH.jsxs)(RU.d, {
        as: "button",
        level: 3,
        type: "button",
        className: aU()("BedwarsTile", "BedwarsEditTile", Am),
        onContextMenu: mm => {
          mm.preventDefault()
        },
        ...Lm,
        children: [(0, AH.jsx)("span", {
          className: "BedwarsTileCorner",
          children: Dm
        }), Bm, (null === (Hm = xm.bedwars) || void 0 === Hm ? void 0 : Hm.tiers) && (0, AH.jsx)(RL.e, {
          owned: xm.bedwars.tiers.owned,
          total: xm.bedwars.tiers.total
        }), (0, AH.jsx)(sL, {
          item: xm
        }), (0, AH.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, AH.jsx)(PB.d, {
            text: null !== (Um = xm.customTitle) && void 0 !== Um ? Um : dm
          })
        }), Pm]
      })
    }

    function QL(mm) {
      let {
        shopInfo: Hm,
        categoryKey: Um,
        editable: xm,
        draft: Am,
        setDraft: Dm,
        touch: Bm,
        tileStateOf: Pm,
        currencyOf: Fm,
        keyCodes: hm
      } = mm;
      const {
        t: bm
      } = (0, Lm.I)(), am = xm.maxPins, [km, Rm] = (0, dm.useState)(null), lm = null !== km && Am.includes(km) ? km : null, Im = function(mm) {
        const [Hm, Um] = (0, dm.useState)(null), xm = (0, dm.useRef)(null), Am = (0, dm.useRef)(null), Dm = (0, dm.useRef)(!1), Bm = (0, dm.useRef)(mm);
        return Bm.current = mm, (0, dm.useEffect)((() => () => {
          var mm;
          null === (mm = Am.current) || void 0 === mm || mm.abort()
        }), []), {
          dragging: Hm,
          ghostRef: xm,
          onPointerDown: (mm, Hm) => {
            var dm;
            if (Dm.current = !1, Hm.button > 0 || (0, hB.r)(Hm.nativeEvent)) return;
            null === (dm = Am.current) || void 0 === dm || dm.abort();
            const Pm = new AbortController;
            Am.current = Pm;
            const Lm = {
                x: Hm.clientX,
                y: Hm.clientY
              },
              Fm = Hm.pointerId;
            let hm = !1;
            window.addEventListener("pointermove", (Hm => {
              if (Hm.pointerId !== Fm || !hm && (0, lL.b)(Lm, Hm)) return;
              hm || (hm = !0, (0, NB.s)(), Um({
                pin: mm,
                x: Hm.clientX,
                y: Hm.clientY
              }));
              const dm = xm.current;
              dm && (dm.style.left = `${Hm.clientX}px`, dm.style.top = `${Hm.clientY}px`), Bm.current(mm, Hm.clientX, Hm.clientY)
            }), {
              signal: Pm.signal
            });
            const bm = mm => {
              mm.pointerId === Fm && (Pm.abort(), hm && (Dm.current = !0, Um(null)))
            };
            window.addEventListener("pointerup", bm, {
              signal: Pm.signal
            }), window.addEventListener("pointercancel", bm, {
              signal: Pm.signal
            })
          },
          endsDrag: () => {
            const mm = Dm.current;
            return Dm.current = !1, mm
          }
        }
      }(((mm, Hm, Um) => {
        var dm;
        const xm = null === (dm = document.elementFromPoint(Hm, Um)) || void 0 === dm ? void 0 : dm.closest("[data-qb-slot]"),
          Bm = xm ? Math.min(Number(xm.dataset.qbSlot), Am.length - 1) : -1; - 1 !== Bm && Am[Bm] !== mm && Dm(hL(Am, mm, Bm))
      })), Nm = Hm[Um].items;
      if (Um !== xm.categoryKey) return (0, AH.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, FL.J)(Nm).map((mm => {
          var Hm;
          const Um = Nm[mm],
            dm = null === (Hm = Um.bedwars) || void 0 === Hm ? void 0 : Hm.pin,
            xm = void 0 !== dm && Am.includes(dm);
          return (0, AH.jsx)(KL, {
            itemKey: mm,
            item: Um,
            className: aU()({
              BedwarsEditTilePinned: xm,
              BedwarsEditTileOff: void 0 === dm || !xm && Am.length >= am
            }),
            "aria-disabled": void 0 === dm || void 0,
            "aria-pressed": xm,
            corner: null,
            bar: (0, AH.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, AH.jsx)(Ym.d, {
                name: xm ? "check" : "plus"
              }), bm(xm ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: mm => {
              const Hm = void 0 === dm ? null : function(mm, Hm, Um) {
                return mm.includes(Hm) ? mm.filter((mm => mm !== Hm)) : mm.length < Um ? [...mm, Hm] : null
              }(Am, dm, am);
              Hm ? Dm(Hm) : ML(mm.currentTarget)
            }
          }, mm)
        }))
      });
      const sm = function(mm) {
          const Hm = new Map;
          for (const {
              categoryKey: dm,
              tab: xm
            }
            of(0, FL.i)(mm)) {
            if (null === xm || "quickBuy" === xm) continue;
            const Am = mm[dm].items;
            for (const mm in Am) {
              var Um;
              const xm = null === (Um = Am[mm].bedwars) || void 0 === Um ? void 0 : Um.pin;
              void 0 === xm || Hm.has(xm) || Hm.set(xm, {
                categoryKey: dm,
                itemKey: mm
              })
            }
          }
          return Hm
        }(Hm),
        pm = Am.flatMap((mm => {
          const Um = sm.get(mm);
          return Um ? [{
            pin: mm,
            ...Um,
            item: Hm[Um.categoryKey].items[Um.itemKey]
          }] : []
        })),
        Mm = function(mm) {
          return (0, FL.J)(mm).filter((Hm => {
            var Um;
            return void 0 === (null === (Um = mm[Hm].bedwars) || void 0 === Um ? void 0 : Um.pin)
          }))
        }(Nm),
        Km = Math.max(0, am - pm.length),
        Qm = Im.dragging && sm.get(Im.dragging.pin),
        qm = mm => {
          null !== lm && Dm(hL(Am, lm, Math.min(mm, Am.length - 1))), Rm(null)
        };
      return (0, AH.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [pm.map(((mm, Hm) => {
          var Um, dm;
          let {
            pin: xm,
            itemKey: Lm,
            item: am
          } = mm;
          const km = Bm ? null : null !== (Um = hm[Hm]) && void 0 !== Um ? Um : null;
          return (0, AH.jsx)(KL, {
            itemKey: Lm,
            item: am,
            className: aU()("BedwarsEditTileMovable", `BedwarsTile-${Pm(am)}`, {
              BedwarsEditTileSelected: lm === xm,
              BedwarsEditTileDragging: (null === (dm = Im.dragging) || void 0 === dm ? void 0 : dm.pin) === xm
            }),
            "data-qb-slot": Hm,
            "data-pad-key": `quickBuy-${xm}`,
            "aria-pressed": lm === xm,
            corner: (0, AH.jsxs)(AH.Fragment, {
              children: [km && (0, AH.jsx)(wx.e, {
                keyCode: km,
                padHidesKey: !0
              }), Bm && (0, AH.jsx)(Ym.d, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, AH.jsx)(RU.d, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "data-click-sound": "on",
              "aria-label": bm("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: mm => {
                mm.stopPropagation()
              },
              onClick: mm => {
                mm.stopPropagation(), Rm(null), Dm(Am.filter((mm => mm !== xm)))
              },
              children: (0, AH.jsx)(Ym.d, {
                name: "xmark"
              })
            }),
            bar: (0, AH.jsx)(IL, {
              item: am,
              state: Pm(am),
              currency: Fm(am)
            }),
            onPointerDown: mm => {
              Im.onPointerDown(xm, mm)
            },
            onClick: () => {
              Im.endsDrag() || (null === lm || lm === xm ? Rm(lm === xm ? null : xm) : qm(Hm))
            }
          }, xm)
        })), Mm.map(((mm, Hm) => {
          var Um;
          const dm = Nm[mm],
            xm = Bm ? null : null !== (Um = hm[pm.length + Hm]) && void 0 !== Um ? Um : null;
          return (0, AH.jsx)(KL, {
            itemKey: mm,
            item: dm,
            className: aU()("BedwarsEditTileLocked", `BedwarsTile-${Pm(dm)}`),
            "data-qb-slot": pm.length + Hm,
            title: bm("bedwarsShop:luckyLocked"),
            corner: (0, AH.jsxs)(AH.Fragment, {
              children: [xm && (0, AH.jsx)(wx.e, {
                keyCode: xm,
                padHidesKey: !0
              }), dm.badge && (0, AH.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, AH.jsx)(PB.d, {
                  text: dm.badge.text
                })
              })]
            }),
            extra: (0, AH.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, AH.jsx)(Ym.d, {
                name: "lock"
              })
            }),
            bar: (0, AH.jsx)(IL, {
              item: dm,
              state: Pm(dm),
              currency: Fm(dm)
            }),
            onClick: mm => {
              null === lm ? ML(mm.currentTarget) : qm(Am.length - 1)
            }
          }, mm)
        })), Array.from({
          length: Km
        }, ((mm, Hm) => (0, AH.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": pm.length + Mm.length + Hm,
          children: (0, AH.jsx)(Ym.d, {
            name: "plus"
          })
        }, Hm))), Im.dragging && Qm && (0, AH.jsx)("span", {
          ref: Im.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: Im.dragging.x,
            top: Im.dragging.y
          },
          children: (0, AH.jsx)(xB, {
            item: Hm[Qm.categoryKey].items[Qm.itemKey]
          })
        })]
      })
    }
    var qL = Um(2734);
    const cL = {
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
      vL = new Map([
        [qL.k, "shield-halved"],
        [qL.o, "gavel"],
        [qL.s, "hammer"]
      ]);

    function XL(mm) {
      let {
        tabs: Hm,
        labels: Um,
        named: dm,
        selectedCategoryKey: xm,
        selectCategory: Am,
        traderDot: Dm,
        disabled: Bm,
        editKey: Pm,
        manageLobby: Fm
      } = mm;
      const {
        t: hm
      } = (0, Lm.I)();
      return (0, AH.jsxs)("nav", {
        className: aU()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: dm
        }),
        "data-pad-tabs": "2",
        children: [Hm.map(((mm, Hm) => {
          var Pm;
          const {
            categoryKey: Lm,
            tab: Fm
          } = mm, hm = Lm === xm, bm = Um[Hm], am = Bm(mm);
          return (0, AH.jsxs)(RU.d, {
            level: 3,
            surface: "raised",
            interactive: !am,
            as: "button",
            type: "button",
            className: aU()("BedwarsShopTab", {
              BedwarsShopTabSelected: hm
            }),
            "aria-label": dm ? void 0 : bm,
            title: dm ? void 0 : bm,
            "aria-pressed": hm,
            disabled: am,
            "data-pad-tab": !0,
            "data-pad-selected": hm ? "true" : void 0,
            "data-pad-default-focus": hm && (0, bB.h)(Lm) || void 0,
            onClick: () => {
              Am(Lm)
            },
            children: [(0, AH.jsx)(Ym.d, {
              name: null === Fm ? null !== (Pm = vL.get(Lm)) && void 0 !== Pm ? Pm : "list" : cL[Fm]
            }), dm && (0, AH.jsx)("span", {
              className: "BedwarsShopTabName",
              children: bm
            }), (0, FL.x)(Fm) && !hm && Dm && (0, AH.jsx)(DB.b, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, Lm)
        })), Pm && (0, AH.jsx)(RU.d, {
          level: 3,
          surface: "raised",
          interactive: !Pm.disabled,
          as: "button",
          type: "button",
          className: aU()("BedwarsShopTab", {
            "BedwarsShopTabSelected BedwarsShopTabDone": Pm.editing
          }),
          "aria-label": hm(Pm.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: hm(Pm.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Pm.editing,
          disabled: Pm.disabled,
          onClick: Pm.toggle,
          children: (0, AH.jsx)(Ym.d, {
            name: Pm.editing ? "check" : "pen"
          })
        }), Fm && (0, AH.jsx)(RU.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": hm("lobbyManageEntry:manageLobby"),
          title: hm("lobbyManageEntry:manageLobby"),
          onClick: Fm,
          "data-pad-destructive": !0,
          children: (0, AH.jsx)(Ym.d, {
            name: "users-gear"
          })
        })]
      })
    }

    function tL(mm) {
      var Hm;
      const Um = function(mm) {
          var Hm;
          const Um = (0, FL.i)(mm).find((mm => {
              let {
                tab: Hm
              } = mm;
              return "quickBuy" === Hm
            })),
            dm = Um && (null === (Hm = mm[Um.categoryKey].bedwars) || void 0 === Hm ? void 0 : Hm.quickBuy);
          return Um && dm ? {
            categoryKey: Um.categoryKey,
            ...dm
          } : null
        }(mm),
        [xm, Am] = (0, dm.useState)(null),
        Dm = (0, dm.useRef)(xm);
      Dm.current = xm;
      const Bm = null === Um || void 0 === Um ? void 0 : Um.pins,
        Pm = (0, dm.useRef)(Bm);
      Pm.current = Bm;
      const [Lm, hm] = (0, dm.useState)(null), bm = () => {
        var mm;
        const Hm = Dm.current;
        if (!Hm) return null;
        const Um = null !== (mm = Pm.current) && void 0 !== mm ? mm : Hm.from;
        return bL(Hm.pins, Hm.from) || bL(Hm.pins, Um) ? null : (Fm.gameBridge.send("saveBedwarsQuickBuy", {
          pins: Hm.pins
        }), Um)
      }, am = () => {
        const mm = bm();
        mm && hm(mm), Am(null)
      }, km = null !== Um;
      (0, dm.useEffect)((() => {
        !km && Dm.current && am()
      }), [km]), (0, dm.useEffect)((() => () => {
        bm()
      }), []);
      const Rm = null !== Lm && void 0 !== Bm && bL(Bm, Lm);
      return Lm && !Rm && hm(null), {
        editable: Um,
        saving: Rm,
        draft: null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.pins) && void 0 !== Hm ? Hm : null,
        setDraft: mm => {
          Am((Hm => Hm && {
            from: Hm.from,
            pins: mm
          }))
        },
        start: () => {
          Um && Am({
            from: Um.pins,
            pins: [...Um.pins]
          })
        },
        finish: am
      }
    }

    function jL(mm) {
      let {
        scrollerRef: Hm
      } = mm;
      const Um = (0, dm.useRef)(null),
        xm = (0, dm.useRef)(null);
      (0, dm.useEffect)((() => {
        const mm = Hm.current,
          dm = Um.current,
          Am = xm.current;
        if (!mm || !dm || !Am) return;
        const Dm = () => {
          const Hm = mm.clientHeight / Math.max(1, mm.scrollHeight);
          dm.classList.toggle("BedwarsShopScrollbarIdle", mm.scrollHeight - mm.clientHeight <= 1);
          const Um = Math.max(28, Math.round(dm.clientHeight * Math.min(1, Hm))),
            xm = Math.max(1, mm.scrollHeight - mm.clientHeight);
          Am.style.height = `${Um}px`, Am.style.transform = `translateY(${Math.round((dm.clientHeight-Um)*mm.scrollTop/xm)}px)`
        };
        Dm(), mm.addEventListener("scroll", Dm, {
          passive: !0
        });
        const Bm = new ResizeObserver(Dm);
        return Bm.observe(mm), mm.firstElementChild && Bm.observe(mm.firstElementChild), () => {
          mm.removeEventListener("scroll", Dm), Bm.disconnect()
        }
      }), [Hm]);
      return (0, AH.jsx)("div", {
        ref: Um,
        className: "BedwarsShopScrollbar",
        onPointerDown: mm => {
          const Um = Hm.current,
            dm = xm.current;
          if (!Um || !dm || mm.target !== mm.currentTarget) return;
          const Am = mm.clientY < dm.getBoundingClientRect().top;
          Um.scrollBy({
            top: (Am ? -1 : 1) * Um.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, AH.jsx)(RU.d, {
          level: 2,
          surface: "control",
          ref: xm,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: mm => {
            const dm = Hm.current,
              Am = Um.current,
              Dm = xm.current;
            if (!dm || !Am || !Dm) return;
            mm.preventDefault(), mm.stopPropagation(), Dm.setPointerCapture(mm.pointerId);
            const Bm = mm.clientY,
              Pm = dm.scrollTop,
              Lm = (dm.scrollHeight - dm.clientHeight) / Math.max(1, Am.clientHeight - Dm.offsetHeight),
              Fm = mm => {
                dm.scrollTop = Pm + (mm.clientY - Bm) * Lm
              },
              hm = () => {
                Dm.removeEventListener("pointermove", Fm), Dm.removeEventListener("pointerup", hm), Dm.removeEventListener("pointercancel", hm)
              };
            Dm.addEventListener("pointermove", Fm), Dm.addEventListener("pointerup", hm), Dm.addEventListener("pointercancel", hm)
          }
        })
      })
    }
    var ZL = Um(10687),
      CL = Um(5359),
      nL = Um(40082);

    function oL(mm) {
      let {
        currencyAmounts: Hm,
        fx: Um,
        onFxEnd: dm
      } = mm;
      return (0, AH.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Hm && zL(Object.keys(Hm)).map((mm => {
          const xm = Hm[mm];
          return xm.hidden ? null : (0, AH.jsx)(JL, {
            currency: mm,
            info: xm,
            fx: Um.filter((Hm => Hm.currency === mm)),
            onFxEnd: dm
          }, mm)
        }))
      })
    }

    function zL(mm) {
      const Hm = mm => {
        const Hm = nL.c.indexOf(mm);
        return -1 === Hm ? nL.c.length : Hm
      };
      return [...mm].sort(((mm, Um) => Hm(mm) - Hm(Um)))
    }

    function JL(mm) {
      var Hm;
      let {
        currency: Um,
        info: xm,
        fx: Am,
        onFxEnd: Dm
      } = mm;
      const Bm = (0, dm.useRef)(null),
        Pm = (0, dm.useRef)(null);
      (0, CL.i)(Um, Pm);
      const Lm = (0, CL.j)(Um, xm.amount),
        Fm = null === (Hm = Am.findLast((mm => null === mm.amount))) || void 0 === Hm ? void 0 : Hm.id;
      return (0, dm.useEffect)((() => {
        var mm;
        void 0 !== Fm && (null === (mm = Bm.current) || void 0 === mm || mm.animate([{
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
      }), [Fm]), (0, AH.jsxs)(RU.d, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: Bm,
        className: aU()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Lm
        }),
        title: Um,
        children: [(0, AH.jsx)(fP, {
          currency: xm,
          className: "BedwarsShopChipIcon",
          iconRef: Pm
        }), (0, AH.jsx)("b", {
          children: (0, ZL.c)(Lm, 4)
        }), Am.map((mm => (0, AH.jsx)("i", {
          className: null === mm.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            Dm(mm.id)
          },
          children: null !== mm.amount && `-${mm.amount}`
        }, mm.id)))]
      })
    }
    const uL = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const TL = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let eL = !1;

    function SL() {
      return !eL
    }
    const rL = ["upgrades", "luckyUpgrades"],
      gL = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function yL(mm) {
      var Hm, Um, xm;
      const {
        shopInfo: Am,
        selectedCategoryKey: Dm,
        selectCategory: Bm,
        canAfford: Pm,
        currencyAmounts: Fm,
        awaitingPurchase: hm,
        message: bm,
        renderCategoryRows: km,
        manageLobby: Rm
      } = mm, {
        t: lm
      } = (0, Lm.I)(), {
        isTouchScreen: Im
      } = (0, am.l)(["isTouchScreen"]), Nm = !0 === (null === (Hm = (0, aL.f)()) || void 0 === Hm ? void 0 : Hm.goldDot), sm = (0, dm.useContext)(PL), pm = (0, Od.l)(FL.e), Mm = (0, FL.d)(Am, pm), Km = (0, FL.B)(Am, Mm), Qm = (0, FL.Q)(Am, Mm, pm), qm = (0, dm.useRef)(null), cm = (0, dm.useRef)(null), Xm = (0, dm.useRef)(null), tm = (0, dm.useRef)(0), [jm, Zm] = (0, dm.useState)(null), [Cm, nm] = (0, dm.useState)([]), [om, zm] = (0, dm.useState)([]), Jm = tL(Am), um = Jm.draft, Tm = (0, FL.i)(Am), em = (0, dm.useRef)(null), Sm = Tm.map((mm => {
        var Hm;
        let {
          categoryKey: Um,
          tab: dm
        } = mm;
        return lm(null === dm ? null !== (Hm = Am[Um].customTitle) && void 0 !== Hm ? Hm : Um : `bedwarsShop:${dm}`)
      })), rm = [...Sm, Rm && "manageLobby", Jm.editable && "editQuickBuy", um && "editing"].join(), gm = function(mm, Hm) {
        const [Um, xm] = (0, dm.useState)(""), [Am, Dm] = (0, dm.useState)("measureIcons"), Bm = (0, dm.useRef)(0), [Pm, Lm] = (0, dm.useState)(""), Fm = `${Um}|${Hm}`, hm = (0, dm.useRef)(null);
        return (0, dm.useLayoutEffect)((() => {
          const Hm = mm.current;
          if (!Hm) return;
          const Um = new ResizeObserver((() => {
            var mm, Um;
            const dm = Hm.querySelector(uL);
            xm(`${Hm.offsetWidth}:${null!==(mm=null===dm||void 0===dm?void 0:dm.offsetWidth)&&void 0!==mm?mm:0}x${null!==(Um=null===dm||void 0===dm?void 0:dm.offsetHeight)&&void 0!==Um?Um:0}`)
          }));
          return Um.observe(Hm), hm.current = Um, () => {
            Um.disconnect(), hm.current = null
          }
        }), [mm]), (0, dm.useLayoutEffect)((() => {
          var Hm;
          const Um = hm.current,
            dm = null === (Hm = mm.current) || void 0 === Hm ? void 0 : Hm.querySelector(uL);
          if (Um && dm) return Um.observe(dm), () => {
            Um.unobserve(dm)
          }
        }), [mm, Hm]), (0, dm.useLayoutEffect)((() => {
          Dm("measureIcons")
        }), [Um, Hm]), (0, dm.useLayoutEffect)((() => {
          const Hm = mm.current;
          if (Hm && 0 !== Hm.offsetWidth)
            if ("measureIcons" === Am) Bm.current = Hm.offsetHeight, Dm("measureNames");
            else if ("measureNames" === Am) {
            Lm(Fm);
            const mm = Hm.querySelector(".BedwarsShopTabs"),
              Um = Hm.getBoundingClientRect().right - parseFloat(getComputedStyle(Hm).paddingRight),
              dm = Hm.scrollWidth > Hm.clientWidth + 1 || null !== mm && mm.getBoundingClientRect().right > Um + 1;
            Dm(Hm.offsetHeight > Bm.current || dm ? "icons" : "names")
          }
        }), [Am, Um, mm, Fm]), {
          named: "names" === Am || "measureNames" === Am,
          settled: ("names" === Am || "icons" === Am) && Pm === Fm
        }
      }(em, rm), ym = function(mm, Hm, Um, xm, Am) {
        const [Dm, Bm] = (0, dm.useState)(""), [Pm, Lm] = (0, dm.useState)(!1);
        return (0, dm.useLayoutEffect)((() => {
          const Hm = mm.current;
          if (!Hm) return;
          const Um = new ResizeObserver((() => {
            Bm(`${Hm.offsetWidth}x${Hm.offsetHeight}`)
          }));
          return Um.observe(Hm), () => {
            Um.disconnect()
          }
        }), [mm]), (0, dm.useLayoutEffect)((() => {
          Lm(!1)
        }), [Dm, xm]), (0, dm.useLayoutEffect)((() => {
          const mm = Hm.current,
            dm = Um.current;
          !Pm && Am && mm && dm && mm.offsetHeight > 0 && dm.offsetHeight > mm.offsetHeight + 1 && Lm(!0)
        }), [Hm, Um, Pm, Am, Dm, xm]), Pm
      }(qm, cm, Xm, `${Qm}|${rm}`, gm.settled), Em = null === (Um = Tm.find((mm => mm.categoryKey === Dm))) || void 0 === Um ? void 0 : Um.tab, Vm = (0, FL.r)(null !== Em && void 0 !== Em ? Em : null), Wm = Am[Dm].items, Om = (0, FL.j)(Wm), fm = (0, FL.J)(Wm), Gm = (0, FL.P)(Am, Dm, pm), wm = mm => Pm(mm, (0, YD.e)(mm, null)), Ym = mm => mm.currency ? null === Fm || void 0 === Fm ? void 0 : Fm[mm.currency] : void 0, im = (0, dm.useRef)({
        props: mm,
        items: Wm,
        selectedTab: Em
      });
      im.current = {
        props: mm,
        items: Wm,
        selectedTab: Em
      }, (0, dm.useEffect)((() => {
        var mm;
        null === (mm = cm.current) || void 0 === mm || mm.scrollTo({
          top: 0
        }), Zm(null)
      }), [Dm]), (0, LL.c)((mm => !Im && gL.includes(mm.code) && !mm.ctrlKey && !mm.altKey && !mm.metaKey && !(0, DL.isTypingInInput)()), (mm => {
        if (mm.stopPropagation(), !mm.repeat) {
          var Hm;
          const Um = null === (Hm = cm.current) || void 0 === Hm ? void 0 : Hm.querySelector(`.BedwarsTile[data-key-code="${mm.code}"]`);
          (0, BL.i)((() => {
            null === Um || void 0 === Um || Um.click()
          }))
        }
      }));
      const mH = mm => {
          nm((Hm => [...Hm, mm]))
        },
        HH = {
          attempt: (mm, Hm, Um) => {
            const {
              props: dm,
              items: xm,
              selectedTab: Am
            } = im.current, Dm = xm[mm];
            if (!Dm) return !1;
            if (Um && dm.awaitingPurchase) return !0;
            const Bm = (0, YD.e)(Dm, null),
              Pm = (0, FL.N)(Dm, dm.canAfford(Dm, Bm));
            if ("buy" !== Pm) return Hm.animate([{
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
            }), "short" === Pm && Dm.currency && mH({
              id: tm.current++,
              currency: Dm.currency,
              amount: null
            }), !1;
            dm.buy(mm, Dm), Hm.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Dm.currency && Bm > 0 && mH({
              id: tm.current++,
              currency: Dm.currency,
              amount: Bm
            });
            const Lm = Hm.querySelector(".BedwarsTileArtBox");
            if (Lm && Am && !rL.includes(Am)) {
              const mm = Lm.getBoundingClientRect(),
                Hm = {
                  id: tm.current++,
                  item: Dm,
                  left: mm.left,
                  top: mm.top,
                  size: mm.width,
                  drop: window.innerHeight - mm.top
                };
              zm((mm => [...mm, Hm]))
            }
            return !0
          },
          showTip: (mm, Hm) => {
            if (null === mm || null === Hm) return void Zm(null);
            const Um = Hm.getBoundingClientRect();
            Zm({
              itemKey: mm,
              left: Um.left + Um.width / 2,
              top: Um.top,
              bottom: Um.bottom
            })
          }
        },
        UH = (mm, Hm, Um) => {
          var dm;
          const xm = Wm[Hm];
          return (0, AH.jsx)(pL, {
            itemKey: Hm,
            keyCode: null !== (dm = gL[Um]) && void 0 !== dm ? dm : null,
            touch: Im,
            item: xm,
            state: (0, FL.N)(xm, wm(xm)),
            currency: Ym(xm),
            waiting: hm,
            actions: HH
          }, mm)
        },
        dH = Jm.editable,
        xH = dH && {
          editing: null !== um,
          disabled: Jm.saving,
          toggle: () => {
            null === um ? Jm.start() : Jm.finish(), Bm(dH.categoryKey)
          }
        },
        DH = jm ? Wm[jm.itemKey] : void 0;
      ! function(mm, Hm) {
        const Um = (0, dm.useRef)(mm);
        Um.current = mm, (0, dm.useEffect)((() => {
          const mm = () => {
            eL = Um.current, Hm(null)
          };
          return window.addEventListener("pointerdown", mm, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", mm, {
              capture: !0
            }), eL = !1
          }
        }), [Hm])
      }(void 0 !== DH, Zm);
      const BH = {
        "--bwRows": Km,
        "--bwCols": Mm.columns,
        "--bwTileMinW": `${Mm.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, AH.jsxs)("div", {
        ref: qm,
        className: aU()("BedwarsShopHost", {
          BedwarsShopTouch: Im,
          BedwarsShopScrolls: ym,
          BedwarsShopFullTiles: Mm.fullTiles
        }),
        style: BH,
        children: [(0, AH.jsxs)(RU.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: aU()("BedwarsShop", {
            BedwarsShopEditing: um
          }),
          children: [(0, AH.jsxs)("header", {
            ref: em,
            className: "BedwarsShopHead",
            children: [(0, AH.jsx)(XL, {
              tabs: Tm,
              labels: Sm,
              named: gm.named,
              selectedCategoryKey: Dm,
              selectCategory: Bm,
              traderDot: Nm,
              disabled: mm => {
                let {
                  categoryKey: Hm,
                  tab: Um
                } = mm;
                return null !== um && ! function(mm, Hm) {
                  return "quickBuy" === mm || Object.values(Hm).some((mm => {
                    var Hm;
                    return void 0 !== (null === (Hm = mm.bedwars) || void 0 === Hm ? void 0 : Hm.pin)
                  }))
                }(Um, Am[Hm].items)
              },
              editKey: xH,
              manageLobby: Rm
            }), um && dH && xH && (0, AH.jsx)(kL, {
              count: um.length,
              max: dH.maxPins,
              canReset: !bL(um, dH.defaults),
              onReset: () => {
                Jm.setDraft([...dH.defaults])
              },
              onDone: xH.toggle
            }), !um && (0, AH.jsx)(oL, {
              currencyAmounts: Fm,
              fx: Cm,
              onFxEnd: mm => {
                nm((Hm => Hm.filter((Hm => Hm.id !== mm))))
              }
            }), (0, AH.jsx)("div", {
              ref: sm,
              className: "BedwarsShopClose"
            })]
          }), (0, AH.jsxs)(RU.d, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": Qm
            },
            children: [(0, AH.jsx)("div", {
              ref: Xm,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, AH.jsx)("div", {
              ref: cm,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                Zm(null)
              },
              children: (0, AH.jsxs)("div", {
                className: aU()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, FL.n)(Wm)
                }),
                children: [Vm && (0, AH.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: km()
                }), Om.length > 0 && (0, AH.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": Om.length
                  },
                  children: Om.map(((mm, Hm) => {
                    let {
                      stat: Um,
                      itemKey: dm
                    } = mm;
                    return UH(Um, dm, Hm)
                  }))
                }), um && dH && !Vm && (0, AH.jsx)(QL, {
                  shopInfo: Am,
                  categoryKey: Dm,
                  editable: dH,
                  draft: um,
                  setDraft: Jm.setDraft,
                  touch: Im,
                  tileStateOf: mm => (0, FL.N)(mm, wm(mm)),
                  currencyOf: Ym,
                  keyCodes: gL
                }, Dm), !um && !Vm && (0, AH.jsx)("div", {
                  className: aU()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== Gm
                  }),
                  style: null === Gm ? void 0 : {
                    "--bwGridRows": Gm
                  },
                  children: fm.map(((mm, Hm) => UH(mm, mm, Om.length + Hm)))
                })]
              })
            }), (0, AH.jsx)(jL, {
              scrollerRef: cm
            })]
          }), bm]
        }), jm && DH && (0, AH.jsxs)(RU.d, {
          level: 3,
          surface: "page",
          className: aU()("BedwarsShopTip", {
            BedwarsShopTipBelow: jm.top < 120
          }),
          style: {
            "--bwTipX": `${jm.left}px`,
            top: jm.top < 120 ? jm.bottom : jm.top
          },
          children: [(0, AH.jsx)("b", {
            children: (0, AH.jsx)(PB.d, {
              text: null !== (xm = DH.customTitle) && void 0 !== xm ? xm : jm.itemKey
            })
          }), (0, AH.jsx)(PB.d, {
            text: DH.description
          })]
        }), om.map((mm => (0, AH.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: mm.left,
            top: mm.top,
            width: mm.size,
            height: mm.size,
            "--bwDrop": `${mm.drop}px`
          },
          onAnimationEnd: () => {
            zm((Hm => Hm.filter((Hm => Hm.id !== mm.id))))
          },
          children: mm.item.image && (0, AH.jsx)(xB, {
            item: mm.item
          })
        }, mm.id)))]
      })
    }

    function EL(mm) {
      let {
        currency: Hm,
        info: Um,
        smaller: xm,
        show: Am
      } = mm;
      const Dm = (0, dm.useRef)(null);
      (0, CL.i)(Hm, Dm, Am);
      const Bm = (0, CL.j)(Hm, Um.amount);
      return (0, AH.jsxs)("div", {
        className: aU()("ShopCurrencyDiv", {
          SmallText: xm
        }),
        children: [(0, AH.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, AH.jsx)("div", {
            ref: Dm,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Um.iconColour
            },
            children: (0, AH.jsx)(OP, {
              iconName: Um.icon
            })
          }), "\xa0", (0, ZL.c)(Bm, 6)]
        }), void 0 !== Um.subtext && Um.subtext.length > 0 && (0, AH.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, AH.jsx)(PB.d, {
            text: Um.subtext
          })
        })]
      })
    }
    class VL {
      constructor(mm) {
        this.info = mm
      }
      static fromShopInfo(mm) {
        const Hm = {};
        for (const Um in mm) {
          const dm = !0 === mm[Um].redDot && !0 !== mm[Um].forceRemoveRedDot;
          Hm[Um] = {
            redDot: dm,
            items: {}
          };
          for (const xm in mm[Um].items) {
            const dm = mm[Um].items[xm],
              Am = !0 === dm.redDot && !0 !== dm.forceRemoveRedDot;
            Hm[Um].items[xm] = {
              redDot: Am
            }
          }
        }
        return new VL(Hm)
      }
      anyCategoryHasRedDots() {
        for (const mm in this.info)
          if (this.categoryHasRedDot(mm)) return !0;
        return !1
      }
      doesCategoryExist(mm) {
        return !(0, Nm.L)(this.info[mm])
      }
      categoryHasRedDot(mm) {
        return !0 === this.info[mm].redDot
      }
      updateCategoryRedDot(mm, Hm) {
        this.info[mm].redDot = Hm
      }
      doesItemExist(mm, Hm) {
        return this.doesCategoryExist(mm) && !(0, Nm.L)(this.info[mm].items[Hm])
      }
      itemHasRedDot(mm, Hm) {
        return !0 === this.info[mm].items[Hm].redDot
      }
      updateItemRedDot(mm, Hm, Um) {
        this.info[mm].items[Hm].redDot = Um
      }
      shallowCopy() {
        return new VL(this.info)
      }
    }

    function WL(mm, Hm) {
      return `${mm}\x1f${Hm}`
    }

    function OL(mm, Hm, Um) {
      const dm = VL.fromShopInfo(mm);
      for (const Bm in mm) {
        var xm;
        if (Um.doesCategoryExist(Bm)) {
          (null === (xm = Hm[Bm]) || void 0 === xm ? void 0 : xm.redDot) === mm[Bm].redDot && dm.updateCategoryRedDot(Bm, Um.categoryHasRedDot(Bm));
          for (const xm in mm[Bm].items) {
            var Am, Dm;
            Um.doesItemExist(Bm, xm) && ((null === (Am = Hm[Bm]) || void 0 === Am || null === (Dm = Am.items[xm]) || void 0 === Dm ? void 0 : Dm.redDot) === mm[Bm].items[xm].redDot && dm.updateItemRedDot(Bm, xm, Um.itemHasRedDot(Bm, xm)))
          }
        }
      }
      return dm
    }

    function fL(mm, Hm, Um, dm, xm) {
      if (null !== Hm && !dm) return Hm;
      if (null === Um || !mm[Um] || xm && !dm) {
        const Hm = (0, FL.l)(mm);
        return Hm.length > 0 ? Hm[0] : null
      }
      return Um
    }

    function GL(mm, Hm, Um) {
      if ((0, Nm.L)(mm) || 0 === Object.keys(mm).length) return {
        shopInfo: {},
        redDotInfo: VL.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: dm,
        autoSelectCategory: xm
      } = function(mm) {
        const Hm = sm.siteUsedData[sm.siteUsed].adConfig.showRewardedAds,
          Um = {};
        let dm = null;
        for (const xm in mm) {
          const Am = mm[xm],
            Dm = {};
          let Bm = !1;
          for (const mm in Am.items) {
            const Um = Am.items[mm];
            (0, YD.k)(Um, Hm) && (Dm[mm] = Um, Bm = !0)
          }
          Bm && (Um[xm] = {
            ...Am,
            items: Dm
          }, !0 === Am.autoSelectCategory && (dm = xm))
        }
        return {
          shopInfo: Um,
          autoSelectCategory: dm
        }
      }(mm);
      return {
        shopInfo: dm,
        redDotInfo: OL(dm, Hm.shopInfo, Hm.redDotInfo),
        selectedCategoryKey: fL(dm, xm, Hm.selectedCategoryKey, Um, (0, FL.q)(dm) && !(0, FL.q)(Hm.shopInfo))
      }
    }

    function wL(mm, Hm, Um, dm, xm) {
      const Am = {},
        Dm = (mm, Hm, Dm, Bm) => {
          var Pm, Lm;
          const Fm = WL(mm, Hm),
            hm = null !== (Pm = Um[Fm]) && void 0 !== Pm ? Pm : Um[Hm];
          if (null !== (Lm = Bm.userInput) && void 0 !== Lm && Lm.type) switch (Bm.userInput.type) {
            case "dropdown": {
              var bm;
              const mm = !hm || !Bm.userInput.dropdownOptions.some((mm => (0, YD.f)(mm) === hm)),
                Hm = Bm.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Dm || void 0 === Dm || null === (bm = Dm.userInput) || void 0 === bm ? void 0 : bm.type) || JSON.stringify(Dm.userInput.dropdownOptions) !== JSON.stringify(Bm.userInput.dropdownOptions)),
                Um = Bm.userInput,
                dm = !(0, Nm.L)(Um.initialValue) && Um.dropdownOptions.some((mm => (0, YD.f)(mm) === Um.initialValue));
              var am;
              if (mm || Hm)
                if (dm) Am[Fm] = null !== (am = Bm.userInput.initialValue) && void 0 !== am ? am : null;
                else Bm.userInput.dropdownOptions.length > 0 ? Am[Fm] = (0, YD.f)(Bm.userInput.dropdownOptions[0]) : Am[Fm] = null;
              else Am[Fm] = hm;
              return
            }
            case "text":
            case "number":
              var km, Rm, lm;
              if ((null === Dm || void 0 === Dm ? void 0 : Dm.userInput) !== Bm.userInput) Am[Fm] = null !== (km = null !== (Rm = Bm.userInput.initialValue) && void 0 !== Rm ? Rm : hm) && void 0 !== km ? km : "";
              else Am[Fm] = null !== (lm = null !== hm && void 0 !== hm ? hm : Bm.userInput.initialValue) && void 0 !== lm ? lm : "";
              return;
            case "color":
              var Im, sm, pm;
              if ((null === Dm || void 0 === Dm ? void 0 : Dm.userInput) !== Bm.userInput) Am[Fm] = null !== (Im = null !== (sm = Bm.userInput.initialValue) && void 0 !== sm ? sm : hm) && void 0 !== Im ? Im : "#000000";
              else Am[Fm] = null !== (pm = null !== hm && void 0 !== hm ? hm : Bm.userInput.initialValue) && void 0 !== pm ? pm : "#000000";
              return;
            case "player": {
              const mm = (0, YD.i)(dm, xm, Bm.userInput);
              return void(hm && mm.includes(hm) ? Am[Fm] = hm : Am[Fm] = mm.length > 0 ? mm[0] : null)
            }
          }
        };
      for (const Pm in mm)
        for (const Um in mm[Pm].items) {
          var Bm;
          const dm = mm[Pm].items[Um];
          Dm(Pm, Um, null === (Bm = Hm[Pm]) || void 0 === Bm ? void 0 : Bm.items[Um], dm)
        }
      return Am
    }
    var YL = Um(930);
    const iL = (0, dm.memo)((function(mm) {
      let {
        show: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), xm = (0, Fd.g)("players", dF), Am = (0, Fd.g)("players", xF), Dm = (0, aB.e)(), [Pm, hm] = (0, dm.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: VL.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), bm = (0, dm.useRef)(""), am = (0, dm.useRef)(null), Rm = (0, dm.useRef)(0), Nm = (0, dm.useRef)(void 0), sm = (0, dm.useRef)(null), pm = (0, dm.useRef)(Pm), Mm = (0, dm.useRef)(null), Km = (0, dm.useRef)(!1), Qm = Pm.redDotInfo.anyCategoryHasRedDots(), [qm, cm] = (0, dm.useState)(null), Xm = (0, dm.useRef)(!1);
      let tm = !1,
        jm = 0,
        Zm = 0;
      if (Pm.currencyAmounts) {
        for (const mm in Pm.currencyAmounts) {
          var Cm;
          const Hm = Pm.currencyAmounts[mm];
          Hm.hidden || (jm++, (null === (Cm = Hm.subtext) || void 0 === Cm ? void 0 : Cm.length) > 0 && Zm++)
        }
        tm = jm + Zm > 4
      }(0, dm.useEffect)((() => {
        Ed.l.Oh("showShopIconRedDot", Qm, !0)
      }), [Qm]), (0, dm.useEffect)((() => {
        Fm.gameBridge.send("setShopOpen", Hm), Hm || (clearTimeout(Nm.current), hm((mm => mm.awaitingPurchase ? {
          ...mm,
          awaitingPurchase: !1
        } : mm)))
      }), [Hm]), (0, dm.useEffect)((() => () => {
        Fm.gameBridge.send("setShopOpen", !1), clearTimeout(Nm.current)
      }), []), (0, dm.useEffect)((() => {
        var mm;
        pm.current = Pm, (0, aL.d)((null !== (mm = Mm.current) && void 0 !== mm ? mm : Pm).shopInfo, Pm.currencyAmounts)
      }), [Pm]), (0, dm.useEffect)((() => {
        if (null === qm) return;
        return (0, hB.d)("pointerdown", (mm => {
          const Hm = mm.target;
          null !== Hm && void 0 !== Hm && Hm.closest(".ShopItem") || cm(null)
        }))
      }), [qm]);
      const nm = mm => {
          hm((Hm => ({
            ...Hm,
            ...mm
          })))
        },
        om = mm => {
          var Hm;
          clearTimeout(null === (Hm = Pm.onBoughtInfo) || void 0 === Hm ? void 0 : Hm.timeout);
          const Um = setTimeout((() => {
            nm({
              onBoughtInfo: null
            })
          }), RB.b);
          bm.current = mm, nm({
            onBoughtInfo: {
              text: mm,
              timeout: Um,
              categoryKey: am.current
            }
          })
        },
        zm = mm => {
          const Hm = GL(mm, Pm, !0);
          return (0 === Object.keys(Hm.shopInfo).length || Km.current && !(0, FL.q)(Hm.shopInfo)) && km.d.closePage(Im.q.SHOP), {
            ...Hm,
            userInputsPerItem: wL(Hm.shopInfo, Pm.shopInfo, Pm.userInputsPerItem, xm, Am)
          }
        },
        Jm = () => {
          var mm;
          return null !== (mm = Mm.current) && void 0 !== mm ? mm : Pm
        },
        um = mm => {
          const Hm = Jm(),
            Um = GL(mm, Hm, !1);
          Mm.current = Um, em(), (0, aL.d)(Um.shopInfo, pm.current.currencyAmounts);
          const dm = Um.redDotInfo.anyCategoryHasRedDots();
          dm !== Hm.redDotInfo.anyCategoryHasRedDots() && Ed.l.Oh("showShopIconRedDot", dm, !0)
        },
        Tm = () => {
          const mm = Mm.current;
          null !== mm && (Mm.current = null, hm((Hm => {
            const Um = wL(mm.shopInfo, Hm.shopInfo, Hm.userInputsPerItem, xm, Am);
            return {
              ...Hm,
              ...mm,
              userInputsPerItem: Um
            }
          })))
        },
        {
          schedulePremount: em,
          itemsToDraw: Sm
        } = function(mm, Hm) {
          const Um = (0, dm.useRef)(null),
            xm = (0, dm.useRef)(null),
            Am = (0, Fd.g)("connectedGame", (mm => mm.gameNameWithVariation)),
            Dm = (0, dm.useRef)(Am),
            Bm = (0, dm.useRef)(0),
            [Pm, Lm] = (0, dm.useState)(null),
            Fm = (0, dm.useRef)(null);
          var hm;
          Dm.current !== Am && (Dm.current = Am, Bm.current++, Um.current = null, null === (hm = Fm.current) || void 0 === hm || hm.call(Fm), Fm.current = null);
          const bm = Pm === Bm.current;
          return (0, dm.useEffect)((() => () => {
            var mm;
            null === (mm = Fm.current) || void 0 === mm || mm.call(Fm)
          }), []), (0, dm.useEffect)((() => {
            const Hm = xm.current;
            if (mm || null === Hm) return;
            (0, Bd.h)(Hm), document.activeElement instanceof HTMLElement && Hm.contains(document.activeElement) && document.activeElement.blur();
            const Um = Hm.closest(".ShopItemsWrapper");
            null !== Um && (Um.scrollTop = 0)
          }), [mm]), (0, dm.useLayoutEffect)((() => {
            bm && Hm()
          }), [bm]), {
            schedulePremount: () => {
              if (bm || null !== Fm.current || !(0, YL.c)()) return;
              const mm = Bm.current;
              Fm.current = (0, YL.e)((() => {
                Lm(mm)
              }))
            },
            itemsToDraw: (Hm, Am) => {
              if (null !== Um.current && (!Hm || !mm)) return Um.current;
              if (!mm && (!Hm || !bm)) return null;
              const Dm = (0, dm.cloneElement)(Am(), {
                ref: xm
              });
              return Um.current = Dm, Dm
            }
          }
        }(Hm, Tm),
        rm = (mm, Hm, Um) => {
          const dm = Pm.selectedCategoryKey,
            xm = WL(dm, mm),
            Am = null !== Um && void 0 !== Um ? Um : Pm.userInputsPerItem[xm],
            Dm = {
              categoryKey: dm,
              itemKey: mm,
              userInput: Am
            };
          if (am.current = dm, Hm.isRewardedAd) {
            if (Date.now() - Rm.current < 5e3) return;
            (0, yU.mb)((() => {
              var Um, dm, Am;
              console.log("bought rewarded ad");
              const Bm = Mm.current,
                Pm = (null !== Bm && void 0 !== Bm ? Bm : pm.current).shopInfo,
                Lm = Dm.categoryKey ? null === (Um = Pm[Dm.categoryKey]) || void 0 === Um ? void 0 : Um.items[mm] : null;
              if (!Lm || !Lm.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (dm = Hm.userInput) || void 0 === dm ? void 0 : dm.type) === (null === Lm || void 0 === Lm || null === (Am = Lm.userInput) || void 0 === Am ? void 0 : Am.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: hm,
                userInputsPerItem: bm
              } = pm.current, am = Em.current;
              Dm.userInput = (null === Bm ? bm : wL(Bm.shopInfo, hm, bm, am.playerIds, am.localPlayerId))[xm], Fm.gameBridge.send("buyShopItem", Dm), Hm.onBoughtMessage && om(Hm.onBoughtMessage)
            })), Rm.current = Date.now()
          } else {
            Fm.gameBridge.send("buyShopItem", Dm), nm({
              awaitingPurchase: !0
            }), clearTimeout(Nm.current), Nm.current = setTimeout((() => {
              sm.current = null, nm({
                awaitingPurchase: !1
              })
            }), 1e3);
            const mm = (0, YD.e)(Hm, Am);
            if (sm.current = null, !isNaN(mm) && (0, RB.g)(Pm.currencyAmounts, Hm.currency)) {
              0 !== mm && (sm.current = {
                currency: Hm.currency,
                amountBefore: Pm.currencyAmounts[Hm.currency].amount
              });
              const Um = {
                ...Pm.currencyAmounts
              };
              Um[Hm.currency].amount -= mm, nm({
                currencyAmounts: Um
              })
            }
            Hm.onBoughtMessage && om(Hm.onBoughtMessage)
          }
        },
        gm = (mm, Hm) => {
          if (null === Hm || !mm.shopInfo[Hm]) return mm;
          let Um = mm.redDotInfo;
          return Um.categoryHasRedDot(Hm) && (Um.updateCategoryRedDot(Hm, !1), Um = Um.shallowCopy()), {
            ...mm,
            selectedCategoryKey: Hm,
            redDotInfo: Um
          }
        },
        ym = mm => {
          Tm(), hm((Hm => gm(Hm, mm)))
        };
      (0, lm.e)(bB.l, (() => {
        Tm(), hm((mm => {
          const Hm = (0, bB.o)((0, FL.l)(mm.shopInfo), mm.selectedCategoryKey, (Hm => (0, bB.j)(mm.shopInfo[Hm].items)));
          return Hm === mm.selectedCategoryKey ? mm : gm(mm, Hm)
        }))
      })), (0, lm.e)("showShopFromServer", (mm => {
        let {
          toggle: Um,
          hm: dm
        } = mm;
        const xm = 0 !== Object.keys(Jm().shopInfo).length;
        dm && ym(dm), !xm || Um && Hm ? km.d.closePage(Im.q.SHOP) : km.d.openPage(Im.q.SHOP)
      })), (0, lm.e)(RB.j, (mm => {
        ym(mm), km.d.openPage(Im.q.SHOP)
      })), (0, lm.e)("closeShopOnDamaged", (() => {
        Hm && km.d.close()
      })), (0, lm.e)("overShopInfo", (mm => {
        om(mm)
      })), (0, Bm.l)("currencyAmounts", (mm => {
        var Hm;
        const Um = sm.current;
        Um && (null === mm || void 0 === mm || null === (Hm = mm[Um.currency]) || void 0 === Hm ? void 0 : Hm.amount) === Um.amountBefore ? nm({
          currencyAmounts: mm
        }) : (sm.current = null, nm({
          currencyAmounts: mm,
          awaitingPurchase: !1
        }))
      })), (0, Bm.l)("shopInfo", (mm => {
        Hm ? nm({
          ...zm(mm),
          awaitingPurchase: !1
        }) : um(mm)
      })), (0, dm.useLayoutEffect)((() => {
        Hm && (Km.current = (0, FL.q)(Jm().shopInfo), Tm())
      }), [Hm]);
      const Em = (0, dm.useRef)({
        playerIds: xm,
        localPlayerId: Am
      });
      (0, dm.useEffect)((() => {
        Em.current.playerIds === xm && Em.current.localPlayerId === Am || (Em.current = {
          playerIds: xm,
          localPlayerId: Am
        }, Hm ? hm((mm => {
          const Hm = zm(mm.shopInfo);
          return {
            ...mm,
            ...Hm
          }
        })) : um(Jm().shopInfo))
      }), [xm, Am]);
      const Vm = Pm.selectedCategoryKey,
        Wm = (0, MP.f)(),
        Om = (mm, Hm) => (0, RB.d)(Pm.currencyAmounts, mm, Hm),
        fm = (mm, Hm) => {
          var Um, dm, xm;
          const Am = WL(Vm, mm),
            Dm = Pm.shopInfo[Vm].items[mm],
            Bm = Wm ? Dm : function(mm) {
              var Hm, Um, dm, xm, Am;
              const Dm = mm.ifHyperRankUnsold;
              if (!Dm) return mm;
              return {
                ...mm,
                canBuy: null !== (Hm = Dm.canBuy) && void 0 !== Hm ? Hm : mm.canBuy,
                buyButtonText: null !== (Um = Dm.buyButtonText) && void 0 !== Um ? Um : mm.buyButtonText,
                customTitle: null !== (dm = Dm.customTitle) && void 0 !== dm ? dm : mm.customTitle,
                description: null !== (xm = Dm.description) && void 0 !== xm ? xm : mm.description,
                hidden: null !== (Am = Dm.hidden) && void 0 !== Am ? Am : mm.hidden
              }
            }(Dm);
          if (Bm.hidden) return null;
          const Lm = Pm.userInputsPerItem[Am],
            Fm = (0, YD.e)(Bm, Lm),
            hm = Om(Bm, Fm),
            bm = Bm.enchant,
            am = bm ? (0, cH.gb)(null !== (Um = Bm.customTitle) && void 0 !== Um ? Um : mm, {
              colour: cH.Y[bm.tier]
            }) : null !== (dm = Bm.customTitle) && void 0 !== dm ? dm : mm,
            km = Hm => {
              const Um = null !== Hm && void 0 !== Hm ? Hm : Lm,
                dm = void 0 !== Hm ? (0, YD.e)(Bm, Hm) : Fm;
              Om(Bm, dm) && null !== Um && rm(mm, Bm, Hm);
              let xm = Pm.redDotInfo;
              xm.itemHasRedDot(Vm, mm) && (xm.updateItemRedDot(Vm, mm, !1), xm = xm.shallowCopy()), nm({
                redDotInfo: xm
              })
            };
          return Bm.hyperRankOffer && !Bm.userInput ? (0, AH.jsx)(LB.b, {
            title: am,
            buttonText: Bm.buyButtonText,
            onClick: () => {
              km()
            }
          }, Am) : (0, AH.jsxs)(RU.d, {
            level: 3,
            size: "medium",
            interactive: !Bm.userInput && hm,
            className: aU()("ShopItem", {
              ShopItemNoInput: !Bm.userInput,
              ShopItemNoInputCanBuy: !Bm.userInput && hm,
              ShopItemNoInputSelected: Bm.isSelected,
              ShopItemEnchant: !!bm
            }),
            "data-pad-focusable": !Bm.userInput || void 0,
            "data-pad-unavailable": !Bm.userInput && !hm || void 0,
            "data-pad-repeat": null !== (xm = (0, bB.d)(Bm)) && void 0 !== xm ? xm : void 0,
            "data-pad-repeat-wait": Pm.awaitingPurchase || void 0,
            onClick: () => {
              if (bm && Xm.current) {
                if (qm !== Am) return void cm(Am);
                cm(null)
              }
              Bm.userInput || km()
            },
            onPointerDown: mm => {
              bm && (Xm.current = (0, mB.u)(mm))
            },
            onPointerEnter: mm => {
              bm && !(0, mB.u)(mm) && cm(Am)
            },
            onPointerLeave: mm => {
              bm && !(0, mB.u)(mm) && cm((mm => mm === Am ? null : mm))
            },
            style: {
              zIndex: Object.keys(Pm.shopInfo[Vm].items).length - Hm
            },
            children: [Pm.redDotInfo.itemHasRedDot(Vm, mm) && (0, AH.jsx)(DB.b, {
              top: "-6px",
              right: "-6px"
            }), Bm.badge && (0, AH.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, AH.jsx)("div", {
                className: aU()("ShopBadgeMain", Bm.badge.type),
                children: (0, AH.jsx)(PB.d, {
                  text: Bm.badge.text
                })
              })
            }), (0, AH.jsx)("div", {
              className: "ShopItemLeft",
              children: Bm.image && (0, AH.jsx)(xB, {
                item: Bm,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, AH.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, AH.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, AH.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, AH.jsx)(PB.d, {
                    text: am
                  })
                }), (0, AH.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, AH.jsx)(PB.d, {
                    text: Bm.description
                  })
                })]
              }), Bm.userInput && (0, AH.jsxs)("div", {
                className: "ShopItemInputsContainer",
                "data-click-sound": "off",
                onClick: mm => {
                  mm.stopPropagation()
                },
                children: [(0, AH.jsx)(HF, {
                  item: Bm,
                  currInput: Lm,
                  updateInput: Hm => {
                    ((mm, Hm, Um) => {
                      const dm = WL(mm, Hm),
                        xm = {
                          ...Pm.userInputsPerItem
                        };
                      xm[dm] = Um, nm({
                        userInputsPerItem: xm
                      })
                    })(Vm, mm, Hm)
                  },
                  onSubmit: mm => {
                    km(mm)
                  }
                }), ("dropdown" !== Bm.userInput.type || !Bm.userInput.autoSubmit) && (0, AH.jsx)(wm.d, {
                  className: "ItemCostButton",
                  disabled: !hm && null !== Lm,
                  onClick: () => {
                    km()
                  },
                  children: (0, AH.jsx)(mF, {
                    item: Bm,
                    cost: Fm,
                    currencyAmounts: Pm.currencyAmounts
                  })
                })]
              })]
            }), !Bm.userInput && (0, AH.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, AH.jsx)(mF, {
                item: Bm,
                cost: Fm,
                currencyAmounts: Pm.currencyAmounts
              })
            }), bm && qm === Am && (0, AH.jsxs)(RU.d, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, AH.jsx)(PB.d, {
                text: am
              }), (0, AH.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, AH.jsx)(PB.d, {
                  text: (0, iD.e)("", bm.enchantments, bm.enchantmentData)
                })
              })]
            })]
          }, Am)
        },
        Gm = function(mm) {
          for (const Hm in mm)
            if (mm[Hm].smp) return !0;
          return !1
        }(Pm.shopInfo),
        Ym = uB(Pm.shopInfo, Vm),
        im = function(mm, Hm) {
          var Um;
          return !!Hm && !(null === (Um = mm[Hm]) || void 0 === Um || !Um.loadout)
        }(Pm.shopInfo, Vm),
        mH = () => {
          (0, kB.f)({
            page: (0, kB.c)(),
            source: "shop"
          })
        },
        HH = (0, FL.q)(Pm.shopInfo),
        UH = HH && Hm,
        dH = () => {
          var mm;
          return (0, AH.jsxs)(AH.Fragment, {
            children: [(null === (mm = Pm.shopInfo[Vm]) || void 0 === mm ? void 0 : mm.description) && (0, AH.jsx)(RU.d, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, AH.jsx)(PB.d, {
                text: Pm.shopInfo[Vm].description
              })
            }), Sm(null === Mm.current, (() => {
              var mm;
              return (0, AH.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, RB.l)(null === (mm = Pm.shopInfo[Vm]) || void 0 === mm ? void 0 : mm.items).map(((mm, Hm) => fm(mm, Hm)))
              })
            }))]
          })
        },
        xH = (0, AH.jsx)("div", {
          className: aU()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Pm.onBoughtInfo
          }),
          children: (0, AH.jsx)(PB.d, {
            text: bm.current
          })
        });
      return (0, AH.jsxs)(wD.b, {
        className: aU()("Menu ShopBody", {
          ShopBodyBedwars: UH
        }),
        show: Hm,
        children: [UH && Pm.shopInfo[Vm] && (0, AH.jsx)(yL, {
          shopInfo: Pm.shopInfo,
          selectedCategoryKey: Vm,
          selectCategory: ym,
          buy: rm,
          canAfford: Om,
          currencyAmounts: Pm.currencyAmounts,
          awaitingPurchase: Pm.awaitingPurchase,
          message: xH,
          renderCategoryRows: dH,
          manageLobby: Dm ? mH : null
        }), 0 !== Object.keys(Pm.shopInfo).length && !HH && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, AH.jsx)(BB.c, {
              items: eP(Pm.shopInfo).map((mm => {
                var Hm;
                return mm === JP ? {
                  id: mm,
                  title: Um("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: mm,
                  title: Um(null !== (Hm = Pm.shopInfo[mm].customTitle) && void 0 !== Hm ? Hm : mm),
                  redDot: Pm.redDotInfo.categoryHasRedDot(mm)
                }
              })),
              link: Dm ? {
                faIcon: "users-gear",
                title: Um("lobbyManageEntry:manageLobby"),
                onClick: mH
              } : void 0,
              selectedItemId: im ? JP : Vm,
              onClick: mm => {
                mm !== JP ? ym(mm) : im || ym(uP(Pm.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, bB.h)(Vm)
            }), (0, AH.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Pm.currencyAmounts && Object.keys(Pm.currencyAmounts).map((mm => {
                const Um = Pm.currencyAmounts[mm];
                return Um.hidden ? null : (0, AH.jsx)(EL, {
                  currency: mm,
                  info: Um,
                  smaller: tm,
                  show: Hm
                }, mm)
              }))
            })]
          }), (0, AH.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [Gm && (0, AH.jsx)(nP, {
              show: Hm,
              shopInfo: Pm.shopInfo,
              selectedCategoryKey: Vm,
              buy: (mm, Hm, Um) => {
                rm(mm, Hm, Um)
              },
              canAfford: Om,
              message: Pm.onBoughtInfo
            }), im && Hm && (0, AH.jsxs)(AH.Fragment, {
              children: [xH, (0, AH.jsx)(mL, {
                shopInfo: Pm.shopInfo,
                selectedCategoryKey: Vm,
                selectCategory: ym,
                buy: rm,
                canAfford: Om,
                currencyAmounts: Pm.currencyAmounts
              })]
            }), null === Ym && !im && (0, AH.jsxs)(AH.Fragment, {
              children: [xH, (0, AH.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, AH.jsx)("div", {
                  className: "ShopItemsInner",
                  children: dH()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function mF(mm) {
      let {
        item: Hm,
        cost: Um,
        currencyAmounts: dm
      } = mm;
      const xm = !isNaN(Um) && 0 !== Um && (0, RB.g)(dm, Hm.currency);
      let Am = null;
      return Hm.buyButtonText ? Am = Hm.buyButtonText : xm ? (Am = Um, Hm.sell && (Am = -1 * Um), Am = Am.toString()) : 0 === Um ? Am = "Free" : Hm.isRewardedAd && (Am = "Watch ad"), (0, Nm.L)(Am) || " " === Am ? null : (0, AH.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [xm && (0, AH.jsx)("div", {
          style: {
            color: dm[Hm.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, AH.jsx)(OP, {
            iconName: dm[Hm.currency].icon
          })
        }), (0, AH.jsx)("div", {
          className: "BuyItemCost",
          children: (0, AH.jsx)(PB.d, {
            text: Am
          })
        })]
      })
    }

    function HF(mm) {
      let {
        item: Hm,
        currInput: Um,
        updateInput: xm,
        onSubmit: Am
      } = mm;
      const {
        t: Dm
      } = (0, Lm.I)(), Bm = (0, dm.useRef)(null);
      if ((0, dm.useEffect)((() => {
          const mm = Bm.current;
          mm && mm.value !== Um && document.activeElement !== mm && (mm.value = null !== Um && void 0 !== Um ? Um : "")
        }), [Um]), !Hm.userInput) return null;
      let Fm = Hm.userInput;
      if (Pm.featureFlags.sanitizeShopInput && "text" === Hm.userInput.type && (Fm = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Fm.type || "number" === Fm.type) {
        var hm, bm;
        console.assert(void 0 !== Um, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Hm)}`);
        const mm = "text" === Fm.type && Fm.wordCharsOnly;
        return (0, AH.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, AH.jsx)(mH.b, {
            className: "ShopItemUserInputText",
            placeholderText: Dm(Fm.placeholderText),
            defaultValue: Um,
            domRef: Bm,
            onValueChange: (Hm, Um) => {
              !0 === mm && (Hm = (0, QA.$)(Hm)), Bm.current.value = Hm, xm(Hm)
            },
            onEnter: Am,
            type: Fm.type
          }, (null !== (hm = Fm.initialValue) && void 0 !== hm ? hm : "") + (null !== (bm = Fm.placeholderText) && void 0 !== bm ? bm : ""))
        })
      }
      if ("dropdown" === Fm.type) {
        console.assert(void 0 !== Um, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Hm)}`);
        const mm = Fm.autoSubmit;
        return (0, AH.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, AH.jsx)(Bd.d, {
            revealOnOpen: !0,
            options: Fm.dropdownOptions.map((mm => (0, YD.f)(mm))),
            value: Um,
            onChange: Hm => {
              let {
                value: Um
              } = Hm;
              xm(Um), mm && Am(Um)
            }
          })
        })
      }
      return "player" === Fm.type ? (0, AH.jsx)(UF, {
        userInput: Fm,
        currInput: Um,
        updateInput: xm
      }) : "color" === Fm.type ? (0, AH.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, AH.jsx)("input", {
          type: "color",
          value: Um,
          onChange: mm => {
            xm(mm.target.value)
          }
        })
      }) : null
    }

    function UF(mm) {
      let {
        userInput: Hm,
        currInput: Um,
        updateInput: dm
      } = mm;
      const xm = (0, Fd.h)("players"),
        Am = (0, Fd.h)("hiddenPlayerNames"),
        Dm = (0, YD.i)(xm.ids, xm.localId, Hm);
      return (0, AH.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, AH.jsx)(Bd.d, {
          revealOnOpen: !0,
          options: Dm.map((mm => {
            const {
              name: Hm
            } = xm.byId[mm];
            return {
              value: mm,
              label: null === Hm ? "" : (0, FB.f)(Hm, Am)
            }
          })),
          value: Um,
          onChange: mm => {
            let {
              value: Hm
            } = mm;
            dm(Hm)
          }
        })
      })
    }

    function dF(mm) {
      let {
        ids: Hm
      } = mm;
      return Hm
    }

    function xF(mm) {
      let {
        localId: Hm
      } = mm;
      return Hm
    }
    var AF = Um(40085),
      DF = Um(39830);
    const BF = (0, dm.lazy)((() => Promise.resolve().then((() => Um(7865))).then((mm => mm.inGameUiLoaded().then((() => ({
        default: mm.Lobbyleaderboard
      }))))))),
      PF = (0, dm.lazy)((() => Um.e(153).then((() => Um(45402))).then((mm => ({
        default: mm.LobbyManageView
      })))));

    function LF(mm) {
      let {
        show: Hm
      } = mm;
      return Hm ? (0, AH.jsx)(FF, {}) : null
    }

    function FF() {
      const {
        t: mm
      } = (0, Lm.I)(), Hm = (0, aB.e)(), Um = (0, Bm.n)("lobbyTeamColumns"), [xm, Am] = (0, dm.useState)(Um ? "teams" : "lobby"), Dm = [{
        value: "lobby",
        icon: "trophy",
        label: mm(Um ? "lobbyManage:allStats" : "general:lobby")
      }];
      return Um && Dm.unshift({
        value: "teams",
        icon: "user-group",
        label: mm("lobbyManage:teams")
      }), (0, AH.jsxs)(dm.Suspense, {
        fallback: (0, AH.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, AH.jsx)(HH.e, {})
        }),
        children: [Hm && (0, AH.jsx)(PF, {
          leaderboard: (0, AH.jsx)(BF, {})
        }), !Hm && (0, AH.jsxs)(Gm.d, {
          bleed: !0,
          children: [(0, AH.jsx)(DF.c, {
            tabs: Dm,
            value: xm,
            ariaLabel: mm("general:lobby"),
            onChange: Am
          }), (0, AH.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, AH.jsx)(AF.e, {}), (0, AH.jsx)(BF, {
              fillsPage: !0,
              teamColumns: "teams" === xm ? Um : null
            })]
          })]
        })]
      })
    }
    var hF = Um(5138);
    const bF = (0, hF.d)() ? {
      Count: (0, dm.lazy)((() => Promise.all([Um.e(319), Um.e(314), Um.e(317), Um.e(321), Um.e(352), Um.e(353)]).then((() => Um(45378))).then((mm => ({
        default: mm.AchievementsTabCount
      }))))),
      Shown: (0, dm.lazy)((() => Promise.all([Um.e(319), Um.e(314), Um.e(317), Um.e(321), Um.e(352), Um.e(353)]).then((() => Um(45378))).then((mm => ({
        default: mm.AchievementsTabShown
      })))))
    } : null;
    const aF = bF && {
      Label: function(mm) {
        let {
          nameClassName: Hm,
          short: Um = !1
        } = mm;
        const {
          t: xm
        } = (0, Lm.I)(), {
          Count: Am
        } = bF;
        return (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)("span", {
            className: Hm,
            children: (0, AH.jsx)("span", {
              children: xm(Um ? "achievementsTab:short" : "achievementsTab:name")
            })
          }), (0, AH.jsx)(dm.Suspense, {
            fallback: null,
            children: (0, AH.jsx)(Am, {})
          })]
        })
      },
      Shown: function(mm) {
        let {
          children: Hm
        } = mm;
        const {
          Shown: Um
        } = bF;
        return (0, AH.jsx)(dm.Suspense, {
          fallback: Hm,
          children: (0, AH.jsx)(Um, {
            children: Hm
          })
        })
      }
    };
    var kF = Um(6711),
      RF = Um(39845),
      lF = Um(451),
      IF = Um(3793),
      NF = Um(3772),
      sF = Um(3734),
      pF = Um(7834),
      MF = Um(1149),
      KF = Um(40092);
    const QF = {
      radius: 50,
      min: 36,
      max: 70
    };

    function qF() {
      const {
        userContext: mm
      } = (0, Am.e)(), Hm = (0, dm.useRef)(null), Um = (0, MF.h)("(max-aspect-ratio: 2/3)"), [xm, Dm] = (0, dm.useState)(!1), Bm = (0, pF.e)(), Pm = (0, dm.useMemo)((() => {
        var Hm;
        return {
          name: mm === LH.NULL_USER_CONTEXT ? "" : mm.getPlayerName(),
          ranks: mm.getPlayerRanks(),
          nameColour: null !== (Hm = mm.getPlayerCosmetics().nameColour) && void 0 !== Hm ? Hm : lF.e
        }
      }), [mm]), Lm = mm.getPlayerCosmetics(), Fm = JSON.stringify(Lm);
      (0, dm.useEffect)((() => {
        var mm;
        null !== (mm = Hm.current) && void 0 !== mm && mm.isReady() && Hm.current.setAllCosmetics(Lm)
      }), [Fm]);
      const hm = (0, AH.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, AH.jsx)(sF.c, {
          cosmetics: Lm
        })
      });
      if (xm) return (0, AH.jsx)("div", {
        className: "PauseMenuCharacter",
        children: hm
      });
      const bm = Um ? void 0 : QF;
      return Bm ? (0, AH.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, AH.jsx)(NF.e, {
          ref: Hm,
          owner: "pauseMenu",
          nametag: Pm,
          zoom: bm,
          loadingOutfit: Lm,
          still: !(0, KF.w)(Lm),
          onReady: () => {
            Hm.current.setAllCosmetics(Lm)
          },
          onSetupFailed: () => {
            Dm(!0)
          }
        })
      }) : (0, AH.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, AH.jsx)(eD.e, {
          zoom: bm,
          outfit: (0, IF.v)(Lm, void 0)
        })
      })
    }
    var cF = Um(1352),
      vF = Um(3431),
      XF = Um(1369),
      tF = Um(8241);

    function jF(mm, Hm, Um) {
      var xm, Am;
      let Dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Bm = (0, dm.useRef)(null);
      return Bm.current = null !== (xm = null !== (Am = null !== Hm && void 0 !== Hm ? Hm : Bm.current) && void 0 !== Am ? Am : ZF(mm)) && void 0 !== xm ? xm : Um, (0, dm.useEffect)((() => {
        null === Hm || Dm || ZF(mm) === Hm || qm.f.setItem(mm, Hm)
      }), [mm, Hm, Dm]), Bm.current
    }

    function ZF(mm) {
      const Hm = qm.f.getItem(mm);
      return "boolean" === typeof Hm ? Hm : null
    }

    function CF(mm, Hm) {
      const Um = (0, dm.useRef)(Hm);
      return mm || (Um.current = Hm), Um.current
    }

    function nF() {
      const {
        t: mm
      } = (0, Lm.I)();
      return (0, sm.isDiscordClient)() ? (0, AH.jsx)(wm.N, {
        onClick: () => {
          (0, yU.r)()
        },
        children: (0, AH.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, AH.jsx)(Ym.d, {
            name: "right-from-bracket"
          }), mm("settingsMenu:exitGame")]
        })
      }) : null
    }

    function oF(mm) {
      let {
        shown: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), dm = function() {
        const {
          userContext: mm
        } = (0, Am.e)(), Hm = mm !== LH.NULL_USER_CONTEXT, Um = Hm && !mm.isLoggedIn(), dm = (0, pH.m)({
          enabled: Um
        });
        return !(Hm && !Um) && dm && dm.length > 0
      }();
      return CF(Hm, jF("hubOffersLogin", dm, (0, pH.g)())) ? (0, AH.jsx)(wm.d, {
        disabled: !1 === dm,
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          km.d.openAccountSettings()
        },
        children: (0, AH.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, AH.jsx)(Ym.d, {
            name: "triangle-exclamation"
          }), Um("auth:login")]
        })
      }) : null
    }

    function zF(mm) {
      var Hm;
      let {
        onPressEarly: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), {
        userContext: xm,
        isUserContextUpdating: Dm
      } = (0, Am.e)();
      (0, NH.m)();
      const Bm = Dm ? null : (0, NH.i)(xm, {
        holdsPress: !1
      });
      return (0, AH.jsx)(wm.d, {
        padKey: "pauseMenu-profile",
        onPointerDown: null === Bm || void 0 === Bm ? void 0 : Bm.onPointerDownCapture,
        touchPressOn: "pointerup",
        onClick: null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm.onClick) && void 0 !== Hm ? Hm : Um,
        children: (0, AH.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, AH.jsx)(Ym.d, {
            name: "user"
          }), (0, AH.jsx)("span", {
            className: "PauseMenuIconName",
            children: dm("general:profile")
          })]
        })
      })
    }

    function JF(mm) {
      let {
        onBack: Hm
      } = mm;
      const {
        userContext: Um,
        isUserContextUpdating: xm
      } = (0, Am.e)();
      return (0, dm.useEffect)((() => {
        xm || (0, NH.b)(Um)
      }), [Um, xm]), (0, AH.jsx)("div", {
        className: "PauseMenuHubProfileOpening",
        children: (0, AH.jsx)(tF.g, {
          onBack: Hm
        })
      })
    }

    function uF() {
      const {
        userContext: mm
      } = (0, Am.e)(), Hm = mm.getPlayerCosmetics().profileEffect, Um = Hm ? vF.f[Hm] : void 0;
      return (0, AH.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [Um && (0, AH.jsx)(Um, {
          simple: !0
        }), (0, XF.b)().motion && (0, AH.jsx)(cF.c, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var TF = Um(5004),
      eF = Um(40104);

    function SF(mm) {
      let {
        canInvite: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), {
        shownLobbyName: dm
      } = (0, Fd.h)("connectedGame"), xm = (0, eF.d)();
      return (0, AH.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, AH.jsx)(rF, {
          gameTitle: xm,
          lobbyName: dm
        }), Hm && (0, AH.jsxs)(wm.X, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: TF.j,
          children: [(0, AH.jsx)(Ym.d, {
            name: "user-plus"
          }), Um("general:invite")]
        })]
      })
    }

    function rF(mm) {
      let {
        gameTitle: Hm,
        lobbyName: Um
      } = mm;
      const xm = (0, dm.useRef)(null),
        [Am, Dm] = (0, dm.useState)("closed"),
        [Bm, Pm] = (0, dm.useState)(!1);
      (0, dm.useLayoutEffect)((() => {
        const mm = xm.current,
          Hm = new ResizeObserver((() => {
            const Hm = Array.from(mm.children).some((mm => mm.scrollWidth > mm.clientWidth));
            Pm(Hm), Hm || Dm("closed")
          }));
        return Hm.observe(mm), () => {
          Hm.disconnect()
        }
      }), [Hm, Um]);
      const Lm = "closed" !== Am && Bm;
      return (0, AH.jsxs)("div", {
        className: aU()("PauseMenuGameNames", {
          Expandable: Bm
        }),
        ...Bm ? (0, wm.gb)() : {},
        "aria-expanded": Bm ? "open" === Am : void 0,
        onClick: Bm ? () => {
          Dm("open" === Am ? "closing" : "open")
        } : void 0,
        children: [(0, AH.jsxs)("div", {
          ref: xm,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === Am || void 0,
          children: [(0, AH.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === Hm && (0, AH.jsx)(HH.e, {}), Hm]
          }), Um && (0, AH.jsxs)(AH.Fragment, {
            children: [(0, AH.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, AH.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: Um
            })]
          })]
        }), Lm && (0, AH.jsxs)("div", {
          className: aU()("PauseMenuGameNamesFull", {
            Closing: "closing" === Am
          }),
          onAnimationEnd: () => {
            "closing" === Am && Dm("closed")
          },
          children: [(0, AH.jsxs)("div", {
            children: [null === Hm && (0, AH.jsx)(HH.e, {}), Hm]
          }), Um && (0, AH.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: Um
          })]
        })]
      })
    }

    function gF(mm) {
      const Hm = (0, UU.usePurchasesAnswer)(),
        {
          userContext: Um
        } = (0, Am.e)(),
        {
          storeAnswerOverdue: xm
        } = (0, am.l)(["storeAnswerOverdue"]),
        Dm = !0 === Hm || null !== mm,
        Bm = !Dm && !xm && (null === Hm || Um === LH.NULL_USER_CONTEXT);
      return (0, dm.useEffect)((() => {
        if (!Bm) return;
        const mm = setTimeout((() => {
          am.d.set({
            storeAnswerOverdue: !0
          })
        }), 1e4);
        return () => {
          clearTimeout(mm)
        }
      }), [Bm]), Bm ? null : Dm
    }

    function yF() {
      return (0, AH.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function EF() {
      const mm = (0, mU.N)(),
        {
          view: Hm
        } = (0, Xd.w)(),
        {
          storeAnswerOverdue: Um
        } = (0, am.l)(["storeAnswerOverdue"]),
        dm = gF(Hm);
      return {
        shown: jF("menuStoreShown", dm, !(0, UU.isBillingStoreKnown)() || null !== (0, UU.getBillingStore)(), Um && !1 === dm),
        badge: null !== mm && void 0 !== mm ? mm : "ready" === (null === Hm || void 0 === Hm ? void 0 : Hm.kind) ? "dot" : null
      }
    }

    function VF(mm) {
      let {
        badge: Hm
      } = mm;
      return (0, AH.jsxs)(AH.Fragment, {
        children: ["new" === Hm && (0, AH.jsx)(yF, {}), "dot" === Hm && (0, AH.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var WF = Um(4953),
      OF = Um(5014),
      fF = Um(3805),
      GF = Um(8319);

    function wF(mm) {
      let {
        icon: Hm,
        name: Um,
        shortName: dm = Um,
        padKey: xm,
        className: Am,
        analyticsClick: Dm,
        onClick: Bm,
        badges: Pm,
        children: Lm
      } = mm;
      return (0, AH.jsx)(wm.X, {
        className: aU()("PauseMenuIconButton", Am),
        title: Um,
        analyticsClick: Dm,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: xm,
        onClick: Bm,
        children: (0, AH.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, AH.jsx)(Ym.d, {
            name: Hm
          }), dm && (0, AH.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, AH.jsx)("span", {
              children: dm
            })
          }), Lm, Pm && (0, AH.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: Pm
          })]
        })
      })
    }

    function YF(mm) {
      let {
        labelled: Hm,
        open: Um,
        children: xm
      } = mm;
      const Am = (0, dm.useRef)(null);
      return (0, dm.useLayoutEffect)((() => {
        if (Hm || !Um) return;
        const mm = Am.current;
        let dm = 1;
        const xm = new ResizeObserver((() => {
            const Hm = mm.querySelectorAll(".PauseMenuIconButton");
            if (0 === Hm.length || 0 === mm.clientWidth) return;
            const Um = getComputedStyle(Hm[0]),
              xm = parseFloat(Um.fontSize),
              Am = parseFloat(Um.paddingLeft) + parseFloat(Um.paddingRight),
              Dm = parseFloat(getComputedStyle(Hm[0].querySelector(".PauseMenuIconFace")).columnGap),
              Bm = [];
            for (const mm of Hm) {
              const Hm = mm.querySelector(".PauseMenuIconName"),
                Um = mm.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              Bm.push({
                box: Hm,
                width: Hm.firstElementChild.getBoundingClientRect().width / dm,
                room: mm.clientWidth - Am - Um - Dm - 1
              })
            }
            let Pm = Math.max(Math.min(1, GF.c.minText / xm), Math.min(1, ...Bm.map((mm => mm.room / mm.width))));
            const Lm = (0, fF.c)() ? 1 : 4 / 3,
              Fm = Bm.every((mm => mm.room / mm.width * Lm >= Pm));
            mm.dataset.iconWords = Fm ? "shown" : "none", Fm || (Pm = 1), Math.abs(Pm - dm) > .001 && (dm = Pm, mm.style.setProperty("--pauseMenuIconWordScale", String(dm)));
            for (const mm of Bm) {
              const Hm = mm.width * dm - mm.room,
                Um = Fm && Hm > .5;
              mm.box.toggleAttribute("data-scrolls", Um), Um && mm.box.style.setProperty("--pauseMenuIconWordShift", `${Hm}px`)
            }
          })),
          Dm = () => {
            xm.disconnect(), xm.observe(mm);
            for (const Hm of mm.querySelectorAll(".PauseMenuIconFace > :first-child")) xm.observe(Hm)
          };
        Dm();
        const Bm = new MutationObserver(Dm);
        return Bm.observe(mm, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", Dm), () => {
          xm.disconnect(), Bm.disconnect(), document.fonts.removeEventListener("loadingdone", Dm), delete mm.dataset.iconWords, mm.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [Hm, Um]), (0, AH.jsx)("div", {
        ref: Am,
        className: aU()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: Hm
        }),
        children: xm
      })
    }

    function iF(mm) {
      let {
        action: Hm
      } = mm;
      const {
        isTouchScreen: Um
      } = (0, am.l)(["isTouchScreen"]), dm = (0, Qm.x)();
      return Um && !dm ? null : (0, AH.jsx)(wx.e, {
        className: "PauseMenuKey",
        noaAction: Hm,
        padHidesKey: !0
      })
    }

    function mh(mm) {
      let {
        page: Hm,
        icon: Um,
        Button: dm = wm.d,
        className: xm,
        title: Am,
        analyticsClick: Dm,
        padDefaultFocus: Bm,
        disabled: Pm,
        children: Lm
      } = mm;
      return (0, AH.jsx)(dm, {
        className: xm,
        title: Am,
        analyticsClick: Dm,
        padDefaultFocus: Bm,
        disabled: Pm,
        padKey: `pauseMenu-${Hm}`,
        touchPressOn: "pointerup",
        onClick: () => {
          km.d.openPage(Hm)
        },
        children: (0, AH.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, AH.jsx)(Ym.d, {
            name: Um
          }), Lm]
        })
      })
    }

    function Hh(mm) {
      let {
        page: Hm,
        labelled: Um = !1,
        ...dm
      } = mm;
      return Um ? (0, AH.jsxs)(mh, {
        page: Hm,
        icon: dm.icon,
        className: dm.className,
        title: dm.name,
        analyticsClick: dm.analyticsClick,
        children: [dm.name && (0, AH.jsx)("span", {
          className: "PauseMenuIconName",
          children: dm.name
        }), dm.children, dm.badges]
      }) : (0, AH.jsx)(wF, {
        ...dm,
        padKey: `pauseMenu-${Hm}`,
        onClick: () => {
          km.d.openPage(Hm)
        }
      })
    }

    function Uh(mm) {
      let {
        shown: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), dm = EF();
      return CF(Hm, dm.shown) ? (0, AH.jsxs)(mh, {
        page: Im.q.COSMETIC_SHOP,
        icon: "store",
        className: "PauseMenuBadgedButton",
        Button: wm.F,
        disabled: !dm.shown,
        children: [Um("store:title"), (0, AH.jsx)(VF, {
          badge: dm.badge
        })]
      }) : null
    }

    function dh(mm) {
      let {
        inGame: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)();
      return (0, ED.l)() ? (0, AH.jsx)(Hh, {
        page: Im.q.SEASON_PASS,
        icon: "ticket-perforated",
        name: Um("seasonPass:title"),
        shortName: Um("seasonPass:titleShort"),
        className: aU()({
          PauseMenuChristmasButton: !Hm && (0, XF.b)().theme
        }),
        labelled: !Hm
      }) : null
    }

    function xh() {
      const mm = (0, WF.u)().length > 0;
      return (0, AH.jsx)(SF, {
        canInvite: mm
      })
    }

    function Ah(mm) {
      let {
        inGame: Hm,
        keyBadge: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), xm = !!(0, Bm.n)("canCustomiseChar");
      return Hm && !xm ? null : (0, AH.jsxs)(mh, {
        page: Im.q.CUSTOMISATION,
        icon: "shirt",
        children: [dm("general:customize"), Um && (0, AH.jsx)(iF, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function Dh() {
      const {
        t: mm
      } = (0, Lm.I)();
      return (0, OF.c)() ? (0, AH.jsx)(wF, {
        icon: WF.n.icon,
        name: mm("general:lobby"),
        padKey: `pauseMenu-${Im.q.LOBBY_LEADERBOARD}`,
        onClick: WF.n.open
      }) : null
    }

    function Bh() {
      const {
        t: mm
      } = (0, Lm.I)(), Hm = (0, WF.w)();
      return null === Hm ? null : (0, AH.jsx)(wF, {
        icon: WF.r.icon,
        name: mm("general:tasksAndLeaderboards"),
        shortName: mm("tasks" === Hm ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: WF.r.open
      })
    }

    function Ph() {
      const {
        t: mm
      } = (0, Lm.I)(), Hm = (0, WF.s)();
      return Hm ? (0, AH.jsx)(wF, {
        icon: Hm.icon,
        name: mm("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: Hm.open
      }) : null
    }
    var Lh = Um(5192),
      Fh = Um(40110);

    function hh(mm) {
      let {
        show: Hm,
        open: Um
      } = mm;
      const {
        t: xm
      } = (0, Lm.I)(), {
        gameState: Am
      } = (0, am.l)(["gameState"]), Dm = "inGame" === Am, [Bm, Fm] = (0, dm.useState)(!1);
      (0, dm.useEffect)((() => {
        Hm || Fm(!1)
      }), [Hm]);
      const hm = Hm && !Dm && Bm,
        bm = Hm && !hm,
        Rm = aF && (0, AH.jsx)(Hh, {
          page: Im.E,
          icon: "trophy",
          className: aU()({
            PauseMenuBadgedButton: !Dm
          }),
          labelled: !Dm,
          children: (0, AH.jsx)(aF.Label, {
            nameClassName: "PauseMenuIconName",
            short: Dm
          })
        }),
        lm = Um && Rm && aF && (0, AH.jsx)(aF.Shown, {
          children: Rm
        }),
        Nm = (0, AH.jsxs)("div", {
          className: aU()("PauseMenuScroll", {
            PauseMenuHub: !Dm
          }),
          style: bm ? void 0 : {
            display: "none"
          },
          children: [!Dm && (0, AH.jsx)(uF, {}), (0, AH.jsxs)("div", {
            className: "PauseMenu",
            children: [(0, AH.jsxs)("div", {
              className: "PauseMenuMain",
              children: [(0, AH.jsxs)("div", {
                className: "PauseMenuHeader",
                children: [(0, AH.jsxs)("div", {
                  className: "PauseMenuHeaderLogo",
                  children: [(0, AH.jsx)(HH.e, {
                    showFace: !0,
                    loading: !1
                  }), "bloxd.io"]
                }), Dm && Um && (0, AH.jsx)(xh, {})]
              }), Dm && (0, AH.jsx)(wm.h, {
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  km.d.close(), (0, oA.u)(oA.d), Ed.l.Oh(kF.i)
                },
                children: (0, AH.jsxs)("span", {
                  className: "PauseMenuButtonLabel",
                  children: [(0, AH.jsx)(Ym.d, {
                    name: "play"
                  }), xm("general:resume")]
                })
              }), Um && (0, AH.jsx)(Uh, {
                shown: Hm
              }), (0, AH.jsxs)(mh, {
                page: Im.q.SETTINGS,
                icon: "gear",
                className: "PauseMenuSettings",
                padDefaultFocus: !Dm,
                children: [xm("general:settings"), Um && (0, AH.jsx)(iF, {
                  action: "OpenSettingsPage"
                })]
              }), Dm && (0, AH.jsx)(RF.e, {
                className: "PauseMenuLeave",
                labelClassName: "PauseMenuButtonLabel"
              }), !Dm && (0, AH.jsx)(oF, {
                shown: Hm
              }), !Dm && (0, AH.jsx)(nF, {}), (0, AH.jsxs)(YF, {
                labelled: !Dm,
                open: Um,
                children: [!Dm && lm, Dm && Pm.featureFlags.useSocialFeatures && (0, AH.jsx)(Hh, {
                  page: Im.q.SOCIAL,
                  icon: "user-group",
                  name: xm("socialBar:social"),
                  analyticsClick: {
                    id: "social.open_menu",
                    value: "menu_tab"
                  },
                  badges: Um && (0, AH.jsx)(Lh.c, {})
                }), Um && (0, AH.jsx)(dh, {
                  inGame: Dm
                }), Dm && lm, !Dm && (0, AH.jsx)(zF, {
                  onPressEarly: () => {
                    Fm(!0)
                  }
                }), (0, AH.jsx)(Dh, {}), Dm && (0, AH.jsx)(Bh, {}), Dm && (0, AH.jsx)(Ph, {})]
              })]
            }), (0, AH.jsxs)("div", {
              className: "PauseMenuPlayer",
              children: [bm && (0, AH.jsx)(qF, {}), (0, AH.jsx)(Ah, {
                inGame: Dm,
                keyBadge: Um
              })]
            })]
          })]
        });
      return (0, AH.jsxs)(AH.Fragment, {
        children: [Nm, hm && (0, AH.jsx)(JF, {
          onBack: () => {
            Fm(!1)
          }
        })]
      })
    }
    const bh = (0, dm.memo)((function(mm) {
      let {
        open: Hm,
        show: Um
      } = mm;
      return (0, Fh.b)(Hm, {
        idleOnly: !0
      }) ? (0, AH.jsx)(hh, {
        show: Um,
        open: Hm
      }) : null
    }));
    Um(5391);
    var ah = Um(5699),
      kh = Um(2052),
      Rh = Um(4859),
      lh = Um(5421),
      Ih = Um(5405),
      Nh = Um(1953),
      sh = Um(5596),
      ph = Um(5423),
      Mh = Um(5761),
      Kh = Um(4119),
      Qh = Um(5991),
      qh = Um(4113),
      ch = Um(3280),
      vh = Um(7874),
      Xh = Um(5447);
    const th = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function jh(mm, Hm) {
      const [xm] = (0, dm.useState)(ch.i), [Am, Dm] = (0, dm.useState)(!1);
      xm && Hm && !Am && Dm(!0),
        function(mm) {
          const Hm = (0, Qm.x)(),
            xm = mm && !Hm;
          (0, dm.useEffect)((() => {
            if (!xm) return;
            let mm = null,
              Hm = null,
              dm = null;
            const Am = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Xh.getBillingClient)().purchaseUnderWay,
              Dm = () => {
                var Um;
                null === (Um = dm) || void 0 === Um || Um(), dm = null, null !== mm && (clearTimeout(mm), mm = null), null !== Hm && (clearTimeout(Hm), Hm = null)
              },
              Bm = () => {
                (0, vh.o)(!1), (0, vh.l)(!1), Dm(), mm = setTimeout((() => {
                  mm = null, dm = (0, YL.e)((() => {
                    dm = null, Am() ? Bm() : ((0, vh.o)(!0), Hm = setTimeout((() => {
                      Hm = null, dm = (0, YL.e)((() => {
                        dm = null, Am() ? Bm() : (0, vh.l)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => Um(7865))).then((mm => {
                      mm.startBackgroundGameSetup()
                    }), (mm => {
                      console.warn("Background game setup: its chunk failed to load", mm)
                    })))
                  }))
                }), 2e3)
              };
            for (const Um of th) window.addEventListener(Um, Bm, {
              capture: !0,
              passive: !0
            });
            return Bm(), () => {
              for (const mm of th) window.removeEventListener(mm, Bm, {
                capture: !0
              });
              Dm(), (0, vh.o)(!1), (0, vh.l)(!1)
            }
          }), [xm])
        }(xm && Am && mm)
    }
    var Zh = Um(4058),
      Ch = Um(5932),
      nh = Um(5954),
      oh = Um(5973),
      zh = Um(5982);

    function Jh(mm) {
      let {
        giftRecipient: Hm,
        selfName: Um,
        inputRef: dm,
        pickerRef: xm
      } = mm;
      const {
        t: Am
      } = (0, Lm.I)(), Dm = (0, zh.i)(), {
        suggestions: Bm,
        loaded: Pm
      } = (0, zh.j)({
        selfName: Um,
        max: Dm ? void 0 : 0
      }), {
        query: Fm,
        via: hm,
        recipient: bm,
        recipientCosmetics: am
      } = Hm, km = Fm.trim().toLowerCase(), Rm = "search" !== hm && km ? Bm.find((mm => mm.name.toLowerCase() === km)) : void 0, lm = "" !== km && !Rm, {
        showPicker: Im,
        showChooseFriendLink: Nm,
        typeNameInstead: sm,
        chooseFriendInstead: pm
      } = (0, zh.g)({
        pickerOn: Dm,
        suggestions: Bm,
        loaded: Pm,
        typedName: lm,
        friendChosen: void 0 !== Rm,
        inputRef: dm
      }), Mm = (0, AH.jsx)(nh.e, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: Am("socialBar:enterPlayerName"),
        giftRecipient: Hm,
        inputRef: dm,
        text: Fm
      });
      return Dm ? Im ? (0, AH.jsx)(oh.g, {
        className: "CosmeticShopGiftPicker",
        handleRef: xm,
        suggestions: Bm,
        loaded: Pm,
        chosenName: null !== (Km = null === Rm || void 0 === Rm ? void 0 : Rm.name) && void 0 !== Km ? Km : null,
        chosenCosmetics: Rm ? am : null,
        pending: void 0 !== Rm && "pending" === bm.status,
        onChoose: mm => {
          "gift" !== (0, Kh.u)(Fm) && (0, Jm.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), Hm.choose(mm.name, mm.kind)
        },
        onTypeNameInstead: sm
      }) : (0, AH.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [Mm, Nm && (0, AH.jsx)(oh.e, {
          onClick: () => {
            pm(), lm && Hm.clear()
          }
        })]
      }) : Mm;
      var Km
    }
    var uh = Um(5901),
      Th = Um(5708),
      eh = Um(2068),
      Sh = Um(7175),
      rh = Um(6659),
      gh = Um(6252);

    function yh(mm) {
      let {
        wearer: Hm
      } = mm;
      return (0, AH.jsx)(gh.b, {
        className: "HyperRankShowcase",
        wearer: Hm,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Eh = Um(5870),
      Vh = Um(3705);
    const Wh = Um.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Oh() {
      (0, Vh.g)(Wh, {
        lowPriority: !1
      })
    }

    function fh() {
      const {
        t: mm
      } = (0, Lm.I)(), [Hm, Um] = (0, dm.useState)("starting"), xm = (0, dm.useRef)(null), Am = (0, EU.b)(), Dm = (0, dm.useRef)(null), Bm = (0, dm.useCallback)((() => {
        const mm = xm.current;
        null !== mm.error && mm.load();
        const Hm = mm.play();
        Dm.current = Hm, Hm.catch((mm => {
          (0, Sh.b)("Failed to play Super Rank video", mm), Am.current && Dm.current === Hm && Um("failed")
        }))
      }), [Am]);
      return (0, dm.useEffect)((() => {
        const mm = xm.current;
        let Hm;

        function Um() {
          clearTimeout(Hm), Hm = setTimeout(Bm, 3e3)
        }
        return Bm(), mm.addEventListener("ended", Um), () => {
          clearTimeout(Hm), mm.removeEventListener("ended", Um)
        }
      }), [Bm]), (0, AH.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, AH.jsx)("video", {
          ref: xm,
          src: `${gU.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Wh,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Hm,
          onPlaying: () => {
            Um("playing")
          },
          onError: () => {
            Um("failed")
          }
        }), ("failed" === Hm || "loading" === Hm) && (0, AH.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, AH.jsx)(wm.d, {
            ariaLabel: mm("general:play"),
            loading: "loading" === Hm,
            onClick: () => {
              Um("loading"), Bm()
            },
            touchPressOn: "pointerup",
            children: (0, AH.jsx)(Ym.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function Gh(mm) {
      let {
        tierId: Hm,
        wearer: Um,
        onBack: dm,
        cta: xm,
        recipient: Am,
        afterCta: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Lm.I)(), Pm = "hyper" === (0, XH.j)(Hm).look;
      return (0, AH.jsxs)("div", {
        className: aU()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Pm
        }),
        children: [(0, AH.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, AH.jsx)(wm.b, {
            className: "StoreDetailBackButton",
            onClick: dm,
            padBack: !0,
            showPress: !0,
            children: Bm("general:back")
          }), (0, AH.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, AH.jsx)(XH.f, {
              tierId: Hm
            })
          }), Am]
        }), (0, AH.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Pm && (0, AH.jsx)(yh, {
            wearer: Um
          }), !Pm && (0, AH.jsx)(fh, {}), (0, AH.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Pm && (0, AH.jsx)(Eh.d, {}), !Pm && (0, AH.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, AH.jsx)(rh.c, {
                tierId: Hm
              })
            }), (0, AH.jsxs)("div", {
              className: "StoreTileActions",
              children: [xm, Dm]
            })]
          })]
        })]
      })
    }
    var wh = Um(6025),
      Yh = Um(5718);

    function ih() {
      const {
        t: mm
      } = (0, Lm.I)();
      return (0, AH.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, AH.jsxs)("li", {
          children: [(0, AH.jsx)(Ym.d, {
            name: "check"
          }), (0, AH.jsx)(uh.c, {
            text: mm("store:colourfulNames")
          })]
        }), (0, AH.jsxs)("li", {
          children: [(0, AH.jsx)(Ym.d, {
            name: "check"
          }), mm("store:perkCapes")]
        }), (0, AH.jsxs)("li", {
          children: [(0, AH.jsx)(Ym.d, {
            name: "check"
          }), mm((0, zH.b)().key)]
        }), (0, AH.jsxs)("li", {
          children: [(0, AH.jsx)(Ym.d, {
            name: "check"
          }), mm("store:perkFriends", {
            count: (0, ZH.e)(["super"])
          })]
        })]
      })
    }

    function mb(mm, Hm) {
      return 1 === Hm ? mm("store:oneDayLeft") : mm("store:daysLeft", {
        days: Hm
      })
    }

    function Hb(mm) {
      let {
        daysLeft: Hm,
        totalDays: Um,
        urgent: dm
      } = mm;
      const {
        t: xm
      } = (0, Lm.I)(), Am = Um > 0 ? Math.min(1, Math.max(.03, Hm / Um)) : 1;
      return (0, AH.jsxs)("div", {
        className: aU()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: dm
        }),
        children: [(0, AH.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: mb(xm, Hm)
        }), (0, AH.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, AH.jsx)("i", {
            style: {
              width: 100 * Am + "%"
            }
          })
        })]
      })
    }

    function Ub(mm) {
      var Hm;
      let {
        state: Um,
        urgent: xm,
        daysLeft: Am,
        totalDays: Dm,
        recipientHasSuperRank: Bm,
        busy: Pm,
        highlight: Fm,
        onOpen: hm,
        onAct: bm,
        onNeedRecipient: am,
        wearer: km,
        live: Rm,
        portrait: lm,
        half: Im = !1
      } = mm;
      const {
        t: Nm
      } = (0, Lm.I)(), sm = Date.now(), pm = (0, XH.o)(sm), Mm = "hyper" === pm.look, Km = (0, ED.e)(), Qm = Mm ? void 0 : Oh, qm = (0, uh.g)(Um), cm = (0, XH.q)(sm), {
        days: Xm
      } = cm.product, tm = Nm("store:recipientHasSuperRank", {
        giftDays: Xm
      }), jm = null === (Hm = LU("subscribed" === Um)) || void 0 === Hm ? void 0 : Hm.text, Zm = Mm && !qm && "subscribed" !== Um && "pending" !== Um && (0, UU.subscriptionsSold)(), [Cm, nm] = (0, dm.useState)(!0), [om, zm] = (0, dm.useState)(!1), Jm = (0, dm.useContext)(wh.d), um = (0, dm.useRef)(null);
      return (0, Yh.c)(um), (0, AH.jsx)(RU.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: aU()("StoreTile StoreSuperRankTile", {
          StoreTileGift: qm,
          BoxLiftByOffset: qm,
          StoreSuperRankTileUrgent: xm,
          StoreSuperRankTileWithChip: Bm,
          StoreSuperRankTileGiftReady: "gift" === Um,
          StoreHyperRankTile: Mm,
          StoreHyperRankTileHalf: Im,
          StoreHyperRankTileButtonsAside: Im || null === Km,
          StoreHyperRankTileInGameAds: Im && (0, zH.d)(),
          StoreHyperRankTileWeekly: Zm && om
        }),
        ...(0, uh.e)(Nm(pm.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Qm,
        onFocus: Qm,
        onClick: hm,
        children: (0, AH.jsxs)("div", {
          className: "StoreTileClip",
          children: [Mm && (0, AH.jsx)(gh.b, {
            className: "StoreHyperRankTileStage",
            wearer: km,
            active: Rm && !Jm,
            turnable: !0
          }), !Mm && (0, AH.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${pm.artUrl})`
            }
          }), qm && (0, AH.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, AH.jsxs)("div", {
            className: "StoreTileContent",
            children: [Bm && (0, AH.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: tm,
              children: tm
            }), (0, AH.jsx)("div", {
              ref: um,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, AH.jsx)(XH.f, {
                tierId: (0, tH.j)(sm).id
              })
            }), qm && (0, AH.jsx)("div", {
              className: "StoreTilePitch",
              children: Nm("store:giftPitch", {
                days: Xm
              })
            }), "recharge" === Um && (0, AH.jsx)(Hb, {
              daysLeft: Am,
              totalDays: Dm,
              urgent: xm
            }), jm && (0, AH.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, AH.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: jm
              })
            }), Mm && (0, AH.jsx)(Eh.h, {
              portrait: lm,
              summary: Im
            }), !Mm && (0, AH.jsx)(ih, {}), (0, AH.jsxs)("div", {
              className: "StoreTileActions",
              children: [Zm && (0, AH.jsx)(hU.d, {
                onOfferedChange: nm,
                onWeeklyShownChange: zm,
                advertisesPass: !0
              }), (0, eh.h)(cm.product.tierId, sm) && (0, AH.jsx)(uh.d, {
                state: Um,
                item: "superRank",
                price: cm.price,
                busy: Pm,
                highlight: Fm,
                quiet: Zm && Cm,
                onAct: bm,
                onNeedRecipient: am
              }), "needsRecipient" === Um && (0, AH.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: Nm("store:pickRecipientFirst")
              }), xm && (0, AH.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === Am ? Nm((0, zH.b)().endsInOneDayKey) : Nm((0, zH.b)().endsInDaysKey, {
                  days: Am
                })
              })]
            })]
          })]
        })
      })
    }
    var db = Um(2043),
      xb = Um(1327),
      Ab = Um(5846),
      Db = Um(1965),
      Bb = Um(2061),
      Pb = Um(40125);

    function Lb(mm) {
      let {
        character: Hm,
        drawn: Um,
        onDrawn: xm
      } = mm;
      const Am = (0, dm.useRef)(null);
      if ((0, dm.useContext)(wh.d)) return null;
      const Dm = (0, Pb.b)(Hm);
      return (0, AH.jsx)("div", {
        className: aU()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Um
        }),
        children: (0, AH.jsx)(NF.e, {
          ref: Am,
          framing: "store",
          turntableFromYaw: Um ? Dm.yaw : null,
          loadingCover: Um,
          onReady: () => {
            var mm, Um;
            null === (mm = Am.current) || void 0 === mm || mm.setOrbit(Dm), null === (Um = Am.current) || void 0 === Um || Um.setAllCosmetics(Bb.c[Hm].cosmetics)
          },
          onDrawn: xm
        })
      })
    }
    var Fb = Um(5667),
      hb = Um(5669);
    const bb = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      ab = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function kb(mm) {
      var Hm;
      let {
        tile: Um,
        seasonPass: xm,
        canGoLive: Am,
        live: Dm,
        busy: Bm,
        highlight: Pm,
        onLiveStart: Fm,
        onLiveEnd: hm,
        onOpen: bm,
        onAct: am,
        onNeedRecipient: km
      } = mm;
      const {
        t: Rm
      } = (0, Lm.I)(), {
        pack: lm,
        state: Im
      } = Um, Nm = kh.c[lm], sm = (0, kh.f)(lm), pm = (0, Zh.n)(lm), Mm = sh.e[pm], Km = ab.has(pm), {
        tier: Qm
      } = Nm, qm = (0, hb.f)(lm), cm = "legendary" === Qm || "mythic" === Qm || "ultra" === Qm, Xm = (0, dm.useRef)(null);
      (0, Db.e)(Xm, "epic" === Qm || cm || Km);
      const [tm, jm] = (0, dm.useState)(!1);
      return !Dm && tm && jm(!1), (0, AH.jsx)(RU.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: Xm,
        className: aU()("StoreCharacterCard", bb[Qm], {
          StoreCharacterCardOwned: "owned" === Im || "recipientOwns" === Im,
          StoreCharacterCardGift: (0, uh.g)(Im),
          BoxLiftByOffset: (0, uh.g)(Im),
          StoreCharacterCardItem: void 0 === sm
        }),
        onPointerMove: mm => {
          "mouse" !== mm.pointerType || 0 === mm.movementX && 0 === mm.movementY || !Am || Dm || void 0 === sm || Fm()
        },
        onPointerLeave: hm,
        children: (0, AH.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, AH.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: Mm && (0, AH.jsx)(Mm, {
              simple: !0
            })
          }), cm && (0, AH.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, AH.jsxs)(RH.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, db.e)({
              kind: "pack",
              pack: lm
            }, Date.now()),
            "data-store-item": lm,
            onClick: mm => {
              (0, xb.b)(mm) && (mm.preventDefault(), bm())
            },
            children: [(0, AH.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, AH.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, AH.jsx)("div", {
                className: aU()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: tm
                }),
                style: {
                  backgroundImage: `url(${(0,Zh.t)(lm)})`
                }
              }), Dm && void 0 !== sm && (0, AH.jsx)(Lb, {
                character: sm,
                drawn: tm,
                onDrawn: () => {
                  jm(!0)
                }
              })]
            }), (0, AH.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (Hm = Nm.displayName) && void 0 !== Hm ? Hm : lm
            }), (0, AH.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, AH.jsx)(Fb.e, {
                tier: Qm
              }), qm.length > 0 && (0, AH.jsx)("span", {
                className: aU()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: qm.length > 1
                }),
                children: qm.map((mm => {
                  let {
                    icon: Hm,
                    label: Um
                  } = mm;
                  return (0, AH.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, AH.jsx)(Ym.d, {
                      name: Hm,
                      className: "StoreCharacterAnimatedIcon"
                    }), Um]
                  }, Hm)
                }))
              }), null !== xm && (0, Ab.L)(xm, lm) && (0, AH.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: Rm("store:inBlockPass", {
                  emoji: xm.emoji
                })
              })]
            })]
          }), (0, AH.jsx)("div", {
            className: "StoreCharacterScrim"
          }), Km && (0, AH.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, AH.jsx)(yF, {})
          }), (0, AH.jsx)(hb.b, {
            labels: qm,
            iconOnly: !0,
            className: aU()({
              PackAnimationBadgesBelowOwned: "owned" === Im
            })
          }), "owned" === Im && (0, AH.jsx)("span", {
            className: "StoreCharacterOwned",
            title: Rm("general:owned"),
            "aria-label": Rm("general:owned"),
            children: (0, AH.jsx)(Ym.d, {
              name: "check"
            })
          }), (0, AH.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, AH.jsx)(uh.d, {
              state: Im,
              item: lm,
              price: (0, Rh.d)(lm),
              busy: Bm,
              highlight: Pm,
              onAct: am,
              onNeedRecipient: km
            })
          })]
        })
      })
    }

    function Rb(mm) {
      let {
        tiles: Hm,
        busy: Um,
        highlightItem: xm,
        onOpen: Am,
        onAct: Dm,
        onNeedRecipient: Bm,
        livePack: Pm,
        setLivePack: Lm
      } = mm;
      const [Fm] = (0, dm.useState)(ch.i), hm = (0, ED.e)();
      return (0, AH.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Hm.map((mm => (0, AH.jsx)(kb, {
          tile: mm,
          seasonPass: hm,
          canGoLive: !Fm,
          live: Pm === mm.pack,
          busy: Um,
          highlight: xm === mm.pack,
          onLiveStart: () => {
            Lm(mm.pack)
          },
          onLiveEnd: () => {
            Lm((Hm => Hm === mm.pack ? null : Hm))
          },
          onOpen: () => {
            Am(mm.pack)
          },
          onAct: () => {
            Dm(mm.pack)
          },
          onNeedRecipient: Bm
        }, mm.pack)))
      })
    }
    const lb = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      Ib = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var Nb = Um(825);
    const sb = new URLSearchParams(window.location.search).has("storeFeatured"),
      pb = sb || "featured" === Nb.d.store_featured_v1;
    var Mb = Um(40141),
      Kb = Um(10786),
      Qb = Um(10797),
      qb = Um(10778),
      cb = Um(4915);
    const vb = [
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

    function Xb(mm) {
      let {
        count: Hm,
        lit: Um = Hm
      } = mm;
      const dm = vb[Math.min(Hm, 10) - 1];
      let xm = 0;
      return (0, AH.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": dm.length,
          "--clusterWidest": Math.max(...dm)
        },
        "aria-hidden": !0,
        children: dm.map(((mm, Hm) => (0, AH.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: mm
          }, (() => {
            const mm = xm++;
            return (0, AH.jsx)("img", {
              className: aU()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: mm >= Um
              }),
              style: {
                "--coreIndex": mm
              },
              src: cb.d,
              alt: "",
              draggable: !1
            }, mm)
          }))
        }, Hm)))
      })
    }

    function tb() {
      return (0, AH.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((mm, Hm) => (0, AH.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * Hm + 22.5 + "deg"
          }
        }, Hm)))
      })
    }
    var jb = Um(10756);

    function Zb(mm) {
      let {
        cluster: Hm,
        burstFrom: Um = null,
        children: dm
      } = mm;
      return (0, AH.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, AH.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, AH.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== Um && performance.now() - Um < 1200 && (0, AH.jsx)(tb, {}, Um), (0, AH.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((mm, Hm) => (0, AH.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, Hm)))
          }), Hm]
        }), (0, AH.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: dm
        })]
      })
    }

    function Cb(mm, Hm) {
      return Um => {
        let {
          game: dm,
          fewestCores: xm
        } = Um;
        return xm <= mm && !Hm.some((mm => {
          let {
            schematicId: Hm
          } = mm;
          return Hm === dm.schematicId
        }))
      }
    }

    function nb(mm) {
      let {
        games: Hm,
        joinable: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return 0 === Hm.length ? null : (0, AH.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, AH.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: dm("memberCores:storeGames")
        }), (0, AH.jsx)(jb.e, {
          games: Hm,
          layout: "card",
          joinable: Um,
          analyticsValue: "game",
          onClick: km.c
        })]
      })
    }

    function ob(mm) {
      var Hm, Um;
      let {
        offer: {
          games: xm,
          levels: Am
        },
        active: Dm,
        waiting: Bm,
        onSubscribed: Pm,
        onNoneSold: Fm
      } = mm;
      const {
        t: hm
      } = (0, Lm.I)(), {
        plans: bm,
        loadFailed: am,
        retry: km,
        purchaseUnderWay: Rm,
        subscribeHeld: lm,
        notice: Im,
        subscribePlan: Nm
      } = (0, qU.c)(bH.e), [sm, pm] = (0, dm.useState)(null), Mm = 0 === (null === bm || void 0 === bm ? void 0 : bm.length) && null === Im;
      (0, dm.useEffect)((() => {
        Mm && Fm()
      }), [Mm, Fm]);
      const Km = null !== (Hm = null === (Um = (0, Kb.h)(bm, sm)) || void 0 === Um ? void 0 : Um.cores) && void 0 !== Hm ? Hm : Am[0];
      return (0, AH.jsxs)(AH.Fragment, {
        children: [(0, AH.jsx)(Zb, {
          cluster: (0, AH.jsx)(Xb, {
            count: Km
          }, Km),
          children: (0, fH.N)(Km)
        }), (0, AH.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [am && (0, AH.jsx)(Kb.e, {
            retry: km
          }), !am && (0, AH.jsx)(Kb.c, {
            plans: Bm ? null : bm,
            loadingLevels: Am,
            Mk: {
              cores: sm,
              set: pm
            },
            actionLabel: mm => hm("payments:subscribe", {
              price: mm
            }),
            busy: Rm,
            paymentPending: lm,
            notice: Im,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: mm => {
              Nm(mm, "memberCores").then((mm => {
                "completed" === (null === mm || void 0 === mm ? void 0 : mm.kind) && Pm()
              }))
            }
          })]
        }), (0, AH.jsx)(nb, {
          games: xm,
          joinable: Cb(Km, Dm)
        })]
      })
    }

    function zb(mm) {
      var Hm, Um, xm;
      let {
        games: Am,
        mine: Dm,
        subscription: Bm,
        awaitingCores: Pm,
        arrivedAt: Fm,
        canJoin: hm
      } = mm;
      const {
        t: bm
      } = (0, Lm.I)(), am = (0, qU.h)(Bm), [Rm, lm] = (0, dm.useState)(null), Im = null !== (Hm = null === Dm || void 0 === Dm ? void 0 : Dm.ownedCores) && void 0 !== Hm ? Hm : 0, Nm = null !== (Um = null === Dm || void 0 === Dm ? void 0 : Dm.freeCores) && void 0 !== Um ? Um : 0, sm = Im > 0 && null !== Rm && Rm > Im && null !== am && void 0 !== am && am.levels.includes(Rm) ? Rm : null, pm = null === sm ? 0 : sm - Im, Mm = null !== (xm = null === Dm || void 0 === Dm ? void 0 : Dm.active) && void 0 !== xm ? xm : [], Km = (0, AH.jsx)(nb, {
        games: Am,
        joinable: Cb(Nm + pm, Mm)
      }, "games");
      return (0, AH.jsxs)(AH.Fragment, {
        children: [(0, AH.jsxs)(Zb, {
          burstFrom: Fm,
          cluster: (0, AH.jsx)(Xb, {
            count: null !== sm && void 0 !== sm ? sm : Math.max(Im, 1),
            lit: Nm + pm
          }, `${Im}/${Nm}/${sm}`),
          children: [null !== sm && (0, fH.N)(sm), null === sm && null !== Dm && Im > 0 && (0, AH.jsx)(qb.b, {
            mine: Dm,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === Im && Pm && bm("creatorPurchase:awaitingCores")]
        }), hm && Km, (0, AH.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== am && (0, AH.jsx)(Qb.e, {
            upgrading: am,
            quiet: hm,
            Mk: {
              cores: Rm,
              set: lm
            }
          }), (0, AH.jsx)(wm.e, {
            className: "StoreMemberCoresMine",
            to: vU.d,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: km.c,
            children: bm("memberCores:title")
          })]
        }), !hm && Km]
      })
    }
    const Jb = (0, dm.memo)((function(mm) {
      var Hm, Um, xm, Dm;
      let {
        offer: Bm,
        onNoneSold: Pm
      } = mm;
      const {
        t: Fm
      } = (0, Lm.I)(), hm = (0, dm.useRef)(null);
      (0, Db.e)(hm);
      const {
        data: bm,
        failed: am
      } = (0, KU.g)(), km = function(mm) {
        const [Hm, Um] = (0, dm.useState)(null), xm = (0, dm.useRef)(null);
        return (0, dm.useEffect)((() => {
          null === mm ? Um(null) : null !== xm.current && mm > xm.current && Um(performance.now()), xm.current = mm
        }), [mm]), Hm
      }(null === bm ? null : bm.ownedCores), Rm = (0, GH.g)(QU.p, !0), {
        userContext: lm
      } = (0, Am.e)(), Im = (0, dm.useRef)(lm.whamm);
      Im.current = lm.whamm;
      const [Nm, sm] = (0, dm.useState)(void 0), pm = Nm === lm.whamm;
      (0, Mb.e)({
        waiting: pm,
        store: KU.d,
        data: bm,
        arrived: mm => {
          var Hm;
          return (null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.ownedCores) && void 0 !== Hm ? Hm : 0) > 0
        },
        onArrived: () => {
          sm(void 0)
        },
        onGaveUp: () => {
          sm(void 0)
        }
      });
      const Mm = (null !== (Hm = null === bm || void 0 === bm ? void 0 : bm.ownedCores) && void 0 !== Hm ? Hm : 0) > 0 || null !== Rm.subscription || pm,
        Km = Bm.games.some(Cb(null !== (Um = null === bm || void 0 === bm ? void 0 : bm.freeCores) && void 0 !== Um ? Um : 0, null !== (xm = null === bm || void 0 === bm ? void 0 : bm.active) && void 0 !== xm ? xm : []));
      return (0, AH.jsxs)(RU.d, {
        ref: hm,
        level: 3,
        size: "medium",
        surface: "content",
        className: aU()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: Km
        }),
        "data-store-item": "memberCores",
        children: [(0, AH.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, AH.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, AH.jsx)(Ym.d, {
              name: "gamepad"
            }), Fm("memberCores:stepJoin")]
          }), (0, AH.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, AH.jsx)(Ym.d, {
              name: "star"
            }), Fm("memberCores:stepPerks")]
          })]
        }), !Mm && (0, AH.jsx)(ob, {
          offer: Bm,
          active: null !== (Dm = null === bm || void 0 === bm ? void 0 : bm.active) && void 0 !== Dm ? Dm : [],
          waiting: !Rm.loaded && !Rm.loadFailed || null === bm && !am,
          onSubscribed: () => {
            sm(Im.current), Rm.reload()
          },
          onNoneSold: Pm
        }), Mm && (0, AH.jsx)(zb, {
          games: Bm.games,
          mine: bm,
          subscription: Rm,
          awaitingCores: pm,
          arrivedAt: km,
          canJoin: Km
        })]
      })
    }));
    var ub = Um(40150),
      Tb = Um(4893),
      eb = Um(40154),
      Sb = Um(4871),
      rb = Um(4880);

    function gb() {
      (0, rb.j)(), JU()
    }

    function yb() {
      const {
        t: mm
      } = (0, Lm.I)();
      return (0, AH.jsxs)(RU.d, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, AH.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, AH.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: eb.d,
            alt: "",
            draggable: !1
          }), (0, AH.jsx)(Ym.d, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, AH.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: mm("giftCard:subline")
        }), (0, AH.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, AH.jsxs)(wm.h, {
            className: "GiftCardStoreTileBuy",
            onClick: Sb.c,
            ariaLabel: mm("giftCard:storeTileBuyLabel"),
            children: [mm("general:buy"), " ", (0, AH.jsx)(Ym.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, AH.jsx)(wm.X, {
            className: "GiftCardStoreTileRedeem",
            onClick: gb,
            children: mm("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var Eb = Um(4062);

    function Vb() {
      const {
        t: mm
      } = (0, Lm.I)(), Hm = (0, jU.i)(), [Um, xm] = (0, dm.useState)(!1), Am = (0, dm.useCallback)((() => {
        xm(!0)
      }), []);
      return null === Hm || Um ? null : (0, AH.jsxs)(AH.Fragment, {
        children: [(0, AH.jsx)(ub.d, {
          title: mm("memberCores:planName")
        }), (0, AH.jsx)(Jb, {
          offer: Hm,
          onNoneSold: Am
        })]
      })
    }

    function Wb(mm) {
      let {
        mountAtOnce: Hm,
        children: Um
      } = mm;
      const xm = (0, dm.useRef)(null),
        [Am, Dm] = (0, dm.useState)(Hm),
        Bm = (0, pF.e)();
      return (0, dm.useLayoutEffect)((() => {
        const mm = xm.current;
        mm && mm.getBoundingClientRect().top < mm.parentElement.getBoundingClientRect().bottom && Dm(!0)
      }), []), Am || Bm ? (0, AH.jsx)(AH.Fragment, {
        children: Um
      }) : (0, AH.jsx)("div", {
        ref: xm
      })
    }

    function Ob(mm) {
      const [Hm, Um] = (0, dm.useState)(null), [xm, Am] = (0, dm.useState)(mm.hidden);
      xm !== mm.hidden && (Am(mm.hidden), mm.hidden || Um(null));
      const Dm = (0, pF.e)(),
        Bm = (0, dm.useRef)(!1);
      return (Dm || mm.mountAtOnce || mm.hidden) && (Bm.current = !0), Bm.current ? (0, AH.jsx)(wh.d.Provider, {
        value: mm.hidden,
        children: (0, AH.jsx)(Yb, {
          ...mm,
          livePack: Hm,
          setLivePack: Um
        })
      }) : (0, AH.jsx)(Gb, {
        layout: mm.layout,
        portrait: mm.portrait,
        bundlesShown: null === mm.bundleGift || !(0, Pm.isMobileApp)(),
        dailyDrop: !!mm.dailyDropTile,
        dealBanner: mm.dealBanner ? mm.dealPackCount : 0
      })
    }

    function fb(mm) {
      let {
        count: Hm,
        className: Um
      } = mm;
      return (0, AH.jsx)(AH.Fragment, {
        children: Array.from({
          length: Hm
        }, ((mm, Hm) => (0, AH.jsx)("div", {
          className: aU()("StoreSkeletonBlock", Um)
        }, Hm)))
      })
    }

    function Gb(mm) {
      let {
        layout: Hm,
        portrait: Um,
        bundlesShown: dm,
        dailyDrop: xm,
        dealBanner: Am
      } = mm;
      const {
        t: Dm
      } = (0, Lm.I)(), {
        packTiles: Bm,
        featuredTiles: Pm,
        otherCharacterTiles: Fm,
        featuredBand: hm,
        rankHalf: bm
      } = wb(Hm, Um), am = dm ? (0, Eb.e)().length : 0, km = null !== Hm.superRank && (0, AH.jsx)("div", {
        className: aU()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, XH.o)(Date.now()).look,
          StoreSkeletonRankHalf: bm,
          StoreSkeletonRankEnding: !bm && Hm.superRank.urgent && (0, UU.subscriptionsSold)()
        })
      }), Rm = (0, AH.jsx)(fb, {
        count: Am > 0 ? 1 : 0,
        className: aU()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: Am > 1
        })
      }), lm = (0, AH.jsx)(fb, {
        count: am,
        className: "StoreSkeletonBundle"
      });
      return (0, AH.jsxs)(AH.Fragment, {
        children: [(am > 0 || xm || Am > 0) && (0, AH.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!xm && Rm, (am > 0 || xm) && (0, AH.jsxs)("div", {
            className: aU()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === am
            }),
            children: [xm && (0, AH.jsx)(fb, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), xm && Am > 0 && (0, AH.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: Rm
            }), am > 0 && (0, AH.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: lm
            })]
          })]
        }), km && !bm && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)(ub.d, {
            title: Dm("store:rank")
          }), km]
        }), hm && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)(ub.d, {
            title: Dm("store:featured")
          }), (0, AH.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, AH.jsxs)("div", {
              className: aU()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: bm
              }),
              style: {
                "--featuredCount": Pm.length
              },
              children: [bm && km, (0, AH.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, AH.jsx)(fb, {
                  count: Pm.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), Bm.length > 0 && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)(ub.d, {
            title: Dm("store:bundles")
          }), (0, AH.jsx)("div", {
            className: "StorePackGrid",
            children: (0, AH.jsx)(fb, {
              count: Bm.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, AH.jsx)(ub.d, {
          title: Dm("store:characters")
        }), (0, AH.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, AH.jsx)(fb, {
            count: Fm.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function wb(mm, Hm) {
      const Um = mm.packs.filter((mm => void 0 === (0, kh.f)(mm.pack) && !(0, kh.j)(mm.pack))),
        dm = mm.packs.filter((mm => void 0 !== (0, kh.f)(mm.pack))),
        xm = mm.packs.filter((mm => (0, kh.j)(mm.pack))),
        {
          featured: Am,
          rest: Dm
        } = pb ? function(mm, Hm) {
          const Um = new Map(mm.map((mm => [mm.pack, mm]))),
            dm = mm => mm.flatMap((mm => {
              const Hm = Um.get(mm);
              return Hm ? [Hm] : []
            })),
            xm = dm(lb),
            Am = Hm ? xm.slice(0, xm.length - xm.length % 2) : xm,
            Dm = new Set([...lb, ...Ib]),
            Bm = mm.filter((mm => !Dm.has(mm.pack)));
          return {
            featured: Am,
            rest: [...xm.slice(Am.length), ...dm(Ib), ...Bm]
          }
        }(dm, Hm) : {
          featured: [],
          rest: dm
        },
        Bm = Am.length > 0;
      return {
        packTiles: Um,
        itemTiles: xm,
        featuredTiles: Am,
        otherCharacterTiles: Dm,
        featuredBand: Bm,
        rankHalf: Bm && null !== mm.superRank && "hyper" === (0, XH.o)(Date.now()).look
      }
    }
    const Yb = (0, dm.memo)(ib, ((mm, Hm) => Hm.hidden));

    function ib(mm) {
      let {
        layout: Hm,
        livePack: Um,
        setLivePack: xm,
        mountAtOnce: Am,
        bundleGift: Dm,
        superRankTotalDays: Bm,
        busy: Pm,
        highlightItem: Fm,
        onOpen: hm,
        onAct: bm,
        onNeedRecipient: am,
        dailyDropTile: km,
        dealBanner: Rm,
        rankWearer: lm,
        portrait: Im,
        memberCoresShown: Nm
      } = mm;
      const {
        t: sm
      } = (0, Lm.I)(), pm = (0, Tb.q)(), {
        packTiles: Mm,
        itemTiles: Km,
        featuredTiles: Qm,
        otherCharacterTiles: qm,
        featuredBand: cm,
        rankHalf: Xm
      } = wb(Hm, Im);
      (0, dm.useEffect)((() => {
        !sb && (0, Nb.k)("store_featured_v1") && (0, Nb.m)("store_featured_v1")
      }), []);
      const tm = null === Um,
        jm = null !== Hm.superRank && (0, AH.jsx)(Ub, {
          state: Hm.superRank.state,
          urgent: Hm.superRank.urgent,
          daysLeft: Hm.superRankDaysLeft,
          totalDays: Bm,
          recipientHasSuperRank: Hm.recipientHasSuperRank,
          wearer: lm,
          live: tm,
          portrait: Im,
          half: Xm,
          busy: Pm,
          highlight: "superRank" === Fm,
          onOpen: () => {
            hm("superRank")
          },
          onAct: () => {
            bm("superRank")
          },
          onNeedRecipient: am
        });
      return (0, AH.jsxs)(AH.Fragment, {
        children: [(0, AH.jsx)(Th.d, {
          className: "StoreSuperGems",
          gift: Dm,
          highlightSku: Fm,
          leadingTile: km,
          afterLeadingTile: Rm
        }), jm && !Xm && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)(ub.d, {
            title: sm("store:rank")
          }), jm]
        }), cm && (0, AH.jsxs)(AH.Fragment, {
          children: [(0, AH.jsx)(ub.d, {
            title: sm("store:featured")
          }), (0, AH.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, AH.jsxs)("div", {
              className: aU()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: Xm
              }),
              style: {
                "--featuredCount": Qm.length
              },
              children: [Xm && jm, (0, AH.jsx)(Rb, {
                tiles: Qm,
                busy: Pm,
                highlightItem: Fm,
                onOpen: hm,
                onAct: bm,
                onNeedRecipient: am,
                livePack: Um,
                setLivePack: xm
              })]
            })
          })]
        }), (0, AH.jsxs)(Wb, {
          mountAtOnce: Am,
          children: [Mm.length > 0 && (0, AH.jsxs)(AH.Fragment, {
            children: [(0, AH.jsx)(ub.d, {
              title: sm("store:bundles")
            }), (0, AH.jsx)("div", {
              className: "StorePackGrid",
              children: Mm.map((mm => (0, AH.jsx)(uh.b, {
                pack: mm.pack,
                state: mm.state,
                busy: Pm,
                onOpen: () => {
                  hm(mm.pack)
                },
                onAct: () => {
                  bm(mm.pack)
                },
                onNeedRecipient: am
              }, mm.pack)))
            })]
          }), (0, AH.jsxs)(Wb, {
            mountAtOnce: Am,
            children: [(0, AH.jsx)(ub.d, {
              title: sm("store:characters")
            }), (0, AH.jsx)(Rb, {
              tiles: qm,
              busy: Pm,
              highlightItem: Fm,
              onOpen: hm,
              onAct: bm,
              onNeedRecipient: am,
              livePack: Um,
              setLivePack: xm
            }), Km.length > 0 && (0, AH.jsxs)(AH.Fragment, {
              children: [(0, AH.jsx)(ub.d, {
                title: sm("store:premiumItems")
              }), (0, AH.jsx)(Rb, {
                tiles: Km,
                busy: Pm,
                highlightItem: Fm,
                onOpen: hm,
                onAct: bm,
                onNeedRecipient: am,
                livePack: Um,
                setLivePack: xm
              })]
            }), pm && (0, AH.jsxs)(AH.Fragment, {
              children: [(0, AH.jsx)(ub.d, {
                title: sm("giftCard:storeTileTitle")
              }), (0, AH.jsx)(yb, {})]
            }), Nm && (0, AH.jsx)(Vb, {})]
          })]
        })]
      })
    }
    var ma = Um(39709),
      Ha = Um(4875);

    function Ua(mm) {
      let {
        giftName: Hm,
        onChooseRecipient: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return Hm ? (0, AH.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: dm("store:giftFor", {
          name: Hm
        }),
        children: [Kh.e, " ", dm("store:giftFor", {
          name: Hm
        })]
      }) : (0, AH.jsxs)("div", {
        ...(0, wm.gb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Um,
        children: [Kh.e, " ", dm("store:chooseRecipient")]
      })
    }

    function da(mm) {
      return (0, tH.e)(Date.now()) ? (0, AH.jsx)(Aa, {
        ...mm
      }) : (0, AH.jsx)(xa, {
        ...mm
      })
    }

    function xa(mm) {
      let {
        state: Hm,
        wearer: Um,
        mode: dm,
        giftName: xm,
        busy: Am,
        highlight: Dm,
        purchaseError: Bm,
        onBack: Pm,
        onChooseRecipient: Fm,
        onAct: hm
      } = mm;
      const {
        t: bm
      } = (0, Lm.I)(), am = LU("gift" !== dm);
      return (0, AH.jsx)(Gh, {
        tierId: vH.p.id,
        wearer: Um,
        onBack: Pm,
        recipient: "gift" === dm && (0, AH.jsx)(Ua, {
          giftName: xm,
          onChooseRecipient: Fm
        }),
        cta: (0, AH.jsx)(uh.d, {
          state: Hm,
          item: "superRank",
          price: (0, XH.q)(Date.now()).price,
          busy: Am,
          highlight: Dm,
          onAct: hm,
          onNeedRecipient: Fm
        }),
        afterCta: (0, AH.jsxs)(AH.Fragment, {
          children: [am && (0, AH.jsx)("span", {
            className: "StoreTileNote",
            children: am.text
          }), (null === am || void 0 === am ? void 0 : am.manageUrl) && (0, AH.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: am.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: mm => {
              (0, Ha.f)(mm, am.manageUrl)
            },
            children: bm("payments:manageSubscription")
          }), Bm && (0, AH.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: bm(Bm)
          })]
        })
      })
    }

    function Aa(mm) {
      let {
        state: Hm,
        daysLeft: Um,
        wearer: xm,
        mode: Am,
        giftName: Dm,
        busy: Bm,
        highlight: Pm,
        purchaseError: Fm,
        onBack: hm,
        onChooseRecipient: bm,
        onAct: am
      } = mm;
      const {
        t: km
      } = (0, Lm.I)(), Rm = Date.now(), lm = "gift" !== Am, Im = lm && "subscribed" === Hm, Nm = lm && !Im && "pending" !== Hm && (0, UU.subscriptionsSold)(), [sm, pm] = (0, dm.useState)(!0);
      return (0, AH.jsx)(Gh, {
        tierId: vH.d.id,
        wearer: xm,
        onBack: hm,
        recipient: !lm && (0, AH.jsx)(Ua, {
          giftName: Dm,
          onChooseRecipient: bm
        }),
        cta: (0, AH.jsxs)(AH.Fragment, {
          children: ["recharge" === Hm && Um > 0 && (0, AH.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: mb(km, Um)
          }), Nm && (0, AH.jsx)(hU.d, {
            onOfferedChange: pm,
            prefetch: !0,
            advertisesPass: !0
          }), lm && (0, AH.jsx)(YH, {}), !Im && (0, eh.h)(vH.d.id, Rm) && (0, AH.jsx)(uh.d, {
            state: Hm,
            item: "superRank",
            price: (0, XH.q)(Rm).price,
            busy: Bm,
            highlight: Pm,
            quiet: Nm && sm,
            onAct: am,
            onNeedRecipient: bm
          })]
        }),
        afterCta: Fm && (0, AH.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: km(Fm)
        })
      })
    }
    var Da = Um(5619);
    var Ba = Um(5310);

    function Pa(mm) {
      let {
        state: Hm,
        view: Um,
        claiming: xm,
        onOpen: Am
      } = mm;
      const {
        t: Dm
      } = (0, Lm.I)(), Bm = (0, dm.useRef)(null), Pm = "ready" === Um.kind;
      return (0, Db.e)(Bm, Pm), (0, AH.jsxs)(RU.d, {
        level: 3,
        ref: Bm,
        className: aU()("DailyDropTile", {
          DailyDropTileReady: Pm
        }),
        children: [Pm && (0, AH.jsx)(DB.b, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, AH.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Dm("dailyDrop:name")
        }), (0, AH.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, AH.jsx)(Ba.c, {
            className: "DailyDropTileBlock"
          }), (0, AH.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, AH.jsx)("span", {
              children: Dm("dailyDrop:basicItems")
            }), " ", (0, AH.jsx)("span", {
              children: Dm("dailyDrop:collected", {
                count: Hm.collected.length,
                total: Hm.total
              })
            })]
          })]
        }), "ready" === Um.kind && (0, AH.jsx)(wm.h, {
          className: "DailyDropTileOpen",
          onClick: Am,
          loading: xm,
          children: Dm("dailyDrop:open")
        }), "waiting" === Um.kind && (0, AH.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Dm("dailyDrop:nextIn", {
            count: Um.hours
          })
        })]
      })
    }
    var La = Um(3741);
    const Fa = Math.PI / 180;

    function ha(mm) {
      return mm / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function ba(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const dm = (mm / (2 * Math.PI / Um) % Um + Um) % Um;
      let xm = null,
        Am = 1 / 0;
      for (let Dm = 0; Dm < Um; Dm++) {
        if (!Hm[Dm]) continue;
        const mm = Math.abs(Dm - dm),
          Bm = Math.min(mm, Um - mm);
        Bm < Am && (xm = Dm, Am = Bm)
      }
      return xm
    }

    function aa(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const dm = ba(mm, Hm, Um);
      if (null === dm) return mm;
      const xm = ha(dm, Um) - mm;
      return mm + xm - 2 * Math.PI * Math.round(xm / (2 * Math.PI))
    }
    const ka = 32;

    function Ra(mm) {
      if (0 === mm.width || 0 === mm.height) return !0;
      const Hm = document.createElement("canvas");
      Hm.width = ka, Hm.height = ka;
      const Um = Hm.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Um) return !0;
      Um.drawImage(mm, 0, 0, ka, ka);
      const {
        data: dm
      } = Um.getImageData(0, 0, ka, ka);
      for (let xm = 3; xm < dm.length; xm += 4)
        if (dm[xm] > 0) return !1;
      return !0
    }

    function la(mm) {
      mm.width = 0, mm.height = 0
    }

    function Ia() {
      return "hidden" === document.visibilityState
    }
    async function Na(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Ia() ? new Promise((mm => {
          const Hm = () => {
            Ia() || (document.removeEventListener("visibilitychange", Hm), mm())
          };
          document.addEventListener("visibilitychange", Hm)
        })) : Promise.resolve());
        const Um = Math.min(Hm(), 1e3);
        if (Um <= 0) return null;
        const dm = await mm.captureFrame(Um);
        if (null !== dm || !Ia()) return null !== dm && Ra(dm) ? (la(dm), null) : dm
      }
    }
    async function sa(mm, Hm) {
      const Um = performance.now();
      let dm = 0,
        xm = Ia() ? Um : null;
      const Am = () => {
          Ia() ? xm ??= performance.now() : null !== xm && (dm += performance.now() - xm, xm = null)
        },
        Dm = () => {
          const mm = performance.now();
          return 3e3 - (mm - Um - dm - (null === xm ? 0 : mm - xm))
        };
      document.addEventListener("visibilitychange", Am);
      try {
        let Um = await Na(mm);
        for (; null === Um && Hm() && Dm() > 0;) Um = await Na(mm, Dm);
        return Um
      } finally {
        document.removeEventListener("visibilitychange", Am)
      }
    }

    function pa(mm) {
      let {
        cosmetics: Hm
      } = mm;
      return (0, AH.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, AH.jsx)(sF.c, {
          cosmetics: Hm
        })
      })
    }

    function Ma(mm) {
      let {
        worn: Hm,
        Hx: Um,
        Ux: xm,
        prompting: Am,
        className: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Lm.I)(), Pm = (0, dm.useRef)(null), [Fm, hm] = (0, dm.useState)(null), [bm, am] = (0, dm.useState)(!1), km = (0, dm.useMemo)((() => ({
        ...Hm,
        [Um]: xm
      })), [Hm, Um, xm]), Rm = (0, dm.useRef)([]), lm = (0, dm.useRef)(null), Im = (0, dm.useRef)(0), Nm = (0, dm.useRef)(null), sm = (0, dm.useRef)(!0), pm = (0, dm.useCallback)((() => {
        const mm = lm.current,
          Hm = Rm.current,
          Um = ba(Im.current, Hm),
          dm = null === Um ? null : Hm[Um],
          xm = null === mm || void 0 === mm ? void 0 : mm.getContext("2d");
        mm && dm && xm && (mm.width === dm.width && mm.height === dm.height || (mm.width = dm.width, mm.height = dm.height), xm.clearRect(0, 0, mm.width, mm.height), xm.drawImage(dm, 0, 0))
      }), []);
      async function Mm(mm, Hm) {
        const Um = performance.now(),
          dm = () => Pm.current === mm;
        let xm = 0;
        for (const Am of function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const Hm = [],
              Um = new Set;
            for (let dm = mm / 2; dm >= 1 && Number.isInteger(dm); dm /= 2)
              for (let xm = 0; xm < mm; xm += dm) Um.has(xm) || (Um.add(xm), Hm.push(xm));
            for (let dm = 0; dm < mm; dm++) Um.has(dm) || Hm.push(dm);
            return Hm
          }()) {
          if (!dm()) break;
          mm.turnCamera(ha(Am));
          const Um = 0 === Am ? await sa(Hm, dm) : await Na(Hm);
          if (!dm()) {
            null !== Um && la(Um);
            break
          }
          if (null !== Um) Rm.current[Am] = Um, xm++, 0 === Am && hm("stills");
          else if (0 === Am) break
        }
        xm > 0 && console.info(`Lucky Skin Block's Before: ${xm} stills in ${Math.round(performance.now()-Um)} ms`)
      }

      function Km(mm) {
        var Hm, Um;
        (null === (Hm = Nm.current) || void 0 === Hm ? void 0 : Hm.pointerId) === mm.pointerId && (Nm.current = null, sm.current || (Im.current = aa(Im.current, Rm.current), pm(), null === (Um = Pm.current) || void 0 === Um || Um.turnCamera(Im.current)))
      }(0, dm.useEffect)((() => {
        "stills" === Fm && pm()
      }), [Fm, pm]), (0, dm.useEffect)((() => () => {
        for (const mm of Rm.current) mm && la(mm);
        Rm.current = []
      }), []);
      const Qm = Am,
        qm = Qm ? {
          onPointerDown: mm => {
            null === Nm.current && (mm.currentTarget.setPointerCapture(mm.pointerId), Nm.current = {
              pointerId: mm.pointerId,
              startX: mm.clientX,
              startTurn: Im.current
            })
          },
          onPointerMove: mm => {
            const Hm = Nm.current;
            var Um;
            null !== Hm && Hm.pointerId === mm.pointerId && (Im.current = Hm.startTurn - (mm.clientX - Hm.startX) * Fa, pm(), sm.current || null === (Um = Pm.current) || void 0 === Um || Um.turnCamera(Im.current))
          },
          onPointerUp: Km,
          onPointerCancel: Km
        } : {};
      return (0, AH.jsxs)("div", {
        className: aU()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Qm
        }, Dm),
        children: [(0, AH.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, AH.jsxs)(RU.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...qm,
            children: ["stills" === Fm && (0, AH.jsx)("canvas", {
              ref: lm,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Fm && (0, AH.jsx)(pa, {
              cosmetics: Hm
            }), null === Fm && (0, AH.jsx)(eD.h, {
              outfit: Hm
            })]
          }), (0, AH.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Bm("dailyDrop:before")
          })]
        }), (0, AH.jsx)(Ym.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, AH.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, AH.jsxs)(RU.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, AH.jsx)("div", {
              className: aU()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: bm
              }),
              children: (0, AH.jsx)(NF.e, {
                ref: Pm,
                loadingCover: !1,
                onReady: () => {
                  var mm, Um;
                  null === (mm = Pm.current) || void 0 === mm || mm.resetCamera(), null === (Um = Pm.current) || void 0 === Um || Um.setAllCosmetics(Hm)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const mm = Pm.current;
                      if (!mm) return;
                      const Hm = mm.getDevTools();
                      try {
                        Hm && await Mm(mm, Hm)
                      } catch (Am) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Am)
                      } finally {
                        sm.current = !1
                      }
                      if (Pm.current !== mm) return;
                      Rm.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Xd.r)("daily_drop.before_head", "no_front_still"), hm("head")), null === Nm.current && (Im.current = aa(Im.current, Rm.current)), mm.turnCamera(Im.current), pm(), mm.updateCosmetic(Um, xm);
                      const dm = new Promise((mm => {
                        setTimeout(mm, 1e4)
                      }));
                      await Promise.race([mm.ensureReadyForCapture(Um), dm]).catch((mm => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", mm)
                      })), Pm.current === mm && am(!0)
                    }()
                  }))
                }
              })
            }), !bm && (0, AH.jsx)(eD.h, {
              outfit: km
            }), (0, AH.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...qm
            })]
          }), (0, AH.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Bm("dailyDrop:after")
          })]
        })]
      })
    }
    const Ka = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      Qa = {
        opening: 900,
        shrinking: 700
      };

    function qa(mm) {
      let {
        drop: Hm,
        onClose: Um
      } = mm;
      const {
        t: xm
      } = (0, Lm.I)(), {
        userContext: Dm
      } = (0, Am.e)(), {
        state: Bm,
        view: Pm
      } = (0, Xd.w)(), [Fm, hm] = (0, dm.useState)("closed"), [bm] = (0, dm.useState)((() => ({
        ...Dm.getPlayerCosmetics()
      }))), [Rm] = (0, dm.useState)((() => (0, Xd.g)(Hm, bm))), [lm, Nm] = (0, dm.useState)(!1), [sm, pm] = (0, dm.useState)(!1), [Mm] = (0, dm.useState)((() => null === Bm ? Promise.resolve(null) : Cd(Bm))), [Km, Qm] = (0, dm.useState)(null), cm = (0, EU.b)(), {
        gameState: Xm
      } = (0, am.l)(["gameState"]);
      async function tm() {
        const mm = await Mm;
        cm.current && (null === mm ? (Um(), async function(mm) {
          let Hm = null;
          try {
            const Um = await Zd();
            null === mm || mm.remindersOn || null !== qm.f.getItem(Um) || (Hm = Um)
          } catch (dm) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", dm)
          }
          if (null === Hm) return void await (0, td.k)("dailyDrop");
          const Um = Hm;
          await (0, td.k)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              qm.f.setItem(Um, !0), od(null)
            }
          })
        }(Bm)) : ((0, td.e)(), Qm(mm), hm("remind")))
      }

      function jm(mm) {
        null !== Km && function(mm, Hm) {
          qm.f.setItem(mm.askedKey, !0), (0, qd.h)(), (0, Xd.r)("daily_drop.remind", Hm ? "yes" : "no"), Hm && od(mm.requester)
        }(Km, mm), Um()
      }(0, dm.useEffect)((() => {
        (0, Xd.r)("daily_drop.reveal_step", Fm)
      }), [Fm]), (0, dm.useEffect)((() => {
        const mm = Qa[Fm];
        if (void 0 === mm) return;
        const Hm = setTimeout((() => {
          hm(Ka[Fm])
        }), mm);
        return () => {
          clearTimeout(Hm)
        }
      }), [Fm]);
      const Zm = xm(`dailyDrop:kind_${Rm.Hx}`),
        Cm = Bm && xm("dailyDrop:collected", {
          count: Bm.collected.length,
          total: Bm.total
        }),
        nm = "revealed" === Fm || "shrinking" === Fm,
        om = "equip" !== Fm && "remind" !== Fm;
      return (0, AH.jsx)(GD.d, {
        className: "DailyDropRevealScreen",
        close: "remind" === Fm ? () => {
          jm(!1)
        } : Um,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, AH.jsxs)(RU.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: aU()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Fm,
            DailyDropRevealShrinking: "shrinking" === Fm,
            DailyDropRevealFiguresShown: "shrinking" === Fm || "equip" === Fm || "remind" === Fm
          }),
          children: [(0, AH.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, AH.jsx)(Ma, {
              className: "DailyDropRevealStageFigures",
              worn: bm,
              Hx: Rm.Hx,
              Ux: Rm.Ux,
              prompting: !om
            }), ("closed" === Fm || "opening" === Fm) && (0, AH.jsx)(Ba.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === Fm
            }), nm && (0, AH.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, AH.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,La.i)(Rm.Hx,Rm.Ux).previewTex}.png`,
                alt: Zm,
                draggable: !1
              })
            })]
          }), om && (0, AH.jsxs)(AH.Fragment, {
            children: [(0, AH.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, AH.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: nm ? Zm : xm("dailyDrop:name")
              }), "closed" === Fm && (0, AH.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: xm("dailyDrop:tapToOpen")
              }), "revealed" === Fm && (0, AH.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: xm("dailyDrop:tapToContinue")
              })]
            }), (0, AH.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-click-sound": "off",
              "data-pad-default-focus": !0,
              "aria-label": xm("closed" === Fm ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                hm(Ka[Fm])
              }
            })]
          }), "equip" === Fm && (0, AH.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, AH.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Zm
            }), (0, AH.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: xm("dailyDrop:equipQuestion")
            }), (0, AH.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, AH.jsx)(wm.d, {
                className: "DailyDropRevealButton",
                disabled: lm,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Xd.r)("daily_drop.not_now", Hm), tm()
                },
                children: xm("dailyDrop:notNow")
              }), (0, AH.jsx)(wm.d, {
                className: "DailyDropRevealButton",
                loading: lm,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Xd.r)("daily_drop.equip", Hm), Nm(!0), pm(!1);
                    try {
                      await (0, Xd.f)(Dm, Rm.Hx, Rm.Ux)
                    } catch (mm) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", mm), Nm(!1), void pm(!0)
                    }
                    await tm()
                  }()
                },
                children: xm("dailyDrop:equip")
              })]
            }), sm && (0, AH.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: xm("dailyDrop:equipFailed")
            }), !(0, am.e)(Xm) && (0, AH.jsxs)(nU.b, {
              disabled: lm,
              onClick: () => {
                var mm;
                (0, Xd.r)("daily_drop.customise", Hm), mm = Rm.Hx, (0, yD.b)(), Ed.l.Oh(WD, mm), km.d.openPage(Im.q.CUSTOMISATION), Um()
              },
              children: [xm("dailyDrop:customise"), " ", (0, AH.jsx)(Ym.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Cm && (0, AH.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Cm, "waiting" === (null === Pm || void 0 === Pm ? void 0 : Pm.kind) && ` \xb7 ${xm("dailyDrop:nextInInline",{count:Pm.hours})}`]
            })]
          }), "remind" === Fm && (0, AH.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, AH.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: xm("dailyDrop:remindTitle")
            }), (0, AH.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: xm("dailyDrop:remindSubtitle")
            }), (0, AH.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, AH.jsx)(wm.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  jm(!1)
                },
                children: xm("dailyDrop:remindNo")
              }), (0, AH.jsx)(wm.h, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  jm(!0)
                },
                children: xm("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var ca = Um(6060);

    function va(mm, Hm) {
      const {
        t: Um
      } = (0, Lm.I)(), xm = gF((0, Xd.w)().view), Am = function(mm, Hm, Um) {
        const {
          state: xm,
          view: Am
        } = (0, Xd.w)(), [Dm, Bm] = (0, dm.useState)(!1), [Pm, Lm] = (0, dm.useState)(!1), [Fm, hm] = (0, dm.useState)(null), bm = (0, dm.useRef)(null), am = (0, dm.useRef)(!1), Rm = Hm && "ready" === (null === Am || void 0 === Am ? void 0 : Am.kind);
        (0, dm.useEffect)((() => {
          mm ? Rm && !am.current && (am.current = !0, (0, Xd.r)("daily_drop.shown", "tile")) : am.current = !1
        }), [mm, Rm]), (0, dm.useEffect)((() => {
          mm || (Mm(), Lm(!1))
        }), [mm]);
        const lm = (0, dm.useRef)(!1),
          Nm = null !== Fm;
        (0, dm.useEffect)((() => {
          mm && !1 === Um ? lm.current ? km.d.closePage(Im.q.COSMETIC_SHOP) : Nm || km.d.openPage(Im.q.CUSTOMISATION) : lm.current = mm && null === Um
        }), [mm, Um, Nm]);
        const sm = (0, dm.useRef)(!1),
          pm = (0, dm.useRef)(mm);

        function Mm() {
          null !== bm.current && (bm.current = null, hm(null))
        }
        return pm.current = mm, {
          state: xm,
          view: Am,
          claiming: Dm,
          claimFailed: Pm,
          reveal: Fm,
          open: async function() {
            if (!sm.current) {
              sm.current = !0, Bm(!0), Lm(!1);
              try {
                const {
                  state: mm,
                  drop: Hm
                } = await (0, Xd.b)();
                if (null === mm || null === Hm) return;
                if (!pm.current) return;
                (0, Xd.r)("daily_drop.open", Hm), bm.current = {
                  state: mm,
                  drop: Hm
                }, hm(bm.current)
              } catch (mm) {
                console.error("Failed to claim the Lucky Skin Block", mm), pm.current && Lm(!0)
              } finally {
                sm.current = !1, Bm(!1)
              }
            }
          },
          closeReveal: Mm
        }
      }(mm, Hm, xm), Dm = null !== Am.view || null !== Am.reveal;
      return {
        shown: Dm || null !== xm ? Dm : null,
        tile: Am.state && Am.view && (0, AH.jsx)(Pa, {
          state: Am.state,
          view: Am.view,
          claiming: Am.claiming,
          onOpen: Am.open
        }),
        claimFailed: Am.claimFailed && (0, AH.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Um("dailyDrop:claimFailed")
        }),
        reveal: Am.reveal && (0, AH.jsx)(qa, {
          drop: Am.reveal.drop,
          onClose: Am.closeReveal
        })
      }
    }

    function Xa(mm) {
      let {
        show: Hm
      } = mm;
      const Um = va(Hm, Hm);
      return (0, mU.I)(Hm && !0 === Um.shown, (0, mU.J)(), (mm => {
        (0, Xd.r)("daily_drop.store_only_open", mm)
      })), Hm && !1 !== Um.shown ? null === Um.shown ? (0, AH.jsx)(im.b, {}) : (0, AH.jsx)(Gm.d, {
        className: "Store",
        children: (0, AH.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [Um.claimFailed, Um.tile && (0, AH.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [Um.tile, (0, AH.jsx)(ca.b, {})]
          }), Um.reveal]
        })
      }) : null
    }
    var ta = Um(2119),
      ja = Um(6120),
      Za = Um(7428),
      Ca = Um(1585);

    function na(mm) {
      let {
        close: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), [xm, Am] = (0, dm.useState)(!1), Dm = (Bm = window.location.origin, Pm = Um("giftCard:heading"), {
        link: `${Bm}${ta.c}`,
        text: Pm
      });
      var Bm, Pm;
      return (0, AH.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, AH.jsx)(Ca.b, {
          children: Um("giftCardExitPrompt:title")
        }), (0, AH.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: Um("giftCardExitPrompt:text")
        }), (0, AH.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, AH.jsxs)(wm.h, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, Sb.c)(), Hm()
            },
            children: [Um("giftCardExitPrompt:view"), " ", (0, AH.jsx)(Ym.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, AH.jsx)(ja.b, {
            getLink: () => Dm.link,
            shareText: Dm.text,
            label: mm => mm ? (0, AH.jsxs)(AH.Fragment, {
              children: [(0, AH.jsx)(Ym.d, {
                name: "up-from-bracket"
              }), " ", Um("giftCardExitPrompt:share")]
            }) : (0, AH.jsxs)(AH.Fragment, {
              children: [(0, AH.jsx)(Ym.d, {
                name: "copy"
              }), " ", Um("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, AH.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, AH.jsx)(Za.b, {
            checked: xm,
            onChange: mm => {
              var Hm;
              Hm = mm.target.checked, Am(Hm), (0, rb.o)(Hm)
            }
          }), Um("giftCardExitPrompt:neverAgain")]
        }), (0, AH.jsx)(wm.N, {
          className: "GiftCardExitPromptCancel",
          onClick: Hm,
          children: Um("general:cancel")
        })]
      })
    }

    function oa(mm) {
      const Hm = (0, Tb.q)(),
        Um = (0, dm.useRef)(null);
      (0, dm.useEffect)((() => {
        if (mm) return void(Um.current = (0, rb.i)());
        const dm = Um.current;
        if (null === dm) return;
        Um.current = null;
        const xm = () => {
            var mm, Hm;
            return "pause" === (null !== (mm = null === (Hm = (0, Rm.T)(am.d.get("menuStack"))) || void 0 === Hm ? void 0 : Hm.kind) && void 0 !== mm ? mm : "pause")
          },
          Am = () => (0, am.e)(am.d.get("gameState")),
          Dm = (0, rb.w)(Date.now());
        (0, rb.e)({
          giftCardsInStore: Hm,
          menuClosed: xm(),
          inGame: Am(),
          idleVisit: (0, rb.z)(dm) && "giftCardRedeem" !== (0, mU.f)(),
          ...(0, rb.l)(),
          today: Dm
        }) && function(mm) {
          if (!(0, db.f)(window.location.pathname)) return void mm();
          let Hm = 0;
          const Um = () => {
            Hm++, (0, db.f)(window.location.pathname) && Hm < 60 ? requestAnimationFrame(Um) : ((0, db.f)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(mm))
          };
          requestAnimationFrame(Um)
        }((() => {
          xm() && !Am() && (0, rb.l)().lastShownDay !== Dm && ((0, rb.s)(Dm), nH.NotificationProvider.showCustomPopup({
            body: mm => (0, AH.jsx)(na, {
              close: mm
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [mm])
    }
    var za = Um(5321),
      Ja = Um(5738),
      ua = Um(40190),
      Ta = Um(40197);

    function ea(mm) {
      let {
        view: Hm,
        highlight: Um,
        scrollSignal: xm,
        onScrolledIntoView: Am
      } = mm;
      const {
        t: Dm
      } = (0, Lm.I)(), {
        purchaseUnderWay: Bm,
        notice: Pm,
        needsLogin: Fm,
        buyPack: hm
      } = (0, Ta.h)("banner");
      (0, za.O)(Hm.arm, "banner");
      const bm = (0, dm.useRef)(null);
      return (0, dm.useEffect)((() => {
        var mm;
        xm > 0 && (null === (mm = bm.current) || void 0 === mm || mm.scrollIntoView({
          block: "nearest"
        }), Am())
      }), [xm]), (0, AH.jsxs)(RU.d, {
        level: 3,
        size: "medium",
        ref: bm,
        className: "NewPlayerDealBanner",
        children: [(0, AH.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, AH.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Dm("newPlayerDeal:title")
          }), (0, AH.jsx)(ua.c, {
            endsAt: Hm.endsAt
          })]
        }), (0, AH.jsx)(ua.d, {
          view: Hm,
          needsLogin: Fm,
          busy: Bm,
          highlight: Um,
          onBuy: mm => {
            hm(Hm, mm)
          }
        }), (0, AH.jsx)(Ja.b, {
          notice: Pm,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    Um(40192);
    var Sa = Um(5325);

    function ra(mm) {
      let {
        wallet: Hm,
        close: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return (0, AH.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, AH.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, AH.jsx)("span", {
            children: dm("newPlayerDeal:giftable")
          }), (0, AH.jsx)(tU.d, {
            amount: (0, oH.getGiftableBalance)(Hm)
          }), (0, AH.jsx)("span", {
            children: dm("newPlayerDeal:ungiftable")
          }), (0, AH.jsx)(tU.d, {
            amount: Hm.ungiftable
          })]
        }), (0, AH.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: dm("newPlayerDeal:ungiftableWhy")
        }), (0, AH.jsx)(wm.h, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Um,
          children: dm("general:ok")
        })]
      })
    }

    function ga(mm) {
      nH.NotificationProvider.showCustomPopup({
        body: Hm => (0, AH.jsx)(ra, {
          wallet: mm,
          close: Hm
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const ya = {
        kind: "board"
      },
      Ea = {
        display: "none"
      };
    let Va = !1;

    function Wa(mm) {
      let {
        show: Hm,
        onHomepage: Um,
        onPackPage: xm
      } = mm;
      const {
        userContext: Dm
      } = (0, Am.e)(), Bm = (0, km.h)();
      jh(Hm && Bm && Um, xm), (0, dm.useEffect)((() => {
        Bm && (0, ma.prefetchStoreOffers)(Um)
      }), [Bm, Um]), (0, dm.useEffect)((() => {
        Bm && !Hm && Um && (0, Zh.w)()
      }), [Bm, Hm, Um]);
      const Pm = Date.now(),
        Lm = (0, Kh.w)({
          superRankDaysLeft: (0, Kh.x)(Dm.superRankInfo, (0, XH.q)(Pm).product.tierId, Pm),
          openedThisSession: Va || Hm,
          seenNewItems: (0, mU.j)()
        });
      return (0, dm.useEffect)((() => {
        (0, mU.B)(Lm)
      }), [Lm]), null
    }(0, mU.z)(ma.prefetchStoreOffers);
    const Oa = (0, dm.memo)((function(mm) {
      var Hm, Um;
      let {
        show: xm
      } = mm;
      const {
        t: Dm
      } = (0, Lm.I)(), {
        userContext: Bm
      } = (0, Am.e)(), Pm = (0, UU.usePurchasesAllowed)(), Fm = Bm !== LH.NULL_USER_CONTEXT, hm = (0, Qh.j)(Bm, xm), [bm, km] = (0, ah.d)(), {
        pageTabs: Rm
      } = (0, dm.useContext)(fm.f), {
        page: lm,
        urlMode: Im,
        goTo: Nm
      } = (0, qh.f)(), sm = function(mm) {
        return "superRank" === mm.kind ? "superRank" : "pack" === mm.kind ? mm.pack : null
      }(lm), {
        gameState: pm
      } = (0, am.l)(["gameState"]), Mm = "landingPage" === pm;
      (0, WH.i)(xm), oa(xm);
      const Km = (0, Tb.q)(),
        [Qm, qm] = (0, dm.useState)(0),
        cm = (0, dm.useRef)(0),
        [Xm, tm] = (0, dm.useState)(null),
        [jm, Zm] = (0, dm.useState)(null),
        [Cm, nm] = (0, dm.useState)(null),
        [om, zm] = (0, dm.useState)(null),
        [um, Tm] = (0, dm.useState)(0),
        em = (0, dm.useRef)(null),
        Sm = (0, dm.useRef)(null),
        [rm, gm] = (0, dm.useState)(!1),
        ym = (0, dm.useRef)(null),
        Em = (0, dm.useRef)(null),
        Vm = (0, dm.useRef)(null),
        Wm = (0, dm.useRef)(null),
        Om = (0, dm.useRef)(!1),
        wm = (0, dm.useRef)(0);
      (0, dm.useEffect)((() => () => {
        wm.current++
      }), [xm, lm.kind]);
      const Ym = (0, mU.J)(),
        im = (0, dm.useRef)(0);

      function mH() {
        qm((mm => mm + 1))
      }(0, dm.useEffect)((() => {
        if (xm) {
          if (Va = !0, (0, mU.o)(), Ym && Ym.seq !== im.current) {
            var mm;
            im.current = Ym.seq, "loginResume" !== Ym.source && (0, mU.E)();
            const Hm = (0, mU.d)(Ym);
            Im || Nm(Hm), zm(null !== (mm = Ym.highlight) && void 0 !== mm ? mm : null);
            const Um = "newPlayerDeal" === Ym.source || "loginResume" === Ym.source && void 0 !== Ym.highlight && (0, za.f)(Bm).includes(Ym.highlight);
            Tm((mm => Um ? mm + 1 : 0)), Zm(null), "gift" === Ym.mode && Ym.giftRecipientName ? hm.choose(Ym.giftRecipientName, "prefilled") : hm.clear(), "gift" !== Ym.mode || Ym.giftRecipientName || mH()
          }
        } else Tm(0)
      }), [xm, Ym]), (0, mU.I)(xm, Ym, (mm => {
        (0, Jm.reportAnalyticsClick)({
          id: "store.open",
          value: mm
        })
      }));
      const HH = (0, za.M)(),
        UH = null !== om && null === HH && null === (0, za.i)((0, za.d)(Bm)) && (0, za.f)(Bm).includes(om);
      (0, dm.useEffect)((() => {
        if (!om) return;
        const mm = setTimeout((() => {
          zm(null)
        }), UH ? 15e3 : 4e3);
        return () => {
          clearTimeout(mm)
        }
      }), [om, UH]), (0, dm.useLayoutEffect)((() => {
        if (!xm) return Vm.current = null, void(Wm.current = null);
        var mm, Hm;
        if (sm) return Vm.current = sm, void(null === (mm = Sm.current) || void 0 === mm || null === (Hm = mm.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Hm || Hm.focus());
        const Um = em.current;
        if (Um && Vm.current) {
          const mm = Wm.current;
          null !== mm && (Um.scrollTop = mm);
          const Hm = Um.querySelector(`[data-store-item="${Vm.current}"]`);
          if (Hm) {
            const dm = Hm.getBoundingClientRect(),
              xm = Um.getBoundingClientRect();
            Hm.focus({
              preventScroll: null !== mm && dm.bottom > xm.top && dm.top < xm.bottom
            })
          }
          Vm.current = null
        }
      }), [sm, xm]), (0, dm.useEffect)((() => {
        Zm(null)
      }), [hm.query, sm]), (0, dm.useEffect)((() => {
        if (!Cm) return;
        const mm = setTimeout((() => {
          nm(null)
        }), 8e3);
        return () => {
          clearTimeout(mm)
        }
      }), [Cm]);
      const dH = Bm.superRankInfo,
        xH = Bm.getOwnedCosmeticPacks(),
        DH = (0, Kh.u)(hm.query),
        BH = (0, Kh.i)({
          mode: DH,
          playerKnown: Fm,
          superRankInfo: dH,
          soldTierId: (0, XH.q)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: xH,
          packs: kh.t,
          recipient: hm.recipient
        }),
        PH = Bm.isLoggedIn();
      (0, dm.useEffect)((() => {
        if (!PH || !xm) return;
        const mm = (0, za.f)(Bm),
          Hm = (0, mU.E)((Hm => !0 !== Hm.newPlayerDeal && !mm.includes(Hm.item))),
          Um = Hm && (0, Kh.r)(Hm, kh.t);
        Hm && Um && ((0, Jm.reportAnalyticsClick)({
          id: "store.login_resume",
          value: Hm.item
        }), (0, mU.r)(Um))
      }), [PH, xm]);
      const FH = xm && "gift" === DH,
        hH = (0, dm.useRef)(FH);
      hH.current = FH;
      const aH = "none" !== hm.recipient.status,
        kH = (0, dm.useRef)(!1);
      (0, dm.useEffect)((() => {
        FH ? aH && !kH.current && (kH.current = !0, async function(mm) {
          var Hm;
          if ("gift" === (null === (Hm = (0, Sa.k)()) || void 0 === Hm ? void 0 : Hm.show)) return void ga(Sa.e);
          const Um = await (0, oH.getPremiumCurrencyWallet)();
          null !== Um && Um.ungiftable > 0 && mm() && ga(Um)
        }((() => hH.current))) : kH.current = !1
      }), [FH, aH]);
      const RH = "self" === DH,
        lH = va(xm, xm && RH && "board" === lm.kind),
        IH = (0, AH.jsx)(Wa, {
          show: xm,
          onHomepage: Mm,
          onPackPage: "pack" === lm.kind
        });
      if (!xm || !Pm) return rm && gm(!1), (0, AH.jsx)(AH.Fragment, {
        children: IH
      });
      const NH = km > bm,
        sH = NH && bm <= 700,
        pH = !sH && km <= 420,
        MH = "gift" === DH ? (0, Kh.n)(hm.recipient) : null,
        KH = null !== Xm,
        QH = "gift" === DH ? {
          name: MH,
          cosmetics: hm.recipientCosmetics,
          gift: !0
        } : {
          name: Fm && Bm.getPlayerName() || null,
          cosmetics: Bm.getPlayerCosmetics(),
          gift: !1
        };

      function qH(mm, Hm) {
        (0, Jm.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${Hm?"gift":"self"}:${mm}`
        }), Hm && (hm.recordGift(Hm.name, mm), cH(Hm))
      }

      function cH(mm) {
        (0, Qh.h)({
          name: mm.name,
          cosmetics: mm.cosmetics
        }), Nm(ya), nm((Hm => {
          var Um;
          return {
            name: mm.name,
            seq: (null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.seq) && void 0 !== Um ? Um : 0) + 1
          }
        }))
      }
      async function vH(mm) {
        var Hm, Um;
        if (Om.current) return;
        Zm(null), zm(null);
        const dm = "gift" === DH ? {
          name: (0, Kh.n)(hm.recipient),
          cosmetics: hm.recipientCosmetics
        } : null;
        if (dm && !dm.name) return void mH();
        const xm = "superRank" === mm ? (0, XH.q)(Date.now()).id : (0, Rh.c)(mm),
          Am = (0, mU.f)();
        Om.current = !0;
        const Dm = "superRank" !== mm || (0, Ih.d)();
        if (!0 !== Dm) {
          tm(mm);
          const Hm = wm.current,
            Um = await Dm;
          if (tm(null), !Um || wm.current !== Hm) return void(Om.current = !1)
        }
        const Bm = await (0, ph.g)(xm, null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.name) && void 0 !== Hm ? Hm : null, bH.f, Am);
        if (Om.current = !1, !Bm) return;
        tm(mm);
        const Pm = await oH.premiumCurrencyWalletStore.purchase(xm, null !== (Um = null === dm || void 0 === dm ? void 0 : dm.name) && void 0 !== Um ? Um : null, Bm, Am);
        if (tm(null), Pm) return Pm === lh.d.rankTierNotSold && (0, WH.d)(xm), void Zm(Pm);
        qH(mm, dm), dm ? (0, Mh.i)(Bm) : (0, Da.b)(xm)
      }
      const tH = aU()("Store", {
        StoreGift: "gift" === DH,
        StorePortrait: sH,
        StoreCompact: pH
      });
      let jH = null;
      if ("pack" === lm.kind) {
        const mm = lm.pack,
          Hm = BH.packs.find((Hm => Hm.pack === mm)),
          Um = "error" === hm.recipient.status ? hm.recipient.error : null,
          dm = null !== jm && void 0 !== jm ? jm : Um;
        jH = (0, AH.jsx)(Gm.d, {
          ref: Sm,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, AH.jsx)(sh.b, {
            pack: mm,
            onBack: () => {
              Nm(ya)
            },
            onPurchased: () => {
              qH(mm, null)
            },
            giftCta: Hm && (0, AH.jsx)(uh.d, {
              state: "gift" === DH ? Hm.state : "needsRecipient",
              item: mm,
              price: (ZH = mm, "superRank" === ZH ? (0, XH.q)(Date.now()).price : (0, Rh.d)(ZH)),
              busy: KH,
              onAct: () => {
                vH(mm)
              },
              onNeedRecipient: () => {
                ym.current ? ym.current.focus() : Em.current ? Em.current.open() : (Nm(ya), mH())
              },
              highlight: om === mm
            }),
            giftNote: dm && Dm(dm),
            recipientInput: (0, AH.jsx)(Jh, {
              giftRecipient: hm,
              selfName: Fm ? Bm.getPlayerName() : "",
              inputRef: ym,
              pickerRef: Em
            }),
            onBuyForYourself: hm.clear,
            ownedPacks: xH,
            startAsGift: "gift" === DH,
            highlightCta: om === mm
          }, mm)
        })
      }
      var ZH;
      "superRank" === lm.kind && null !== BH.superRank && (jH = (0, AH.jsx)(Gm.d, {
        ref: Sm,
        className: aU()(tH, "StoreDetailView"),
        clearFoot: !0,
        children: (0, AH.jsx)(da, {
          state: BH.superRank.state,
          daysLeft: BH.superRankDaysLeft,
          wearer: QH,
          mode: DH,
          giftName: MH,
          busy: KH,
          highlight: "superRank" === om,
          purchaseError: jm,
          onBack: () => {
            Nm(ya)
          },
          onChooseRecipient: () => {
            Nm(ya), mH()
          },
          onAct: () => {
            vH("superRank")
          }
        })
      }));
      const CH = null === jH;
      if (CH && !rm && gm(!0), !CH && !rm) return (0, AH.jsxs)(AH.Fragment, {
        children: [IH, jH]
      });
      const nH = (0, AH.jsx)(Ch.d, {
        selfName: Fm ? Bm.getPlayerName() : "",
        giftRecipient: hm,
        suggestionsVersion: null !== (Hm = null === Cm || void 0 === Cm ? void 0 : Cm.seq) && void 0 !== Hm ? Hm : 0,
        pulseSignal: CH ? Qm : 0,
        focusedSignalRef: cm,
        disabled: KH || !Fm,
        self: Km ? "menu" : "radio",
        onAskForName: mH
      });
      return (0, AH.jsxs)(AH.Fragment, {
        children: [IH, jH, (0, AH.jsx)(Gm.d, {
          className: tH,
          style: CH ? void 0 : Ea,
          children: (0, AH.jsxs)("div", {
            ref: em,
            className: "StoreScroller",
            onScroll: mm => {
              CH && (Wm.current = mm.currentTarget.scrollTop)
            },
            children: [(NH || Rm) && nH, !NH && !Rm && CH && (0, AH.jsx)(fm.e, {
              children: (0, AH.jsx)("div", {
                className: aU()("StoreBarControls", {
                  StoreCompact: pH
                }),
                children: nH
              })
            }), Cm && (0, AH.jsxs)(RU.d, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              "data-click-sound": "on",
              onClick: () => {
                nm(null)
              },
              children: [(0, AH.jsx)(Nh.b, {
                showSignal: Cm.seq
              }), Kh.e, " ", Dm("store:giftSent", {
                name: Cm.name
              })]
            }, Cm.seq), !Cm && jm && (0, AH.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: Dm(jm)
            }), RH && lH.claimFailed, (0, AH.jsx)(Ob, {
              layout: BH,
              hidden: !CH,
              mountAtOnce: null !== Vm.current,
              bundleGift: "gift" === DH ? {
                recipientName: MH,
                lookingUp: "pending" === hm.recipient.status,
                busy: KH,
                onNeedRecipient: mH,
                onSent: mm => {
                  (0, Jm.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), cH({
                    name: mm,
                    cosmetics: hm.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, Kh.z)(dH),
              busy: KH,
              highlightItem: om,
              onOpen: function(mm) {
                (0, Jm.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: mm
                }), Nm((0, mU.e)(mm))
              },
              onAct: vH,
              onNeedRecipient: mH,
              dailyDropTile: RH && lH.tile,
              rankWearer: QH,
              portrait: sH,
              memberCoresShown: "self" === DH && Mm,
              dealPackCount: null !== (Um = null === HH || void 0 === HH ? void 0 : HH.packs.length) && void 0 !== Um ? Um : 0,
              dealBanner: "self" === DH && null !== HH && (0, AH.jsx)(ea, {
                view: HH,
                highlight: om,
                scrollSignal: um,
                onScrolledIntoView: () => {
                  Tm(0)
                }
              })
            }), lH.reveal]
          })
        })]
      })
    }));
    var fa = Um(13526),
      Ga = Um(6302),
      wa = Um(7100),
      Ya = Um(6510);
    var ia = Um(3262),
      mk = Um(3836),
      Hk = Um(1822),
      Uk = Um(6093),
      dk = Um(4007),
      xk = Um(3994);

    function Ak(mm) {
      let {
        children: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)();
      return (0, AH.jsxs)(dk.c, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, AH.jsx)(xk.f, {
          label: (0, AH.jsxs)(AH.Fragment, {
            children: [(0, AH.jsx)(Ym.d, {
              name: "user-group"
            }), " ", Um("socialBar:party")]
          })
        }), (0, AH.jsx)(Uk.d, {}), Hm]
      })
    }
    var Dk = Um(6202),
      Bk = Um(3979),
      Pk = Um(6214),
      Lk = Um(4003),
      Fk = Um(3960),
      hk = Um(3402),
      bk = Um(4899),
      ak = Um(3206),
      kk = Um(3308),
      Rk = Um(2770),
      lk = Um(6193),
      Ik = Um(6190),
      Nk = Um(4034),
      sk = Um(1239),
      pk = Um(3957),
      Mk = Um(4016),
      Kk = Um(3948);

    function Qk() {
      var mm;
      const {
        t: Hm
      } = (0, Lm.I)(), Um = (0, QH.k)(), {
        conversations: dm = [],
        canStart: xm = !1
      } = null !== (mm = (0, pk.h)()) && void 0 !== mm ? mm : {};
      if (0 === dm.length && !xm || null !== Um) return null;
      const Am = dm.filter((mm => {
        let {
          isUnread: Hm
        } = mm;
        return Hm
      })).length;
      return (0, AH.jsxs)(dk.c, {
        className: "SocialMenuBox SocialMenuMessages",
        children: [(0, AH.jsx)(xk.f, {
          label: (0, AH.jsxs)(AH.Fragment, {
            children: [(0, AH.jsx)(Ym.d, {
              name: "comment-dots"
            }), " ", Hm("conversation:messages")]
          }),
          meta: Am > 0 ? (0, AH.jsx)(xk.b, {
            count: Am
          }) : void 0
        }), dm.slice(0, 3).map((mm => (0, AH.jsx)(Mk.b, {
          conversation: mm,
          analyticsValue: "social_menu",
          onClick: () => {
            (0, Kk.c)({
              kind: "conversation",
              id: mm.id
            })
          }
        }, mm.id))), (0, AH.jsx)(wm.X, {
          className: "SmallTextLight",
          onClick: () => {
            (0, Kk.c)({
              kind: "list"
            })
          },
          children: Hm("conversation:openMessages")
        })]
      })
    }

    function qk(mm) {
      AU.d.removeFriendFromState(mm)
    }

    function ck(mm) {
      let {
        friends: Hm,
        loading: Um,
        followsLeader: dm,
        showHiddenLocationWarning: xm
      } = mm;
      const {
        t: Dm
      } = (0, Lm.I)(), {
        userContext: Bm
      } = (0, Am.e)();
      return (0, AH.jsxs)(dk.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, AH.jsx)(xk.f, {
          label: (0, AH.jsxs)(AH.Fragment, {
            children: [(0, AH.jsx)(Ym.d, {
              name: Rk.d
            }), " ", Dm("socialBar:friends")]
          }),
          meta: (0, AH.jsxs)(AH.Fragment, {
            children: [(0, AH.jsx)(xk.b, {
              count: Hm.length
            }), Hm.length >= (0, ZH.e)(Bm.getPlayerRanks()) && (0, AH.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: Dm("socialBar:limitReached")
            })]
          })
        }), xm && (0, AH.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, AH.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, AH.jsx)(Ym.d, {
              name: "info-circle"
            })
          }), (0, AH.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: Dm("socialBar:locationIsHidden")
          })]
        }), Um && (0, AH.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, AH.jsx)(HH.e, {})
        }), !Um && 0 === Hm.length && (0, AH.jsx)(Lk.e, {
          icon: "user-plus",
          children: Dm("socialBar:noFriends")
        }), !Um && Hm.length > 0 && (0, AH.jsx)("div", {
          className: "PlayerRows",
          children: (0, AH.jsx)(YB.e, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [Hm],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: Hm.map(((mm, Um) => (0, AH.jsx)(Bk.f, {
              playerSocialPreview: mm,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: qk,
              zIndex: Hm.length - Um,
              children: (0, AH.jsx)(Bk.d, {
                friend: mm,
                followsLeader: dm,
                analyticsSurface: "social_menu"
              })
            }, `${mm.name}_${mm.isError}`)))
          })
        })]
      })
    }
    var vk = Um(6170);

    function Xk(mm) {
      let {
        show: Hm
      } = mm;
      return Hm ? (0, AH.jsx)(tk, {}) : null
    }

    function tk() {
      const {
        t: mm
      } = (0, Lm.I)(), {
        followsLeader: Hm,
        partyInformation: Um
      } = (0, ia.k)(), {
        loading: xm,
        friends: Am,
        requests: Dm,
        invites: Bm,
        sameNetwork: Pm
      } = (0, AU.l)(), {
        hideSocialLocationFrom: Fm
      } = (0, am.l)(["hideSocialLocationFrom"]), hm = sk.g && (0, ZH.k)(Fm), [bm, km] = (0, dm.useState)(Nk.o);
      (0, dm.useEffect)((() => {
        (0, Nk.e)()
      }), []);
      const Rm = (0, mk.c)(),
        lm = Dm.map((mm => mm.name)),
        {
          state: Im,
          recentRequesters: Nm
        } = (0, hk.k)(),
        sm = new Map([...("loaded" === Im.status ? Im.recentPlayers : []).map((mm => [mm.preview.name, mm])), ...Nm.map((mm => [mm.name, mm]))]);
      return (0, AH.jsx)(Gm.d, {
        children: (0, AH.jsx)("div", {
          className: "SocialMenu",
          ref: Rm,
          children: (0, AH.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, AH.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, AH.jsx)(Ak, {
                children: !(0, vk.e)() && (0, AH.jsx)(Dk.e, {
                  title: mm("socialBar:inviteFriendsToParty"),
                  players: (0, Dk.i)(Am, Um),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, AH.jsxs)(dk.c, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, AH.jsx)(xk.f, {
                  label: (0, AH.jsxs)(AH.Fragment, {
                    children: [(0, AH.jsx)(Ym.d, {
                      name: "user-plus"
                    }), " ", mm("socialBar:addFriend")]
                  })
                }), (0, AH.jsx)(Ik.e, {
                  analyticsValue: "social_menu"
                }), (0, AH.jsx)(lk.b, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), (0, AH.jsx)(Qk, {}), Bm.length > 0 && (0, AH.jsxs)(dk.c, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, AH.jsx)(xk.f, {
                  label: (0, AH.jsxs)(AH.Fragment, {
                    children: [(0, AH.jsx)(Ym.d, {
                      name: "bell"
                    }), " ", mm("socialBar:invites")]
                  }),
                  meta: (0, AH.jsx)(xk.b, {
                    count: Bm.length
                  })
                }), Bm.map((Hm => (0, AH.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, AH.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, AH.jsx)(bk.b, {
                      invite: Hm
                    })
                  }), (0, AH.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, AH.jsx)(bk.c, {
                      invite: Hm
                    })
                  }), (0, AH.jsx)(wm.h, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, ak.h)(Hm)
                    },
                    analyticsClick: (0, ak.j)(Hm, !0, "social_menu"),
                    children: "playRequest" === Hm.destination.kind ? mm("general:accept") : mm("general:join")
                  }), (0, AH.jsx)(Hk.d, {
                    tooltipInner: (0, AH.jsx)(AH.Fragment, {
                      children: mm("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, AH.jsx)(wm.e, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === bm || void 0 === bm ? void 0 : bm.kind) && bm.inviteId === Hm.id,
                      onClick: () => {
                        AU.d.declineInvite(Hm.id)
                      },
                      analyticsClick: (0, ak.j)(Hm, !1, "social_menu"),
                      children: (0, AH.jsx)(Ym.d, {
                        name: "xmark"
                      })
                    })
                  })]
                }, Hm.id)))]
              }), (0, AH.jsxs)(dk.c, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, AH.jsx)(xk.f, {
                  label: (0, AH.jsxs)(AH.Fragment, {
                    children: [(0, AH.jsx)(Ym.d, {
                      name: Rk.f
                    }), " ", mm("socialBar:requests")]
                  }),
                  meta: (0, AH.jsxs)(AH.Fragment, {
                    children: [(0, AH.jsx)(xk.b, {
                      count: Dm.length
                    }), Dm.length === ZH.p && (0, AH.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: mm("socialBar:limitReached")
                    })]
                  })
                }), xm && (0, AH.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, AH.jsx)(HH.e, {})
                }), !xm && 0 === Dm.length && (0, AH.jsx)(Lk.e, {
                  icon: "user-check",
                  children: mm("socialBar:noFriendRequests")
                }), !xm && Dm.length > 0 && (0, AH.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, AH.jsx)(YB.e, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [Dm],
                    children: Dm.map(((Hm, Um) => {
                      const dm = sm.get(Hm.name);
                      return (0, AH.jsxs)(Bk.f, {
                        playerSocialPreview: Hm,
                        zIndex: Dm.length - Um,
                        padDefaultFocus: (0, Nk.m)(bm, Hm.name, Um),
                        status: dm && (0, AH.jsx)(Fk.d, {
                          gameNameWithVariation: dm.gameNameWithVariation,
                          isPrivateLobby: dm.isPrivateLobby
                        }),
                        children: [(0, AH.jsx)(Hk.d, {
                          tooltipInner: (0, AH.jsx)(AH.Fragment, {
                            children: mm("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, AH.jsx)(wm.d, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              km((0, Nk.i)(lm, Um)), (0, kk.e)(Hm.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, AH.jsx)(Ym.d, {
                              name: "check"
                            })
                          })
                        }), (0, AH.jsx)(Hk.d, {
                          tooltipInner: (0, AH.jsx)(AH.Fragment, {
                            children: mm("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, AH.jsx)(wm.e, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              km((0, Nk.i)(lm, Um)), (0, kk.e)(Hm.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, AH.jsx)(Ym.d, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${Hm.name}_${Hm.isError}`)
                    }))
                  })
                })]
              }), (0, AH.jsx)(Fk.g, {}), sk.g && !xm && Pm.length > 0 && (0, AH.jsxs)(dk.c, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, AH.jsx)(xk.f, {
                  label: (0, AH.jsxs)(AH.Fragment, {
                    children: [(0, AH.jsx)(Ym.d, {
                      name: "wifi"
                    }), " ", mm("socialBar:sameNetwork")]
                  }),
                  meta: (0, AH.jsx)(xk.b, {
                    count: Pm.length
                  })
                }), (0, AH.jsx)(Pk.c, {
                  players: Pm,
                  friends: Am,
                  followsLeader: Hm
                })]
              })]
            }), (0, AH.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, AH.jsx)(ck, {
                friends: Am,
                loading: xm,
                followsLeader: Hm,
                showHiddenLocationWarning: hm
              })
            })]
          })
        })
      })
    }
    var jk = Um(5261),
      Zk = Um(4039),
      Ck = Um(5226),
      nk = Um(2077),
      zk = Um(5212);
    let Jk = null,
      uk = 0;
    var Tk = Um(40201),
      ek = Um(1176),
      Sk = Um(5853);

    function rk(mm) {
      let {
        count: Hm,
        claiming: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return 0 === Hm ? null : (0, AH.jsx)(wm.h, {
        className: "SeasonPassClaimAllButton",
        loading: Um,
        onClick: () => {
          ED.c.claimAll().catch((mm => {
            console.error("Failed to claim all season pass rewards", mm)
          }))
        },
        children: dm("seasonPass:claimAll", {
          count: Hm
        })
      })
    }

    function gk(mm) {
      let {
        view: Hm,
        claiming: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), {
        userContext: xm
      } = (0, Am.e)(), {
        config: Dm,
        state: Bm,
        tier: Pm,
        xpIntoTier: Fm,
        xpForNextTier: hm,
        placeholder: bm
      } = Hm, am = Date.now(), km = (0, Ck.o)(Hm, am), Rm = Pm >= Dm.tierCount, lm = !bm && km && !Rm && hm > 0, Im = hm > 0 && !Rm ? Math.min(100, Fm / hm * 100) : 100, Nm = (0, Ck.j)(Hm, am);
      return (0, AH.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, AH.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, AH.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, AH.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: dm("seasonPass:titleSeason", {
                season: (0, Ab.J)(dm, Bm.seasonId)
              })
            }), (0, AH.jsx)(Hk.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, AH.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, AH.jsx)("li", {
                  children: dm("seasonPass:infoEarnXp", {
                    xp: Tk.b
                  })
                }), (0, AH.jsx)("li", {
                  children: dm("seasonPass:infoTiers", {
                    xp: Dm.xpPerTier,
                    tiers: Dm.tierCount
                  })
                }), (0, AH.jsx)("li", {
                  children: dm("seasonPass:infoTracks")
                }), (0, AH.jsx)("li", {
                  children: dm("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, AH.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, AH.jsx)(Ym.d, {
              name: "hourglass"
            }), " ", km ? dm("seasonPass:endsIn", {
              time: (0, Sk.c)((Hm.endsAtMs - am) / 6e4)
            }) : (0, Ab.d)(Hm.claimEndsAtMs, dm, am)]
          })]
        }), (0, AH.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, AH.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, AH.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: dm("seasonPass:tier"),
              "aria-label": bm ? void 0 : `${dm("seasonPass:tier")} ${Pm}`,
              children: !bm && Pm
            }), (0, AH.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": bm ? void 0 : Math.round(Im),
              "aria-busy": bm,
              children: [(0, AH.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Im}%`
                }
              }), (0, AH.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!bm && Rm && dm("seasonPass:passComplete"), lm && dm("seasonPass:xpProgress", {
                  xp: Fm,
                  xpForNextTier: hm
                })]
              })]
            }), lm && (0, AH.jsxs)(AH.Fragment, {
              children: [(0, AH.jsx)(Ym.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, AH.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Pm + 1
              })]
            })]
          }), (0, AH.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [km && !Rm && Nm && (0, AH.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, AH.jsx)(Ym.d, {
                name: "angles-up"
              }), " ", dm("seasonPass:xpBoostActive", {
                multiplier: Nm.multiplier,
                time: (0, Sk.c)(Math.ceil((Nm.endsAtMs - am) / 6e4))
              })]
            }), km && !Rm && !Nm && (0, AH.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: dm("seasonPass:playToEarn")
            }), xm.type === ek.b.ANONYMOUS && (0, AH.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: dm("seasonPass:logInToKeep")
            })]
          })]
        }), (0, AH.jsx)(rk, {
          count: Hm.claimable.length,
          claiming: Um
        })]
      })
    }
    var yk = Um(5878),
      Ek = Um(5729),
      Vk = Um(40207),
      Wk = Um(40217),
      Ok = Um(40214);

    function fk(mm) {
      let {
        view: Hm
      } = mm;
      const {
        t: Um,
        selectedLanguage: xm
      } = (0, Lm.I)(), {
        config: Am,
        state: Dm
      } = Hm, Bm = Am.tierCount, Pm = (0, Ck.o)(Hm) ? (0, jk.g)(Am, Dm.xp, Bm) : null, [Fm, hm] = (0, dm.useState)(null), bm = (0, dm.useRef)(!0);
      if ((0, dm.useEffect)((() => (bm.current = !0, () => {
          bm.current = !1
        })), []), null === Pm && null === Fm) return null;
      return (0, AH.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, AH.jsx)(Hk.d, {
          tooltipInner: (0, AH.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Um(Dm.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, AH.jsx)(wm.h, {
            loading: null !== Fm,
            onClick: () => {
              null !== Pm && null === Fm && (async mm => {
                const Hm = (0, jk.f)(Am, {
                  tier: Bm,
                  track: Dm.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, Ok.e)(Um, xm.code, Hm, Bm, mm)) return;
                hm(mm);
                const dm = await (0, Ok.h)(Bm, mm);
                bm.current && hm(null), null !== dm && jd.h.showMessage({
                  translationKey: dm
                })
              })(Pm)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Bm}:${Pm}`
            },
            children: (0, AH.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Um("seasonPass:unlockAll"), (0, AH.jsx)("span", {
                children: "\xb7"
              }), (0, AH.jsx)(tU.d, {
                amount: null !== Pm && void 0 !== Pm ? Pm : Fm
              })]
            })
          })
        })
      })
    }
    var Gk = Um(40222),
      wk = Um(5939),
      Yk = Um(39837),
      ik = Um(7801);
    const mR = {
      display: "none"
    };

    function HR(mm) {
      const [Hm, Um] = (0, dm.useState)({
        show: mm,
        key: 0,
        hiddenKeys: []
      });
      Hm.show !== mm && Um(mm ? {
        ...Hm,
        show: mm
      } : {
        show: mm,
        key: Hm.key + 1,
        hiddenKeys: [...Hm.hiddenKeys, Hm.key]
      });
      const xm = Hm.hiddenKeys.length > 0;
      return (0, dm.useEffect)((() => {
        if (xm) return (0, YL.e)((() => {
          Um((mm => ({
            ...mm,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [xm]), mm ? {
        keys: [...Hm.hiddenKeys, Hm.key],
        shownKey: Hm.key
      } : {
        keys: Hm.hiddenKeys,
        shownKey: null
      }
    }
    const UR = {
        left: 1,
        right: 1
      },
      dR = {
        left: 0,
        right: 0
      };

    function xR(mm) {
      var Hm, Um;
      let {
        view: xm,
        claimingKeys: Dm,
        hyperWaitingCount: Bm,
        onClaim: Pm,
        hidden: Fm = !1
      } = mm;
      const {
        t: hm
      } = (0, Lm.I)(), bm = (0, dm.useRef)(null), am = (0, dm.useRef)(null);
      (0, Db.e)(am);
      const {
        config: km,
        tier: Rm,
        xpIntoTier: lm,
        xpForNextTier: Im,
        state: Nm
      } = xm, sm = (0, Am.e)().userContext.getOwnedCosmeticPacks(), pm = (0, Ck.o)(xm), Mm = (0, Wk.h)(Nm.hasHyperRank, pm), Km = (0, dm.useRef)(!1);
      (0, dm.useLayoutEffect)((() => {
        xm.placeholder || (Km.current = !1)
      }), [xm.placeholder]);
      const Qm = null !== (Hm = null === (Um = xm.claimable[0]) || void 0 === Um ? void 0 : Um.tier) && void 0 !== Hm ? Hm : Math.min(Rm + 1, km.tierCount),
        {
          drawn: qm,
          allDrawn: cm,
          show: Xm,
          showAll: tm
        } = (0, ik.g)(km.tierCount, AR, Fm),
        jm = (0, dm.useRef)(null);
      (0, dm.useLayoutEffect)((() => {
        const mm = bm.current;
        if (!Km.current) {
          const Hm = mm.querySelector(`[data-tier="${Qm}"]`).getBoundingClientRect(),
            Um = mm.getBoundingClientRect();
          mm.scrollLeft += Hm.left - Um.left - .3 * mm.clientWidth, mm.scrollTop += Hm.top - Um.top - .3 * mm.clientHeight, jm.current = {
            left: mm.scrollLeft,
            top: mm.scrollTop
          }
        }
        cm || Xm((0, ik.b)(mm, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [Qm, xm.placeholder]), (0, dm.useLayoutEffect)((() => {
        if (cm) return;
        const mm = bm.current;
        return (0, ik.f)(mm, (() => {
          Xm((0, ik.b)(mm, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [cm, Xm]), (0, Yk.b)(bm, {
        onWheel: () => {
          Km.current = !0
        }
      });
      const Zm = (0, wk.c)(),
        Cm = Im > 0 ? lm / Im : 1;
      return (0, AH.jsxs)("div", {
        className: aU()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Nm.hasHyperRank
        }),
        style: Fm ? mR : void 0,
        children: [(0, AH.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, AH.jsxs)("div", {
            className: aU()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Nm.hasHyperRank || Mm
            }),
            ref: am,
            children: [(0, AH.jsx)(Ek.d, {
              track: "hyper",
              name: hm("seasonPass:hyperTrack"),
              locked: !Nm.hasHyperRank
            }), (0, AH.jsx)(Wk.d, {
              waitingCount: Bm,
              hasHyperRank: Nm.hasHyperRank,
              accruing: pm
            })]
          }), (0, AH.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, AH.jsx)(Ek.d, {
              track: "free",
              name: hm("seasonPass:freeTrack")
            })
          })]
        }), (0, AH.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: bm,
          ...Zm,
          onPointerDown: mm => {
            Km.current = !0, Zm.onPointerDown(mm)
          },
          onScroll: mm => {
            const Hm = jm.current,
              {
                scrollLeft: Um,
                scrollTop: dm
              } = mm.currentTarget;
            cm || (null === Hm || void 0 === Hm ? void 0 : Hm.left) === Um && Hm.top === dm || tm()
          },
          children: (0, AH.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [km.tiers.map((mm => {
              const Hm = mm.tier,
                Um = function(mm, Hm, Um) {
                  if (mm <= Hm) return "reached";
                  return Um && mm === Hm + 1 ? "earning" : "locked"
                }(Hm, Rm, pm),
                dm = "earning" === Um,
                Am = Hm === km.tierCount,
                Bm = function(mm, Hm, Um, dm, xm) {
                  const Am = Math.max(0, Math.min(1, xm));
                  if (mm < Hm) return UR;
                  const Dm = dm && Hm < Um;
                  return mm === Hm ? Dm ? {
                    left: 1,
                    right: Math.min(1, 2 * Am)
                  } : UR : Dm && mm === Hm + 1 ? {
                    left: 0 === Hm ? Am : Math.max(0, 2 * Am - 1),
                    right: 0
                  } : dR
                }(Hm, Rm, km.tierCount, pm, Cm);
              return (0, AH.jsx)(DR, {
                tierRewards: mm,
                final: Am,
                drawTiles: Am || Hm >= qm.from && Hm <= qm.to,
                nodeState: Um,
                roadFillLeft: Bm.left,
                roadFillRight: Bm.right,
                progress: dm ? Cm : 0,
                freeState: xm.tileState({
                  tier: Hm,
                  track: "free"
                }),
                hyperState: xm.tileState({
                  tier: Hm,
                  track: "hyper"
                }),
                freeClaiming: Dm.has((0, Ck.r)({
                  tier: Hm,
                  track: "free"
                })),
                hyperClaiming: Dm.has((0, Ck.r)({
                  tier: Hm,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Ab.h)(km, {
                  tier: Hm,
                  track: "free"
                }, sm),
                hyperOwnedSuperGems: (0, Ab.h)(km, {
                  tier: Hm,
                  track: "hyper"
                }, sm),
                hasHyperRank: Nm.hasHyperRank,
                onClaim: Pm
              }, Hm)
            })), !xm.placeholder && (0, AH.jsx)(fk, {
              view: xm
            })]
          })
        })]
      })
    }
    const AR = 2;
    const DR = (0, dm.memo)((function(mm) {
      let {
        tierRewards: Hm,
        final: Um,
        drawTiles: dm,
        nodeState: xm,
        roadFillLeft: Am,
        roadFillRight: Dm,
        progress: Bm,
        freeState: Pm,
        hyperState: Lm,
        freeClaiming: Fm,
        hyperClaiming: hm,
        freeOwnedSuperGems: bm,
        hyperOwnedSuperGems: am,
        hasHyperRank: km,
        onClaim: Rm
      } = mm;
      const {
        tier: lm
      } = Hm;
      return (0, AH.jsxs)("div", {
        className: aU()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Um
        }),
        "data-tier": lm,
        children: [(0, AH.jsx)(LR, {
          tier: lm,
          track: "hyper",
          reward: dm ? Hm.hyper : null,
          tileState: Lm,
          claiming: hm,
          ownedSuperGems: am,
          hyperMark: PR(km, Lm),
          final: Um,
          onClaim: Rm
        }), (0, AH.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, AH.jsx)(BR, {
            side: "left",
            fill: Am
          }), (0, AH.jsx)(BR, {
            side: "right",
            fill: Dm
          }), (0, AH.jsx)(Gk.e, {
            tier: lm,
            state: xm,
            progress: Bm
          })]
        }), (0, AH.jsx)(LR, {
          tier: lm,
          track: "free",
          reward: dm ? Hm.free : null,
          tileState: Pm,
          claiming: Fm,
          ownedSuperGems: bm,
          hyperMark: null,
          final: Um,
          onClaim: Rm
        })]
      })
    }));

    function BR(mm) {
      let {
        side: Hm,
        fill: Um
      } = mm;
      return (0, AH.jsx)("span", {
        className: aU()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === Hm,
          SeasonPassTrackRoadRight: "right" === Hm,
          SeasonPassTrackRoadFilled: Um >= 1
        }),
        children: Um > 0 && Um < 1 && (0, AH.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": Um
          }
        })
      })
    }

    function PR(mm, Hm) {
      return mm ? null : "claimed" === Hm ? "bolt" : "padlock"
    }

    function LR(mm) {
      let {
        tier: Hm,
        track: Um,
        reward: dm,
        tileState: xm,
        claiming: Am,
        ownedSuperGems: Dm,
        hyperMark: Bm,
        final: Pm,
        onClaim: Fm
      } = mm;
      const {
        t: hm
      } = (0, Lm.I)();
      return dm ? (0, AH.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Um}`,
        children: (0, AH.jsx)(yk.d, {
          reward: dm,
          tileState: xm,
          track: Um,
          size: "large",
          onClaim: () => {
            Fm({
              tier: Hm,
              track: Um
            })
          },
          claiming: Am,
          hyperMark: Bm,
          ownedSuperGems: Dm,
          onPreview: () => {
            (0, Vk.k)(dm, {
              tier: Hm,
              track: Um
            })
          },
          children: Pm && (0, AH.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: hm("seasonPass:finalReward")
          })
        })
      }) : (0, AH.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Um}`
      })
    }
    var FR = Um(5265),
      hR = (Um(40227), Um(7776)),
      bR = Um(5682);

    function aR(mm, Hm) {
      return null === mm ? {
        name: Hm("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : kR(mm)
    }

    function kR(mm) {
      var Hm;
      return {
        name: null !== (Hm = kh.c[mm].displayName) && void 0 !== Hm ? Hm : mm,
        previewUrl: (0, bR.c)(mm)
      }
    }

    function RR(mm) {
      let {
        className: Hm,
        onBeforeOpen: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return (0, UU.usePurchasesAllowed)() ? (0, AH.jsxs)(wm.h, {
        className: Hm,
        onClick: () => {
          null === Um || void 0 === Um || Um(), (0, mU.r)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, AH.jsx)(Ym.d, {
          name: "gift"
        }), " ", dm("store:sendGift")]
      }) : null
    }

    function lR(mm, Hm, Um) {
      let dm = null;
      return null !== Um && (dm = Um.unlocked[Hm] ? 0 : mm.superGems - Um.superGems), {
        pack: mm.pack,
        earnedBy: (0, AH.jsx)(tU.d, {
          amount: mm.superGems
        }),
        toGo: dm
      }
    }

    function IR(mm, Hm) {
      (0, Vk.i)((0, AH.jsx)(NR, {
        prize: mm,
        accruing: Hm
      }))
    }

    function NR(mm) {
      let {
        prize: {
          pack: Hm,
          earnedBy: Um,
          toGo: xm,
          topPlaces: Am
        },
        accruing: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Lm.I)(), Pm = null !== (0, ED.e)() && Dm, Fm = aR(Hm, Bm), hm = (0, dm.useMemo)((() => null === Hm ? null : (0, Ab.k)(Hm)), [Hm]), bm = function(mm, Hm, Um) {
        if (null === Hm) return null;
        if (0 === Hm) return mm("seasonPass:giftingUnlocked");
        return Um ? mm("seasonPass:giftingPreviewLocked", {
          superGems: Hm.toLocaleString()
        }) : mm("seasonPass:seasonOver")
      }(Bm, xm, Pm);
      return (0, AH.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, AH.jsx)(Ca.b, {
          children: Fm.name
        }), (0, AH.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, AH.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Um
          }), (0, AH.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, AH.jsx)(Ym.d, {
              name: "gift"
            }), Bm("seasonPass:giftingTab")]
          })]
        }), (0, AH.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== hm && (0, AH.jsx)(Vk.c, {
            outfit: hm
          }), null === hm && (0, AH.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, AH.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== Fm.previewUrl && (0, AH.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: Fm.previewUrl,
                alt: "",
                draggable: !1
              }), null === Fm.previewUrl && (0, AH.jsx)(Ym.d, {
                name: "crown"
              })]
            })
          })]
        }), null === Hm && (0, AH.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: Bm(Pm ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== Hm && void 0 !== Am && (0, AH.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, AH.jsx)(Fb.e, {
            tier: kh.c[Hm].tier
          }), Bm(Pm ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: Am
          })]
        }), null !== bm && (0, AH.jsxs)("div", {
          className: aU()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === xm
          }),
          children: [(0, AH.jsx)(Ym.d, {
            name: 0 === xm ? "check" : "lock"
          }), bm]
        }), 0 !== xm && Pm && (0, AH.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, AH.jsx)(RR, {
            onBeforeOpen: Vk.f
          })
        })]
      })
    }
    var sR = Um(6038);

    function pR(mm) {
      let {
        config: Hm,
        own: Um,
        accruing: dm,
        endsAtMs: xm
      } = mm;
      const {
        t: Am,
        selectedLanguage: Dm
      } = (0, Lm.I)(), Bm = (0, UU.usePurchasesAllowed)(), Pm = (0, sR.d)(dm && Bm), Fm = xm + 1743e5;
      let hm = Am("seasonPass:giftingExplainerText");
      if (!dm && (0, zk.L)() < Fm + 21e5) {
        const mm = (0, Lm.h)(Dm.code, "seasonPass:giftingOverResultsText", Fm, {
          day: "numeric",
          month: "short"
        });
        hm = Am("seasonPass:giftingOverResultsText", {
          date: mm
        })
      } else dm || (hm = Am("seasonPass:giftingOverText"));
      return (0, AH.jsxs)(RU.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, AH.jsxs)("div", {
          children: [(0, AH.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, AH.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: Am("seasonPass:giftingExplainerTitle")
            }), (0, AH.jsx)(Hk.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, AH.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, AH.jsx)("li", {
                  children: Am(dm ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, AH.jsx)("li", {
                  children: Am("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, AH.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: hm
          })]
        }), (0, AH.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [Hm.tiers.map(((mm, Hm) => (0, AH.jsx)(MR, {
            prize: lR(mm, Hm, Um),
            accruing: dm
          }, mm.pack))), (0, AH.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), Hm.topPacks.map(((mm, Hm) => {
            let {
              pack: xm,
              places: Dm
            } = mm;
            return (0, AH.jsx)(MR, {
              prize: {
                pack: xm,
                earnedBy: Am("seasonPass:giftingTopPlaces", {
                  places: Dm
                }),
                toGo: null !== Um && void 0 !== Um && Um.topPacksOwned[Hm] ? 0 : null,
                topPlaces: Dm
              },
              accruing: dm
            }, xm)
          })), (0, AH.jsx)(MR, {
            prize: {
              pack: null,
              earnedBy: Am("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: dm
          })]
        }), dm && (0, AH.jsx)(RR, {
          className: "SeasonGiftingExplainerCta"
        }), Pm && (0, AH.jsx)(sR.c, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function MR(mm) {
      let {
        prize: Hm,
        accruing: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)(), xm = aR(Hm.pack, dm);
      return (0, AH.jsxs)("button", {
        type: "button",
        className: aU()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === Hm.pack
        }),
        onClick: () => {
          IR(Hm, Um)
        },
        children: [(0, AH.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== xm.previewUrl && (0, AH.jsx)("img", {
            src: xm.previewUrl,
            alt: "",
            draggable: !1
          }), null === xm.previewUrl && (0, AH.jsx)(Ym.d, {
            name: "crown"
          })]
        }), (0, AH.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: xm.name
        }), (0, AH.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: Hm.earnedBy
        })]
      })
    }
    Um(40233);
    var KR = Um(4927),
      QR = Um(5253),
      qR = Um(3420);

    function cR(mm) {
      var Hm, Um;
      let {
        leaderboard: dm,
        config: xm,
        accruing: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Lm.I)(), Pm = (0, hR.e)(dm), Fm = (0, bR.c)((0, KR.d)(xm).pack), {
        userContext: hm
      } = (0, Am.e)(), bm = (0, KR.j)(xm.tiers, dm.own.superGems, hm.playerHasRank("developer"), !0 === dm.totalsForAll) ? dm.own.superGems : null, am = xm.tiers.length, km = void 0 !== dm.around && dm.around.length > 0 ? dm.around : null, Rm = null !== km && km[0].rank > (null !== (Hm = null === (Um = dm.entries.at(-1)) || void 0 === Um ? void 0 : Um.rank) && void 0 !== Hm ? Hm : 0) + 1;
      return (0, AH.jsxs)(RU.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, AH.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: Bm("seasonPass:giftingLeaderboard")
        }), 0 === dm.entries.length && (0, AH.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Bm(Dm ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), dm.entries.length > 0 && (0, AH.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: dm.entries.map((mm => (0, AH.jsx)(vR, {
            entry: mm,
            totalsForAll: !0 === dm.totalsForAll,
            config: xm,
            accruing: Dm,
            topPackUrl: Fm,
            lastTier: am
          }, mm.player.name)))
        }), null !== km && (0, AH.jsxs)("div", {
          className: aU()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === dm.totalsForAll
          }),
          children: [Rm && (0, AH.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, AH.jsx)(Ym.d, {
              name: "ellipsis"
            })
          }), (0, AH.jsx)("ol", {
            className: aU()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !Rm
            }),
            role: "list",
            children: km.map((mm => (0, AH.jsx)(vR, {
              entry: mm,
              totalsForAll: !0 === dm.totalsForAll,
              config: xm,
              accruing: Dm,
              topPackUrl: Fm,
              lastTier: am
            }, mm.player.name)))
          })]
        }), null === km && null !== Pm && (0, AH.jsxs)("div", {
          className: aU()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === dm.totalsForAll
          }),
          children: ["number" === typeof Pm && (0, AH.jsxs)(AH.Fragment, {
            children: [(0, AH.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Pm.toLocaleString()
            }), (0, AH.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: Bm("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Pm && (0, AH.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Bm("seasonPass:giftingYou")
          }), "unranked" === Pm && (0, AH.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Bm("seasonPass:giftingNotRanked", {
              places: QR.h.toLocaleString()
            })
          }), (0, AH.jsx)(jR, {
            superGems: bm,
            lastTier: am
          })]
        })]
      })
    }

    function vR(mm) {
      let {
        entry: Hm,
        totalsForAll: Um,
        config: dm,
        accruing: xm,
        topPackUrl: Am,
        lastTier: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Lm.I)();
      return (0, AH.jsxs)("li", {
        className: aU()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: Hm.isOwn,
          SeasonGiftingRowTop: null !== Hm.topPlace
        }),
        children: [(0, AH.jsx)("span", {
          className: "SeasonGiftingRank",
          children: Hm.rank.toLocaleString()
        }), (0, AH.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, AH.jsx)(qR.e, {
            playerSocialPreview: {
              ...Hm.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), Um && (0, AH.jsx)(tR, {
          topPlace: Hm.topPlace,
          config: dm,
          accruing: xm
        }), !Um && (0, AH.jsxs)(AH.Fragment, {
          children: [1 === Hm.topPlace && (0, AH.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: Bm("seasonPass:giftingWinsCharacter"),
            "aria-label": Bm("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, AH.jsx)(Ym.d, {
              name: "crown"
            })
          }), null !== Hm.topPlace && null !== Am && (0, AH.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: Am,
            alt: Bm("seasonPass:giftingWinsCape"),
            title: Bm("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, AH.jsx)(jR, {
          superGems: Hm.superGems,
          lastTier: Dm
        })]
      })
    }
    const XR = {
      seasonGifting1GiftBot: "robot"
    };

    function tR(mm) {
      let {
        topPlace: Hm,
        config: Um,
        accruing: dm
      } = mm;
      const {
        t: xm
      } = (0, Lm.I)(), Dm = (0, Am.e)().userContext.getOwnedCosmeticPacks();
      if (null === Hm) return null;
      const Bm = [];
      1 === Hm && Bm.push({
        key: "ultra",
        name: xm("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: xm("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const Pm = [...Um.topPacks].sort(((mm, Hm) => mm.places - Hm.places));
      for (const {
          pack: Am,
          places: Lm
        }
        of Pm)
        if (Hm <= Lm) {
          var Fm;
          const mm = kR(Am);
          Bm.push({
            key: Am,
            name: mm.name,
            previewUrl: mm.previewUrl,
            icon: null !== (Fm = XR[Am]) && void 0 !== Fm ? Fm : null,
            prize: {
              pack: Am,
              earnedBy: xm("seasonPass:giftingTopPlaces", {
                places: Lm
              }),
              toGo: Dm.includes(Am) ? 0 : null,
              topPlaces: Lm
            }
          })
        } return (0, AH.jsx)(AH.Fragment, {
        children: Bm.map((mm => {
          let {
            key: Hm,
            name: Um,
            previewUrl: xm,
            icon: Am,
            prize: Dm
          } = mm;
          return (0, AH.jsxs)("button", {
            type: "button",
            className: aU()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === Am
            }),
            title: Um,
            "aria-label": Um,
            onClick: () => {
              IR(Dm, dm)
            },
            children: [null !== Am && (0, AH.jsx)(Ym.d, {
              name: Am
            }), null === Am && null !== xm && (0, AH.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: xm,
              alt: "",
              draggable: !1
            })]
          }, Hm)
        }))
      })
    }

    function jR(mm) {
      let {
        superGems: Hm,
        lastTier: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return null === Hm ? (0, AH.jsx)(Hk.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: dm("seasonPass:giftingTotalsHidden", {
          tier: Um
        })
      }) : (0, AH.jsx)(tU.d, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: Hm
      })
    }

    function ZR(mm) {
      var Hm, Um;
      let {
        config: xm,
        own: Am,
        accruing: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Lm.I)(), Pm = null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.superGems) && void 0 !== Hm ? Hm : 0, Fm = null !== (Um = null === Am || void 0 === Am ? void 0 : Am.unlocked) && void 0 !== Um ? Um : [], hm = xm.tiers[xm.tiers.length - 1], bm = null !== Am && Fm.every(Boolean), am = Math.min((0, KR.c)(xm.tiers, Pm), xm.tiers.length - 1);
      return (0, AH.jsxs)(RU.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, AH.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, AH.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Bm("seasonPass:giftingYourGifts")
          }), bm && Dm && (0, AH.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Bm("seasonPass:giftingAllUnlocked")
          }), !Dm && (0, AH.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Bm("seasonPass:seasonOver")
          })]
        }), null !== Am && (0, AH.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Bm("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": hm.superGems,
          "aria-valuenow": Math.min(Pm, hm.superGems),
          "aria-valuetext": Bm("seasonPass:giftingTotalA11y", {
            superGems: Pm.toLocaleString()
          })
        }), (0, AH.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: xm.tiers.map(((mm, Hm) => {
            const Um = kR(mm.pack),
              Lm = (0, hR.c)(xm.tiers, Hm, Pm);
            return (0, AH.jsxs)(dm.Fragment, {
              children: [(0, AH.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, AH.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Lm + "%"
                  }
                }), null !== Am && Hm === am && (0, AH.jsx)(RU.d, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Lm
                  },
                  children: (0, AH.jsx)(tU.d, {
                    amount: Pm
                  })
                })]
              }), (0, AH.jsxs)("button", {
                type: "button",
                className: aU()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Fm[Hm]
                }),
                onClick: () => {
                  IR(lR(mm, Hm, Am), Dm)
                },
                children: [(0, AH.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, AH.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Bm("seasonPass:previewTier", {
                      tier: Hm + 1
                    })
                  }), null !== Um.previewUrl && (0, AH.jsx)("img", {
                    src: Um.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Fm[Hm] && (0, AH.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Bm("seasonPass:giftingUnlocked"),
                    children: (0, AH.jsx)(Ym.d, {
                      name: "check"
                    })
                  })]
                }), (0, AH.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Um.name
                }), (0, AH.jsx)(tU.d, {
                  className: "SeasonGiftingRoadAmount",
                  amount: mm.superGems
                })]
              })]
            }, mm.pack)
          }))
        })]
      })
    }

    function CR(mm) {
      let {
        message: Hm,
        onRetry: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return (0, AH.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, AH.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: Hm
        }), (0, AH.jsx)(wm.d, {
          className: "SeasonPassScreenRetry",
          onClick: Um,
          children: dm("seasonPass:retry")
        })]
      })
    }
    var nR = Um(7784);

    function oR(mm) {
      let {
        seasonId: Hm,
        config: Um,
        accruing: dm,
        endsAtMs: xm
      } = mm;
      const {
        t: Dm
      } = (0, Lm.I)(), {
        state: Bm,
        retry: Pm
      } = (0, nR.b)(Hm, !0), Fm = (0, Am.e)().userContext.getOwnedCosmeticPacks(), hm = "loaded" === Bm.status ? {
        superGems: Bm.leaderboard.own.superGems,
        unlocked: (0, hR.f)(Um.tiers, Bm.leaderboard.own.superGems, Fm),
        topPacksOwned: Um.topPacks.map((mm => {
          let {
            pack: Hm
          } = mm;
          return Fm.includes(Hm)
        }))
      } : null;
      return (0, AH.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, AH.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Bm.status && (0, AH.jsxs)(AH.Fragment, {
            children: [(0, AH.jsx)(ZR, {
              config: Um,
              own: null,
              accruing: dm
            }), (0, AH.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, AH.jsx)(HH.e, {})
            })]
          }), "error" === Bm.status && (0, AH.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, AH.jsx)(CR, {
              message: Dm("seasonPass:errorLoadGifting"),
              onRetry: Pm
            })
          }), "loaded" === Bm.status && null !== hm && (0, AH.jsxs)(AH.Fragment, {
            children: [(0, AH.jsx)(ZR, {
              config: Um,
              own: hm,
              accruing: dm
            }), (0, AH.jsx)(cR, {
              leaderboard: Bm.leaderboard,
              config: Um,
              accruing: dm
            })]
          })]
        }), (0, AH.jsx)(pR, {
          config: Um,
          own: hm,
          accruing: dm,
          endsAtMs: xm
        })]
      })
    }
    var zR = Um(11155);

    function JR(mm) {
      let {
        show: Hm
      } = mm;
      const {
        keys: Um,
        shownKey: dm
      } = HR(Hm);
      return (0, AH.jsx)(AH.Fragment, {
        children: Um.map((mm => (0, AH.jsx)(uR, {
          show: mm === dm
        }, mm)))
      })
    }

    function uR(mm) {
      let {
        show: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), xm = (0, ED.k)();
      (0, dm.useEffect)((() => Hm ? Vk.f : void 0), [Hm]);
      const [Dm, Bm] = (0, Zk.i)(Hm, (mm => {
        (0, Jm.reportAnalyticsClick)({
          id: "season_pass.open",
          value: mm
        })
      })), {
        userContext: Pm
      } = (0, Am.e)(), Fm = "loaded" === xm.status ? xm.view : "noSeason" === xm.status ? null : function(mm) {
        var Hm;
        let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const dm = (0, zk.L)(Um),
          xm = (0, nk.k)(dm);
        if (null === xm) return null;
        if ((null === (Hm = Jk) || void 0 === Hm ? void 0 : Hm.config) !== xm || Jk.state.hasHyperRank !== mm || uk !== (0, zk.h)()) {
          uk = (0, zk.h)();
          const Hm = {
            seasonId: xm.seasonId,
            seasonNumber: xm.seasonNumber,
            xp: 0,
            endsInMs: xm.endsAtMs - dm,
            claimEndsInMs: xm.endsAtMs + xm.claimGraceMs - dm,
            hasHyperRank: mm,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          Jk = {
            ...(0, Ck.f)(xm, Hm, Um),
            claimable: [],
            placeholder: !0
          }
        }
        return Jk
      }(Pm.getPlayerRanks().includes("hyper"));
      return (0, AH.jsxs)(Gm.d, {
        className: "SeasonPassScreen",
        style: Hm ? void 0 : mR,
        bleed: !0,
        children: [null === Fm && "loading" === xm.status && (0, AH.jsx)(HH.e, {}), null === Fm && "error" === xm.status && (0, AH.jsx)(TR, {}), "noSeason" === xm.status && (0, AH.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, AH.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Ab.g)(Um)
          })
        }), null !== Fm && (0, AH.jsx)(SR, {
          show: Hm,
          view: Fm,
          claimingKeys: "loaded" === xm.status ? xm.claimingKeys : eR,
          loadFailed: "error" === xm.status,
          tab: Dm,
          onTabChange: Bm
        })]
      })
    }

    function TR() {
      const {
        t: mm
      } = (0, Lm.I)();
      return (0, AH.jsx)(CR, {
        message: mm("seasonPass:errorLoad"),
        onRetry: () => {
          ED.c.retry()
        }
      })
    }
    const eR = new Set;

    function SR(mm) {
      let {
        show: Hm,
        view: Um,
        claimingKeys: xm,
        loadFailed: Am,
        tab: Dm,
        onTabChange: Bm
      } = mm;
      const {
        t: Pm
      } = (0, Lm.I)(), Fm = Um.config.gifting, hm = null !== Fm && "gifting" === Dm, bm = (0, Ck.h)(Um), am = xm.size > 0, km = (0, FR.x)(), Rm = (0, dm.useRef)({
        view: Um,
        itemsEnabled: km
      });
      Rm.current = {
        view: Um,
        itemsEnabled: km
      };
      const lm = (0, dm.useCallback)((mm => {
          const {
            view: Hm,
            itemsEnabled: Um
          } = Rm.current, dm = (0, jk.f)(Hm.config, mm);
          null !== dm && (0, Ck.p)(dm, Hm, Um) ? (0, Vk.k)(dm, mm) : function(mm) {
            ED.c.claim(mm).catch((mm => {
              console.error("Failed to claim season pass reward", mm)
            }))
          }(mm)
        }), []),
        {
          body: Im,
          pageTabs: Nm
        } = (0, dm.useContext)(fm.f);
      (0, zR.h)(Im, Hm && null !== Fm && Nm, (mm => {
        Bm(1 === mm ? "gifting" : "pass")
      }));
      const {
        keys: sm,
        shownKey: pm
      } = HR(!hm && !Am);
      return (0, AH.jsxs)("div", {
        className: aU()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: hm,
          SeasonPassScreenPlaceholder: Um.placeholder
        }),
        children: [(0, AH.jsx)(gk, {
          view: Um,
          claiming: am
        }), Hm && null !== Fm && !Nm && (0, AH.jsx)(DF.c, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: Pm("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: Pm("seasonPass:giftingTab")
          }],
          value: Dm,
          ariaLabel: Pm("seasonPass:title"),
          onChange: Bm,
          swipeable: !0
        }), hm && (0, AH.jsx)(oR, {
          seasonId: Um.state.seasonId,
          config: Fm,
          accruing: (0, Ck.o)(Um),
          endsAtMs: Um.config.endsAtMs
        }, Um.state.seasonId), !hm && Am && (0, AH.jsx)(TR, {}), sm.map((mm => {
          const Am = !Hm || mm !== pm;
          return (0, AH.jsxs)(dm.Fragment, {
            children: [(0, AH.jsx)(xR, {
              view: Um,
              claimingKeys: xm,
              hyperWaitingCount: bm,
              onClaim: lm,
              hidden: Am
            }), (0, AH.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: Am ? mR : void 0,
              children: [(0, AH.jsx)(rk, {
                count: Um.claimable.length,
                claiming: am
              }), (0, AH.jsx)(Wk.d, {
                waitingCount: bm,
                hasHyperRank: Um.state.hasHyperRank,
                accruing: (0, Ck.o)(Um)
              })]
            })]
          }, mm)
        }))]
      })
    }
    var rR = Um(5348);

    function gR() {
      return (0, AH.jsx)(rR.h, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var yR = Um(1556);

    function ER(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Um => (0, AH.jsxs)(AH.Fragment, {
        children: [(0, AH.jsx)("span", {
          className: Um,
          children: mm
        }), Hm]
      })
    }

    function VR(mm) {
      return (0, Rm.w)((0, Rm.J)(mm))
    }

    function WR() {
      const {
        t: mm
      } = (0, Lm.I)(), {
        gameState: Hm
      } = (0, am.l)(["gameState"]), Um = (0, ED.l)(), dm = EF(), xm = !!(0, Bm.n)("canCustomiseChar"), Am = (0, OF.c)(), Dm = "inGame" === Hm, Fm = mm => () => {
        km.d.openPage(mm)
      }, hm = [{
        key: VR(Im.q.SETTINGS),
        page: Im.q.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: mm("general:settings"),
        name: ER(mm("general:settings")),
        open: Fm(Im.q.SETTINGS),
        Shown: null
      }];
      if (Dm && !xm || hm.push({
          key: VR(Im.q.CUSTOMISATION),
          page: Im.q.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: mm("general:customize"),
          name: ER(mm("general:customize")),
          open: Fm(Im.q.CUSTOMISATION),
          Shown: null
        }), Pm.featureFlags.useSocialFeatures && hm.push({
          key: VR(Im.q.SOCIAL),
          page: Im.q.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: mm("socialBar:social"),
          name: ER(mm("socialBar:social"), (0, AH.jsx)(Lh.c, {})),
          open: () => {
            (0, Jm.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), km.d.openPage(Im.q.SOCIAL)
          },
          Shown: null
        }), Um) {
        const Hm = null !== Um.gifting;
        hm.push({
          key: VR(Im.q.SEASON_PASS),
          page: Im.q.SEASON_PASS,
          seasonPassTab: Hm ? "pass" : null,
          icon: "ticket-perforated",
          title: mm("seasonPass:title"),
          name: ER(mm("seasonPass:title")),
          open: () => {
            (0, Zk.e)("menuTab")
          },
          Shown: null
        }), Hm && hm.push({
          key: `${VR(Im.q.SEASON_PASS)}_gifting`,
          page: Im.q.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: mm("seasonPass:giftingTab"),
          name: ER(mm("seasonPass:giftingTab")),
          open: () => {
            (0, Zk.e)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (aF) {
        const {
          Label: mm,
          Shown: Hm
        } = aF;
        hm.push({
          key: VR(Im.E),
          page: Im.E,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: Hm => (0, AH.jsx)(mm, {
            nameClassName: Hm
          }),
          open: Fm(Im.E),
          Shown: Hm
        })
      }
      return dm.shown && hm.push({
        key: VR(Im.q.COSMETIC_SHOP),
        page: Im.q.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: mm("store:title"),
        name: ER(mm("store:title"), (0, AH.jsx)(VF, {
          badge: dm.badge
        })),
        open: Fm(Im.q.COSMETIC_SHOP),
        Shown: null
      }), Am && hm.push({
        key: VR(Im.q.LOBBY_LEADERBOARD),
        page: Im.q.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: WF.n.icon,
        title: mm("general:lobby"),
        name: ER(mm("general:lobby")),
        open: WF.n.open,
        Shown: null
      }), hm
    }

    function OR(mm) {
      let {
        entry: Hm,
        children: Um
      } = mm;
      const {
        Shown: dm
      } = Hm;
      return null === dm ? (0, AH.jsx)(AH.Fragment, {
        children: Um
      }) : (0, AH.jsx)(dm, {
        children: Um
      })
    }

    function fR(mm, Hm, Um) {
      return mm.page === Hm && (null === mm.seasonPassTab || mm.seasonPassTab === Um)
    }
    var GR = Um(1373);
    const wR = ["full", "named", "compact", "icons"];

    function YR(mm) {
      var Hm;
      let {
        entry: Um,
        open: dm,
        joined: xm,
        inGame: Am
      } = mm;
      const Dm = {
          ...Am ? {
            role: "button"
          } : (0, wm.gb)({
            focusOnClick: !1
          }),
          ...yR.c
        },
        Bm = (0, lL.e)((mm => {
          (0, wm.ab)(mm.currentTarget), dm || Um.open()
        }), "pointerup");
      return (0, AH.jsxs)("div", {
        ...Dm,
        ...(0, Jm.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: Um.key
        }, dm),
        onPointerDown: mm => {
          Dm.onPointerDown(mm), Bm.onPointerDown(mm)
        },
        onPointerUp: mm => {
          Dm.onPointerUp(mm), Bm.onPointerUp(mm)
        },
        onClick: Bm.onClick,
        title: null !== (Hm = Um.title) && void 0 !== Hm ? Hm : void 0,
        "aria-current": dm ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": dm ? "true" : void 0,
        className: aU()("MenuPageTab", {
          MenuPageTabOpen: dm,
          MenuPageTabJoined: xm
        }),
        children: [(0, AH.jsx)(Ym.d, {
          name: Um.icon,
          fixedWidth: !0
        }), Um.name("MenuPageTabName")]
      })
    }

    function iR(mm) {
      let {
        page: Hm
      } = mm;
      const {
        t: Um
      } = (0, Lm.I)(), {
        gameState: xm
      } = (0, am.l)(["gameState"]), Am = WR(), Dm = (0, Zk.j)(), [Bm, Pm] = (0, dm.useState)(null), [Fm, hm] = (0, dm.useState)(null);
      ! function(mm, Hm) {
        (0, dm.useLayoutEffect)((() => {
          if (!mm || !Hm) return;
          const Um = mm.parentElement,
            dm = () => Hm.offsetWidth <= mm.clientWidth + 1,
            xm = new ResizeObserver((() => {
              var mm;
              if ((0, GR.t)(window.innerWidth, window.innerHeight)) return void(Um.dataset.pageTabs = "dropdown");
              let Hm = wR.indexOf(null !== (mm = Um.dataset.pageTabs) && void 0 !== mm ? mm : "");
              if (-1 === Hm && (Hm = void 0 === Um.dataset.pageTabs ? 0 : wR.length - 1, Um.dataset.pageTabs = wR[Hm]), dm()) {
                for (; Hm > 0; Hm--)
                  if (Um.dataset.pageTabs = wR[Hm - 1], !dm()) return void(Um.dataset.pageTabs = wR[Hm])
              } else {
                for (Hm++; Hm < wR.length; Hm++)
                  if (Um.dataset.pageTabs = wR[Hm], dm()) return;
                Um.dataset.pageTabs = "dropdown"
              }
            }));
          xm.observe(Um), xm.observe(mm), xm.observe(Hm);
          for (const Hm of Um.children)
            if (Hm !== mm) {
              xm.observe(Hm);
              for (const mm of Hm.children) xm.observe(mm)
            } return () => {
            xm.disconnect(), delete Um.dataset.pageTabs
          }
        }), [mm, Hm])
      }(Bm, Fm);
      const bm = "inGame" === xm;
      return (0, AH.jsx)("div", {
        ref: Pm,
        className: "MenuPageTabs",
        children: (0, AH.jsx)("div", {
          ref: hm,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": Um("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: Am.map(((mm, Um) => (0, AH.jsx)(OR, {
            entry: mm,
            children: (0, AH.jsx)(YR, {
              entry: mm,
              open: fR(mm, Hm, Dm),
              joined: Um > 0 && Am[Um - 1].page === mm.page,
              inGame: bm
            })
          }, mm.key)))
        })
      })
    }
    var ml = Um(2179);

    function Hl(mm) {
      let {
        entryKey: Hm,
        onCount: Um
      } = mm;
      return (0, dm.useEffect)((() => (Um(Hm, 1), () => {
        Um(Hm, -1)
      })), [Hm, Um]), null
    }

    function Ul(mm) {
      let {
        entry: Hm,
        onTouchPick: Um
      } = mm;
      const dm = (0, lL.e)((() => {
        Um(Hm)
      }), "pointerup");
      return (0, AH.jsxs)("div", {
        ...yR.c,
        onPointerDown: mm => {
          yR.c.onPointerDown(mm), dm.onPointerDown(mm)
        },
        onPointerUp: mm => {
          yR.c.onPointerUp(mm), dm.onPointerUp(mm)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, AH.jsx)(Ym.d, {
          name: Hm.icon,
          fixedWidth: !0
        }), Hm.name("MenuPageTabsDropdownRowName")]
      })
    }

    function dl(mm) {
      var Hm, Um;
      let {
        page: xm
      } = mm;
      const {
        t: Am
      } = (0, Lm.I)(), {
        gameState: Dm
      } = (0, am.l)(["gameState"]), Bm = WR(), Pm = (0, Zk.j)(), Fm = (0, dm.useRef)(null), [hm, bm] = (0, dm.useState)((() => new Map)), km = (0, dm.useCallback)(((mm, Hm) => {
        bm((Um => {
          var dm;
          return new Map(Um).set(mm, (null !== (dm = Um.get(mm)) && void 0 !== dm ? dm : 0) + Hm)
        }))
      }), []);
      (0, dm.useEffect)((() => {
        const mm = Fm.current;
        return (0, ml.b)((() => (0, ml.q)() && (0, Bd.h)(mm)))
      }), []), (0, dm.useEffect)((() => {
        const mm = Fm.current,
          Hm = new ResizeObserver((Hm => {
            let [Um] = Hm;
            0 === Um.contentRect.height && (0, Bd.h)(mm)
          }));
        return Hm.observe(mm), () => {
          Hm.disconnect()
        }
      }), []);
      const Rm = Bm.filter((mm => null !== mm.Shown)),
        lm = Bm.filter((mm => {
          var Hm;
          return null === mm.Shown || (null !== (Hm = hm.get(mm.key)) && void 0 !== Hm ? Hm : 0) > 0
        })),
        Im = Bm.find((mm => fR(mm, xm, Pm))),
        Nm = mm => {
          mm !== Im && ((0, Jm.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: mm.key
          }), mm.open())
        },
        sm = mm => {
          (0, Bd.h)(Fm.current), Nm(mm)
        };
      return (0, AH.jsxs)("div", {
        ref: Fm,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: mm => {
          (0, wm.ab)(mm.currentTarget)
        },
        children: [Rm.map((mm => (0, AH.jsx)(OR, {
          entry: mm,
          children: (0, AH.jsx)(Hl, {
            entryKey: mm.key,
            onCount: km
          })
        }, mm.key))), (0, AH.jsx)(Bd.d, {
          options: lm.map((mm => ({
            value: mm.key,
            label: (0, AH.jsx)(Ul, {
              entry: mm,
              onTouchPick: sm
            })
          }))),
          value: null !== (Hm = null === Im || void 0 === Im ? void 0 : Im.key) && void 0 !== Hm ? Hm : "",
          label: (0, AH.jsxs)(AH.Fragment, {
            children: [(0, AH.jsx)(Ym.d, {
              name: null !== (Um = null === Im || void 0 === Im ? void 0 : Im.icon) && void 0 !== Um ? Um : "layer-group",
              fixedWidth: !0
            }), (0, AH.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === Im || void 0 === Im ? void 0 : Im.name("MenuPageTabsDropdownName"), void 0 === Im && (0, AH.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: Am("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== Dm,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: mm => {
            const Hm = lm.find((Hm => Hm.key === mm.value));
            Nm(Hm)
          }
        })]
      })
    }
    var xl = Um(40236),
      Al = Um(4824),
      Dl = Um(40244),
      Bl = Um(40253),
      Pl = Um(40256),
      Ll = Um(1344);
    const Fl = (0, dm.lazy)((() => Promise.all([Um.e(148), Um.e(269), Um.e(270), Um.e(150)]).then((() => Um(43273))).then((mm => ({
      default: mm.CodeEditor
    })))));

    function hl() {
      km.d.openPage(Im.q.WORLD_CODE)
    }

    function bl() {
      null === km.d.topDialog() ? km.d.close() : km.d.closePage(Im.q.WORLD_CODE)
    }
    const al = (0, dm.memo)((function(mm) {
        let {
          show: Hm
        } = mm;
        const {
          gameState: Um
        } = (0, am.l)(["gameState"]);
        return "inGame" === Um && (0, AH.jsx)(dm.Suspense, {
          fallback: null,
          children: (0, AH.jsx)(Fl, {
            show: Hm,
            onOpen: hl,
            onClose: bl,
            isLobbyCode: !0
          })
        })
      })),
      kl = (0, hF.d)() ? (0, dm.lazy)((() => Promise.all([Um.e(319), Um.e(314), Um.e(317), Um.e(321), Um.e(352), Um.e(353)]).then((() => Um(45378))))) : null,
      Rl = (0, dm.memo)((function() {
        const {
          t: mm
        } = (0, Lm.I)(), {
          gameState: Hm,
          crosshairGameView: Um,
          everythingMenuOverLoadingScreen: Dm,
          worldPanelHud: Bm
        } = (0, am.l)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), Fm = (0, xl.b)("legacyNavigationBar"), hm = (0, km.n)(), bm = (0, Ll.d)(hm), lm = (0, Rm.F)(bm), Nm = (0, Rm.s)(bm), pm = (0, Rm.r)(hm), Mm = (0, Rm.i)(hm), Km = "inGame" === Hm, Qm = (0, UU.usePurchasesAllowed)(), [qm, cm] = (0, dm.useState)(null), Xm = (0, dm.useRef)(null), tm = (0, Rm.n)(hm, Im.q.CUSTOMISATION);
        (0, dm.useEffect)((() => {
          tm && (0, Jm.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, Al.h)()
          })
        }), [tm]), (0, dm.useEffect)((() => {
          !Mm && am.d.get("everythingMenuOverLoadingScreen") && am.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Mm]);
        const jm = lm === Im.q.SHOP,
          Zm = (0, dm.useRef)(null),
          Cm = (0, dm.useCallback)((() => null !== Zm.current && (0, fa.i)(Zm.current)), []);
        (0, dm.useEffect)((() => km.d.registerStepBack(Cm)), [Cm]);
        const nm = Mm && !Um && null === (0, Rm.Q)(hm),
          om = function(mm) {
            const {
              userContext: Hm
            } = (0, Am.e)(), Um = jF("menuAdForRanks", Hm !== LH.NULL_USER_CONTEXT ? (0, wa.g)(Hm.getPlayerRanks()) : null, !0), dm = !(0, Pm.isMobileApp)() && (0, Ya.k)() && Um;
            return {
              shown: CF(mm, dm) && mm,
              mountsAd: dm
            }
          }(nm && lm !== Im.q.COSMETIC_SHOP && lm !== Im.q.WORLD_CODE),
          zm = !Km,
          um = nm && zm;
        let Tm = zm || lm === Im.E ? "1" : "0.85";
        null !== Bm && (Tm = "0"), (0, dm.useLayoutEffect)((() => {
          if (um) return am.d.set({
            menuCoversPage: !0
          }), () => {
            am.d.set({
              menuCoversPage: !1
            })
          }
        }), [um]), (0, Bl.c)("EverythingMenuShown", nm), (0, Bl.c)("EverythingMenuCoversPage", um);
        const em = (0, dm.useRef)(null),
          Sm = nm && Km;
        (0, Dl.g)(em, Sm && Nm, ".PauseMenuLeave", "leave"), (0, Dl.g)(em, Sm, ".EverythingMenuBody", "menu");
        const rm = null !== lm && !jm,
          gm = rm && lm !== Im.q.WORLD_CODE && Fm,
          [ym, Em] = (0, dm.useState)(null),
          [Vm, Wm] = (0, dm.useState)(null),
          Om = (0, dm.useMemo)((() => ({
            page: ym,
            tabs: Vm,
            body: Zm,
            pageTabs: gm
          })), [ym, Vm, gm]),
          [Gm, Ym] = (0, dm.useState)(0),
          mH = Gm > 0;
        (0, Dl.g)(em, Sm && rm, mH ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const HH = (0, AH.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: Wm
          }),
          UH = (0, AH.jsx)("div", {
            className: aU()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== qm,
              EverythingMenuCloseButtonInBar: rm
            }),
            "data-click-sound": "on",
            onClick: () => {
              km.d.closeTop()
            },
            children: (0, AH.jsx)(wm.f, {
              className: "EverythingMenuCloseButton",
              padBack: null === qm
            })
          });
        return (0, AH.jsx)(fD.b, {
          showing: Mm,
          globallyUniqueKey: oA.d,
          alwaysMountChildren: !0,
          keepsMovement: jm,
          doGameplayStartStopOnShow: Km && lm !== Im.q.WORLD_CODE,
          children: (0, AH.jsx)(wD.b, {
            className: aU()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Dm,
              EverythingMenuWorldTouchControl: "touchControls" === Bm
            }),
            show: nm,
            children: (0, AH.jsx)(GD.d, {
              close: () => {
                km.d.back()
              },
              escDoesExit: lm !== Im.q.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== qm ? TL : void 0,
              closeOnPressBackground: SL,
              children: (0, AH.jsxs)("div", {
                className: aU()("EverythingMenu", {
                  EverythingMenuWithBar: rm && !mH,
                  EverythingMenuWithAd: om.shown
                }),
                ref: em,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": Tm
                },
                children: [(null !== lm && !rm || Nm && !Km) && null === qm && UH, null !== lm && null !== qm && (0, xm.createPortal)(UH, qm), (0, AH.jsx)("div", {
                  ref: Zm,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, AH.jsx)(fm.f.Provider, {
                    value: Om,
                    children: (0, AH.jsxs)(fm.b.Provider, {
                      value: Ym,
                      children: [(pm || Km) && (0, AH.jsx)(bh, {
                        open: pm,
                        show: Nm
                      }), (0, AH.jsx)(TD, {
                        show: lm === Im.q.SETTINGS
                      }), (0, AH.jsx)(OD, {
                        show: lm === Im.q.CUSTOMISATION
                      }), (0, AH.jsx)(PL.Provider, {
                        value: cm,
                        children: (0, AH.jsx)(dm.Suspense, {
                          fallback: null,
                          children: (0, AH.jsx)(iL, {
                            show: jm
                          })
                        })
                      }), (0, AH.jsx)(LF, {
                        show: lm === Im.q.LOBBY_LEADERBOARD
                      }), Qm && (0, AH.jsx)(Oa, {
                        show: lm === Im.q.COSMETIC_SHOP
                      }), !Qm && (0, AH.jsx)(Xa, {
                        show: lm === Im.q.COSMETIC_SHOP
                      }), (0, AH.jsx)(Xk, {
                        show: lm === Im.q.SOCIAL
                      }), (0, AH.jsx)(JR, {
                        show: lm === Im.q.SEASON_PASS
                      }), (0, AH.jsx)(al, {
                        show: lm === Im.q.WORLD_CODE
                      }), kl && lm === Im.E && (0, AH.jsx)(dm.Suspense, {
                        fallback: (0, AH.jsx)(im.b, {}),
                        children: (0, AH.jsx)(kl, {})
                      })]
                    })
                  })
                }), rm && (0, AH.jsxs)("div", {
                  className: aU()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: mH,
                    EverythingMenuBarWithPageTabs: gm
                  }),
                  "data-taps-while-playing": "touchControls" === Bm ? "" : void 0,
                  children: [(0, AH.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!mH && (0, AH.jsx)(RF.i, {
                      place: "bar"
                    }), gm && (0, AH.jsx)(dl, {
                      page: lm
                    }), gm && HH, (0, AH.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: Em
                    })]
                  }), !gm && HH, gm && (0, AH.jsx)(iR, {
                    page: lm
                  }), (0, AH.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!Km && (0, sm.isDiscordClient)() && (0, AH.jsx)(wm.N, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, yU.r)()
                      },
                      children: mm("settingsMenu:exitGame")
                    }), Qm && (0, AH.jsx)(gR, {}), null === qm && UH]
                  })]
                }), (0, AH.jsx)(dm.Suspense, {
                  fallback: null,
                  children: (0, AH.jsx)(Pl.c, {})
                }), (om.mountsAd || om.shown) && (0, AH.jsx)(wD.b, {
                  ref: Xm,
                  className: aU()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: jm
                  }),
                  show: om.shown,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: om.mountsAd && (0, AH.jsx)(Ga.e, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Xm
                    },
                    showing: om.shown,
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
  40154: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm,
      d: () => Fm
    });
    const dm = Um.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      xm = Um.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      Am = Um.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      Dm = Um.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      Bm = Um.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Pm = new Map([
        [2100, dm],
        [5250, Am],
        [11e3, Dm],
        [22e3, Bm]
      ]);

    function Lm(mm) {
      return Pm.get(mm)
    }
    const Fm = xm
  },
  40190: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      d: () => Im
    });
    Um(40192);
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(1544),
      Pm = Um(1946),
      Lm = Um(5346),
      Fm = Um(1844),
      hm = Um(4911),
      bm = Um(5708),
      am = Um(4058),
      km = Um(1361);

    function Rm(mm) {
      let {
        endsAt: Hm,
        className: Um,
        children: dm
      } = mm;
      return (0, km.jsxs)(Bm.d, {
        level: 2,
        as: "span",
        className: Am()("NewPlayerDealClock", Um),
        children: [(0, km.jsx)(Fm.d, {
          name: "hourglass"
        }), (0, km.jsx)(Lm.i, {
          toTime: Hm
        }), dm]
      })
    }

    function lm(mm) {
      let {
        offered: Hm,
        needsLogin: Um,
        busy: dm,
        highlight: xm,
        lit: Lm,
        onBuy: Fm
      } = mm;
      const {
        t: Rm
      } = (0, Dm.I)(), {
        pack: lm
      } = Hm, Im = (0, bm.e)(Hm.package), Nm = Rm("newPlayerDeal:split", {
        usual: lm.usualGems.toLocaleString(),
        bonus: (lm.gems - lm.usualGems).toLocaleString()
      });
      return (0, km.jsxs)(Bm.d, {
        level: 2,
        className: Am()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: xm
        }),
        children: [(0, km.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Lm && (0, km.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, km.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, km.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, km.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, km.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, km.jsx)("img", {
            src: am.d[Hm.tier],
            alt: "",
            draggable: !1
          }), (0, km.jsx)(Bm.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Rm("newPlayerDeal:tag")
          })]
        }), (0, km.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, km.jsx)(hm.d, {
            className: "NewPlayerDealPackAmount",
            amount: lm.gems
          }), Lm && (0, km.jsx)(Bm.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Nm
          }), !Lm && (0, km.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Nm
          })]
        }), (0, km.jsx)(Pm.h, {
          className: "NewPlayerDealBuy",
          loading: dm,
          onClick: Fm,
          ariaLabel: Rm("newPlayerDeal:buyLabel", {
            amount: lm.gems.toLocaleString(),
            price: Im
          }),
          children: Rm(Um ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Im
          })
        })]
      })
    }

    function Im(mm) {
      let {
        view: Hm,
        needsLogin: Um,
        busy: xm,
        highlight: Pm,
        lit: Lm = !1,
        limitBelow: Fm = !0,
        onBuy: hm
      } = mm;
      const {
        t: bm
      } = (0, Dm.I)();
      return (0, km.jsxs)("div", {
        className: Am()("NewPlayerDealPacks", Hm.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Hm.packs.map(((mm, Hm) => (0, km.jsxs)(dm.Fragment, {
          children: [Hm > 0 && (0, km.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, km.jsx)("i", {})
          }), (0, km.jsx)(lm, {
            offered: mm,
            needsLogin: Um,
            busy: xm,
            highlight: Pm === mm.pack.packageId,
            lit: Lm,
            onBuy: () => {
              hm(mm)
            }
          })]
        }, mm.pack.packageId))), Fm && (0, km.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, km.jsx)(Bm.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: bm("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40197: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => tm,
      h: () => Zm,
      j: () => Xm
    });
    Um(40192);
    var dm = Um(5421),
      xm = Um(1972),
      Am = Um(5409),
      Dm = Um(5475),
      Bm = Um(5552),
      Pm = Um(5537),
      Lm = Um(5447),
      Fm = Um(1471),
      hm = Um(1814),
      bm = Um(1376),
      am = Um(1946),
      km = Um(1844),
      Rm = Um(4911),
      lm = Um(5352),
      Im = Um(5489),
      Nm = Um(5321),
      sm = Um(5325),
      pm = Um(5331),
      Mm = Um(1361);
    const Km = new Bm.c(Lm.getBillingClient, Lm.addPurchaseRecordListener);

    function Qm(mm, Hm) {
      return (null === mm || !(0, Nm.l)(mm)) && ((0, xm.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Hm.pack.packageId}`
      }), null !== mm && (0, Nm.r)(mm), (0, Im.r)() || tm(Hm.pack.gems), !0)
    }
    const qm = "newPlayerDeal";

    function cm(mm, Hm) {
      const Um = mm.packs[Hm];
      return void 0 === Um ? null : {
        pkg: Um.package,
        hostInput: (0, Pm.b)(qm, null)
      }
    }

    function Xm(mm, Hm) {
      const Um = null === (0, sm.k)() && !Hm;
      (0, Pm.i)(Um ? cm(mm, 0) : null), (0, Pm.i)(Um ? cm(mm, 1) : null)
    }

    function tm(mm) {
      hm.NotificationProvider.showCustomPopup({
        body: Hm => (0, Mm.jsx)(jm, {
          gems: mm,
          close: Hm
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function jm(mm) {
      let {
        gems: Hm,
        close: Um
      } = mm;
      const {
        t: dm
      } = (0, Fm.I)();
      return (0, Mm.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Mm.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Mm.jsx)(km.d, {
            name: "circle-check"
          }), (0, Mm.jsx)(Rm.d, {
            amount: Hm
          }), (0, Mm.jsx)("span", {
            children: dm("newPlayerDeal:added")
          })]
        }), (0, Mm.jsx)(am.h, {
          className: "NewPlayerDealAddedOk",
          onClick: Um,
          children: dm("general:ok")
        })]
      })
    }

    function Zm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Um
      } = (0, bm.e)(), xm = (mm, Um) => {
        Hm(), (0, Am.c)(mm, Um, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Bm,
        notice: Pm,
        buy: Fm
      } = (0, Dm.e)(xm), hm = (0, Lm.usePageBillingEligible)(Um), am = (0, sm.k)(), km = null === am ? !hm : am.guest && !Um.isLoggedIn();
      return {
        purchaseUnderWay: Bm,
        notice: Pm,
        needsLogin: km,
        buyPack: function(Hm, Am) {
          (0, Nm.z)("new_player_deal.buy", (0, pm.e)(Hm.arm, mm, Am.pack.packageId)), null === am ? Fm(function(mm) {
            return {
              sku: mm.pack.packageId,
              tier: mm.tier,
              amount: mm.pack.gems,
              bonusPercent: 0,
              package: mm.package
            }
          }(Am), null, qm, {
            followPending: !1
          }).then((mm => {
            ! function(mm, Hm, Um) {
              const xm = (0, Nm.d)(Hm);
              switch (mm.kind) {
                case "completed":
                  Qm(xm, Um);
                  break;
                case "pending":
                case "blocked":
                  Km.followForPage(mm.intentId, (() => {
                    lm.premiumCurrencyWalletStore.refresh(), Qm(xm, Um)
                  }));
                  break;
                case "unknownPackage":
                  (0, Nm.G)(Hm, null);
                  break;
                case "failed":
                  mm.errorKey === dm.d.newPlayerDealUnavailable && (0, Nm.G)(Hm, null)
              }
            }(mm, Um, Am)
          })) : km ? xm(Am.pack.packageId, null) : Qm((0, Nm.d)(Um), Am) && (0, Im.r)() && (0, Im.G)({
            amount: Am.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: Am.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40256: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Km,
      d: () => qm,
      g: () => Qm
    });
    var dm = Um(50),
      xm = Um(483),
      Am = Um(4965),
      Dm = Um(1544),
      Bm = Um(1946),
      Pm = Um(1844),
      Lm = Um(1471),
      Fm = Um(14),
      hm = Um(1336),
      bm = Um(40258),
      am = Um(10872),
      km = Um(40261);
    const Rm = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function lm(mm, Hm) {
      const Um = 0 === mm.kills ? null : Hm(1 === mm.kills && mm.finalKill ? "postMatch:potgFinalKill" : Rm[Math.min(mm.kills, Rm.length - 1)]);
      if (0 === mm.beds) return null !== Um && void 0 !== Um ? Um : "";
      if (null === Um) return 1 === mm.beds ? Hm("postMatch:potgBedBreak") : Hm("postMatch:potgBedBreaks", {
        count: String(mm.beds)
      });
      const dm = 1 === mm.beds ? Hm("postMatch:potgBedBreakJoined") : Hm("postMatch:potgBedBreaks", {
        count: String(mm.beds)
      });
      return Hm("postMatch:potgKillsAndBeds", {
        kills: Um,
        beds: dm
      })
    }
    var Im = Um(40264),
      Nm = Um(1361);
    let sm = null;
    const pm = new Set;

    function Mm() {
      const mm = Qm(),
        Hm = function() {
          const [mm, Hm] = (0, dm.useState)(sm);
          return (0, dm.useEffect)((() => {
            const mm = () => {
              Hm(sm)
            };
            return pm.add(mm), mm(), () => {
              pm.delete(mm)
            }
          }), []), mm
        }(),
        Um = (0, Im.f)(),
        xm = (0, bm.c)(),
        {
          isUiHidden: Am
        } = (0, Fm.l)(["isUiHidden"]);
      return null === mm || Hm === mm.key || Um || xm || Am ? null : mm
    }

    function Km() {
      const mm = Mm(),
        Hm = function() {
          const {
            isTouchScreen: mm,
            menuStack: Hm
          } = (0, Fm.l)(["isTouchScreen", "menuStack"]);
          return !mm && (0, hm.i)(Hm) && !(0, hm.n)(Hm, xm.q.SHOP) && !(0, hm.n)(Hm, xm.q.WORLD_CODE)
        }(),
        {
          crosshairGameView: Um
        } = (0, Fm.l)(["crosshairGameView"]);
      return null === mm || !Hm || Um ? null : (0, Nm.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Nm.jsx)(qm, {
          offer: mm,
          close: () => {
            ! function(mm) {
              sm = mm;
              for (const Hm of pm) Hm()
            }(mm.key)
          }
        })
      })
    }

    function Qm() {
      const mm = (0, Am.n)("matchReplay");
      return null !== mm && (0, am.f)(mm.key) ? null : mm
    }

    function qm(mm) {
      let {
        offer: Hm,
        close: Um
      } = mm;
      const {
        t: dm
      } = (0, Lm.I)();
      return (0, Nm.jsxs)(Dm.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== Hm.play && (0, Nm.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Nm.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: dm("postMatch:playOfTheGame", {
              name: Hm.play.name
            })
          }), (0, Nm.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: lm(Hm.play, dm)
          })]
        }), (0, Nm.jsxs)(Bm.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var mm, Um;
            (0, am.i)(Hm.key, null !== (mm = null === (Um = Hm.play) || void 0 === Um ? void 0 : Um.playerEntityId) && void 0 !== mm ? mm : null).catch(km.i)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Nm.jsx)(Pm.d, {
            name: "play"
          }), " ", null !== Hm.play ? dm("postMatch:watch") : dm("postMatch:watchMatch")]
        }), void 0 !== Um && (0, Nm.jsx)(Bm.f, {
          className: "MatchReplayCardClose",
          onClick: Um,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39730: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => am
    });
    var dm = Um(50),
      xm = Um(1533),
      Am = Um(1471),
      Dm = Um(92),
      Bm = Um(39733),
      Pm = Um(1376),
      Lm = Um(1946),
      Fm = Um(2317),
      hm = Um(1844),
      bm = Um(1361);

    function am(mm) {
      var Hm;
      let {
        onRenamed: Um,
        passEscape: am = !1,
        autoFocus: km = !1
      } = mm;
      const {
        t: Rm
      } = (0, Am.I)(), {
        userContext: lm
      } = (0, Pm.e)(), [Im, Nm] = (0, dm.useState)(null !== (Hm = lm.getPlayerName()) && void 0 !== Hm ? Hm : ""), [sm, pm] = (0, dm.useState)(null), [Mm, Km] = (0, dm.useState)(!1), Qm = (0, dm.useRef)(null), qm = (0, dm.useRef)(Um);
      qm.current = Um;
      const cm = (0, dm.useRef)(!0);

      function Xm(mm) {
        mm !== Im && ((0, xm.m)(mm) ? (mm = (0, xm.p)(mm), pm(Rm("homePage:nameCharacters"))) : pm(null), Qm.current && (Qm.current.value = mm), Nm(mm))
      }
      return (0, dm.useEffect)((() => (cm.current = !0, () => {
        cm.current = !1
      })), []), (0, dm.useEffect)((() => {
        var mm;
        Nm(null !== (mm = lm.getPlayerName()) && void 0 !== mm ? mm : "")
      }), [lm]), (0, dm.useEffect)((() => {
        const mm = Qm.current;
        km && mm && (mm.focus(), mm.setSelectionRange(mm.value.length, mm.value.length))
      }), []), (0, bm.jsxs)(bm.Fragment, {
        children: [(0, bm.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, bm.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [Dm.featureFlags.canChangeName && (0, bm.jsx)(Fm.b, {
              className: "EnterName",
              placeholderText: Rm("homePage:enterName"),
              maxLength: xm.h,
              defaultValue: Im,
              onValueChange: mm => {
                Xm(mm)
              },
              forcedText: Mm || !Dm.featureFlags.canChangeName ? Im : null,
              blurOnEnter: !0,
              passEscape: am,
              domRef: Qm
            }), (0, bm.jsx)(Lm.d, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Xm((0, xm.f)())
              },
              children: (0, bm.jsx)(hm.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !Dm.featureFlags.canChangeName && (0, bm.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, xm.c)(Im, !Dm.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, bm.jsx)(Lm.d, {
            className: "ChooseNameButton",
            disabled: Mm || Im === lm.getPlayerName(),
            onClick: () => {
              Im.length < xm.i ? pm(Rm("homePage:changeNameMinLengthError", {
                length: xm.i
              })) : Im.length > xm.h ? pm(Rm("homePage:changeNameMaxLengthError", {
                length: xm.h
              })) : (Km(!0), pm(null), (0, Bm.j)(lm, Im).then((mm => {
                var Hm;
                "changed" === mm.outcome && (null === (Hm = qm.current) || void 0 === Hm || Hm.call(qm, mm.name));
                cm.current && (Km(!1), "taken" === mm.outcome ? pm(Rm("homePage:nameTaken")) : "refused" === mm.outcome ? pm(mm.message) : "failed" === mm.outcome && pm(Rm((0, Bm.h)(mm.failure))))
              })))
            },
            children: Rm("general:choose")
          })]
        }), sm && (0, bm.jsx)("div", {
          className: "ChooseAccNameError",
          children: sm
        })]
      })
    }
  },
  40041: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => bm
    });
    var dm = Um(1544),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1972),
      Bm = Um(1968),
      Pm = Um(2923),
      Lm = Um(2660),
      Fm = Um(1361);

    function hm(mm) {
      return Array.isArray(mm) ? mm.map((mm => "object" === typeof mm && "style" in mm && mm.style ? {
        ...mm,
        style: {
          ...mm.style,
          colour: void 0,
          color: void 0
        }
      } : mm)) : mm
    }

    function bm(mm) {
      var Hm, Um;
      let {
        title: xm,
        buttonText: bm,
        onClick: am,
        analyticsClick: km,
        touchPressOn: Rm,
        compact: lm = !1
      } = mm;
      return (0, Fm.jsxs)(dm.d, {
        level: 2,
        className: Am()("ShopHyperOffer", {
          Compact: lm
        }),
        "data-pad-focusable": !0,
        ...(0, Dm.getAnalyticsClickAttributes)(km),
        ...Rm ? (0, Bm.e)(am, Rm) : {
          onClick: am
        },
        children: [(0, Fm.jsx)(Pm.b, {
          className: "ShopHyperOfferLogo"
        }), (0, Fm.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Fm.jsx)(Lm.d, {
            text: null !== (Hm = hm(xm)) && void 0 !== Hm ? Hm : ""
          })
        }), !lm && void 0 !== bm && (0, Fm.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Fm.jsx)(Lm.d, {
            text: null !== (Um = hm(bm)) && void 0 !== Um ? Um : ""
          })
        })]
      })
    }
  },
  39741: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => hm,
      f: () => Fm
    });
    var dm = Um(1471),
      xm = Um(92),
      Am = Um(7861),
      Dm = Um(1376),
      Bm = Um(1946),
      Pm = Um(1844),
      Lm = Um(1361);

    function Fm(mm) {
      return xm.featureFlags.useLogin && (null !== mm.loggedInInfo || mm.isLoggedIn())
    }

    function hm(mm) {
      let {
        className: Hm
      } = mm;
      const {
        t: Um
      } = (0, dm.I)(), {
        userContext: xm
      } = (0, Dm.e)();
      return Fm(xm) ? (0, Lm.jsxs)(Bm.N, {
        onClick: () => {
          (0, Am.f)(xm.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: xm.type
        },
        className: Hm,
        children: [(0, Lm.jsx)(Pm.d, {
          name: "right-from-bracket"
        }), Um("auth:signOut")]
      }) : null
    }
  },
  39750: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Im
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(7745),
      Dm = Um(1471),
      Bm = Um(1844),
      Pm = Um(1946),
      Lm = Um(1988),
      Fm = Um(1814),
      hm = Um(5111),
      bm = Um(1544),
      am = Um(1361);
    const km = {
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

    function Rm(mm) {
      let {
        platform: Hm
      } = mm;
      const Um = "youtube" === Hm;
      return (0, am.jsxs)("span", {
        className: xm()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Um
        }),
        children: [Um && (0, am.jsx)(hm.d, {
          variant: "white"
        }), !Um && (0, am.jsx)(Bm.d, {
          name: km[Hm].icon,
          kit: "brands"
        })]
      })
    }

    function lm(mm) {
      let {
        platform: Hm,
        link: Um,
        editable: dm,
        userContext: xm,
        onLinksUpdated: hm
      } = mm;
      const {
        t: lm
      } = (0, Dm.I)(), Im = km[Hm];
      if (!Um && !dm) return null;

      function Nm() {
        var mm;
        if (!xm || !hm) return;
        Fm.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Im.name
            }
          },
          prefixText: Am.w[Hm],
          placeholderText: "playBloxd",
          initialValue: null !== (mm = null === Um || void 0 === Um ? void 0 : Um.handle) && void 0 !== mm ? mm : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Um ? "general:remove" : void 0
        }).getResult().then((async mm => {
          if ("notificationTornDown" !== mm && null !== mm) try {
            "submit" === mm.type ? await Lm.d.setSocialLink(xm, Hm, mm.value) : await Lm.d.clearSocialLink(xm, Hm), hm()
          } catch (Um) {
            console.error("Failed to update social link", Um), Fm.NotificationProvider.showAlertPopup({
              title: Um.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Um) {
        const mm = `@${Um.handle}`;
        return (0, am.jsxs)(bm.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": Im.color
          },
          href: Um.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, am.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, am.jsx)(Rm, {
              platform: Hm
            }), (0, am.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, am.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: mm
              })
            })]
          }), dm && (0, am.jsx)(bm.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Pm.gb)({
              stopPropagation: !0
            }),
            onClick: mm => {
              mm.stopPropagation(), mm.preventDefault(), Nm()
            },
            children: (0, am.jsx)(Bm.d, {
              name: "pen-to-square"
            })
          }), !dm && (0, am.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, am.jsx)(Bm.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, am.jsxs)(bm.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": Im.color
        },
        ...(0, Pm.gb)(),
        onClick: () => {
          Nm()
        },
        children: [(0, am.jsx)(Rm, {
          platform: Hm
        }), (0, am.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, am.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Im.name
          }), (0, am.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: lm("homePage:profileSocialLinkAdd")
          })]
        }), (0, am.jsx)(bm.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, am.jsx)(Bm.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Im(mm) {
      let {
        socialLinks: Hm,
        editable: Um = !1,
        userContext: dm,
        onLinksUpdated: xm
      } = mm;
      if (!Um && 0 === Hm.length) return null;
      const Dm = new Map(Hm.map((mm => [mm.platform, mm]))),
        Bm = Um ? Am.u : Hm.map((mm => mm.platform));
      return (0, am.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, am.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Bm.map((mm => (0, am.jsx)(lm, {
            platform: mm,
            link: Dm.get(mm),
            editable: Um,
            userContext: dm,
            onLinksUpdated: xm
          }, mm)))
        })
      })
    }
  },
  40150: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(1361);

    function xm(mm) {
      let {
        title: Hm
      } = mm;
      return (0, dm.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, dm.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Hm
        })
      })
    }
  },
  39709: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      prefetchStoreOffers: () => Bm
    });
    var dm = Um(14),
      xm = Um(5438),
      Am = Um(2455),
      Dm = Um(10765);

    function Bm(mm) {
      let Hm = !1;
      (0, Am.i)((() => {
        (0, xm.p)();
        (Hm || void 0 === mm ? "landingPage" === dm.d.get("gameState") : mm) && (0, Dm.c)()
      })), Hm = !0
    }
  },
  40075: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1361);

    function Dm(mm) {
      let {
        owned: Hm,
        total: Um
      } = mm;
      return Um <= 1 ? null : (0, Am.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Um
        }, ((mm, Um) => (0, Am.jsx)("span", {
          className: xm()("TierPip", {
            Filled: Um < Hm
          })
        }, Um)))
      })
    }
  },
  40001: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm,
      c: () => Rm,
      f: () => lm
    });
    var dm = Um(50),
      xm = Um(483),
      Am = Um(14),
      Dm = Um(1336),
      Bm = Um(5273),
      Pm = Um(5280),
      Lm = Um(17);
    let Fm = null;

    function hm() {
      Fm = null
    }

    function bm(mm) {
      const Hm = mm.getOwnedCosmeticPacks(),
        Um = (0, Pm.e)(mm.dailyDrop, Hm);
      return (mm, dm) => (0, Bm.D)(mm, dm, Hm) || (0, Pm.h)(Um, mm, dm)
    }

    function am(mm, Hm) {
      const Um = {};
      for (const dm of Object.keys(mm)) {
        const xm = mm[dm];
        void 0 !== xm && Hm(dm, xm) && (Um[dm] = xm)
      }
      return Um
    }

    function km(mm, Hm) {
      return null === Fm || (0, Dm.F)(mm) !== xm.q.CUSTOMISATION || Fm.account !== Hm ? null : Fm
    }

    function Rm(mm) {
      (0, dm.useEffect)((() => {
        hm()
      }), []);
      const [Hm] = (0, dm.useState)((() => {
        const Hm = km(Am.d.get("menuStack"), mm.whamm);
        if (null === Hm) return null;
        const Um = function(mm, Hm, Um, dm, xm) {
          const Am = {},
            Dm = {};
          let Bm = !1,
            Pm = !1;
          for (const Fm of Object.keys(mm)) {
            const Lm = mm[Fm];
            if (void 0 === Lm || Um[Fm] !== dm[Fm]) continue;
            const hm = xm(Fm, Lm);
            Hm[Fm] !== Lm || hm ? (Am[Fm] = Lm, Dm[Fm] = hm, Bm ||= hm) : Pm = !0
          }
          if (!Bm) return {};
          if (!Pm) return Am;
          const Lm = {};
          for (const Fm of Object.keys(Am)) Dm[Fm] && (Lm[Fm] = Am[Fm]);
          return Lm
        }(Hm.triedOn, Hm.lockedThen, Hm.worn, mm.getPlayerCosmetics(), bm(mm));
        return {
          ...Hm,
          triedOn: Um
        }
      }));
      return Hm
    }

    function lm(mm, Hm, Um) {
      const Bm = (0, dm.useRef)({
        userContext: mm,
        state: Hm,
        scrollTop: Um
      });
      Bm.current = {
        userContext: mm,
        state: Hm,
        scrollTop: Um
      }, (0, dm.useEffect)((() => () => {
        const mm = Bm.current;
        ! function(mm, Hm) {
          const Um = (0, Dm.n)(mm, xm.q.CUSTOMISATION) && (0, Dm.F)(mm) !== xm.q.CUSTOMISATION;
          Fm = Um ? Hm : null
        }(Am.d.get("menuStack"), function(mm, Hm, Um, dm) {
          return {
            ...Hm,
            account: mm.whamm,
            scrollTop: Um,
            worn: {
              ...mm.getPlayerCosmetics()
            },
            lockedThen: am(Hm.triedOn, dm)
          }
        }(mm.userContext, mm.state, mm.scrollTop(), bm(mm.userContext)))
      }), [])
    }
    Lm.l.subscribe("appManagerUpdated|menuStack", (mm => {
      ! function(mm) {
        null === Fm || (0, Dm.n)(mm, xm.q.CUSTOMISATION) || (Fm = null)
      }(mm)
    }))
  },
  40100: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Lm,
      g: () => Pm,
      k: () => Bm
    });
    var dm = Um(135);
    const xm = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Am = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Dm = xm;
    new Map, new Map, new Map;

    function Bm(mm) {
      var Hm;
      return null !== (Hm = (0, dm.c)(Am, mm)) && void 0 !== Hm ? Hm : null
    }

    function Pm(mm) {
      var Hm;
      return null !== (Hm = (0, dm.c)(Dm, mm)) && void 0 !== Hm ? Hm : null
    }

    function Lm(mm, Hm) {
      const Um = mm[Hm];
      return void 0 === Um || null === ("pet" === Hm ? Bm(Um) : Pm(Um)) ? null : Um
    }
  },
  39986: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      g: () => Dm,
      i: () => Pm,
      k: () => Lm,
      o: () => Bm
    });
    var dm = Um(92),
      xm = Um(2446);
    const Am = ".bloxdreplay",
      Dm = "application/octet-stream";

    function Bm() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Am}`
    }

    function Pm() {
      return !(0, dm.isMobileApp)()
    }

    function Lm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bm();
      return (0, xm.b)(new Blob([mm], {
        type: Dm
      }), Hm), Hm
    }
  },
  10905: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      d: () => Am
    });
    var dm = Um(10885);
    let xm = {
      open: async () => {
        throw new Error(dm.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Am(mm) {
      xm = mm
    }

    function Dm() {
      return xm
    }
  },
  10885: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      g: () => Lm,
      j: () => Fm,
      l: () => Pm
    });
    var dm = Um(17);
    const xm = 1500,
      Am = 1e3,
      Dm = {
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
      Bm = new Set(Object.values(Dm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));

    function Pm(mm) {
      return mm instanceof Error && Bm.has(mm.message) ? mm.message : void 0
    }

    function Lm(mm) {
      dm.l.Oh("hideBottomMessage", mm.text)
    }

    function Fm(mm) {
      var Hm;
      const Um = null !== (Hm = mm.timeoutMs) && void 0 !== Hm ? Hm : "Error" === mm.type ? xm : Am;
      dm.l.Oh("showBottomMessage", {
        message: mm.text,
        timeoutLength: Um,
        type: mm.type
      })
    }
  },
  39951: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      e: () => xm
    });
    var dm = Um(14);

    function xm(mm, Hm) {
      return mm && !Hm
    }

    function Am() {
      return xm(dm.d.get("isTouchScreen"), dm.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  40085: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm
    });
    const dm = (0, Um(1882).e)((mm => mm.PadLobbyShortcuts))
  },
  40082: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => Nm,
      c: () => Am,
      d: () => xm,
      f: () => Bm,
      g: () => hm,
      i: () => Lm,
      m: () => Dm,
      n: () => Rm,
      q: () => lm,
      s: () => sm,
      t: () => am,
      v: () => bm,
      w: () => Pm,
      y: () => Fm
    });
    var dm = Um(151);
    const xm = "bedwarsHud:",
      Am = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Dm(mm) {
      if ("" !== mm) return {
        "--team": (0, dm.E)(mm),
        "--teamText": (0, dm.F)(mm)
      }
    }

    function Bm(mm) {
      return `${(0,dm.A)(mm)} Bed`
    }

    function Pm(mm) {
      const Hm = /^_?(\w+) Bed$/.exec(mm);
      return Hm ? (0, dm.w)(Hm[1]) : null
    }

    function Lm(mm, Hm) {
      return mm(`${xm}team_${Hm}`)
    }

    function Fm(mm, Hm) {
      return [...mm.filter((mm => {
        let [Um] = mm;
        return Um === Hm
      })), ...mm.filter((mm => {
        let [Um] = mm;
        return Um !== Hm
      }))]
    }

    function hm(mm, Hm) {
      return mm(`${xm}phase_${Hm}`)
    }

    function bm(mm) {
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

    function am(mm) {
      return "slowerRespawns" === mm ? "hourglass" : "shield-halved"
    }
    const km = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Rm(mm, Hm, Um) {
      return km.has(Hm) ? mm(`${xm}upgrade_${Hm}`, {
        level: (0, dm.x)(Um)
      }) : mm("alarm" === Hm && Um >= 2 ? `${xm}upgrade_recallAlarm` : `${xm}upgrade_${Hm}`)
    }

    function lm(mm) {
      return mm.chest ? null : Am.map((Hm => {
        let Um = 0;
        for (const xm of mm.player) {
          var dm;
          if ((null === xm || void 0 === xm ? void 0 : xm.name) === Hm) Um += null !== (dm = xm.amount) && void 0 !== dm ? dm : 1
        }
        return Um
      })).join(",")
    }

    function Im(mm) {
      return mm.split(",").map(Number)
    }

    function Nm(mm, Hm) {
      const Um = null === Hm ? void 0 : Im(Hm);
      return Object.fromEntries(Am.map(((Hm, dm) => {
        var xm;
        const Am = mm[Hm],
          Dm = null !== (xm = null === Am || void 0 === Am ? void 0 : Am.amount) && void 0 !== xm ? xm : 0,
          Bm = null === Am || void 0 === Am ? void 0 : Am.inventoryAmount;
        return [Hm, Um && void 0 !== Bm ? Math.max(0, Dm + Um[dm] - Bm) : Dm]
      })))
    }

    function sm(mm, Hm) {
      const Um = Im(Hm);
      return Am.every(((Hm, dm) => {
        var xm;
        return (null === (xm = mm[Hm]) || void 0 === xm ? void 0 : xm.inventoryAmount) === Um[dm]
      }))
    }
  },
  8811: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm.j,
      g: () => xm,
      i: () => dm.v
    });
    var dm = Um(8818);
    const xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((Hm => ({
      strict: mm,
      program: Hm
    })))))
  },
  11114: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      f: () => Am
    });
    var dm = Um(25);
    const xm = "shaderPack";
    async function Am() {
      var mm;
      let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (mm = await dm.e.getItem(xm, Hm)) && void 0 !== mm ? mm : null
    }
  },
  39733: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Nm,
      h: () => Lm,
      j: () => Rm,
      m: () => km
    });
    var dm = Um(454),
      xm = Um(1533),
      Am = Um(1478),
      Dm = Um(1385),
      Bm = Um(2431);
    const Pm = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Lm(mm) {
      return Pm[mm]
    }

    function Fm(mm) {
      return (0, Bm.b)(mm) ? "outdated" : mm instanceof dm.b ? 429 === mm.httpCode ? "busy" : "server" : "offline"
    }

    function hm(mm, Hm, Um) {
      return (0, Dm.postJsonWithMetricsCookiesAndJsonResponse)(`${Am.clientSideServerUrls.indexUrl}${Hm}`, Um, {
        retries: 3
      }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", Hm, mm), {
        outcome: "failed",
        failure: Fm(mm)
      })))
    }

    function bm(mm) {
      return "outcome" in mm && "failed" === mm.outcome
    }

    function am(mm) {
      return console.error("Error when trying to get with new name from DB", mm), {
        outcome: "refused",
        message: mm
      }
    }
    async function km(mm) {
      const Hm = await hm(mm, "/index/name/random", {});
      return bm(Hm) ? Hm : "err" in Hm ? am(Hm.err) : (mm.setPlayerName(Hm.name), {
        outcome: "changed",
        name: Hm.name
      })
    }
    async function Rm(mm, Hm) {
      const Um = await hm(mm, "/index/name/update", {
        name: Hm
      });
      return bm(Um) ? Um : "err" in Um ? am(Um.err) : Um.nameExists ? {
        outcome: "taken"
      } : (mm.setPlayerName(Hm), {
        outcome: "changed",
        name: Hm
      })
    }

    function lm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const dm = 1 === Hm ? 1 : 10 ** (Hm - 1),
        Am = String(dm + Math.floor(Um() * (10 ** Hm - dm)));
      return `${mm.slice(0,xm.h-Hm)}${Am}`
    }
    const Im = [1, 2, 3, 4];
    async function Nm(mm, Hm) {
      const Um = await Rm(mm, Hm);
      if ("taken" !== Um.outcome) return Um;
      for (const dm of Im) {
        const Um = lm(Hm, dm),
          xm = await Rm(mm, Um);
        if ("taken" !== xm.outcome) return xm
      }
      return {
        outcome: "taken"
      }
    }
  },
  39942: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      d: () => Am,
      f: () => Dm
    });
    var dm = Um(39817);
    let xm = null;

    function Am(mm) {
      xm = null === mm ? null : {
        ...mm
      }
    }

    function Dm(mm) {
      return null === xm ? mm : {
        horizontal: Math.min(mm.horizontal, xm.horizontal),
        vertical: Math.min(mm.vertical, xm.vertical)
      }
    }

    function Bm(mm) {
      const [Hm, Um] = (0, dm.d)(mm);
      return null === xm ? [Hm, Um] : [Math.max(mm[0], Math.min(Hm, xm.horizontal)), Math.max(mm[1], Math.min(Um, xm.vertical))]
    }
  },
  39938: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm,
      f: () => Pm
    });
    var dm = Um(14);
    const xm = 24,
      Am = "farNametags",
      Dm = 1e5;

    function Bm() {
      var mm;
      return null === (mm = dm.d.get("showDistantNametags")) || void 0 === mm || mm
    }

    function Pm() {
      var mm;
      return null !== (mm = function() {
        const mm = new URLSearchParams(window.location.search).get(Am),
          Hm = null === mm || "" === mm ? NaN : Number(mm);
        return Number.isFinite(Hm) && Hm >= 0 ? Math.min(Hm, Dm) : null
      }()) && void 0 !== mm ? mm : Bm() ? 0 : xm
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
  10687: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      g: () => Dm
    });
    const dm = [{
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

    function xm(mm) {
      let Hm, Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof mm) {
        if (!Number.isFinite(mm)) return "0";
        if (Math.abs(mm) < 100) {
          const Hm = mm < 0 ? "-" : "",
            Um = Math.abs(mm);
          return Um >= 10 ? `${Hm}${Um.toFixed(1).replace(/\.0$/,"")}` : `${Hm}${Um.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Hm = BigInt(Math.floor(mm))
      } else Hm = mm;
      const xm = Hm < 0n ? -Hm : Hm,
        Am = Hm < 0n ? "-" : "",
        Dm = xm.toString();
      if (Dm.length <= Um) return `${Am}${Dm}`;
      const Bm = 3 * Math.floor((Dm.length - 1) / 3);
      if (Bm < 3) return `${Am}${Dm}`;
      if (Bm > 3 * dm.length) {
        const mm = Dm[0],
          Hm = Dm.slice(1, 3).replace(/0+$/, "");
        return `${Am}${Hm?`${mm}.${Hm}`:mm}e${Dm.length-1}`
      }
      const {
        threshold: Pm,
        suffix: Lm
      } = dm[dm.length - Bm / 3], Fm = xm / Pm, hm = Number(1000n * (xm % Pm) / Pm), bm = Number(Fm) + hm / 1e3;
      let am;
      return am = bm >= 100 ? Math.floor(bm).toString() : bm >= 10 ? bm.toFixed(1).replace(/\.0$/, "") : bm.toFixed(2).replace(/\.?0+$/, ""), `${Am}${am}${Lm}`
    }
    const Am = dm.map((mm => {
      let {
        threshold: Hm,
        suffix: Um
      } = mm;
      return {
        threshold: Number(Hm),
        suffix: Um
      }
    })).filter((mm => {
      let {
        threshold: Hm
      } = mm;
      return Number.isFinite(Hm)
    }));

    function Dm(mm) {
      const Hm = Math.abs(mm),
        Um = mm < 0 ? "-" : "";
      for (const {
          threshold: dm,
          suffix: xm
        }
        of Am)
        if (Hm >= dm) {
          const mm = Hm / dm;
          if (mm >= 1e3) return `${Um}${Hm.toExponential(2).replace("e+","e")}`;
          let Am;
          return Am = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Um}${Am}${xm}`
        } return `${Um}${Hm}`
    }
  },
  39817: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(911);

    function xm(mm) {
      return [Math.max(dm.h.maxChunkHorizAddDistance, mm[0]), Math.max(dm.h.maxChunkVertAddDistance, mm[1])]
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
  },
  40201: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = 10
  },
  39996: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      d: () => xm,
      g: () => Bm,
      h: () => Am,
      j: () => Dm
    });
    const dm = 4194304,
      xm = 16777216,
      Am = 25,
      Dm = 4096,
      Bm = 8192
  },
  39991: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am,
      e: () => Pm,
      g: () => xm,
      j: () => Bm,
      n: () => Dm,
      r: () => Fm,
      u: () => Lm,
      y: () => hm
    });
    var dm = Um(39996);
    const xm = "/v1/part",
      Am = "/v1/finish",
      Dm = "/v1/release",
      Bm = "/v1/relay",
      Pm = dm.b,
      Lm = 6e4,
      Fm = 15e3;

    function hm(mm) {
      return Math.ceil(mm / 16384 * 1e3)
    }
  },
  40192: () => {},
  8818: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Fm,
      E: () => bm,
      c: () => Bm,
      g: () => Dm,
      j: () => dm,
      n: () => Rm,
      r: () => hm,
      v: () => xm,
      w: () => Am,
      y: () => Lm
    });
    const dm = 5;

    function xm(mm) {
      return mm === dm
    }

    function Am(mm) {
      return [...mm.features]
    }
    const Dm = 262144,
      Bm = 256,
      Pm = 256;

    function Lm(mm) {
      if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
      const Hm = [];
      for (const [Um, dm] of Object.entries(mm)) {
        if ("string" !== typeof dm) return `${Um} isn't text.`;
        Hm.push({
          path: Um,
          source: dm
        })
      }
      return Hm.sort(((mm, Hm) => hm(mm.path, Hm.path))),
        function(mm) {
          if (0 === mm.length) return "The pack has no .wgsl files.";
          if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
          const Hm = new Set;
          for (const {
              path: Um
            }
            of mm) {
            const mm = am(Um);
            if (null !== mm) return mm;
            if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
            Hm.add(Um)
          }
          return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
        }(Hm) ?? Hm
    }

    function Fm(mm) {
      const Hm = {};
      for (const Um of mm) Hm[Um.path] = Um.source;
      return Hm
    }

    function hm(mm, Hm) {
      return mm < Hm ? -1 : mm > Hm ? 1 : 0
    }

    function bm(mm) {
      const Hm = new TextEncoder;
      let Um = 0;
      for (const {
          source: dm
        }
        of mm) Um += Hm.encode(dm).byteLength;
      return Um
    }

    function am(mm) {
      if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
      if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
      if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
      return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
    }
    const km = /^(.*)\[rot\[([1-4])$/;

    function Rm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const dm = new Map;
      Hm.forEach(((mm, Hm) => {
        let {
          numAnimStates: Um,
          animStartIdx: xm
        } = mm;
        for (let Am = 1; Am < Um; Am++) dm.set(xm + Am - 1, Hm)
      }));
      const xm = Object.entries(mm),
        Am = new Map;
      for (const [Rm, lm] of xm) {
        const mm = km.exec(Rm);
        "1" === mm?.[2] && Am.set(mm[1], lm + 1)
      }
      const Dm = mm => {
          const Hm = km.exec(mm);
          return Hm && Am.has(Hm[1]) ? {
            root: Hm[1],
            rotation: Number(Hm[2]) - 1
          } : null
        },
        Bm = new Set(xm.map((mm => {
          let [Hm] = mm;
          return Dm(Hm)?.root ?? Hm
        }))),
        Pm = (mm, Um) => {
          const dm = mm.replace(/_?0$/, "");
          return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
        },
        Lm = new Map;
      for (const [km, Rm] of xm) Lm.set(Rm, Pm(Dm(km)?.root ?? km, Rm));
      const Fm = xm.reduce(((mm, Hm) => {
          let [, Um] = Hm;
          return Math.max(mm, Um + 1)
        }), 0),
        hm = Array.from({
          length: Fm
        }, ((mm, Hm) => ({
          id: Hm + 1,
          rotation: 0
        }))),
        bm = new Map,
        am = new Map;
      for (const [km, Rm] of xm) {
        const mm = Dm(km),
          Hm = dm.get(Rm);
        if (void 0 !== Hm) {
          const Um = Lm.get(Hm);
          am.set(km, {
            name: km,
            texture: Um,
            kind: "frame"
          }), mm && !am.has(mm.root) && am.set(mm.root, {
            name: mm.root,
            texture: Um,
            kind: "frame"
          });
          continue
        }
        const Um = Lm.get(Rm),
          xm = mm?.root ?? km;
        if (Um !== xm && am.set(xm, {
            name: xm,
            texture: Um,
            kind: "frame"
          }), mm) {
          const Hm = Am.get(mm.root);
          hm[Rm] = {
            id: Hm,
            rotation: mm.rotation
          }, bm.set(Um, Hm), am.set(km, {
            name: km,
            texture: Um,
            kind: "rotation"
          })
        } else bm.set(Um, Rm + 1)
      }
      for (const km of bm.keys()) am.delete(km);
      for (const [km, Rm] of Um) {
        const mm = bm.get(Rm);
        void 0 === mm || bm.has(km) || (bm.set(km, mm), am.delete(km))
      }
      return {
        named: [...bm].sort(((mm, Hm) => {
          let [Um] = mm, [dm] = Hm;
          return Um < dm ? -1 : Um > dm ? 1 : 0
        })).map((mm => {
          let [Hm, Um] = mm;
          return {
            name: Hm,
            id: Um
          }
        })),
        aliases: [...am.values()],
        layers: hm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);