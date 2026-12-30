export const id = 164;
export const ids = [164, 298];
export const modules = {
  40167: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD
    });
    var cD = aD(70);
    const mD = 2e3,
      kD = 10;

    function TD(DD) {
      let {
        waiting: ED,
        store: aD,
        data: TD,
        arrived: vD,
        onArrived: nD,
        onGaveUp: sD
      } = DD;
      const ID = (0, cD.useRef)({
        arrived: vD,
        onArrived: nD,
        onGaveUp: sD
      });
      ID.current = {
        arrived: vD,
        onArrived: nD,
        onGaveUp: sD
      }, (0, cD.useEffect)((() => {
        ED && ID.current.arrived(TD) && ID.current.onArrived()
      }), [ED, TD]), (0, cD.useEffect)((() => {
        if (!ED) return;
        let DD, cD = !1,
          TD = 0;
        const vD = () => {
            DD = setTimeout((() => {
              nD()
            }), mD)
          },
          nD = async () => {
            TD++, await aD.refresh(), cD || ID.current.arrived(aD.getState().data) || (TD >= kD ? ID.current.onGaveUp() : vD())
          };
        return vD(), () => {
          cD = !0, clearTimeout(DD)
        }
      }), [ED, aD])
    }
  },
  39836: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      EverythingMenu: () => wj
    });
    var cD = aD(70),
      mD = aD(85),
      kD = aD(1454),
      TD = aD(1220),
      vD = aD(4967),
      nD = aD(104),
      sD = aD(1522),
      ID = aD(2772),
      uD = aD(7650),
      yD = aD(1946),
      SD = aD(25),
      CD = aD(1407),
      FD = aD(1415),
      jD = aD(2e3),
      VD = aD(442),
      eD = aD(433),
      bD = aD(806),
      WD = aD(39841),
      wD = aD(2722),
      MD = aD(5963),
      AD = aD(1934),
      PD = aD(44),
      ND = aD(7549);
    const GD = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function tD(DD) {
      return GD.has(DD) ? ID.gameBridge.lookup("dW", null) : null
    }

    function KD(DD) {
      if (!(0, eD.L)(SD.d.get("clientEscMenuOptions")[DD])) return SD.d.get("clientEscMenuOptions")[DD];
      const ED = tD(DD);
      return null !== ED ? ED[GD.get(DD)] : PD.h.getItem(DD)
    }

    function HD(DD, ED, aD) {
      return null !== aD && DD >= ED && aD > DD
    }

    function QD(DD) {
      let ED, aD = null;
      const cD = {
        own(cD) {
          const mD = function(DD, ED) {
            if ((0, eD.L)(PD.h.getItem(DD))) return null;
            const aD = "vertical" === GD.get(DD) ? 1 : 0;
            return (0, wD.e)((0, uD.d)()[aD], ED[aD], (0, WD.d)(ED)[aD])
          }(DD, cD);
          return void 0 !== ED && mD === ED || (aD = mD), aD
        },
        toSave(DD, aD, mD) {
          const kD = cD.own(mD);
          return ED = HD(DD, aD, kD) ? kD : DD, ED
        }
      };
      return cD
    }

    function rD(DD, ED, aD) {
      return cD => {
        const mD = ED.own(aD);
        return HD(cD, DD, mD) ? `\u2066${`${mD}\xa0\u2192\xa0${cD}`}\u2069` : String(cD)
      }
    }

    function qD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED;
      if ("useTouchControls" === DD) return void(0, ND.d)(ED);
      DD in SD.d.get("clientEscMenuOptions") && SD.d.setClientEscMenuOptions({
        [DD]: ED
      });
      const cD = tD(DD);
      null !== cD && ID.gameBridge.send("setChunkAddDistance", {
        ...cD,
        [GD.get(DD)]: ED
      }), PD.h.setItem(DD, aD)
    }
    var BD = aD(875),
      JD = aD(2040);
    const RD = /party\s*voice/i;
    let XD = !1;

    function oD(DD) {
      return Object.keys(DD).some((DD => DD.startsWith("__reactFiber$")))
    }
    const LD = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function xD(DD) {
      var ED;
      return (null !== (ED = DD.textContent) && void 0 !== ED ? ED : "").replace(/\s+/g, " ").trim()
    }

    function iD(DD) {
      for (const ED of function(DD) {
          const ED = new Set;
          for (const aD of DD.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) ED.add(aD);
          for (const aD of [DD, ...DD.querySelectorAll(LD)])
            for (const DD of aD.children) ED.add(DD);
          return [...ED]
        }(DD))
        if (!oD(ED) || !ED.matches(LD) && RD.test(xD(ED))) return ED;
      return null
    }

    function zD(DD) {
      return DD.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const fD = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function lD(DD) {
      const ED = document.createTreeWalker(DD, NodeFilter.SHOW_TEXT, {
        acceptNode: DD => {
          var ED, aD;
          return fD.has(null !== (ED = null === (aD = DD.parentElement) || void 0 === aD ? void 0 : aD.tagName.toUpperCase()) && void 0 !== ED ? ED : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let kD = ED.nextNode(); null !== kD; kD = ED.nextNode()) {
        var aD;
        const DD = (null !== (aD = kD.textContent) && void 0 !== aD ? aD : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== DD) {
          var cD, mD;
          return (null !== (cD = null === (mD = DD.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === mD ? void 0 : mD[0]) && void 0 !== cD ? cD : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function hD(DD, ED) {
      const aD = zD(ED).slice(0, 40) || "blank";
      return `${(zD(DD.toLowerCase())||"none").slice(0,Math.max(23,BD.Mb-1-aD.length))}:${aD}`.slice(0, BD.Mb)
    }
    var YD = aD(7353),
      UD = aD(39844),
      pD = aD(39851),
      gD = aD(2012),
      ZD = aD(1911),
      OD = aD(7929),
      dD = aD(2361),
      DE = aD(2025),
      EE = aD(11157),
      aE = aD(39889),
      cE = aD(5215),
      mE = aD(1435);

    function kE(DD) {
      let {
        setApplySettingsCallback: ED
      } = DD;
      const {
        clientEscMenuOptions: aD
      } = (0, SD.n)(["clientEscMenuOptions"]), [mD, kD] = (0, cD.useState)(!1), [TD, vD] = (0, cD.useState)(!1), [nD, sD] = (0, cD.useState)(6400), [ID, uD] = (0, cD.useState)(3600), [yD, CD] = (0, cD.useState)(!1), [FD, jD] = (0, cD.useState)(!1);

      function VD(DD) {
        const ED = "screenshot" === DD ? vD : kD;
        ED(!0);
        const aD = yD ? "normals" : FD ? "depth" : null;
        aE.devTools.downloadScene(DD, {
          width: nD,
          height: ID,
          colouring: aD
        }).catch((DD => {
          console.error("Couldn't download the scene", DD)
        })).finally((() => {
          ED(!1)
        }))
      }
      return (0, mE.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, mE.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mE.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, mE.jsx)(gD.h, {
            onClick: cE.g,
            children: "Open Console"
          })]
        }), (0, mE.jsx)(EE.d, {
          label: "Disable Ambient Occlusion",
          checked: aD.disableAmbientOcclusion,
          onClick: DD => {
            SD.d.setClientEscMenuOptions({
              disableAmbientOcclusion: DD
            }), ED(EE.k)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), aE.devTools.supports("ambientLight") && (0, mE.jsx)(EE.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: aD.ambientLightIntensity,
          onChange: DD => {
            aE.devTools.setAmbientLightIntensity(DD).then((() => {
              SD.d.setClientEscMenuOptions({
                ambientLightIntensity: DD
              })
            })).catch((DD => {
              console.error("Couldn't set the ambient light", DD)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), aE.devTools.supports("weaponRaycasts") && (0, mE.jsx)(EE.d, {
          label: "Show Weapon Raycasts",
          checked: aD.showWeaponRaycasts,
          onClick: DD => {
            SD.d.setClientEscMenuOptions({
              showWeaponRaycasts: DD
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, mE.jsx)(EE.d, {
          label: "Hide Nametags",
          checked: aD.hideNametags,
          onClick: DD => {
            SD.d.setClientEscMenuOptions({
              hideNametags: DD
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), aE.devTools.supports("sceneDownload") && (0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mE.jsx)(EE.d, {
            label: "Apply normal-based coloring",
            checked: yD,
            onClick: DD => {
              CD(DD), DD && jD(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, mE.jsx)(EE.d, {
            label: "Apply depth-based coloring",
            checked: FD,
            onClick: DD => {
              jD(DD), DD && CD(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, mE.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, mE.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, mE.jsx)(dD.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (DD, ED) => {
                const aD = parseInt(DD) || 6400;
                sD(aD)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: nD.toString()
            }), (0, mE.jsx)("span", {
              children: "X"
            }), (0, mE.jsx)(dD.c, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (DD, ED) => {
                const aD = parseInt(DD) || 3600;
                uD(aD)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: ID.toString()
            }), (0, mE.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, mE.jsxs)(gD.h, {
                onClick: () => {
                  VD("screenshot")
                },
                disabled: TD,
                children: [TD && (0, mE.jsx)(DE.c, {}), "Download Screenshot"]
              }), (0, mE.jsxs)(gD.h, {
                onClick: () => {
                  VD("glb")
                },
                disabled: mD,
                children: [mD && (0, mE.jsx)(DE.c, {}), "Download GLB"]
              })]
            })]
          }), (0, mE.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var TE = aD(4711),
      vE = aD(6395),
      nE = aD(1456),
      sE = aD(39758),
      IE = aD(5736),
      uE = aD(5756),
      yE = aD(1574),
      SE = aD(724),
      CE = aD(2079),
      FE = aD(5245);

    function jE() {
      const {
        t: DD
      } = (0, sD.H)(), {
        userContext: ED
      } = (0, kD.d)(), aD = (0, CE.useNavigatePreserveSearch)();
      return (0, mE.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, mE.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, yE.e)(ED.getPlayerName(), !nD.featureFlags.canSeeRealPlayerNames)
        }), (0, mE.jsxs)(gD.Y, {
          className: "AccountSettingsEditName",
          title: DD("playerProfile:changeName"),
          onClick: () => {
            (0, FE.j)(), aD((0, SE.g)({
              name: ED.getPlayerName()
            }), {
              state: FE.d
            })
          },
          children: [(0, mE.jsx)(ZD.e, {
            name: "pen"
          }), " ", DD("general:edit")]
        })]
      })
    }
    var VE = aD(5223),
      eE = aD(412),
      bE = aD(2964),
      WE = aD(3118),
      wE = aD(39741),
      ME = aD(7280),
      AE = aD(2062),
      PE = aD(148),
      NE = aD(398),
      GE = aD(4843),
      tE = aD(2895),
      KE = aD(7507),
      HE = aD(734),
      QE = aD(5505),
      rE = aD(1870),
      qE = aD(5435),
      BE = aD(6055),
      JE = aD(5949);

    function RE(DD) {
      let {
        preview: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), cD = (0, BE.d)().retiredRankRefundTextKey, mD = (0, JE.k)(ED, cD), kD = ED.premiumCurrency.toLocaleString();
      return (0, mE.jsx)(mE.Fragment, {
        children: aD(cD, {
          time: mD,
          amount: kD,
          superFriendLimit: (0, HE.d)([NE.q.rank]),
          friendLimit: (0, HE.d)([])
        })
      })
    }

    function XE(DD, ED) {
      rE.NotificationProvider.showAlertPopup({
        title: DD,
        textOpts: ED,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function oE(DD, ED, aD) {
      const cD = ED instanceof eE.e ? ED.errorMessageForUser : null;
      null === cD && console.error(`Retired rank refund: ${DD} failed:`, ED), XE(null !== cD && void 0 !== cD ? cD : aD)
    }

    function LE(DD) {
      let {
        className: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), [mD, kD] = (0, cD.useState)(!1);
      return (0, mE.jsx)(gD.i, {
        className: ED,
        loading: mD,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          kD(!0), async function() {
            let DD;
            try {
              DD = await (0, QE.j)()
            } catch (ED) {
              return void oE("loading the preview", ED, "store:rankCheckFailed")
            }
            if (!0 === await rE.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, mE.jsx)(RE, {
                  preview: DD
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const DD = await (0, QE.p)();
              (await nE.userContextManager.getCurrentUserContext()).setRanks(DD.ranks), qE.premiumCurrencyWalletStore.refresh(), XE("store:retiredRankRefunded", {
                title: {
                  amount: DD.premiumCurrency.toLocaleString()
                }
              })
            } catch (ED) {
              oE("refunding", ED, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            kD(!1)
          }))
        },
        children: aD("store:retiredRankRefund")
      })
    }
    var xE = aD(1632),
      iE = aD(5534),
      zE = aD(7490),
      fE = aD(7499);
    var lE = aD(7381),
      hE = aD(5741),
      YE = aD(5632),
      UE = aD(2883),
      pE = aD(10778);
    var gE = aD(5937);

    function ZE(DD) {
      var ED;
      let {
        className: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), mD = function() {
        const {
          userContext: DD
        } = (0, kD.d)(), {
          superRankInfo: ED
        } = DD, aD = (0, PE.pc)(ED) ? ED.tier : null, cD = null === aD ? null : (0, NE.k)(aD), mD = null === cD ? null : {
          entitlementId: cD,
          placementId: (0, GE.m)(NE.f.id).placementId,
          renewalPlacementIdOf: DD => (0, YE.b)({
            productId: DD
          }) ? UE.u : null
        }, TD = (0, pE.i)(mD, null !== aD || DD.ranksMayChange);
        return {
          ...TD,
          tierId: null === TD.subscription ? null : aD
        }
      }(), TD = null === mD.tierId ? "" : cD((0, GE.m)(mD.tierId).nameKey), vD = null === (ED = mD.subscription) || void 0 === ED ? void 0 : ED.info, nD = void 0 !== vD && (0, YE.b)({
        productId: (0, pE.e)(vD)
      });
      return (0, mE.jsx)(gE.g, {
        management: mD,
        name: TD,
        weeklyName: nD ? cD("store:weeklyPlan", {
          rank: TD
        }) : null,
        className: aD
      })
    }
    var OE = aD(5924),
      dE = aD(4070),
      Da = aD(5463),
      Ea = aD(2852),
      aa = aD(5571),
      ca = aD(3388),
      ma = aD(2246),
      ka = aD(5652),
      Ta = aD(5927),
      va = aD(5918);

    function na(DD) {
      const {
        t: ED,
        selectedLanguage: aD
      } = (0, sD.H)(), {
        userContext: mD
      } = (0, kD.d)(), {
        superRankInfo: TD
      } = mD, vD = (0, Ea.usePurchasesAllowed)(), nD = DD && ((0, PE.pc)(TD) || mD.ranksMayChange) && vD, {
        accountId: ID,
        data: uD
      } = (0, ca.i)(ka.d, nD);
      if ((0, cD.useEffect)((() => {
          if (nD) return ka.d.watchAccount(), ka.d.refreshOnPush(ma.b, "billing")
        }), [nD]), !nD || !(0, PE.pc)(TD) || null === uD || ID !== mD.whamm) return null;
      const yD = (0, NE.k)(TD.tier),
        SD = null === yD ? null : (0, va.d)(uD, yD, Date.now());
      if (null === SD) return null;
      const CD = SD.renews ? "store:renewsOn" : "store:endsOn",
        FD = (0, sD.d)(aD.code, CD, SD.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        jD = (0, Ea.getBillingStore)(),
        VD = null !== jD && (0, aa.l)(jD) ? (0, Ta.o)(uD, jD) : null;
      return {
        text: ED(CD, {
          date: FD
        }),
        manageUrl: VD
      }
    }
    var sa = aD(6043),
      Ia = aD(6124),
      ua = aD(1399),
      ya = aD.n(ua);

    function Sa(DD) {
      let {
        subscribable: ED,
        days: aD,
        price: mD,
        buying: kD,
        onBuyDays: TD
      } = DD;
      const {
        t: vD
      } = (0, sD.H)(), [nD, ID] = (0, cD.useState)(Ea.subscriptionsSold), uD = (0, sa.i)(ED && nD), yD = ED && nD && !uD;
      return (0, mE.jsxs)(mE.Fragment, {
        children: [ED && (0, mE.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, mE.jsx)(Ia.b, {
            onOfferedChange: ID,
            source: "accountSettings"
          })
        }), yD && (0, mE.jsx)(sa.e, {
          days: aD,
          price: mD,
          disabled: kD,
          onClick: TD
        }), !yD && (0, mE.jsxs)(gD.m, {
          className: ya()("AccountSettingsHyperRankProlong", {
            GemSalientB: uD
          }),
          loading: kD,
          onClick: TD,
          children: [(0, mE.jsx)(GE.g, {}), vD("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: aD,
            price: mD
          })]
        })]
      })
    }
    var Ca = aD(1583),
      Fa = aD(39765),
      ja = aD(6335),
      Va = aD(4901);

    function ea() {
      const {
        t: DD
      } = (0, sD.H)(), {
        data: ED,
        failed: aD
      } = (0, ca.i)(ja.g, !0);
      return 0 === (null === ED || void 0 === ED ? void 0 : ED.length) || null === ED && !aD ? null : (0, mE.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, mE.jsx)("div", {
          className: "AccountSettingsLabel",
          children: DD("paymentHistory:title")
        }), null === ED && aD && (0, mE.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: DD("paymentHistory:loadFailed")
        }), null !== ED && (0, mE.jsx)("ul", {
          className: "PaymentHistoryList",
          children: ED.map((ED => (0, mE.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, mE.jsx)(Va.c, {
              entry: ED
            }), (0, mE.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, mE.jsx)("div", {
                children: (0, Va.g)(DD, ED)
              }), (0, mE.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(ED.at).toLocaleDateString(), "number" === typeof ED.orderId && ` \xb7 ${DD("paymentHistory:order",{orderId:ED.orderId})}`]
              })]
            })]
          }, (0, ja.e)(ED))))
        })]
      })
    }
    var ba = aD(2881),
      Wa = aD(5903),
      wa = aD(10754),
      Ma = aD(10758),
      Aa = aD(10769),
      Pa = aD(10798),
      Na = aD(3342),
      Ga = aD(10786),
      ta = aD(4904),
      Ka = aD(10795);

    function Ha() {
      return ba.j ? (0, mE.jsx)(Qa, {}) : null
    }

    function Qa() {
      var DD, ED;
      const {
        t: aD
      } = (0, sD.H)(), {
        data: cD,
        failed: mD
      } = (0, wa.h)(), kD = (0, pE.i)(Ma.k, !0), TD = null !== (DD = null === cD || void 0 === cD ? void 0 : cD.active) && void 0 !== DD ? DD : [], vD = (0, Aa.g)(kD), nD = (0, Ma.i)(kD.subscription, null !== (ED = null === vD || void 0 === vD ? void 0 : vD.movingTo) && void 0 !== ED ? ED : null, TD), ID = null !== cD && (cD.ownedCores > 0 || TD.length > 0) || null !== kD.subscription && (null !== cD || mD), uD = null !== cD && kD.loaded && !ID, yD = (0, Ka.l)(uD);
      return ID || null !== yD ? (0, mE.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, mE.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, mE.jsx)(ta.e, {}), aD("memberCores:planName"), null !== cD && cD.ownedCores > 0 && (0, mE.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", aD("memberCores:freeCount", {
              free: String(cD.freeCores),
              owned: String(cD.ownedCores)
            }), ")"]
          })]
        }), null !== yD && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)("div", {
            className: "SettingNote",
            children: aD("memberCores:getNote")
          }), (0, mE.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, mE.jsxs)(gD.m, {
              className: "AccountSettingsMemberCoresAction",
              to: Na.e,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: CD.c,
              children: [(0, mE.jsx)(ta.e, {}), aD("memberCores:fromPrice", {
                price: (0, Wa.d)(aD, yD.smallestPlan, "long")
              })]
            })
          })]
        }), ID && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)(Ga.c, {
            management: kD,
            backsMemberships: null === cD || TD.length > 0
          }), null === cD && (0, mE.jsx)("div", {
            className: "SettingNote",
            children: aD("memberCores:loadFailed")
          }), TD.length > 0 && (0, mE.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, wa.g)(cD, kD) && (0, mE.jsx)("div", {
              className: "SettingNote",
              children: aD("memberCores:coresEnded")
            }), TD.map((DD => {
              var ED;
              return (0, mE.jsx)(Pa.d, {
                delegation: DD,
                endsAt: null !== (ED = nD.get(DD.delegationId)) && void 0 !== ED ? ED : null,
                compact: !0
              }, DD.delegationId)
            }))]
          }), (0, mE.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, mE.jsx)(gD.i, {
              className: "AccountSettingsMemberCoresAction",
              to: Na.e,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: CD.c,
              children: aD("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var ra = aD(3132),
      qa = aD(39897),
      Ba = aD(39903);

    function Ja() {
      rE.NotificationProvider.showCustomPopup({
        body: DD => (0, mE.jsx)(Ba.e, {
          initialCode: null,
          onSpend: () => {
            DD(), (0, dE.s)({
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

    function Ra() {
      const {
        t: DD
      } = (0, sD.H)();
      return (0, qa.f)() ? (0, mE.jsxs)("div", {
        className: "SettingBox",
        children: [(0, mE.jsx)("div", {
          className: "AccountSettingsLabel",
          children: DD("giftCardRedeem:settingsLabel")
        }), (0, mE.jsx)(ra.e, {
          onClick: Ja,
          children: DD("giftCardRedeem:link")
        })]
      }) : null
    }
    var Xa = aD(6136),
      oa = aD(1555),
      La = aD(7898),
      xa = aD(1144),
      ia = aD(1530),
      za = aD(1803),
      fa = aD(3166),
      la = aD(5153);
    const ha = {
      appStore: {
        name: Ta.s.appStore,
        ...VD.pc.appStore
      },
      googlePlay: {
        name: Ta.s.googlePlay,
        ...VD.pc.googlePlay
      },
      discord: {
        name: Ta.s.discord,
        ...VD.pc.discord
      }
    };

    function Ya(DD) {
      let {
        warnings: ED,
        subscriptions: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return (0, mE.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [ED.map((DD => (0, mE.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: cD(DD)
        }, DD))), null === aD && (0, mE.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: cD("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== aD && aD.length > 0 && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: cD("auth:deleteAccountStoreSubscriptions")
          }), (0, mE.jsx)(la.b, {
            className: "DeleteAccountSubtitleLinks",
            links: aD.map((DD => {
              let {
                store: ED,
                managementUrl: aD
              } = DD;
              return {
                ...ha[ED],
                url: aD
              }
            }))
          })]
        })]
      })
    }

    function Ua(DD) {
      let {
        deletion: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, sD.H)(), mD = DD => null === DD ? "" : (0, sD.d)(cD.code, ED.message, DD, {
        dateStyle: "medium"
      });
      return (0, mE.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [aD(ED.message, {
          date: mD(ED.erasesAt),
          until: mD(ED.keptUntil),
          reviewDate: mD(ED.reviewAt)
        }), (0, mE.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: aD("auth:accountDeletionFooter")
        })]
      })
    }
    var pa = aD(7940);

    function ga() {
      const {
        userContext: DD,
        isUserContextUpdating: ED
      } = (0, kD.d)(), {
        t: aD
      } = (0, sD.H)(), [mD, TD] = (0, cD.useState)(!1), [vD, ID] = (0, cD.useState)(null), [uD, yD] = (0, cD.useState)(null), CD = (0, fa.e)(), FD = ED || mD, jD = mD || ED && (null === uD || void 0 === uD ? void 0 : uD.account) === DD.whamm;
      return (0, mE.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, mE.jsxs)(ra.e, {
          onClick: async function() {
            if (!mD) {
              TD(!0);
              try {
                const ED = await async function() {
                  const [ED, cD] = await Promise.all([(0, Ta.e)(), Oa(DD)]);
                  if (!CD.current) return oa.c.ok();
                  const mD = (0, yE.e)(DD.getPlayerName(), !nD.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await rE.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: mD
                        }
                      },
                      subtitle: (0, mE.jsx)(Ya, {
                        warnings: Za(DD.hasLogin(), cD),
                        subscriptions: ED
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: cD ? aD("auth:deleteAccountTypedConfirm", {
                        playerName: mD
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return oa.c.ok();
                  const kD = await (0, nE.postJsonWithMetricsCookiesAndJsonResponse)(`${ia.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: SD.d.get("gameState")
                  }, {
                    retries: 3
                  }, DD.getMetricsCookies());
                  if (kD.error) return oa.c.error(kD.error);
                  const {
                    deletion: TD
                  } = kD;
                  return await rE.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, mE.jsx)(Ua, {
                      deletion: TD
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, bD.isDiscordClient)() && (0, za.r)("User deleted their account"), pa.e.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), yD({
                    account: DD.whamm
                  }), (0, La.c)(DD.whamm, {
                    keepStoredGuest: !0
                  }), oa.c.ok()
                }(), cD = ED.isError() ? ED.asError().message : null;
                ID(cD)
              } catch (ED) {
                console.error("Failed to delete account:", ED), ID(aD("auth:genericDeleteAccountError"))
              }
              TD(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: FD,
          children: [aD("auth:deleteAccount"), jD ? (0, mE.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, mE.jsx)(DE.c, {})
          }) : (0, mE.jsx)(ZD.e, {
            name: "arrow-up-right-from-square"
          })]
        }), vD && (0, mE.jsx)("div", {
          className: "DeleteAccountError",
          children: vD
        })]
      })
    }

    function Za(DD, ED) {
      const aD = DD ? ["auth:deleteAccountPromptWarning"] : [ED ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, bD.isDiscordClient)() ? [...aD, "auth:discordActivityKickWarning"] : aD
    }
    async function Oa(DD) {
      try {
        const {
          accountCreatedAt: ED
        } = await (0, xa.l)(AE.b.getPlayerProfile(DD, {
          lowerCaseName: DD.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== ED && Date.now() - ED >= 7 * PE.g
      } catch (ED) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", ED), !0
      }
    }
    var da = aD(3386),
      Dc = aD(3882),
      Ec = aD(3876);

    function ac() {
      const {
        t: DD
      } = (0, sD.H)(), {
        blockNonFriends: ED
      } = (0, SD.n)(["blockNonFriends"]), {
        userContext: aD
      } = (0, kD.d)(), [mD, TD] = (0, cD.useState)(!1), [vD, nD] = (0, cD.useState)(!1);
      return (0, mE.jsx)(EE.d, {
        label: DD("settingsMenu:blockNonFriends"),
        circleInfoText: DD("settingsMenu:blockNonFriendsInfo"),
        note: vD ? DD("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: ED,
        disabled: mD,
        onClick: DD => {
          (0, JD.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: DD ? "on" : "off"
          }), TD(!0), nD(!1), AE.b.setBlockNonFriends(aD, DD).then((() => {
            SD.d.set({
              blockNonFriends: DD
            })
          })).catch((DD => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", DD), nD(!0)
          })).finally((() => {
            TD(!1)
          }))
        }
      })
    }

    function cc() {
      const {
        t: DD
      } = (0, sD.H)(), {
        data: ED,
        failed: aD
      } = (0, ca.i)(da.c, !0), cD = null === ED ? null : (0, da.f)(ED);
      return (0, mE.jsxs)(mE.Fragment, {
        children: [(0, mE.jsx)(ac, {}), (0, mE.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, mE.jsx)("div", {
            className: "AccountSettingsLabel",
            children: DD("settingsMenu:blockedAndIgnoredPlayers")
          }), null === cD && !aD && (0, mE.jsx)(DE.c, {}), null === cD && aD && (0, mE.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [DD("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, mE.jsx)(gD.h, {
              className: "SmallTextLight",
              onClick: () => {
                da.c.refresh()
              },
              children: DD("general:tryAgain")
            })]
          }), 0 === (null === cD || void 0 === cD ? void 0 : cD.length) && (0, mE.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: DD("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== cD && cD.length > 0 && (0, mE.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: cD.map((ED => {
              let {
                name: aD,
                exclusion: cD
              } = ED;
              const mD = Ec.g[cD];
              return (0, mE.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, mE.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: aD
                }), (0, mE.jsx)(gD.i, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, Dc.f)(mD, aD, {
                      chatMessage: null
                    })
                  },
                  children: DD(Ec.k[mD].text)
                })]
              }, aD)
            }))
          })]
        })]
      })
    }
    const mc = (0, cD.memo)((function(DD) {
      var ED;
      let {
        inGame: aD
      } = DD;
      const {
        t: mD,
        selectedLanguage: TD
      } = (0, sD.H)(), {
        hideSocialLocationFrom: vD,
        directMessagesOff: ID,
        accountTooNewToDirectMessage: uD
      } = (0, SD.n)(["hideSocialLocationFrom", "directMessagesOff", "accountTooNewToDirectMessage"]), yD = (0, ME.d)(), CD = (0, Ea.usePurchasesAllowed)(), FD = (0, Xa.h)();
      (0, hE.g)();
      const jD = (0, TE.b)(),
        {
          userContext: VD,
          isUserContextUpdating: eD
        } = (0, kD.d)();
      (0, VE.i)();
      const bD = (0, PE._b)((0, sD.p)(TD.code, "general:timeLeft"), VD.superRankInfo),
        WD = null === (ED = na(!0)) || void 0 === ED ? void 0 : ED.text,
        wD = Date.now(),
        MD = (0, tE.f)(wD),
        AD = (0, GE.t)(wD),
        PD = (0, tE.d)(wD),
        ND = (0, GE.m)(MD.id),
        {
          purchasing: GD,
          error: tD,
          purchase: KD
        } = (0, IE.e)(uE.d),
        HD = PD && (0, mE.jsxs)(gD.m, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, Da.b)({
              productId: AD.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, mE.jsx)(GE.g, {}), mD(ND.giftKey)]
        }),
        QD = (0, GE.k)(VD.getPlayerRanks(), wD),
        rD = (0, GE.q)(VD.superRankInfo, wD),
        qD = function() {
          var DD;
          return (0, iE.d)(xE.sb, (null !== (DD = (0, fE.h)()) && void 0 !== DD ? DD : zE.i).settingsLine)
        }(),
        BD = (0, lE.c)(null !== rD && void 0 !== rD ? rD : wD, "superRankEnds:settingsLine"),
        RD = MD.id !== NE.q.id || (0, PE.pc)(VD.superRankInfo),
        XD = RD && !QD && (0, PE.pc)(VD.superRankInfo) ? VD.superRankInfo : null,
        oD = bD ? mD("general:timeLeft", {
          time: bD
        }) : !(RD && CD) && WD,
        [LD, xD] = (0, cD.useState)(!1),
        [iD, zD] = (0, cD.useState)(!1),
        fD = (0, cD.useRef)(null);
      (0, vE.c)(fD, aD);
      const lD = (0, bE.h)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        hD = VD !== nE.NULL_USER_CONTEXT && !VD.isLoggedIn() && 0 !== (null === lD || void 0 === lD ? void 0 : lD.length),
        [YD, UD] = (0, cD.useState)([]),
        [pD, OD] = (0, cD.useState)(!1),
        dD = VD.playerHasRank("youtuber"),
        aE = (0, cD.useCallback)((() => AE.b.getPlayerProfile(VD, {
          lowerCaseName: VD.getPlayerName().toLowerCase()
        }).then((DD => {
          UD(DD.socialLinks)
        })).catch((DD => {
          console.error("Failed to refresh social links", DD)
        }))), [VD]);
      (0, cD.useEffect)((() => {
        const DD = setInterval(jD, 1e3);
        return () => {
          clearInterval(DD)
        }
      }), [jD]), (0, cD.useEffect)((() => {
        if (!dD || eD) return;
        let DD = !1;
        return OD(!0), UD([]), AE.b.getPlayerProfile(VD, {
          lowerCaseName: VD.getPlayerName().toLowerCase()
        }).then((ED => {
          DD || UD(ED.socialLinks)
        })).catch((DD => {
          console.error("Failed to load social links", DD)
        })).finally((() => {
          DD || OD(!1)
        })), () => {
          DD = !0
        }
      }), [dD, eD, VD]);
      const cE = (0, mE.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [mD("homePage:discordNamePopupTitle"), (0, mE.jsxs)(CE.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, SE.g)({
            name: VD.getPlayerName()
          }),
          showPress: !0,
          ...(0, VE.d)(VD, {
            closeMenus: !aD,
            plainClicksOnly: !0
          }),
          children: [(0, mE.jsx)(ZD.e, {
            name: "arrow-up-right-from-square"
          }), " ", mD(aD ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, mE.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [aD && (0, mE.jsx)(Ca.c, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: mD("settingsMenu:accountSettingsInGameWarning")
        }), aD && (0, mE.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [cE, (0, mE.jsx)(jE, {})]
        }), (0, mE.jsxs)("div", {
          ref: fD,
          className: ya()("AccountSettingsLockable", {
            AccountSettingsLocked: aD
          }),
          "data-pad-ignore": aD || void 0,
          children: [!aD && (0, mE.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [cE, (0, mE.jsx)(wE.d, {})]
          }), (0, mE.jsx)(EE.d, {
            label: (() => {
              if ((0, HE.m)(vD)) {
                const DD = (0, sD.p)(TD.code, "general:timeLeft"),
                  ED = (0, PE.U)(DD, Date.now(), vD + HE.k);
                return `${mD("settingsMenu:hideSocialLocation")} (${mD("general:timeLeft",{time:ED})})`
              }
              return mD("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const DD = !(0, HE.m)(vD);
              (0, JD.reportAnalyticsClick)({
                id: "social.hide_location",
                value: DD ? "on" : "off"
              }), xD(!0), AE.b.setHideSocialLocation(VD, DD).then((() => {
                SD.d.set({
                  hideSocialLocationFrom: DD ? Date.now() : null
                })
              })).finally((() => {
                xD(!1)
              }))
            },
            checked: (0, HE.m)(vD),
            disabled: LD
          }), eE.y && null === yD && !uD && (0, mE.jsx)(EE.d, {
            label: mD("directMessage:allowSetting"),
            onClick: DD => {
              (0, JD.reportAnalyticsClick)({
                id: "social.allow_direct_messages",
                value: DD ? "on" : "off"
              }), zD(!0), AE.b.setDirectMessagesOff(VD, !DD).then((() => {
                SD.d.set({
                  directMessagesOff: !DD
                })
              })).catch((DD => {
                console.error("Failed to change whether friends can message the player", DD)
              })).finally((() => {
                zD(!1)
              }))
            },
            checked: !ID,
            disabled: iD
          }), dD && (0, mE.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, mE.jsx)("div", {
              className: "AccountSettingsLabel",
              children: mD("settingsMenu:socialLinks")
            }), pD && (0, mE.jsx)(DE.c, {}), !pD && (0, mE.jsx)(Fa.e, {
              socialLinks: YD,
              editable: !0,
              userContext: VD,
              onLinksUpdated: aE
            })]
          }), !aD && (0, mE.jsxs)("div", {
            className: "SettingBox",
            children: [(0, mE.jsx)("div", {
              className: "AccountSettingsLabel",
              children: mD(hD ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, mE.jsx)(WE.e, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, sE.f)(VD) && (0, mE.jsxs)(mE.Fragment, {
              children: [(0, mE.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, mE.jsx)(sE.b, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, mE.jsx)(ga, {})]
          }), aD && (0, mE.jsx)(ga, {}), null !== XD && (0, mE.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, mE.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, mE.jsx)(GE.d, {
                tierId: XD.tier
              })
            }), (0, mE.jsx)(ZE, {})]
          }), !QD && CD && (0, mE.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, mE.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, mE.jsx)(GE.d, {
                tierId: MD.id
              })
            }), null !== rD && (0, mE.jsx)(KE.c, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: rD,
              timeLeft: qD ? BD : void 0
            }), (0, mE.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, mE.jsxs)(gD.m, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, dE.s)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, mE.jsx)(GE.g, {}), mD(null !== rD ? "store:upgradeToHyperRank" : ND.getKey)]
              }), null !== rD && (0, mE.jsx)(LE, {
                className: "AccountSettingsHyperRankProlong"
              }), HD]
            }), (0, mE.jsx)(Xa.d, {
              ...FD
            })]
          }), QD && (0, mE.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, mE.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, mE.jsx)(GE.d, {
                tierId: MD.id
              }), oD && (0, mE.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", oD, ")"]
              })]
            }), RD && (0, mE.jsx)(ZE, {}), CD && PD && (0, mE.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, PE.pc)(VD.superRankInfo) && (0, mE.jsx)(Sa, {
                subscribable: MD.id === NE.f.id,
                days: AD.product.days,
                price: AD.price,
                buying: GD,
                onBuyDays: () => {
                  KD(AD.id, "accountSettings")
                }
              }), HD]
            }), tD && (0, mE.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: mD(tD)
            }), (0, mE.jsx)(Xa.d, {
              ...FD
            })]
          }), (0, mE.jsx)(OE.b, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, mE.jsx)(Ha, {}), (0, mE.jsx)(Ra, {}), (0, mE.jsx)(ea, {}), nD.featureFlags.useSocialFeatures && (0, mE.jsx)(cc, {})]
        })]
      })
    }));
    var kc = aD(5006),
      Tc = aD(39923),
      vc = aD(6082),
      nc = aD(1559),
      sc = aD(1991),
      Ic = aD(2820),
      uc = aD(13830),
      yc = aD(39934);

    function Sc() {
      const {
        t: DD
      } = (0, sD.H)();
      return (0, Ic.j)("localPlayerAlive") ? (0, mE.jsx)(uc.b, {
        icon: "camera-alt",
        title: DD("screenshotMode:title"),
        sub: DD("screenshotMode:entrySub"),
        onClick: yc.e
      }) : null
    }
    var Cc = aD(39943),
      Fc = aD(39949);
    const jc = [.8, .9, 1, 1.1, 1.25];

    function Vc(DD, ED) {
      if (null !== DD && "site" !== DD) return ED("disableChat" === DD ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const ec = (0, cD.memo)((function(DD) {
      let {
        inGame: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: cD
      } = (0, sD.H)(), {
        clientEscMenuOptions: mD,
        showDebugOverlay: kD,
        isTouchScreen: TD
      } = (0, SD.n)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), ID = (0, vD.l)("hideCoordinates"), uD = (0, ME.d)(), yD = (0, Fc.g)(mD, TD);
      let CD = "settingsMenu:showCoordinates",
        FD = "settingsMenu:showChunkCoordinates";

      function jD(DD) {
        const ED = new Intl.DisplayNames([DD], {
          type: "language"
        }).of(DD);
        return ED.charAt(0).toUpperCase() + ED.slice(1)
      }
      return ID && (CD = "settingsMenu:showCoordinatesHidden", FD = "settingsMenu:showChunkCoordinatesHidden"), (0, mE.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [ED && (0, kc.e)() && (0, mE.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mE.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: aD("settingsMenu:inviteLink")
          }), (0, mE.jsx)(Tc.e, {})]
        }), (0, mE.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mE.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: aD("settingsMenu:language")
          }), (0, mE.jsx)(vc.c, {
            options: Object.entries(sD.k).map((DD => {
              let [ED, aD] = DD;
              return {
                label: (0, mE.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, mE.jsx)("img", {
                    src: aD.flagImg,
                    alt: "flag"
                  }), (0, mE.jsxs)("span", {
                    children: [jD(ED), " ", (0, mE.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", ED, ")"]
                    })]
                  })]
                }),
                value: ED
              }
            })),
            value: cD.code,
            onChange: DD => {
              nc.g.get().setCurrentLanguage(DD.value)
            }
          })]
        }), (0, mE.jsx)(EE.g, {
          label: aD("settingsMenu:uiSize"),
          options: jc.map((DD => ({
            value: String(DD),
            label: `${Math.round(100*DD)}%`
          }))),
          value: String(mD.uiSize),
          onChange: DD => {
            SD.d.setClientEscMenuOptions({
              uiSize: Number(DD)
            })
          },
          circleInfoText: aD("settingsMenu:uiSizeInfo")
        }), ED && TD && (0, Cc.d)() && (0, mE.jsx)(Sc, {}), !(0, nD.isMobileApp)() && (0, sc.l)() && nD.featureFlags.useForceRotateForceFullscreenOverlay && (0, mE.jsx)(EE.d, {
          label: aD("settingsMenu:disableFullscreenMode"),
          checked: mD.disableFullscreen,
          onClick: DD => {
            SD.d.setClientEscMenuOptions({
              disableFullscreen: DD
            })
          }
        }), (0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mE.jsx)(EE.d, {
            label: aD(CD),
            checked: mD.showCoordinates,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                showCoordinates: DD
              })
            },
            disabled: ID
          }), (0, mE.jsx)(EE.d, {
            label: aD(FD),
            checked: mD.showChunkCoordinates,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                showChunkCoordinates: DD
              })
            },
            disabled: ID
          }), (0, mE.jsx)(EE.d, {
            label: aD("settingsMenu:showFps"),
            checked: mD.showFPS,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                showFPS: DD
              })
            }
          }), mD.experimentalNewHud && (0, mE.jsx)(EE.g, {
            label: aD("hudInfo:position"),
            options: VD.Db.filter((DD => (0, Fc.e)(DD, TD))).map((DD => ({
              value: DD,
              label: aD(`hudInfo:${DD}`)
            }))),
            value: yD,
            onChange: DD => {
              !async function(DD) {
                if ("topRight" === DD) {
                  const DD = rE.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await DD.getResult()) return
                }
                SD.d.setClientEscMenuOptions({
                  hudInfoPosition: DD
                })
              }(DD)
            },
            circleInfoText: aD("hudInfo:positionInfo"),
            note: "topRight" === yD ? aD("hudInfo:topRightNote") : void 0
          }), "site" !== uD && (0, mE.jsx)(EE.d, {
            label: aD("settingsMenu:showChat"),
            checked: null === uD && mD.showChat,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                showChat: DD
              })
            },
            disabled: null !== uD,
            note: Vc(uD, aD)
          }), (0, mE.jsx)(EE.d, {
            label: aD("settingsMenu:showDebugOverlay"),
            checked: kD,
            onClick: DD => {
              SD.d.set({
                showDebugOverlay: DD
              })
            }
          }), (0, mE.jsx)(EE.d, {
            label: aD("settingsMenu:showNewItemIndicator"),
            checked: mD.showNewItemIndicator,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                showNewItemIndicator: DD
              })
            }
          }), (0, mE.jsx)(EE.d, {
            label: aD("settingsMenu:showTeamSymbols"),
            checked: mD.showTeamSymbols,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                showTeamSymbols: DD
              })
            },
            circleInfoText: aD("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, mE.jsx)(EE.d, {
          label: aD("settingsMenu:legacyNavigationBar"),
          checked: mD.legacyNavigationBar,
          onClick: DD => {
            SD.d.setClientEscMenuOptions({
              legacyNavigationBar: DD
            })
          },
          circleInfoText: aD("settingsMenu:legacyNavigationBarInfo")
        }), (0, mE.jsx)(EE.d, {
          label: aD("newHud:setting"),
          checked: mD.experimentalNewHud,
          onClick: DD => {
            SD.d.setClientEscMenuOptions({
              experimentalNewHud: DD
            }), (0, JD.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: DD ? "on" : "off"
            })
          },
          circleInfoText: aD("newHud:settingInfo")
        })]
      })
    }));

    function bc(DD) {
      return `${Math.round(100*DD)}%`
    }
    const Wc = (0, cD.memo)((function() {
      const {
        t: DD
      } = (0, sD.H)(), {
        soundVolume: ED,
        musicVolume: aD,
        clientEscMenuOptions: cD
      } = (0, SD.n)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, mE.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mE.jsx)(EE.i, {
            name: DD("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: aD,
            onChange: DD => {
              SD.d.set({
                musicVolume: Math.round(100 * DD) / 100
              })
            },
            format: bc
          }), (0, mE.jsx)(EE.i, {
            name: DD("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: ED,
            onChange: DD => {
              SD.d.set({
                soundVolume: Math.round(100 * DD) / 100
              })
            },
            format: bc
          })]
        }), (0, mE.jsx)(EE.d, {
          label: DD("settingsMenu:showSoundDirections"),
          checked: cD.showSoundDirections,
          onClick: DD => {
            SD.d.setClientEscMenuOptions({
              showSoundDirections: DD
            })
          },
          circleInfoText: DD("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var wc = aD(1111),
      Mc = aD(3361),
      Ac = aD(3351);
    const Pc = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function Nc() {
      const {
        t: DD
      } = (0, sD.H)(), ED = (0, fa.e)(), {
        mobilePushNotificationsCanAsk: aD
      } = (0, SD.n)(["mobilePushNotificationsCanAsk"]), [mD, kD] = (0, cD.useState)(null), [TD, vD] = (0, cD.useState)(!1), [nD, ID] = (0, cD.useState)(null), [uD, yD] = (0, cD.useState)(!1), CD = (0, cD.useCallback)((() => {
        (0, Mc.e)().then((DD => {
          ED.current && (kD(DD), vD(!1))
        })).catch((DD => {
          console.error("Failed to load push notification targets:", DD), ED.current && vD(!0)
        }))
      }), [ED]), FD = (0, cD.useCallback)((() => {
        (0, Ac.i)().then((DD => {
          ED.current && ID((() => DD))
        }))
      }), [ED]);
      (0, cD.useEffect)((() => {
        CD()
      }), [CD]), (0, cD.useEffect)((() => {
        FD()
      }), [FD, aD]), (0, jD.e)(Mc.j, CD);
      const VD = null === mD ? [] : Object.keys(Pc).filter((DD => mD[DD] > 0));
      return (0, mE.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, mE.jsx)("div", {
          className: "SliderText",
          children: DD("notificationSettings:pushNotifications")
        }), null === mD && TD && (0, mE.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: DD("notificationSettings:pushTargetsLoadFailed")
        }), null !== mD && 0 === VD.length && (0, mE.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: DD("notificationSettings:pushTargetsNone")
        }), VD.length > 0 && (0, mE.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: VD.map((ED => {
            var aD;
            return (0, mE.jsx)("li", {
              children: DD(Pc[ED], {
                count: null !== (aD = null === mD || void 0 === mD ? void 0 : mD[ED]) && void 0 !== aD ? aD : 0
              })
            }, ED)
          }))
        }), null !== nD && (0, mE.jsx)(gD.h, {
          className: "PushNotificationSettingsButton",
          loading: uD,
          onClick: () => {
            yD(!0), nD().catch((DD => {
              console.error("Failed to turn on push notifications:", DD)
            })).finally((() => {
              ED.current && (yD(!1), FD())
            }))
          },
          children: DD("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Gc = aD(5273),
      tc = aD(3329),
      Kc = aD(2255);
    async function Hc() {
      return "dailyDropReminderAsked_" + (await nE.userContextManager.getCurrentUserContext()).whamm
    }

    function Qc(DD) {
      return async function(DD) {
        if (DD.remindersOn || (0, SD.g)(SD.d.get("gameState"))) return null;
        const ED = await Hc();
        if (null !== PD.h.getItem(ED)) return null;
        const [aD, cD] = await Promise.all([(0, Ac.i)().catch((DD => (console.error("Couldn't tell whether this device can take push notifications:", DD), null))), rc()]);
        if (null === aD && !cD) return null;
        if (null !== aD && ((0, tc.b)() || (0, Ac.j)())) return null;
        return {
          askedKey: ED,
          requester: aD
        }
      }(DD).catch((DD => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", DD), null)))
    }

    function rc() {
      return (0, Mc.e)().then((DD => DD.app + DD.browser + DD.msnPlay > 0), (DD => (console.error("Couldn't tell where push notifications reach this account:", DD), !0)))
    }
    async function qc(DD) {
      const ED = (0, Gc.p)({
          remindersOn: !0
        }),
        aD = null === DD ? Promise.resolve() : DD(),
        [cD, mD] = await Promise.allSettled([ED, aD]);
      "rejected" === cD.status && console.error("Failed to turn on Lucky Skin Block reminders:", cD.reason), "rejected" === mD.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", mD.reason), "rejected" !== cD.status && "rejected" !== mD.status || Kc.h.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const Bc = {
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
      Jc = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function Rc(DD) {
      let {
        setting: ED,
        value: aD
      } = DD;
      const {
        t: mD
      } = (0, sD.H)(), kD = (0, fa.e)(), [TD, vD] = (0, cD.useState)(null), [nD, ID] = (0, cD.useState)(!1), [uD, yD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        "remindersOn" === ED && (0, Ac.i)().then((DD => {
          kD.current && yD((() => DD))
        }), (DD => {
          console.error("Couldn't tell whether this device can take push notifications:", DD)
        }))
      }), [ED, kD]), (0, mE.jsx)(EE.d, {
        className: ya()({
          DailyDropSettingFailed: nD
        }),
        label: mD(Jc[ED].label),
        checked: null !== TD && void 0 !== TD ? TD : aD,
        note: nD ? mD("dailyDrop:settingFailed") : void 0,
        onClick: DD => {
          null === TD && (vD(DD), ID(!1), DD && null !== uD && uD().catch((DD => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", DD)
          })), (0, Gc.m)("daily_drop.setting", `${Jc[ED].reportAs}_${DD?"on":"off"}`), "remindersOn" === ED && Hc().then((DD => {
            PD.h.setItem(DD, !0)
          }), (DD => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", DD)
          })), (0, Gc.p)("hidden" === ED ? {
            hidden: DD
          } : {
            remindersOn: DD
          }).catch((DD => {
            console.error(`Failed to save the Lucky Skin Block's ${ED} setting:`, DD), kD.current && ID(!0)
          })).finally((() => {
            kD.current && vD(null)
          })))
        }
      })
    }
    const Xc = (0, cD.memo)((function() {
      const {
        t: DD
      } = (0, sD.H)(), {
        clientEscMenuOptions: ED
      } = (0, SD.n)(["clientEscMenuOptions"]), {
        userContext: aD
      } = (0, kD.d)(), cD = aD.dailyDrop;
      return (0, mE.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [nD.featureFlags.useSocialFeatures && (0, mE.jsx)(EE.g, {
          label: DD("notificationSettings:friendRequests"),
          options: wc.d.map((ED => ({
            value: ED,
            label: DD(Bc[ED].label)
          }))),
          value: ED.friendRequestNotifications,
          onChange: DD => {
            SD.d.setClientEscMenuOptions({
              friendRequestNotifications: DD
            })
          },
          circleInfoText: (0, mE.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: wc.d.map((ED => (0, mE.jsxs)("div", {
              children: [(0, mE.jsx)("b", {
                children: DD(Bc[ED].label)
              }), ": ", DD(Bc[ED].info)]
            }, ED)))
          })
        }), nD.featureFlags.useSocialFeatures && (0, mE.jsx)(EE.d, {
          label: DD("settingsMenu:showFriendOnlineToasts"),
          checked: ED.showFriendOnlineToasts,
          onClick: DD => {
            SD.d.setClientEscMenuOptions({
              showFriendOnlineToasts: DD
            })
          }
        }), null !== cD && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)(Rc, {
            setting: "remindersOn",
            value: cD.remindersOn
          }), (0, mE.jsx)(Rc, {
            setting: "hidden",
            value: cD.hidden
          })]
        }), (0, mE.jsx)(Nc, {})]
      })
    }));
    var oc = aD(879),
      Lc = aD(979),
      xc = aD(1059),
      ic = aD(11129),
      zc = aD(6482),
      fc = aD(28),
      lc = aD(1162),
      hc = aD(1193),
      Yc = aD(1170);

    function Uc() {
      const {
        t: DD
      } = (0, sD.H)(), {
        clientEscMenuOptions: ED
      } = (0, SD.n)(["clientEscMenuOptions"]), aD = (0, Yc.k)(lc.p), mD = (0, cD.useRef)({
        landscape: !1,
        portrait: !1
      });
      mD.current.landscape ||= (0, hc.e)(), mD.current.portrait ||= (0, hc.f)();
      const kD = function(DD, ED, aD) {
        return DD ? ED ? ["portrait", "landscape"] : ["portrait"] : aD ? ["landscape", "portrait"] : ["landscape"]
      }(aD, mD.current.landscape, mD.current.portrait);
      return (0, mE.jsx)(mE.Fragment, {
        children: kD.map((aD => {
          const cD = function(DD) {
              return "portrait" === DD ? "cameraFOVPortrait" : "cameraFOV"
            }(aD),
            mD = "portrait" === aD || kD.length > 1,
            TD = DD("portrait" === aD ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, mE.jsx)(EE.i, {
            name: mD ? `${DD("settingsMenu:fieldOfView")} (${TD})` : DD("settingsMenu:fieldOfView"),
            min: lc.k,
            max: lc.g,
            step: 1,
            initValue: ED[cD],
            onChange: DD => {
              SD.d.setClientEscMenuOptions("cameraFOVPortrait" === cD ? {
                cameraFOVPortrait: DD
              } : {
                cameraFOV: DD
              })
            }
          }, aD)
        }))
      })
    }
    var pc = aD(6965),
      gc = aD(39954);

    function Zc() {
      var DD;
      const {
        t: ED
      } = (0, sD.H)(), {
        clientEscMenuOptions: aD
      } = (0, SD.n)(["clientEscMenuOptions"]), [mD, kD] = (0, cD.useState)(!1), [TD, vD] = (0, cD.useState)(!1), nD = () => {
        kD((0, gc.H)()), vD((0, pc.g)("pixelScale"))
      };
      (0, cD.useEffect)((() => (nD(), (0, gc.R)(nD))), []), (0, jD.e)("appManagerUpdated|clientEscMenuOptions", nD);
      const ID = aD.pixelSmoothing && (TD || mD) ? (0, mE.jsx)(Oc, {
        on: !TD
      }) : null;
      return (0, mE.jsx)(EE.i, {
        name: ED("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (DD = aD.pixelScale) && void 0 !== DD ? DD : 1,
        onChange: DD => {
          const ED = DD !== SD.d.get("clientEscMenuOptions").pixelScale || (0, gc.G)();
          ED && (0, pc.h)("pixelScale"), SD.d.setClientEscMenuOptions({
            pixelScale: DD
          }), ED && (0, gc.h)()
        },
        circleInfoText: ED("settingsMenu:pixelScaleInfo"),
        note: mD ? ED("settingsMenu:pixelScaleLowered") : void 0,
        format: DD => `${DD}x`,
        labelAction: ID
      })
    }

    function Oc(DD) {
      let {
        on: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)();
      return (0, mE.jsx)(gD.Y, {
        ariaLabel: aD("settingsMenu:pixelScaleAutoLabel"),
        active: ED,
        pressed: ED,
        onClick: () => {
          ED ? (0, pc.h)("pixelScale") : ((0, pc.c)("pixelScale"), SD.d.setClientEscMenuOptions({
            pixelScale: (0, nD.getDeviceDefaultPixelScale)()
          })), (0, gc.h)()
        },
        children: aD("settingsMenu:pixelScaleAuto")
      })
    }
    var dc = aD(39968),
      Dm = aD(39973),
      Em = aD(39982);

    function am(DD) {
      var ED, mD, kD;
      let {
        minChunkAddDist: TD,
        getValue: ID,
        onChange: uD,
        setApplySettingsCallback: yD
      } = DD;
      const {
        t: CD
      } = (0, sD.H)(), {
        clientEscMenuOptions: FD
      } = (0, SD.n)(["clientEscMenuOptions", "showDistantNametags"]), [, bD] = (0, cD.useReducer)((DD => DD + 1), 0);
      (0, jD.e)("updatedChunkLoadDist", bD);
      const wD = (0, cD.useRef)(FD.antiAliasing),
        MD = (0, cD.useRef)(FD.useWebGpu),
        [AD, ND] = (0, cD.useState)(null),
        [GD, tD] = (0, cD.useState)(!1),
        [KD, HD] = (0, cD.useState)((() => (0, zc.d)(nD.featureFlags.settings.canUseShaderPacks))),
        [qD] = (0, cD.useState)((() => SD.d.isWebGpuDefaultOff())),
        [BD] = (0, cD.useState)(Lc.l),
        [JD] = (0, cD.useState)(xc.f),
        [RD] = (0, cD.useState)((() => !0 === PD.h.getItem(VD.Fc)));
      (0, cD.useEffect)((() => {
        let DD = !1;
        return (0, nD.hasUsableWebGpuAdapter)().then((async ED => {
          const aD = !ED && await (0, Em.f)();
          DD || (ND(ED || aD), tD(aD))
        })), (0, zc.g)(nD.featureFlags.settings.canUseShaderPacks) && (0, ic.g)().then((async ED => {
          const cD = null !== ED && await async function(DD) {
            const [{
              isShaderPackActive: ED
            }, {
              loadPageShaderPackCompiler: cD
            }] = await Promise.all([aD.e(208).then((() => aD(11122))), Promise.all([aD.e(107), aD.e(204), aD.e(207)]).then((() => aD(11084)))]);
            return ED(DD, await cD())
          }(ED);
          DD || HD(cD)
        })), () => {
          DD = !0
        }
      }), []);
      const XD = (!(KD && !RD) || !GD) && AD,
        oD = function(DD, ED, aD, cD, mD, kD) {
          return kD ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(DD, ED) {
            return DD && !ED
          }(aD, cD) && !0 === ED ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== ED ? "settingsMenu:newWebGpu" : mD ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: DD && !1 !== ED,
            disabled: !0 !== ED
          }
        }(FD.useWebGpu, XD, KD, qD, BD, JD),
        LD = (0, vD.l)("lightingOverride"),
        xD = !(0, eD.L)(LD);
      let iD = "settingsMenu:enableLighting";
      xD && (iD = LD ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const zD = DD => {
          var ED, aD;
          const cD = null !== (ED = DD.antiAliasing) && void 0 !== ED ? ED : FD.antiAliasing,
            mD = null !== (aD = DD.useWebGpu) && void 0 !== aD ? aD : FD.useWebGpu,
            kD = cD !== wD.current || mD !== MD.current;
          yD(kD ? EE.k : null)
        },
        fD = (0, vD.l)("fogChunkDistanceOverride"),
        lD = (0, vD.l)("fogBlockDistanceOverride"),
        hD = !(0, eD.L)(fD) || !(0, eD.L)(lD),
        YD = hD ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [UD, pD] = (0, WD.d)(TD),
        [gD, ZD] = (0, Dm.e)(TD),
        OD = CD("settingsMenu:chunkLoadDistanceDeviceLimit"),
        dD = Math.min(null !== (ED = ID("chunkHorizAddDist")) && void 0 !== ED ? ED : TD[0], gD),
        [DE] = (0, cD.useState)((() => QD("chunkHorizAddDist"))),
        [cE] = (0, cD.useState)((() => QD("chunkVertAddDist"))),
        kE = !hD && function(DD, ED) {
          return !0 === DD.showFog && DD.fogChunkDistance > ED
        }(FD, dD);
      return (0, mE.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mE.jsx)(EE.i, {
            name: CD("settingsMenu:horizontalChunkLoadDistance"),
            min: TD[0],
            max: UD,
            selectableMax: gD,
            cappedNote: OD,
            cappedNoteOnPush: !0,
            formatLabel: rD(gD, DE, TD),
            step: 1,
            initValue: dD,
            onChange: DD => {
              !0 === ID("showFog") && DD < ID("fogChunkDistance") && uD("fogChunkDistance", DD), uD("chunkHorizAddDist", DD, DE.toSave(DD, gD, TD)), fc.l.Ou("updatedChunkLoadDist")
            },
            circleInfoText: CD("settingsMenu:chunkLoadDistanceInfo")
          }), (0, mE.jsx)(EE.i, {
            name: CD("settingsMenu:verticalChunkLoadDistance"),
            min: TD[1],
            max: pD,
            selectableMax: ZD,
            cappedNote: OD,
            cappedNoteOnPush: !0,
            formatLabel: rD(ZD, cE, TD),
            step: 1,
            initValue: Math.min(null !== (mD = ID("chunkVertAddDist")) && void 0 !== mD ? mD : TD[1], ZD),
            onChange: DD => {
              uD("chunkVertAddDist", DD, cE.toSave(DD, ZD, TD)), fc.l.Ou("updatedChunkLoadDist")
            },
            circleInfoText: CD("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mE.jsx)(EE.d, {
            label: CD(YD),
            checked: FD.showFog,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                showFog: DD
              })
            },
            disabled: hD,
            className: ya()({
              SettingBoxWarning: kE
            })
          }), (0, mE.jsx)(EE.i, {
            name: CD("settingsMenu:fogChunkDistance"),
            min: TD[0],
            max: oc.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (kD = FD.fogChunkDistance) && void 0 !== kD ? kD : TD[0],
            onChange: DD => {
              SD.d.setClientEscMenuOptions({
                fogChunkDistance: DD
              }), fc.l.Ou("fogChunkDistanceChanged", DD)
            },
            circleInfoText: CD("settingsMenu:fogChunkDistanceInfo"),
            disabled: hD || !1 === ID("showFog"),
            className: ya()({
              SettingBoxWarning: kE
            })
          }), kE && (0, mE.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: CD("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mE.jsx)(Uc, {}), (0, mE.jsx)(Zc, {})]
        }), (0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mE.jsx)(EE.d, {
            label: CD("settingsMenu:chunkFadeIn"),
            checked: FD.chunkFadeIn,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                chunkFadeIn: DD
              })
            },
            circleInfoText: CD("settingsMenu:chunkFadeInInfo")
          }), aE.devTools.supports("chunkBorders") && (0, mE.jsx)(EE.d, {
            label: CD("settingsMenu:showChunkBorders"),
            checked: FD.showChunkBorders,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                showChunkBorders: DD
              })
            },
            circleInfoText: CD("settingsMenu:showChunkBordersInfo")
          }), (0, mE.jsx)(EE.d, {
            label: CD(iD),
            checked: FD.enableLighting,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                enableLighting: DD
              })
            },
            disabled: xD
          }), (0, mE.jsx)(EE.d, {
            label: CD("settingsMenu:disableViewBobbing"),
            checked: FD.disableBobbing,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                disableBobbing: DD
              })
            },
            circleInfoText: CD("settingsMenu:disableViewBobbingInfo")
          }), (0, mE.jsx)(EE.d, {
            label: CD("settingsMenu:antiAliasing"),
            checked: FD.antiAliasing,
            onClick: DD => {
              zD({
                antiAliasing: DD
              }), (0, pc.h)("antiAliasing"), SD.d.setClientEscMenuOptions({
                antiAliasing: DD
              })
            },
            circleInfoText: CD("settingsMenu:antiAliasingInfo")
          }), (0, mE.jsx)(EE.d, {
            label: CD("settingsMenu:pixelSmoothing"),
            checked: FD.pixelSmoothing,
            onClick: DD => {
              SD.d.setClientEscMenuOptions({
                pixelSmoothing: DD
              })
            },
            circleInfoText: CD("settingsMenu:pixelSmoothingInfo")
          }), (0, mE.jsx)(EE.d, {
            label: CD("settingsMenu:distantNametags"),
            checked: (0, dc.c)(),
            onClick: DD => {
              SD.d.set({
                showDistantNametags: DD
              })
            },
            circleInfoText: CD("settingsMenu:distantNametagsInfo")
          }), (0, mE.jsx)(EE.d, {
            label: CD(oD.translationKey),
            checked: oD.checked,
            onClick: DD => {
              zD({
                useWebGpu: DD
              }), SD.d.setWebGpuSettingByToggle(DD)
            },
            circleInfoText: CD("settingsMenu:newWebGpuInfo"),
            disabled: oD.disabled
          })]
        })]
      })
    }
    var cm = aD(13801),
      mm = aD(39991),
      km = aD(13811),
      Tm = aD(13836),
      nm = aD(4e4);
    const sm = {
        color: 16777215,
        name: "white"
      },
      Im = {
        color: 0,
        name: "black"
      },
      um = [sm, {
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
      }, Im],
      ym = [Im, sm];

    function Sm(DD) {
      return `${DD} px`
    }

    function Cm(DD) {
      return `${DD}%`
    }

    function Fm(DD) {
      let {
        settings: ED,
        onChange: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), mD = (DD, cD) => {
        aD((0, nm.v)(ED, DD, cD))
      }, kD = function(DD, aD) {
        let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sm;
        const {
          min: kD,
          max: TD,
          step: vD
        } = nm.d[DD];
        return (0, mE.jsx)(EE.i, {
          name: aD,
          min: kD,
          max: TD,
          step: vD,
          initValue: ED[DD],
          format: cD,
          onChange: ED => {
            mD(DD, ED)
          }
        }, DD)
      }, TD = (DD, aD, kD) => (0, mE.jsx)(Tm.c, {
        label: DD,
        value: (0, nm.l)(ED[aD]),
        swatches: kD.map((DD => {
          let {
            color: ED,
            name: aD
          } = DD;
          return {
            colour: (0, nm.l)(ED),
            label: cD(`crosshairSettings:color_${aD}`)
          }
        })),
        customLabel: cD("crosshairSettings:customColor"),
        onChange: DD => {
          const ED = (0, nm.q)(DD);
          null !== ED && mD(aD, ED)
        }
      }), vD = ["lines", "dot", "circle"].filter((DD => ED[DD])), nD = (DD, aD, cD) => (0, mE.jsx)(EE.d, {
        label: aD,
        checked: ED[DD],
        disabled: 1 === vD.length && vD[0] === DD,
        circleInfoText: cD,
        onClick: ED => {
          mD(DD, ED)
        }
      }, DD), ID = "shapes" === ED.style;
      return (0, mE.jsxs)(mE.Fragment, {
        children: [(0, mE.jsx)(EE.g, {
          label: cD("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: cD("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: cD("crosshairSettings:styleShapes")
          }],
          value: ED.style,
          onChange: DD => {
            mD("style", DD)
          }
        }), TD(cD("crosshairSettings:color"), "color", um), kD("opacity", cD("crosshairSettings:opacity"), Cm), !ID && kD("size", cD("crosshairSettings:size"), Cm), ID && (0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [nD("lines", cD("crosshairSettings:lines")), ED.lines && kD("lineLength", cD("crosshairSettings:lineLength")), ED.lines && kD("lineThickness", cD("crosshairSettings:lineThickness")), ED.lines && kD("gap", cD("crosshairSettings:gap")), ED.lines && nD("tStyle", cD("crosshairSettings:tStyle"))]
        }), ID && (0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [nD("dot", cD("crosshairSettings:dot")), ED.dot && kD("dotSize", cD("crosshairSettings:dotSize"))]
        }), ID && (0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [nD("circle", cD("crosshairSettings:circle")), ED.circle && kD("circleRadius", cD("crosshairSettings:circleRadius")), ED.circle && kD("circleThickness", cD("crosshairSettings:circleThickness"))]
        }), (0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [kD("outline", cD("crosshairSettings:outline"), (DD => DD > 0 ? Sm(DD) : cD("crosshairSettings:off"))), ED.outline > 0 && TD(cD("crosshairSettings:outlineColor"), "outlineColor", ym)]
        }), nD("growOnClick", cD("crosshairSettings:growOnClick")), ID && nD("forGuns", cD("crosshairSettings:forGuns"), cD("crosshairSettings:forGunsInfo"))]
      })
    }
    var jm = aD(1606),
      Vm = aD(8052),
      em = aD(8155),
      bm = aD(8199),
      Wm = aD(8212);
    const wm = ["sky", "grass", "stone", "sand", "snow", "night"],
      Mm = "4rem";

    function Am(DD) {
      return {
        backgroundImage: `url(${DD})`,
        backgroundSize: `${Mm} ${Mm}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Pm(DD) {
      return {
        ...(() => {
          switch (DD) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Am(Vm);
            case "stone":
              return Am(em);
            case "sand":
              return Am(bm);
            case "snow":
              return Am(Wm);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Nm(DD) {
      return Object.freeze({
        ...nm.h,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...DD
      })
    }
    const Gm = [{
        id: "default",
        settings: nm.h
      }, {
        id: "cross",
        settings: Nm({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Nm({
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
        settings: Nm({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Nm({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Nm({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Nm({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Nm({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      tm = ["growOnClick", "forGuns"];
    var Km = aD(40007);

    function Hm(DD) {
      let {
        label: ED,
        selected: aD,
        onClick: cD,
        className: mD,
        style: kD,
        children: TD
      } = DD;
      return (0, mE.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": aD,
        title: ED,
        "aria-label": ED,
        "data-pad-focusable": !0,
        className: ya()("CrosshairBackdropSwatch", mD, {
          Selected: aD
        }),
        style: kD,
        onClick: cD,
        children: TD
      })
    }

    function Qm(DD) {
      let {
        backdrop: ED,
        onChange: aD,
        game: cD
      } = DD;
      const {
        t: mD
      } = (0, sD.H)();
      return (0, mE.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": mD("crosshairSettings:background"),
        children: [cD && (0, mE.jsx)(Hm, {
          label: mD("crosshairSettings:bg_game"),
          selected: cD.selected,
          onClick: cD.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, mE.jsx)(ZD.e, {
            name: "cube"
          })
        }), wm.map((DD => (0, mE.jsx)(Hm, {
          label: mD(`crosshairSettings:bg_${DD}`),
          selected: !(null !== cD && void 0 !== cD && cD.selected) && DD === ED,
          style: Pm(DD),
          onClick: () => {
            aD(DD)
          }
        }, DD)))]
      })
    }

    function rm(DD) {
      let {
        settings: ED,
        touch: aD,
        backdrop: cD,
        onChange: mD
      } = DD;
      const {
        t: kD
      } = (0, sD.H)(), TD = function(DD) {
        var ED;
        return null !== (ED = Gm.find((ED => (0, nm.u)(ED.settings, DD, tm)))) && void 0 !== ED ? ED : null
      }(ED);
      return (0, mE.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": kD("crosshairSettings:presets"),
        children: Gm.map((DD => {
          const vD = (null === TD || void 0 === TD ? void 0 : TD.id) === DD.id;
          return (0, mE.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": vD,
            "data-pad-focusable": !0,
            className: ya()("CrosshairPreset", {
              Selected: vD
            }),
            onClick: () => {
              mD(function(DD, ED) {
                return {
                  ...ED.settings,
                  growOnClick: DD.growOnClick,
                  forGuns: DD.forGuns
                }
              }(ED, DD))
            },
            children: [(0, mE.jsx)("div", {
              className: "CrosshairPresetStage",
              style: Pm(cD),
              children: (0, mE.jsx)(Km.b, {
                settings: DD.settings,
                touch: aD,
                inPreview: !0
              })
            }), (0, mE.jsx)("div", {
              className: "CrosshairPresetName",
              children: kD(`crosshairSettings:preset_${DD.id}`)
            })]
          }, DD.id)
        }))
      })
    }
    var qm = aD(2350);

    function Bm(DD, ED) {
      const [aD, mD] = (0, cD.useState)(!1), kD = () => {
        mD(!1)
      }, [TD, vD] = (0, cD.useState)(!1), nD = (0, cD.useRef)({
        growOnClick: DD.growOnClick,
        forGuns: DD.forGuns
      });
      (0, cD.useEffect)((() => {
        const ED = nD.current;
        nD.current = {
          growOnClick: DD.growOnClick,
          forGuns: DD.forGuns
        }, (DD.growOnClick && !ED.growOnClick || DD.forGuns && !ED.forGuns) && vD(!0)
      }), [DD.growOnClick, DD.forGuns]), (0, cD.useEffect)((() => {
        if (!TD) return;
        const DD = setTimeout((() => {
          vD(!1)
        }), 600);
        return () => {
          clearTimeout(DD)
        }
      }), [TD]);
      const sD = aD || TD;
      return {
        view: {
          pressed: sD,
          spread: sD && DD.forGuns && !DD.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: DD => {
            !DD.target.closest(ED) && (0, qm.d)(DD.currentTarget, DD.pointerId) && mD(!0)
          },
          onPointerUp: kD,
          onPointerCancel: kD,
          onLostPointerCapture: kD
        }
      }
    }

    function Jm(DD) {
      let {
        settings: ED,
        touch: aD,
        backdrop: cD,
        className: mD,
        children: kD,
        label: TD
      } = DD;
      const vD = Bm(ED, ".CrosshairStageControls");
      return (0, mE.jsxs)(Ca.c, {
        level: 2,
        className: ya()("CrosshairStage", mD),
        style: Pm(cD),
        ...vD.handlers,
        children: [(0, mE.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": TD,
          children: (0, mE.jsx)(Km.b, {
            settings: ED,
            touch: aD,
            inPreview: !0,
            ...vD.view
          })
        }), kD]
      })
    }
    var Rm = aD(2007);
    const Xm = "crosshairFullScreen";

    function om(DD) {
      let {
        settings: ED,
        touch: aD,
        backdrop: kD,
        onBackdrop: TD,
        inGame: vD,
        onChange: nD,
        onClose: ID
      } = DD;
      const {
        t: uD
      } = (0, sD.H)(), yD = (0, cD.useRef)(null);
      (0, jm.v)("popup", yD, ID),
      function(DD) {
        const ED = (0, cD.useRef)(DD);
        ED.current = DD, (0, cD.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [Xm]: !0
          }, "");
          let DD = !1;
          const aD = () => {
            DD = !0, ED.current()
          };
          return window.addEventListener("popstate", aD), () => {
            var ED;
            window.removeEventListener("popstate", aD), !DD && null !== (ED = window.history.state) && void 0 !== ED && ED[Xm] && window.history.back()
          }
        }), [])
      }(ID);
      const CD = (0, cD.useRef)(ID);
      CD.current = ID, (0, cD.useEffect)((() => {
        function DD(DD) {
          "Escape" === DD.key && (DD.stopPropagation(), CD.current())
        }
        return window.addEventListener("keydown", DD, !0), () => {
          window.removeEventListener("keydown", DD, !0)
        }
      }), []);
      const FD = Bm(ED, ".CrosshairFullScreenPanel"),
        [jD, VD] = (0, cD.useState)(!0),
        eD = jD && vD;
      (0, cD.useEffect)((() => {
        if (eD) return SD.d.set({
          crosshairGameView: !0
        }), () => {
          SD.d.set({
            crosshairGameView: !1
          })
        }
      }), [eD]);
      const [bD, WD] = (0, cD.useState)(!0);
      return (0, mD.createPortal)((0, mE.jsxs)("div", {
        ref: yD,
        className: "CrosshairFullScreen",
        style: eD ? void 0 : Pm(kD),
        ...FD.handlers,
        children: [(0, mE.jsx)(Km.b, {
          settings: ED,
          touch: aD,
          inEditor: !0,
          ...FD.view
        }), (0, mE.jsxs)(Ca.c, {
          level: 2,
          className: ya()("CrosshairFullScreenPanel", {
            Collapsed: !bD
          }),
          children: [(0, mE.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, mE.jsx)(Qm, {
              backdrop: kD,
              onChange: DD => {
                VD(!1), TD(DD)
              },
              game: vD ? {
                selected: eD,
                onSelect: () => {
                  VD(!0)
                }
              } : void 0
            }), (0, mE.jsx)(gD.Y, {
              className: "CrosshairPanelToggle",
              ariaLabel: uD(bD ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                WD(!bD)
              },
              children: (0, mE.jsx)(ZD.e, {
                name: bD ? "caret-up" : "pen"
              })
            }), (0, mE.jsx)(gD.h, {
              className: "CrosshairFullScreenDone",
              onClick: ID,
              padDefaultFocus: !0,
              children: uD("crosshairSettings:done")
            })]
          }), bD && (0, mE.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, mE.jsx)(rm, {
              settings: ED,
              touch: aD,
              backdrop: kD,
              onChange: nD
            }), (0, mE.jsx)(Fm, {
              settings: ED,
              onChange: nD
            })]
          })]
        })]
      }), (0, Rm.d)())
    }
    var Lm = aD(5020),
      xm = aD(40019);

    function im(DD) {
      let {
        settings: ED,
        onChange: aD
      } = DD;
      const {
        t: mD
      } = (0, sD.H)(), kD = (0, xm.j)(ED), [TD, vD] = (0, Lm.l)(), [nD, ID] = (0, cD.useState)(!1), uD = (0, cD.useRef)(null), [yD, SD] = (0, Lm.l)(), [CD, FD] = (0, cD.useState)(!1);
      return (0, mE.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, mE.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, mE.jsxs)(gD.Y, {
            className: ya()("CrosshairCopy", {
              ActiveSecondaryButton: TD
            }),
            onClick: () => {
              (0, Lm.i)(kD, {
                useShareSheet: !1,
                onOutcome: DD => {
                  ID("failed" === DD), "copied" === DD && vD()
                }
              })
            },
            children: [(0, mE.jsx)(ZD.e, {
              name: TD ? "check" : "copy"
            }), " ", mD(TD ? "general:copied" : "crosshairSettings:copy")]
          }), (0, mE.jsx)(dD.c, {
            className: "CrosshairPaste",
            domRef: uD,
            ariaLabel: mD("crosshairSettings:paste"),
            placeholderText: mD("crosshairSettings:paste"),
            onValueChange: DD => {
              const ED = (0, xm.h)(DD);
              FD(!ED && DD.trim().length >= xm.e), ED && (aD(ED), uD.current.value = "", SD())
            }
          })]
        }), nD && (0, mE.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: kD,
          "aria-label": mD("crosshairSettings:copy"),
          onFocus: DD => {
            DD.currentTarget.select()
          }
        }), (0, mE.jsxs)("div", {
          "aria-live": "polite",
          children: [CD && (0, mE.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: mD("crosshairSettings:pasteInvalid")
          }), yD && !CD && (0, mE.jsx)("div", {
            className: "CrosshairShareNote",
            children: mD("crosshairSettings:applied")
          })]
        })]
      })
    }
    var zm = aD(40021);
    let fm = "sky";

    function lm() {
      const {
        t: DD
      } = (0, sD.H)(), {
        isTouchScreen: ED,
        gameState: aD,
        clientEscMenuOptions: mD
      } = (0, SD.n)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), kD = (0, zm.m)(), [TD, vD] = (0, cD.useState)(fm), nD = DD => {
        fm = DD, vD(DD)
      }, [ID, uD] = (0, cD.useState)(!1);
      return (0, mE.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, mE.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, mE.jsx)(Jm, {
            className: "CrosshairPreviewStage",
            settings: kD,
            touch: ED,
            backdrop: TD,
            label: DD("crosshairSettings:preview"),
            children: (0, mE.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, mE.jsx)(Qm, {
                backdrop: TD,
                onChange: nD
              }), (0, mE.jsxs)(gD.Y, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  uD(!0)
                },
                children: [(0, mE.jsx)(ZD.e, {
                  name: "expand"
                }), " ", DD("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, mE.jsx)("div", {
          className: "SettingBox",
          children: (0, mE.jsx)(rm, {
            settings: kD,
            touch: ED,
            backdrop: TD,
            onChange: zm.g
          })
        }), (0, mE.jsx)(im, {
          settings: kD,
          onChange: zm.g
        }), ED && (0, mE.jsx)(km.d, {
          note: (0, mm.e)(ED, mD.touchActionButtons) ? DD("crosshairSettings:touchNote") : void 0
        }), (0, mE.jsx)(Fm, {
          settings: kD,
          onChange: zm.g
        }), ID && (0, mE.jsx)(om, {
          settings: kD,
          touch: ED,
          backdrop: TD,
          onBackdrop: nD,
          inGame: "inGame" === aD,
          onChange: zm.g,
          onClose: () => {
            uD(!1)
          }
        })]
      })
    }
    var hm = aD(13807),
      Ym = aD(8791),
      Um = aD(40025),
      pm = aD(7316),
      gm = aD(2734),
      Zm = aD(40028),
      Om = aD(10903),
      dm = aD(1115);
    const Dk = (0, cD.memo)((function() {
      const {
        clientEscMenuOptions: DD
      } = (0, SD.n)(["clientEscMenuOptions"]), {
        recording: ED,
        clipping: aD,
        hasClipBuffer: mD
      } = (0, Ic.j)("replayRecorder"), kD = (0, Ic.h)("connectedGame", (DD => DD.replay)), TD = (0, pm.q)(), nD = !1 === (0, vD.l)("canRecordReplays"), sD = !(0, Zm.k)();
      (0, cD.useEffect)((() => {
        ID.gameBridge.send("setRecorderPrefs", {
          clipping: DD.enableClipping,
          clipSeconds: DD.clipDurationSeconds
        })
      }), [DD.enableClipping, DD.clipDurationSeconds]);
      const uD = TD || kD,
        yD = !uD && !nD && !sD,
        FD = ED || yD,
        jD = yD,
        VD = jD && aD && !ED;

      function eD() {
        FD && ID.gameBridge.send("toggleRecording", null)
      }
      return (0, mE.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, mE.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mE.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: ED ? (0, mE.jsxs)(mE.Fragment, {
              children: [(0, mE.jsxs)(gD.R, {
                className: "ReplayViewerCategoryButton",
                onClick: eD,
                disabled: !FD,
                children: [(0, mE.jsx)("span", {
                  children: "Stop Recording"
                }), (0, mE.jsx)(gm.e, {
                  noaAction: "recordGame"
                })]
              }), (0, mE.jsx)(Um.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, mE.jsxs)(gD.h, {
              className: "ReplayViewerCategoryButton",
              onClick: eD,
              disabled: !FD,
              children: [(0, mE.jsx)("span", {
                children: "Start Recording"
              }), (0, mE.jsx)(gm.e, {
                noaAction: "recordGame"
              })]
            })
          }), sD && (0, mE.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: Om.b.appCantSave.text
          }), nD && !sD && (0, mE.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), uD && !ED && !sD && (0, mE.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, mE.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, mE.jsx)(EE.d, {
            label: "Enable clipping",
            checked: DD.enableClipping,
            disabled: !jD,
            onClick: function(DD) {
              jD && SD.d.setClientEscMenuOptions({
                enableClipping: DD
              })
            },
            className: ya()({
              SettingBoxDisabled: !jD
            })
          }), (0, mE.jsx)(EE.i, {
            name: "Clip duration (seconds)",
            min: dm.j,
            max: dm.f,
            step: dm.c,
            initValue: DD.clipDurationSeconds,
            onChange: function(DD) {
              SD.d.setClientEscMenuOptions({
                clipDurationSeconds: DD
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !jD || !DD.enableClipping
          })]
        }), (0, mE.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mE.jsxs)(gD.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              VD && ID.gameBridge.send("saveClip", null)
            },
            disabled: !VD,
            children: [(0, mE.jsx)("span", {
              children: "Record clip"
            }), (0, mE.jsx)(gm.e, {
              noaAction: "recordClip"
            })]
          }), DD.enableClipping && !mD && jD && !ED && (0, mE.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), ED && (0, mE.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, mE.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mE.jsxs)(gD.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, pm.m)(!0), CD.f.close()
            },
            disabled: TD,
            children: [(0, mE.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, mE.jsx)(gm.e, {
              noaAction: "replayViewerOpen"
            })]
          }), TD && (0, mE.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, mE.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mE.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, mE.jsx)("iframe", {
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

    function Ek(DD, ED) {
      const aD = 10 ** ED;
      return Math.round(DD * aD) / aD
    }

    function ak(DD, ED) {
      return `${Ek(DD,1)}x${Ek(ED,1)}`
    }

    function ck(DD, ED, aD, cD) {
      return `${ak(DD,ED)}+${Ek(aD,1)}+${Ek(cD,1)}`
    }

    function mk() {
      var DD, ED;
      const aD = [`inner ${ak(window.innerWidth,window.innerHeight)}`, `screen ${ak(window.screen.width,window.screen.height)}`],
        cD = window.visualViewport;
      cD && aD.push(`visual ${ck(cD.width,cD.height,cD.offsetLeft,cD.offsetTop)}@${Ek(cD.scale,2)}`), aD.push(`dpr ${Ek(window.devicePixelRatio,2)}`, "fullscreen " + ((0, sc.u)() ? "yes" : "no"));
      const mD = null === (DD = window.screen.orientation) || void 0 === DD ? void 0 : DD.type;
      mD && aD.push(`orientation ${mD}`);
      const kD = null !== (ED = document.getElementById("wasm-game-canvas")) && void 0 !== ED ? ED : document.getElementById("noa-canvas");
      if (kD) {
        const DD = kD.getBoundingClientRect(),
          ED = "hidden" === getComputedStyle(kD).visibility ? " hidden" : "";
        aD.push(`canvas ${ck(DD.width,DD.height,DD.left,DD.top)}${ED}`)
      } else aD.push("canvas none");
      return aD.join(" ")
    }
    let kk = null;
    const Tk = ["bug", "feedback"],
      vk = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      nk = ["idea", "balance", "like", "dislike", "other"],
      sk = {
        bug: vk,
        feedback: nk
      },
      Ik = ["minor", "moderate", "urgent"];
    const uk = ["image/png", "image/jpeg", "image/webp"],
      yk = [...uk, "video/mp4", "video/webm"];
    const Sk = {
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
      Ck = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Fk = aD(40036),
      jk = aD(1546);
    const Vk = 1024 * Number.parseInt("32KB", 10),
      ek = ["recentErrors", "deviceLines"];

    function bk(DD) {
      var ED;
      return (new TextEncoder).encode(null !== (ED = JSON.stringify(DD)) && void 0 !== ED ? ED : "").length
    }

    function Wk(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var DD, ED;
          const aD = null !== (DD = null === (ED = nE.userContextManager.peekCurrentUserContext()) || void 0 === ED ? void 0 : ED.getMetricsCookies()) && void 0 !== DD ? DD : null;
          return Vk - (null === aD ? 4096 : bk(aD) + 512)
        }(),
        aD = DD;
      for (const cD of ek) {
        if (bk(aD) <= ED) break;
        const DD = {
          ...aD.context
        };
        delete DD[cD], aD = {
          ...aD,
          context: DD
        }
      }
      return aD
    }
    var wk = aD(436),
      Mk = aD(715),
      Ak = aD(2048),
      Pk = aD(2388),
      Nk = aD(7967),
      Gk = aD(2606),
      tk = aD(1815),
      Kk = aD(1276);
    async function Hk(DD, ED) {
      let aD;
      const cD = new Promise((DD => {
        aD = setTimeout((() => {
          DD(!1)
        }), ED)
      }));
      try {
        return await Promise.race([DD.then((() => !0)), cD])
      } finally {
        clearTimeout(aD)
      }
    }
    var Qk = aD(1254),
      rk = aD(10504),
      qk = aD(1645),
      Bk = aD(8578),
      Jk = aD(4936),
      Rk = aD(1819);
    const Xk = [
      [Jk.x.Keyboard, "typing"],
      [Jk.x.KeysDisabled, "keys off"],
      [Jk.x.LookFrozen, "look frozen"],
      [Jk.x.ClicksSuppressed, "clicks swallowed"],
      [Jk.x.Qte, "qte"],
      [Jk.x.TouchControls, "touch controls"],
      [Jk.x.Menu, "menu"],
      [Jk.x.InventoryOpen, "inventory"],
      [Jk.x.ScreenshotMode, "screenshot mode"]
    ];

    function Lk(DD) {
      return `${Math.max(0,Math.round(DD/1e3))}s`
    }

    function xk(DD) {
      try {
        return (0, rk.i)(DD).slice(0, 60)
      } catch {
        return `block ${DD}`
      }
    }

    function ik(DD, ED) {
      switch (DD[ED + Bk.p.Rule]) {
        case Bk.Q.Default:
          return "game default";
        case Bk.Q.Cell:
          return "block rule";
        case Bk.Q.Type:
          return "block type rule";
        case Bk.Q.Area: {
          const aD = ED + Bk.p.Area,
            [cD, mD, kD] = [DD[aD], DD[aD + 1], DD[aD + 2]];
          return mD >= 1e4 ? `area rule ${cD}x${kD} full height` : `area rule ${cD}x${mD}x${kD}`
        }
        default:
          return `rule ${DD[ED+Bk.p.Rule]}`
      }
    }

    function zk(DD) {
      const ED = DD[Bk.p.Block];
      return 0 === ED ? "target none" : `target ${xk(ED)}, ${1===DD[Bk.p.CanChange]?"can":"can't"} change it (${ik(DD,0)})`
    }

    function fk() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: ED,
        oC: aD,
        refusedAtMs: cD
      } = (0, Rk.v)();
      if (null === ED || ED.length < Bk.p.Words) return;
      const mD = [zk(ED)];
      if (null === aD) mD.push("pointer never locked");
      else {
        const ED = Lk(DD - aD.atMs),
          cD = null === aD.qW ? "" : ` after ${Lk(aD.qW)} on`;
        mD.push(aD.locked ? `pointer lock on ${ED}` : `pointer lock off ${ED}${cD}`)
      }
      mD.push(null === cD ? "no refusal" : `last refusal ${Lk(DD-cD)} ago${function(DD){const ED=DD[Bk.p.Refused+Bk.p.Block],aD=1===DD[Bk.p.Refused+Bk.p.CanChange]?", can change it now":"";return 0===ED?"":` on ${xk(ED)} (${ik(DD,Bk.p.Refused)}${aD})`}(ED)}`);
      const kD = ED[Bk.p.Undos];
      mD.push(0 === kD ? "no server undo" : `server undos ${kD} in a minute, last ${Lk(ED[Bk.p.UndoAgeMs])} ago`), 1 === ED[Bk.p.AltHeld] && mD.push("alt held"), 1 === ED[Bk.p.BreakHeld] && mD.push("break held");
      const TD = ED[Bk.p.Capture],
        vD = Xk.filter((DD => {
          let [ED] = DD;
          return 0 !== (TD & ED)
        })).map((DD => {
          let [, ED] = DD;
          return ED
        }));
      mD.push(`capture ${0===vD.length?"none":vD.join("+")}`);
      const nD = (0, qk.q)();
      return mD.push(`open menus ${0===nD.length?"none":nD.join("+")}`), mD.join("; ").slice(0, Sk.breakStateLength)
    }
    var lk = aD(2566);
    async function hk(DD) {
      const ED = Sk,
        cD = (0, Kk.g)(),
        mD = {
          build: "" === cD ? String(wk.d) : `${wk.d}+${cD}`,
          client: Gk.o.client,
          site: bD.siteUsed,
          userAgent: navigator.userAgent.slice(0, ED.userAgentLength),
          language: nc.g.get().getCurrentLanguageCode()
        },
        kD = (0, Qk.v)();
      null !== kD && (mD.visitSessionId = kD);
      const TD = (0, Ak.c)().route.slice(0, ED.routeLength);
      "" !== TD && (mD.route = TD), mD.viewport = function() {
        var DD;
        return null !== (DD = kk) && void 0 !== DD ? DD : mk()
      }().slice(0, ED.stringLength);
      const vD = (0, Nk.j)();
      null !== vD && (mD.replayRecordingId = vD);
      const nD = Pk.appBridge.appHello;
      if (nD) {
        mD.app = {
          platform: nD.platform
        };
        const DD = [nD.appVersion, "" === nD.build ? "" : `(${nD.build})`].filter(Boolean).join(" ");
        "" !== DD && (mD.app.version = DD.slice(0, ED.stringLength))
      }
      const sD = (0, Rk.x)();
      null !== sD.renderBackend && (mD.renderBackend = sD.renderBackend.slice(0, ED.stringLength));
      const ID = (0, tk.e)();
      if (null !== ID.gameNameWithVariation) {
        mD.game = ID.gameNameWithVariation, null !== ID.lobbyName && (mD.lobby = (0, Mk.y)(ID.lobbyName) ? String(ID.lobbyName) : "private");
        const DD = function(DD) {
          if (null !== DD) try {
            return new URL(DD).host || void 0
          } catch {
            return
          }
        }(ID.websocketUrl);
        void 0 !== DD && (mD.serverId = DD.slice(0, ED.stringLength)), null !== sD.fps && (mD.fps = Math.round(10 * sD.fps) / 10), null !== sD.pingMs && (mD.pingMs = Math.round(sD.pingMs));
        const aD = fk();
        void 0 !== aD && (mD.breakState = aD)
      } else void 0 !== DD && "" !== DD && (mD.game = DD.slice(0, ED.stringLength));
      const uD = function() {
        const DD = Sk.recentErrorFieldLength;
        return (0, lk.n)().slice(-Sk.recentErrors).map((ED => {
          let {
            atMs: aD,
            kind: cD,
            code: mD,
            message: kD,
            fingerprint: TD
          } = ED;
          const vD = {
            atMs: Math.round(aD),
            kind: cD.slice(0, DD),
            code: mD.slice(0, DD),
            message: kD
          };
          return null !== TD && (vD.fingerprint = TD), vD
        }))
      }();
      uD.length > 0 && (mD.recentErrors = uD);
      const yD = await async function() {
        let DD;
        return await Hk((async () => {
          const ED = await aD.e(38).then((() => aD(14281)));
          await Hk(ED.clientHintsRead, 300), DD = ED.debugDeviceLines().slice(0, Sk.deviceLines).map((DD => DD.slice(0, Sk.deviceLineLength)))
        })().catch((DD => {
          console.warn("The player report's device lines didn't load", DD)
        })), 1500), DD
      }();
      return void 0 !== yD && (mD.deviceLines = yD), mD
    }
    var Yk = aD(7361);

    function Uk(DD) {
      const {
        maxAttachments: ED,
        contentTypes: aD
      } = function(DD) {
        return DD ? {
          maxAttachments: 2,
          contentTypes: uk
        } : {
          maxAttachments: 5,
          contentTypes: yk
        }
      }(DD);
      return {
        maxFiles: ED,
        contentTypes: aD,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function pk() {
      return Uk(function() {
        var DD;
        const ED = null === (DD = nE.userContextManager.peekCurrentUserContext()) || void 0 === DD ? void 0 : DD.signedInAccountId();
        return void 0 === ED || null === ED
      }())
    }

    function gk(DD, ED) {
      let {
        kind: aD,
        category: cD,
        severity: mD,
        text: kD,
        files: TD
      } = DD;
      if (!(aD in sk)) return "invalid";
      if (!sk[aD].includes(cD)) return "badCategory";
      if (! function(DD, ED) {
          return void 0 === ED || null === ED ? "bug" !== DD : Ik.includes(ED)
        }(aD, mD)) return "badSeverity";
      if (kD.length < ED.minTextLength) return "textTooShort";
      if (kD.length > ED.maxTextLength) return "textTooLong";
      if (TD.length > ED.maxFiles) return "tooManyAttachments";
      for (const vD of TD) {
        if (!ED.contentTypes.includes(vD.type)) return "attachmentTypeNotAllowed";
        if (vD.size < 1) return "invalid";
        if (vD.size > ED.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function Zk(DD, ED) {
      const aD = new Set,
        cD = new Set;
      return await Promise.all(DD.map((async DD => {
        const mD = ED[DD.index];
        void 0 === mD || cD.has(DD.index) || (cD.add(DD.index), await async function(DD, ED) {
          try {
            const aD = await fetch(DD.uploadUrl, {
                method: "PUT",
                headers: DD.headers,
                body: ED,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, jk.F)(Fk.s + (0, Fk.u)(ED.size))
              }),
              cD = aD.ok || 412 === aD.status;
            return cD || console.warn(`A player report attachment's upload was answered ${aD.status}`), cD
          } catch (aD) {
            return console.warn("A player report attachment didn't upload", aD instanceof Error ? aD.name : ""), !1
          }
        }(DD, mD) && aD.add(DD.index))
      }))), ED.flatMap(((DD, ED) => aD.has(ED) ? [] : [ED]))
    }

    function Ok(DD) {
      if (!(DD instanceof eE.e)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === DD.httpCode) {
        const ED = DD.responseBody,
          aD = function(DD) {
            return "string" === typeof DD && Ck.includes(DD)
          }(null === ED || void 0 === ED ? void 0 : ED.reason) ? ED.reason : "invalid";
        return "disabled" === aD ? ((0, Yk.e)(), {
          ok: !1,
          reason: aD
        }) : "rateLimited" === aD ? {
          ok: !1,
          reason: aD
        } : {
          ok: !1,
          reason: "refused",
          refusal: aD
        }
      }
      return 429 === DD.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === DD.httpCode || 400 === DD.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function dk(DD) {
      return (0, nE.postJsonWithMetricsCookiesAndJsonResponse)(`${ia.clientSideServerUrls.indexUrl}/index/player-report/submit`, DD, {
        retries: 0
      })
    }
    async function DT(DD) {
      try {
        if ((0, Yk.m)()) return {
          ok: !1,
          reason: "disabled"
        };
        const aD = {
            ...DD,
            text: DD.text.trim(),
            files: [...DD.files]
          },
          cD = gk(aD, pk());
        if (null !== cD) return {
          ok: !1,
          reason: "refused",
          refusal: cD
        };
        const mD = aD.files.map((DD => ({
            contentType: DD.type,
            byteLength: DD.size
          }))),
          kD = await hk(aD.game).catch((DD => (console.warn("A player report's context couldn't be read", DD), {}))),
          TD = {
            kind: aD.kind,
            category: aD.category,
            text: aD.text,
            attachments: mD,
            context: kD
          };
        let vD;
        void 0 !== aD.severity && (TD.severity = aD.severity);
        try {
          vD = await async function(DD) {
            const ED = Wk(DD);
            try {
              return await dk(ED)
            } catch (aD) {
              const cD = Wk(DD, 0);
              if (!(aD instanceof eE.e) || 413 !== aD.httpCode || JSON.stringify(cD) === JSON.stringify(ED)) throw aD;
              return await dk(cD)
            }
          }(TD)
        } catch (ED) {
          return Ok(ED)
        }
        const nD = !0 === vD.attachmentsRefused,
          sD = nD ? [] : await Zk(Array.isArray(vD.uploads) ? vD.uploads : [], aD.files);
        return {
          ok: !0,
          reportId: String(vD.reportId),
          attachmentsFailed: sD.length,
          attachmentsRefused: nD
        }
      } catch (aD) {
        return console.warn("A player report couldn't be sent", aD instanceof Error ? aD.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var ET = aD(5867),
      aT = aD(7366);
    const cT = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      mT = {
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
      kT = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      TT = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      vT = {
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
      nT = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      sT = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      IT = 1048576;

    function uT(DD) {
      return DD.contentTypes.some((DD => DD.startsWith("video/")))
    }

    function yT(DD) {
      return {
        min: String(DD.minTextLength),
        max: String(DD.maxFiles),
        size: String(Math.floor(DD.maxFileBytes / IT))
      }
    }
    const ST = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function CT(DD, ED) {
      return "attachmentTypeNotAllowed" !== DD || uT(ED) ? ST[DD] : "feedback:fileTypeImages"
    }
    var FT = aD(6761);
    const jT = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function VT(DD) {
      var ED;
      const aD = null === (ED = /\.([a-z0-9]+)$/i.exec(DD.name)) || void 0 === ED ? void 0 : ED[1].toLowerCase(),
        cD = "" === DD.type && void 0 !== aD ? jT[aD] : void 0;
      return void 0 === cD ? DD : new File([DD], DD.name, {
        type: cD,
        lastModified: DD.lastModified
      })
    }

    function eT(DD, ED) {
      return DD.contentTypes.some((DD => DD === ED))
    }

    function bT(DD) {
      let {
        files: ED,
        onChange: aD,
        limits: mD,
        disabled: kD
      } = DD;
      const {
        t: TD
      } = (0, sD.H)(), vD = (0, cD.useRef)(null), [nD, ID] = (0, cD.useState)(null), uD = yT(mD);
      return (0, mE.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, mE.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, mE.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [uT(mD) && TD("feedback:attachHintClips", uD), !uT(mD) && TD("feedback:attachHintImages", uD)]
          }), (0, mE.jsx)("input", {
            ref: vD,
            type: "file",
            accept: mD.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: DD => {
              var cD;
              const kD = Array.from(null !== (cD = DD.target.files) && void 0 !== cD ? cD : []);
              DD.target.value = "";
              const TD = function(DD, ED, aD) {
                const cD = [...DD];
                let mD = null;
                for (const kD of ED.map(VT)) {
                  let DD = null;
                  eT(aD, kD.type) ? 0 === kD.size ? DD = "invalid" : kD.size > aD.maxFileBytes ? DD = "attachmentTooLarge" : cD.length >= aD.maxFiles && (DD = "tooManyAttachments") : DD = "attachmentTypeNotAllowed", null === DD ? cD.push(kD) : mD ??= DD
                }
                return {
                  files: cD,
                  refusal: mD
                }
              }(ED, kD, mD);
              ID(TD.refusal), aD(TD.files)
            }
          }), (0, mE.jsx)(gD.h, {
            className: "PlayerFeedbackAttachButton",
            disabled: kD || ED.length >= mD.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, FT.f)(vD.current)
            },
            children: TD("feedback:attach")
          })]
        }), ED.length > 0 && (0, mE.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: ED.map(((DD, cD) => {
            return (0, mE.jsxs)(Ca.c, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, mE.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: DD.name
              }), (0, mE.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (mD = DD.size, mD >= IT ? `${(mD/IT).toFixed(1)} MB` : `${Math.max(1,Math.round(mD/1024))} KB`)
              }), (0, mE.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": TD("feedback:removeFile", {
                  name: DD.name
                }),
                onClick: () => {
                  ID(null), aD(ED.filter(((DD, ED) => ED !== cD)))
                },
                children: (0, mE.jsx)(ZD.e, {
                  name: "xmark"
                })
              })]
            }, `${cD}:${DD.name}`);
            var mD
          }))
        }), null !== nD && (0, mE.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: TD(CT(nD, mD), uD)
        })]
      })
    }

    function WT(DD, ED, aD) {
      return DD.attachmentsRefused && ED > 0 ? "feedback:sentWithoutAttachments" : DD.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : sT[aD]
    }

    function wT(DD) {
      let {
        onSent: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), {
        gameState: mD
      } = (0, SD.n)(["gameState"]), kD = pk(), [TD] = (0, cD.useState)(aT.j), {
        opened: vD
      } = TD, [ID, uD] = (0, cD.useState)(vD.kind), [yD, FD] = (0, cD.useState)(vD.categories), [jD, eD] = (0, cD.useState)(vD.severities), [bD, WD] = (0, cD.useState)(vD.text), [wD, MD] = (0, cD.useState)(vD.game), [AD, PD] = (0, cD.useState)([]), [ND, GD] = (0, cD.useState)(!1), [tD, KD] = (0, cD.useState)(null), [HD, QD] = (0, cD.useState)(0), rD = (0, cD.useRef)(!0), qD = (0, cD.useRef)(!1), BD = (0, cD.useRef)(vD);
      BD.current = {
        kind: ID,
        categories: yD,
        severities: jD,
        text: bD,
        game: wD
      }, (0, cD.useEffect)((() => () => {
        rD.current = !1, qD.current || (0, aT.n)(BD.current, TD)
      }), [TD]);
      const JD = "bug" === ID,
        RD = yD[ID],
        XD = jD[ID],
        oD = bD.trim(),
        LD = oD.length >= kD.minTextLength,
        xD = null !== RD && LD && !ND,
        iD = "inGame" !== mD,
        zD = !(0, nD.isMobileApp)(),
        fD = yT(kD),
        lD = async () => {
          if (null === RD || !xD) return;
          GD(!0), KD(null);
          const DD = wD.trim(),
            aD = {
              kind: ID,
              category: RD,
              ...null === XD ? {} : {
                severity: XD
              },
              text: oD,
              files: AD,
              ...iD && "" !== DD ? {
                game: DD
              } : {}
            },
            cD = BD.current;
          let mD;
          qD.current = !0, (0, aT.r)(cD, TD.owner);
          try {
            mD = await DT(aD)
          } catch (nD) {
            console.warn("The feedback form's report threw", nD), mD = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === mD.ok) return (0, aT.b)(cD), Kc.h.showMessage({
            translationKey: WT(mD, AD.length, ID)
          }), void ED();
          if (!rD.current) {
            const DD = "disabled" === mD.reason ? "feedback:disabled" : (0, aT.f)(cD) ? "feedback:failedKept" : "feedback:failed";
            return void Kc.h.showMessage({
              translationKey: DD
            })
          }
          const vD = function(DD, ED) {
            switch (DD.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return CT(DD.refusal, ED);
              default:
                return "feedback:failed"
            }
          }(mD, kD);
          qD.current = !1, GD(!1), KD(vD)
        }, hD = JD ? vk.map((DD => ({
          value: DD,
          label: aD(mT[DD])
        }))) : nk.map((DD => ({
          value: DD,
          label: aD(kT[DD])
        })));
      return (0, mE.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, mE.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: ND,
          children: (0, mE.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, mE.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, mE.jsx)(ET.c, {
                className: "PlayerFeedbackKind",
                ariaLabel: aD("feedback:title"),
                options: Tk.map((DD => ({
                  value: DD,
                  label: aD(cT[DD])
                }))),
                value: ID,
                onChange: uD
              })
            }), (0, mE.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, mE.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: aD("feedback:type")
              }), (0, mE.jsx)(vc.c, {
                options: hD,
                value: null !== RD && void 0 !== RD ? RD : "",
                placeholder: aD("feedback:chooseType"),
                disabled: ND,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: DD => {
                  if (JD && "social" === DD.value) return QD(HD + 1), void
                  function(DD) {
                    "inGame" === DD ? (CD.f.openPage(VD.p.LOBBY_LEADERBOARD), Kc.h.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : nD.featureFlags.useSocialFeatures ? (CD.f.openPage(VD.p.SOCIAL), Kc.h.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : Kc.h.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(mD);
                  FD(JD ? {
                    ...yD,
                    bug: DD.value
                  } : {
                    ...yD,
                    feedback: DD.value
                  })
                }
              }, `${ID}-${HD}`)]
            }), (0, mE.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, mE.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: aD(TT[ID])
              }), (0, mE.jsx)(ET.c, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: aD(TT[ID]),
                options: Ik.map((DD => ({
                  value: DD,
                  label: aD(vT[ID][DD])
                }))),
                value: XD,
                onChange: DD => {
                  eD({
                    ...jD,
                    [ID]: DD
                  })
                }
              })]
            }), iD && (0, mE.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, mE.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: aD("general:game")
              }), (0, mE.jsx)(dD.c, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: vD.game,
                placeholderText: aD("feedback:gamePlaceholder"),
                ariaLabel: aD("feedback:gamePlaceholder"),
                onValueChange: MD
              })]
            }), (0, mE.jsx)(dD.c, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: kD.maxTextLength,
              defaultValue: vD.text,
              placeholderText: aD(nT[ID]),
              ariaLabel: aD(nT[ID]),
              onValueChange: WD
            }), (0, mE.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, mE.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!LD && aD("feedback:tooShort", fD), LD && null === RD && aD("feedback:chooseTypeToSend")]
              }), (0, mE.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${bD.length} / ${kD.maxTextLength}`
              })]
            }), zD && (0, mE.jsx)(bT, {
              files: AD,
              onChange: PD,
              limits: kD,
              disabled: ND
            }), JD && (0, mE.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: aD("feedback:playerReportNote")
            })]
          })
        }), null !== tD && (0, mE.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: aD(tD, fD)
        }), (0, mE.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, mE.jsx)(gD.h, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              lD()
            },
            disabled: !xD,
            loading: ND,
            children: aD("feedback:send")
          })
        })]
      })
    }

    function MT() {
      const [DD, ED] = (0, cD.useState)(0);
      return (0, cD.useEffect)((() => {
        ! function() {
          try {
            kk = mk()
          } catch (DD) {
            kk = null, console.warn("The player report's viewport wasn't read", DD)
          }
        }()
      }), []), (0, mE.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, mE.jsx)(wT, {
          onSent: () => {
            ED((DD => DD + 1))
          }
        }, DD)
      })
    }
    var AT = aD(4836),
      PT = aD(4830);

    function NT() {
      CD.f.close()
    }

    function GT() {
      const [DD, ED] = (0, cD.useState)([]);
      return (0, cD.useEffect)((() => {
        let DD = !1;
        return (0, AT.b)().then((aD => {
          DD || ED(aD)
        })).catch((DD => {
          console.warn("Failed to load the update logs", DD)
        })), () => {
          DD = !0
        }
      }), []), (0, mE.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, mE.jsx)("div", {
          className: "UpdateLogsContainer",
          children: DD.map(((DD, ED) => (0, mE.jsx)(PT.d, {
            updateLog: DD,
            index: ED,
            close: NT
          }, ED)))
        })
      })
    }

    function tT() {
      return Promise.all([aD.e(107), aD.e(203), aD.e(204), aD.e(200)]).then((() => aD(45407))).then((DD => ({
        default: DD.ShaderPackCategory
      })), (DD => (console.error("Failed to load the shader pack settings", DD), {
        default: KT
      })))
    }

    function KT() {
      const {
        t: DD
      } = (0, sD.H)();
      return (0, mE.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: DD("shaderPack:tabLoadFailed")
      })
    }
    const HT = (0, cD.lazy)((() => aD.e(356).then((() => aD(45396))).then((DD => ({
        default: DD.BloxdInformation
      }))))),
      QT = (0, cD.lazy)(tT);

    function rT() {
      const DD = new Date,
        ED = 6 * (DD.getMonth() + DD.getDate()) % VD.I.length;
      return [...VD.I, ...VD.I].slice(ED, ED + 6)
    }

    function qT() {
      const {
        t: DD
      } = (0, sD.H)(), [ED] = (0, cD.useState)(rT);
      return (0, mE.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, mE.jsxs)("div", {
          className: "SettingBox",
          children: [(0, mE.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: DD("settingsMenu:unblockedDomainsDescription")
          }), (0, mE.jsx)("div", {
            className: "AlternativeDomainsList",
            children: ED.map((DD => (0, mE.jsxs)(gD.h, {
              onClick: () => {
                window.open(`https://${DD}`)
              },
              children: [(0, mE.jsx)(ZD.e, {
                name: "arrow-up-right-from-square"
              }), " ", DD]
            }, DD)))
          })]
        })
      })
    }
    const BT = (0, cD.memo)((function(DD) {
      let {
        tab: ED,
        inGame: aD,
        minChunkAddDist: mD,
        setApplySettingsCallback: kD
      } = DD;
      switch (ED) {
        case "account":
          return (0, mE.jsx)(mc, {
            inGame: aD
          });
        case "general":
          return (0, mE.jsx)(ec, {
            inGame: aD
          });
        case "audio":
          return (0, mE.jsx)(Wc, {});
        case "notifications":
          return (0, mE.jsx)(Xc, {});
        case "graphics":
          return (0, mE.jsx)(am, {
            minChunkAddDist: mD,
            getValue: KD,
            onChange: qD,
            setApplySettingsCallback: kD
          });
        case "texturePack":
          return (0, mE.jsx)(Ym.e, {});
        case "yC":
          return (0, mE.jsx)(cD.Suspense, {
            fallback: (0, mE.jsx)(OD.d, {}),
            children: (0, mE.jsx)(QT, {
              setApplySettingsCallback: kD
            })
          });
        case "controls":
          return (0, mE.jsx)(cm.e, {});
        case "crosshair":
          return (0, mE.jsx)(lm, {});
        case "controller":
          return (0, mE.jsx)(hm.c, {});
        case "updateLog":
          return (0, mE.jsx)(GT, {});
        case "information":
          return (0, mE.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, mE.jsx)("div", {
              className: "SettingBox",
              children: (0, mE.jsx)(cD.Suspense, {
                fallback: (0, mE.jsx)(OD.d, {}),
                children: (0, mE.jsx)(HT, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, mE.jsx)(qT, {});
        case "replayViewer":
          return (0, mE.jsx)(Dk, {});
        case "developerTools":
          return (0, mE.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, mE.jsx)(kE, {
              setApplySettingsCallback: kD
            })
          });
        case "feedback":
          return (0, mE.jsx)(MT, {})
      }
    }));

    function JT(DD) {
      return DD ? "general" : "account"
    }
    const RT = new Map,
      XT = [2, 2],
      oT = (0, cD.memo)((function(DD) {
        let {
          show: ED
        } = DD;
        const {
          gameState: aD,
          openSettingsCategory: mD
        } = (0, SD.n)(["gameState", "openSettingsCategory"]), {
          userContext: PD
        } = (0, kD.d)(), {
          t: ND
        } = (0, sD.H)(), GD = (0, YD.e)(), tD = (0, cD.useContext)(UD.m).tabs, [HD, QD] = (0, cD.useState)(null), rD = (0, cD.useRef)(null), BD = (0, vD.l)("minChunkAddDist"), RD = "inGame" === aD, [oD, LD] = (0, cD.useState)({
          tab: JT(RD),
          seq: 0
        }), xD = (0, cD.useRef)(0), [zD, fD] = (0, cD.useState)(null), ZD = (0, cD.useRef)(zD);
        ZD.current = zD;
        const [OD, dD] = (0, cD.useState)(!1), DE = (0, cD.useRef)(null), EE = (0, jD.i)(yD.j, (0, yD.c)()), aE = (DD, ED, aD) => {
          switch (DD) {
            case "replayViewer":
              return RD;
            case "developerTools":
              return (0, TD.f)(PD);
            case "texturePack":
              return nD.featureFlags.settings.canChangeTexturePack;
            case "yC":
              return nD.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return nD.featureFlags.useSocialFeatures || null !== PD.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== bD.siteUsed;
            case "controller":
              return nD.featureFlags.useControllerSupport && (EE || "controller" === ED);
            case "feedback":
              return aD;
            default:
              return !0
          }
        }, cE = oD.tab, kE = Object.keys(MD.d).filter((DD => aE(DD, cE, GD || OD))), TE = kE.includes(cE) ? cE : JT(RD), [vE, nE] = (0, cD.useState)(!1), sE = (0, cD.useRef)(null);
        if (vE !== ED)
          if (nE(ED), xD.current++, ED) {
            var IE;
            const DD = SD.d.get("openSettingsCategory");
            DE.current = DD, dD(GD);
            const ED = (0, AD.j)() ? RT.get(RD) : void 0,
              aD = sE.current,
              cD = aD && CD.f.stack().includes(aD.screen) ? aD.tab : null,
              mD = null !== (IE = null !== DD && void 0 !== DD ? DD : cD) && void 0 !== IE ? IE : ED;
            sE.current = null, LD({
              tab: void 0 !== mD && aE(mD, mD, GD) ? mD : JT(RD),
              seq: oD.seq + 1
            }), fD(null)
          } else {
            const DD = CD.f.stack().find((DD => "page" === DD.kind && DD.page === VD.p.SETTINGS));
            sE.current = DD ? {
              tab: TE,
              screen: DD
            } : null
          }(0, jD.e)("toggleFullCoordinateOverlay", (() => {
            const DD = KD("showCoordinates") && KD("showChunkCoordinates") && KD("showFPS");
            qD("showCoordinates", !DD), qD("showChunkCoordinates", !DD), qD("showFPS", !DD)
          }));
        const uE = null !== HD && void 0 !== HD ? HD : tD;
        (0, cD.useEffect)((() => {
          if (ED && null !== uE) return function(DD) {
            if (XD) return () => {};
            let ED = null,
              aD = null;
            const cD = () => {
                var DD;
                null !== aD && (clearTimeout(aD), aD = null), null === (DD = ED) || void 0 === DD || DD.disconnect(), ED = null
              },
              mD = () => {
                const ED = iD(DD);
                null !== ED && (XD = !0, cD(), (0, JD.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: hD(window.location.hostname, lD(ED))
                }))
              };
            return aD = setTimeout((() => {
              aD = null, mD(), XD || (ED = new MutationObserver(mD), ED.observe(DD, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), cD
          }(uE)
        }), [ED, uE]), (0, cD.useLayoutEffect)((() => {
          null !== rD.current && (rD.current.scrollTop = 0)
        }), [oD.seq]), (0, cD.useEffect)((() => {
          if ((0, eD.L)(BD)) return;
          const [DD, ED] = (0, uD.d)(), [aD, cD] = (0, WD.d)(BD), mD = (0, wD.e)(BD[0], DD, aD), kD = (0, wD.e)(BD[1], ED, cD);
          ID.gameBridge.send("setChunkAddDistance", {
            horizontal: mD,
            vertical: kD
          })
        }), [BD]);
        const yE = (0, cD.useCallback)((DD => {
            fD((() => DD))
          }), []),
          SE = (0, cD.useRef)(!1),
          CE = (0, cD.useRef)(null),
          FE = (0, cD.useCallback)((async () => {
            const DD = ZD.current;
            if (null !== DD) {
              ZD.current = null, fD(null), SE.current = !0;
              try {
                await DD()
              } finally {
                SE.current = !1;
                const DD = CE.current;
                CE.current = null, DD && (0, FD.y)(CD.f.stack()) === VD.p.SETTINGS && DD()
              }
            }
          }), []),
          jE = (0, cD.useCallback)((async DD => {
            RT.set(RD, DD);
            const ED = ++xD.current;
            DD !== TE && await FE(), ED === xD.current && LD((ED => ({
              tab: DD,
              seq: ED.seq + 1
            })))
          }), [RD, TE, FE]);
        return (0, cD.useEffect)((() => {
          if (null !== mD) {
            if (SD.d.set({
                openSettingsCategory: null
              }), DE.current === mD) return DE.current = null, void RT.set(RD, mD);
            jE(mD)
          }
        }), [mD, RD, jE]), (0, cD.useEffect)((() => {
          if (!ED) return;
          const DD = CD.f.registerHold((DD => SE.current ? (CE.current = DD, !0) : null !== ZD.current && (CE.current = DD, FE(), !0)));
          return () => {
            DD(), CE.current = null, FE()
          }
        }), [ED, FE]), ED ? (0, mE.jsx)(pD.g, {
          tabs: kE.map((DD => ({
            value: DD,
            icon: MD.d[DD].icon,
            label: ND(MD.d[DD].displayName)
          }))),
          value: TE,
          ariaLabel: ND("general:settings"),
          swipeable: !0,
          tabsRef: QD,
          tallTabs: !0,
          onChange: DD => {
            jE(DD)
          },
          children: (0, mE.jsx)("div", {
            ref: rD,
            className: "SettingsMenu",
            children: (0, mE.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, mE.jsx)(BT, {
                tab: TE,
                inGame: RD,
                minChunkAddDist: null !== BD && void 0 !== BD ? BD : XT,
                setApplySettingsCallback: yE
              }, TE), null !== zD && (0, mE.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, mE.jsx)(gD.h, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    FE()
                  },
                  children: ND("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var LT = aD(3805),
      xT = aD(3820),
      iT = aD(40050);

    function zT() {
      var DD;
      const {
        userContext: ED
      } = (0, kD.d)();
      return (0, mE.jsx)("div", {
        className: "CharacterCustomisationLoading",
        children: (0, mE.jsx)(LT.c, {
          Ny: !0,
          outfit: (0, xT.w)(ED.getPlayerCosmetics(), null === (DD = (0, iT.e)(ED)) || void 0 === DD ? void 0 : DD.triedOn)
        })
      })
    }
    var fT = aD(3845),
      lT = aD(4111),
      hT = aD(40055),
      YT = aD(7871),
      UT = aD(5288);
    const pT = (0, cD.lazy)((() => (0, fT.c)((DD => DD.loadCharacterCustomisationUI()), (DD => DD.CharacterCustomisationUI))));

    function gT(DD) {
      let {
        mountKey: ED,
        ...aD
      } = DD;
      const {
        userContext: mD
      } = (0, kD.d)(), TD = (0, YT.d)(), {
        sections: vD,
        jump: nD,
        onSectionShown: sD
      } = aD;
      return (0, cD.useLayoutEffect)((() => {
        TD || null !== (0, iT.k)(SD.d.get("menuStack"), mD.whamm) || sD((0, hT.d)(vD, nD))
      }), [nD]), TD ? (0, mE.jsx)(cD.Suspense, {
        fallback: (0, mE.jsx)(zT, {}),
        children: (0, mE.jsx)(pT, {
          ...aD
        }, ED)
      }) : (0, mE.jsx)(zT, {})
    }
    const ZT = "openCustomisationTab";

    function OT(DD) {
      var ED, aD, mD;
      let {
        show: TD
      } = DD;
      const {
        t: vD
      } = (0, sD.H)(), {
        userContext: nD
      } = (0, kD.d)(), ID = (0, Ea.usePurchasesAllowed)(), uD = (0, cD.useRef)(null);
      var yD, SD;
      nD !== nE.NULL_USER_CONTEXT && (null === (ED = uD.current) || void 0 === ED ? void 0 : ED.whamm) !== nD.whamm && (uD.current = {
        whamm: nD.whamm,
        mountKey: (null !== (yD = null === (SD = uD.current) || void 0 === SD ? void 0 : SD.mountKey) && void 0 !== yD ? yD : -1) + 1
      });
      const [CD, FD] = (0, cD.useState)("characters"), [eD, bD] = (0, cD.useState)({
        tab: "characters",
        seq: 0
      }), WD = DD => {
        bD((ED => ({
          tab: DD,
          seq: ED.seq + 1
        })))
      };
      (0, jD.e)(ZT, WD);
      const wD = null !== (0, UT.o)(),
        MD = nD.getOwnedCosmeticPacks(),
        AD = VD.hc.filter((DD => "pet" === DD || "aura" === DD || "hands" === DD || "walk" === DD ? wD || (0, lT.o)(DD).some((ED => ED !== `${DD}_none` && (0, lT.C)(DD, ED, MD))) : "cape" !== DD && "nameColour" !== DD || ((0, NE.c)(nD.getPlayerRanks()) || ID || "cape" === DD && (0, lT.o)(DD).some((ED => !(0, lT.t)(DD, ED) && (0, lT.C)(DD, ED, MD)))))).join(),
        PD = (0, cD.useMemo)((() => AD.split(",")), [AD]);
      return TD ? (0, mE.jsx)(pD.g, {
        tabs: PD.map((DD => ({
          value: DD,
          icon: VD.P[DD],
          label: vD(VD.S[DD])
        }))),
        value: CD,
        ariaLabel: vD("general:customize"),
        reselectable: !0,
        onChange: WD,
        children: (0, mE.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, mE.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, mE.jsx)(gT, {
              mountKey: null !== (aD = null === (mD = uD.current) || void 0 === mD ? void 0 : mD.mountKey) && void 0 !== aD ? aD : 0,
              sections: PD,
              jump: eD,
              onSectionShown: FD
            })
          })
        })
      }) : null
    }
    var dT = aD(40062),
      Dv = aD(7696),
      Ev = aD(7129),
      av = aD(13670),
      cv = aD(40064),
      mv = aD(40076),
      kv = aD(10489),
      Tv = aD(2915),
      vv = aD(8683);

    function nv(DD) {
      let {
        item: ED,
        size: aD
      } = DD;
      const {
        image: cD,
        schematicId: mD,
        imageColour: kD
      } = ED;
      if (mD) return (0, mE.jsx)("div", {
        className: "ShopSchematic",
        style: aD && {
          width: `${aD.width}rem`,
          height: `${aD.height}rem`
        },
        children: (0, mE.jsx)(vv.d, {
          game: {
            schematicId: mD
          }
        })
      });
      if ((0, kv.f)(cD)) {
        const DD = aD && `${aD.height}rem`;
        return (0, mE.jsx)("img", {
          src: ta.k[cD],
          style: aD && {
            width: DD,
            height: DD
          },
          alt: cD,
          draggable: !1
        })
      }
      var TD, vD, nD;
      if ((0, Tv.g)(cD)) return aD ? (0, mE.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${aD.width}rem`,
          height: "0",
          minHeight: `${aD.height}rem`
        },
        children: (0, mE.jsx)(Tv.e, {
          itemName: cD,
          amount: null !== (TD = ED.amount) && void 0 !== TD ? TD : 0,
          amountFontSize: aD.height / 4 + "rem",
          enchantmentTier: null === (vD = ED.enchant) || void 0 === vD ? void 0 : vD.tier
        })
      }) : (0, mE.jsx)(Tv.e, {
        itemName: cD,
        amount: 0,
        enchantmentTier: null === (nD = ED.enchant) || void 0 === nD ? void 0 : nD.tier
      });
      const sD = cD.slice(-4);
      return ".jpg" === sD || ".png" === sD ? (0, mE.jsx)(sv, {
        image: cD,
        width: null === aD || void 0 === aD ? void 0 : aD.width
      }) : (0, mE.jsx)(ZD.e, {
        name: cD,
        className: "SelectedItemImage",
        style: {
          color: kD
        }
      })
    }

    function sv(DD) {
      let {
        image: ED,
        width: aD
      } = DD;
      const {
        gameNameWithVariation: cD
      } = (0, Ic.j)("connectedGame"), mD = ED.endsWith(".jpg");
      return (0, mE.jsx)("img", {
        className: ya()({
          ShopPixelImage: !mD
        }),
        style: void 0 === aD ? void 0 : {
          width: `${mD?1.6*aD:aD}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,PE.Gb)(cD)}/${ED}`,
        alt: ED,
        draggable: !1
      })
    }
    var Iv = aD(3016),
      uv = aD(39882),
      yv = aD(2729),
      Sv = aD(40088),
      Cv = aD(1572),
      Fv = aD(2345),
      jv = aD(13785),
      Vv = aD(4983),
      ev = aD(4989),
      bv = aD(40094);
    const Wv = [{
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

    function wv(DD) {
      for (const {
          threshold: ED,
          suffix: aD
        }
        of Wv)
        if (DD >= ED) {
          const cD = DD / ED;
          return cD >= 100 ? `${Math.floor(cD)}${aD}` : cD >= 10 ? `${cD.toFixed(1).replace(/\.0$/,"")}${aD}` : `${cD.toFixed(2).replace(/\.?0+$/,"")}${aD}`
        } return String(DD)
    }
    var Mv = aD(2355);
    const Av = {
        normal: "0.8em",
        big: "1em"
      },
      Pv = (0, cD.memo)((function(DD) {
        let {
          item: ED,
          amount: aD = 0,
          size: cD = "normal",
          tier: mD = null
        } = DD;
        return (0, mE.jsx)("div", {
          className: ya()("SmpSlot", `SmpSlot-${cD}`),
          children: ED && (0, mE.jsx)(Tv.e, {
            itemName: ED,
            amount: aD > 1 ? aD : 0,
            amountFontSize: Av[cD],
            enchantmentTier: mD
          })
        })
      }));

    function Nv(DD) {
      let {
        enchant: ED
      } = DD;
      const aD = ED ? (0, cv.m)(ED.enchantments) : [];
      return 0 === aD.length ? null : (0, mE.jsx)("small", {
        className: "SmpEnchantments",
        children: aD.map((DD => {
          let [aD, cD] = DD;
          return (0, mE.jsxs)("span", {
            children: [(0, mE.jsx)(yv.c, {
              text: [{
                icon: (0, cv.h)(aD, null === ED || void 0 === ED ? void 0 : ED.enchantmentData)
              }]
            }), (0, cv.i)(aD, cD)]
          }, aD)
        }))
      })
    }

    function Gv(DD) {
      let {
        amount: ED,
        exact: aD = !1,
        className: cD
      } = DD;
      return (0, mE.jsxs)("span", {
        className: ya()("SmpGold", cD),
        children: [(0, mE.jsx)("span", {
          className: "SmpCoin",
          children: (0, mE.jsx)(Tv.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), aD ? ED.toLocaleString("en-US") : wv(ED)]
      })
    }

    function tv(DD) {
      let {
        className: ED,
        children: aD
      } = DD;
      return (0, mE.jsx)(Ca.c, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: ED,
        children: aD
      })
    }

    function Kv(DD) {
      let {
        className: ED,
        children: aD,
        ...cD
      } = DD;
      return (0, mE.jsx)(Ca.c, {
        ...cD,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: ED,
        children: aD
      })
    }

    function Hv(DD) {
      let {
        count: ED = 5,
        grid: aD = !1
      } = DD;
      return (0, mE.jsx)("div", {
        className: aD ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: ED
        }, ((DD, ED) => (0, mE.jsxs)(tv, {
          className: ya()(aD ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, mE.jsx)("div", {
            className: ya()("SmpSlot", aD ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, mE.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, mE.jsx)("b", {}), (0, mE.jsx)("small", {})]
          }), (0, mE.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, ED)))
      })
    }

    function Qv(DD) {
      let {
        title: ED,
        children: aD
      } = DD;
      return (0, mE.jsxs)(Ca.c, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, mE.jsx)("b", {
          children: ED
        }), aD && (0, mE.jsx)("small", {
          children: aD
        })]
      })
    }

    function rv(DD) {
      let {
        entry: ED
      } = DD;
      return (0, mE.jsx)(Qv, {
        title: (0, mE.jsx)(yv.c, {
          text: ED.item.customTitle
        }),
        children: (0, mE.jsx)(yv.c, {
          text: ED.item.description
        })
      })
    }

    function qv(DD) {
      return 0 === DD.options.length ? null : (0, mE.jsx)(ET.c, {
        ...DD,
        className: ya()("SmpChoice", DD.className),
        reselectable: !0
      })
    }

    function Bv() {
      return (0, mE.jsx)("span", {
        className: "SmpLoader",
        children: (0, mE.jsx)(DE.c, {})
      })
    }

    function Jv(DD) {
      let {
        value: ED,
        onChange: aD,
        min: mD = 1,
        max: kD,
        step: TD = 1,
        label: vD
      } = DD;
      const nD = (0, cD.useRef)(null),
        sD = (0, cD.useRef)(ED);
      sD.current = ED;
      const [ID, uD] = (0, cD.useState)(null), yD = DD => Math.max(mD, Math.min(kD, Math.floor(DD))), SD = DD => {
        const ED = sD.current,
          cD = "function" === typeof TD ? TD(ED, DD) : TD,
          mD = yD(ED + cD * DD);
        sD.current = mD, aD(mD)
      };
      (0, cD.useEffect)((() => {
        if (null === ID) return;
        let DD;
        const ED = () => {
            uD(null)
          },
          aD = setTimeout((() => {
            DD = setInterval((() => {
              SD(ID);
              const DD = sD.current;
              (ID > 0 ? DD >= kD : DD <= mD) && ED()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", ED), window.addEventListener("pointercancel", ED), window.addEventListener("blur", ED), () => {
          clearTimeout(aD), clearInterval(DD), window.removeEventListener("pointerup", ED), window.removeEventListener("pointercancel", ED), window.removeEventListener("blur", ED)
        }
      }), [ID]), (0, cD.useEffect)((() => {
        const DD = nD.current;
        DD && document.activeElement !== DD && DD.value !== String(ED) && (DD.value = String(ED))
      }), [ED]), (0, cD.useEffect)((() => {
        const DD = nD.current;
        if (!DD) return;
        const ED = () => {
          DD.value = String(sD.current)
        };
        return DD.addEventListener("blur", ED), () => {
          DD.removeEventListener("blur", ED)
        }
      }), []);
      const CD = DD => (0, mE.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${DD>0?"More":"Less"} ${vD}`,
        disabled: DD > 0 ? ED >= kD : ED <= mD,
        onPointerDown: ED => {
          0 === ED.button && ((0, Mv.q)(), SD(DD), uD(DD))
        },
        onKeyDown: ED => {
          "Enter" !== ED.key && " " !== ED.key || SD(DD)
        },
        onContextMenu: DD => {
          DD.preventDefault()
        },
        children: DD > 0 ? "+" : "\u2212"
      });
      return (0, mE.jsxs)("div", {
        className: "SmpStepper",
        children: [CD(-1), (0, mE.jsx)(dD.c, {
          className: "SmpStepperInput",
          domRef: nD,
          defaultValue: String(ED),
          ariaLabel: vD,
          type: "text",
          blurOnEnter: !0,
          onValueChange: DD => {
            const ED = DD.replace(/[^\d]/g, "");
            nD.current && ED !== DD && (nD.current.value = ED), "" !== ED && aD(yD(Number(ED)))
          }
        }), CD(1)]
      })
    }

    function Rv(DD) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, DD))) - 1))
    }
    var Xv = aD(40103),
      ov = aD(727);
    const Lv = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    ov.w, PE.yc.length;
    new Map;
    var xv = aD(6974);

    function iv(DD, ED) {
      var aD;
      return ED && (null === (aD = DD[ED]) || void 0 === aD ? void 0 : aD.smp) || null
    }

    function zv(DD, ED) {
      const aD = [];
      for (const mD of (0, bv.o)(DD)) {
        var cD;
        const kD = DD[mD];
        (null === (cD = kD.smp) || void 0 === cD ? void 0 : cD.kind) === ED && aD.push({
          key: mD,
          item: kD,
          meta: kD.smp
        })
      }
      return aD
    }

    function fv(DD, ED) {
      var aD;
      return null !== (aD = zv(DD, ED)[0]) && void 0 !== aD ? aD : null
    }
    const lv = "50% 0% 50% 0%",
      hv = [{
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

    function Yv(DD) {
      const ED = DD - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: aD,
          suffix: cD
        }
        of hv)
        if (ED >= aD) return `${Math.floor(ED/aD)}${cD}`;
      return "<1s"
    }

    function Uv(DD) {
      const ED = DD.map(av.e),
        aD = [];
      return ED.forEach(((DD, cD) => {
        const mD = function(DD) {
            const ED = DD.match(/\d+/);
            return ED ? Number(ED[0]) : 0
          }(DD),
          kD = cD === ED.length - 1;
        (kD || 1 === mD || 10 === mD || 100 === mD) && aD.push({
          label: DD,
          quantity: mD,
          isAll: kD
        })
      })), aD
    }
    let pv = null;

    function gv(DD, ED) {
      const aD = ED.trim().toLowerCase();
      if (!aD) return [];
      const cD = DD => {
          if (DD === aD) return 0;
          if (DD.startsWith(aD)) return 1;
          const ED = DD.indexOf(aD);
          return -1 === ED ? -1 : 2 + ED
        },
        mD = [];
      for (const vD of DD) {
        const DD = [cD(vD.lowerLabel), cD(vD.lowerName)].filter((DD => -1 !== DD));
        DD.length && mD.push({
          item: vD,
          rank: Math.min(...DD)
        })
      }
      if (mD.length > 0) return mD.sort(((DD, ED) => DD.rank - ED.rank)).map((DD => DD.item));
      const kD = [...aD],
        TD = DD => {
          let ED = 0;
          for (const aD of kD) {
            if (ED = DD.indexOf(aD, ED), -1 === ED) return !1;
            ED++
          }
          return !0
        };
      return DD.filter((DD => TD(DD.lowerLabel) || TD(DD.lowerName)))
    }

    function Zv(DD, ED) {
      var aD;
      return null !== (aD = null === DD || void 0 === DD ? void 0 : DD[ED]) && void 0 !== aD ? aD : ED
    }

    function Ov(DD, ED) {
      const aD = DD.userInput;
      return void 0 !== ED && "dropdown" === (null === aD || void 0 === aD ? void 0 : aD.type) && aD.dropdownOptions.map(av.e).includes(ED) ? ED : function(DD) {
        const ED = DD.userInput;
        if ("dropdown" !== (null === ED || void 0 === ED ? void 0 : ED.type) || 0 === ED.dropdownOptions.length) return null;
        const aD = ED.dropdownOptions.map(av.e);
        return ED.initialValue && aD.includes(ED.initialValue) ? ED.initialValue : aD[aD.length - 1]
      }(DD)
    }

    function dv(DD) {
      return void 0 === DD ? "" : JSON.stringify(DD)
    }
    const Dn = (0, cD.createContext)(null);

    function En() {
      return (0, cD.useContext)(Dn)
    }
    var an = aD(4008);
    const cn = (0, cD.memo)((function(DD) {
        let {
          name: ED,
          label: aD,
          onPick: cD
        } = DD;
        return (0, mE.jsxs)(Kv, {
          className: "SmpCatalogueTile",
          title: aD,
          onClick: () => {
            cD(ED)
          },
          children: [(0, mE.jsx)(Pv, {
            item: ED,
            size: "big"
          }), (0, mE.jsx)("span", {
            children: aD
          })]
        })
      })),
      mn = (0, cD.memo)((function(DD) {
        let {
          items: ED,
          query: aD,
          onPick: mD
        } = DD;
        const {
          t: kD
        } = (0, sD.H)(), [TD, vD] = (0, cD.useState)(new Set), nD = (0, cD.useMemo)((() => function(DD) {
          const ED = new Map;
          for (const aD of DD) {
            let DD = ED.get(aD.category);
            DD || (DD = [], ED.set(aD.category, DD)), DD.push(aD)
          }
          return [...Lv, "other"].filter((DD => ED.has(DD))).map((DD => ({
            category: DD,
            items: ED.get(DD)
          })))
        }(ED)), [ED]), ID = (0, cD.useMemo)((() => gv(ED, aD).slice(0, 60)), [ED, aD]);
        return aD.trim() ? 0 === ID.length ? (0, mE.jsx)(Qv, {
          title: kD("smpShop:noItemsFound", {
            query: aD.trim()
          }),
          children: kD("smpShop:tryShorterName")
        }) : (0, mE.jsx)(an.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: lv,
          observerUpdateDeps: [aD],
          children: ID.map((DD => (0, mE.jsx)(cn, {
            name: DD.name,
            label: DD.label,
            onPick: mD
          }, DD.name)))
        }) : (0, mE.jsx)(mE.Fragment, {
          children: nD.map((DD => {
            let {
              category: ED,
              items: aD
            } = DD;
            const cD = TD.has(ED) || aD.length <= 48,
              nD = cD ? aD : aD.slice(0, 48);
            return (0, mE.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, mE.jsxs)("h4", {
                children: [kD("other" === ED ? "smpShop:otherItems" : `creativeInventory:${ED}`), !cD && (0, mE.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    vD(new Set([...TD, ED]))
                  },
                  children: kD("smpShop:showAll", {
                    count: aD.length
                  })
                })]
              }), (0, mE.jsx)(an.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: lv,
                observerUpdateDeps: [cD],
                children: nD.map((DD => (0, mE.jsx)(cn, {
                  name: DD.name,
                  label: DD.label,
                  onPick: mD
                }, DD.name)))
              })]
            }, ED)
          }))
        })
      }));

    function kn(DD, ED) {
      const {
        searched: aD,
        shown: mD,
        searchFor: kD,
        loading: TD
      } = function(DD, ED) {
        var aD;
        const mD = En(),
          [kD, TD] = (0, cD.useState)(void 0),
          vD = (0, cD.useRef)(void 0),
          nD = (0, cD.useRef)(0),
          sD = (0, cD.useRef)(void 0),
          ID = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.meta.item) && void 0 !== aD ? aD : null,
          uD = !!DD && mD.isPending(DD.key);
        (0, cD.useEffect)((() => {
          if (!DD || uD || !ED || void 0 === kD || kD === ID) return;
          const aD = kD === vD.current && mD.gaveUpAt(DD.key) > nD.current && sD.current !== kD;
          (kD !== vD.current || aD) && mD.act(DD.key, null !== kD && void 0 !== kD ? kD : "*", aD) && (aD && (sD.current = kD), vD.current = kD, nD.current = Date.now())
        }), [DD, uD, ED, kD, ID, mD]);
        const yD = (0, cD.useCallback)((DD => {
            vD.current = void 0, sD.current = void 0, TD(DD)
          }), []),
          SD = void 0 !== kD && kD !== ID && (uD || vD.current !== kD);
        return {
          searched: ID,
          shown: SD ? kD : ID,
          searchFor: yD,
          loading: SD || uD || null !== ID && !ED
        }
      }(DD, ED), vD = (0, cD.useMemo)((() => function() {
        var DD;
        let ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const mD = `${(0,xv.i)()}\x1f${ED.join("\x1e")}\x1f${aD.join("\x1e")}\x1f${JSON.stringify(cD)}`;
        if ((null === (DD = pv) || void 0 === DD ? void 0 : DD.key) === mD) return pv.items;
        const kD = new Set(aD),
          TD = new Set,
          vD = [],
          nD = (DD, ED) => {
            var aD;
            if (!DD || TD.has(DD) || kD.has(DD)) return;
            TD.add(DD);
            const mD = null !== (aD = cD[DD]) && void 0 !== aD ? aD : DD;
            vD.push({
              name: DD,
              label: mD,
              lowerLabel: mD.toLowerCase(),
              lowerName: DD.toLowerCase(),
              category: ED
            })
          };
        for (const ID of (0, Xv.creativeItemIds)()) {
          var sD;
          (0, Xv.itemIsDisabled)(ID, !0, !0, !1) || (0, Xv.showOnlyInCreativeSearch)(ID) || nD((0, xv.e)(ID), null !== (sD = (0, Xv.creativeCategoryOf)(ID)) && void 0 !== sD ? sD : "other")
        }
        for (const ID of ED) nD(ID, "other");
        return pv = {
          key: mD,
          items: vD
        }, vD
      }(null === DD || void 0 === DD ? void 0 : DD.meta.extra, null === DD || void 0 === DD ? void 0 : DD.meta.excluded, null === DD || void 0 === DD ? void 0 : DD.meta.names)), [null === DD || void 0 === DD ? void 0 : DD.meta.extra, null === DD || void 0 === DD ? void 0 : DD.meta.excluded, null === DD || void 0 === DD ? void 0 : DD.meta.names]), [nD, sD] = (0, cD.useState)(""), [ID, uD] = (0, cD.useState)(0), [yD, SD] = (0, cD.useState)("recent"), CD = (0, cD.useCallback)((DD => {
        sD(""), uD((DD => DD + 1)), kD(DD)
      }), [kD]), FD = "browse" === yD || "" !== nD.trim();
      return {
        searched: aD,
        shown: mD,
        searchFor: kD,
        loading: TD,
        catalogue: vD,
        names: null === DD || void 0 === DD ? void 0 : DD.meta.names,
        query: nD,
        setQuery: sD,
        searchBoxKey: ID,
        pickItem: CD,
        setView: SD,
        browsing: FD
      }
    }

    function Tn(DD) {
      let {
        browser: ED,
        children: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), mD = En();
      return (0, mE.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, mE.jsx)("div", {
          className: "SmpSearch",
          children: (0, mE.jsx)(dD.c, {
            className: "SmpSearchInput",
            placeholderText: cD("smpShop:searchPlaceholder"),
            defaultValue: ED.query,
            onValueChange: DD => {
              ED.setQuery(DD), ED.searched && DD.trim() && ED.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const DD = gv(ED.catalogue, ED.query)[0];
              DD ? ED.pickItem(DD.name) : ED.query.trim() && mD.notify(cD("smpShop:noItemsFound", {
                query: ED.query.trim()
              }))
            }
          }, ED.searchBoxKey)
        }), aD]
      })
    }

    function vn(DD) {
      let {
        browser: ED,
        recentLabel: aD,
        children: cD
      } = DD;
      const {
        t: mD
      } = (0, sD.H)();
      return (0, mE.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, mE.jsx)(qv, {
          options: [{
            value: "recent",
            label: aD
          }, {
            value: "browse",
            label: mD("smpShop:browseItems")
          }],
          value: ED.browsing ? "browse" : "recent",
          onChange: ED.setView,
          ariaLabel: mD("smpShop:show")
        }), !ED.browsing && cD]
      })
    }

    function nn(DD) {
      let {
        item: ED,
        names: aD,
        summary: cD,
        onBack: mD,
        children: kD
      } = DD;
      const {
        t: TD
      } = (0, sD.H)();
      return (0, mE.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, mE.jsx)(gD.d, {
          className: "SmpBackButton",
          onClick: mD,
          children: TD("general:back")
        }), (0, mE.jsx)(Pv, {
          item: ED,
          size: "big"
        }), (0, mE.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, mE.jsx)("b", {
            children: Zv(aD, ED)
          }), cD && (0, mE.jsx)("small", {
            children: cD
          })]
        }), kD]
      })
    }

    function sn(DD) {
      let {
        browser: ED,
        className: aD,
        action: cD,
        above: mD,
        list: kD,
        summary: TD,
        recentLabel: vD,
        listControls: nD,
        onBack: sD
      } = DD;
      return (0, mE.jsxs)("div", {
        className: ya()("SmpScreen", aD),
        children: [(0, mE.jsx)(Tn, {
          browser: ED,
          children: cD
        }), ED.shown && (0, mE.jsx)(nn, {
          item: ED.shown,
          names: ED.names,
          summary: !ED.loading && TD,
          onBack: () => {
            null === sD || void 0 === sD || sD(), ED.searchFor(null)
          },
          children: nD
        }), mD, ED.shown ? kD : (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)(vn, {
            browser: ED,
            recentLabel: vD,
            children: nD
          }), ED.browsing ? (0, mE.jsx)(mn, {
            items: ED.catalogue,
            query: ED.query,
            onPick: ED.pickItem
          }) : kD]
        })]
      })
    }

    function In(DD, ED) {
      const aD = DD.map((DD => {
        let {
          meta: ED
        } = DD;
        return ED.pricePerItem
      }));
      return "min" === ED ? Math.min(...aD) : Math.max(...aD)
    }
    var un = aD(11044);
    const yn = (0, cD.memo)((function(DD) {
      var ED, aD, cD;
      const {
        t: mD
      } = (0, sD.H)(), kD = null === DD.seller, TD = DD.quantity * DD.pricePerItem;
      return (0, mE.jsxs)(tv, {
        className: DD.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, mE.jsx)(Pv, {
          item: DD.item,
          amount: DD.quantity,
          size: DD.grid ? "big" : "normal",
          tier: null !== (ED = null === (aD = DD.enchant) || void 0 === aD ? void 0 : aD.tier) && void 0 !== ED ? ED : null
        }), (0, mE.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, mE.jsx)("b", {
            children: (0, mE.jsx)(yv.c, {
              text: null !== (cD = DD.title) && void 0 !== cD ? cD : `${DD.quantity}x ${DD.item}`
            })
          }), (0, mE.jsx)(Nv, {
            enchant: DD.enchant
          }), (0, mE.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, mE.jsx)("span", {
              children: kD ? mD("smpShop:you") : (0, mE.jsx)(yv.c, {
                text: [{
                  entityName: DD.seller
                }]
              })
            }), (0, mE.jsx)("span", {
              children: mD("smpShop:timeLeft", {
                time: Yv(DD.expiresAt)
              })
            })]
          })]
        }), (0, mE.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, mE.jsx)(Gv, {
            amount: DD.pricePerItem
          }), (0, mE.jsx)("small", {
            children: mD("smpShop:each")
          })]
        }), (0, mE.jsx)(gD.h, {
          className: "SmpBuyButton",
          disabled: kD || !DD.canAfford && !DD.busy,
          loading: DD.busy,
          onClick: () => {
            DD.onBuy(DD.itemKey)
          },
          children: kD ? mD("smpShop:yours") : (0, mE.jsx)(Gv, {
            amount: TD
          })
        })]
      })
    }));

    function Sn(DD) {
      let {
        view: ED,
        onChange: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return (0, mE.jsx)(ET.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: cD("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, mE.jsx)(ZD.e, {
            name: "list"
          }),
          ariaLabel: cD("smpShop:listView")
        }, {
          value: "grid",
          label: (0, mE.jsx)(ZD.e, {
            name: "grid-2"
          }),
          ariaLabel: cD("smpShop:gridView")
        }],
        value: ED,
        onChange: aD
      })
    }

    function Cn(DD) {
      let {
        entries: ED,
        view: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), mD = En(), kD = "grid" === aD;
      return (0, mE.jsxs)(mE.Fragment, {
        children: [!kD && (0, mE.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, mE.jsx)("span", {}), (0, mE.jsx)("span", {
            children: cD("smpShop:columnItem")
          }), (0, mE.jsx)("span", {
            children: cD("smpShop:columnPriceEach")
          }), (0, mE.jsx)("span", {
            children: cD("smpShop:columnTotal")
          })]
        }), (0, mE.jsx)(an.e, {
          lazyLoadedClassName: kD ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: lv,
          observerUpdateDeps: [ED.length],
          children: ED.map((DD => {
            let {
              key: ED,
              item: aD,
              meta: cD
            } = DD;
            const TD = cD.quantity * cD.pricePerItem;
            return (0, mE.jsx)(yn, {
              itemKey: ED,
              item: cD.item,
              title: aD.customTitle,
              quantity: cD.quantity,
              pricePerItem: cD.pricePerItem,
              seller: cD.seller,
              expiresAt: cD.expiresAt,
              enchant: aD.enchant,
              busy: mD.isPending(ED) || null !== cD.seller && !1 === aD.canBuy,
              canAfford: mD.canAfford(aD, TD),
              grid: kD,
              onBuy: mD.act
            }, ED)
          }))
        }, aD)]
      })
    }
    const Fn = [1, 10, 100],
      jn = [1, 10, 100, 999];

    function Vn(DD) {
      var ED, aD, mD, kD, TD, vD, nD, ID, uD, yD;
      const {
        t: SD
      } = (0, sD.H)(), CD = En(), {
        creator: FD,
        mode: jD
      } = DD, [VD, eD] = (0, cD.useState)(null !== (ED = null === FD || void 0 === FD ? void 0 : FD.meta.item) && void 0 !== ED ? ED : null), [bD, WD] = (0, cD.useState)(1), [wD, MD] = (0, cD.useState)(0), [AD, PD] = (0, cD.useState)(""), [ND, GD] = (0, cD.useState)(0), tD = (0, cD.useRef)(VD), KD = (0, cD.useRef)(!1), [HD, QD] = (0, cD.useState)(!1), rD = null !== (aD = null === FD || void 0 === FD ? void 0 : FD.meta.item) && void 0 !== aD ? aD : null, qD = null !== (mD = null === FD || void 0 === FD ? void 0 : FD.meta.owned) && void 0 !== mD ? mD : 0;
      (0, cD.useEffect)((() => {
        DD.searching || null === rD || rD === tD.current || (tD.current = rD, KD.current = !1, eD(rD), MD(0), WD("list" === jD ? Math.max(1, qD) : 1))
      }), [rD, DD.searching]);
      const BD = !!FD && !!VD && FD.meta.item === VD,
        JD = BD ? FD.meta.owned : null !== (kD = null === (TD = DD.inventory) || void 0 === TD || null === (vD = TD.find((DD => DD.item === VD))) || void 0 === vD ? void 0 : vD.quantity) && void 0 !== kD ? kD : 0,
        RD = "list" === jD ? Math.max(1, JD) : 45954,
        XD = null !== (nD = DD.prices[0]) && void 0 !== nD ? nD : null,
        oD = DD.prices.length ? Math.round(DD.prices.reduce(((DD, ED) => DD + ED), 0) / DD.prices.length) : null,
        LD = null === (ID = DD.inventory) || void 0 === ID || null === (uD = ID.find((DD => DD.item === VD))) || void 0 === uD ? void 0 : uD.sellPrice;
      (0, cD.useEffect)((() => {
        var DD;
        BD && (WD((DD => "list" === jD ? Math.min(Math.max(1, DD), Math.max(1, JD)) : DD)), KD.current || MD(null !== (DD = null !== XD && void 0 !== XD ? XD : oD) && void 0 !== DD ? DD : Math.max(1, null !== LD && void 0 !== LD ? LD : 1)))
      }), [BD, JD, VD, XD, oD]);
      const xD = DD => {
          KD.current = !0, MD(DD)
        },
        iD = ED => {
          var aD, cD, mD;
          tD.current = ED, KD.current = !1, QD(!1), PD(""), GD((DD => DD + 1)), eD(ED), MD(0), WD("list" === jD && null !== (aD = null === (cD = DD.inventory) || void 0 === cD || null === (mD = cD.find((DD => DD.item === ED))) || void 0 === mD ? void 0 : mD.quantity) && void 0 !== aD ? aD : 1), (null === FD || void 0 === FD ? void 0 : FD.meta.item) !== ED && DD.onPickItem(ED)
        },
        zD = bD * wD,
        fD = "list" === jD && null !== FD && void 0 !== FD && FD.meta.fee ? function(DD, ED) {
          const aD = Math.max(0, ED - DD.taxFreeAllowance);
          return Math.ceil(Math.round(aD * DD.rate * 1e6) / 1e6)
        }(FD.meta.fee, zD) : 0,
        lD = !!FD && CD.isPending(FD.key),
        hD = BD && !DD.searching && bD >= 1 && wD >= 1 && ("order" === jD || JD >= bD) && !lD,
        YD = !!VD && !BD && !DD.searching && bD >= 1 && wD >= 1,
        UD = () => {
          hD ? CD.act(FD.key, `${bD}|${wD}`) : YD && (DD.onPickItem(VD), QD(!0))
        };
      (0, cD.useEffect)((() => {
        HD && BD && !DD.searching && (QD(!1), UD())
      }), [HD, BD, DD.searching]);
      const pD = !!VD && !BD && (DD.searching || HD),
        OD = VD ? Zv(DD.names, VD) : "",
        DE = (0, cD.useMemo)((() => gv(DD.catalogue, AD).slice(0, 8)), [DD.catalogue, AD]),
        EE = ("list" === jD ? Fn.filter((DD => DD < JD)) : jn).map((DD => ({
          value: DD,
          label: String(DD)
        })));
      "list" === jD && JD > 0 && EE.push({
        value: JD,
        label: SD("smpShop:all", {
          count: JD
        })
      });
      const aE = [];
      return null !== XD && (XD > 1 && aE.push({
        value: XD - 1,
        label: SD("smpShop:undercut", {
          price: wv(XD - 1)
        })
      }), aE.push({
        value: XD,
        label: SD("smpShop:lowest", {
          price: wv(XD)
        })
      })), null !== oD && oD !== XD && aE.push({
        value: oD,
        label: SD("smpShop:average", {
          price: wv(oD)
        })
      }), (0, mE.jsxs)(Ca.c, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, mE.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, mE.jsx)("b", {
            children: SD("list" === jD ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, mE.jsx)(Kv, {
            className: "SmpIconButton",
            "aria-label": SD("smpShop:close"),
            onClick: DD.onClose,
            children: (0, mE.jsx)(ZD.e, {
              name: "xmark"
            })
          })]
        }), "list" === jD && (0, mE.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (yD = DD.inventory) && void 0 !== yD && yD.length ? DD.inventory.map((DD => {
            let {
              item: ED,
              quantity: aD
            } = DD;
            return (0, mE.jsx)(Kv, {
              title: ED,
              className: ya()("SmpPickerSlot", {
                SmpPickerSlotOn: ED === VD
              }),
              onClick: () => {
                iD(ED)
              },
              children: (0, mE.jsx)(Pv, {
                item: ED,
                amount: aD
              })
            }, ED)
          })) : (0, mE.jsx)("span", {
            className: "SmpMuted",
            children: SD("smpShop:nothingToList")
          })
        }), ("list" === jD || !VD) && (0, mE.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, mE.jsx)(dD.c, {
            className: "SmpSearchInput",
            placeholderText: SD("list" === jD ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: AD,
            onValueChange: PD,
            blurOnEnter: !0,
            onEnter: () => {
              DE[0] && iD(DE[0].name)
            }
          }, ND), DE.length > 0 && (0, mE.jsx)("div", {
            className: "SmpPicker",
            children: DE.map((DD => {
              let {
                name: ED
              } = DD;
              return (0, mE.jsx)(Kv, {
                title: ED,
                className: ya()("SmpPickerSlot", {
                  SmpPickerSlotOn: ED === VD
                }),
                onClick: () => {
                  iD(ED)
                },
                children: (0, mE.jsx)(Pv, {
                  item: ED
                })
              }, ED)
            }))
          })]
        }), VD && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsxs)("div", {
            className: "SmpPickedName",
            children: [OD, pD && (0, mE.jsx)(Bv, {})]
          }), (0, mE.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, mE.jsxs)("div", {
              className: "SmpField",
              children: [(0, mE.jsxs)("span", {
                children: [SD("smpShop:quantity"), "list" === jD && BD && (0, mE.jsx)("small", {
                  children: SD("smpShop:youHave", {
                    count: JD
                  })
                })]
              }), (0, mE.jsx)(Jv, {
                value: bD,
                onChange: WD,
                max: RD,
                label: SD("smpShop:quantity")
              }), (0, mE.jsx)(qv, {
                options: EE,
                value: bD,
                onChange: WD,
                ariaLabel: SD("smpShop:quantity")
              })]
            }), (0, mE.jsxs)("div", {
              className: "SmpField",
              children: [(0, mE.jsx)("span", {
                children: SD("smpShop:pricePerItem")
              }), (0, mE.jsx)(Jv, {
                value: Math.max(1, wD),
                onChange: xD,
                max: 9999999,
                step: Rv,
                label: SD("smpShop:pricePerItem")
              }), (0, mE.jsx)(qv, {
                options: aE,
                value: wD,
                onChange: xD,
                ariaLabel: SD("smpShop:pricePerItem")
              })]
            })]
          }), "list" === jD && (0, mE.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, mE.jsxs)("span", {
              children: [SD("smpShop:youGet"), " ", (0, mE.jsx)(Gv, {
                amount: Math.max(0, zD - fD),
                exact: !0
              })]
            }), (0, mE.jsx)("small", {
              children: fD > 0 ? SD("smpShop:listingFee", {
                fee: fD.toLocaleString("en-US")
              }) : SD("smpShop:listingRules")
            })]
          }), (0, mE.jsx)(gD.s, {
            className: "SmpSubmit",
            disabled: !hD && !YD && !lD,
            loading: lD || pD || BD && DD.searching,
            onClick: UD,
            children: "list" === jD ? SD("smpShop:listButton", {
              count: bD,
              item: OD
            }) : (0, mE.jsxs)(mE.Fragment, {
              children: [SD("smpShop:orderButton", {
                count: bD,
                item: OD
              }), " ", wD >= 1 && (0, mE.jsx)(Gv, {
                amount: zD
              })]
            })
          })]
        })]
      })
    }

    function en() {
      var DD;
      const {
        t: ED
      } = (0, sD.H)(), aD = En(), mD = null === (DD = aD.shopInfo[aD.categoryKey]) || void 0 === DD ? void 0 : DD.items, kD = fv(mD, "search"), TD = fv(mD, "creator"), vD = zv(mD, "enchantedCreator"), nD = zv(mD, "listing"), ID = fv(mD, "empty"), uD = kn(kD, nD.length > 0 || null !== ID), {
        searched: yD,
        shown: SD,
        loading: CD
      } = uD, [FD, jD] = (0, cD.useState)(!1), [VD, eD] = function() {
        const [DD, ED] = (0, un.e)("smpMarketView", "list");
        return ["grid" === DD ? "grid" : "list", ED]
      }(), bD = "grid" === VD, WD = (0, cD.useMemo)((() => nD.filter((DD => {
        let {
          meta: ED
        } = DD;
        return null !== ED.seller && ED.item === yD
      })).map((DD => {
        let {
          meta: ED
        } = DD;
        return ED.pricePerItem
      })).sort(((DD, ED) => DD - ED))), [nD, yD]), wD = (0, cD.useMemo)((() => {
        const DD = new Set(uD.catalogue.map((DD => {
          let {
            name: ED
          } = DD;
          return ED
        })));
        return function(DD) {
          for (const ED in DD)
            if ("sell" === DD[ED].smp) return zv(DD[ED].items, "sell").filter((DD => {
              let {
                item: ED
              } = DD;
              return !ED.enchant
            })).map((DD => {
              let {
                meta: ED
              } = DD;
              return {
                item: ED.item,
                quantity: ED.quantity,
                sellPrice: ED.pricePerItem
              }
            }));
          return []
        }(aD.shopInfo).filter((ED => {
          let {
            item: aD
          } = ED;
          return DD.has(aD)
        }))
      }), [aD.shopInfo, uD.catalogue]);
      return (0, mE.jsx)(sn, {
        browser: uD,
        className: "SmpMarketTab",
        recentLabel: ED("smpShop:recentlyListed"),
        action: (0, mE.jsx)(gD.s, {
          className: "SmpSellButton",
          onClick: () => {
            jD((DD => !DD))
          },
          children: ED("smpShop:sell")
        }),
        above: FD && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)(Vn, {
            mode: "list",
            creator: TD,
            inventory: wD,
            catalogue: uD.catalogue,
            names: uD.names,
            searching: CD,
            prices: WD,
            onPickItem: uD.searchFor,
            onClose: () => {
              jD(!1)
            }
          }), vD.length > 0 && (0, mE.jsx)(bn, {
            entries: vD
          })]
        }),
        listControls: (0, mE.jsx)(Sn, {
          view: VD,
          onChange: eD
        }),
        summary: SD && (nD.length > 0 ? ED(1 === nD.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: nD.length,
          price: wv(In(nD, "min"))
        }) : ED("smpShop:noOneSelling", {
          item: Zv(uD.names, SD)
        })),
        list: CD ? (0, mE.jsx)(Hv, {
          grid: bD
        }) : nD.length > 0 ? (0, mE.jsx)(Cn, {
          entries: nD,
          view: VD
        }) : ID ? (0, mE.jsx)(rv, {
          entry: ID
        }) : (0, mE.jsx)(Hv, {
          count: 3,
          grid: bD
        })
      })
    }

    function bn(DD) {
      let {
        entries: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), mD = En(), [kD, TD] = (0, cD.useState)({});
      return (0, mE.jsx)("div", {
        className: "SmpList",
        children: ED.map((DD => {
          var ED, cD, vD;
          let {
            key: nD,
            item: sD,
            meta: ID
          } = DD;
          const uD = null !== (ED = kD[nD]) && void 0 !== ED ? ED : 1;
          return (0, mE.jsxs)(tv, {
            className: "SmpRow",
            children: [(0, mE.jsx)(Pv, {
              item: ID.item,
              amount: ID.quantity,
              tier: null !== (cD = null === (vD = sD.enchant) || void 0 === vD ? void 0 : vD.tier) && void 0 !== cD ? cD : null
            }), (0, mE.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, mE.jsx)("b", {
                children: (0, mE.jsx)(yv.c, {
                  text: sD.customTitle
                })
              }), (0, mE.jsx)(Nv, {
                enchant: sD.enchant
              })]
            }), (0, mE.jsx)(Jv, {
              value: uD,
              onChange: DD => {
                TD({
                  ...kD,
                  [nD]: DD
                })
              },
              max: 9999999,
              step: Rv,
              label: aD("smpShop:pricePerItem")
            }), (0, mE.jsxs)(gD.s, {
              loading: mD.isPending(nD),
              onClick: () => {
                mD.act(nD, String(uD))
              },
              children: [aD("smpShop:list"), " ", (0, mE.jsx)(Gv, {
                amount: uD
              })]
            })]
          }, nD)
        }))
      })
    }
    const Wn = (0, cD.memo)((function(DD) {
      let {
        itemKey: ED,
        item: aD,
        quantity: cD,
        pricePerItem: mD,
        tier: kD,
        selected: TD,
        onSelect: vD
      } = DD;
      return (0, mE.jsxs)(Kv, {
        className: ya()("SmpInventorySlot", {
          SmpInventorySlotOn: TD
        }),
        title: aD,
        onClick: () => {
          vD(ED)
        },
        children: [(0, mE.jsx)(Pv, {
          item: aD,
          amount: cD,
          tier: kD
        }), (0, mE.jsx)(Gv, {
          amount: mD
        })]
      })
    }));

    function wn() {
      var DD;
      const {
        t: ED
      } = (0, sD.H)(), aD = En(), mD = null === (DD = aD.shopInfo[aD.categoryKey]) || void 0 === DD ? void 0 : DD.items, kD = zv(mD, "sell"), TD = fv(mD, "empty"), [vD, nD] = (0, cD.useState)(null), [ID, uD] = (0, cD.useState)({}), yD = kD.find((DD => {
        let {
          key: ED
        } = DD;
        return ED === vD
      }));
      return 0 === kD.length ? (0, mE.jsx)("div", {
        className: "SmpScreen",
        children: (0, mE.jsx)(Qv, {
          title: TD ? (0, mE.jsx)(yv.c, {
            text: TD.item.customTitle
          }) : ED("smpShop:nothingToSell"),
          children: TD && (0, mE.jsx)(yv.c, {
            text: TD.item.description
          })
        })
      }) : (0, mE.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, mE.jsx)("div", {
          className: "SmpInventoryGrid",
          children: kD.map((DD => {
            var ED, aD;
            let {
              key: cD,
              item: mD,
              meta: kD
            } = DD;
            return (0, mE.jsx)(Wn, {
              itemKey: cD,
              item: kD.item,
              quantity: kD.quantity,
              pricePerItem: kD.pricePerItem,
              tier: null !== (ED = null === (aD = mD.enchant) || void 0 === aD ? void 0 : aD.tier) && void 0 !== ED ? ED : null,
              selected: cD === vD,
              onSelect: nD
            }, cD)
          }))
        }), (0, mE.jsx)(Ca.c, {
          level: 3,
          surface: "panel",
          className: ya()("SmpSellBar", {
            SmpSellBarIdle: !yD
          }),
          children: yD ? (0, mE.jsx)(Mn, {
            entry: yD,
            choice: Ov(yD.item, ID[yD.key]),
            onChoose: DD => {
              uD({
                ...ID,
                [yD.key]: DD
              })
            }
          }) : (0, mE.jsx)("span", {
            className: "SmpMuted",
            children: ED("smpShop:tapToSell")
          })
        })]
      })
    }

    function Mn(DD) {
      var ED, aD, cD, mD;
      let {
        entry: kD,
        choice: TD,
        onChoose: vD
      } = DD;
      const {
        t: nD
      } = (0, sD.H)(), ID = En(), {
        key: uD,
        item: yD,
        meta: SD
      } = kD, CD = Uv("dropdown" === (null === (ED = yD.userInput) || void 0 === ED ? void 0 : ED.type) ? yD.userInput.dropdownOptions : []), FD = null === TD ? 0 : -(0, av.d)(yD, TD);
      return (0, mE.jsxs)(mE.Fragment, {
        children: [(0, mE.jsx)(Pv, {
          item: SD.item,
          amount: SD.quantity,
          tier: null !== (aD = null === (cD = yD.enchant) || void 0 === cD ? void 0 : cD.tier) && void 0 !== aD ? aD : null
        }), (0, mE.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, mE.jsx)("b", {
            children: (0, mE.jsx)(yv.c, {
              text: null !== (mD = yD.customTitle) && void 0 !== mD ? mD : SD.item
            })
          }), (0, mE.jsx)(Nv, {
            enchant: yD.enchant
          }), (0, mE.jsx)("small", {
            children: nD("smpShop:sellEach", {
              count: SD.quantity
            })
          })]
        }), (0, mE.jsx)(qv, {
          options: CD.map((DD => {
            let {
              label: ED,
              quantity: aD,
              isAll: cD
            } = DD;
            return {
              value: ED,
              label: cD ? nD("smpShop:all", {
                count: aD
              }) : String(aD)
            }
          })),
          value: TD,
          onChange: vD,
          ariaLabel: nD("smpShop:quantity")
        }), (0, mE.jsxs)(gD.s, {
          loading: ID.isPending(uD),
          disabled: null === TD,
          onClick: () => {
            ID.act(uD, TD)
          },
          children: [nD("smpShop:sellButton"), " ", (0, mE.jsx)(Gv, {
            amount: FD
          })]
        })]
      })
    }
    var An = aD(4745),
      Pn = aD(2935),
      Nn = aD(2849),
      Gn = aD(4737);

    function tn(DD) {
      let {
        count: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), cD = (0, kD.d)().userContext.getPlayerRanks().includes(NE.f.rank), mD = (0, Nn.i)(), TD = cD ? An.k : An.f;
      return (0, mE.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [aD(ED > TD ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: ED,
          limit: TD
        }), !cD && mD && (0, mE.jsxs)(Kv, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, Gn.t)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, mE.jsx)(Pn.e, {}), " ", aD("smpShop:hyperRankUpTo", {
            count: An.k
          })]
        })]
      })
    }

    function Kn() {
      var DD;
      const {
        t: ED
      } = (0, sD.H)(), aD = En(), cD = null === (DD = aD.shopInfo[aD.categoryKey]) || void 0 === DD ? void 0 : DD.items, mD = zv(cD, "collect"), kD = zv(cD, "myListing"), TD = (DD, ED) => aD.isPending(DD) || !1 === ED.canBuy;
      return (0, mE.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, mE.jsx)("h3", {
          className: "SmpSectionTitle",
          children: ED("smpShop:readyToCollect")
        }), mD.length > 0 ? (0, mE.jsx)("div", {
          className: "SmpList",
          children: mD.map((DD => {
            var cD, mD;
            let {
              key: kD,
              item: vD,
              meta: nD
            } = DD;
            return (0, mE.jsxs)(tv, {
              className: "SmpRow",
              children: [(0, mE.jsx)(Pv, {
                item: "sold" === nD.type ? "Gold Coin" : nD.item,
                amount: "sold" === nD.type ? 0 : nD.quantity,
                tier: null !== (cD = null === (mD = vD.enchant) || void 0 === mD ? void 0 : mD.tier) && void 0 !== cD ? cD : null
              }), (0, mE.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, mE.jsx)("b", {
                  children: (0, mE.jsx)(yv.c, {
                    text: vD.customTitle
                  })
                }), (0, mE.jsx)(Nv, {
                  enchant: vD.enchant
                }), (0, mE.jsx)("small", {
                  children: (0, mE.jsx)(yv.c, {
                    text: vD.description
                  })
                })]
              }), (0, mE.jsx)(gD.m, {
                loading: TD(kD, vD),
                onClick: () => {
                  aD.act(kD)
                },
                children: ED("smpShop:collect")
              })]
            }, kD)
          }))
        }) : (0, mE.jsx)(Qv, {
          title: ED("smpShop:nothingToCollect"),
          children: ED("smpShop:nothingToCollectHint")
        }), (0, mE.jsx)(tn, {
          count: kD.length
        }), kD.length > 0 ? (0, mE.jsx)("div", {
          className: "SmpList",
          children: kD.map((DD => {
            var cD, mD;
            let {
              key: kD,
              item: vD,
              meta: nD
            } = DD;
            return (0, mE.jsxs)(tv, {
              className: "SmpRow",
              children: [(0, mE.jsx)(Pv, {
                item: nD.item,
                amount: nD.quantity,
                tier: null !== (cD = null === (mD = vD.enchant) || void 0 === mD ? void 0 : mD.tier) && void 0 !== cD ? cD : null
              }), (0, mE.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, mE.jsx)("b", {
                  children: (0, mE.jsx)(yv.c, {
                    text: vD.customTitle
                  })
                }), (0, mE.jsx)(Nv, {
                  enchant: vD.enchant
                }), (0, mE.jsx)("small", {
                  children: ED("smpShop:timeLeft", {
                    time: Yv(nD.expiresAt)
                  })
                })]
              }), (0, mE.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, mE.jsx)(Gv, {
                  amount: nD.pricePerItem
                }), (0, mE.jsx)("small", {
                  children: ED("smpShop:each")
                })]
              }), (0, mE.jsx)(gD.R, {
                loading: TD(kD, vD),
                onClick: () => {
                  aD.act(kD)
                },
                children: ED("smpShop:cancel")
              })]
            }, kD)
          }))
        }) : (0, mE.jsx)(Qv, {
          title: ED("smpShop:noActiveListings"),
          children: ED("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Hn(DD) {
      let {
        done: ED,
        of: aD
      } = DD;
      return (0, mE.jsx)("span", {
        className: "SmpProgress",
        children: (0, mE.jsx)("i", {
          style: {
            width: `${Math.min(100,ED/Math.max(1,aD)*100)}%`
          }
        })
      })
    }

    function Qn(DD) {
      var ED, aD, cD;
      let {
        entry: mD,
        choice: kD,
        onChoose: TD
      } = DD;
      const {
        t: vD
      } = (0, sD.H)(), nD = En(), {
        key: ID,
        item: uD,
        meta: yD
      } = mD, SD = "dropdown" === (null === (ED = uD.userInput) || void 0 === ED ? void 0 : ED.type) ? uD.userInput.dropdownOptions : [], CD = !0 === yD.processing, FD = null !== yD.creator && (yD.owned > 0 || CD), jD = FD && yD.owned > 0 ? Uv(SD) : [], VD = null === kD ? 0 : null !== (aD = null === (cD = jD.find((DD => DD.label === kD))) || void 0 === cD ? void 0 : cD.quantity) && void 0 !== aD ? aD : 0;
      return (0, mE.jsxs)(tv, {
        className: "SmpRow SmpOrderRow",
        children: [(0, mE.jsx)(Pv, {
          item: yD.item
        }), (0, mE.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, mE.jsx)("b", {
            children: (0, mE.jsx)(yv.c, {
              text: uD.customTitle
            })
          }), (0, mE.jsxs)("small", {
            children: [(0, mE.jsx)(Gv, {
              amount: yD.pricePerItem
            }), " ", vD("smpShop:each"), " \xb7", " ", null === yD.creator ? vD("smpShop:you") : (0, mE.jsx)(yv.c, {
              text: [{
                entityName: yD.creator
              }]
            })]
          }), (0, mE.jsx)(Hn, {
            done: yD.delivered,
            of: yD.wanted
          })]
        }), FD ? (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)(qv, {
            options: jD.map((DD => {
              let {
                label: ED,
                quantity: aD,
                isAll: cD
              } = DD;
              return {
                value: ED,
                label: cD ? vD("smpShop:max", {
                  count: aD
                }) : String(aD)
              }
            })),
            value: kD,
            onChange: TD,
            ariaLabel: vD("smpShop:quantity")
          }), (0, mE.jsxs)(gD.s, {
            loading: nD.isPending(ID) || CD,
            disabled: null === kD,
            onClick: () => {
              nD.act(ID, kD)
            },
            children: [vD("smpShop:deliver"), " ", (0, mE.jsx)(Gv, {
              amount: VD * yD.pricePerItem
            })]
          })]
        }) : (0, mE.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === yD.creator ? vD("smpShop:yourOrder") : vD("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function rn() {
      var DD;
      const {
        t: ED
      } = (0, sD.H)(), aD = En(), mD = null === (DD = aD.shopInfo[aD.categoryKey]) || void 0 === DD ? void 0 : DD.items, kD = fv(mD, "search"), TD = fv(mD, "creator"), vD = zv(mD, "order"), nD = fv(mD, "empty"), ID = kn(kD, vD.length > 0 || null !== nD), [uD, yD] = (0, cD.useState)(!1), [SD, CD] = (0, cD.useState)({});
      return (0, mE.jsx)(sn, {
        browser: ID,
        recentLabel: ED("smpShop:recentOrders"),
        action: (0, mE.jsx)(gD.s, {
          onClick: () => {
            yD((DD => !DD))
          },
          children: ED("smpShop:createOrder")
        }),
        above: uD && (0, mE.jsx)(Vn, {
          mode: "order",
          creator: TD,
          catalogue: ID.catalogue,
          names: ID.names,
          searching: ID.loading,
          prices: [],
          onPickItem: ID.searchFor,
          onClose: () => {
            yD(!1)
          }
        }),
        onBack: () => {
          yD(!1)
        },
        summary: vD.length > 0 && ED(1 === vD.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: vD.length,
          price: wv(In(vD, "max"))
        }),
        list: ID.loading ? (0, mE.jsx)(Hv, {}) : vD.length > 0 ? (0, mE.jsx)(an.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: lv,
          observerUpdateDeps: [vD.length],
          children: vD.map((DD => (0, mE.jsx)(Qn, {
            entry: DD,
            choice: Ov(DD.item, SD[DD.key]),
            onChoose: ED => {
              CD({
                ...SD,
                [DD.key]: ED
              })
            }
          }, DD.key)))
        }) : nD ? (0, mE.jsx)(rv, {
          entry: nD
        }) : (0, mE.jsx)(Hv, {
          count: 3
        })
      })
    }

    function qn() {
      var DD;
      const {
        t: ED
      } = (0, sD.H)(), aD = En(), cD = zv(null === (DD = aD.shopInfo[aD.categoryKey]) || void 0 === DD ? void 0 : DD.items, "myOrder");
      return 0 === cD.length ? (0, mE.jsx)("div", {
        className: "SmpScreen",
        children: (0, mE.jsx)(Qv, {
          title: ED("smpShop:noOrders"),
          children: ED("smpShop:noOrdersHint")
        })
      }) : (0, mE.jsx)("div", {
        className: "SmpScreen",
        children: (0, mE.jsx)("div", {
          className: "SmpList",
          children: cD.map((DD => {
            let {
              key: cD,
              item: mD,
              meta: kD
            } = DD;
            const TD = aD.isPending(cD) || !1 === mD.canBuy;
            return (0, mE.jsxs)(tv, {
              className: "SmpRow",
              children: [(0, mE.jsx)(Pv, {
                item: kD.item,
                amount: kD.collectable
              }), (0, mE.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, mE.jsx)("b", {
                  children: (0, mE.jsx)(yv.c, {
                    text: mD.customTitle
                  })
                }), (0, mE.jsxs)("small", {
                  children: [(0, mE.jsx)(Gv, {
                    amount: kD.pricePerItem
                  }), " ", ED("smpShop:each"), kD.collectable > 0 && ` \xb7 ${ED("smpShop:readyCount",{count:kD.collectable})}`]
                }), (0, mE.jsx)(Hn, {
                  done: kD.delivered,
                  of: kD.wanted
                })]
              }), kD.collectable > 0 ? (0, mE.jsx)(gD.m, {
                loading: TD,
                onClick: () => {
                  aD.act(cD)
                },
                children: ED("smpShop:collectCount", {
                  count: kD.collectable
                })
              }) : (0, mE.jsx)(gD.R, {
                loading: TD,
                onClick: () => {
                  aD.act(cD)
                },
                children: ED("smpShop:cancel")
              })]
            }, cD)
          }))
        })
      })
    }
    const Bn = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Jn = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Rn(DD, ED) {
      let aD = !1;
      const cD = {};
      for (const mD in DD) ED(mD, DD[mD]) ? cD[mD] = DD[mD] : aD = !0;
      return aD ? cD : DD
    }

    function Xn(DD) {
      var ED, aD, mD, kD;
      const {
        show: TD,
        shopInfo: vD,
        selectedCategoryKey: nD
      } = DD, {
        t: ID
      } = (0, sD.H)(), uD = null !== nD && void 0 !== nD ? nD : "", yD = iv(vD, uD), SD = null === (ED = vD[uD]) || void 0 === ED ? void 0 : ED.items, CD = null !== yD, [FD, jD] = (0, cD.useState)({}), [VD, eD] = (0, cD.useState)([]), [bD, WD] = (0, cD.useState)(!1), [wD, MD] = (0, cD.useState)(null), [, AD] = (0, cD.useState)(0), PD = (0, cD.useRef)(0), ND = (0, cD.useRef)({}), GD = (0, cD.useRef)({
        items: SD,
        pending: FD,
        shopInfo: vD,
        active: CD,
        show: TD,
        canAfford: DD.canAfford,
        buy: DD.buy
      });
      GD.current = {
        items: SD,
        pending: FD,
        shopInfo: vD,
        active: CD,
        show: TD,
        canAfford: DD.canAfford,
        buy: DD.buy
      };
      const tD = (0, cD.useCallback)((DD => {
        PD.current++;
        const ED = PD.current;
        eD((aD => [{
          id: ED,
          text: DD
        }, ...aD].slice(0, 8))), MD(ED)
      }), []);
      (0, cD.useEffect)((() => {
        if (null === wD) return;
        const DD = setTimeout((() => {
          MD(null)
        }), bv.d);
        return () => {
          clearTimeout(DD)
        }
      }), [wD]), (0, cD.useEffect)((() => {
        const ED = DD.message;
        if (!ED) return;
        const {
          shopInfo: aD,
          active: cD,
          items: mD
        } = GD.current, kD = null !== ED.categoryKey ? null !== iv(aD, ED.categoryKey) : cD;
        (kD || cD) && tD(ED.text), kD && jD((DD => Rn(DD, (DD => {
          var ED, aD;
          return !Bn.has(null === mD || void 0 === mD || null === (ED = mD[DD]) || void 0 === ED || null === (aD = ED.smp) || void 0 === aD ? void 0 : aD.kind)
        }))))
      }), [DD.message, tD]), (0, cD.useEffect)((() => {
        jD((DD => Rn(DD, ((DD, ED) => dv(null === SD || void 0 === SD ? void 0 : SD[DD]) === ED.snapshot))))
      }), [vD, SD]);
      const KD = Object.keys(FD).length > 0;
      (0, cD.useEffect)((() => {
        if (!KD) return;
        const DD = setInterval((() => {
          const {
            pending: DD,
            items: ED,
            show: aD
          } = GD.current;
          if (!aD) return;
          AD((DD => DD + 1));
          const cD = Date.now(),
            mD = Object.keys(DD).filter((aD => cD - DD[aD].at >= 12e3 && dv(null === ED || void 0 === ED ? void 0 : ED[aD]) === DD[aD].snapshot));
          if (0 === mD.length) return;
          const kD = mD.some((aD => {
            var cD, mD;
            return "search" !== (null === ED || void 0 === ED || null === (cD = ED[aD]) || void 0 === cD || null === (mD = cD.smp) || void 0 === mD ? void 0 : mD.kind) || DD[aD].resend
          }));
          for (const TD of mD) ND.current[TD] = cD;
          jD((DD => Rn(DD, (DD => !mD.includes(DD))))), kD && tD(ID("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(DD)
        }
      }), [KD]), (0, cD.useEffect)((() => {
        jD({})
      }), [uD]), (0, cD.useEffect)((() => {
        TD || WD(!1)
      }), [TD]);
      const HD = (0, cD.useCallback)((function(DD, ED) {
          let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: cD,
            pending: mD,
            canAfford: kD,
            buy: TD
          } = GD.current, vD = null === cD || void 0 === cD ? void 0 : cD[DD];
          if (!vD || DD in mD || !1 === vD.canBuy) return !1;
          if (!kD(vD, (0, av.d)(vD, ED))) return !1;
          TD(DD, vD, ED);
          const nD = {
            snapshot: dv(vD),
            at: Date.now(),
            resend: aD
          };
          return GD.current.pending = {
            ...GD.current.pending,
            [DD]: nD
          }, jD((ED => ({
            ...ED,
            [DD]: nD
          }))), !0
        }), []),
        QD = (0, cD.useMemo)((() => ({
          shopInfo: vD,
          categoryKey: uD,
          canAfford: DD.canAfford,
          isPending: DD => DD in FD,
          gaveUpAt: DD => {
            var ED;
            return null !== (ED = ND.current[DD]) && void 0 !== ED ? ED : 0
          },
          act: HD,
          notify: tD
        })), [vD, uD, DD.canAfford, FD, HD, tD]),
        rD = Math.min(...Object.values(FD).map((DD => DD.at))),
        qD = KD && Date.now() - rD > 1500,
        BD = VD.length > 1,
        JD = null !== (aD = null === (mD = vD[uD]) || void 0 === mD ? void 0 : mD.customTitle) && void 0 !== aD ? aD : uD,
        RD = null === (kD = vD[uD]) || void 0 === kD ? void 0 : kD.description;
      let XD = null;
      return "market" === yD ? XD = (0, mE.jsx)(en, {}) : "sell" === yD ? XD = (0, mE.jsx)(wn, {}) : "collect" === yD ? XD = (0, mE.jsx)(Kn, {}) : "orders" === yD ? XD = (0, mE.jsx)(rn, {}) : "myOrders" === yD && (XD = (0, mE.jsx)(qn, {})), (0, mE.jsx)(Dn.Provider, {
        value: QD,
        children: (0, mE.jsx)("div", {
          className: "SmpShopHost",
          hidden: !CD,
          children: (0, mE.jsxs)("div", {
            className: "SmpShop",
            children: [(0, mE.jsx)("header", {
              className: "SmpHeader",
              children: (0, mE.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, mE.jsxs)("h2", {
                  children: [yD && (0, mE.jsx)(ZD.e, {
                    name: Jn[yD]
                  }), ID(JD)]
                }), RD && (0, mE.jsx)("p", {
                  children: (0, mE.jsx)(yv.c, {
                    text: RD
                  })
                })]
              })
            }), (0, mE.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: TD && XD
            }), (0, mE.jsxs)("button", {
              type: "button",
              className: ya()("SmpStatus", {
                SmpStatusWaiting: KD,
                SmpStatusFresh: !KD && null !== wD,
                SmpStatusHasHistory: BD
              }),
              "aria-live": "polite",
              "aria-expanded": BD ? bD : void 0,
              onClick: () => {
                BD && WD((DD => !DD))
              },
              children: [KD ? (0, mE.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, mE.jsx)(Bv, {}), ID(qD ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : VD[0] ? (0, mE.jsx)("span", {
                className: "SmpStatusText",
                children: (0, mE.jsx)(yv.c, {
                  text: VD[0].text
                })
              }, VD[0].id) : (0, mE.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: ID("smpShop:ready")
              }), BD && (0, mE.jsx)("small", {
                children: ID("smpShop:recentMessages", {
                  count: VD.length
                })
              })]
            }), bD && BD && (0, mE.jsx)(Ca.c, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: VD.map((DD => (0, mE.jsx)("div", {
                children: (0, mE.jsx)(yv.c, {
                  text: DD.text
                })
              }, DD.id)))
            })]
          })
        })
      })
    }
    var Ln = aD(2797),
      xn = aD(10634);
    const zn = "\x1floadout";

    function fn(DD) {
      const ED = [];
      for (const aD in DD) {
        const cD = DD[aD].loadout;
        cD && ED.push({
          categoryKey: aD,
          config: cD
        })
      }
      return ED.sort(((DD, ED) => hn(DD.config) - hn(ED.config)))
    }

    function hn(DD) {
      return "gun" === DD.slot ? 0 : DD.tier
    }

    function Yn(DD) {
      const ED = [];
      for (const aD of (0, bv.o)(DD)) DD[aD].loadout ? ED.includes(zn) || ED.push(zn) : ED.push(aD);
      return ED
    }

    function Un(DD, ED) {
      const aD = [];
      for (const cD in DD) {
        const mD = DD[cD].loadout;
        (null === mD || void 0 === mD ? void 0 : mD.kind) === ED && aD.push({
          key: cD,
          item: DD[cD],
          meta: mD
        })
      }
      return aD.sort(((DD, ED) => {
        const aD = gn(DD.meta) - gn(ED.meta);
        return 0 !== aD ? aD : DD.meta.free !== ED.meta.free ? DD.meta.free ? -1 : 1 : DD.key.localeCompare(ED.key)
      }))
    }
    const pn = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function gn(DD) {
      return "gun" === DD.kind ? pn.indexOf(DD.gunClass) : 0
    }
    const Zn = ["damage", "fireRate", "accuracy"];

    function On(DD, ED) {
      var aD, cD, mD;
      const kD = xn.d[DD];
      if (!kD) return null;
      const TD = {
        ...kD,
        ...ED
      };
      return {
        damage: TD.damage * (null !== (aD = TD.shotPelletCount) && void 0 !== aD ? aD : 1),
        fireRate: dn(TD.fireRate, null !== (cD = TD.burstCount) && void 0 !== cD ? cD : 1, null !== (mD = TD.burstDelay) && void 0 !== mD ? mD : 0),
        accuracy: -(TD.altInaccuracyStanding + TD.altInaccuracyFromShot),
        clipSize: TD.clipSize
      }
    }

    function dn(DD, ED, aD) {
      return 6e4 * ED / (6e4 / DD + (ED - 1) * aD)
    }

    function Ds(DD, ED, aD, cD) {
      if ("accuracy" !== DD) return aD <= 0 ? 1 : ED / aD;
      const mD = Math.sqrt(-cD) - Math.sqrt(-aD);
      return mD <= 0 ? 1 : 1 - (Math.sqrt(-ED) - Math.sqrt(-aD)) / mD * .94
    }

    function Es(DD) {
      let {
        iconName: ED
      } = DD;
      return ID.gameBridge.lookup("isItemName", ED) ? (0, mE.jsx)(Tv.e, {
        itemName: ED,
        amount: 1
      }) : (0, mE.jsx)(ZD.e, {
        name: ED,
        className: "2x"
      })
    }

    function as(DD) {
      let {
        currency: ED,
        className: aD,
        iconRef: cD
      } = DD;
      return (0, mE.jsx)("span", {
        ref: cD,
        className: aD,
        style: {
          color: ED.iconColour
        },
        children: (0, mE.jsx)(Es, {
          iconName: ED.icon
        })
      })
    }
    const cs = {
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

    function ms(DD) {
      let {
        entry: ED,
        stats: aD,
        bars: cD,
        compared: mD,
        buy: kD,
        canAfford: TD,
        currency: vD
      } = DD;
      const {
        t: nD
      } = (0, sD.H)(), {
        meta: ID
      } = ED;
      return (0, mE.jsxs)("div", {
        className: ya()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: ID.equipped,
          LoadoutCardLocked: !ID.unlocked
        }),
        children: [!ID.unlocked && (0, mE.jsx)(ZD.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, mE.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, mE.jsx)(Tv.e, {
            itemName: ID.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, mE.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, mE.jsx)("b", {
            children: ED.key
          }), (0, mE.jsxs)("small", {
            children: [nD(cs[ID.gunClass]), aD && (0, mE.jsxs)(mE.Fragment, {
              children: [" \xb7 ", nD("loadoutShop:rounds", {
                count: aD.clipSize
              })]
            })]
          })]
        }), aD && cD && (0, mE.jsx)("div", {
          className: "LoadoutStats",
          children: Zn.map((DD => {
            const ED = mD ? function(DD, ED) {
              const aD = Math.max(Math.abs(DD), Math.abs(ED), 1);
              return Math.abs(DD - ED) / aD < .05 ? null : DD > ED ? "better" : "worse"
            }(aD[DD], mD[DD]) : null;
            return (0, mE.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, mE.jsx)("span", {
                children: nD(`loadoutShop:${DD}`)
              }), (0, mE.jsx)("div", {
                className: "LoadoutBar",
                children: (0, mE.jsx)("i", {
                  className: ya()({
                    LoadoutBarBetter: "better" === ED,
                    LoadoutBarWorse: "worse" === ED
                  }),
                  style: {
                    width: 100 * cD[DD] + "%"
                  }
                })
              })]
            }, DD)
          }))
        }), (0, mE.jsx)(Ts, {
          entry: ED,
          buy: kD,
          canAfford: TD,
          currency: vD
        })]
      })
    }

    function ks(DD) {
      let {
        entry: ED,
        buy: aD,
        canAfford: cD,
        currency: mD
      } = DD;
      const {
        meta: kD
      } = ED;
      return (0, mE.jsxs)("div", {
        className: ya()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: kD.equipped,
          LoadoutCardLocked: !kD.unlocked
        }),
        children: [!kD.unlocked && (0, mE.jsx)(ZD.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, mE.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, mE.jsx)(ZD.e, {
            name: kD.icon
          })
        }), (0, mE.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, mE.jsx)("b", {
            children: ED.key
          }), (0, mE.jsx)("small", {
            children: kD.description
          })]
        }), (0, mE.jsx)(Ts, {
          entry: ED,
          buy: aD,
          canAfford: cD,
          currency: mD
        })]
      })
    }

    function Ts(DD) {
      let {
        entry: ED,
        buy: aD,
        canAfford: cD,
        currency: mD
      } = DD;
      const {
        t: kD
      } = (0, sD.H)(), {
        meta: TD,
        item: vD
      } = ED, nD = () => {
        aD(ED.key, vD)
      };
      return (0, mE.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [TD.equipped && (0, mE.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, mE.jsx)(ZD.e, {
            name: "check"
          }), kD("loadoutShop:equipped")]
        }), TD.unlocked && !TD.equipped && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)("span", {
            className: "LoadoutCardState",
            children: TD.free ? kD("loadoutShop:free") : kD("loadoutShop:owned")
          }), (0, mE.jsx)(gD.h, {
            className: "LoadoutCardButton",
            disabled: !cD,
            onClick: nD,
            children: kD("loadoutShop:equip")
          })]
        }), !TD.unlocked && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsxs)("span", {
            className: ya()("LoadoutPrice", {
              LoadoutPriceShort: !cD
            }),
            children: [mD && (0, mE.jsx)(as, {
              currency: mD,
              className: "LoadoutPriceIcon"
            }), vD.cost]
          }), (0, mE.jsx)(gD.m, {
            className: "LoadoutCardButton",
            disabled: !cD,
            onClick: nD,
            children: kD("loadoutShop:unlock")
          })]
        })]
      })
    }

    function vs(DD) {
      let {
        shopInfo: ED,
        selectedCategoryKey: aD,
        selectCategory: mD,
        buy: kD,
        canAfford: TD,
        currencyAmounts: vD
      } = DD;
      const {
        t: nD
      } = (0, sD.H)(), ID = fn(ED), {
        loadout: uD,
        items: yD
      } = ED[aD], SD = DD => TD(DD, (0, av.d)(DD, null)), CD = {
        buy: (DD, ED) => {
          SD(ED) && kD(DD, ED)
        },
        affordable: SD,
        currencyAmounts: vD
      };
      return (0, mE.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, mE.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, mE.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, mE.jsx)("h2", {
              children: nD("loadoutShop:title")
            }), (0, mE.jsx)("p", {
              children: nD("loadoutShop:subtitle")
            })]
          }), (0, mE.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: ID.map((DD => {
              var kD, TD;
              const {
                config: nD
              } = DD;
              return (0, mE.jsxs)(cD.Fragment, {
                children: ["perk" === nD.slot && (0, mE.jsx)(ss, {
                  points: nD.points,
                  reached: (null !== (kD = null === vD || void 0 === vD || null === (TD = vD[nD.pointsCurrency]) || void 0 === TD ? void 0 : TD.amount) && void 0 !== kD ? kD : 0) >= nD.points
                }), (0, mE.jsx)(Is, {
                  slot: DD,
                  items: ED[DD.categoryKey].items,
                  selected: DD.categoryKey === aD,
                  onClick: () => {
                    mD(DD.categoryKey)
                  }
                })]
              }, DD.categoryKey)
            }))
          }), (0, mE.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === uD || void 0 === uD ? void 0 : uD.slot) && (0, mE.jsx)(ys, {
              items: yD,
              ...CD
            }), "perk" === (null === uD || void 0 === uD ? void 0 : uD.slot) && (0, mE.jsxs)(mE.Fragment, {
              children: [(0, mE.jsx)("p", {
                className: "LoadoutPickerNote",
                children: nD("loadoutShop:tierPicker", {
                  tier: uD.tier,
                  points: uD.points
                })
              }), (0, mE.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: Un(yD, "perk").map((DD => (0, mE.jsx)(ks, {
                  entry: DD,
                  buy: CD.buy,
                  canAfford: SD(DD.item),
                  currency: ns(vD, DD.item)
                }, DD.key)))
              })]
            })]
          })]
        })
      })
    }

    function ns(DD, ED) {
      return ED.currency ? null === DD || void 0 === DD ? void 0 : DD[ED.currency] : void 0
    }

    function ss(DD) {
      let {
        points: ED,
        reached: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return (0, mE.jsxs)("div", {
        className: ya()("LoadoutStep", {
          LoadoutStepReached: aD
        }),
        title: cD("loadoutShop:pointsTooltip", {
          points: ED
        }),
        children: [(0, mE.jsx)(ZD.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, mE.jsxs)("span", {
          children: [aD && (0, mE.jsx)(ZD.e, {
            name: "check"
          }), cD("loadoutShop:points", {
            points: ED
          })]
        })]
      })
    }

    function Is(DD) {
      let {
        slot: ED,
        items: aD,
        selected: cD,
        onClick: mD
      } = DD;
      const {
        t: kD
      } = (0, sD.H)(), {
        config: TD
      } = ED, vD = "gun" === TD.slot ? us(Un(aD, "gun")) : us(Un(aD, "perk")), nD = "gun" === TD.slot ? kD("loadoutShop:gun") : kD("loadoutShop:tier", {
        tier: TD.tier
      });
      return (0, mE.jsxs)("button", {
        type: "button",
        className: ya()("LoadoutSlot", {
          LoadoutSlotSelected: cD,
          LoadoutSlotEmpty: !vD
        }),
        "data-pad-tab": !0,
        "data-pad-selected": cD ? "true" : void 0,
        "aria-pressed": cD,
        onClick: mD,
        children: [(0, mE.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === vD || void 0 === vD ? void 0 : vD.meta.kind) && (0, mE.jsx)(Tv.e, {
            itemName: vD.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === vD || void 0 === vD ? void 0 : vD.meta.kind) && (0, mE.jsx)(ZD.e, {
            name: vD.meta.icon
          }), !vD && (0, mE.jsx)(ZD.e, {
            name: "plus"
          })]
        }), (0, mE.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, mE.jsx)("small", {
            children: nD
          }), (0, mE.jsx)("b", {
            children: vD ? vD.key : kD("gun" === TD.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function us(DD) {
      var ED;
      return null !== (ED = DD.find((DD => DD.meta.equipped))) && void 0 !== ED ? ED : null
    }

    function ys(DD) {
      let {
        items: ED,
        buy: aD,
        affordable: cD,
        currencyAmounts: mD
      } = DD;
      const {
        t: kD
      } = (0, sD.H)(), TD = Un(ED, "gun"), vD = us(TD), nD = {};
      for (const {
          meta: sD
        }
        of TD) {
        const DD = Ln.e.get(`${sD.gun}GunStats`),
          ED = On(sD.gun, DD);
        ED && (nD[sD.gun] = ED)
      }
      const ID = function(DD) {
          const ED = {},
            aD = {};
          for (const mD of Zn) {
            ED[mD] = -1 / 0, aD[mD] = 1 / 0;
            for (const cD in DD) ED[mD] = Math.max(ED[mD], DD[cD][mD]), aD[mD] = Math.min(aD[mD], DD[cD][mD])
          }
          const cD = {};
          for (const mD in DD) {
            cD[mD] = {};
            for (const kD of Zn) cD[mD][kD] = Math.max(.06, Ds(kD, DD[mD][kD], ED[kD], aD[kD]))
          }
          return cD
        }(nD),
        uD = vD ? nD[vD.meta.gun] : void 0,
        [yD, SD] = kD("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, mE.jsxs)(mE.Fragment, {
        children: [vD && (0, mE.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [yD, (0, mE.jsx)("b", {
            className: "LoadoutGold",
            children: vD.key
          }), SD]
        }), (0, mE.jsx)("div", {
          className: "LoadoutGunGrid",
          children: TD.map((DD => (0, mE.jsx)(ms, {
            entry: DD,
            stats: nD[DD.meta.gun],
            bars: ID[DD.meta.gun],
            compared: DD.meta.equipped ? void 0 : uD,
            buy: aD,
            canAfford: cD(DD.item),
            currency: ns(mD, DD.item)
          }, DD.key)))
        })]
      })
    }
    var Ss = aD(2478),
      Cs = aD(2358);
    const Fs = (0, cD.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var Vs = aD(6790),
      es = aD(40110);

    function bs(DD, ED, aD) {
      const cD = DD.filter((DD => DD !== ED));
      return cD.splice(aD, 0, ED), cD
    }

    function Ws(DD, ED) {
      return DD.length === ED.length && DD.every(((DD, aD) => DD === ED[aD]))
    }
    var ws = aD(40121);

    function Ms(DD) {
      let {
        count: ED,
        max: aD,
        canReset: mD,
        onReset: kD,
        onDone: TD
      } = DD;
      const {
        t: vD
      } = (0, sD.H)(), [nD, ID] = (0, cD.useState)(!1);
      return (0, cD.useEffect)((() => {
        if (!nD) return;
        const DD = window.setTimeout((() => {
          ID(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(DD)
        }
      }), [nD]), (0, mE.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, mE.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: vD("bedwarsShop:editing")
        }), (0, mE.jsxs)(Ca.c, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: ya()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: ED >= aD
          }),
          title: vD("bedwarsShop:pinnedCount", {
            pinned: ED,
            max: aD
          }),
          children: [(0, mE.jsx)(ZD.e, {
            name: "thumbs-up"
          }), ED, "/", aD]
        }), (0, mE.jsxs)(Ca.c, {
          level: 3,
          surface: "raised",
          interactive: mD,
          as: "button",
          type: "button",
          className: ya()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: nD
          }),
          disabled: !mD,
          "aria-label": vD("bedwarsShop:resetQuickBuy"),
          title: vD("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            nD ? (ID(!1), kD()) : ID(!0)
          },
          children: [(0, mE.jsx)(ZD.e, {
            name: "rotate-left"
          }), nD && vD("bedwarsShop:resetConfirm")]
        }), (0, mE.jsxs)(Ca.c, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: TD,
          children: [(0, mE.jsx)(ZD.e, {
            name: "check"
          }), vD("bedwarsShop:done")]
        })]
      })
    }
    var As = aD(40125),
      Ps = aD(2036);

    function Ns(DD) {
      let {
        item: ED,
        state: aD,
        currency: cD
      } = DD;
      const {
        t: mD
      } = (0, sD.H)();
      if ((0, es.w)(aD)) {
        var kD;
        const DD = null === (kD = ED.bedwars) || void 0 === kD ? void 0 : kD.tiers,
          cD = void 0 !== DD && DD.owned >= DD.total;
        return (0, mE.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, mE.jsx)(ZD.e, {
            name: "done" === aD ? "check" : "xmark"
          }), cD && mD("bedwarsShop:max"), !cD && ED.buyButtonText && (0, mE.jsx)(yv.c, {
            text: ED.buyButtonText
          })]
        })
      }
      return (0, mE.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [cD && (0, mE.jsx)(as, {
          currency: cD,
          className: "BedwarsTilePriceIcon"
        }), (0, mE.jsx)("b", {
          children: (0, av.d)(ED, null)
        }), "short" === aD && (0, mE.jsx)(ZD.e, {
          name: "lock"
        })]
      })
    }

    function Gs(DD) {
      let {
        paid: ED,
        price: aD
      } = DD;
      return (0, mE.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, mE.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * ED / aD + "%"
          }
        }), (0, mE.jsxs)("b", {
          children: [ED, "/", aD]
        })]
      })
    }

    function ts(DD) {
      var ED;
      let {
        item: aD
      } = DD;
      return (0, mE.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, mE.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [aD.image && (0, mE.jsx)(nv, {
            item: aD
          }), (null !== (ED = aD.amount) && void 0 !== ED ? ED : 0) > 1 && (0, mE.jsx)("b", {
            className: "BedwarsTileAmount",
            children: aD.amount
          })]
        })
      })
    }

    function Ks(DD) {
      var ED, aD, mD, kD, TD, vD;
      let {
        itemKey: nD,
        keyCode: ID,
        touch: uD,
        item: yD,
        state: SD,
        currency: CD,
        waiting: FD,
        actions: jD
      } = DD;
      const {
        t: VD
      } = (0, sD.H)(), eD = (0, cD.useRef)(null), bD = (0, cD.useRef)({
        itemKey: nD,
        state: SD,
        actions: jD
      });
      bD.current = {
        itemKey: nD,
        state: SD,
        actions: jD
      };
      const WD = (0, cD.useRef)(null),
        wD = (0, cD.useRef)(0),
        MD = (0, cD.useRef)(0),
        AD = (0, cD.useRef)(null),
        PD = (0, cD.useRef)(!1),
        ND = !0 === (null === (ED = yD.bedwars) || void 0 === ED ? void 0 : ED.stackable),
        GD = null === (aD = yD.bedwars) || void 0 === aD ? void 0 : aD.board,
        tD = () => {
          var DD, ED;
          window.clearTimeout(wD.current), window.clearInterval(MD.current), null === (DD = AD.current) || void 0 === DD || DD.abort(), AD.current = null, WD.current = null, null === (ED = eD.current) || void 0 === ED || ED.classList.remove("BedwarsTileHolding")
        };
      (0, cD.useEffect)((() => tD), []);
      const KD = (0, es.w)(SD);
      return (0, mE.jsxs)(Ca.c, {
        as: "button",
        level: 3,
        interactive: !KD,
        ref: eD,
        type: "button",
        className: ya()("BedwarsTile", `BedwarsTile-${SD}`),
        "data-key-code": null !== ID && void 0 !== ID ? ID : void 0,
        "aria-disabled": KD || void 0,
        "data-pad-repeat": null !== (mD = (0, jv.d)(yD)) && void 0 !== mD ? mD : void 0,
        "data-pad-repeat-wait": FD || void 0,
        onPointerDown: DD => {
          if (DD.button > 0 || (0, Fv.o)(DD.nativeEvent)) return;
          tD(), PD.current = !1, WD.current = {
            x: DD.clientX,
            y: DD.clientY
          };
          const ED = "mouse" !== DD.pointerType;
          wD.current = window.setTimeout((() => {
            (DD => {
              const ED = eD.current;
              if (!WD.current || !ED) return;
              const aD = ND && "buy" === bD.current.state;
              if ((aD || DD) && (PD.current = !0, (0, Mv.x)(), DD && bD.current.actions.showTip(bD.current.itemKey, ED), aD && bD.current.actions.attempt(bD.current.itemKey, ED, !1))) {
                ED.classList.add("BedwarsTileHolding");
                const DD = new AbortController;
                window.addEventListener("pointerdown", tD, {
                  capture: !0,
                  signal: DD.signal
                }), window.addEventListener("blur", tD, {
                  signal: DD.signal
                }), document.addEventListener("visibilitychange", tD, {
                  signal: DD.signal
                }), AD.current = DD;
                let aD = 0;
                MD.current = window.setInterval((() => {
                  (++aD > 16 || !bD.current.actions.attempt(bD.current.itemKey, ED, !0)) && tD()
                }), 250)
              }
            })(ED)
          }), 380)
        },
        onPointerMove: DD => {
          const ED = WD.current;
          !ED || PD.current || (0, Ps.d)(ED, DD) || window.clearTimeout(wD.current)
        },
        onPointerUp: tD,
        onPointerCancel: tD,
        onPointerLeave: DD => {
          tD(), "mouse" === DD.pointerType && jD.showTip(null, null)
        },
        onPointerEnter: DD => {
          "mouse" === DD.pointerType && eD.current && jD.showTip(nD, eD.current)
        },
        onContextMenu: DD => {
          DD.preventDefault()
        },
        onClick: DD => {
          const ED = PD.current && DD.detail > 0;
          DD.detail > 0 && (PD.current = !1), ED || eD.current && jD.attempt(nD, eD.current, !1)
        },
        children: [(ID || uD || yD.badge) && (0, mE.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [ID && (0, mE.jsx)(gm.e, {
            keyCode: ID,
            padHidesKey: !0
          }), uD && (0, mE.jsx)(Ca.c, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "data-click-sound": "off",
            "aria-hidden": "true",
            onPointerDown: DD => {
              DD.stopPropagation()
            },
            onClick: DD => {
              DD.stopPropagation(), jD.showTip(nD, eD.current)
            },
            children: (0, mE.jsx)(ZD.e, {
              name: "circle-info"
            })
          }), yD.badge && (0, mE.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, mE.jsx)(yv.c, {
              text: yD.badge.text
            })
          })]
        }), (null === (kD = yD.bedwars) || void 0 === kD ? void 0 : kD.tiers) && (0, mE.jsx)(As.d, {
          owned: yD.bedwars.tiers.owned,
          total: yD.bedwars.tiers.total
        }), (0, mE.jsx)(ts, {
          item: yD
        }), (0, mE.jsxs)("span", {
          className: "BedwarsTileName",
          children: [GD && VD(`bedwarsShop:${GD}`), !GD && (0, mE.jsx)(yv.c, {
            text: null !== (TD = yD.customTitle) && void 0 !== TD ? TD : nD
          })]
        }), GD && (0, mE.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, mE.jsx)(yv.c, {
            text: yD.description
          })
        }), (null === (vD = yD.bedwars) || void 0 === vD ? void 0 : vD.chipIn) && (0, mE.jsx)(Gs, {
          paid: yD.bedwars.chipIn.paid,
          price: yD.bedwars.chipIn.price
        }), (0, mE.jsx)(Ns, {
          item: yD,
          state: SD,
          currency: CD
        })]
      })
    }

    function Hs(DD) {
      DD.animate([{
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

    function Qs(DD) {
      var ED, aD;
      let {
        itemKey: cD,
        item: mD,
        className: kD,
        corner: TD,
        extra: vD,
        bar: nD,
        ...sD
      } = DD;
      return (0, mE.jsxs)(Ca.c, {
        as: "button",
        level: 3,
        type: "button",
        className: ya()("BedwarsTile", "BedwarsEditTile", kD),
        onContextMenu: DD => {
          DD.preventDefault()
        },
        ...sD,
        children: [(0, mE.jsx)("span", {
          className: "BedwarsTileCorner",
          children: TD
        }), vD, (null === (ED = mD.bedwars) || void 0 === ED ? void 0 : ED.tiers) && (0, mE.jsx)(As.d, {
          owned: mD.bedwars.tiers.owned,
          total: mD.bedwars.tiers.total
        }), (0, mE.jsx)(ts, {
          item: mD
        }), (0, mE.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, mE.jsx)(yv.c, {
            text: null !== (aD = mD.customTitle) && void 0 !== aD ? aD : cD
          })
        }), nD]
      })
    }

    function rs(DD) {
      let {
        shopInfo: ED,
        categoryKey: aD,
        editable: mD,
        draft: kD,
        setDraft: TD,
        touch: vD,
        tileStateOf: nD,
        currencyOf: ID,
        keyCodes: uD
      } = DD;
      const {
        t: yD
      } = (0, sD.H)(), SD = mD.maxPins, [CD, FD] = (0, cD.useState)(null), jD = null !== CD && kD.includes(CD) ? CD : null, VD = function(DD) {
        const [ED, aD] = (0, cD.useState)(null), mD = (0, cD.useRef)(null), kD = (0, cD.useRef)(null), TD = (0, cD.useRef)(!1), vD = (0, cD.useRef)(DD);
        return vD.current = DD, (0, cD.useEffect)((() => () => {
          var DD;
          null === (DD = kD.current) || void 0 === DD || DD.abort()
        }), []), {
          dragging: ED,
          ghostRef: mD,
          onPointerDown: (DD, ED) => {
            var cD;
            if (TD.current = !1, ED.button > 0 || (0, Fv.o)(ED.nativeEvent)) return;
            null === (cD = kD.current) || void 0 === cD || cD.abort();
            const nD = new AbortController;
            kD.current = nD;
            const sD = {
                x: ED.clientX,
                y: ED.clientY
              },
              ID = ED.pointerId;
            let uD = !1;
            window.addEventListener("pointermove", (ED => {
              if (ED.pointerId !== ID || !uD && (0, Ps.d)(sD, ED)) return;
              uD || (uD = !0, (0, Mv.x)(), aD({
                pin: DD,
                x: ED.clientX,
                y: ED.clientY
              }));
              const cD = mD.current;
              cD && (cD.style.left = `${ED.clientX}px`, cD.style.top = `${ED.clientY}px`), vD.current(DD, ED.clientX, ED.clientY)
            }), {
              signal: nD.signal
            });
            const yD = DD => {
              DD.pointerId === ID && (nD.abort(), uD && (TD.current = !0, aD(null)))
            };
            window.addEventListener("pointerup", yD, {
              signal: nD.signal
            }), window.addEventListener("pointercancel", yD, {
              signal: nD.signal
            })
          },
          endsDrag: () => {
            const DD = TD.current;
            return TD.current = !1, DD
          }
        }
      }(((DD, ED, aD) => {
        var cD;
        const mD = null === (cD = document.elementFromPoint(ED, aD)) || void 0 === cD ? void 0 : cD.closest("[data-qb-slot]"),
          vD = mD ? Math.min(Number(mD.dataset.qbSlot), kD.length - 1) : -1; - 1 !== vD && kD[vD] !== DD && TD(bs(kD, DD, vD))
      })), eD = ED[aD].items;
      if (aD !== mD.categoryKey) return (0, mE.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, es.K)(eD).map((DD => {
          var ED;
          const aD = eD[DD],
            cD = null === (ED = aD.bedwars) || void 0 === ED ? void 0 : ED.pin,
            mD = void 0 !== cD && kD.includes(cD);
          return (0, mE.jsx)(Qs, {
            itemKey: DD,
            item: aD,
            className: ya()({
              BedwarsEditTilePinned: mD,
              BedwarsEditTileOff: void 0 === cD || !mD && kD.length >= SD
            }),
            "aria-disabled": void 0 === cD || void 0,
            "aria-pressed": mD,
            corner: null,
            bar: (0, mE.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, mE.jsx)(ZD.e, {
                name: mD ? "check" : "plus"
              }), yD(mD ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: DD => {
              const ED = void 0 === cD ? null : function(DD, ED, aD) {
                return DD.includes(ED) ? DD.filter((DD => DD !== ED)) : DD.length < aD ? [...DD, ED] : null
              }(kD, cD, SD);
              ED ? TD(ED) : Hs(DD.currentTarget)
            }
          }, DD)
        }))
      });
      const bD = function(DD) {
          const ED = new Map;
          for (const {
              categoryKey: cD,
              tab: mD
            }
            of(0, es.j)(DD)) {
            if (null === mD || "quickBuy" === mD) continue;
            const kD = DD[cD].items;
            for (const DD in kD) {
              var aD;
              const mD = null === (aD = kD[DD].bedwars) || void 0 === aD ? void 0 : aD.pin;
              void 0 === mD || ED.has(mD) || ED.set(mD, {
                categoryKey: cD,
                itemKey: DD
              })
            }
          }
          return ED
        }(ED),
        WD = kD.flatMap((DD => {
          const aD = bD.get(DD);
          return aD ? [{
            pin: DD,
            ...aD,
            item: ED[aD.categoryKey].items[aD.itemKey]
          }] : []
        })),
        wD = function(DD) {
          return (0, es.K)(DD).filter((ED => {
            var aD;
            return void 0 === (null === (aD = DD[ED].bedwars) || void 0 === aD ? void 0 : aD.pin)
          }))
        }(eD),
        MD = Math.max(0, SD - WD.length),
        AD = VD.dragging && bD.get(VD.dragging.pin),
        PD = DD => {
          null !== jD && TD(bs(kD, jD, Math.min(DD, kD.length - 1))), FD(null)
        };
      return (0, mE.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [WD.map(((DD, ED) => {
          var aD, cD;
          let {
            pin: mD,
            itemKey: sD,
            item: SD
          } = DD;
          const CD = vD ? null : null !== (aD = uD[ED]) && void 0 !== aD ? aD : null;
          return (0, mE.jsx)(Qs, {
            itemKey: sD,
            item: SD,
            className: ya()("BedwarsEditTileMovable", `BedwarsTile-${nD(SD)}`, {
              BedwarsEditTileSelected: jD === mD,
              BedwarsEditTileDragging: (null === (cD = VD.dragging) || void 0 === cD ? void 0 : cD.pin) === mD
            }),
            "data-qb-slot": ED,
            "data-pad-key": `quickBuy-${mD}`,
            "aria-pressed": jD === mD,
            corner: (0, mE.jsxs)(mE.Fragment, {
              children: [CD && (0, mE.jsx)(gm.e, {
                keyCode: CD,
                padHidesKey: !0
              }), vD && (0, mE.jsx)(ZD.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, mE.jsx)(Ca.c, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "data-click-sound": "on",
              "aria-label": yD("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: DD => {
                DD.stopPropagation()
              },
              onClick: DD => {
                DD.stopPropagation(), FD(null), TD(kD.filter((DD => DD !== mD)))
              },
              children: (0, mE.jsx)(ZD.e, {
                name: "xmark"
              })
            }),
            bar: (0, mE.jsx)(Ns, {
              item: SD,
              state: nD(SD),
              currency: ID(SD)
            }),
            onPointerDown: DD => {
              VD.onPointerDown(mD, DD)
            },
            onClick: () => {
              VD.endsDrag() || (null === jD || jD === mD ? FD(jD === mD ? null : mD) : PD(ED))
            }
          }, mD)
        })), wD.map(((DD, ED) => {
          var aD;
          const cD = eD[DD],
            mD = vD ? null : null !== (aD = uD[WD.length + ED]) && void 0 !== aD ? aD : null;
          return (0, mE.jsx)(Qs, {
            itemKey: DD,
            item: cD,
            className: ya()("BedwarsEditTileLocked", `BedwarsTile-${nD(cD)}`),
            "data-qb-slot": WD.length + ED,
            title: yD("bedwarsShop:luckyLocked"),
            corner: (0, mE.jsxs)(mE.Fragment, {
              children: [mD && (0, mE.jsx)(gm.e, {
                keyCode: mD,
                padHidesKey: !0
              }), cD.badge && (0, mE.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, mE.jsx)(yv.c, {
                  text: cD.badge.text
                })
              })]
            }),
            extra: (0, mE.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, mE.jsx)(ZD.e, {
                name: "lock"
              })
            }),
            bar: (0, mE.jsx)(Ns, {
              item: cD,
              state: nD(cD),
              currency: ID(cD)
            }),
            onClick: DD => {
              null === jD ? Hs(DD.currentTarget) : PD(kD.length - 1)
            }
          }, DD)
        })), Array.from({
          length: MD
        }, ((DD, ED) => (0, mE.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": WD.length + wD.length + ED,
          children: (0, mE.jsx)(ZD.e, {
            name: "plus"
          })
        }, ED))), VD.dragging && AD && (0, mE.jsx)("span", {
          ref: VD.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: VD.dragging.x,
            top: VD.dragging.y
          },
          children: (0, mE.jsx)(nv, {
            item: ED[AD.categoryKey].items[AD.itemKey]
          })
        })]
      })
    }
    var qs = aD(2803);
    const Bs = {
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
      Rs = new Map([
        [qs.h, "shield-halved"],
        [qs.k, "gavel"],
        [qs.m, "hammer"]
      ]);

    function Xs(DD) {
      let {
        tabs: ED,
        labels: aD,
        named: cD,
        selectedCategoryKey: mD,
        selectCategory: kD,
        traderDot: TD,
        disabled: vD,
        editKey: nD,
        manageLobby: ID
      } = DD;
      const {
        t: uD
      } = (0, sD.H)();
      return (0, mE.jsxs)("nav", {
        className: ya()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: cD
        }),
        "data-pad-tabs": "2",
        children: [ED.map(((DD, ED) => {
          var nD;
          const {
            categoryKey: sD,
            tab: ID
          } = DD, uD = sD === mD, yD = aD[ED], SD = vD(DD);
          return (0, mE.jsxs)(Ca.c, {
            level: 3,
            surface: "raised",
            interactive: !SD,
            as: "button",
            type: "button",
            className: ya()("BedwarsShopTab", {
              BedwarsShopTabSelected: uD
            }),
            "aria-label": cD ? void 0 : yD,
            title: cD ? void 0 : yD,
            "aria-pressed": uD,
            disabled: SD,
            "data-pad-tab": !0,
            "data-pad-selected": uD ? "true" : void 0,
            "data-pad-default-focus": uD && (0, jv.g)(sD) || void 0,
            onClick: () => {
              kD(sD)
            },
            children: [(0, mE.jsx)(ZD.e, {
              name: null === ID ? null !== (nD = Rs.get(sD)) && void 0 !== nD ? nD : "list" : Bs[ID]
            }), cD && (0, mE.jsx)("span", {
              className: "BedwarsShopTabName",
              children: yD
            }), (0, es.z)(ID) && !uD && TD && (0, mE.jsx)(Iv.e, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, sD)
        })), nD && (0, mE.jsx)(Ca.c, {
          level: 3,
          surface: "raised",
          interactive: !nD.disabled,
          as: "button",
          type: "button",
          className: ya()("BedwarsShopTab", {
            "BedwarsShopTabSelected BedwarsShopTabDone": nD.editing
          }),
          "aria-label": uD(nD.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: uD(nD.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": nD.editing,
          disabled: nD.disabled,
          onClick: nD.toggle,
          children: (0, mE.jsx)(ZD.e, {
            name: nD.editing ? "check" : "pen"
          })
        }), ID && (0, mE.jsx)(Ca.c, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": uD("lobbyManageEntry:manageLobby"),
          title: uD("lobbyManageEntry:manageLobby"),
          onClick: ID,
          "data-pad-destructive": !0,
          children: (0, mE.jsx)(ZD.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function os(DD) {
      var ED;
      const aD = function(DD) {
          var ED;
          const aD = (0, es.j)(DD).find((DD => {
              let {
                tab: ED
              } = DD;
              return "quickBuy" === ED
            })),
            cD = aD && (null === (ED = DD[aD.categoryKey].bedwars) || void 0 === ED ? void 0 : ED.quickBuy);
          return aD && cD ? {
            categoryKey: aD.categoryKey,
            ...cD
          } : null
        }(DD),
        [mD, kD] = (0, cD.useState)(null),
        TD = (0, cD.useRef)(mD);
      TD.current = mD;
      const vD = null === aD || void 0 === aD ? void 0 : aD.pins,
        nD = (0, cD.useRef)(vD);
      nD.current = vD;
      const [sD, uD] = (0, cD.useState)(null), yD = () => {
        var DD;
        const ED = TD.current;
        if (!ED) return null;
        const aD = null !== (DD = nD.current) && void 0 !== DD ? DD : ED.from;
        return Ws(ED.pins, ED.from) || Ws(ED.pins, aD) ? null : (ID.gameBridge.send("saveBedwarsQuickBuy", {
          pins: ED.pins
        }), aD)
      }, SD = () => {
        const DD = yD();
        DD && uD(DD), kD(null)
      }, CD = null !== aD;
      (0, cD.useEffect)((() => {
        !CD && TD.current && SD()
      }), [CD]), (0, cD.useEffect)((() => () => {
        yD()
      }), []);
      const FD = null !== sD && void 0 !== vD && Ws(vD, sD);
      return sD && !FD && uD(null), {
        editable: aD,
        saving: FD,
        draft: null !== (ED = null === mD || void 0 === mD ? void 0 : mD.pins) && void 0 !== ED ? ED : null,
        setDraft: DD => {
          kD((ED => ED && {
            from: ED.from,
            pins: DD
          }))
        },
        start: () => {
          aD && kD({
            from: aD.pins,
            pins: [...aD.pins]
          })
        },
        finish: SD
      }
    }

    function Ls(DD) {
      let {
        scrollerRef: ED
      } = DD;
      const aD = (0, cD.useRef)(null),
        mD = (0, cD.useRef)(null);
      (0, cD.useEffect)((() => {
        const DD = ED.current,
          cD = aD.current,
          kD = mD.current;
        if (!DD || !cD || !kD) return;
        const TD = () => {
          const ED = DD.clientHeight / Math.max(1, DD.scrollHeight);
          cD.classList.toggle("BedwarsShopScrollbarIdle", DD.scrollHeight - DD.clientHeight <= 1);
          const aD = Math.max(28, Math.round(cD.clientHeight * Math.min(1, ED))),
            mD = Math.max(1, DD.scrollHeight - DD.clientHeight);
          kD.style.height = `${aD}px`, kD.style.transform = `translateY(${Math.round((cD.clientHeight-aD)*DD.scrollTop/mD)}px)`
        };
        TD(), DD.addEventListener("scroll", TD, {
          passive: !0
        });
        const vD = new ResizeObserver(TD);
        return vD.observe(DD), DD.firstElementChild && vD.observe(DD.firstElementChild), () => {
          DD.removeEventListener("scroll", TD), vD.disconnect()
        }
      }), [ED]);
      return (0, mE.jsx)("div", {
        ref: aD,
        className: "BedwarsShopScrollbar",
        onPointerDown: DD => {
          const aD = ED.current,
            cD = mD.current;
          if (!aD || !cD || DD.target !== DD.currentTarget) return;
          const kD = DD.clientY < cD.getBoundingClientRect().top;
          aD.scrollBy({
            top: (kD ? -1 : 1) * aD.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, mE.jsx)(Ca.c, {
          level: 2,
          surface: "control",
          ref: mD,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: DD => {
            const cD = ED.current,
              kD = aD.current,
              TD = mD.current;
            if (!cD || !kD || !TD) return;
            DD.preventDefault(), DD.stopPropagation(), TD.setPointerCapture(DD.pointerId);
            const vD = DD.clientY,
              nD = cD.scrollTop,
              sD = (cD.scrollHeight - cD.clientHeight) / Math.max(1, kD.clientHeight - TD.offsetHeight),
              ID = DD => {
                cD.scrollTop = nD + (DD.clientY - vD) * sD
              },
              uD = () => {
                TD.removeEventListener("pointermove", ID), TD.removeEventListener("pointerup", uD), TD.removeEventListener("pointercancel", uD)
              };
            TD.addEventListener("pointermove", ID), TD.addEventListener("pointerup", uD), TD.addEventListener("pointercancel", uD)
          }
        })
      })
    }
    var xs = aD(10724),
      zs = aD(5441),
      fs = aD(40128);

    function ls(DD) {
      let {
        currencyAmounts: ED,
        fx: aD,
        onFxEnd: cD
      } = DD;
      return (0, mE.jsx)("div", {
        className: "BedwarsShopWallet",
        children: ED && hs(Object.keys(ED)).map((DD => {
          const mD = ED[DD];
          return mD.hidden ? null : (0, mE.jsx)(Ys, {
            currency: DD,
            info: mD,
            fx: aD.filter((ED => ED.currency === DD)),
            onFxEnd: cD
          }, DD)
        }))
      })
    }

    function hs(DD) {
      const ED = DD => {
        const ED = fs.d.indexOf(DD);
        return -1 === ED ? fs.d.length : ED
      };
      return [...DD].sort(((DD, aD) => ED(DD) - ED(aD)))
    }

    function Ys(DD) {
      var ED;
      let {
        currency: aD,
        info: mD,
        fx: kD,
        onFxEnd: TD
      } = DD;
      const vD = (0, cD.useRef)(null),
        nD = (0, cD.useRef)(null);
      (0, zs.g)(aD, nD);
      const sD = (0, zs.i)(aD, mD.amount),
        ID = null === (ED = kD.findLast((DD => null === DD.amount))) || void 0 === ED ? void 0 : ED.id;
      return (0, cD.useEffect)((() => {
        var DD;
        void 0 !== ID && (null === (DD = vD.current) || void 0 === DD || DD.animate([{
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
      }), [ID]), (0, mE.jsxs)(Ca.c, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: vD,
        className: ya()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === sD
        }),
        title: aD,
        children: [(0, mE.jsx)(as, {
          currency: mD,
          className: "BedwarsShopChipIcon",
          iconRef: nD
        }), (0, mE.jsx)("b", {
          children: (0, xs.b)(sD, 4)
        }), kD.map((DD => (0, mE.jsx)("i", {
          className: null === DD.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            TD(DD.id)
          },
          children: null !== DD.amount && `-${DD.amount}`
        }, DD.id)))]
      })
    }
    const Us = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const ps = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let gs = !1;

    function Zs() {
      return !gs
    }
    const Os = ["upgrades", "luckyUpgrades"],
      ds = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function DI(DD) {
      var ED, aD, mD;
      const {
        shopInfo: kD,
        selectedCategoryKey: TD,
        selectCategory: vD,
        canAfford: nD,
        currencyAmounts: ID,
        awaitingPurchase: uD,
        message: yD,
        renderCategoryRows: CD,
        manageLobby: FD
      } = DD, {
        t: jD
      } = (0, sD.H)(), {
        isTouchScreen: VD
      } = (0, SD.n)(["isTouchScreen"]), eD = !0 === (null === (ED = (0, ws.f)()) || void 0 === ED ? void 0 : ED.goldDot), bD = (0, cD.useContext)(Fs), WD = (0, Yc.k)(es.g), wD = (0, es.e)(kD, WD), MD = (0, es.D)(kD, wD), AD = (0, es.T)(kD, wD, WD), PD = (0, cD.useRef)(null), ND = (0, cD.useRef)(null), GD = (0, cD.useRef)(null), tD = (0, cD.useRef)(0), [KD, HD] = (0, cD.useState)(null), [QD, rD] = (0, cD.useState)([]), [qD, BD] = (0, cD.useState)([]), JD = os(kD), RD = JD.draft, XD = (0, es.j)(kD), oD = (0, cD.useRef)(null), LD = XD.map((DD => {
        var ED;
        let {
          categoryKey: aD,
          tab: cD
        } = DD;
        return jD(null === cD ? null !== (ED = kD[aD].customTitle) && void 0 !== ED ? ED : aD : `bedwarsShop:${cD}`)
      })), xD = [...LD, FD && "manageLobby", JD.editable && "editQuickBuy", RD && "editing"].join(), iD = function(DD, ED) {
        const [aD, mD] = (0, cD.useState)(""), [kD, TD] = (0, cD.useState)("measureIcons"), vD = (0, cD.useRef)(0), [nD, sD] = (0, cD.useState)(""), ID = `${aD}|${ED}`, uD = (0, cD.useRef)(null);
        return (0, cD.useLayoutEffect)((() => {
          const ED = DD.current;
          if (!ED) return;
          const aD = new ResizeObserver((() => {
            var DD, aD;
            const cD = ED.querySelector(Us);
            mD(`${ED.offsetWidth}:${null!==(DD=null===cD||void 0===cD?void 0:cD.offsetWidth)&&void 0!==DD?DD:0}x${null!==(aD=null===cD||void 0===cD?void 0:cD.offsetHeight)&&void 0!==aD?aD:0}`)
          }));
          return aD.observe(ED), uD.current = aD, () => {
            aD.disconnect(), uD.current = null
          }
        }), [DD]), (0, cD.useLayoutEffect)((() => {
          var ED;
          const aD = uD.current,
            cD = null === (ED = DD.current) || void 0 === ED ? void 0 : ED.querySelector(Us);
          if (aD && cD) return aD.observe(cD), () => {
            aD.unobserve(cD)
          }
        }), [DD, ED]), (0, cD.useLayoutEffect)((() => {
          TD("measureIcons")
        }), [aD, ED]), (0, cD.useLayoutEffect)((() => {
          const ED = DD.current;
          if (ED && 0 !== ED.offsetWidth)
            if ("measureIcons" === kD) vD.current = ED.offsetHeight, TD("measureNames");
            else if ("measureNames" === kD) {
            sD(ID);
            const DD = ED.querySelector(".BedwarsShopTabs"),
              aD = ED.getBoundingClientRect().right - parseFloat(getComputedStyle(ED).paddingRight),
              cD = ED.scrollWidth > ED.clientWidth + 1 || null !== DD && DD.getBoundingClientRect().right > aD + 1;
            TD(ED.offsetHeight > vD.current || cD ? "icons" : "names")
          }
        }), [kD, aD, DD, ID]), {
          named: "names" === kD || "measureNames" === kD,
          settled: ("names" === kD || "icons" === kD) && nD === ID
        }
      }(oD, xD), zD = function(DD, ED, aD, mD, kD) {
        const [TD, vD] = (0, cD.useState)(""), [nD, sD] = (0, cD.useState)(!1);
        return (0, cD.useLayoutEffect)((() => {
          const ED = DD.current;
          if (!ED) return;
          const aD = new ResizeObserver((() => {
            vD(`${ED.offsetWidth}x${ED.offsetHeight}`)
          }));
          return aD.observe(ED), () => {
            aD.disconnect()
          }
        }), [DD]), (0, cD.useLayoutEffect)((() => {
          sD(!1)
        }), [TD, mD]), (0, cD.useLayoutEffect)((() => {
          const DD = ED.current,
            cD = aD.current;
          !nD && kD && DD && cD && DD.offsetHeight > 0 && cD.offsetHeight > DD.offsetHeight + 1 && sD(!0)
        }), [ED, aD, nD, kD, TD, mD]), nD
      }(PD, ND, GD, `${AD}|${xD}`, iD.settled), fD = null === (aD = XD.find((DD => DD.categoryKey === TD))) || void 0 === aD ? void 0 : aD.tab, lD = (0, es.v)(null !== fD && void 0 !== fD ? fD : null), hD = kD[TD].items, YD = (0, es.k)(hD), UD = (0, es.K)(hD), pD = (0, es.Q)(kD, TD, WD), gD = DD => nD(DD, (0, av.d)(DD, null)), ZD = DD => DD.currency ? null === ID || void 0 === ID ? void 0 : ID[DD.currency] : void 0, OD = (0, cD.useRef)({
        props: DD,
        items: hD,
        selectedTab: fD
      });
      OD.current = {
        props: DD,
        items: hD,
        selectedTab: fD
      }, (0, cD.useEffect)((() => {
        var DD;
        null === (DD = ND.current) || void 0 === DD || DD.scrollTo({
          top: 0
        }), HD(null)
      }), [TD]), (0, Vs.c)((DD => !VD && ds.includes(DD.code) && !DD.ctrlKey && !DD.altKey && !DD.metaKey && !(0, Ss.isTypingInInput)()), (DD => {
        if (DD.stopPropagation(), !DD.repeat) {
          var ED;
          const aD = null === (ED = ND.current) || void 0 === ED ? void 0 : ED.querySelector(`.BedwarsTile[data-key-code="${DD.code}"]`);
          (0, Cs.h)((() => {
            null === aD || void 0 === aD || aD.click()
          }))
        }
      }));
      const dD = DD => {
          rD((ED => [...ED, DD]))
        },
        DE = {
          attempt: (DD, ED, aD) => {
            const {
              props: cD,
              items: mD,
              selectedTab: kD
            } = OD.current, TD = mD[DD];
            if (!TD) return !1;
            if (aD && cD.awaitingPurchase) return !0;
            const vD = (0, av.d)(TD, null),
              nD = (0, es.N)(TD, cD.canAfford(TD, vD));
            if ("buy" !== nD) return ED.animate([{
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
            }), "short" === nD && TD.currency && dD({
              id: tD.current++,
              currency: TD.currency,
              amount: null
            }), !1;
            cD.buy(DD, TD), ED.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), TD.currency && vD > 0 && dD({
              id: tD.current++,
              currency: TD.currency,
              amount: vD
            });
            const sD = ED.querySelector(".BedwarsTileArtBox");
            if (sD && kD && !Os.includes(kD)) {
              const DD = sD.getBoundingClientRect(),
                ED = {
                  id: tD.current++,
                  item: TD,
                  left: DD.left,
                  top: DD.top,
                  size: DD.width,
                  drop: window.innerHeight - DD.top
                };
              BD((DD => [...DD, ED]))
            }
            return !0
          },
          showTip: (DD, ED) => {
            if (null === DD || null === ED) return void HD(null);
            const aD = ED.getBoundingClientRect();
            HD({
              itemKey: DD,
              left: aD.left + aD.width / 2,
              top: aD.top,
              bottom: aD.bottom
            })
          }
        },
        EE = (DD, ED, aD) => {
          var cD;
          const mD = hD[ED];
          return (0, mE.jsx)(Ks, {
            itemKey: ED,
            keyCode: null !== (cD = ds[aD]) && void 0 !== cD ? cD : null,
            touch: VD,
            item: mD,
            state: (0, es.N)(mD, gD(mD)),
            currency: ZD(mD),
            waiting: uD,
            actions: DE
          }, DD)
        },
        aE = JD.editable,
        cE = aE && {
          editing: null !== RD,
          disabled: JD.saving,
          toggle: () => {
            null === RD ? JD.start() : JD.finish(), vD(aE.categoryKey)
          }
        },
        kE = KD ? hD[KD.itemKey] : void 0;
      ! function(DD, ED) {
        const aD = (0, cD.useRef)(DD);
        aD.current = DD, (0, cD.useEffect)((() => {
          const DD = () => {
            gs = aD.current, ED(null)
          };
          return window.addEventListener("pointerdown", DD, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", DD, {
              capture: !0
            }), gs = !1
          }
        }), [ED])
      }(void 0 !== kE, HD);
      const TE = {
        "--bwRows": MD,
        "--bwCols": wD.columns,
        "--bwTileMinW": `${wD.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, mE.jsxs)("div", {
        ref: PD,
        className: ya()("BedwarsShopHost", {
          BedwarsShopTouch: VD,
          BedwarsShopScrolls: zD,
          BedwarsShopFullTiles: wD.fullTiles
        }),
        style: TE,
        children: [(0, mE.jsxs)(Ca.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: ya()("BedwarsShop", {
            BedwarsShopEditing: RD
          }),
          children: [(0, mE.jsxs)("header", {
            ref: oD,
            className: "BedwarsShopHead",
            children: [(0, mE.jsx)(Xs, {
              tabs: XD,
              labels: LD,
              named: iD.named,
              selectedCategoryKey: TD,
              selectCategory: vD,
              traderDot: eD,
              disabled: DD => {
                let {
                  categoryKey: ED,
                  tab: aD
                } = DD;
                return null !== RD && ! function(DD, ED) {
                  return "quickBuy" === DD || Object.values(ED).some((DD => {
                    var ED;
                    return void 0 !== (null === (ED = DD.bedwars) || void 0 === ED ? void 0 : ED.pin)
                  }))
                }(aD, kD[ED].items)
              },
              editKey: cE,
              manageLobby: FD
            }), RD && aE && cE && (0, mE.jsx)(Ms, {
              count: RD.length,
              max: aE.maxPins,
              canReset: !Ws(RD, aE.defaults),
              onReset: () => {
                JD.setDraft([...aE.defaults])
              },
              onDone: cE.toggle
            }), !RD && (0, mE.jsx)(ls, {
              currencyAmounts: ID,
              fx: QD,
              onFxEnd: DD => {
                rD((ED => ED.filter((ED => ED.id !== DD))))
              }
            }), (0, mE.jsx)("div", {
              ref: bD,
              className: "BedwarsShopClose"
            })]
          }), (0, mE.jsxs)(Ca.c, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": AD
            },
            children: [(0, mE.jsx)("div", {
              ref: GD,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, mE.jsx)("div", {
              ref: ND,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                HD(null)
              },
              children: (0, mE.jsxs)("div", {
                className: ya()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, es.r)(hD)
                }),
                children: [lD && (0, mE.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: CD()
                }), YD.length > 0 && (0, mE.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": YD.length
                  },
                  children: YD.map(((DD, ED) => {
                    let {
                      stat: aD,
                      itemKey: cD
                    } = DD;
                    return EE(aD, cD, ED)
                  }))
                }), RD && aE && !lD && (0, mE.jsx)(rs, {
                  shopInfo: kD,
                  categoryKey: TD,
                  editable: aE,
                  draft: RD,
                  setDraft: JD.setDraft,
                  touch: VD,
                  tileStateOf: DD => (0, es.N)(DD, gD(DD)),
                  currencyOf: ZD,
                  keyCodes: ds
                }, TD), !RD && !lD && (0, mE.jsx)("div", {
                  className: ya()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== pD
                  }),
                  style: null === pD ? void 0 : {
                    "--bwGridRows": pD
                  },
                  children: UD.map(((DD, ED) => EE(DD, DD, YD.length + ED)))
                })]
              })
            }), (0, mE.jsx)(Ls, {
              scrollerRef: ND
            })]
          }), yD]
        }), KD && kE && (0, mE.jsxs)(Ca.c, {
          level: 3,
          surface: "page",
          className: ya()("BedwarsShopTip", {
            BedwarsShopTipBelow: KD.top < 120
          }),
          style: {
            "--bwTipX": `${KD.left}px`,
            top: KD.top < 120 ? KD.bottom : KD.top
          },
          children: [(0, mE.jsx)("b", {
            children: (0, mE.jsx)(yv.c, {
              text: null !== (mD = kE.customTitle) && void 0 !== mD ? mD : KD.itemKey
            })
          }), (0, mE.jsx)(yv.c, {
            text: kE.description
          })]
        }), qD.map((DD => (0, mE.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: DD.left,
            top: DD.top,
            width: DD.size,
            height: DD.size,
            "--bwDrop": `${DD.drop}px`
          },
          onAnimationEnd: () => {
            BD((ED => ED.filter((ED => ED.id !== DD.id))))
          },
          children: DD.item.image && (0, mE.jsx)(nv, {
            item: DD.item
          })
        }, DD.id)))]
      })
    }

    function EI(DD) {
      let {
        currency: ED,
        info: aD,
        smaller: mD,
        show: kD
      } = DD;
      const TD = (0, cD.useRef)(null);
      (0, zs.g)(ED, TD, kD);
      const vD = (0, zs.i)(ED, aD.amount);
      return (0, mE.jsxs)("div", {
        className: ya()("ShopCurrencyDiv", {
          SmallText: mD
        }),
        children: [(0, mE.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, mE.jsx)("div", {
            ref: TD,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: aD.iconColour
            },
            children: (0, mE.jsx)(Es, {
              iconName: aD.icon
            })
          }), "\xa0", (0, xs.b)(vD, 6)]
        }), void 0 !== aD.subtext && aD.subtext.length > 0 && (0, mE.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, mE.jsx)(yv.c, {
            text: aD.subtext
          })
        })]
      })
    }
    class aI {
      constructor(DD) {
        this.info = DD
      }
      static fromShopInfo(DD) {
        const ED = {};
        for (const aD in DD) {
          const cD = !0 === DD[aD].redDot && !0 !== DD[aD].forceRemoveRedDot;
          ED[aD] = {
            redDot: cD,
            items: {}
          };
          for (const mD in DD[aD].items) {
            const cD = DD[aD].items[mD],
              kD = !0 === cD.redDot && !0 !== cD.forceRemoveRedDot;
            ED[aD].items[mD] = {
              redDot: kD
            }
          }
        }
        return new aI(ED)
      }
      anyCategoryHasRedDots() {
        for (const DD in this.info)
          if (this.categoryHasRedDot(DD)) return !0;
        return !1
      }
      doesCategoryExist(DD) {
        return !(0, eD.L)(this.info[DD])
      }
      categoryHasRedDot(DD) {
        return !0 === this.info[DD].redDot
      }
      updateCategoryRedDot(DD, ED) {
        this.info[DD].redDot = ED
      }
      doesItemExist(DD, ED) {
        return this.doesCategoryExist(DD) && !(0, eD.L)(this.info[DD].items[ED])
      }
      itemHasRedDot(DD, ED) {
        return !0 === this.info[DD].items[ED].redDot
      }
      updateItemRedDot(DD, ED, aD) {
        this.info[DD].items[ED].redDot = aD
      }
      shallowCopy() {
        return new aI(this.info)
      }
    }

    function cI(DD, ED) {
      return `${DD}\x1f${ED}`
    }

    function mI(DD, ED, aD) {
      const cD = aI.fromShopInfo(DD);
      for (const vD in DD) {
        var mD;
        if (aD.doesCategoryExist(vD)) {
          (null === (mD = ED[vD]) || void 0 === mD ? void 0 : mD.redDot) === DD[vD].redDot && cD.updateCategoryRedDot(vD, aD.categoryHasRedDot(vD));
          for (const mD in DD[vD].items) {
            var kD, TD;
            aD.doesItemExist(vD, mD) && ((null === (kD = ED[vD]) || void 0 === kD || null === (TD = kD.items[mD]) || void 0 === TD ? void 0 : TD.redDot) === DD[vD].items[mD].redDot && cD.updateItemRedDot(vD, mD, aD.itemHasRedDot(vD, mD)))
          }
        }
      }
      return cD
    }

    function kI(DD, ED, aD, cD, mD) {
      if (null !== ED && !cD) return ED;
      if (null === aD || !DD[aD] || mD && !cD) {
        const ED = (0, es.n)(DD);
        return ED.length > 0 ? ED[0] : null
      }
      return aD
    }

    function TI(DD, ED, aD) {
      if ((0, eD.L)(DD) || 0 === Object.keys(DD).length) return {
        shopInfo: {},
        redDotInfo: aI.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: cD,
        autoSelectCategory: mD
      } = function(DD) {
        const ED = bD.siteUsedData[bD.siteUsed].adConfig.showRewardedAds,
          aD = {};
        let cD = null;
        for (const mD in DD) {
          const kD = DD[mD],
            TD = {};
          let vD = !1;
          for (const DD in kD.items) {
            const aD = kD.items[DD];
            (0, av.m)(aD, ED) && (TD[DD] = aD, vD = !0)
          }
          vD && (aD[mD] = {
            ...kD,
            items: TD
          }, !0 === kD.autoSelectCategory && (cD = mD))
        }
        return {
          shopInfo: aD,
          autoSelectCategory: cD
        }
      }(DD);
      return {
        shopInfo: cD,
        redDotInfo: mI(cD, ED.shopInfo, ED.redDotInfo),
        selectedCategoryKey: kI(cD, mD, ED.selectedCategoryKey, aD, (0, es.u)(cD) && !(0, es.u)(ED.shopInfo))
      }
    }

    function vI(DD, ED, aD, cD, mD) {
      const kD = {},
        TD = (DD, ED, TD, vD) => {
          var nD, sD;
          const ID = cI(DD, ED),
            uD = null !== (nD = aD[ID]) && void 0 !== nD ? nD : aD[ED];
          if (null !== (sD = vD.userInput) && void 0 !== sD && sD.type) switch (vD.userInput.type) {
            case "dropdown": {
              var yD;
              const DD = !uD || !vD.userInput.dropdownOptions.some((DD => (0, av.e)(DD) === uD)),
                ED = vD.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === TD || void 0 === TD || null === (yD = TD.userInput) || void 0 === yD ? void 0 : yD.type) || JSON.stringify(TD.userInput.dropdownOptions) !== JSON.stringify(vD.userInput.dropdownOptions)),
                aD = vD.userInput,
                cD = !(0, eD.L)(aD.initialValue) && aD.dropdownOptions.some((DD => (0, av.e)(DD) === aD.initialValue));
              var SD;
              if (DD || ED)
                if (cD) kD[ID] = null !== (SD = vD.userInput.initialValue) && void 0 !== SD ? SD : null;
                else vD.userInput.dropdownOptions.length > 0 ? kD[ID] = (0, av.e)(vD.userInput.dropdownOptions[0]) : kD[ID] = null;
              else kD[ID] = uD;
              return
            }
            case "text":
            case "number":
              var CD, FD, jD;
              if ((null === TD || void 0 === TD ? void 0 : TD.userInput) !== vD.userInput) kD[ID] = null !== (CD = null !== (FD = vD.userInput.initialValue) && void 0 !== FD ? FD : uD) && void 0 !== CD ? CD : "";
              else kD[ID] = null !== (jD = null !== uD && void 0 !== uD ? uD : vD.userInput.initialValue) && void 0 !== jD ? jD : "";
              return;
            case "color":
              var VD, bD, WD;
              if ((null === TD || void 0 === TD ? void 0 : TD.userInput) !== vD.userInput) kD[ID] = null !== (VD = null !== (bD = vD.userInput.initialValue) && void 0 !== bD ? bD : uD) && void 0 !== VD ? VD : "#000000";
              else kD[ID] = null !== (WD = null !== uD && void 0 !== uD ? uD : vD.userInput.initialValue) && void 0 !== WD ? WD : "#000000";
              return;
            case "player": {
              const DD = (0, av.i)(cD, mD, vD.userInput);
              return void(uD && DD.includes(uD) ? kD[ID] = uD : kD[ID] = DD.length > 0 ? DD[0] : null)
            }
          }
        };
      for (const nD in DD)
        for (const aD in DD[nD].items) {
          var vD;
          const cD = DD[nD].items[aD];
          TD(nD, aD, null === (vD = ED[nD]) || void 0 === vD ? void 0 : vD.items[aD], cD)
        }
      return kD
    }
    var nI = aD(905);
    const sI = (0, cD.memo)((function(DD) {
      let {
        show: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), mD = (0, Ic.h)("players", SI), kD = (0, Ic.h)("players", CI), TD = (0, Vv.d)(), [nD, uD] = (0, cD.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: aI.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), yD = (0, cD.useRef)(""), SD = (0, cD.useRef)(null), FD = (0, cD.useRef)(0), eD = (0, cD.useRef)(void 0), bD = (0, cD.useRef)(null), WD = (0, cD.useRef)(nD), wD = (0, cD.useRef)(null), MD = (0, cD.useRef)(!1), AD = nD.redDotInfo.anyCategoryHasRedDots(), [PD, ND] = (0, cD.useState)(null), GD = (0, cD.useRef)(!1);
      let tD = !1,
        KD = 0,
        HD = 0;
      if (nD.currencyAmounts) {
        for (const DD in nD.currencyAmounts) {
          var QD;
          const ED = nD.currencyAmounts[DD];
          ED.hidden || (KD++, (null === (QD = ED.subtext) || void 0 === QD ? void 0 : QD.length) > 0 && HD++)
        }
        tD = KD + HD > 4
      }(0, cD.useEffect)((() => {
        fc.l.Ou("showShopIconRedDot", AD, !0)
      }), [AD]), (0, cD.useEffect)((() => {
        ID.gameBridge.send("setShopOpen", ED), ED || (clearTimeout(eD.current), uD((DD => DD.awaitingPurchase ? {
          ...DD,
          awaitingPurchase: !1
        } : DD)))
      }), [ED]), (0, cD.useEffect)((() => () => {
        ID.gameBridge.send("setShopOpen", !1), clearTimeout(eD.current)
      }), []), (0, cD.useEffect)((() => {
        var DD;
        WD.current = nD, (0, ws.d)((null !== (DD = wD.current) && void 0 !== DD ? DD : nD).shopInfo, nD.currencyAmounts)
      }), [nD]), (0, cD.useEffect)((() => {
        if (null === PD) return;
        return (0, Fv.c)("pointerdown", (DD => {
          const ED = DD.target;
          null !== ED && void 0 !== ED && ED.closest(".ShopItem") || ND(null)
        }))
      }), [PD]);
      const rD = DD => {
          uD((ED => ({
            ...ED,
            ...DD
          })))
        },
        qD = DD => {
          var ED;
          clearTimeout(null === (ED = nD.onBoughtInfo) || void 0 === ED ? void 0 : ED.timeout);
          const aD = setTimeout((() => {
            rD({
              onBoughtInfo: null
            })
          }), bv.d);
          yD.current = DD, rD({
            onBoughtInfo: {
              text: DD,
              timeout: aD,
              categoryKey: SD.current
            }
          })
        },
        BD = DD => {
          const ED = TI(DD, nD, !0);
          return (0 === Object.keys(ED.shopInfo).length || MD.current && !(0, es.u)(ED.shopInfo)) && CD.f.closePage(VD.p.SHOP), {
            ...ED,
            userInputsPerItem: vI(ED.shopInfo, nD.shopInfo, nD.userInputsPerItem, mD, kD)
          }
        },
        JD = () => {
          var DD;
          return null !== (DD = wD.current) && void 0 !== DD ? DD : nD
        },
        RD = DD => {
          const ED = JD(),
            aD = TI(DD, ED, !1);
          wD.current = aD, oD(), (0, ws.d)(aD.shopInfo, WD.current.currencyAmounts);
          const cD = aD.redDotInfo.anyCategoryHasRedDots();
          cD !== ED.redDotInfo.anyCategoryHasRedDots() && fc.l.Ou("showShopIconRedDot", cD, !0)
        },
        XD = () => {
          const DD = wD.current;
          null !== DD && (wD.current = null, uD((ED => {
            const aD = vI(DD.shopInfo, ED.shopInfo, ED.userInputsPerItem, mD, kD);
            return {
              ...ED,
              ...DD,
              userInputsPerItem: aD
            }
          })))
        },
        {
          schedulePremount: oD,
          itemsToDraw: LD
        } = function(DD, ED) {
          const aD = (0, cD.useRef)(null),
            mD = (0, cD.useRef)(null),
            kD = (0, Ic.h)("connectedGame", (DD => DD.gameNameWithVariation)),
            TD = (0, cD.useRef)(kD),
            vD = (0, cD.useRef)(0),
            [nD, sD] = (0, cD.useState)(null),
            ID = (0, cD.useRef)(null);
          var uD;
          TD.current !== kD && (TD.current = kD, vD.current++, aD.current = null, null === (uD = ID.current) || void 0 === uD || uD.call(ID), ID.current = null);
          const yD = nD === vD.current;
          return (0, cD.useEffect)((() => () => {
            var DD;
            null === (DD = ID.current) || void 0 === DD || DD.call(ID)
          }), []), (0, cD.useEffect)((() => {
            const ED = mD.current;
            if (DD || null === ED) return;
            (0, vc.d)(ED), document.activeElement instanceof HTMLElement && ED.contains(document.activeElement) && document.activeElement.blur();
            const aD = ED.closest(".ShopItemsWrapper");
            null !== aD && (aD.scrollTop = 0)
          }), [DD]), (0, cD.useLayoutEffect)((() => {
            yD && ED()
          }), [yD]), {
            schedulePremount: () => {
              if (yD || null !== ID.current || !(0, nI.b)()) return;
              const DD = vD.current;
              ID.current = (0, nI.f)((() => {
                sD(DD)
              }))
            },
            itemsToDraw: (ED, kD) => {
              if (null !== aD.current && (!ED || !DD)) return aD.current;
              if (!DD && (!ED || !yD)) return null;
              const TD = (0, cD.cloneElement)(kD(), {
                ref: mD
              });
              return aD.current = TD, TD
            }
          }
        }(ED, XD),
        xD = (DD, ED, aD) => {
          const cD = nD.selectedCategoryKey,
            mD = cI(cD, DD),
            kD = null !== aD && void 0 !== aD ? aD : nD.userInputsPerItem[mD],
            TD = {
              categoryKey: cD,
              itemKey: DD,
              userInput: kD
            };
          if (SD.current = cD, ED.isRewardedAd) {
            if (Date.now() - FD.current < 5e3) return;
            (0, za.cb)((() => {
              var aD, cD, kD;
              console.log("bought rewarded ad");
              const vD = wD.current,
                nD = (null !== vD && void 0 !== vD ? vD : WD.current).shopInfo,
                sD = TD.categoryKey ? null === (aD = nD[TD.categoryKey]) || void 0 === aD ? void 0 : aD.items[DD] : null;
              if (!sD || !sD.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (cD = ED.userInput) || void 0 === cD ? void 0 : cD.type) === (null === sD || void 0 === sD || null === (kD = sD.userInput) || void 0 === kD ? void 0 : kD.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: uD,
                userInputsPerItem: yD
              } = WD.current, SD = fD.current;
              TD.userInput = (null === vD ? yD : vI(vD.shopInfo, uD, yD, SD.playerIds, SD.localPlayerId))[mD], ID.gameBridge.send("buyShopItem", TD), ED.onBoughtMessage && qD(ED.onBoughtMessage)
            })), FD.current = Date.now()
          } else {
            ID.gameBridge.send("buyShopItem", TD), rD({
              awaitingPurchase: !0
            }), clearTimeout(eD.current), eD.current = setTimeout((() => {
              bD.current = null, rD({
                awaitingPurchase: !1
              })
            }), 1e3);
            const DD = (0, av.d)(ED, kD);
            if (bD.current = null, !isNaN(DD) && (0, bv.k)(nD.currencyAmounts, ED.currency)) {
              0 !== DD && (bD.current = {
                currency: ED.currency,
                amountBefore: nD.currencyAmounts[ED.currency].amount
              });
              const aD = {
                ...nD.currencyAmounts
              };
              aD[ED.currency].amount -= DD, rD({
                currencyAmounts: aD
              })
            }
            ED.onBoughtMessage && qD(ED.onBoughtMessage)
          }
        },
        iD = (DD, ED) => {
          if (null === ED || !DD.shopInfo[ED]) return DD;
          let aD = DD.redDotInfo;
          return aD.categoryHasRedDot(ED) && (aD.updateCategoryRedDot(ED, !1), aD = aD.shallowCopy()), {
            ...DD,
            selectedCategoryKey: ED,
            redDotInfo: aD
          }
        },
        zD = DD => {
          XD(), uD((ED => iD(ED, DD)))
        };
      (0, jD.e)(jv.l, (() => {
        XD(), uD((DD => {
          const ED = (0, jv.o)((0, es.n)(DD.shopInfo), DD.selectedCategoryKey, (ED => (0, jv.h)(DD.shopInfo[ED].items)));
          return ED === DD.selectedCategoryKey ? DD : iD(DD, ED)
        }))
      })), (0, jD.e)("showShopFromServer", (DD => {
        let {
          toggle: aD,
          hc: cD
        } = DD;
        const mD = 0 !== Object.keys(JD().shopInfo).length;
        cD && zD(cD), !mD || aD && ED ? CD.f.closePage(VD.p.SHOP) : CD.f.openPage(VD.p.SHOP)
      })), (0, jD.e)(bv.m, (DD => {
        zD(DD), CD.f.openPage(VD.p.SHOP)
      })), (0, jD.e)("closeShopOnDamaged", (() => {
        ED && CD.f.close()
      })), (0, jD.e)("overShopInfo", (DD => {
        qD(DD)
      })), (0, vD.k)("currencyAmounts", (DD => {
        var ED;
        const aD = bD.current;
        aD && (null === DD || void 0 === DD || null === (ED = DD[aD.currency]) || void 0 === ED ? void 0 : ED.amount) === aD.amountBefore ? rD({
          currencyAmounts: DD
        }) : (bD.current = null, rD({
          currencyAmounts: DD,
          awaitingPurchase: !1
        }))
      })), (0, vD.k)("shopInfo", (DD => {
        ED ? rD({
          ...BD(DD),
          awaitingPurchase: !1
        }) : RD(DD)
      })), (0, cD.useLayoutEffect)((() => {
        ED && (MD.current = (0, es.u)(JD().shopInfo), XD())
      }), [ED]);
      const fD = (0, cD.useRef)({
        playerIds: mD,
        localPlayerId: kD
      });
      (0, cD.useEffect)((() => {
        fD.current.playerIds === mD && fD.current.localPlayerId === kD || (fD.current = {
          playerIds: mD,
          localPlayerId: kD
        }, ED ? uD((DD => {
          const ED = BD(DD.shopInfo);
          return {
            ...DD,
            ...ED
          }
        })) : RD(JD().shopInfo))
      }), [mD, kD]);
      const lD = nD.selectedCategoryKey,
        hD = (0, Nn.i)(),
        YD = (DD, ED) => (0, bv.g)(nD.currencyAmounts, DD, ED),
        UD = (DD, ED) => {
          var aD, cD, mD;
          const kD = cI(lD, DD),
            TD = nD.shopInfo[lD].items[DD],
            vD = hD ? TD : function(DD) {
              var ED, aD, cD, mD, kD;
              const TD = DD.ifHyperRankUnsold;
              if (!TD) return DD;
              return {
                ...DD,
                canBuy: null !== (ED = TD.canBuy) && void 0 !== ED ? ED : DD.canBuy,
                buyButtonText: null !== (aD = TD.buyButtonText) && void 0 !== aD ? aD : DD.buyButtonText,
                customTitle: null !== (cD = TD.customTitle) && void 0 !== cD ? cD : DD.customTitle,
                description: null !== (mD = TD.description) && void 0 !== mD ? mD : DD.description,
                hidden: null !== (kD = TD.hidden) && void 0 !== kD ? kD : DD.hidden
              }
            }(TD);
          if (vD.hidden) return null;
          const sD = nD.userInputsPerItem[kD],
            ID = (0, av.d)(vD, sD),
            uD = YD(vD, ID),
            yD = vD.enchant,
            SD = yD ? (0, PE.jb)(null !== (aD = vD.customTitle) && void 0 !== aD ? aD : DD, {
              colour: PE.eb[yD.tier]
            }) : null !== (cD = vD.customTitle) && void 0 !== cD ? cD : DD,
            CD = ED => {
              const aD = null !== ED && void 0 !== ED ? ED : sD,
                cD = void 0 !== ED ? (0, av.d)(vD, ED) : ID;
              YD(vD, cD) && null !== aD && xD(DD, vD, ED);
              let mD = nD.redDotInfo;
              mD.itemHasRedDot(lD, DD) && (mD.updateItemRedDot(lD, DD, !1), mD = mD.shallowCopy()), rD({
                redDotInfo: mD
              })
            };
          return vD.hyperRankOffer && !vD.userInput ? (0, mE.jsx)(Sv.d, {
            title: SD,
            buttonText: vD.buyButtonText,
            onClick: () => {
              CD()
            }
          }, kD) : (0, mE.jsxs)(Ca.c, {
            level: 3,
            size: "medium",
            interactive: !vD.userInput && uD,
            className: ya()("ShopItem", {
              ShopItemNoInput: !vD.userInput,
              ShopItemNoInputCanBuy: !vD.userInput && uD,
              ShopItemNoInputSelected: vD.isSelected,
              ShopItemEnchant: !!yD
            }),
            "data-pad-focusable": !vD.userInput || void 0,
            "data-pad-unavailable": !vD.userInput && !uD || void 0,
            "data-pad-repeat": null !== (mD = (0, jv.d)(vD)) && void 0 !== mD ? mD : void 0,
            "data-pad-repeat-wait": nD.awaitingPurchase || void 0,
            onClick: () => {
              if (yD && GD.current) {
                if (PD !== kD) return void ND(kD);
                ND(null)
              }
              vD.userInput || CD()
            },
            onPointerDown: DD => {
              yD && (GD.current = (0, mv.x)(DD))
            },
            onPointerEnter: DD => {
              yD && !(0, mv.x)(DD) && ND(kD)
            },
            onPointerLeave: DD => {
              yD && !(0, mv.x)(DD) && ND((DD => DD === kD ? null : DD))
            },
            style: {
              zIndex: Object.keys(nD.shopInfo[lD].items).length - ED
            },
            children: [nD.redDotInfo.itemHasRedDot(lD, DD) && (0, mE.jsx)(Iv.e, {
              top: "-6px",
              right: "-6px"
            }), vD.badge && (0, mE.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, mE.jsx)("div", {
                className: ya()("ShopBadgeMain", vD.badge.type),
                children: (0, mE.jsx)(yv.c, {
                  text: vD.badge.text
                })
              })
            }), (0, mE.jsx)("div", {
              className: "ShopItemLeft",
              children: vD.image && (0, mE.jsx)(nv, {
                item: vD,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, mE.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, mE.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, mE.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, mE.jsx)(yv.c, {
                    text: SD
                  })
                }), (0, mE.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, mE.jsx)(yv.c, {
                    text: vD.description
                  })
                })]
              }), vD.userInput && (0, mE.jsxs)("div", {
                className: "ShopItemInputsContainer",
                "data-click-sound": "off",
                onClick: DD => {
                  DD.stopPropagation()
                },
                children: [(0, mE.jsx)(uI, {
                  item: vD,
                  currInput: sD,
                  updateInput: ED => {
                    ((DD, ED, aD) => {
                      const cD = cI(DD, ED),
                        mD = {
                          ...nD.userInputsPerItem
                        };
                      mD[cD] = aD, rD({
                        userInputsPerItem: mD
                      })
                    })(lD, DD, ED)
                  },
                  onSubmit: DD => {
                    CD(DD)
                  }
                }), ("dropdown" !== vD.userInput.type || !vD.userInput.autoSubmit) && (0, mE.jsx)(gD.h, {
                  className: "ItemCostButton",
                  disabled: !uD && null !== sD,
                  onClick: () => {
                    CD()
                  },
                  children: (0, mE.jsx)(II, {
                    item: vD,
                    cost: ID,
                    currencyAmounts: nD.currencyAmounts
                  })
                })]
              })]
            }), !vD.userInput && (0, mE.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, mE.jsx)(II, {
                item: vD,
                cost: ID,
                currencyAmounts: nD.currencyAmounts
              })
            }), yD && PD === kD && (0, mE.jsxs)(Ca.c, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, mE.jsx)(yv.c, {
                text: SD
              }), (0, mE.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, mE.jsx)(yv.c, {
                  text: (0, cv.d)("", yD.enchantments, yD.enchantmentData)
                })
              })]
            })]
          }, kD)
        },
        pD = function(DD) {
          for (const ED in DD)
            if (DD[ED].smp) return !0;
          return !1
        }(nD.shopInfo),
        ZD = iv(nD.shopInfo, lD),
        OD = function(DD, ED) {
          var aD;
          return !!ED && !(null === (aD = DD[ED]) || void 0 === aD || !aD.loadout)
        }(nD.shopInfo, lD),
        dD = () => {
          (0, ev.g)({
            page: (0, ev.c)(),
            source: "shop"
          })
        },
        DE = (0, es.u)(nD.shopInfo),
        EE = DE && ED,
        aE = () => {
          var DD;
          return (0, mE.jsxs)(mE.Fragment, {
            children: [(null === (DD = nD.shopInfo[lD]) || void 0 === DD ? void 0 : DD.description) && (0, mE.jsx)(Ca.c, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, mE.jsx)(yv.c, {
                text: nD.shopInfo[lD].description
              })
            }), LD(null === wD.current, (() => {
              var DD;
              return (0, mE.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, bv.o)(null === (DD = nD.shopInfo[lD]) || void 0 === DD ? void 0 : DD.items).map(((DD, ED) => UD(DD, ED)))
              })
            }))]
          })
        },
        cE = (0, mE.jsx)("div", {
          className: ya()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== nD.onBoughtInfo
          }),
          children: (0, mE.jsx)(yv.c, {
            text: yD.current
          })
        });
      return (0, mE.jsxs)(Ev.c, {
        className: ya()("Menu ShopBody", {
          ShopBodyBedwars: EE
        }),
        show: ED,
        children: [EE && nD.shopInfo[lD] && (0, mE.jsx)(DI, {
          shopInfo: nD.shopInfo,
          selectedCategoryKey: lD,
          selectCategory: zD,
          buy: xD,
          canAfford: YD,
          currencyAmounts: nD.currencyAmounts,
          awaitingPurchase: nD.awaitingPurchase,
          message: cE,
          renderCategoryRows: aE,
          manageLobby: TD ? dD : null
        }), 0 !== Object.keys(nD.shopInfo).length && !DE && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, mE.jsx)(uv.e, {
              items: Yn(nD.shopInfo).map((DD => {
                var ED;
                return DD === zn ? {
                  id: DD,
                  title: aD("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: DD,
                  title: aD(null !== (ED = nD.shopInfo[DD].customTitle) && void 0 !== ED ? ED : DD),
                  redDot: nD.redDotInfo.categoryHasRedDot(DD)
                }
              })),
              link: TD ? {
                faIcon: "users-gear",
                title: aD("lobbyManageEntry:manageLobby"),
                onClick: dD
              } : void 0,
              selectedItemId: OD ? zn : lD,
              onClick: DD => {
                DD !== zn ? zD(DD) : OD || zD(fn(nD.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, jv.g)(lD)
            }), (0, mE.jsx)("div", {
              className: "MenuSideBarFooter",
              children: nD.currencyAmounts && Object.keys(nD.currencyAmounts).map((DD => {
                const aD = nD.currencyAmounts[DD];
                return aD.hidden ? null : (0, mE.jsx)(EI, {
                  currency: DD,
                  info: aD,
                  smaller: tD,
                  show: ED
                }, DD)
              }))
            })]
          }), (0, mE.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [pD && (0, mE.jsx)(Xn, {
              show: ED,
              shopInfo: nD.shopInfo,
              selectedCategoryKey: lD,
              buy: (DD, ED, aD) => {
                xD(DD, ED, aD)
              },
              canAfford: YD,
              message: nD.onBoughtInfo
            }), OD && ED && (0, mE.jsxs)(mE.Fragment, {
              children: [cE, (0, mE.jsx)(vs, {
                shopInfo: nD.shopInfo,
                selectedCategoryKey: lD,
                selectCategory: zD,
                buy: xD,
                canAfford: YD,
                currencyAmounts: nD.currencyAmounts
              })]
            }), null === ZD && !OD && (0, mE.jsxs)(mE.Fragment, {
              children: [cE, (0, mE.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, mE.jsx)("div", {
                  className: "ShopItemsInner",
                  children: aE()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function II(DD) {
      let {
        item: ED,
        cost: aD,
        currencyAmounts: cD
      } = DD;
      const mD = !isNaN(aD) && 0 !== aD && (0, bv.k)(cD, ED.currency);
      let kD = null;
      return ED.buyButtonText ? kD = ED.buyButtonText : mD ? (kD = aD, ED.sell && (kD = -1 * aD), kD = kD.toString()) : 0 === aD ? kD = "Free" : ED.isRewardedAd && (kD = "Watch ad"), (0, eD.L)(kD) || " " === kD ? null : (0, mE.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [mD && (0, mE.jsx)("div", {
          style: {
            color: cD[ED.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, mE.jsx)(Es, {
            iconName: cD[ED.currency].icon
          })
        }), (0, mE.jsx)("div", {
          className: "BuyItemCost",
          children: (0, mE.jsx)(yv.c, {
            text: kD
          })
        })]
      })
    }

    function uI(DD) {
      let {
        item: ED,
        currInput: aD,
        updateInput: mD,
        onSubmit: kD
      } = DD;
      const {
        t: TD
      } = (0, sD.H)(), vD = (0, cD.useRef)(null);
      if ((0, cD.useEffect)((() => {
          const DD = vD.current;
          DD && DD.value !== aD && document.activeElement !== DD && (DD.value = null !== aD && void 0 !== aD ? aD : "")
        }), [aD]), !ED.userInput) return null;
      let ID = ED.userInput;
      if (nD.featureFlags.sanitizeShopInput && "text" === ED.userInput.type && (ID = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === ID.type || "number" === ID.type) {
        var uD, yD;
        console.assert(void 0 !== aD, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ED)}`);
        const DD = "text" === ID.type && ID.wordCharsOnly;
        return (0, mE.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, mE.jsx)(dD.c, {
            className: "ShopItemUserInputText",
            placeholderText: TD(ID.placeholderText),
            defaultValue: aD,
            domRef: vD,
            onValueChange: (ED, aD) => {
              !0 === DD && (ED = (0, Mk.X)(ED)), vD.current.value = ED, mD(ED)
            },
            onEnter: kD,
            type: ID.type
          }, (null !== (uD = ID.initialValue) && void 0 !== uD ? uD : "") + (null !== (yD = ID.placeholderText) && void 0 !== yD ? yD : ""))
        })
      }
      if ("dropdown" === ID.type) {
        console.assert(void 0 !== aD, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(ED)}`);
        const DD = ID.autoSubmit;
        return (0, mE.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, mE.jsx)(vc.c, {
            revealOnOpen: !0,
            options: ID.dropdownOptions.map((DD => (0, av.e)(DD))),
            value: aD,
            onChange: ED => {
              let {
                value: aD
              } = ED;
              mD(aD), DD && kD(aD)
            }
          })
        })
      }
      return "player" === ID.type ? (0, mE.jsx)(yI, {
        userInput: ID,
        currInput: aD,
        updateInput: mD
      }) : "color" === ID.type ? (0, mE.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, mE.jsx)("input", {
          type: "color",
          value: aD,
          onChange: DD => {
            mD(DD.target.value)
          }
        })
      }) : null
    }

    function yI(DD) {
      let {
        userInput: ED,
        currInput: aD,
        updateInput: cD
      } = DD;
      const mD = (0, Ic.j)("players"),
        kD = (0, Ic.j)("hiddenPlayerNames"),
        TD = (0, av.i)(mD.ids, mD.localId, ED);
      return (0, mE.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, mE.jsx)(vc.c, {
          revealOnOpen: !0,
          options: TD.map((DD => {
            const {
              name: ED
            } = mD.byId[DD];
            return {
              value: DD,
              label: null === ED ? "" : (0, Cv.f)(ED, kD)
            }
          })),
          value: aD,
          onChange: DD => {
            let {
              value: ED
            } = DD;
            cD(ED)
          }
        })
      })
    }

    function SI(DD) {
      let {
        ids: ED
      } = DD;
      return ED
    }

    function CI(DD) {
      let {
        localId: ED
      } = DD;
      return ED
    }
    var FI = aD(40131),
      jI = aD(39860);
    const VI = (0, cD.lazy)((() => Promise.resolve().then((() => aD(7903))).then((DD => DD.inGameUiLoaded().then((() => ({
        default: DD.Lobbyleaderboard
      }))))))),
      eI = (0, cD.lazy)((() => aD.e(154).then((() => aD(45410))).then((DD => ({
        default: DD.LobbyManageView
      })))));

    function bI(DD) {
      let {
        show: ED
      } = DD;
      return ED ? (0, mE.jsx)(WI, {}) : null
    }

    function WI() {
      const {
        t: DD
      } = (0, sD.H)(), ED = (0, Vv.d)(), aD = (0, vD.l)("lobbyTeamColumns"), [mD, kD] = (0, cD.useState)(aD ? "teams" : "lobby"), TD = [{
        value: "lobby",
        icon: "trophy",
        label: DD(aD ? "lobbyManage:allStats" : "general:lobby")
      }];
      return aD && TD.unshift({
        value: "teams",
        icon: "user-group",
        label: DD("lobbyManage:teams")
      }), (0, mE.jsxs)(cD.Suspense, {
        fallback: (0, mE.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, mE.jsx)(DE.c, {})
        }),
        children: [ED && (0, mE.jsx)(eI, {
          leaderboard: (0, mE.jsx)(VI, {})
        }), !ED && (0, mE.jsxs)(pD.e, {
          bleed: !0,
          children: [(0, mE.jsx)(jI.b, {
            tabs: TD,
            value: mD,
            ariaLabel: DD("general:lobby"),
            onChange: kD
          }), (0, mE.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, mE.jsx)(FI.d, {}), (0, mE.jsx)(VI, {
              fillsPage: !0,
              teamColumns: "teams" === mD ? aD : null
            })]
          })]
        })]
      })
    }
    var wI = aD(5191);
    const MI = (0, wI.d)() ? {
      Count: (0, cD.lazy)((() => Promise.all([aD.e(321), aD.e(316), aD.e(319), aD.e(323), aD.e(354), aD.e(355)]).then((() => aD(45383))).then((DD => ({
        default: DD.AchievementsTabCount
      }))))),
      Shown: (0, cD.lazy)((() => Promise.all([aD.e(321), aD.e(316), aD.e(319), aD.e(323), aD.e(354), aD.e(355)]).then((() => aD(45383))).then((DD => ({
        default: DD.AchievementsTabShown
      })))))
    } : null;
    const AI = MI && {
      Label: function(DD) {
        let {
          nameClassName: ED,
          short: aD = !1
        } = DD;
        const {
          t: mD
        } = (0, sD.H)(), {
          Count: kD
        } = MI;
        return (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)("span", {
            className: ED,
            children: (0, mE.jsx)("span", {
              children: mD(aD ? "achievementsTab:short" : "achievementsTab:name")
            })
          }), (0, mE.jsx)(cD.Suspense, {
            fallback: null,
            children: (0, mE.jsx)(kD, {})
          })]
        })
      },
      Shown: function(DD) {
        let {
          children: ED
        } = DD;
        const {
          Shown: aD
        } = MI;
        return (0, mE.jsx)(cD.Suspense, {
          fallback: ED,
          children: (0, mE.jsx)(aD, {
            children: ED
          })
        })
      }
    };
    var PI = aD(6779),
      NI = aD(39874),
      GI = aD(409),
      tI = aD(3798),
      KI = aD(3769),
      HI = aD(1187),
      QI = aD(40133);
    const rI = {
      radius: 50,
      min: 36,
      max: 70
    };

    function qI() {
      const {
        userContext: DD
      } = (0, kD.d)(), ED = (0, cD.useRef)(null), aD = (0, HI.e)("(max-aspect-ratio: 2/3)"), [mD, TD] = (0, cD.useState)(!1), vD = (0, YT.d)(), nD = (0, cD.useMemo)((() => {
        var ED;
        return {
          name: DD === nE.NULL_USER_CONTEXT ? "" : DD.getPlayerName(),
          ranks: DD.getPlayerRanks(),
          nameColour: null !== (ED = DD.getPlayerCosmetics().nameColour) && void 0 !== ED ? ED : GI.d
        }
      }), [DD]), sD = DD.getPlayerCosmetics(), ID = JSON.stringify(sD);
      (0, cD.useEffect)((() => {
        var DD;
        null !== (DD = ED.current) && void 0 !== DD && DD.isReady() && ED.current.setAllCosmetics(sD)
      }), [ID]);
      const uD = (0, mE.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, mE.jsx)(KI.e, {
          cosmetics: sD
        })
      });
      if (mD) return (0, mE.jsx)("div", {
        className: "PauseMenuCharacter",
        children: uD
      });
      const yD = aD ? void 0 : rI;
      return vD ? (0, mE.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, mE.jsx)(tI.d, {
          ref: ED,
          owner: "pauseMenu",
          nametag: nD,
          zoom: yD,
          loadingOutfit: sD,
          still: !(0, QI.q)(sD),
          onReady: () => {
            ED.current.setAllCosmetics(sD)
          },
          onSetupFailed: () => {
            TD(!0)
          }
        })
      }) : (0, mE.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, mE.jsx)(LT.c, {
          zoom: yD,
          outfit: (0, xT.w)(sD, void 0)
        })
      })
    }
    var BI = aD(1426),
      JI = aD(3407),
      RI = aD(1447),
      XI = aD(8243);

    function oI(DD, ED, aD) {
      var mD, kD;
      let TD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const vD = (0, cD.useRef)(null);
      return vD.current = null !== (mD = null !== (kD = null !== ED && void 0 !== ED ? ED : vD.current) && void 0 !== kD ? kD : LI(DD)) && void 0 !== mD ? mD : aD, (0, cD.useEffect)((() => {
        null === ED || TD || LI(DD) === ED || PD.h.setItem(DD, ED)
      }), [DD, ED, TD]), vD.current
    }

    function LI(DD) {
      const ED = PD.h.getItem(DD);
      return "boolean" === typeof ED ? ED : null
    }

    function xI(DD, ED) {
      const aD = (0, cD.useRef)(ED);
      return DD || (aD.current = ED), aD.current
    }

    function iI() {
      const {
        t: DD
      } = (0, sD.H)();
      return (0, bD.isDiscordClient)() ? (0, mE.jsx)(gD.R, {
        onClick: () => {
          (0, za.r)()
        },
        children: (0, mE.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, mE.jsx)(ZD.e, {
            name: "right-from-bracket"
          }), DD("settingsMenu:exitGame")]
        })
      }) : null
    }

    function zI(DD) {
      let {
        shown: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), cD = function() {
        const {
          userContext: DD
        } = (0, kD.d)(), ED = DD !== nE.NULL_USER_CONTEXT, aD = ED && !DD.isLoggedIn(), cD = (0, bE.j)({
          enabled: aD
        });
        return !(ED && !aD) && cD && cD.length > 0
      }();
      return xI(ED, oI("hubOffersLogin", cD, (0, bE.f)())) ? (0, mE.jsx)(gD.h, {
        disabled: !1 === cD,
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          CD.f.openAccountSettings()
        },
        children: (0, mE.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, mE.jsx)(ZD.e, {
            name: "triangle-exclamation"
          }), aD("auth:login")]
        })
      }) : null
    }

    function fI(DD) {
      var ED;
      let {
        onPressEarly: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), {
        userContext: mD,
        isUserContextUpdating: TD
      } = (0, kD.d)();
      (0, VE.i)();
      const vD = TD ? null : (0, VE.d)(mD, {
        holdsPress: !1
      });
      return (0, mE.jsx)(gD.h, {
        padKey: "pauseMenu-profile",
        onPointerDown: null === vD || void 0 === vD ? void 0 : vD.onPointerDownCapture,
        touchPressOn: "pointerup",
        onClick: null !== (ED = null === vD || void 0 === vD ? void 0 : vD.onClick) && void 0 !== ED ? ED : aD,
        children: (0, mE.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, mE.jsx)(ZD.e, {
            name: "user"
          }), (0, mE.jsx)("span", {
            className: "PauseMenuIconName",
            children: cD("general:profile")
          })]
        })
      })
    }

    function lI(DD) {
      let {
        onBack: ED
      } = DD;
      const {
        userContext: aD,
        isUserContextUpdating: mD
      } = (0, kD.d)();
      return (0, cD.useEffect)((() => {
        mD || (0, VE.b)(aD)
      }), [aD, mD]), (0, mE.jsx)("div", {
        className: "PauseMenuHubProfileOpening",
        children: (0, mE.jsx)(XI.f, {
          onBack: ED
        })
      })
    }

    function hI() {
      const {
        userContext: DD
      } = (0, kD.d)(), ED = DD.getPlayerCosmetics().profileEffect, aD = ED ? JI.h[ED] : void 0;
      return (0, mE.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [aD && (0, mE.jsx)(aD, {
          simple: !0
        }), (0, RI.d)().motion && (0, mE.jsx)(BI.e, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var YI = aD(40144);

    function UI(DD) {
      let {
        canInvite: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), {
        shownLobbyName: cD
      } = (0, Ic.j)("connectedGame"), mD = (0, YI.c)();
      return (0, mE.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, mE.jsx)(pI, {
          gameTitle: mD,
          lobbyName: cD
        }), ED && (0, mE.jsxs)(gD.Y, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: kc.h,
          children: [(0, mE.jsx)(ZD.e, {
            name: "user-plus"
          }), aD("general:invite")]
        })]
      })
    }

    function pI(DD) {
      let {
        gameTitle: ED,
        lobbyName: aD
      } = DD;
      const mD = (0, cD.useRef)(null),
        [kD, TD] = (0, cD.useState)("closed"),
        [vD, nD] = (0, cD.useState)(!1);
      (0, cD.useLayoutEffect)((() => {
        const DD = mD.current,
          ED = new ResizeObserver((() => {
            const ED = Array.from(DD.children).some((DD => DD.scrollWidth > DD.clientWidth));
            nD(ED), ED || TD("closed")
          }));
        return ED.observe(DD), () => {
          ED.disconnect()
        }
      }), [ED, aD]);
      const sD = "closed" !== kD && vD;
      return (0, mE.jsxs)("div", {
        className: ya()("PauseMenuGameNames", {
          Expandable: vD
        }),
        ...vD ? (0, gD.cb)() : {},
        "aria-expanded": vD ? "open" === kD : void 0,
        onClick: vD ? () => {
          TD("open" === kD ? "closing" : "open")
        } : void 0,
        children: [(0, mE.jsxs)("div", {
          ref: mD,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === kD || void 0,
          children: [(0, mE.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === ED && (0, mE.jsx)(DE.c, {}), ED]
          }), aD && (0, mE.jsxs)(mE.Fragment, {
            children: [(0, mE.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, mE.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: aD
            })]
          })]
        }), sD && (0, mE.jsxs)("div", {
          className: ya()("PauseMenuGameNamesFull", {
            Closing: "closing" === kD
          }),
          onAnimationEnd: () => {
            "closing" === kD && TD("closed")
          },
          children: [(0, mE.jsxs)("div", {
            children: [null === ED && (0, mE.jsx)(DE.c, {}), ED]
          }), aD && (0, mE.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: aD
          })]
        })]
      })
    }

    function gI(DD) {
      const ED = (0, Ea.usePurchasesAnswer)(),
        {
          userContext: aD
        } = (0, kD.d)(),
        {
          storeAnswerOverdue: mD
        } = (0, SD.n)(["storeAnswerOverdue"]),
        TD = !0 === ED || null !== DD,
        vD = !TD && !mD && (null === ED || aD === nE.NULL_USER_CONTEXT);
      return (0, cD.useEffect)((() => {
        if (!vD) return;
        const DD = setTimeout((() => {
          SD.d.set({
            storeAnswerOverdue: !0
          })
        }), 1e4);
        return () => {
          clearTimeout(DD)
        }
      }), [vD]), vD ? null : TD
    }

    function ZI() {
      return (0, mE.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function OI() {
      const DD = (0, dE.P)(),
        {
          view: ED
        } = (0, Gc.t)(),
        {
          storeAnswerOverdue: aD
        } = (0, SD.n)(["storeAnswerOverdue"]),
        cD = gI(ED);
      return {
        shown: oI("menuStoreShown", cD, !(0, Ea.isBillingStoreKnown)() || null !== (0, Ea.getBillingStore)(), aD && !1 === cD),
        badge: null !== DD && void 0 !== DD ? DD : "ready" === (null === ED || void 0 === ED ? void 0 : ED.kind) ? "dot" : null
      }
    }

    function dI(DD) {
      let {
        badge: ED
      } = DD;
      return (0, mE.jsxs)(mE.Fragment, {
        children: ["new" === ED && (0, mE.jsx)(ZI, {}), "dot" === ED && (0, mE.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var Du = aD(4952),
      Eu = aD(5031),
      au = aD(3836),
      cu = aD(8335);

    function mu(DD) {
      let {
        icon: ED,
        name: aD,
        shortName: cD = aD,
        padKey: mD,
        className: kD,
        analyticsClick: TD,
        onClick: vD,
        badges: nD,
        children: sD
      } = DD;
      return (0, mE.jsx)(gD.Y, {
        className: ya()("PauseMenuIconButton", kD),
        title: aD,
        analyticsClick: TD,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: mD,
        onClick: vD,
        children: (0, mE.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, mE.jsx)(ZD.e, {
            name: ED
          }), cD && (0, mE.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, mE.jsx)("span", {
              children: cD
            })
          }), sD, nD && (0, mE.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: nD
          })]
        })
      })
    }

    function ku(DD) {
      let {
        labelled: ED,
        open: aD,
        children: mD
      } = DD;
      const kD = (0, cD.useRef)(null);
      return (0, cD.useLayoutEffect)((() => {
        if (ED || !aD) return;
        const DD = kD.current;
        let cD = 1;
        const mD = new ResizeObserver((() => {
            const ED = DD.querySelectorAll(".PauseMenuIconButton");
            if (0 === ED.length || 0 === DD.clientWidth) return;
            const aD = getComputedStyle(ED[0]),
              mD = parseFloat(aD.fontSize),
              kD = parseFloat(aD.paddingLeft) + parseFloat(aD.paddingRight),
              TD = parseFloat(getComputedStyle(ED[0].querySelector(".PauseMenuIconFace")).columnGap),
              vD = [];
            for (const DD of ED) {
              const ED = DD.querySelector(".PauseMenuIconName"),
                aD = DD.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              vD.push({
                box: ED,
                width: ED.firstElementChild.getBoundingClientRect().width / cD,
                room: DD.clientWidth - kD - aD - TD - 1
              })
            }
            let nD = Math.max(Math.min(1, cu.c.minText / mD), Math.min(1, ...vD.map((DD => DD.room / DD.width))));
            const sD = (0, au.e)() ? 1 : 4 / 3,
              ID = vD.every((DD => DD.room / DD.width * sD >= nD));
            DD.dataset.iconWords = ID ? "shown" : "none", ID || (nD = 1), Math.abs(nD - cD) > .001 && (cD = nD, DD.style.setProperty("--pauseMenuIconWordScale", String(cD)));
            for (const DD of vD) {
              const ED = DD.width * cD - DD.room,
                aD = ID && ED > .5;
              DD.box.toggleAttribute("data-scrolls", aD), aD && DD.box.style.setProperty("--pauseMenuIconWordShift", `${ED}px`)
            }
          })),
          TD = () => {
            mD.disconnect(), mD.observe(DD);
            for (const ED of DD.querySelectorAll(".PauseMenuIconFace > :first-child")) mD.observe(ED)
          };
        TD();
        const vD = new MutationObserver(TD);
        return vD.observe(DD, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", TD), () => {
          mD.disconnect(), vD.disconnect(), document.fonts.removeEventListener("loadingdone", TD), delete DD.dataset.iconWords, DD.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [ED, aD]), (0, mE.jsx)("div", {
        ref: kD,
        className: ya()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: ED
        }),
        children: mD
      })
    }

    function Tu(DD) {
      let {
        action: ED
      } = DD;
      const {
        isTouchScreen: aD
      } = (0, SD.n)(["isTouchScreen"]), cD = (0, AD.v)();
      return aD && !cD ? null : (0, mE.jsx)(gm.e, {
        className: "PauseMenuKey",
        noaAction: ED,
        padHidesKey: !0
      })
    }

    function vu(DD) {
      let {
        page: ED,
        icon: aD,
        Button: cD = gD.h,
        className: mD,
        title: kD,
        analyticsClick: TD,
        padDefaultFocus: vD,
        disabled: nD,
        children: sD
      } = DD;
      return (0, mE.jsx)(cD, {
        className: mD,
        title: kD,
        analyticsClick: TD,
        padDefaultFocus: vD,
        disabled: nD,
        padKey: `pauseMenu-${ED}`,
        touchPressOn: "pointerup",
        onClick: () => {
          CD.f.openPage(ED)
        },
        children: (0, mE.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, mE.jsx)(ZD.e, {
            name: aD
          }), sD]
        })
      })
    }

    function nu(DD) {
      let {
        page: ED,
        labelled: aD = !1,
        ...cD
      } = DD;
      return aD ? (0, mE.jsxs)(vu, {
        page: ED,
        icon: cD.icon,
        className: cD.className,
        title: cD.name,
        analyticsClick: cD.analyticsClick,
        children: [cD.name && (0, mE.jsx)("span", {
          className: "PauseMenuIconName",
          children: cD.name
        }), cD.children, cD.badges]
      }) : (0, mE.jsx)(mu, {
        ...cD,
        padKey: `pauseMenu-${ED}`,
        onClick: () => {
          CD.f.openPage(ED)
        }
      })
    }

    function su(DD) {
      let {
        shown: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), cD = OI();
      return xI(ED, cD.shown) ? (0, mE.jsxs)(vu, {
        page: VD.p.COSMETIC_SHOP,
        icon: "store",
        className: "PauseMenuBadgedButton",
        Button: gD.J,
        disabled: !cD.shown,
        children: [aD("store:title"), (0, mE.jsx)(dI, {
          badge: cD.badge
        })]
      }) : null
    }

    function Iu(DD) {
      let {
        inGame: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)();
      return (0, UT.o)() ? (0, mE.jsx)(nu, {
        page: VD.p.SEASON_PASS,
        icon: "ticket-perforated",
        name: aD("seasonPass:title"),
        shortName: aD("seasonPass:titleShort"),
        className: ya()({
          PauseMenuChristmasButton: !ED && (0, RI.d)().theme
        }),
        labelled: !ED
      }) : null
    }

    function uu() {
      const DD = (0, Du.s)().length > 0;
      return (0, mE.jsx)(UI, {
        canInvite: DD
      })
    }

    function yu(DD) {
      let {
        inGame: ED,
        keyBadge: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), mD = !!(0, vD.l)("canCustomiseChar");
      return ED && !mD ? null : (0, mE.jsxs)(vu, {
        page: VD.p.CUSTOMISATION,
        icon: "shirt",
        children: [cD("general:customize"), aD && (0, mE.jsx)(Tu, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function Su() {
      const {
        t: DD
      } = (0, sD.H)();
      return (0, Eu.e)() ? (0, mE.jsx)(mu, {
        icon: Du.l.icon,
        name: DD("general:lobby"),
        padKey: `pauseMenu-${VD.p.LOBBY_LEADERBOARD}`,
        onClick: Du.l.open
      }) : null
    }

    function Cu() {
      const {
        t: DD
      } = (0, sD.H)(), ED = (0, Du.u)();
      return null === ED ? null : (0, mE.jsx)(mu, {
        icon: Du.o.icon,
        name: DD("general:tasksAndLeaderboards"),
        shortName: DD("tasks" === ED ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: Du.o.open
      })
    }

    function Fu() {
      const {
        t: DD
      } = (0, sD.H)(), ED = (0, Du.r)();
      return ED ? (0, mE.jsx)(mu, {
        icon: ED.icon,
        name: DD("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: ED.open
      }) : null
    }
    var ju = aD(5254),
      Vu = aD(40146);

    function eu(DD) {
      let {
        show: ED,
        open: aD
      } = DD;
      const {
        t: mD
      } = (0, sD.H)(), {
        gameState: kD
      } = (0, SD.n)(["gameState"]), TD = "inGame" === kD, [vD, ID] = (0, cD.useState)(!1);
      (0, cD.useEffect)((() => {
        ED || ID(!1)
      }), [ED]);
      const uD = ED && !TD && vD,
        yD = ED && !uD,
        FD = AI && (0, mE.jsx)(nu, {
          page: VD.G,
          icon: "trophy",
          className: ya()({
            PauseMenuBadgedButton: !TD
          }),
          labelled: !TD,
          children: (0, mE.jsx)(AI.Label, {
            nameClassName: "PauseMenuIconName",
            short: TD
          })
        }),
        jD = aD && FD && AI && (0, mE.jsx)(AI.Shown, {
          children: FD
        }),
        eD = (0, mE.jsxs)("div", {
          className: ya()("PauseMenuScroll", {
            PauseMenuHub: !TD
          }),
          style: yD ? void 0 : {
            display: "none"
          },
          children: [!TD && (0, mE.jsx)(hI, {}), (0, mE.jsxs)("div", {
            className: "PauseMenu",
            children: [(0, mE.jsxs)("div", {
              className: "PauseMenuMain",
              children: [(0, mE.jsxs)("div", {
                className: "PauseMenuHeader",
                children: [(0, mE.jsxs)("div", {
                  className: "PauseMenuHeaderLogo",
                  children: [(0, mE.jsx)(DE.c, {
                    showFace: !0,
                    loading: !1
                  }), "bloxd.io"]
                }), TD && aD && (0, mE.jsx)(uu, {})]
              }), TD && (0, mE.jsx)(gD.m, {
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  CD.f.close(), (0, qk.s)(qk.b), fc.l.Ou(PI.e)
                },
                children: (0, mE.jsxs)("span", {
                  className: "PauseMenuButtonLabel",
                  children: [(0, mE.jsx)(ZD.e, {
                    name: "play"
                  }), mD("general:resume")]
                })
              }), aD && (0, mE.jsx)(su, {
                shown: ED
              }), (0, mE.jsxs)(vu, {
                page: VD.p.SETTINGS,
                icon: "gear",
                className: "PauseMenuSettings",
                padDefaultFocus: !TD,
                children: [mD("general:settings"), aD && (0, mE.jsx)(Tu, {
                  action: "OpenSettingsPage"
                })]
              }), TD && (0, mE.jsx)(NI.d, {
                className: "PauseMenuLeave",
                labelClassName: "PauseMenuButtonLabel"
              }), !TD && (0, mE.jsx)(zI, {
                shown: ED
              }), !TD && (0, mE.jsx)(iI, {}), (0, mE.jsxs)(ku, {
                labelled: !TD,
                open: aD,
                children: [!TD && jD, TD && nD.featureFlags.useSocialFeatures && (0, mE.jsx)(nu, {
                  page: VD.p.SOCIAL,
                  icon: "user-group",
                  name: mD("socialBar:social"),
                  analyticsClick: {
                    id: "social.open_menu",
                    value: "menu_tab"
                  },
                  badges: aD && (0, mE.jsx)(ju.d, {})
                }), aD && (0, mE.jsx)(Iu, {
                  inGame: TD
                }), TD && jD, !TD && (0, mE.jsx)(fI, {
                  onPressEarly: () => {
                    ID(!0)
                  }
                }), (0, mE.jsx)(Su, {}), TD && (0, mE.jsx)(Cu, {}), TD && (0, mE.jsx)(Fu, {})]
              })]
            }), (0, mE.jsxs)("div", {
              className: "PauseMenuPlayer",
              children: [yD && (0, mE.jsx)(qI, {}), (0, mE.jsx)(yu, {
                inGame: TD,
                keyBadge: aD
              })]
            })]
          })]
        });
      return (0, mE.jsxs)(mE.Fragment, {
        children: [eD, uD && (0, mE.jsx)(lI, {
          onBack: () => {
            ID(!1)
          }
        })]
      })
    }
    const bu = (0, cD.memo)((function(DD) {
      let {
        open: ED,
        show: aD
      } = DD;
      return (0, Vu.c)(ED, {
        idleOnly: !0
      }) ? (0, mE.jsx)(eu, {
        show: aD,
        open: ED
      }) : null
    }));
    aD(5471);
    var Wu = aD(5815),
      wu = aD(2132),
      Mu = aD(4849),
      Au = aD(5510),
      Pu = aD(5495),
      Nu = aD(2017),
      Gu = aD(5729),
      tu = aD(5518),
      Ku = aD(5876),
      Hu = aD(4117),
      Qu = aD(6108),
      ru = aD(4113),
      qu = aD(3295),
      Bu = aD(7914),
      Ju = aD(5550);
    const Ru = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function Xu(DD, ED) {
      const [mD] = (0, cD.useState)(qu.n), [kD, TD] = (0, cD.useState)(!1);
      mD && ED && !kD && TD(!0),
        function(DD) {
          const ED = (0, AD.v)(),
            mD = DD && !ED;
          (0, cD.useEffect)((() => {
            if (!mD) return;
            let DD = null,
              ED = null,
              cD = null;
            const kD = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Ju.getBillingClient)().purchaseUnderWay,
              TD = () => {
                var aD;
                null === (aD = cD) || void 0 === aD || aD(), cD = null, null !== DD && (clearTimeout(DD), DD = null), null !== ED && (clearTimeout(ED), ED = null)
              },
              vD = () => {
                (0, Bu.g)(!1), (0, Bu.e)(!1), TD(), DD = setTimeout((() => {
                  DD = null, cD = (0, nI.f)((() => {
                    cD = null, kD() ? vD() : ((0, Bu.g)(!0), ED = setTimeout((() => {
                      ED = null, cD = (0, nI.f)((() => {
                        cD = null, kD() ? vD() : (0, Bu.e)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => aD(7903))).then((DD => {
                      DD.startBackgroundGameSetup()
                    }), (DD => {
                      console.warn("Background game setup: its chunk failed to load", DD)
                    })))
                  }))
                }), 2e3)
              };
            for (const aD of Ru) window.addEventListener(aD, vD, {
              capture: !0,
              passive: !0
            });
            return vD(), () => {
              for (const DD of Ru) window.removeEventListener(DD, vD, {
                capture: !0
              });
              TD(), (0, Bu.g)(!1), (0, Bu.e)(!1)
            }
          }), [mD])
        }(mD && kD && DD)
    }
    var ou = aD(4072),
      Lu = aD(6058),
      xu = aD(6077),
      iu = aD(6094),
      zu = aD(6103);

    function fu(DD) {
      let {
        giftRecipient: ED,
        selfName: aD,
        inputRef: cD,
        pickerRef: mD
      } = DD;
      const {
        t: kD
      } = (0, sD.H)(), TD = (0, zu.g)(), {
        suggestions: vD,
        loaded: nD
      } = (0, zu.h)({
        selfName: aD,
        max: TD ? void 0 : 0
      }), {
        query: ID,
        via: uD,
        recipient: yD,
        recipientCosmetics: SD
      } = ED, CD = ID.trim().toLowerCase(), FD = "search" !== uD && CD ? vD.find((DD => DD.name.toLowerCase() === CD)) : void 0, jD = "" !== CD && !FD, {
        showPicker: VD,
        showChooseFriendLink: eD,
        typeNameInstead: bD,
        chooseFriendInstead: WD
      } = (0, zu.c)({
        pickerOn: TD,
        suggestions: vD,
        loaded: nD,
        typedName: jD,
        friendChosen: void 0 !== FD,
        inputRef: cD
      }), wD = (0, mE.jsx)(xu.c, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: kD("socialBar:enterPlayerName"),
        giftRecipient: ED,
        inputRef: cD,
        text: ID
      });
      return TD ? VD ? (0, mE.jsx)(iu.i, {
        className: "CosmeticShopGiftPicker",
        handleRef: mD,
        suggestions: vD,
        loaded: nD,
        chosenName: null !== (MD = null === FD || void 0 === FD ? void 0 : FD.name) && void 0 !== MD ? MD : null,
        chosenCosmetics: FD ? SD : null,
        pending: void 0 !== FD && "pending" === yD.status,
        onChoose: DD => {
          "gift" !== (0, Hu.n)(ID) && (0, JD.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), ED.choose(DD.name, DD.kind)
        },
        onTypeNameInstead: bD
      }) : (0, mE.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [wD, eD && (0, mE.jsx)(iu.e, {
          onClick: () => {
            WD(), jD && ED.clear()
          }
        })]
      }) : wD;
      var MD
    }
    var lu = aD(6030),
      hu = aD(5819),
      Yu = aD(2138),
      Uu = aD(7277),
      pu = aD(6736),
      gu = aD(6337);

    function Zu(DD) {
      let {
        wearer: ED
      } = DD;
      return (0, mE.jsx)(gu.c, {
        className: "HyperRankShowcase",
        wearer: ED,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Ou = aD(5995),
      du = aD(3737);
    const Dy = aD.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Ey() {
      (0, du.g)(Dy, {
        lowPriority: !1
      })
    }

    function ay() {
      const {
        t: DD
      } = (0, sD.H)(), [ED, aD] = (0, cD.useState)("starting"), mD = (0, cD.useRef)(null), kD = (0, fa.e)(), TD = (0, cD.useRef)(null), vD = (0, cD.useCallback)((() => {
        const DD = mD.current;
        null !== DD.error && DD.load();
        const ED = DD.play();
        TD.current = ED, ED.catch((DD => {
          (0, Uu.b)("Failed to play Super Rank video", DD), kD.current && TD.current === ED && aD("failed")
        }))
      }), [kD]);
      return (0, cD.useEffect)((() => {
        const DD = mD.current;
        let ED;

        function aD() {
          clearTimeout(ED), ED = setTimeout(vD, 3e3)
        }
        return vD(), DD.addEventListener("ended", aD), () => {
          clearTimeout(ED), DD.removeEventListener("ended", aD)
        }
      }), [vD]), (0, mE.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, mE.jsx)("video", {
          ref: mD,
          src: `${ia.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Dy,
          muted: !0,
          playsInline: !0,
          controls: "playing" === ED,
          onPlaying: () => {
            aD("playing")
          },
          onError: () => {
            aD("failed")
          }
        }), ("failed" === ED || "loading" === ED) && (0, mE.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, mE.jsx)(gD.h, {
            ariaLabel: DD("general:play"),
            loading: "loading" === ED,
            onClick: () => {
              aD("loading"), vD()
            },
            touchPressOn: "pointerup",
            children: (0, mE.jsx)(ZD.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function cy(DD) {
      let {
        tierId: ED,
        wearer: aD,
        onBack: cD,
        cta: mD,
        recipient: kD,
        afterCta: TD
      } = DD;
      const {
        t: vD
      } = (0, sD.H)(), nD = "hyper" === (0, GE.m)(ED).look;
      return (0, mE.jsxs)("div", {
        className: ya()("StoreSuperRankDetail", {
          StoreHyperRankDetail: nD
        }),
        children: [(0, mE.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, mE.jsx)(gD.d, {
            className: "StoreDetailBackButton",
            onClick: cD,
            padBack: !0,
            showPress: !0,
            children: vD("general:back")
          }), (0, mE.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, mE.jsx)(GE.d, {
              tierId: ED
            })
          }), kD]
        }), (0, mE.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [nD && (0, mE.jsx)(Zu, {
            wearer: aD
          }), !nD && (0, mE.jsx)(ay, {}), (0, mE.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [nD && (0, mE.jsx)(Ou.c, {}), !nD && (0, mE.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, mE.jsx)(pu.d, {
                tierId: ED
              })
            }), (0, mE.jsxs)("div", {
              className: "StoreTileActions",
              children: [mD, TD]
            })]
          })]
        })]
      })
    }
    var my = aD(6144),
      ky = aD(5833);

    function Ty() {
      const {
        t: DD
      } = (0, sD.H)();
      return (0, mE.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, mE.jsxs)("li", {
          children: [(0, mE.jsx)(ZD.e, {
            name: "check"
          }), (0, mE.jsx)(lu.d, {
            text: DD("store:colourfulNames")
          })]
        }), (0, mE.jsxs)("li", {
          children: [(0, mE.jsx)(ZD.e, {
            name: "check"
          }), DD("store:perkCapes")]
        }), (0, mE.jsxs)("li", {
          children: [(0, mE.jsx)(ZD.e, {
            name: "check"
          }), DD((0, BE.d)().key)]
        }), (0, mE.jsxs)("li", {
          children: [(0, mE.jsx)(ZD.e, {
            name: "check"
          }), DD("store:perkFriends", {
            count: (0, HE.d)(["super"])
          })]
        })]
      })
    }

    function vy(DD, ED) {
      return 1 === ED ? DD("store:oneDayLeft") : DD("store:daysLeft", {
        days: ED
      })
    }

    function ny(DD) {
      let {
        daysLeft: ED,
        totalDays: aD,
        urgent: cD
      } = DD;
      const {
        t: mD
      } = (0, sD.H)(), kD = aD > 0 ? Math.min(1, Math.max(.03, ED / aD)) : 1;
      return (0, mE.jsxs)("div", {
        className: ya()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: cD
        }),
        children: [(0, mE.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: vy(mD, ED)
        }), (0, mE.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, mE.jsx)("i", {
            style: {
              width: 100 * kD + "%"
            }
          })
        })]
      })
    }

    function sy(DD) {
      var ED;
      let {
        state: aD,
        urgent: mD,
        daysLeft: kD,
        totalDays: TD,
        recipientHasSuperRank: vD,
        busy: nD,
        highlight: ID,
        onOpen: uD,
        onAct: yD,
        onNeedRecipient: SD,
        wearer: CD,
        live: FD,
        portrait: jD,
        half: VD = !1
      } = DD;
      const {
        t: eD
      } = (0, sD.H)(), bD = Date.now(), WD = (0, GE.s)(bD), wD = "hyper" === WD.look, MD = (0, UT.h)(), AD = wD ? void 0 : Ey, PD = (0, lu.n)(aD), ND = (0, GE.t)(bD), {
        days: GD
      } = ND.product, tD = eD("store:recipientHasSuperRank", {
        giftDays: GD
      }), KD = null === (ED = na("subscribed" === aD)) || void 0 === ED ? void 0 : ED.text, HD = wD && !PD && "subscribed" !== aD && "pending" !== aD && (0, Ea.subscriptionsSold)(), [QD, rD] = (0, cD.useState)(!0), [qD, BD] = (0, cD.useState)(!1), JD = (0, cD.useContext)(my.e), RD = (0, cD.useRef)(null);
      return (0, ky.c)(RD), (0, mE.jsx)(Ca.c, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: ya()("StoreTile StoreSuperRankTile", {
          StoreTileGift: PD,
          BoxLiftByOffset: PD,
          StoreSuperRankTileUrgent: mD,
          StoreSuperRankTileWithChip: vD,
          StoreSuperRankTileGiftReady: "gift" === aD,
          StoreHyperRankTile: wD,
          StoreHyperRankTileHalf: VD,
          StoreHyperRankTileButtonsAside: VD || null === MD,
          StoreHyperRankTileInGameAds: VD && (0, BE.e)(),
          StoreHyperRankTileWeekly: HD && qD
        }),
        ...(0, lu.k)(eD(WD.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: AD,
        onFocus: AD,
        onClick: uD,
        children: (0, mE.jsxs)("div", {
          className: "StoreTileClip",
          children: [wD && (0, mE.jsx)(gu.c, {
            className: "StoreHyperRankTileStage",
            wearer: CD,
            active: FD && !JD,
            turnable: !0
          }), !wD && (0, mE.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${WD.artUrl})`
            }
          }), PD && (0, mE.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, mE.jsxs)("div", {
            className: "StoreTileContent",
            children: [vD && (0, mE.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: tD,
              children: tD
            }), (0, mE.jsx)("div", {
              ref: RD,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, mE.jsx)(GE.d, {
                tierId: (0, tE.f)(bD).id
              })
            }), PD && (0, mE.jsx)("div", {
              className: "StoreTilePitch",
              children: eD("store:giftPitch", {
                days: GD
              })
            }), "recharge" === aD && (0, mE.jsx)(ny, {
              daysLeft: kD,
              totalDays: TD,
              urgent: mD
            }), KD && (0, mE.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, mE.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: KD
              })
            }), wD && (0, mE.jsx)(Ou.e, {
              portrait: jD,
              summary: VD
            }), !wD && (0, mE.jsx)(Ty, {}), (0, mE.jsxs)("div", {
              className: "StoreTileActions",
              children: [HD && (0, mE.jsx)(Ia.b, {
                onOfferedChange: rD,
                onWeeklyShownChange: BD,
                advertisesPass: !0
              }), (0, Yu.d)(ND.product.tierId, bD) && (0, mE.jsx)(lu.h, {
                state: aD,
                item: "superRank",
                price: ND.price,
                busy: nD,
                highlight: ID,
                quiet: HD && QD,
                onAct: yD,
                onNeedRecipient: SD
              }), "needsRecipient" === aD && (0, mE.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: eD("store:pickRecipientFirst")
              }), mD && (0, mE.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === kD ? eD((0, BE.d)().endsInOneDayKey) : eD((0, BE.d)().endsInDaysKey, {
                  days: kD
                })
              })]
            })]
          })]
        })
      })
    }
    var Iy = aD(2125),
      uy = aD(1411),
      yy = aD(5972),
      Sy = aD(2032),
      Cy = aD(2134),
      Fy = aD(40156);

    function jy(DD) {
      let {
        character: ED,
        drawn: aD,
        onDrawn: mD
      } = DD;
      const kD = (0, cD.useRef)(null);
      if ((0, cD.useContext)(my.e)) return null;
      const TD = (0, Fy.e)(ED);
      return (0, mE.jsx)("div", {
        className: ya()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: aD
        }),
        children: (0, mE.jsx)(tI.d, {
          ref: kD,
          framing: "store",
          turntableFromYaw: aD ? TD.yaw : null,
          loadingCover: aD,
          onReady: () => {
            var DD, aD;
            null === (DD = kD.current) || void 0 === DD || DD.setOrbit(TD), null === (aD = kD.current) || void 0 === aD || aD.setAllCosmetics(Cy.d[ED].cosmetics)
          },
          onDrawn: mD
        })
      })
    }
    var Vy = aD(5785),
      ey = aD(5793);
    const by = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      Wy = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function wy(DD) {
      var ED;
      let {
        tile: aD,
        seasonPass: mD,
        canGoLive: kD,
        live: TD,
        busy: vD,
        highlight: nD,
        onLiveStart: ID,
        onLiveEnd: uD,
        onOpen: yD,
        onAct: SD,
        onNeedRecipient: CD
      } = DD;
      const {
        t: FD
      } = (0, sD.H)(), {
        pack: jD,
        state: VD
      } = aD, eD = wu.b[jD], bD = (0, wu.f)(jD), WD = (0, ou.n)(jD), wD = Gu.g[WD], MD = Wy.has(WD), {
        tier: AD
      } = eD, PD = (0, ey.f)(jD), ND = "legendary" === AD || "mythic" === AD || "ultra" === AD, GD = (0, cD.useRef)(null);
      (0, Sy.b)(GD, "epic" === AD || ND || MD);
      const [tD, KD] = (0, cD.useState)(!1);
      return !TD && tD && KD(!1), (0, mE.jsx)(Ca.c, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: GD,
        className: ya()("StoreCharacterCard", by[AD], {
          StoreCharacterCardOwned: "owned" === VD || "recipientOwns" === VD,
          StoreCharacterCardGift: (0, lu.n)(VD),
          BoxLiftByOffset: (0, lu.n)(VD),
          StoreCharacterCardItem: void 0 === bD
        }),
        onPointerMove: DD => {
          "mouse" !== DD.pointerType || 0 === DD.movementX && 0 === DD.movementY || !kD || TD || void 0 === bD || ID()
        },
        onPointerLeave: uD,
        children: (0, mE.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, mE.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: wD && (0, mE.jsx)(wD, {
              simple: !0
            })
          }), ND && (0, mE.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, mE.jsxs)(CE.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, Iy.c)({
              kind: "pack",
              pack: jD
            }, Date.now()),
            "data-store-item": jD,
            onClick: DD => {
              (0, uy.d)(DD) && (DD.preventDefault(), yD())
            },
            children: [(0, mE.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, mE.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, mE.jsx)("div", {
                className: ya()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: tD
                }),
                style: {
                  backgroundImage: `url(${(0,ou.v)(jD)})`
                }
              }), TD && void 0 !== bD && (0, mE.jsx)(jy, {
                character: bD,
                drawn: tD,
                onDrawn: () => {
                  KD(!0)
                }
              })]
            }), (0, mE.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (ED = eD.displayName) && void 0 !== ED ? ED : jD
            }), (0, mE.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, mE.jsx)(Vy.e, {
                tier: AD
              }), PD.length > 0 && (0, mE.jsx)("span", {
                className: ya()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: PD.length > 1
                }),
                children: PD.map((DD => {
                  let {
                    icon: ED,
                    label: aD
                  } = DD;
                  return (0, mE.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, mE.jsx)(ZD.e, {
                      name: ED,
                      className: "StoreCharacterAnimatedIcon"
                    }), aD]
                  }, ED)
                }))
              }), null !== mD && (0, yy.S)(mD, jD) && (0, mE.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: FD("store:inBlockPass", {
                  emoji: mD.emoji
                })
              })]
            })]
          }), (0, mE.jsx)("div", {
            className: "StoreCharacterScrim"
          }), MD && (0, mE.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, mE.jsx)(ZI, {})
          }), (0, mE.jsx)(ey.c, {
            labels: PD,
            iconOnly: !0,
            className: ya()({
              PackAnimationBadgesBelowOwned: "owned" === VD
            })
          }), "owned" === VD && (0, mE.jsx)("span", {
            className: "StoreCharacterOwned",
            title: FD("general:owned"),
            "aria-label": FD("general:owned"),
            children: (0, mE.jsx)(ZD.e, {
              name: "check"
            })
          }), (0, mE.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, mE.jsx)(lu.h, {
              state: VD,
              item: jD,
              price: (0, Mu.g)(jD),
              busy: vD,
              highlight: nD,
              onAct: SD,
              onNeedRecipient: CD
            })
          })]
        })
      })
    }

    function My(DD) {
      let {
        tiles: ED,
        busy: aD,
        highlightItem: mD,
        onOpen: kD,
        onAct: TD,
        onNeedRecipient: vD,
        livePack: nD,
        setLivePack: sD
      } = DD;
      const [ID] = (0, cD.useState)(qu.n), uD = (0, UT.h)();
      return (0, mE.jsx)("div", {
        className: "StoreCharacterGrid",
        children: ED.map((DD => (0, mE.jsx)(wy, {
          tile: DD,
          seasonPass: uD,
          canGoLive: !ID,
          live: nD === DD.pack,
          busy: aD,
          highlight: mD === DD.pack,
          onLiveStart: () => {
            sD(DD.pack)
          },
          onLiveEnd: () => {
            sD((ED => ED === DD.pack ? null : ED))
          },
          onOpen: () => {
            kD(DD.pack)
          },
          onAct: () => {
            TD(DD.pack)
          },
          onNeedRecipient: vD
        }, DD.pack)))
      })
    }
    const Ay = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      Py = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var Ny = aD(785);
    const Gy = new URLSearchParams(window.location.search).has("storeFeatured"),
      ty = Gy || "featured" === Ny.b.store_featured_v1;
    var Ky = aD(40167),
      Hy = aD(10810),
      Qy = aD(10818),
      ry = aD(10807),
      qy = aD(4911);
    const By = [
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

    function Jy(DD) {
      let {
        count: ED,
        lit: aD = ED
      } = DD;
      const cD = By[Math.min(ED, 10) - 1];
      let mD = 0;
      return (0, mE.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": cD.length,
          "--clusterWidest": Math.max(...cD)
        },
        "aria-hidden": !0,
        children: cD.map(((DD, ED) => (0, mE.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: DD
          }, (() => {
            const DD = mD++;
            return (0, mE.jsx)("img", {
              className: ya()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: DD >= aD
              }),
              style: {
                "--coreIndex": DD
              },
              src: qy.b,
              alt: "",
              draggable: !1
            }, DD)
          }))
        }, ED)))
      })
    }

    function Ry() {
      return (0, mE.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((DD, ED) => (0, mE.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * ED + 22.5 + "deg"
          }
        }, ED)))
      })
    }
    var Xy = aD(10789);

    function oy(DD) {
      let {
        cluster: ED,
        burstFrom: aD = null,
        children: cD
      } = DD;
      return (0, mE.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, mE.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, mE.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== aD && performance.now() - aD < 1200 && (0, mE.jsx)(Ry, {}, aD), (0, mE.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((DD, ED) => (0, mE.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, ED)))
          }), ED]
        }), (0, mE.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: cD
        })]
      })
    }

    function Ly(DD, ED) {
      return aD => {
        let {
          game: cD,
          fewestCores: mD
        } = aD;
        return mD <= DD && !ED.some((DD => {
          let {
            schematicId: ED
          } = DD;
          return ED === cD.schematicId
        }))
      }
    }

    function xy(DD) {
      let {
        games: ED,
        joinable: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return 0 === ED.length ? null : (0, mE.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, mE.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: cD("memberCores:storeGames")
        }), (0, mE.jsx)(Xy.d, {
          games: ED,
          layout: "card",
          joinable: aD,
          analyticsValue: "game",
          onClick: CD.c
        })]
      })
    }

    function iy(DD) {
      var ED, aD;
      let {
        offer: {
          games: mD,
          levels: kD
        },
        active: TD,
        waiting: vD,
        onSubscribed: nD,
        onNoneSold: ID
      } = DD;
      const {
        t: uD
      } = (0, sD.H)(), {
        plans: yD,
        loadFailed: SD,
        retry: CD,
        purchaseUnderWay: FD,
        subscribeHeld: jD,
        notice: VD,
        subscribePlan: eD
      } = (0, Aa.e)(uE.d), [bD, WD] = (0, cD.useState)(null), wD = 0 === (null === yD || void 0 === yD ? void 0 : yD.length) && null === VD;
      (0, cD.useEffect)((() => {
        wD && ID()
      }), [wD, ID]);
      const MD = null !== (ED = null === (aD = (0, Hy.j)(yD, bD)) || void 0 === aD ? void 0 : aD.cores) && void 0 !== ED ? ED : kD[0];
      return (0, mE.jsxs)(mE.Fragment, {
        children: [(0, mE.jsx)(oy, {
          cluster: (0, mE.jsx)(Jy, {
            count: MD
          }, MD),
          children: (0, UE.L)(MD)
        }), (0, mE.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [SD && (0, mE.jsx)(Hy.g, {
            retry: CD
          }), !SD && (0, mE.jsx)(Hy.e, {
            plans: vD ? null : yD,
            loadingLevels: kD,
            OC: {
              cores: bD,
              set: WD
            },
            actionLabel: DD => uD("payments:subscribe", {
              price: DD
            }),
            busy: FD,
            paymentPending: jD,
            notice: VD,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: DD => {
              eD(DD, "memberCores").then((DD => {
                "completed" === (null === DD || void 0 === DD ? void 0 : DD.kind) && nD()
              }))
            }
          })]
        }), (0, mE.jsx)(xy, {
          games: mD,
          joinable: Ly(MD, TD)
        })]
      })
    }

    function zy(DD) {
      var ED, aD, mD;
      let {
        games: kD,
        mine: TD,
        subscription: vD,
        awaitingCores: nD,
        arrivedAt: ID,
        canJoin: uD
      } = DD;
      const {
        t: yD
      } = (0, sD.H)(), SD = (0, Aa.k)(vD), [FD, jD] = (0, cD.useState)(null), VD = null !== (ED = null === TD || void 0 === TD ? void 0 : TD.ownedCores) && void 0 !== ED ? ED : 0, eD = null !== (aD = null === TD || void 0 === TD ? void 0 : TD.freeCores) && void 0 !== aD ? aD : 0, bD = VD > 0 && null !== FD && FD > VD && null !== SD && void 0 !== SD && SD.levels.includes(FD) ? FD : null, WD = null === bD ? 0 : bD - VD, wD = null !== (mD = null === TD || void 0 === TD ? void 0 : TD.active) && void 0 !== mD ? mD : [], MD = (0, mE.jsx)(xy, {
        games: kD,
        joinable: Ly(eD + WD, wD)
      }, "games");
      return (0, mE.jsxs)(mE.Fragment, {
        children: [(0, mE.jsxs)(oy, {
          burstFrom: ID,
          cluster: (0, mE.jsx)(Jy, {
            count: null !== bD && void 0 !== bD ? bD : Math.max(VD, 1),
            lit: eD + WD
          }, `${VD}/${eD}/${bD}`),
          children: [null !== bD && (0, UE.L)(bD), null === bD && null !== TD && VD > 0 && (0, mE.jsx)(ry.c, {
            mine: TD,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === VD && nD && yD("creatorPurchase:awaitingCores")]
        }), uD && MD, (0, mE.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== SD && (0, mE.jsx)(Qy.d, {
            upgrading: SD,
            quiet: uD,
            OC: {
              cores: FD,
              set: jD
            }
          }), (0, mE.jsx)(gD.i, {
            className: "StoreMemberCoresMine",
            to: Na.e,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: CD.c,
            children: yD("memberCores:title")
          })]
        }), !uD && MD]
      })
    }
    const fy = (0, cD.memo)((function(DD) {
      var ED, aD, mD, TD;
      let {
        offer: vD,
        onNoneSold: nD
      } = DD;
      const {
        t: ID
      } = (0, sD.H)(), uD = (0, cD.useRef)(null);
      (0, Sy.b)(uD);
      const {
        data: yD,
        failed: SD
      } = (0, wa.h)(), CD = function(DD) {
        const [ED, aD] = (0, cD.useState)(null), mD = (0, cD.useRef)(null);
        return (0, cD.useEffect)((() => {
          null === DD ? aD(null) : null !== mD.current && DD > mD.current && aD(performance.now()), mD.current = DD
        }), [DD]), ED
      }(null === yD ? null : yD.ownedCores), FD = (0, pE.i)(Ma.k, !0), {
        userContext: jD
      } = (0, kD.d)(), VD = (0, cD.useRef)(jD.whamm);
      VD.current = jD.whamm;
      const [eD, bD] = (0, cD.useState)(void 0), WD = eD === jD.whamm;
      (0, Ky.e)({
        waiting: WD,
        store: wa.d,
        data: yD,
        arrived: DD => {
          var ED;
          return (null !== (ED = null === DD || void 0 === DD ? void 0 : DD.ownedCores) && void 0 !== ED ? ED : 0) > 0
        },
        onArrived: () => {
          bD(void 0)
        },
        onGaveUp: () => {
          bD(void 0)
        }
      });
      const wD = (null !== (ED = null === yD || void 0 === yD ? void 0 : yD.ownedCores) && void 0 !== ED ? ED : 0) > 0 || null !== FD.subscription || WD,
        MD = vD.games.some(Ly(null !== (aD = null === yD || void 0 === yD ? void 0 : yD.freeCores) && void 0 !== aD ? aD : 0, null !== (mD = null === yD || void 0 === yD ? void 0 : yD.active) && void 0 !== mD ? mD : []));
      return (0, mE.jsxs)(Ca.c, {
        ref: uD,
        level: 3,
        size: "medium",
        surface: "content",
        className: ya()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: MD
        }),
        "data-store-item": "memberCores",
        children: [(0, mE.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, mE.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, mE.jsx)(ZD.e, {
              name: "gamepad"
            }), ID("memberCores:stepJoin")]
          }), (0, mE.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, mE.jsx)(ZD.e, {
              name: "star"
            }), ID("memberCores:stepPerks")]
          })]
        }), !wD && (0, mE.jsx)(iy, {
          offer: vD,
          active: null !== (TD = null === yD || void 0 === yD ? void 0 : yD.active) && void 0 !== TD ? TD : [],
          waiting: !FD.loaded && !FD.loadFailed || null === yD && !SD,
          onSubscribed: () => {
            bD(VD.current), FD.reload()
          },
          onNoneSold: nD
        }), wD && (0, mE.jsx)(zy, {
          games: vD.games,
          mine: yD,
          subscription: FD,
          awaitingCores: WD,
          arrivedAt: CD,
          canJoin: MD
        })]
      })
    }));
    var ly = aD(40174),
      hy = aD(4887),
      Yy = aD(40181),
      Uy = aD(4862),
      py = aD(4869);

    function gy() {
      (0, py.i)(), Ja()
    }

    function Zy() {
      const {
        t: DD
      } = (0, sD.H)();
      return (0, mE.jsxs)(Ca.c, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, mE.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, mE.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: Yy.g,
            alt: "",
            draggable: !1
          }), (0, mE.jsx)(ZD.e, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, mE.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: DD("giftCard:subline")
        }), (0, mE.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, mE.jsxs)(gD.m, {
            className: "GiftCardStoreTileBuy",
            onClick: Uy.c,
            ariaLabel: DD("giftCard:storeTileBuyLabel"),
            children: [DD("general:buy"), " ", (0, mE.jsx)(ZD.e, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, mE.jsx)(gD.Y, {
            className: "GiftCardStoreTileRedeem",
            onClick: gy,
            children: DD("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var Oy = aD(4075);

    function dy() {
      const {
        t: DD
      } = (0, sD.H)(), ED = (0, Ka.l)(), [aD, mD] = (0, cD.useState)(!1), kD = (0, cD.useCallback)((() => {
        mD(!0)
      }), []);
      return null === ED || aD ? null : (0, mE.jsxs)(mE.Fragment, {
        children: [(0, mE.jsx)(ly.e, {
          title: DD("memberCores:planName")
        }), (0, mE.jsx)(fy, {
          offer: ED,
          onNoneSold: kD
        })]
      })
    }

    function DS(DD) {
      let {
        mountAtOnce: ED,
        children: aD
      } = DD;
      const mD = (0, cD.useRef)(null),
        [kD, TD] = (0, cD.useState)(ED),
        vD = (0, YT.d)();
      return (0, cD.useLayoutEffect)((() => {
        const DD = mD.current;
        DD && DD.getBoundingClientRect().top < DD.parentElement.getBoundingClientRect().bottom && TD(!0)
      }), []), kD || vD ? (0, mE.jsx)(mE.Fragment, {
        children: aD
      }) : (0, mE.jsx)("div", {
        ref: mD
      })
    }

    function ES(DD) {
      const [ED, aD] = (0, cD.useState)(null), [mD, kD] = (0, cD.useState)(DD.hidden);
      mD !== DD.hidden && (kD(DD.hidden), DD.hidden || aD(null));
      const TD = (0, YT.d)(),
        vD = (0, cD.useRef)(!1);
      return (TD || DD.mountAtOnce || DD.hidden) && (vD.current = !0), vD.current ? (0, mE.jsx)(my.e.Provider, {
        value: DD.hidden,
        children: (0, mE.jsx)(kS, {
          ...DD,
          livePack: ED,
          setLivePack: aD
        })
      }) : (0, mE.jsx)(cS, {
        layout: DD.layout,
        portrait: DD.portrait,
        bundlesShown: null === DD.bundleGift || !(0, nD.isMobileApp)(),
        dailyDrop: !!DD.dailyDropTile,
        dealBanner: DD.dealBanner ? DD.dealPackCount : 0
      })
    }

    function aS(DD) {
      let {
        count: ED,
        className: aD
      } = DD;
      return (0, mE.jsx)(mE.Fragment, {
        children: Array.from({
          length: ED
        }, ((DD, ED) => (0, mE.jsx)("div", {
          className: ya()("StoreSkeletonBlock", aD)
        }, ED)))
      })
    }

    function cS(DD) {
      let {
        layout: ED,
        portrait: aD,
        bundlesShown: cD,
        dailyDrop: mD,
        dealBanner: kD
      } = DD;
      const {
        t: TD
      } = (0, sD.H)(), {
        packTiles: vD,
        featuredTiles: nD,
        otherCharacterTiles: ID,
        featuredBand: uD,
        rankHalf: yD
      } = mS(ED, aD), SD = cD ? (0, Oy.b)().length : 0, CD = null !== ED.superRank && (0, mE.jsx)("div", {
        className: ya()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, GE.s)(Date.now()).look,
          StoreSkeletonRankHalf: yD,
          StoreSkeletonRankEnding: !yD && ED.superRank.urgent && (0, Ea.subscriptionsSold)()
        })
      }), FD = (0, mE.jsx)(aS, {
        count: kD > 0 ? 1 : 0,
        className: ya()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: kD > 1
        })
      }), jD = (0, mE.jsx)(aS, {
        count: SD,
        className: "StoreSkeletonBundle"
      });
      return (0, mE.jsxs)(mE.Fragment, {
        children: [(SD > 0 || mD || kD > 0) && (0, mE.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!mD && FD, (SD > 0 || mD) && (0, mE.jsxs)("div", {
            className: ya()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === SD
            }),
            children: [mD && (0, mE.jsx)(aS, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), mD && kD > 0 && (0, mE.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: FD
            }), SD > 0 && (0, mE.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: jD
            })]
          })]
        }), CD && !yD && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)(ly.e, {
            title: TD("store:rank")
          }), CD]
        }), uD && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)(ly.e, {
            title: TD("store:featured")
          }), (0, mE.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, mE.jsxs)("div", {
              className: ya()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: yD
              }),
              style: {
                "--featuredCount": nD.length
              },
              children: [yD && CD, (0, mE.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, mE.jsx)(aS, {
                  count: nD.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), vD.length > 0 && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)(ly.e, {
            title: TD("store:bundles")
          }), (0, mE.jsx)("div", {
            className: "StorePackGrid",
            children: (0, mE.jsx)(aS, {
              count: vD.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, mE.jsx)(ly.e, {
          title: TD("store:characters")
        }), (0, mE.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, mE.jsx)(aS, {
            count: ID.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function mS(DD, ED) {
      const aD = DD.packs.filter((DD => void 0 === (0, wu.f)(DD.pack) && !(0, wu.i)(DD.pack))),
        cD = DD.packs.filter((DD => void 0 !== (0, wu.f)(DD.pack))),
        mD = DD.packs.filter((DD => (0, wu.i)(DD.pack))),
        {
          featured: kD,
          rest: TD
        } = ty ? function(DD, ED) {
          const aD = new Map(DD.map((DD => [DD.pack, DD]))),
            cD = DD => DD.flatMap((DD => {
              const ED = aD.get(DD);
              return ED ? [ED] : []
            })),
            mD = cD(Ay),
            kD = ED ? mD.slice(0, mD.length - mD.length % 2) : mD,
            TD = new Set([...Ay, ...Py]),
            vD = DD.filter((DD => !TD.has(DD.pack)));
          return {
            featured: kD,
            rest: [...mD.slice(kD.length), ...cD(Py), ...vD]
          }
        }(cD, ED) : {
          featured: [],
          rest: cD
        },
        vD = kD.length > 0;
      return {
        packTiles: aD,
        itemTiles: mD,
        featuredTiles: kD,
        otherCharacterTiles: TD,
        featuredBand: vD,
        rankHalf: vD && null !== DD.superRank && "hyper" === (0, GE.s)(Date.now()).look
      }
    }
    const kS = (0, cD.memo)(TS, ((DD, ED) => ED.hidden));

    function TS(DD) {
      let {
        layout: ED,
        livePack: aD,
        setLivePack: mD,
        mountAtOnce: kD,
        bundleGift: TD,
        superRankTotalDays: vD,
        busy: nD,
        highlightItem: ID,
        onOpen: uD,
        onAct: yD,
        onNeedRecipient: SD,
        dailyDropTile: CD,
        dealBanner: FD,
        rankWearer: jD,
        portrait: VD,
        memberCoresShown: eD
      } = DD;
      const {
        t: bD
      } = (0, sD.H)(), WD = (0, hy.n)(), {
        packTiles: wD,
        itemTiles: MD,
        featuredTiles: AD,
        otherCharacterTiles: PD,
        featuredBand: ND,
        rankHalf: GD
      } = mS(ED, VD);
      (0, cD.useEffect)((() => {
        !Gy && (0, Ny.e)("store_featured_v1") && (0, Ny.g)("store_featured_v1")
      }), []);
      const tD = null === aD,
        KD = null !== ED.superRank && (0, mE.jsx)(sy, {
          state: ED.superRank.state,
          urgent: ED.superRank.urgent,
          daysLeft: ED.superRankDaysLeft,
          totalDays: vD,
          recipientHasSuperRank: ED.recipientHasSuperRank,
          wearer: jD,
          live: tD,
          portrait: VD,
          half: GD,
          busy: nD,
          highlight: "superRank" === ID,
          onOpen: () => {
            uD("superRank")
          },
          onAct: () => {
            yD("superRank")
          },
          onNeedRecipient: SD
        });
      return (0, mE.jsxs)(mE.Fragment, {
        children: [(0, mE.jsx)(hu.b, {
          className: "StoreSuperGems",
          gift: TD,
          highlightSku: ID,
          leadingTile: CD,
          afterLeadingTile: FD
        }), KD && !GD && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)(ly.e, {
            title: bD("store:rank")
          }), KD]
        }), ND && (0, mE.jsxs)(mE.Fragment, {
          children: [(0, mE.jsx)(ly.e, {
            title: bD("store:featured")
          }), (0, mE.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, mE.jsxs)("div", {
              className: ya()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: GD
              }),
              style: {
                "--featuredCount": AD.length
              },
              children: [GD && KD, (0, mE.jsx)(My, {
                tiles: AD,
                busy: nD,
                highlightItem: ID,
                onOpen: uD,
                onAct: yD,
                onNeedRecipient: SD,
                livePack: aD,
                setLivePack: mD
              })]
            })
          })]
        }), (0, mE.jsxs)(DS, {
          mountAtOnce: kD,
          children: [wD.length > 0 && (0, mE.jsxs)(mE.Fragment, {
            children: [(0, mE.jsx)(ly.e, {
              title: bD("store:bundles")
            }), (0, mE.jsx)("div", {
              className: "StorePackGrid",
              children: wD.map((DD => (0, mE.jsx)(lu.b, {
                pack: DD.pack,
                state: DD.state,
                busy: nD,
                onOpen: () => {
                  uD(DD.pack)
                },
                onAct: () => {
                  yD(DD.pack)
                },
                onNeedRecipient: SD
              }, DD.pack)))
            })]
          }), (0, mE.jsxs)(DS, {
            mountAtOnce: kD,
            children: [(0, mE.jsx)(ly.e, {
              title: bD("store:characters")
            }), (0, mE.jsx)(My, {
              tiles: PD,
              busy: nD,
              highlightItem: ID,
              onOpen: uD,
              onAct: yD,
              onNeedRecipient: SD,
              livePack: aD,
              setLivePack: mD
            }), MD.length > 0 && (0, mE.jsxs)(mE.Fragment, {
              children: [(0, mE.jsx)(ly.e, {
                title: bD("store:premiumItems")
              }), (0, mE.jsx)(My, {
                tiles: MD,
                busy: nD,
                highlightItem: ID,
                onOpen: uD,
                onAct: yD,
                onNeedRecipient: SD,
                livePack: aD,
                setLivePack: mD
              })]
            }), WD && (0, mE.jsxs)(mE.Fragment, {
              children: [(0, mE.jsx)(ly.e, {
                title: bD("giftCard:storeTileTitle")
              }), (0, mE.jsx)(Zy, {})]
            }), eD && (0, mE.jsx)(dy, {})]
          })]
        })]
      })
    }
    var vS = aD(39718),
      nS = aD(4865);

    function sS(DD) {
      let {
        giftName: ED,
        onChooseRecipient: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return ED ? (0, mE.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: cD("store:giftFor", {
          name: ED
        }),
        children: [Hu.e, " ", cD("store:giftFor", {
          name: ED
        })]
      }) : (0, mE.jsxs)("div", {
        ...(0, gD.cb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: aD,
        children: [Hu.e, " ", cD("store:chooseRecipient")]
      })
    }

    function IS(DD) {
      return (0, tE.c)(Date.now()) ? (0, mE.jsx)(yS, {
        ...DD
      }) : (0, mE.jsx)(uS, {
        ...DD
      })
    }

    function uS(DD) {
      let {
        state: ED,
        wearer: aD,
        mode: cD,
        giftName: mD,
        busy: kD,
        highlight: TD,
        purchaseError: vD,
        onBack: nD,
        onChooseRecipient: ID,
        onAct: uD
      } = DD;
      const {
        t: yD
      } = (0, sD.H)(), SD = na("gift" !== cD);
      return (0, mE.jsx)(cy, {
        tierId: NE.q.id,
        wearer: aD,
        onBack: nD,
        recipient: "gift" === cD && (0, mE.jsx)(sS, {
          giftName: mD,
          onChooseRecipient: ID
        }),
        cta: (0, mE.jsx)(lu.h, {
          state: ED,
          item: "superRank",
          price: (0, GE.t)(Date.now()).price,
          busy: kD,
          highlight: TD,
          onAct: uD,
          onNeedRecipient: ID
        }),
        afterCta: (0, mE.jsxs)(mE.Fragment, {
          children: [SD && (0, mE.jsx)("span", {
            className: "StoreTileNote",
            children: SD.text
          }), (null === SD || void 0 === SD ? void 0 : SD.manageUrl) && (0, mE.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: SD.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: DD => {
              (0, nS.g)(DD, SD.manageUrl)
            },
            children: yD("payments:manageSubscription")
          }), vD && (0, mE.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: yD(vD)
          })]
        })
      })
    }

    function yS(DD) {
      let {
        state: ED,
        daysLeft: aD,
        wearer: mD,
        mode: kD,
        giftName: TD,
        busy: vD,
        highlight: nD,
        purchaseError: ID,
        onBack: uD,
        onChooseRecipient: yD,
        onAct: SD
      } = DD;
      const {
        t: CD
      } = (0, sD.H)(), FD = Date.now(), jD = "gift" !== kD, VD = jD && "subscribed" === ED, eD = jD && !VD && "pending" !== ED && (0, Ea.subscriptionsSold)(), [bD, WD] = (0, cD.useState)(!0);
      return (0, mE.jsx)(cy, {
        tierId: NE.f.id,
        wearer: mD,
        onBack: uD,
        recipient: !jD && (0, mE.jsx)(sS, {
          giftName: TD,
          onChooseRecipient: yD
        }),
        cta: (0, mE.jsxs)(mE.Fragment, {
          children: ["recharge" === ED && aD > 0 && (0, mE.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: vy(CD, aD)
          }), eD && (0, mE.jsx)(Ia.b, {
            onOfferedChange: WD,
            prefetch: !0,
            advertisesPass: !0
          }), jD && (0, mE.jsx)(ZE, {}), !VD && (0, Yu.d)(NE.f.id, FD) && (0, mE.jsx)(lu.h, {
            state: ED,
            item: "superRank",
            price: (0, GE.t)(FD).price,
            busy: vD,
            highlight: nD,
            quiet: eD && bD,
            onAct: SD,
            onNeedRecipient: yD
          })]
        }),
        afterCta: ID && (0, mE.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: CD(ID)
        })
      })
    }
    var SS = aD(5748);
    var CS = aD(5385);

    function FS(DD) {
      let {
        state: ED,
        view: aD,
        claiming: mD,
        onOpen: kD
      } = DD;
      const {
        t: TD
      } = (0, sD.H)(), vD = (0, cD.useRef)(null), nD = "ready" === aD.kind;
      return (0, Sy.b)(vD, nD), (0, mE.jsxs)(Ca.c, {
        level: 3,
        ref: vD,
        className: ya()("DailyDropTile", {
          DailyDropTileReady: nD
        }),
        children: [nD && (0, mE.jsx)(Iv.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, mE.jsx)("div", {
          className: "DailyDropTileTitle",
          children: TD("dailyDrop:name")
        }), (0, mE.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, mE.jsx)(CS.b, {
            className: "DailyDropTileBlock"
          }), (0, mE.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, mE.jsx)("span", {
              children: TD("dailyDrop:basicItems")
            }), " ", (0, mE.jsx)("span", {
              children: TD("dailyDrop:collected", {
                count: ED.collected.length,
                total: ED.total
              })
            })]
          })]
        }), "ready" === aD.kind && (0, mE.jsx)(gD.m, {
          className: "DailyDropTileOpen",
          onClick: kD,
          loading: mD,
          children: TD("dailyDrop:open")
        }), "waiting" === aD.kind && (0, mE.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: TD("dailyDrop:nextIn", {
            count: aD.hours
          })
        })]
      })
    }
    var jS = aD(3777);
    const VS = Math.PI / 180;

    function eS(DD) {
      return DD / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function bS(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const cD = (DD / (2 * Math.PI / aD) % aD + aD) % aD;
      let mD = null,
        kD = 1 / 0;
      for (let TD = 0; TD < aD; TD++) {
        if (!ED[TD]) continue;
        const DD = Math.abs(TD - cD),
          vD = Math.min(DD, aD - DD);
        vD < kD && (mD = TD, kD = vD)
      }
      return mD
    }

    function WS(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const cD = bS(DD, ED, aD);
      if (null === cD) return DD;
      const mD = eS(cD, aD) - DD;
      return DD + mD - 2 * Math.PI * Math.round(mD / (2 * Math.PI))
    }
    const wS = 32;

    function MS(DD) {
      if (0 === DD.width || 0 === DD.height) return !0;
      const ED = document.createElement("canvas");
      ED.width = wS, ED.height = wS;
      const aD = ED.getContext("2d", {
        willReadFrequently: !0
      });
      if (!aD) return !0;
      aD.drawImage(DD, 0, 0, wS, wS);
      const {
        data: cD
      } = aD.getImageData(0, 0, wS, wS);
      for (let mD = 3; mD < cD.length; mD += 4)
        if (cD[mD] > 0) return !1;
      return !0
    }

    function AS(DD) {
      DD.width = 0, DD.height = 0
    }

    function PS() {
      return "hidden" === document.visibilityState
    }
    async function NS(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (PS() ? new Promise((DD => {
          const ED = () => {
            PS() || (document.removeEventListener("visibilitychange", ED), DD())
          };
          document.addEventListener("visibilitychange", ED)
        })) : Promise.resolve());
        const aD = Math.min(ED(), 1e3);
        if (aD <= 0) return null;
        const cD = await DD.captureFrame(aD);
        if (null !== cD || !PS()) return null !== cD && MS(cD) ? (AS(cD), null) : cD
      }
    }
    async function GS(DD, ED) {
      const aD = performance.now();
      let cD = 0,
        mD = PS() ? aD : null;
      const kD = () => {
          PS() ? mD ??= performance.now() : null !== mD && (cD += performance.now() - mD, mD = null)
        },
        TD = () => {
          const DD = performance.now();
          return 3e3 - (DD - aD - cD - (null === mD ? 0 : DD - mD))
        };
      document.addEventListener("visibilitychange", kD);
      try {
        let aD = await NS(DD);
        for (; null === aD && ED() && TD() > 0;) aD = await NS(DD, TD);
        return aD
      } finally {
        document.removeEventListener("visibilitychange", kD)
      }
    }

    function tS(DD) {
      let {
        cosmetics: ED
      } = DD;
      return (0, mE.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, mE.jsx)(KI.e, {
          cosmetics: ED
        })
      })
    }

    function KS(DD) {
      let {
        worn: ED,
        La: aD,
        xa: mD,
        prompting: kD,
        className: TD
      } = DD;
      const {
        t: vD
      } = (0, sD.H)(), nD = (0, cD.useRef)(null), [ID, uD] = (0, cD.useState)(null), [yD, SD] = (0, cD.useState)(!1), CD = (0, cD.useMemo)((() => ({
        ...ED,
        [aD]: mD
      })), [ED, aD, mD]), FD = (0, cD.useRef)([]), jD = (0, cD.useRef)(null), VD = (0, cD.useRef)(0), eD = (0, cD.useRef)(null), bD = (0, cD.useRef)(!0), WD = (0, cD.useCallback)((() => {
        const DD = jD.current,
          ED = FD.current,
          aD = bS(VD.current, ED),
          cD = null === aD ? null : ED[aD],
          mD = null === DD || void 0 === DD ? void 0 : DD.getContext("2d");
        DD && cD && mD && (DD.width === cD.width && DD.height === cD.height || (DD.width = cD.width, DD.height = cD.height), mD.clearRect(0, 0, DD.width, DD.height), mD.drawImage(cD, 0, 0))
      }), []);
      async function wD(DD, ED) {
        const aD = performance.now(),
          cD = () => nD.current === DD;
        let mD = 0;
        for (const kD of function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const ED = [],
              aD = new Set;
            for (let cD = DD / 2; cD >= 1 && Number.isInteger(cD); cD /= 2)
              for (let mD = 0; mD < DD; mD += cD) aD.has(mD) || (aD.add(mD), ED.push(mD));
            for (let cD = 0; cD < DD; cD++) aD.has(cD) || ED.push(cD);
            return ED
          }()) {
          if (!cD()) break;
          DD.turnCamera(eS(kD));
          const aD = 0 === kD ? await GS(ED, cD) : await NS(ED);
          if (!cD()) {
            null !== aD && AS(aD);
            break
          }
          if (null !== aD) FD.current[kD] = aD, mD++, 0 === kD && uD("stills");
          else if (0 === kD) break
        }
        mD > 0 && console.info(`Lucky Skin Block's Before: ${mD} stills in ${Math.round(performance.now()-aD)} ms`)
      }

      function MD(DD) {
        var ED, aD;
        (null === (ED = eD.current) || void 0 === ED ? void 0 : ED.pointerId) === DD.pointerId && (eD.current = null, bD.current || (VD.current = WS(VD.current, FD.current), WD(), null === (aD = nD.current) || void 0 === aD || aD.turnCamera(VD.current)))
      }(0, cD.useEffect)((() => {
        "stills" === ID && WD()
      }), [ID, WD]), (0, cD.useEffect)((() => () => {
        for (const DD of FD.current) DD && AS(DD);
        FD.current = []
      }), []);
      const AD = kD,
        PD = AD ? {
          onPointerDown: DD => {
            null === eD.current && (DD.currentTarget.setPointerCapture(DD.pointerId), eD.current = {
              pointerId: DD.pointerId,
              startX: DD.clientX,
              startTurn: VD.current
            })
          },
          onPointerMove: DD => {
            const ED = eD.current;
            var aD;
            null !== ED && ED.pointerId === DD.pointerId && (VD.current = ED.startTurn - (DD.clientX - ED.startX) * VS, WD(), bD.current || null === (aD = nD.current) || void 0 === aD || aD.turnCamera(VD.current))
          },
          onPointerUp: MD,
          onPointerCancel: MD
        } : {};
      return (0, mE.jsxs)("div", {
        className: ya()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: AD
        }, TD),
        children: [(0, mE.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, mE.jsxs)(Ca.c, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...PD,
            children: ["stills" === ID && (0, mE.jsx)("canvas", {
              ref: jD,
              className: "DailyDropRevealBeforeStill"
            }), "head" === ID && (0, mE.jsx)(tS, {
              cosmetics: ED
            }), null === ID && (0, mE.jsx)(LT.f, {
              outfit: ED
            })]
          }), (0, mE.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: vD("dailyDrop:before")
          })]
        }), (0, mE.jsx)(ZD.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, mE.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, mE.jsxs)(Ca.c, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, mE.jsx)("div", {
              className: ya()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: yD
              }),
              children: (0, mE.jsx)(tI.d, {
                ref: nD,
                loadingCover: !1,
                onReady: () => {
                  var DD, aD;
                  null === (DD = nD.current) || void 0 === DD || DD.resetCamera(), null === (aD = nD.current) || void 0 === aD || aD.setAllCosmetics(ED)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const DD = nD.current;
                      if (!DD) return;
                      const ED = DD.getDevTools();
                      try {
                        ED && await wD(DD, ED)
                      } catch (kD) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", kD)
                      } finally {
                        bD.current = !1
                      }
                      if (nD.current !== DD) return;
                      FD.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Gc.m)("daily_drop.before_head", "no_front_still"), uD("head")), null === eD.current && (VD.current = WS(VD.current, FD.current)), DD.turnCamera(VD.current), WD(), DD.updateCosmetic(aD, mD);
                      const cD = new Promise((DD => {
                        setTimeout(DD, 1e4)
                      }));
                      await Promise.race([DD.ensureReadyForCapture(aD), cD]).catch((DD => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", DD)
                      })), nD.current === DD && SD(!0)
                    }()
                  }))
                }
              })
            }), !yD && (0, mE.jsx)(LT.f, {
              outfit: CD
            }), (0, mE.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...PD
            })]
          }), (0, mE.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: vD("dailyDrop:after")
          })]
        })]
      })
    }
    const HS = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      QS = {
        opening: 900,
        shrinking: 700
      };

    function rS(DD) {
      let {
        drop: ED,
        onClose: aD
      } = DD;
      const {
        t: mD
      } = (0, sD.H)(), {
        userContext: TD
      } = (0, kD.d)(), {
        state: vD,
        view: nD
      } = (0, Gc.t)(), [ID, uD] = (0, cD.useState)("closed"), [yD] = (0, cD.useState)((() => ({
        ...TD.getPlayerCosmetics()
      }))), [FD] = (0, cD.useState)((() => (0, Gc.h)(ED, yD))), [jD, eD] = (0, cD.useState)(!1), [bD, WD] = (0, cD.useState)(!1), [wD] = (0, cD.useState)((() => null === vD ? Promise.resolve(null) : Qc(vD))), [MD, AD] = (0, cD.useState)(null), ND = (0, fa.e)(), {
        gameState: GD
      } = (0, SD.n)(["gameState"]);
      async function tD() {
        const DD = await wD;
        ND.current && (null === DD ? (aD(), async function(DD) {
          let ED = null;
          try {
            const aD = await Hc();
            null === DD || DD.remindersOn || null !== PD.h.getItem(aD) || (ED = aD)
          } catch (cD) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", cD)
          }
          if (null === ED) return void await (0, tc.j)("dailyDrop");
          const aD = ED;
          await (0, tc.j)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              PD.h.setItem(aD, !0), qc(null)
            }
          })
        }(vD)) : ((0, tc.f)(), AD(DD), uD("remind")))
      }

      function KD(DD) {
        null !== MD && function(DD, ED) {
          PD.h.setItem(DD.askedKey, !0), (0, Ac.m)(), (0, Gc.m)("daily_drop.remind", ED ? "yes" : "no"), ED && qc(DD.requester)
        }(MD, DD), aD()
      }(0, cD.useEffect)((() => {
        (0, Gc.m)("daily_drop.reveal_step", ID)
      }), [ID]), (0, cD.useEffect)((() => {
        const DD = QS[ID];
        if (void 0 === DD) return;
        const ED = setTimeout((() => {
          uD(HS[ID])
        }), DD);
        return () => {
          clearTimeout(ED)
        }
      }), [ID]);
      const HD = mD(`dailyDrop:kind_${FD.La}`),
        QD = vD && mD("dailyDrop:collected", {
          count: vD.collected.length,
          total: vD.total
        }),
        rD = "revealed" === ID || "shrinking" === ID,
        qD = "equip" !== ID && "remind" !== ID;
      return (0, mE.jsx)(Dv.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === ID ? () => {
          KD(!1)
        } : aD,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, mE.jsxs)(Ca.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: ya()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === ID,
            DailyDropRevealShrinking: "shrinking" === ID,
            DailyDropRevealFiguresShown: "shrinking" === ID || "equip" === ID || "remind" === ID
          }),
          children: [(0, mE.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, mE.jsx)(KS, {
              className: "DailyDropRevealStageFigures",
              worn: yD,
              La: FD.La,
              xa: FD.xa,
              prompting: !qD
            }), ("closed" === ID || "opening" === ID) && (0, mE.jsx)(CS.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === ID
            }), rD && (0, mE.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, mE.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,jS.i)(FD.La,FD.xa).previewTex}.png`,
                alt: HD,
                draggable: !1
              })
            })]
          }), qD && (0, mE.jsxs)(mE.Fragment, {
            children: [(0, mE.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, mE.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: rD ? HD : mD("dailyDrop:name")
              }), "closed" === ID && (0, mE.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: mD("dailyDrop:tapToOpen")
              }), "revealed" === ID && (0, mE.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: mD("dailyDrop:tapToContinue")
              })]
            }), (0, mE.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-click-sound": "off",
              "data-pad-default-focus": !0,
              "aria-label": mD("closed" === ID ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                uD(HS[ID])
              }
            })]
          }), "equip" === ID && (0, mE.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, mE.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: HD
            }), (0, mE.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: mD("dailyDrop:equipQuestion")
            }), (0, mE.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, mE.jsx)(gD.h, {
                className: "DailyDropRevealButton",
                disabled: jD,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Gc.m)("daily_drop.not_now", ED), tD()
                },
                children: mD("dailyDrop:notNow")
              }), (0, mE.jsx)(gD.h, {
                className: "DailyDropRevealButton",
                loading: jD,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Gc.m)("daily_drop.equip", ED), eD(!0), WD(!1);
                    try {
                      await (0, Gc.e)(TD, FD.La, FD.xa)
                    } catch (DD) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", DD), eD(!1), void WD(!0)
                    }
                    await tD()
                  }()
                },
                children: mD("dailyDrop:equip")
              })]
            }), bD && (0, mE.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: mD("dailyDrop:equipFailed")
            }), !(0, SD.g)(GD) && (0, mE.jsxs)(ra.e, {
              disabled: jD,
              onClick: () => {
                var DD;
                (0, Gc.m)("daily_drop.customise", ED), DD = FD.La, (0, iT.i)(), fc.l.Ou(ZT, DD), CD.f.openPage(VD.p.CUSTOMISATION), aD()
              },
              children: [mD("dailyDrop:customise"), " ", (0, mE.jsx)(ZD.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), QD && (0, mE.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [QD, "waiting" === (null === nD || void 0 === nD ? void 0 : nD.kind) && ` \xb7 ${mD("dailyDrop:nextInInline",{count:nD.hours})}`]
            })]
          }), "remind" === ID && (0, mE.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, mE.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: mD("dailyDrop:remindTitle")
            }), (0, mE.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: mD("dailyDrop:remindSubtitle")
            }), (0, mE.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, mE.jsx)(gD.h, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  KD(!1)
                },
                children: mD("dailyDrop:remindNo")
              }), (0, mE.jsx)(gD.m, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  KD(!0)
                },
                children: mD("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var qS = aD(6165);

    function BS(DD, ED) {
      const {
        t: aD
      } = (0, sD.H)(), mD = gI((0, Gc.t)().view), kD = function(DD, ED, aD) {
        const {
          state: mD,
          view: kD
        } = (0, Gc.t)(), [TD, vD] = (0, cD.useState)(!1), [nD, sD] = (0, cD.useState)(!1), [ID, uD] = (0, cD.useState)(null), yD = (0, cD.useRef)(null), SD = (0, cD.useRef)(!1), FD = ED && "ready" === (null === kD || void 0 === kD ? void 0 : kD.kind);
        (0, cD.useEffect)((() => {
          DD ? FD && !SD.current && (SD.current = !0, (0, Gc.m)("daily_drop.shown", "tile")) : SD.current = !1
        }), [DD, FD]), (0, cD.useEffect)((() => {
          DD || (wD(), sD(!1))
        }), [DD]);
        const jD = (0, cD.useRef)(!1),
          eD = null !== ID;
        (0, cD.useEffect)((() => {
          DD && !1 === aD ? jD.current ? CD.f.closePage(VD.p.COSMETIC_SHOP) : eD || CD.f.openPage(VD.p.CUSTOMISATION) : jD.current = DD && null === aD
        }), [DD, aD, eD]);
        const bD = (0, cD.useRef)(!1),
          WD = (0, cD.useRef)(DD);

        function wD() {
          null !== yD.current && (yD.current = null, uD(null))
        }
        return WD.current = DD, {
          state: mD,
          view: kD,
          claiming: TD,
          claimFailed: nD,
          reveal: ID,
          open: async function() {
            if (!bD.current) {
              bD.current = !0, vD(!0), sD(!1);
              try {
                const {
                  state: DD,
                  drop: ED
                } = await (0, Gc.b)();
                if (null === DD || null === ED) return;
                if (!WD.current) return;
                (0, Gc.m)("daily_drop.open", ED), yD.current = {
                  state: DD,
                  drop: ED
                }, uD(yD.current)
              } catch (DD) {
                console.error("Failed to claim the Lucky Skin Block", DD), WD.current && sD(!0)
              } finally {
                bD.current = !1, vD(!1)
              }
            }
          },
          closeReveal: wD
        }
      }(DD, ED, mD), TD = null !== kD.view || null !== kD.reveal;
      return {
        shown: TD || null !== mD ? TD : null,
        tile: kD.state && kD.view && (0, mE.jsx)(FS, {
          state: kD.state,
          view: kD.view,
          claiming: kD.claiming,
          onOpen: kD.open
        }),
        claimFailed: kD.claimFailed && (0, mE.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: aD("dailyDrop:claimFailed")
        }),
        reveal: kD.reveal && (0, mE.jsx)(rS, {
          drop: kD.reveal.drop,
          onClose: kD.closeReveal
        })
      }
    }

    function JS(DD) {
      let {
        show: ED
      } = DD;
      const aD = BS(ED, ED);
      return (0, dE.J)(ED && !0 === aD.shown, (0, dE.N)(), (DD => {
        (0, Gc.m)("daily_drop.store_only_open", DD)
      })), ED && !1 !== aD.shown ? null === aD.shown ? (0, mE.jsx)(OD.d, {}) : (0, mE.jsx)(pD.e, {
        className: "Store",
        children: (0, mE.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [aD.claimFailed, aD.tile && (0, mE.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [aD.tile, (0, mE.jsx)(qS.d, {})]
          }), aD.reveal]
        })
      }) : null
    }
    var RS = aD(2189),
      XS = aD(6216),
      oS = aD(7544),
      LS = aD(1642);

    function xS(DD) {
      let {
        close: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), [mD, kD] = (0, cD.useState)(!1), TD = (vD = window.location.origin, nD = aD("giftCard:heading"), {
        link: `${vD}${RS.g}`,
        text: nD
      });
      var vD, nD;
      return (0, mE.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, mE.jsx)(LS.e, {
          children: aD("giftCardExitPrompt:title")
        }), (0, mE.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: aD("giftCardExitPrompt:text")
        }), (0, mE.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, mE.jsxs)(gD.m, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, Uy.c)(), ED()
            },
            children: [aD("giftCardExitPrompt:view"), " ", (0, mE.jsx)(ZD.e, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, mE.jsx)(XS.c, {
            getLink: () => TD.link,
            shareText: TD.text,
            label: DD => DD ? (0, mE.jsxs)(mE.Fragment, {
              children: [(0, mE.jsx)(ZD.e, {
                name: "up-from-bracket"
              }), " ", aD("giftCardExitPrompt:share")]
            }) : (0, mE.jsxs)(mE.Fragment, {
              children: [(0, mE.jsx)(ZD.e, {
                name: "copy"
              }), " ", aD("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, mE.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, mE.jsx)(oS.d, {
            checked: mD,
            onChange: DD => {
              var ED;
              ED = DD.target.checked, kD(ED), (0, py.n)(ED)
            }
          }), aD("giftCardExitPrompt:neverAgain")]
        }), (0, mE.jsx)(gD.R, {
          className: "GiftCardExitPromptCancel",
          onClick: ED,
          children: aD("general:cancel")
        })]
      })
    }

    function iS(DD) {
      const ED = (0, hy.n)(),
        aD = (0, cD.useRef)(null);
      (0, cD.useEffect)((() => {
        if (DD) return void(aD.current = (0, py.f)());
        const cD = aD.current;
        if (null === cD) return;
        aD.current = null;
        const mD = () => {
            var DD, ED;
            return "pause" === (null !== (DD = null === (ED = (0, FD.O)(SD.d.get("menuStack"))) || void 0 === ED ? void 0 : ED.kind) && void 0 !== DD ? DD : "pause")
          },
          kD = () => (0, SD.g)(SD.d.get("gameState")),
          TD = (0, py.q)(Date.now());
        (0, py.e)({
          giftCardsInStore: ED,
          menuClosed: mD(),
          inGame: kD(),
          idleVisit: (0, py.t)(cD) && "giftCardRedeem" !== (0, dE.h)(),
          ...(0, py.j)(),
          today: TD
        }) && function(DD) {
          if (!(0, Iy.g)(window.location.pathname)) return void DD();
          let ED = 0;
          const aD = () => {
            ED++, (0, Iy.g)(window.location.pathname) && ED < 60 ? requestAnimationFrame(aD) : ((0, Iy.g)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(DD))
          };
          requestAnimationFrame(aD)
        }((() => {
          mD() && !kD() && (0, py.j)().lastShownDay !== TD && ((0, py.p)(TD), rE.NotificationProvider.showCustomPopup({
            body: DD => (0, mE.jsx)(xS, {
              close: DD
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [DD])
    }
    var zS = aD(5397),
      fS = aD(5847),
      lS = aD(40216),
      hS = aD(40225);

    function YS(DD) {
      let {
        view: ED,
        highlight: aD,
        scrollSignal: mD,
        onScrolledIntoView: kD
      } = DD;
      const {
        t: TD
      } = (0, sD.H)(), {
        purchaseUnderWay: vD,
        notice: nD,
        needsLogin: ID,
        buyPack: uD
      } = (0, hS.e)("banner");
      (0, zS.J)(ED.arm, "banner");
      const yD = (0, cD.useRef)(null);
      return (0, cD.useEffect)((() => {
        var DD;
        mD > 0 && (null === (DD = yD.current) || void 0 === DD || DD.scrollIntoView({
          block: "nearest"
        }), kD())
      }), [mD]), (0, mE.jsxs)(Ca.c, {
        level: 3,
        size: "medium",
        ref: yD,
        className: "NewPlayerDealBanner",
        children: [(0, mE.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, mE.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: TD("newPlayerDeal:title")
          }), (0, mE.jsx)(lS.d, {
            endsAt: ED.endsAt
          })]
        }), (0, mE.jsx)(lS.e, {
          view: ED,
          needsLogin: ID,
          busy: vD,
          highlight: aD,
          onBuy: DD => {
            uD(ED, DD)
          }
        }), (0, mE.jsx)(fS.e, {
          notice: nD,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    aD(40218);
    var US = aD(5404);

    function pS(DD) {
      let {
        wallet: ED,
        close: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return (0, mE.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, mE.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, mE.jsx)("span", {
            children: cD("newPlayerDeal:giftable")
          }), (0, mE.jsx)(ta.f, {
            amount: (0, qE.getGiftableBalance)(ED)
          }), (0, mE.jsx)("span", {
            children: cD("newPlayerDeal:ungiftable")
          }), (0, mE.jsx)(ta.f, {
            amount: ED.ungiftable
          })]
        }), (0, mE.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: cD("newPlayerDeal:ungiftableWhy")
        }), (0, mE.jsx)(gD.m, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: aD,
          children: cD("general:ok")
        })]
      })
    }

    function gS(DD) {
      rE.NotificationProvider.showCustomPopup({
        body: ED => (0, mE.jsx)(pS, {
          wallet: DD,
          close: ED
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const ZS = {
        kind: "board"
      },
      OS = {
        display: "none"
      };
    let dS = !1;

    function DC(DD) {
      let {
        show: ED,
        onHomepage: aD,
        onPackPage: mD
      } = DD;
      const {
        userContext: TD
      } = (0, kD.d)(), vD = (0, CD.j)();
      Xu(ED && vD && aD, mD), (0, cD.useEffect)((() => {
        vD && (0, vS.prefetchStoreOffers)(aD)
      }), [vD, aD]), (0, cD.useEffect)((() => {
        vD && !ED && aD && (0, ou.x)()
      }), [vD, ED, aD]);
      const nD = Date.now(),
        sD = (0, Hu.r)({
          superRankDaysLeft: (0, Hu.s)(TD.superRankInfo, (0, GE.t)(nD).product.tierId, nD),
          openedThisSession: dS || ED,
          seenNewItems: (0, dE.k)()
        });
      return (0, cD.useEffect)((() => {
        (0, dE.F)(sD)
      }), [sD]), null
    }(0, dE.B)(vS.prefetchStoreOffers);
    const EC = (0, cD.memo)((function(DD) {
      var ED, aD;
      let {
        show: mD
      } = DD;
      const {
        t: TD
      } = (0, sD.H)(), {
        userContext: vD
      } = (0, kD.d)(), nD = (0, Ea.usePurchasesAllowed)(), ID = vD !== nE.NULL_USER_CONTEXT, uD = (0, Qu.m)(vD, mD), [yD, CD] = (0, Wu.e)(), {
        pageTabs: FD
      } = (0, cD.useContext)(UD.m), {
        page: jD,
        urlMode: VD,
        goTo: eD
      } = (0, ru.c)(), bD = function(DD) {
        return "superRank" === DD.kind ? "superRank" : "pack" === DD.kind ? DD.pack : null
      }(jD), {
        gameState: WD
      } = (0, SD.n)(["gameState"]), wD = "landingPage" === WD;
      (0, hE.g)(mD), iS(mD);
      const MD = (0, hy.n)(),
        [AD, PD] = (0, cD.useState)(0),
        ND = (0, cD.useRef)(0),
        [GD, tD] = (0, cD.useState)(null),
        [KD, HD] = (0, cD.useState)(null),
        [QD, rD] = (0, cD.useState)(null),
        [qD, BD] = (0, cD.useState)(null),
        [RD, XD] = (0, cD.useState)(0),
        oD = (0, cD.useRef)(null),
        LD = (0, cD.useRef)(null),
        [xD, iD] = (0, cD.useState)(!1),
        zD = (0, cD.useRef)(null),
        fD = (0, cD.useRef)(null),
        lD = (0, cD.useRef)(null),
        hD = (0, cD.useRef)(null),
        YD = (0, cD.useRef)(!1),
        gD = (0, cD.useRef)(0);
      (0, cD.useEffect)((() => () => {
        gD.current++
      }), [mD, jD.kind]);
      const ZD = (0, dE.N)(),
        OD = (0, cD.useRef)(0);

      function dD() {
        PD((DD => DD + 1))
      }(0, cD.useEffect)((() => {
        if (mD) {
          if (dS = !0, (0, dE.o)(), ZD && ZD.seq !== OD.current) {
            var DD;
            OD.current = ZD.seq, "loginResume" !== ZD.source && (0, dE.H)();
            const ED = (0, dE.d)(ZD);
            VD || eD(ED), BD(null !== (DD = ZD.highlight) && void 0 !== DD ? DD : null);
            const aD = "newPlayerDeal" === ZD.source || "loginResume" === ZD.source && void 0 !== ZD.highlight && (0, zS.e)(vD).includes(ZD.highlight);
            XD((DD => aD ? DD + 1 : 0)), HD(null), "gift" === ZD.mode && ZD.giftRecipientName ? uD.choose(ZD.giftRecipientName, "prefilled") : uD.clear(), "gift" !== ZD.mode || ZD.giftRecipientName || dD()
          }
        } else XD(0)
      }), [mD, ZD]), (0, dE.J)(mD, ZD, (DD => {
        (0, JD.reportAnalyticsClick)({
          id: "store.open",
          value: DD
        })
      }));
      const DE = (0, zS.H)(),
        EE = null !== qD && null === DE && null === (0, zS.g)((0, zS.c)(vD)) && (0, zS.e)(vD).includes(qD);
      (0, cD.useEffect)((() => {
        if (!qD) return;
        const DD = setTimeout((() => {
          BD(null)
        }), EE ? 15e3 : 4e3);
        return () => {
          clearTimeout(DD)
        }
      }), [qD, EE]), (0, cD.useLayoutEffect)((() => {
        if (!mD) return lD.current = null, void(hD.current = null);
        var DD, ED;
        if (bD) return lD.current = bD, void(null === (DD = LD.current) || void 0 === DD || null === (ED = DD.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === ED || ED.focus());
        const aD = oD.current;
        if (aD && lD.current) {
          const DD = hD.current;
          null !== DD && (aD.scrollTop = DD);
          const ED = aD.querySelector(`[data-store-item="${lD.current}"]`);
          if (ED) {
            const cD = ED.getBoundingClientRect(),
              mD = aD.getBoundingClientRect();
            ED.focus({
              preventScroll: null !== DD && cD.bottom > mD.top && cD.top < mD.bottom
            })
          }
          lD.current = null
        }
      }), [bD, mD]), (0, cD.useEffect)((() => {
        HD(null)
      }), [uD.query, bD]), (0, cD.useEffect)((() => {
        if (!QD) return;
        const DD = setTimeout((() => {
          rD(null)
        }), 8e3);
        return () => {
          clearTimeout(DD)
        }
      }), [QD]);
      const aE = vD.superRankInfo,
        cE = vD.getOwnedCosmeticPacks(),
        kE = (0, Hu.n)(uD.query),
        TE = (0, Hu.f)({
          mode: kE,
          playerKnown: ID,
          superRankInfo: aE,
          soldTierId: (0, GE.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: cE,
          packs: wu.u,
          recipient: uD.recipient
        }),
        vE = vD.isLoggedIn();
      (0, cD.useEffect)((() => {
        if (!vE || !mD) return;
        const DD = (0, zS.e)(vD),
          ED = (0, dE.H)((ED => !0 !== ED.newPlayerDeal && !DD.includes(ED.item))),
          aD = ED && (0, Hu.l)(ED, wu.u);
        ED && aD && ((0, JD.reportAnalyticsClick)({
          id: "store.login_resume",
          value: ED.item
        }), (0, dE.s)(aD))
      }), [vE, mD]);
      const sE = mD && "gift" === kE,
        IE = (0, cD.useRef)(sE);
      IE.current = sE;
      const yE = "none" !== uD.recipient.status,
        SE = (0, cD.useRef)(!1);
      (0, cD.useEffect)((() => {
        sE ? yE && !SE.current && (SE.current = !0, async function(DD) {
          var ED;
          if ("gift" === (null === (ED = (0, US.k)()) || void 0 === ED ? void 0 : ED.show)) return void gS(US.e);
          const aD = await (0, qE.getPremiumCurrencyWallet)();
          null !== aD && aD.ungiftable > 0 && DD() && gS(aD)
        }((() => IE.current))) : SE.current = !1
      }), [sE, yE]);
      const CE = "self" === kE,
        FE = BS(mD, mD && CE && "board" === jD.kind),
        jE = (0, mE.jsx)(DC, {
          show: mD,
          onHomepage: wD,
          onPackPage: "pack" === jD.kind
        });
      if (!mD || !nD) return xD && iD(!1), (0, mE.jsx)(mE.Fragment, {
        children: jE
      });
      const VE = CD > yD,
        eE = VE && yD <= 700,
        bE = !eE && CD <= 420,
        WE = "gift" === kE ? (0, Hu.j)(uD.recipient) : null,
        wE = null !== GD,
        ME = "gift" === kE ? {
          name: WE,
          cosmetics: uD.recipientCosmetics,
          gift: !0
        } : {
          name: ID && vD.getPlayerName() || null,
          cosmetics: vD.getPlayerCosmetics(),
          gift: !1
        };

      function AE(DD, ED) {
        (0, JD.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${ED?"gift":"self"}:${DD}`
        }), ED && (uD.recordGift(ED.name, DD), PE(ED))
      }

      function PE(DD) {
        (0, Qu.k)({
          name: DD.name,
          cosmetics: DD.cosmetics
        }), eD(ZS), rD((ED => {
          var aD;
          return {
            name: DD.name,
            seq: (null !== (aD = null === ED || void 0 === ED ? void 0 : ED.seq) && void 0 !== aD ? aD : 0) + 1
          }
        }))
      }
      async function NE(DD) {
        var ED, aD;
        if (YD.current) return;
        HD(null), BD(null);
        const cD = "gift" === kE ? {
          name: (0, Hu.j)(uD.recipient),
          cosmetics: uD.recipientCosmetics
        } : null;
        if (cD && !cD.name) return void dD();
        const mD = "superRank" === DD ? (0, GE.t)(Date.now()).id : (0, Mu.c)(DD),
          kD = (0, dE.h)();
        YD.current = !0;
        const TD = "superRank" !== DD || (0, Pu.e)();
        if (!0 !== TD) {
          tD(DD);
          const ED = gD.current,
            aD = await TD;
          if (tD(null), !aD || gD.current !== ED) return void(YD.current = !1)
        }
        const vD = await (0, tu.g)(mD, null !== (ED = null === cD || void 0 === cD ? void 0 : cD.name) && void 0 !== ED ? ED : null, uE.h, kD);
        if (YD.current = !1, !vD) return;
        tD(DD);
        const nD = await qE.premiumCurrencyWalletStore.purchase(mD, null !== (aD = null === cD || void 0 === cD ? void 0 : cD.name) && void 0 !== aD ? aD : null, vD, kD);
        if (tD(null), nD) return nD === Au.h.rankTierNotSold && (0, hE.c)(mD), void HD(nD);
        AE(DD, cD), cD ? (0, Ku.k)(vD) : (0, SS.e)(mD)
      }
      const tE = ya()("Store", {
        StoreGift: "gift" === kE,
        StorePortrait: eE,
        StoreCompact: bE
      });
      let KE = null;
      if ("pack" === jD.kind) {
        const DD = jD.pack,
          ED = TE.packs.find((ED => ED.pack === DD)),
          aD = "error" === uD.recipient.status ? uD.recipient.error : null,
          cD = null !== KD && void 0 !== KD ? KD : aD;
        KE = (0, mE.jsx)(pD.e, {
          ref: LD,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, mE.jsx)(Gu.c, {
            pack: DD,
            onBack: () => {
              eD(ZS)
            },
            onPurchased: () => {
              AE(DD, null)
            },
            giftCta: ED && (0, mE.jsx)(lu.h, {
              state: "gift" === kE ? ED.state : "needsRecipient",
              item: DD,
              price: (HE = DD, "superRank" === HE ? (0, GE.t)(Date.now()).price : (0, Mu.g)(HE)),
              busy: wE,
              onAct: () => {
                NE(DD)
              },
              onNeedRecipient: () => {
                zD.current ? zD.current.focus() : fD.current ? fD.current.open() : (eD(ZS), dD())
              },
              highlight: qD === DD
            }),
            giftNote: cD && TD(cD),
            recipientInput: (0, mE.jsx)(fu, {
              giftRecipient: uD,
              selfName: ID ? vD.getPlayerName() : "",
              inputRef: zD,
              pickerRef: fD
            }),
            onBuyForYourself: uD.clear,
            ownedPacks: cE,
            startAsGift: "gift" === kE,
            highlightCta: qD === DD
          }, DD)
        })
      }
      var HE;
      "superRank" === jD.kind && null !== TE.superRank && (KE = (0, mE.jsx)(pD.e, {
        ref: LD,
        className: ya()(tE, "StoreDetailView"),
        clearFoot: !0,
        children: (0, mE.jsx)(IS, {
          state: TE.superRank.state,
          daysLeft: TE.superRankDaysLeft,
          wearer: ME,
          mode: kE,
          giftName: WE,
          busy: wE,
          highlight: "superRank" === qD,
          purchaseError: KD,
          onBack: () => {
            eD(ZS)
          },
          onChooseRecipient: () => {
            eD(ZS), dD()
          },
          onAct: () => {
            NE("superRank")
          }
        })
      }));
      const QE = null === KE;
      if (QE && !xD && iD(!0), !QE && !xD) return (0, mE.jsxs)(mE.Fragment, {
        children: [jE, KE]
      });
      const rE = (0, mE.jsx)(Lu.e, {
        selfName: ID ? vD.getPlayerName() : "",
        giftRecipient: uD,
        suggestionsVersion: null !== (ED = null === QD || void 0 === QD ? void 0 : QD.seq) && void 0 !== ED ? ED : 0,
        pulseSignal: QE ? AD : 0,
        focusedSignalRef: ND,
        disabled: wE || !ID,
        self: MD ? "menu" : "radio",
        onAskForName: dD
      });
      return (0, mE.jsxs)(mE.Fragment, {
        children: [jE, KE, (0, mE.jsx)(pD.e, {
          className: tE,
          style: QE ? void 0 : OS,
          children: (0, mE.jsxs)("div", {
            ref: oD,
            className: "StoreScroller",
            onScroll: DD => {
              QE && (hD.current = DD.currentTarget.scrollTop)
            },
            children: [(VE || FD) && rE, !VE && !FD && QE && (0, mE.jsx)(UD.i, {
              children: (0, mE.jsx)("div", {
                className: ya()("StoreBarControls", {
                  StoreCompact: bE
                }),
                children: rE
              })
            }), QD && (0, mE.jsxs)(Ca.c, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              "data-click-sound": "on",
              onClick: () => {
                rD(null)
              },
              children: [(0, mE.jsx)(Nu.c, {
                showSignal: QD.seq
              }), Hu.e, " ", TD("store:giftSent", {
                name: QD.name
              })]
            }, QD.seq), !QD && KD && (0, mE.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: TD(KD)
            }), CE && FE.claimFailed, (0, mE.jsx)(ES, {
              layout: TE,
              hidden: !QE,
              mountAtOnce: null !== lD.current,
              bundleGift: "gift" === kE ? {
                recipientName: WE,
                lookingUp: "pending" === uD.recipient.status,
                busy: wE,
                onNeedRecipient: dD,
                onSent: DD => {
                  (0, JD.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), PE({
                    name: DD,
                    cosmetics: uD.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, Hu.t)(aE),
              busy: wE,
              highlightItem: qD,
              onOpen: function(DD) {
                (0, JD.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: DD
                }), eD((0, dE.f)(DD))
              },
              onAct: NE,
              onNeedRecipient: dD,
              dailyDropTile: CE && FE.tile,
              rankWearer: ME,
              portrait: eE,
              memberCoresShown: "self" === kE && wD,
              dealPackCount: null !== (aD = null === DE || void 0 === DE ? void 0 : DE.packs.length) && void 0 !== aD ? aD : 0,
              dealBanner: "self" === kE && null !== DE && (0, mE.jsx)(YS, {
                view: DE,
                highlight: qD,
                scrollSignal: RD,
                onScrolledIntoView: () => {
                  XD(0)
                }
              })
            }), FE.reveal]
          })
        })]
      })
    }));
    var aC = aD(13570),
      cC = aD(6379),
      mC = aD(7200),
      kC = aD(6589);
    var TC = aD(3276),
      vC = aD(3870),
      nC = aD(1883),
      sC = aD(6195),
      IC = aD(4036),
      uC = aD(4022);

    function yC(DD) {
      let {
        children: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)();
      return (0, mE.jsxs)(IC.c, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, mE.jsx)(uC.i, {
          label: (0, mE.jsxs)(mE.Fragment, {
            children: [(0, mE.jsx)(ZD.e, {
              name: "user-group"
            }), " ", aD("socialBar:party")]
          })
        }), (0, mE.jsx)(sC.b, {}), ED]
      })
    }
    var SC = aD(6289),
      CC = aD(4014),
      FC = aD(6296),
      jC = aD(4031),
      VC = aD(4001),
      eC = aD(3392),
      bC = aD(4892),
      WC = aD(3217),
      wC = aD(3320),
      MC = aD(2835),
      AC = aD(6277),
      PC = aD(6273),
      NC = aD(4054),
      GC = aD(1311),
      tC = aD(3999),
      KC = aD(4045),
      HC = aD(3993);

    function QC() {
      var DD;
      const {
        t: ED
      } = (0, sD.H)(), aD = (0, ME.d)(), {
        conversations: cD = [],
        canStart: mD = !1
      } = null !== (DD = (0, tC.j)()) && void 0 !== DD ? DD : {};
      if (0 === cD.length && !mD || null !== aD) return null;
      const kD = cD.filter((DD => {
        let {
          isUnread: ED
        } = DD;
        return ED
      })).length;
      return (0, mE.jsxs)(IC.c, {
        className: "SocialMenuBox SocialMenuMessages",
        children: [(0, mE.jsx)(uC.i, {
          label: (0, mE.jsxs)(mE.Fragment, {
            children: [(0, mE.jsx)(ZD.e, {
              name: "comment-dots"
            }), " ", ED("conversation:messages")]
          }),
          meta: kD > 0 ? (0, mE.jsx)(uC.e, {
            count: kD
          }) : void 0
        }), cD.slice(0, 3).map((DD => (0, mE.jsx)(KC.b, {
          conversation: DD,
          analyticsValue: "social_menu",
          onClick: () => {
            (0, HC.d)({
              kind: "conversation",
              id: DD.id
            })
          }
        }, DD.id))), (0, mE.jsx)(gD.Y, {
          className: "SmallTextLight",
          onClick: () => {
            (0, HC.d)({
              kind: "list"
            })
          },
          children: ED("conversation:openMessages")
        })]
      })
    }

    function rC(DD) {
      ma.b.removeFriendFromState(DD)
    }

    function qC(DD) {
      let {
        friends: ED,
        loading: aD,
        followsLeader: cD,
        showHiddenLocationWarning: mD
      } = DD;
      const {
        t: TD
      } = (0, sD.H)(), {
        userContext: vD
      } = (0, kD.d)();
      return (0, mE.jsxs)(IC.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, mE.jsx)(uC.i, {
          label: (0, mE.jsxs)(mE.Fragment, {
            children: [(0, mE.jsx)(ZD.e, {
              name: MC.c
            }), " ", TD("socialBar:friends")]
          }),
          meta: (0, mE.jsxs)(mE.Fragment, {
            children: [(0, mE.jsx)(uC.e, {
              count: ED.length
            }), ED.length >= (0, HE.d)(vD.getPlayerRanks()) && (0, mE.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: TD("socialBar:limitReached")
            })]
          })
        }), mD && (0, mE.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, mE.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, mE.jsx)(ZD.e, {
              name: "info-circle"
            })
          }), (0, mE.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: TD("socialBar:locationIsHidden")
          })]
        }), aD && (0, mE.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, mE.jsx)(DE.c, {})
        }), !aD && 0 === ED.length && (0, mE.jsx)(jC.b, {
          icon: "user-plus",
          children: TD("socialBar:noFriends")
        }), !aD && ED.length > 0 && (0, mE.jsx)("div", {
          className: "PlayerRows",
          children: (0, mE.jsx)(an.e, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [ED],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: ED.map(((DD, aD) => (0, mE.jsx)(CC.g, {
              playerSocialPreview: DD,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: rC,
              zIndex: ED.length - aD,
              children: (0, mE.jsx)(CC.d, {
                friend: DD,
                followsLeader: cD,
                analyticsSurface: "social_menu"
              })
            }, `${DD.name}_${DD.isError}`)))
          })
        })]
      })
    }
    var BC = aD(6262);

    function JC(DD) {
      let {
        show: ED
      } = DD;
      return ED ? (0, mE.jsx)(RC, {}) : null
    }

    function RC() {
      const {
        t: DD
      } = (0, sD.H)(), {
        followsLeader: ED,
        partyInformation: aD
      } = (0, TC.i)(), {
        loading: mD,
        friends: kD,
        requests: TD,
        invites: vD,
        sameNetwork: nD
      } = (0, ma.j)(), {
        hideSocialLocationFrom: ID
      } = (0, SD.n)(["hideSocialLocationFrom"]), uD = GC.n && (0, HE.m)(ID), [yD, CD] = (0, cD.useState)(NC.k);
      (0, cD.useEffect)((() => {
        (0, NC.d)()
      }), []);
      const FD = (0, vC.e)(),
        jD = TD.map((DD => DD.name)),
        {
          state: VD,
          recentRequesters: eD
        } = (0, eC.h)(),
        bD = new Map([...("loaded" === VD.status ? VD.recentPlayers : []).map((DD => [DD.preview.name, DD])), ...eD.map((DD => [DD.name, DD]))]);
      return (0, mE.jsx)(pD.e, {
        children: (0, mE.jsx)("div", {
          className: "SocialMenu",
          ref: FD,
          children: (0, mE.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, mE.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, mE.jsx)(yC, {
                children: !(0, BC.e)() && (0, mE.jsx)(SC.b, {
                  title: DD("socialBar:inviteFriendsToParty"),
                  players: (0, SC.i)(kD, aD),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, mE.jsxs)(IC.c, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, mE.jsx)(uC.i, {
                  label: (0, mE.jsxs)(mE.Fragment, {
                    children: [(0, mE.jsx)(ZD.e, {
                      name: "user-plus"
                    }), " ", DD("socialBar:addFriend")]
                  })
                }), (0, mE.jsx)(PC.b, {
                  analyticsValue: "social_menu"
                }), (0, mE.jsx)(AC.b, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), (0, mE.jsx)(QC, {}), vD.length > 0 && (0, mE.jsxs)(IC.c, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, mE.jsx)(uC.i, {
                  label: (0, mE.jsxs)(mE.Fragment, {
                    children: [(0, mE.jsx)(ZD.e, {
                      name: "bell"
                    }), " ", DD("socialBar:invites")]
                  }),
                  meta: (0, mE.jsx)(uC.e, {
                    count: vD.length
                  })
                }), vD.map((ED => (0, mE.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, mE.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, mE.jsx)(bC.b, {
                      invite: ED
                    })
                  }), (0, mE.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, mE.jsx)(bC.d, {
                      invite: ED
                    })
                  }), (0, mE.jsx)(gD.m, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, WC.f)(ED)
                    },
                    analyticsClick: (0, WC.g)(ED, !0, "social_menu"),
                    children: "playRequest" === ED.destination.kind ? DD("general:accept") : DD("general:join")
                  }), (0, mE.jsx)(nC.d, {
                    tooltipInner: (0, mE.jsx)(mE.Fragment, {
                      children: DD("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, mE.jsx)(gD.i, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === yD || void 0 === yD ? void 0 : yD.kind) && yD.inviteId === ED.id,
                      onClick: () => {
                        ma.b.declineInvite(ED.id)
                      },
                      analyticsClick: (0, WC.g)(ED, !1, "social_menu"),
                      children: (0, mE.jsx)(ZD.e, {
                        name: "xmark"
                      })
                    })
                  })]
                }, ED.id)))]
              }), (0, mE.jsxs)(IC.c, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, mE.jsx)(uC.i, {
                  label: (0, mE.jsxs)(mE.Fragment, {
                    children: [(0, mE.jsx)(ZD.e, {
                      name: MC.d
                    }), " ", DD("socialBar:requests")]
                  }),
                  meta: (0, mE.jsxs)(mE.Fragment, {
                    children: [(0, mE.jsx)(uC.e, {
                      count: TD.length
                    }), TD.length === HE.r && (0, mE.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: DD("socialBar:limitReached")
                    })]
                  })
                }), mD && (0, mE.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, mE.jsx)(DE.c, {})
                }), !mD && 0 === TD.length && (0, mE.jsx)(jC.b, {
                  icon: "user-check",
                  children: DD("socialBar:noFriendRequests")
                }), !mD && TD.length > 0 && (0, mE.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, mE.jsx)(an.e, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [TD],
                    children: TD.map(((ED, aD) => {
                      const cD = bD.get(ED.name);
                      return (0, mE.jsxs)(CC.g, {
                        playerSocialPreview: ED,
                        zIndex: TD.length - aD,
                        padDefaultFocus: (0, NC.h)(yD, ED.name, aD),
                        status: cD && (0, mE.jsx)(VC.e, {
                          gameNameWithVariation: cD.gameNameWithVariation,
                          isPrivateLobby: cD.isPrivateLobby
                        }),
                        children: [(0, mE.jsx)(nC.d, {
                          tooltipInner: (0, mE.jsx)(mE.Fragment, {
                            children: DD("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, mE.jsx)(gD.h, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              CD((0, NC.g)(jD, aD)), (0, wC.d)(ED.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, mE.jsx)(ZD.e, {
                              name: "check"
                            })
                          })
                        }), (0, mE.jsx)(nC.d, {
                          tooltipInner: (0, mE.jsx)(mE.Fragment, {
                            children: DD("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, mE.jsx)(gD.i, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              CD((0, NC.g)(jD, aD)), (0, wC.d)(ED.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, mE.jsx)(ZD.e, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${ED.name}_${ED.isError}`)
                    }))
                  })
                })]
              }), (0, mE.jsx)(VC.k, {}), GC.n && !mD && nD.length > 0 && (0, mE.jsxs)(IC.c, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, mE.jsx)(uC.i, {
                  label: (0, mE.jsxs)(mE.Fragment, {
                    children: [(0, mE.jsx)(ZD.e, {
                      name: "wifi"
                    }), " ", DD("socialBar:sameNetwork")]
                  }),
                  meta: (0, mE.jsx)(uC.e, {
                    count: nD.length
                  })
                }), (0, mE.jsx)(FC.e, {
                  players: nD,
                  friends: kD,
                  followsLeader: ED
                })]
              })]
            }), (0, mE.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, mE.jsx)(qC, {
                friends: kD,
                loading: mD,
                followsLeader: ED,
                showHiddenLocationWarning: uD
              })
            })]
          })
        })
      })
    }
    var XC = aD(5347),
      oC = aD(4063),
      LC = aD(5296),
      xC = aD(2145),
      iC = aD(5279);
    let zC = null,
      fC = 0;
    var lC = aD(40229),
      hC = aD(1222),
      YC = aD(5980);

    function UC(DD) {
      let {
        count: ED,
        claiming: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return 0 === ED ? null : (0, mE.jsx)(gD.m, {
        className: "SeasonPassClaimAllButton",
        loading: aD,
        onClick: () => {
          UT.e.claimAll().catch((DD => {
            console.error("Failed to claim all season pass rewards", DD)
          }))
        },
        children: cD("seasonPass:claimAll", {
          count: ED
        })
      })
    }

    function pC(DD) {
      let {
        view: ED,
        claiming: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), {
        userContext: mD
      } = (0, kD.d)(), {
        config: TD,
        state: vD,
        tier: nD,
        xpIntoTier: ID,
        xpForNextTier: uD,
        placeholder: yD
      } = ED, SD = Date.now(), CD = (0, LC.q)(ED, SD), FD = nD >= TD.tierCount, jD = !yD && CD && !FD && uD > 0, VD = uD > 0 && !FD ? Math.min(100, ID / uD * 100) : 100, eD = (0, LC.j)(ED, SD);
      return (0, mE.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, mE.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, mE.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, mE.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: cD("seasonPass:titleSeason", {
                season: (0, yy.O)(cD, vD.seasonId)
              })
            }), (0, mE.jsx)(nC.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, mE.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, mE.jsx)("li", {
                  children: cD("seasonPass:infoEarnXp", {
                    xp: lC.e
                  })
                }), (0, mE.jsx)("li", {
                  children: cD("seasonPass:infoTiers", {
                    xp: TD.xpPerTier,
                    tiers: TD.tierCount
                  })
                }), (0, mE.jsx)("li", {
                  children: cD("seasonPass:infoTracks")
                }), (0, mE.jsx)("li", {
                  children: cD("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, mE.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, mE.jsx)(ZD.e, {
              name: "hourglass"
            }), " ", CD ? cD("seasonPass:endsIn", {
              time: (0, YC.d)((ED.endsAtMs - SD) / 6e4)
            }) : (0, yy.e)(ED.claimEndsAtMs, cD, SD)]
          })]
        }), (0, mE.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, mE.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, mE.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: cD("seasonPass:tier"),
              "aria-label": yD ? void 0 : `${cD("seasonPass:tier")} ${nD}`,
              children: !yD && nD
            }), (0, mE.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": yD ? void 0 : Math.round(VD),
              "aria-busy": yD,
              children: [(0, mE.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${VD}%`
                }
              }), (0, mE.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!yD && FD && cD("seasonPass:passComplete"), jD && cD("seasonPass:xpProgress", {
                  xp: ID,
                  xpForNextTier: uD
                })]
              })]
            }), jD && (0, mE.jsxs)(mE.Fragment, {
              children: [(0, mE.jsx)(ZD.e, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, mE.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: nD + 1
              })]
            })]
          }), (0, mE.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [CD && !FD && eD && (0, mE.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, mE.jsx)(ZD.e, {
                name: "angles-up"
              }), " ", cD("seasonPass:xpBoostActive", {
                multiplier: eD.multiplier,
                time: (0, YC.d)(Math.ceil((eD.endsAtMs - SD) / 6e4))
              })]
            }), CD && !FD && !eD && (0, mE.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: cD("seasonPass:playToEarn")
            }), mD.type === hC.e.ANONYMOUS && (0, mE.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: cD("seasonPass:logInToKeep")
            })]
          })]
        }), (0, mE.jsx)(UC, {
          count: ED.claimable.length,
          claiming: aD
        })]
      })
    }
    var gC = aD(6001),
      ZC = aD(5845),
      OC = aD(40235),
      dC = aD(40245),
      DF = aD(40237);

    function EF(DD) {
      let {
        view: ED
      } = DD;
      const {
        t: aD,
        selectedLanguage: mD
      } = (0, sD.H)(), {
        config: kD,
        state: TD
      } = ED, vD = kD.tierCount, nD = (0, LC.q)(ED) ? (0, XC.l)(kD, TD.xp, vD) : null, [ID, uD] = (0, cD.useState)(null), yD = (0, cD.useRef)(!0);
      if ((0, cD.useEffect)((() => (yD.current = !0, () => {
          yD.current = !1
        })), []), null === nD && null === ID) return null;
      return (0, mE.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, mE.jsx)(nC.d, {
          tooltipInner: (0, mE.jsx)("div", {
            className: "CircleInfoTooltip",
            children: aD(TD.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, mE.jsx)(gD.m, {
            loading: null !== ID,
            onClick: () => {
              null !== nD && null === ID && (async DD => {
                const ED = (0, XC.h)(kD, {
                  tier: vD,
                  track: TD.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, DF.e)(aD, mD.code, ED, vD, DD)) return;
                uD(DD);
                const cD = await (0, DF.h)(vD, DD);
                yD.current && uD(null), null !== cD && Kc.h.showMessage({
                  translationKey: cD
                })
              })(nD)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${vD}:${nD}`
            },
            children: (0, mE.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [aD("seasonPass:unlockAll"), (0, mE.jsx)("span", {
                children: "\xb7"
              }), (0, mE.jsx)(ta.f, {
                amount: null !== nD && void 0 !== nD ? nD : ID
              })]
            })
          })
        })
      })
    }
    var aF = aD(40252),
      cF = aD(6067),
      mF = aD(39868),
      kF = aD(7834);
    const TF = {
      display: "none"
    };

    function vF(DD) {
      const [ED, aD] = (0, cD.useState)({
        show: DD,
        key: 0,
        hiddenKeys: []
      });
      ED.show !== DD && aD(DD ? {
        ...ED,
        show: DD
      } : {
        show: DD,
        key: ED.key + 1,
        hiddenKeys: [...ED.hiddenKeys, ED.key]
      });
      const mD = ED.hiddenKeys.length > 0;
      return (0, cD.useEffect)((() => {
        if (mD) return (0, nI.f)((() => {
          aD((DD => ({
            ...DD,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [mD]), DD ? {
        keys: [...ED.hiddenKeys, ED.key],
        shownKey: ED.key
      } : {
        keys: ED.hiddenKeys,
        shownKey: null
      }
    }
    const nF = {
        left: 1,
        right: 1
      },
      sF = {
        left: 0,
        right: 0
      };

    function IF(DD) {
      var ED, aD;
      let {
        view: mD,
        claimingKeys: TD,
        hyperWaitingCount: vD,
        onClaim: nD,
        hidden: ID = !1
      } = DD;
      const {
        t: uD
      } = (0, sD.H)(), yD = (0, cD.useRef)(null), SD = (0, cD.useRef)(null);
      (0, Sy.b)(SD);
      const {
        config: CD,
        tier: FD,
        xpIntoTier: jD,
        xpForNextTier: VD,
        state: eD
      } = mD, bD = (0, kD.d)().userContext.getOwnedCosmeticPacks(), WD = (0, LC.q)(mD), wD = (0, dC.h)(eD.hasHyperRank, WD), MD = (0, cD.useRef)(!1);
      (0, cD.useLayoutEffect)((() => {
        mD.placeholder || (MD.current = !1)
      }), [mD.placeholder]);
      const AD = null !== (ED = null === (aD = mD.claimable[0]) || void 0 === aD ? void 0 : aD.tier) && void 0 !== ED ? ED : Math.min(FD + 1, CD.tierCount),
        {
          drawn: PD,
          allDrawn: ND,
          show: GD,
          showAll: tD
        } = (0, kF.i)(CD.tierCount, uF, ID),
        KD = (0, cD.useRef)(null);
      (0, cD.useLayoutEffect)((() => {
        const DD = yD.current;
        if (!MD.current) {
          const ED = DD.querySelector(`[data-tier="${AD}"]`).getBoundingClientRect(),
            aD = DD.getBoundingClientRect();
          DD.scrollLeft += ED.left - aD.left - .3 * DD.clientWidth, DD.scrollTop += ED.top - aD.top - .3 * DD.clientHeight, KD.current = {
            left: DD.scrollLeft,
            top: DD.scrollTop
          }
        }
        ND || GD((0, kF.c)(DD, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [AD, mD.placeholder]), (0, cD.useLayoutEffect)((() => {
        if (ND) return;
        const DD = yD.current;
        return (0, kF.f)(DD, (() => {
          GD((0, kF.c)(DD, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [ND, GD]), (0, mF.b)(yD, {
        onWheel: () => {
          MD.current = !0
        }
      });
      const HD = (0, cF.b)(),
        QD = VD > 0 ? jD / VD : 1;
      return (0, mE.jsxs)("div", {
        className: ya()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !eD.hasHyperRank
        }),
        style: ID ? TF : void 0,
        children: [(0, mE.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, mE.jsxs)("div", {
            className: ya()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !eD.hasHyperRank || wD
            }),
            ref: SD,
            children: [(0, mE.jsx)(ZC.c, {
              track: "hyper",
              name: uD("seasonPass:hyperTrack"),
              locked: !eD.hasHyperRank
            }), (0, mE.jsx)(dC.b, {
              waitingCount: vD,
              hasHyperRank: eD.hasHyperRank,
              accruing: WD
            })]
          }), (0, mE.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, mE.jsx)(ZC.c, {
              track: "free",
              name: uD("seasonPass:freeTrack")
            })
          })]
        }), (0, mE.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: yD,
          ...HD,
          onPointerDown: DD => {
            MD.current = !0, HD.onPointerDown(DD)
          },
          onScroll: DD => {
            const ED = KD.current,
              {
                scrollLeft: aD,
                scrollTop: cD
              } = DD.currentTarget;
            ND || (null === ED || void 0 === ED ? void 0 : ED.left) === aD && ED.top === cD || tD()
          },
          children: (0, mE.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [CD.tiers.map((DD => {
              const ED = DD.tier,
                aD = function(DD, ED, aD) {
                  if (DD <= ED) return "reached";
                  return aD && DD === ED + 1 ? "earning" : "locked"
                }(ED, FD, WD),
                cD = "earning" === aD,
                kD = ED === CD.tierCount,
                vD = function(DD, ED, aD, cD, mD) {
                  const kD = Math.max(0, Math.min(1, mD));
                  if (DD < ED) return nF;
                  const TD = cD && ED < aD;
                  return DD === ED ? TD ? {
                    left: 1,
                    right: Math.min(1, 2 * kD)
                  } : nF : TD && DD === ED + 1 ? {
                    left: 0 === ED ? kD : Math.max(0, 2 * kD - 1),
                    right: 0
                  } : sF
                }(ED, FD, CD.tierCount, WD, QD);
              return (0, mE.jsx)(yF, {
                tierRewards: DD,
                final: kD,
                drawTiles: kD || ED >= PD.from && ED <= PD.to,
                nodeState: aD,
                roadFillLeft: vD.left,
                roadFillRight: vD.right,
                progress: cD ? QD : 0,
                freeState: mD.tileState({
                  tier: ED,
                  track: "free"
                }),
                hyperState: mD.tileState({
                  tier: ED,
                  track: "hyper"
                }),
                freeClaiming: TD.has((0, LC.w)({
                  tier: ED,
                  track: "free"
                })),
                hyperClaiming: TD.has((0, LC.w)({
                  tier: ED,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, yy.k)(CD, {
                  tier: ED,
                  track: "free"
                }, bD),
                hyperOwnedSuperGems: (0, yy.k)(CD, {
                  tier: ED,
                  track: "hyper"
                }, bD),
                hasHyperRank: eD.hasHyperRank,
                onClaim: nD
              }, ED)
            })), !mD.placeholder && (0, mE.jsx)(EF, {
              view: mD
            })]
          })
        })]
      })
    }
    const uF = 2;
    const yF = (0, cD.memo)((function(DD) {
      let {
        tierRewards: ED,
        final: aD,
        drawTiles: cD,
        nodeState: mD,
        roadFillLeft: kD,
        roadFillRight: TD,
        progress: vD,
        freeState: nD,
        hyperState: sD,
        freeClaiming: ID,
        hyperClaiming: uD,
        freeOwnedSuperGems: yD,
        hyperOwnedSuperGems: SD,
        hasHyperRank: CD,
        onClaim: FD
      } = DD;
      const {
        tier: jD
      } = ED;
      return (0, mE.jsxs)("div", {
        className: ya()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: aD
        }),
        "data-tier": jD,
        children: [(0, mE.jsx)(FF, {
          tier: jD,
          track: "hyper",
          reward: cD ? ED.hyper : null,
          tileState: sD,
          claiming: uD,
          ownedSuperGems: SD,
          hyperMark: CF(CD, sD),
          final: aD,
          onClaim: FD
        }), (0, mE.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, mE.jsx)(SF, {
            side: "left",
            fill: kD
          }), (0, mE.jsx)(SF, {
            side: "right",
            fill: TD
          }), (0, mE.jsx)(aF.b, {
            tier: jD,
            state: mD,
            progress: vD
          })]
        }), (0, mE.jsx)(FF, {
          tier: jD,
          track: "free",
          reward: cD ? ED.free : null,
          tileState: nD,
          claiming: ID,
          ownedSuperGems: yD,
          hyperMark: null,
          final: aD,
          onClaim: FD
        })]
      })
    }));

    function SF(DD) {
      let {
        side: ED,
        fill: aD
      } = DD;
      return (0, mE.jsx)("span", {
        className: ya()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === ED,
          SeasonPassTrackRoadRight: "right" === ED,
          SeasonPassTrackRoadFilled: aD >= 1
        }),
        children: aD > 0 && aD < 1 && (0, mE.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": aD
          }
        })
      })
    }

    function CF(DD, ED) {
      return DD ? null : "claimed" === ED ? "bolt" : "padlock"
    }

    function FF(DD) {
      let {
        tier: ED,
        track: aD,
        reward: cD,
        tileState: mD,
        claiming: kD,
        ownedSuperGems: TD,
        hyperMark: vD,
        final: nD,
        onClaim: ID
      } = DD;
      const {
        t: uD
      } = (0, sD.H)();
      return cD ? (0, mE.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${aD}`,
        children: (0, mE.jsx)(gC.d, {
          reward: cD,
          tileState: mD,
          track: aD,
          size: "large",
          onClaim: () => {
            ID({
              tier: ED,
              track: aD
            })
          },
          claiming: kD,
          hyperMark: vD,
          ownedSuperGems: TD,
          onPreview: () => {
            (0, OC.k)(cD, {
              tier: ED,
              track: aD
            })
          },
          children: nD && (0, mE.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: uD("seasonPass:finalReward")
          })
        })
      }) : (0, mE.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${aD}`
      })
    }
    var jF = aD(5351),
      VF = (aD(40260), aD(7821)),
      eF = aD(5801);

    function bF(DD, ED) {
      return null === DD ? {
        name: ED("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : WF(DD)
    }

    function WF(DD) {
      var ED;
      return {
        name: null !== (ED = wu.b[DD].displayName) && void 0 !== ED ? ED : DD,
        previewUrl: (0, eF.e)(DD)
      }
    }

    function wF(DD) {
      let {
        className: ED,
        onBeforeOpen: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return (0, Ea.usePurchasesAllowed)() ? (0, mE.jsxs)(gD.m, {
        className: ED,
        onClick: () => {
          null === aD || void 0 === aD || aD(), (0, dE.s)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, mE.jsx)(ZD.e, {
          name: "gift"
        }), " ", cD("store:sendGift")]
      }) : null
    }

    function MF(DD, ED, aD) {
      let cD = null;
      return null !== aD && (cD = aD.unlocked[ED] ? 0 : DD.superGems - aD.superGems), {
        pack: DD.pack,
        earnedBy: (0, mE.jsx)(ta.f, {
          amount: DD.superGems
        }),
        toGo: cD
      }
    }

    function AF(DD, ED) {
      (0, OC.i)((0, mE.jsx)(PF, {
        prize: DD,
        accruing: ED
      }))
    }

    function PF(DD) {
      let {
        prize: {
          pack: ED,
          earnedBy: aD,
          toGo: mD,
          topPlaces: kD
        },
        accruing: TD
      } = DD;
      const {
        t: vD
      } = (0, sD.H)(), nD = null !== (0, UT.h)() && TD, ID = bF(ED, vD), uD = (0, cD.useMemo)((() => null === ED ? null : (0, yy.m)(ED)), [ED]), yD = function(DD, ED, aD) {
        if (null === ED) return null;
        if (0 === ED) return DD("seasonPass:giftingUnlocked");
        return aD ? DD("seasonPass:giftingPreviewLocked", {
          superGems: ED.toLocaleString()
        }) : DD("seasonPass:seasonOver")
      }(vD, mD, nD);
      return (0, mE.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, mE.jsx)(LS.e, {
          children: ID.name
        }), (0, mE.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, mE.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: aD
          }), (0, mE.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, mE.jsx)(ZD.e, {
              name: "gift"
            }), vD("seasonPass:giftingTab")]
          })]
        }), (0, mE.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== uD && (0, mE.jsx)(OC.d, {
            outfit: uD
          }), null === uD && (0, mE.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, mE.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== ID.previewUrl && (0, mE.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: ID.previewUrl,
                alt: "",
                draggable: !1
              }), null === ID.previewUrl && (0, mE.jsx)(ZD.e, {
                name: "crown"
              })]
            })
          })]
        }), null === ED && (0, mE.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: vD(nD ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== ED && void 0 !== kD && (0, mE.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, mE.jsx)(Vy.e, {
            tier: wu.b[ED].tier
          }), vD(nD ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: kD
          })]
        }), null !== yD && (0, mE.jsxs)("div", {
          className: ya()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === mD
          }),
          children: [(0, mE.jsx)(ZD.e, {
            name: 0 === mD ? "check" : "lock"
          }), yD]
        }), 0 !== mD && nD && (0, mE.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, mE.jsx)(wF, {
            onBeforeOpen: OC.h
          })
        })]
      })
    }
    var NF = aD(6150);

    function GF(DD) {
      let {
        config: ED,
        own: aD,
        accruing: cD,
        endsAtMs: mD
      } = DD;
      const {
        t: kD,
        selectedLanguage: TD
      } = (0, sD.H)(), vD = (0, Ea.usePurchasesAllowed)(), nD = (0, NF.d)(cD && vD), ID = mD + 1743e5;
      let uD = kD("seasonPass:giftingExplainerText");
      if (!cD && (0, iC.A)() < ID + 21e5) {
        const DD = (0, sD.d)(TD.code, "seasonPass:giftingOverResultsText", ID, {
          day: "numeric",
          month: "short"
        });
        uD = kD("seasonPass:giftingOverResultsText", {
          date: DD
        })
      } else cD || (uD = kD("seasonPass:giftingOverText"));
      return (0, mE.jsxs)(Ca.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, mE.jsxs)("div", {
          children: [(0, mE.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, mE.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: kD("seasonPass:giftingExplainerTitle")
            }), (0, mE.jsx)(nC.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, mE.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, mE.jsx)("li", {
                  children: kD(cD ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, mE.jsx)("li", {
                  children: kD("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, mE.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: uD
          })]
        }), (0, mE.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [ED.tiers.map(((DD, ED) => (0, mE.jsx)(tF, {
            prize: MF(DD, ED, aD),
            accruing: cD
          }, DD.pack))), (0, mE.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), ED.topPacks.map(((DD, ED) => {
            let {
              pack: mD,
              places: TD
            } = DD;
            return (0, mE.jsx)(tF, {
              prize: {
                pack: mD,
                earnedBy: kD("seasonPass:giftingTopPlaces", {
                  places: TD
                }),
                toGo: null !== aD && void 0 !== aD && aD.topPacksOwned[ED] ? 0 : null,
                topPlaces: TD
              },
              accruing: cD
            }, mD)
          })), (0, mE.jsx)(tF, {
            prize: {
              pack: null,
              earnedBy: kD("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: cD
          })]
        }), cD && (0, mE.jsx)(wF, {
          className: "SeasonGiftingExplainerCta"
        }), nD && (0, mE.jsx)(NF.b, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function tF(DD) {
      let {
        prize: ED,
        accruing: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)(), mD = bF(ED.pack, cD);
      return (0, mE.jsxs)("button", {
        type: "button",
        className: ya()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === ED.pack
        }),
        onClick: () => {
          AF(ED, aD)
        },
        children: [(0, mE.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== mD.previewUrl && (0, mE.jsx)("img", {
            src: mD.previewUrl,
            alt: "",
            draggable: !1
          }), null === mD.previewUrl && (0, mE.jsx)(ZD.e, {
            name: "crown"
          })]
        }), (0, mE.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: mD.name
        }), (0, mE.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: ED.earnedBy
        })]
      })
    }
    aD(40263);
    var KF = aD(4926),
      HF = aD(5338),
      QF = aD(3401);

    function rF(DD) {
      var ED, aD;
      let {
        leaderboard: cD,
        config: mD,
        accruing: TD
      } = DD;
      const {
        t: vD
      } = (0, sD.H)(), nD = (0, VF.d)(cD), ID = (0, eF.e)((0, KF.g)(mD).pack), {
        userContext: uD
      } = (0, kD.d)(), yD = (0, KF.o)(mD.tiers, cD.own.superGems, uD.playerHasRank("developer"), !0 === cD.totalsForAll) ? cD.own.superGems : null, SD = mD.tiers.length, CD = void 0 !== cD.around && cD.around.length > 0 ? cD.around : null, FD = null !== CD && CD[0].rank > (null !== (ED = null === (aD = cD.entries.at(-1)) || void 0 === aD ? void 0 : aD.rank) && void 0 !== ED ? ED : 0) + 1;
      return (0, mE.jsxs)(Ca.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, mE.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: vD("seasonPass:giftingLeaderboard")
        }), 0 === cD.entries.length && (0, mE.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: vD(TD ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), cD.entries.length > 0 && (0, mE.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: cD.entries.map((DD => (0, mE.jsx)(qF, {
            entry: DD,
            totalsForAll: !0 === cD.totalsForAll,
            config: mD,
            accruing: TD,
            topPackUrl: ID,
            lastTier: SD
          }, DD.player.name)))
        }), null !== CD && (0, mE.jsxs)("div", {
          className: ya()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === cD.totalsForAll
          }),
          children: [FD && (0, mE.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, mE.jsx)(ZD.e, {
              name: "ellipsis"
            })
          }), (0, mE.jsx)("ol", {
            className: ya()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !FD
            }),
            role: "list",
            children: CD.map((DD => (0, mE.jsx)(qF, {
              entry: DD,
              totalsForAll: !0 === cD.totalsForAll,
              config: mD,
              accruing: TD,
              topPackUrl: ID,
              lastTier: SD
            }, DD.player.name)))
          })]
        }), null === CD && null !== nD && (0, mE.jsxs)("div", {
          className: ya()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === cD.totalsForAll
          }),
          children: ["number" === typeof nD && (0, mE.jsxs)(mE.Fragment, {
            children: [(0, mE.jsx)("span", {
              className: "SeasonGiftingRank",
              children: nD.toLocaleString()
            }), (0, mE.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: vD("seasonPass:giftingYou")
            })]
          }), "unnumbered" === nD && (0, mE.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: vD("seasonPass:giftingYou")
          }), "unranked" === nD && (0, mE.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: vD("seasonPass:giftingNotRanked", {
              places: HF.g.toLocaleString()
            })
          }), (0, mE.jsx)(RF, {
            superGems: yD,
            lastTier: SD
          })]
        })]
      })
    }

    function qF(DD) {
      let {
        entry: ED,
        totalsForAll: aD,
        config: cD,
        accruing: mD,
        topPackUrl: kD,
        lastTier: TD
      } = DD;
      const {
        t: vD
      } = (0, sD.H)();
      return (0, mE.jsxs)("li", {
        className: ya()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: ED.isOwn,
          SeasonGiftingRowTop: null !== ED.topPlace
        }),
        children: [(0, mE.jsx)("span", {
          className: "SeasonGiftingRank",
          children: ED.rank.toLocaleString()
        }), (0, mE.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, mE.jsx)(QF.c, {
            playerSocialPreview: {
              ...ED.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), aD && (0, mE.jsx)(JF, {
          topPlace: ED.topPlace,
          config: cD,
          accruing: mD
        }), !aD && (0, mE.jsxs)(mE.Fragment, {
          children: [1 === ED.topPlace && (0, mE.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: vD("seasonPass:giftingWinsCharacter"),
            "aria-label": vD("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, mE.jsx)(ZD.e, {
              name: "crown"
            })
          }), null !== ED.topPlace && null !== kD && (0, mE.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: kD,
            alt: vD("seasonPass:giftingWinsCape"),
            title: vD("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, mE.jsx)(RF, {
          superGems: ED.superGems,
          lastTier: TD
        })]
      })
    }
    const BF = {
      seasonGifting1GiftBot: "robot"
    };

    function JF(DD) {
      let {
        topPlace: ED,
        config: aD,
        accruing: cD
      } = DD;
      const {
        t: mD
      } = (0, sD.H)(), TD = (0, kD.d)().userContext.getOwnedCosmeticPacks();
      if (null === ED) return null;
      const vD = [];
      1 === ED && vD.push({
        key: "ultra",
        name: mD("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: mD("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const nD = [...aD.topPacks].sort(((DD, ED) => DD.places - ED.places));
      for (const {
          pack: kD,
          places: sD
        }
        of nD)
        if (ED <= sD) {
          var ID;
          const DD = WF(kD);
          vD.push({
            key: kD,
            name: DD.name,
            previewUrl: DD.previewUrl,
            icon: null !== (ID = BF[kD]) && void 0 !== ID ? ID : null,
            prize: {
              pack: kD,
              earnedBy: mD("seasonPass:giftingTopPlaces", {
                places: sD
              }),
              toGo: TD.includes(kD) ? 0 : null,
              topPlaces: sD
            }
          })
        } return (0, mE.jsx)(mE.Fragment, {
        children: vD.map((DD => {
          let {
            key: ED,
            name: aD,
            previewUrl: mD,
            icon: kD,
            prize: TD
          } = DD;
          return (0, mE.jsxs)("button", {
            type: "button",
            className: ya()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === kD
            }),
            title: aD,
            "aria-label": aD,
            onClick: () => {
              AF(TD, cD)
            },
            children: [null !== kD && (0, mE.jsx)(ZD.e, {
              name: kD
            }), null === kD && null !== mD && (0, mE.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: mD,
              alt: "",
              draggable: !1
            })]
          }, ED)
        }))
      })
    }

    function RF(DD) {
      let {
        superGems: ED,
        lastTier: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return null === ED ? (0, mE.jsx)(nC.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: cD("seasonPass:giftingTotalsHidden", {
          tier: aD
        })
      }) : (0, mE.jsx)(ta.f, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: ED
      })
    }

    function XF(DD) {
      var ED, aD;
      let {
        config: mD,
        own: kD,
        accruing: TD
      } = DD;
      const {
        t: vD
      } = (0, sD.H)(), nD = null !== (ED = null === kD || void 0 === kD ? void 0 : kD.superGems) && void 0 !== ED ? ED : 0, ID = null !== (aD = null === kD || void 0 === kD ? void 0 : kD.unlocked) && void 0 !== aD ? aD : [], uD = mD.tiers[mD.tiers.length - 1], yD = null !== kD && ID.every(Boolean), SD = Math.min((0, KF.d)(mD.tiers, nD), mD.tiers.length - 1);
      return (0, mE.jsxs)(Ca.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, mE.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, mE.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: vD("seasonPass:giftingYourGifts")
          }), yD && TD && (0, mE.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: vD("seasonPass:giftingAllUnlocked")
          }), !TD && (0, mE.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: vD("seasonPass:seasonOver")
          })]
        }), null !== kD && (0, mE.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": vD("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": uD.superGems,
          "aria-valuenow": Math.min(nD, uD.superGems),
          "aria-valuetext": vD("seasonPass:giftingTotalA11y", {
            superGems: nD.toLocaleString()
          })
        }), (0, mE.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: mD.tiers.map(((DD, ED) => {
            const aD = WF(DD.pack),
              sD = (0, VF.c)(mD.tiers, ED, nD);
            return (0, mE.jsxs)(cD.Fragment, {
              children: [(0, mE.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, mE.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * sD + "%"
                  }
                }), null !== kD && ED === SD && (0, mE.jsx)(Ca.c, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": sD
                  },
                  children: (0, mE.jsx)(ta.f, {
                    amount: nD
                  })
                })]
              }), (0, mE.jsxs)("button", {
                type: "button",
                className: ya()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: ID[ED]
                }),
                onClick: () => {
                  AF(MF(DD, ED, kD), TD)
                },
                children: [(0, mE.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, mE.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: vD("seasonPass:previewTier", {
                      tier: ED + 1
                    })
                  }), null !== aD.previewUrl && (0, mE.jsx)("img", {
                    src: aD.previewUrl,
                    alt: "",
                    draggable: !1
                  }), ID[ED] && (0, mE.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: vD("seasonPass:giftingUnlocked"),
                    children: (0, mE.jsx)(ZD.e, {
                      name: "check"
                    })
                  })]
                }), (0, mE.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: aD.name
                }), (0, mE.jsx)(ta.f, {
                  className: "SeasonGiftingRoadAmount",
                  amount: DD.superGems
                })]
              })]
            }, DD.pack)
          }))
        })]
      })
    }

    function oF(DD) {
      let {
        message: ED,
        onRetry: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return (0, mE.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, mE.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: ED
        }), (0, mE.jsx)(gD.h, {
          className: "SeasonPassScreenRetry",
          onClick: aD,
          children: cD("seasonPass:retry")
        })]
      })
    }
    var LF = aD(7825);

    function xF(DD) {
      let {
        seasonId: ED,
        config: aD,
        accruing: cD,
        endsAtMs: mD
      } = DD;
      const {
        t: TD
      } = (0, sD.H)(), {
        state: vD,
        retry: nD
      } = (0, LF.e)(ED, !0), ID = (0, kD.d)().userContext.getOwnedCosmeticPacks(), uD = "loaded" === vD.status ? {
        superGems: vD.leaderboard.own.superGems,
        unlocked: (0, VF.g)(aD.tiers, vD.leaderboard.own.superGems, ID),
        topPacksOwned: aD.topPacks.map((DD => {
          let {
            pack: ED
          } = DD;
          return ID.includes(ED)
        }))
      } : null;
      return (0, mE.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, mE.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === vD.status && (0, mE.jsxs)(mE.Fragment, {
            children: [(0, mE.jsx)(XF, {
              config: aD,
              own: null,
              accruing: cD
            }), (0, mE.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, mE.jsx)(DE.c, {})
            })]
          }), "error" === vD.status && (0, mE.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, mE.jsx)(oF, {
              message: TD("seasonPass:errorLoadGifting"),
              onRetry: nD
            })
          }), "loaded" === vD.status && null !== uD && (0, mE.jsxs)(mE.Fragment, {
            children: [(0, mE.jsx)(XF, {
              config: aD,
              own: uD,
              accruing: cD
            }), (0, mE.jsx)(rF, {
              leaderboard: vD.leaderboard,
              config: aD,
              accruing: cD
            })]
          })]
        }), (0, mE.jsx)(GF, {
          config: aD,
          own: uD,
          accruing: cD,
          endsAtMs: mD
        })]
      })
    }
    var iF = aD(11187);

    function zF(DD) {
      let {
        show: ED
      } = DD;
      const {
        keys: aD,
        shownKey: cD
      } = vF(ED);
      return (0, mE.jsx)(mE.Fragment, {
        children: aD.map((DD => (0, mE.jsx)(fF, {
          show: DD === cD
        }, DD)))
      })
    }

    function fF(DD) {
      let {
        show: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), mD = (0, UT.n)();
      (0, cD.useEffect)((() => ED ? OC.h : void 0), [ED]);
      const [TD, vD] = (0, oC.e)(ED, (DD => {
        (0, JD.reportAnalyticsClick)({
          id: "season_pass.open",
          value: DD
        })
      })), {
        userContext: nD
      } = (0, kD.d)(), ID = "loaded" === mD.status ? mD.view : "noSeason" === mD.status ? null : function(DD) {
        var ED;
        let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const cD = (0, iC.A)(aD),
          mD = (0, xC.i)(cD);
        if (null === mD) return null;
        if ((null === (ED = zC) || void 0 === ED ? void 0 : ED.config) !== mD || zC.state.hasHyperRank !== DD || fC !== (0, iC.d)()) {
          fC = (0, iC.d)();
          const ED = {
            seasonId: mD.seasonId,
            seasonNumber: mD.seasonNumber,
            xp: 0,
            endsInMs: mD.endsAtMs - cD,
            claimEndsInMs: mD.endsAtMs + mD.claimGraceMs - cD,
            hasHyperRank: DD,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          zC = {
            ...(0, LC.g)(mD, ED, aD),
            claimable: [],
            placeholder: !0
          }
        }
        return zC
      }(nD.getPlayerRanks().includes("hyper"));
      return (0, mE.jsxs)(pD.e, {
        className: "SeasonPassScreen",
        style: ED ? void 0 : TF,
        bleed: !0,
        children: [null === ID && "loading" === mD.status && (0, mE.jsx)(DE.c, {}), null === ID && "error" === mD.status && (0, mE.jsx)(lF, {}), "noSeason" === mD.status && (0, mE.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, mE.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, yy.g)(aD)
          })
        }), null !== ID && (0, mE.jsx)(YF, {
          show: ED,
          view: ID,
          claimingKeys: "loaded" === mD.status ? mD.claimingKeys : hF,
          loadFailed: "error" === mD.status,
          tab: TD,
          onTabChange: vD
        })]
      })
    }

    function lF() {
      const {
        t: DD
      } = (0, sD.H)();
      return (0, mE.jsx)(oF, {
        message: DD("seasonPass:errorLoad"),
        onRetry: () => {
          UT.e.retry()
        }
      })
    }
    const hF = new Set;

    function YF(DD) {
      let {
        show: ED,
        view: aD,
        claimingKeys: mD,
        loadFailed: kD,
        tab: TD,
        onTabChange: vD
      } = DD;
      const {
        t: nD
      } = (0, sD.H)(), ID = aD.config.gifting, uD = null !== ID && "gifting" === TD, yD = (0, LC.h)(aD), SD = mD.size > 0, CD = (0, jF.A)(), FD = (0, cD.useRef)({
        view: aD,
        itemsEnabled: CD
      });
      FD.current = {
        view: aD,
        itemsEnabled: CD
      };
      const jD = (0, cD.useCallback)((DD => {
          const {
            view: ED,
            itemsEnabled: aD
          } = FD.current, cD = (0, XC.h)(ED.config, DD);
          null !== cD && (0, LC.t)(cD, ED, aD) ? (0, OC.k)(cD, DD) : function(DD) {
            UT.e.claim(DD).catch((DD => {
              console.error("Failed to claim season pass reward", DD)
            }))
          }(DD)
        }), []),
        {
          body: VD,
          pageTabs: eD
        } = (0, cD.useContext)(UD.m);
      (0, iF.i)(VD, ED && null !== ID && eD, (DD => {
        vD(1 === DD ? "gifting" : "pass")
      }));
      const {
        keys: bD,
        shownKey: WD
      } = vF(!uD && !kD);
      return (0, mE.jsxs)("div", {
        className: ya()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: uD,
          SeasonPassScreenPlaceholder: aD.placeholder
        }),
        children: [(0, mE.jsx)(pC, {
          view: aD,
          claiming: SD
        }), ED && null !== ID && !eD && (0, mE.jsx)(jI.b, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: nD("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: nD("seasonPass:giftingTab")
          }],
          value: TD,
          ariaLabel: nD("seasonPass:title"),
          onChange: vD,
          swipeable: !0
        }), uD && (0, mE.jsx)(xF, {
          seasonId: aD.state.seasonId,
          config: ID,
          accruing: (0, LC.q)(aD),
          endsAtMs: aD.config.endsAtMs
        }, aD.state.seasonId), !uD && kD && (0, mE.jsx)(lF, {}), bD.map((DD => {
          const kD = !ED || DD !== WD;
          return (0, mE.jsxs)(cD.Fragment, {
            children: [(0, mE.jsx)(IF, {
              view: aD,
              claimingKeys: mD,
              hyperWaitingCount: yD,
              onClaim: jD,
              hidden: kD
            }), (0, mE.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: kD ? TF : void 0,
              children: [(0, mE.jsx)(UC, {
                count: aD.claimable.length,
                claiming: SD
              }), (0, mE.jsx)(dC.b, {
                waitingCount: yD,
                hasHyperRank: aD.state.hasHyperRank,
                accruing: (0, LC.q)(aD)
              })]
            })]
          }, DD)
        }))]
      })
    }
    var UF = aD(5427);

    function pF() {
      return (0, mE.jsx)(UF.c, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var gF = aD(1598);

    function ZF(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return aD => (0, mE.jsxs)(mE.Fragment, {
        children: [(0, mE.jsx)("span", {
          className: aD,
          children: DD
        }), ED]
      })
    }

    function OF(DD) {
      return (0, FD.n)((0, FD.z)(DD))
    }

    function dF() {
      const {
        t: DD
      } = (0, sD.H)(), {
        gameState: ED
      } = (0, SD.n)(["gameState"]), aD = (0, UT.o)(), cD = OI(), mD = !!(0, vD.l)("canCustomiseChar"), kD = (0, Eu.e)(), TD = "inGame" === ED, ID = DD => () => {
        CD.f.openPage(DD)
      }, uD = [{
        key: OF(VD.p.SETTINGS),
        page: VD.p.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: DD("general:settings"),
        name: ZF(DD("general:settings")),
        open: ID(VD.p.SETTINGS),
        Shown: null
      }];
      if (TD && !mD || uD.push({
          key: OF(VD.p.CUSTOMISATION),
          page: VD.p.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: DD("general:customize"),
          name: ZF(DD("general:customize")),
          open: ID(VD.p.CUSTOMISATION),
          Shown: null
        }), nD.featureFlags.useSocialFeatures && uD.push({
          key: OF(VD.p.SOCIAL),
          page: VD.p.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: DD("socialBar:social"),
          name: ZF(DD("socialBar:social"), (0, mE.jsx)(ju.d, {})),
          open: () => {
            (0, JD.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), CD.f.openPage(VD.p.SOCIAL)
          },
          Shown: null
        }), aD) {
        const ED = null !== aD.gifting;
        uD.push({
          key: OF(VD.p.SEASON_PASS),
          page: VD.p.SEASON_PASS,
          seasonPassTab: ED ? "pass" : null,
          icon: "ticket-perforated",
          title: DD("seasonPass:title"),
          name: ZF(DD("seasonPass:title")),
          open: () => {
            (0, oC.b)("menuTab")
          },
          Shown: null
        }), ED && uD.push({
          key: `${OF(VD.p.SEASON_PASS)}_gifting`,
          page: VD.p.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: DD("seasonPass:giftingTab"),
          name: ZF(DD("seasonPass:giftingTab")),
          open: () => {
            (0, oC.b)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (AI) {
        const {
          Label: DD,
          Shown: ED
        } = AI;
        uD.push({
          key: OF(VD.G),
          page: VD.G,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: ED => (0, mE.jsx)(DD, {
            nameClassName: ED
          }),
          open: ID(VD.G),
          Shown: ED
        })
      }
      return cD.shown && uD.push({
        key: OF(VD.p.COSMETIC_SHOP),
        page: VD.p.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: DD("store:title"),
        name: ZF(DD("store:title"), (0, mE.jsx)(dI, {
          badge: cD.badge
        })),
        open: ID(VD.p.COSMETIC_SHOP),
        Shown: null
      }), kD && uD.push({
        key: OF(VD.p.LOBBY_LEADERBOARD),
        page: VD.p.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: Du.l.icon,
        title: DD("general:lobby"),
        name: ZF(DD("general:lobby")),
        open: Du.l.open,
        Shown: null
      }), uD
    }

    function Dj(DD) {
      let {
        entry: ED,
        children: aD
      } = DD;
      const {
        Shown: cD
      } = ED;
      return null === cD ? (0, mE.jsx)(mE.Fragment, {
        children: aD
      }) : (0, mE.jsx)(cD, {
        children: aD
      })
    }

    function Ej(DD, ED, aD) {
      return DD.page === ED && (null === DD.seasonPassTab || DD.seasonPassTab === aD)
    }
    var aj = aD(1450);
    const cj = ["full", "named", "compact", "icons"];

    function mj(DD) {
      var ED;
      let {
        entry: aD,
        open: cD,
        joined: mD,
        inGame: kD
      } = DD;
      const TD = {
          ...kD ? {
            role: "button"
          } : (0, gD.cb)({
            focusOnClick: !1
          }),
          ...gF.g
        },
        vD = (0, Ps.g)((DD => {
          (0, gD._)(DD.currentTarget), cD || aD.open()
        }), "pointerup");
      return (0, mE.jsxs)("div", {
        ...TD,
        ...(0, JD.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: aD.key
        }, cD),
        onPointerDown: DD => {
          TD.onPointerDown(DD), vD.onPointerDown(DD)
        },
        onPointerUp: DD => {
          TD.onPointerUp(DD), vD.onPointerUp(DD)
        },
        onClick: vD.onClick,
        title: null !== (ED = aD.title) && void 0 !== ED ? ED : void 0,
        "aria-current": cD ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": cD ? "true" : void 0,
        className: ya()("MenuPageTab", {
          MenuPageTabOpen: cD,
          MenuPageTabJoined: mD
        }),
        children: [(0, mE.jsx)(ZD.e, {
          name: aD.icon,
          fixedWidth: !0
        }), aD.name("MenuPageTabName")]
      })
    }

    function kj(DD) {
      let {
        page: ED
      } = DD;
      const {
        t: aD
      } = (0, sD.H)(), {
        gameState: mD
      } = (0, SD.n)(["gameState"]), kD = dF(), TD = (0, oC.g)(), [vD, nD] = (0, cD.useState)(null), [ID, uD] = (0, cD.useState)(null);
      ! function(DD, ED) {
        (0, cD.useLayoutEffect)((() => {
          if (!DD || !ED) return;
          const aD = DD.parentElement,
            cD = () => ED.offsetWidth <= DD.clientWidth + 1,
            mD = new ResizeObserver((() => {
              var DD;
              if ((0, aj.o)(window.innerWidth, window.innerHeight)) return void(aD.dataset.pageTabs = "dropdown");
              let ED = cj.indexOf(null !== (DD = aD.dataset.pageTabs) && void 0 !== DD ? DD : "");
              if (-1 === ED && (ED = void 0 === aD.dataset.pageTabs ? 0 : cj.length - 1, aD.dataset.pageTabs = cj[ED]), cD()) {
                for (; ED > 0; ED--)
                  if (aD.dataset.pageTabs = cj[ED - 1], !cD()) return void(aD.dataset.pageTabs = cj[ED])
              } else {
                for (ED++; ED < cj.length; ED++)
                  if (aD.dataset.pageTabs = cj[ED], cD()) return;
                aD.dataset.pageTabs = "dropdown"
              }
            }));
          mD.observe(aD), mD.observe(DD), mD.observe(ED);
          for (const ED of aD.children)
            if (ED !== DD) {
              mD.observe(ED);
              for (const DD of ED.children) mD.observe(DD)
            } return () => {
            mD.disconnect(), delete aD.dataset.pageTabs
          }
        }), [DD, ED])
      }(vD, ID);
      const yD = "inGame" === mD;
      return (0, mE.jsx)("div", {
        ref: nD,
        className: "MenuPageTabs",
        children: (0, mE.jsx)("div", {
          ref: uD,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": aD("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: kD.map(((DD, aD) => (0, mE.jsx)(Dj, {
            entry: DD,
            children: (0, mE.jsx)(mj, {
              entry: DD,
              open: Ej(DD, ED, TD),
              joined: aD > 0 && kD[aD - 1].page === DD.page,
              inGame: yD
            })
          }, DD.key)))
        })
      })
    }
    var Tj = aD(2238);

    function vj(DD) {
      let {
        entryKey: ED,
        onCount: aD
      } = DD;
      return (0, cD.useEffect)((() => (aD(ED, 1), () => {
        aD(ED, -1)
      })), [ED, aD]), null
    }

    function nj(DD) {
      let {
        entry: ED,
        onTouchPick: aD
      } = DD;
      const cD = (0, Ps.g)((() => {
        aD(ED)
      }), "pointerup");
      return (0, mE.jsxs)("div", {
        ...gF.g,
        onPointerDown: DD => {
          gF.g.onPointerDown(DD), cD.onPointerDown(DD)
        },
        onPointerUp: DD => {
          gF.g.onPointerUp(DD), cD.onPointerUp(DD)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, mE.jsx)(ZD.e, {
          name: ED.icon,
          fixedWidth: !0
        }), ED.name("MenuPageTabsDropdownRowName")]
      })
    }

    function sj(DD) {
      var ED, aD;
      let {
        page: mD
      } = DD;
      const {
        t: kD
      } = (0, sD.H)(), {
        gameState: TD
      } = (0, SD.n)(["gameState"]), vD = dF(), nD = (0, oC.g)(), ID = (0, cD.useRef)(null), [uD, yD] = (0, cD.useState)((() => new Map)), CD = (0, cD.useCallback)(((DD, ED) => {
        yD((aD => {
          var cD;
          return new Map(aD).set(DD, (null !== (cD = aD.get(DD)) && void 0 !== cD ? cD : 0) + ED)
        }))
      }), []);
      (0, cD.useEffect)((() => {
        const DD = ID.current;
        return (0, Tj.c)((() => (0, Tj.x)() && (0, vc.d)(DD)))
      }), []), (0, cD.useEffect)((() => {
        const DD = ID.current,
          ED = new ResizeObserver((ED => {
            let [aD] = ED;
            0 === aD.contentRect.height && (0, vc.d)(DD)
          }));
        return ED.observe(DD), () => {
          ED.disconnect()
        }
      }), []);
      const FD = vD.filter((DD => null !== DD.Shown)),
        jD = vD.filter((DD => {
          var ED;
          return null === DD.Shown || (null !== (ED = uD.get(DD.key)) && void 0 !== ED ? ED : 0) > 0
        })),
        VD = vD.find((DD => Ej(DD, mD, nD))),
        eD = DD => {
          DD !== VD && ((0, JD.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: DD.key
          }), DD.open())
        },
        bD = DD => {
          (0, vc.d)(ID.current), eD(DD)
        };
      return (0, mE.jsxs)("div", {
        ref: ID,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: DD => {
          (0, gD._)(DD.currentTarget)
        },
        children: [FD.map((DD => (0, mE.jsx)(Dj, {
          entry: DD,
          children: (0, mE.jsx)(vj, {
            entryKey: DD.key,
            onCount: CD
          })
        }, DD.key))), (0, mE.jsx)(vc.c, {
          options: jD.map((DD => ({
            value: DD.key,
            label: (0, mE.jsx)(nj, {
              entry: DD,
              onTouchPick: bD
            })
          }))),
          value: null !== (ED = null === VD || void 0 === VD ? void 0 : VD.key) && void 0 !== ED ? ED : "",
          label: (0, mE.jsxs)(mE.Fragment, {
            children: [(0, mE.jsx)(ZD.e, {
              name: null !== (aD = null === VD || void 0 === VD ? void 0 : VD.icon) && void 0 !== aD ? aD : "layer-group",
              fixedWidth: !0
            }), (0, mE.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === VD || void 0 === VD ? void 0 : VD.name("MenuPageTabsDropdownName"), void 0 === VD && (0, mE.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: kD("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== TD,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: DD => {
            const ED = jD.find((ED => ED.key === DD.value));
            eD(ED)
          }
        })]
      })
    }
    var Ij = aD(40272),
      uj = aD(4813),
      yj = aD(40275),
      Sj = aD(40280),
      Cj = aD(40282),
      Fj = aD(1424);
    const jj = (0, cD.lazy)((() => Promise.all([aD.e(149), aD.e(271), aD.e(272), aD.e(151)]).then((() => aD(43242))).then((DD => ({
      default: DD.CodeEditor
    })))));

    function Vj() {
      CD.f.openPage(VD.p.WORLD_CODE)
    }

    function ej() {
      null === CD.f.topDialog() ? CD.f.close() : CD.f.closePage(VD.p.WORLD_CODE)
    }
    const bj = (0, cD.memo)((function(DD) {
        let {
          show: ED
        } = DD;
        const {
          gameState: aD
        } = (0, SD.n)(["gameState"]);
        return "inGame" === aD && (0, mE.jsx)(cD.Suspense, {
          fallback: null,
          children: (0, mE.jsx)(jj, {
            show: ED,
            onOpen: Vj,
            onClose: ej,
            isLobbyCode: !0
          })
        })
      })),
      Wj = (0, wI.d)() ? (0, cD.lazy)((() => Promise.all([aD.e(321), aD.e(316), aD.e(319), aD.e(323), aD.e(354), aD.e(355)]).then((() => aD(45383))))) : null,
      wj = (0, cD.memo)((function() {
        const {
          t: DD
        } = (0, sD.H)(), {
          gameState: ED,
          crosshairGameView: aD,
          everythingMenuOverLoadingScreen: TD,
          worldPanelHud: vD
        } = (0, SD.n)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), ID = (0, Ij.c)("legacyNavigationBar"), uD = (0, CD.p)(), yD = (0, Fj.e)(uD), jD = (0, FD.y)(yD), eD = (0, FD.m)(yD), WD = (0, FD.k)(uD), wD = (0, FD.d)(uD), MD = "inGame" === ED, AD = (0, Ea.usePurchasesAllowed)(), [PD, ND] = (0, cD.useState)(null), GD = (0, cD.useRef)(null), tD = (0, FD.g)(uD, VD.p.CUSTOMISATION);
        (0, cD.useEffect)((() => {
          tD && (0, JD.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, uj.c)()
          })
        }), [tD]), (0, cD.useEffect)((() => {
          !wD && SD.d.get("everythingMenuOverLoadingScreen") && SD.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [wD]);
        const KD = jD === VD.p.SHOP,
          HD = (0, cD.useRef)(null),
          QD = (0, cD.useCallback)((() => null !== HD.current && (0, aC.f)(HD.current)), []);
        (0, cD.useEffect)((() => CD.f.registerStepBack(QD)), [QD]);
        const rD = wD && !aD && null === (0, FD.K)(uD),
          qD = function(DD) {
            const {
              userContext: ED
            } = (0, kD.d)(), aD = oI("menuAdForRanks", ED !== nE.NULL_USER_CONTEXT ? (0, mC.e)(ED.getPlayerRanks()) : null, !0), cD = !(0, nD.isMobileApp)() && (0, kC.o)() && aD;
            return {
              shown: xI(DD, cD) && DD,
              mountsAd: cD
            }
          }(rD && jD !== VD.p.COSMETIC_SHOP && jD !== VD.p.WORLD_CODE),
          BD = !MD,
          RD = rD && BD;
        let XD = BD || jD === VD.G ? "1" : "0.85";
        null !== vD && (XD = "0"), (0, cD.useLayoutEffect)((() => {
          if (RD) return SD.d.set({
            menuCoversPage: !0
          }), () => {
            SD.d.set({
              menuCoversPage: !1
            })
          }
        }), [RD]), (0, Sj.d)("EverythingMenuShown", rD), (0, Sj.d)("EverythingMenuCoversPage", RD);
        const oD = (0, cD.useRef)(null),
          LD = rD && MD;
        (0, yj.c)(oD, LD && eD, ".PauseMenuLeave", "leave"), (0, yj.c)(oD, LD, ".EverythingMenuBody", "menu");
        const xD = null !== jD && !KD,
          iD = xD && jD !== VD.p.WORLD_CODE && ID,
          [zD, fD] = (0, cD.useState)(null),
          [lD, hD] = (0, cD.useState)(null),
          YD = (0, cD.useMemo)((() => ({
            page: zD,
            tabs: lD,
            body: HD,
            pageTabs: iD
          })), [zD, lD, iD]),
          [pD, ZD] = (0, cD.useState)(0),
          dD = pD > 0;
        (0, yj.c)(oD, LD && xD, dD ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const DE = (0, mE.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: hD
          }),
          EE = (0, mE.jsx)("div", {
            className: ya()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== PD,
              EverythingMenuCloseButtonInBar: xD
            }),
            "data-click-sound": "on",
            onClick: () => {
              CD.f.closeTop()
            },
            children: (0, mE.jsx)(gD.l, {
              className: "EverythingMenuCloseButton",
              padBack: null === PD
            })
          });
        return (0, mE.jsx)(dT.e, {
          showing: wD,
          globallyUniqueKey: qk.b,
          alwaysMountChildren: !0,
          keepsMovement: KD,
          doGameplayStartStopOnShow: MD && jD !== VD.p.WORLD_CODE,
          children: (0, mE.jsx)(Ev.c, {
            className: ya()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: TD,
              EverythingMenuWorldTouchControl: "touchControls" === vD
            }),
            show: rD,
            children: (0, mE.jsx)(Dv.c, {
              close: () => {
                CD.f.back()
              },
              escDoesExit: jD !== VD.p.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== PD ? ps : void 0,
              closeOnPressBackground: Zs,
              children: (0, mE.jsxs)("div", {
                className: ya()("EverythingMenu", {
                  EverythingMenuWithBar: xD && !dD,
                  EverythingMenuWithAd: qD.shown
                }),
                ref: oD,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": XD
                },
                children: [(null !== jD && !xD || eD && !MD) && null === PD && EE, null !== jD && null !== PD && (0, mD.createPortal)(EE, PD), (0, mE.jsx)("div", {
                  ref: HD,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, mE.jsx)(UD.m.Provider, {
                    value: YD,
                    children: (0, mE.jsxs)(UD.e.Provider, {
                      value: ZD,
                      children: [(WD || MD) && (0, mE.jsx)(bu, {
                        open: WD,
                        show: eD
                      }), (0, mE.jsx)(oT, {
                        show: jD === VD.p.SETTINGS
                      }), (0, mE.jsx)(OT, {
                        show: jD === VD.p.CUSTOMISATION
                      }), (0, mE.jsx)(Fs.Provider, {
                        value: ND,
                        children: (0, mE.jsx)(cD.Suspense, {
                          fallback: null,
                          children: (0, mE.jsx)(sI, {
                            show: KD
                          })
                        })
                      }), (0, mE.jsx)(bI, {
                        show: jD === VD.p.LOBBY_LEADERBOARD
                      }), AD && (0, mE.jsx)(EC, {
                        show: jD === VD.p.COSMETIC_SHOP
                      }), !AD && (0, mE.jsx)(JS, {
                        show: jD === VD.p.COSMETIC_SHOP
                      }), (0, mE.jsx)(JC, {
                        show: jD === VD.p.SOCIAL
                      }), (0, mE.jsx)(zF, {
                        show: jD === VD.p.SEASON_PASS
                      }), (0, mE.jsx)(bj, {
                        show: jD === VD.p.WORLD_CODE
                      }), Wj && jD === VD.G && (0, mE.jsx)(cD.Suspense, {
                        fallback: (0, mE.jsx)(OD.d, {}),
                        children: (0, mE.jsx)(Wj, {})
                      })]
                    })
                  })
                }), xD && (0, mE.jsxs)("div", {
                  className: ya()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: dD,
                    EverythingMenuBarWithPageTabs: iD
                  }),
                  "data-taps-while-playing": "touchControls" === vD ? "" : void 0,
                  children: [(0, mE.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!dD && (0, mE.jsx)(NI.g, {
                      place: "bar"
                    }), iD && (0, mE.jsx)(sj, {
                      page: jD
                    }), iD && DE, (0, mE.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: fD
                    })]
                  }), !iD && DE, iD && (0, mE.jsx)(kj, {
                    page: jD
                  }), (0, mE.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!MD && (0, bD.isDiscordClient)() && (0, mE.jsx)(gD.R, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, za.r)()
                      },
                      children: DD("settingsMenu:exitGame")
                    }), AD && (0, mE.jsx)(pF, {}), null === PD && EE]
                  })]
                }), (0, mE.jsx)(cD.Suspense, {
                  fallback: null,
                  children: (0, mE.jsx)(Cj.b, {})
                }), (qD.mountsAd || qD.shown) && (0, mE.jsx)(Ev.c, {
                  ref: GD,
                  className: ya()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: KD
                  }),
                  show: qD.shown,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: qD.mountsAd && (0, mE.jsx)(cC.c, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: GD
                    },
                    showing: qD.shown,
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
  40181: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sD,
      g: () => ID
    });
    const cD = aD.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      mD = aD.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      kD = aD.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      TD = aD.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      vD = aD.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      nD = new Map([
        [2100, cD],
        [5250, kD],
        [11e3, TD],
        [22e3, vD]
      ]);

    function sD(DD) {
      return nD.get(DD)
    }
    const ID = mD
  },
  40216: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD,
      e: () => VD
    });
    aD(40218);
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(1583),
      nD = aD(2012),
      sD = aD(5418),
      ID = aD(1911),
      uD = aD(4904),
      yD = aD(5819),
      SD = aD(4072),
      CD = aD(1435);

    function FD(DD) {
      let {
        endsAt: ED,
        className: aD,
        children: cD
      } = DD;
      return (0, CD.jsxs)(vD.c, {
        level: 2,
        as: "span",
        className: kD()("NewPlayerDealClock", aD),
        children: [(0, CD.jsx)(ID.e, {
          name: "hourglass"
        }), (0, CD.jsx)(sD.d, {
          toTime: ED
        }), cD]
      })
    }

    function jD(DD) {
      let {
        offered: ED,
        needsLogin: aD,
        busy: cD,
        highlight: mD,
        lit: sD,
        onBuy: ID
      } = DD;
      const {
        t: FD
      } = (0, TD.H)(), {
        pack: jD
      } = ED, VD = (0, yD.e)(ED.package), eD = FD("newPlayerDeal:split", {
        usual: jD.usualGems.toLocaleString(),
        bonus: (jD.gems - jD.usualGems).toLocaleString()
      });
      return (0, CD.jsxs)(vD.c, {
        level: 2,
        className: kD()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: mD
        }),
        children: [(0, CD.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [sD && (0, CD.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, CD.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, CD.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, CD.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, CD.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, CD.jsx)("img", {
            src: SD.c[ED.tier],
            alt: "",
            draggable: !1
          }), (0, CD.jsx)(vD.c, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: FD("newPlayerDeal:tag")
          })]
        }), (0, CD.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, CD.jsx)(uD.f, {
            className: "NewPlayerDealPackAmount",
            amount: jD.gems
          }), sD && (0, CD.jsx)(vD.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: eD
          }), !sD && (0, CD.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: eD
          })]
        }), (0, CD.jsx)(nD.m, {
          className: "NewPlayerDealBuy",
          loading: cD,
          onClick: ID,
          ariaLabel: FD("newPlayerDeal:buyLabel", {
            amount: jD.gems.toLocaleString(),
            price: VD
          }),
          children: FD(aD ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: VD
          })
        })]
      })
    }

    function VD(DD) {
      let {
        view: ED,
        needsLogin: aD,
        busy: mD,
        highlight: nD,
        lit: sD = !1,
        limitBelow: ID = !0,
        onBuy: uD
      } = DD;
      const {
        t: yD
      } = (0, TD.H)();
      return (0, CD.jsxs)("div", {
        className: kD()("NewPlayerDealPacks", ED.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [ED.packs.map(((DD, ED) => (0, CD.jsxs)(cD.Fragment, {
          children: [ED > 0 && (0, CD.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, CD.jsx)("i", {})
          }), (0, CD.jsx)(jD, {
            offered: DD,
            needsLogin: aD,
            busy: mD,
            highlight: nD === DD.pack.packageId,
            lit: sD,
            onBuy: () => {
              uD(DD)
            }
          })]
        }, DD.pack.packageId))), ID && (0, CD.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, CD.jsx)(vD.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: yD("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40225: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => tD,
      e: () => HD,
      h: () => GD
    });
    aD(40218);
    var cD = aD(5510),
      mD = aD(2040),
      kD = aD(5502),
      TD = aD(5602),
      vD = aD(5686),
      nD = aD(5667),
      sD = aD(5550),
      ID = aD(1522),
      uD = aD(1870),
      yD = aD(1454),
      SD = aD(2012),
      CD = aD(1911),
      FD = aD(4904),
      jD = aD(5435),
      VD = aD(5614),
      eD = aD(5397),
      bD = aD(5404),
      WD = aD(5409),
      wD = aD(1435);
    const MD = new vD.b(sD.getBillingClient, sD.addPurchaseRecordListener);

    function AD(DD, ED) {
      return (null === DD || !(0, eD.m)(DD)) && ((0, mD.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${ED.pack.packageId}`
      }), null !== DD && (0, eD.q)(DD), (0, VD.s)() || tD(ED.pack.gems), !0)
    }
    const PD = "newPlayerDeal";

    function ND(DD, ED) {
      const aD = DD.packs[ED];
      return void 0 === aD ? null : {
        pkg: aD.package,
        hostInput: (0, nD.b)(PD, null)
      }
    }

    function GD(DD, ED) {
      const aD = null === (0, bD.k)() && !ED;
      (0, nD.h)(aD ? ND(DD, 0) : null), (0, nD.h)(aD ? ND(DD, 1) : null)
    }

    function tD(DD) {
      uD.NotificationProvider.showCustomPopup({
        body: ED => (0, wD.jsx)(KD, {
          gems: DD,
          close: ED
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function KD(DD) {
      let {
        gems: ED,
        close: aD
      } = DD;
      const {
        t: cD
      } = (0, ID.H)();
      return (0, wD.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, wD.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, wD.jsx)(CD.e, {
            name: "circle-check"
          }), (0, wD.jsx)(FD.f, {
            amount: ED
          }), (0, wD.jsx)("span", {
            children: cD("newPlayerDeal:added")
          })]
        }), (0, wD.jsx)(SD.m, {
          className: "NewPlayerDealAddedOk",
          onClick: aD,
          children: cD("general:ok")
        })]
      })
    }

    function HD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: aD
      } = (0, yD.d)(), mD = (DD, aD) => {
        ED(), (0, kD.b)(DD, aD, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: vD,
        notice: nD,
        buy: ID
      } = (0, TD.e)(mD), uD = (0, sD.usePageBillingEligible)(aD), SD = (0, bD.k)(), CD = null === SD ? !uD : SD.guest && !aD.isLoggedIn();
      return {
        purchaseUnderWay: vD,
        notice: nD,
        needsLogin: CD,
        buyPack: function(ED, kD) {
          (0, eD.t)("new_player_deal.buy", (0, WD.b)(ED.arm, DD, kD.pack.packageId)), null === SD ? ID(function(DD) {
            return {
              sku: DD.pack.packageId,
              tier: DD.tier,
              amount: DD.pack.gems,
              bonusPercent: 0,
              package: DD.package
            }
          }(kD), null, PD, {
            followPending: !1
          }).then((DD => {
            ! function(DD, ED, aD) {
              const mD = (0, eD.c)(ED);
              switch (DD.kind) {
                case "completed":
                  AD(mD, aD);
                  break;
                case "pending":
                case "blocked":
                  MD.followForPage(DD.intentId, (() => {
                    jD.premiumCurrencyWalletStore.refresh(), AD(mD, aD)
                  }));
                  break;
                case "unknownPackage":
                  (0, eD.C)(ED, null);
                  break;
                case "failed":
                  DD.errorKey === cD.h.newPlayerDealUnavailable && (0, eD.C)(ED, null)
              }
            }(DD, aD, kD)
          })) : CD ? mD(kD.pack.packageId, null) : AD((0, eD.c)(aD), kD) && (0, VD.s)() && (0, VD.A)({
            amount: kD.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: kD.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40282: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => MD,
      e: () => PD,
      f: () => AD
    });
    var cD = aD(70),
      mD = aD(442),
      kD = aD(4967),
      TD = aD(1583),
      vD = aD(2012),
      nD = aD(1911),
      sD = aD(1522),
      ID = aD(25),
      uD = aD(1415),
      yD = aD(40291),
      SD = aD(10897),
      CD = aD(40297);
    const FD = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function jD(DD, ED) {
      const aD = 0 === DD.kills ? null : ED(1 === DD.kills && DD.finalKill ? "postMatch:potgFinalKill" : FD[Math.min(DD.kills, FD.length - 1)]);
      if (0 === DD.beds) return null !== aD && void 0 !== aD ? aD : "";
      if (null === aD) return 1 === DD.beds ? ED("postMatch:potgBedBreak") : ED("postMatch:potgBedBreaks", {
        count: String(DD.beds)
      });
      const cD = 1 === DD.beds ? ED("postMatch:potgBedBreakJoined") : ED("postMatch:potgBedBreaks", {
        count: String(DD.beds)
      });
      return ED("postMatch:potgKillsAndBeds", {
        kills: aD,
        beds: cD
      })
    }
    var VD = aD(40306),
      eD = aD(1435);
    let bD = null;
    const WD = new Set;

    function wD() {
      const DD = AD(),
        ED = function() {
          const [DD, ED] = (0, cD.useState)(bD);
          return (0, cD.useEffect)((() => {
            const DD = () => {
              ED(bD)
            };
            return WD.add(DD), DD(), () => {
              WD.delete(DD)
            }
          }), []), DD
        }(),
        aD = (0, VD.e)(),
        mD = (0, yD.i)(),
        {
          isUiHidden: kD
        } = (0, ID.n)(["isUiHidden"]);
      return null === DD || ED === DD.key || aD || mD || kD ? null : DD
    }

    function MD() {
      const DD = wD(),
        ED = function() {
          const {
            isTouchScreen: DD,
            menuStack: ED
          } = (0, ID.n)(["isTouchScreen", "menuStack"]);
          return !DD && (0, uD.d)(ED) && !(0, uD.g)(ED, mD.p.SHOP) && !(0, uD.g)(ED, mD.p.WORLD_CODE)
        }(),
        {
          crosshairGameView: aD
        } = (0, ID.n)(["crosshairGameView"]);
      return null === DD || !ED || aD ? null : (0, eD.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, eD.jsx)(PD, {
          offer: DD,
          close: () => {
            ! function(DD) {
              bD = DD;
              for (const ED of WD) ED()
            }(DD.key)
          }
        })
      })
    }

    function AD() {
      const DD = (0, kD.l)("matchReplay");
      return null !== DD && (0, SD.k)(DD.key) ? null : DD
    }

    function PD(DD) {
      let {
        offer: ED,
        close: aD
      } = DD;
      const {
        t: cD
      } = (0, sD.H)();
      return (0, eD.jsxs)(TD.c, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== ED.play && (0, eD.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, eD.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: cD("postMatch:playOfTheGame", {
              name: ED.play.name
            })
          }), (0, eD.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: jD(ED.play, cD)
          })]
        }), (0, eD.jsxs)(vD.i, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var DD, aD;
            (0, SD.o)(ED.key, null !== (DD = null === (aD = ED.play) || void 0 === aD ? void 0 : aD.playerEntityId) && void 0 !== DD ? DD : null).catch(CD.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, eD.jsx)(nD.e, {
            name: "play"
          }), " ", null !== ED.play ? cD("postMatch:watch") : cD("postMatch:watchMatch")]
        }), void 0 !== aD && (0, eD.jsx)(vD.l, {
          className: "MatchReplayCardClose",
          onClick: aD,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39741: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => SD
    });
    var cD = aD(70),
      mD = aD(1574),
      kD = aD(1522),
      TD = aD(104),
      vD = aD(39746),
      nD = aD(1454),
      sD = aD(2012),
      ID = aD(2361),
      uD = aD(1911),
      yD = aD(1435);

    function SD(DD) {
      var ED;
      let {
        onRenamed: aD,
        passEscape: SD = !1,
        autoFocus: CD = !1
      } = DD;
      const {
        t: FD
      } = (0, kD.H)(), {
        userContext: jD
      } = (0, nD.d)(), [VD, eD] = (0, cD.useState)(null !== (ED = jD.getPlayerName()) && void 0 !== ED ? ED : ""), [bD, WD] = (0, cD.useState)(null), [wD, MD] = (0, cD.useState)(!1), AD = (0, cD.useRef)(null), PD = (0, cD.useRef)(aD);
      PD.current = aD;
      const ND = (0, cD.useRef)(!0);

      function GD(DD) {
        DD !== VD && ((0, mD.o)(DD) ? (DD = (0, mD.p)(DD), WD(FD("homePage:nameCharacters"))) : WD(null), AD.current && AD.current.value.slice(0, mD.j) !== DD && (AD.current.value = DD), eD(DD))
      }
      return (0, cD.useEffect)((() => (ND.current = !0, () => {
        ND.current = !1
      })), []), (0, cD.useEffect)((() => {
        var DD;
        eD(null !== (DD = jD.getPlayerName()) && void 0 !== DD ? DD : "")
      }), [jD]), (0, cD.useEffect)((() => {
        const DD = AD.current;
        CD && DD && (DD.focus(), DD.setSelectionRange(DD.value.length, DD.value.length))
      }), []), (0, yD.jsxs)(yD.Fragment, {
        children: [(0, yD.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, yD.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [TD.featureFlags.canChangeName && (0, yD.jsx)(ID.c, {
              className: "EnterName",
              placeholderText: FD("homePage:enterName"),
              maxLength: mD.j,
              defaultValue: VD,
              onValueChange: DD => {
                GD(DD)
              },
              forcedText: wD || !TD.featureFlags.canChangeName ? VD : null,
              blurOnEnter: !0,
              passEscape: SD,
              domRef: AD
            }), (0, yD.jsx)(sD.h, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                GD((0, mD.f)())
              },
              children: (0, yD.jsx)(uD.e, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !TD.featureFlags.canChangeName && (0, yD.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, mD.e)(VD, !TD.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, yD.jsx)(sD.h, {
            className: "ChooseNameButton",
            disabled: wD || VD === jD.getPlayerName(),
            onClick: () => {
              VD.length < mD.n ? WD(FD("homePage:changeNameMinLengthError", {
                length: mD.n
              })) : VD.length > mD.j ? WD(FD("homePage:changeNameMaxLengthError", {
                length: mD.j
              })) : (MD(!0), WD(null), (0, vD.i)(jD, VD).then((DD => {
                var ED;
                "changed" === DD.outcome && (null === (ED = PD.current) || void 0 === ED || ED.call(PD, DD.name));
                ND.current && (MD(!1), "taken" === DD.outcome ? WD(FD("homePage:nameTaken")) : "refused" === DD.outcome ? WD(DD.message) : "failed" === DD.outcome && WD(FD((0, vD.g)(DD.failure))))
              })))
            },
            children: FD("general:choose")
          })]
        }), bD && (0, yD.jsx)("div", {
          className: "ChooseAccNameError",
          children: bD
        })]
      })
    }
  },
  40088: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD
    });
    var cD = aD(1583),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(2040),
      vD = aD(2036),
      nD = aD(2935),
      sD = aD(2729),
      ID = aD(1435);

    function uD(DD) {
      return Array.isArray(DD) ? DD.map((DD => "object" === typeof DD && "style" in DD && DD.style ? {
        ...DD,
        style: {
          ...DD.style,
          colour: void 0,
          color: void 0
        }
      } : DD)) : DD
    }

    function yD(DD) {
      var ED, aD;
      let {
        title: mD,
        buttonText: yD,
        onClick: SD,
        analyticsClick: CD,
        touchPressOn: FD,
        compact: jD = !1
      } = DD;
      return (0, ID.jsxs)(cD.c, {
        level: 2,
        className: kD()("ShopHyperOffer", {
          Compact: jD
        }),
        "data-pad-focusable": !0,
        ...(0, TD.getAnalyticsClickAttributes)(CD),
        ...FD ? (0, vD.g)(SD, FD) : {
          onClick: SD
        },
        children: [(0, ID.jsx)(nD.e, {
          className: "ShopHyperOfferLogo"
        }), (0, ID.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, ID.jsx)(sD.c, {
            text: null !== (ED = uD(mD)) && void 0 !== ED ? ED : ""
          })
        }), !jD && void 0 !== yD && (0, ID.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, ID.jsx)(sD.c, {
            text: null !== (aD = uD(yD)) && void 0 !== aD ? aD : ""
          })
        })]
      })
    }
  },
  39758: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => uD,
      f: () => ID
    });
    var cD = aD(1522),
      mD = aD(104),
      kD = aD(7898),
      TD = aD(1454),
      vD = aD(2012),
      nD = aD(1911),
      sD = aD(1435);

    function ID(DD) {
      return mD.featureFlags.useLogin && (null !== DD.loggedInInfo || DD.isLoggedIn())
    }

    function uD(DD) {
      let {
        className: ED
      } = DD;
      const {
        t: aD
      } = (0, cD.H)(), {
        userContext: mD
      } = (0, TD.d)();
      return ID(mD) ? (0, sD.jsxs)(vD.R, {
        onClick: () => {
          (0, kD.c)(mD.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: mD.type
        },
        className: ED,
        children: [(0, sD.jsx)(nD.e, {
          name: "right-from-bracket"
        }), aD("auth:signOut")]
      }) : null
    }
  },
  39765: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => VD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(7789),
      TD = aD(1522),
      vD = aD(1911),
      nD = aD(2012),
      sD = aD(2062),
      ID = aD(1870),
      uD = aD(5155),
      yD = aD(1583),
      SD = aD(1435);
    const CD = {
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

    function FD(DD) {
      let {
        platform: ED
      } = DD;
      const aD = "youtube" === ED;
      return (0, SD.jsxs)("span", {
        className: mD()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: aD
        }),
        children: [aD && (0, SD.jsx)(uD.d, {
          variant: "white"
        }), !aD && (0, SD.jsx)(vD.e, {
          name: CD[ED].icon,
          kit: "brands"
        })]
      })
    }

    function jD(DD) {
      let {
        platform: ED,
        link: aD,
        editable: cD,
        userContext: mD,
        onLinksUpdated: uD
      } = DD;
      const {
        t: jD
      } = (0, TD.H)(), VD = CD[ED];
      if (!aD && !cD) return null;

      function eD() {
        var DD;
        if (!mD || !uD) return;
        ID.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: VD.name
            }
          },
          prefixText: kD.r[ED],
          placeholderText: "playBloxd",
          initialValue: null !== (DD = null === aD || void 0 === aD ? void 0 : aD.handle) && void 0 !== DD ? DD : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: aD ? "general:remove" : void 0
        }).getResult().then((async DD => {
          if ("notificationTornDown" !== DD && null !== DD) try {
            "submit" === DD.type ? await sD.b.setSocialLink(mD, ED, DD.value) : await sD.b.clearSocialLink(mD, ED), uD()
          } catch (aD) {
            console.error("Failed to update social link", aD), ID.NotificationProvider.showAlertPopup({
              title: aD.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (aD) {
        const DD = `@${aD.handle}`;
        return (0, SD.jsxs)(yD.c, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": VD.color
          },
          href: aD.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, SD.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, SD.jsx)(FD, {
              platform: ED
            }), (0, SD.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, SD.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: DD
              })
            })]
          }), cD && (0, SD.jsx)(yD.c, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, nD.cb)({
              stopPropagation: !0
            }),
            onClick: DD => {
              DD.stopPropagation(), DD.preventDefault(), eD()
            },
            children: (0, SD.jsx)(vD.e, {
              name: "pen-to-square"
            })
          }), !cD && (0, SD.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, SD.jsx)(vD.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, SD.jsxs)(yD.c, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": VD.color
        },
        ...(0, nD.cb)(),
        onClick: () => {
          eD()
        },
        children: [(0, SD.jsx)(FD, {
          platform: ED
        }), (0, SD.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, SD.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: VD.name
          }), (0, SD.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: jD("homePage:profileSocialLinkAdd")
          })]
        }), (0, SD.jsx)(yD.c, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, SD.jsx)(vD.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function VD(DD) {
      let {
        socialLinks: ED,
        editable: aD = !1,
        userContext: cD,
        onLinksUpdated: mD
      } = DD;
      if (!aD && 0 === ED.length) return null;
      const TD = new Map(ED.map((DD => [DD.platform, DD]))),
        vD = aD ? kD.o : ED.map((DD => DD.platform));
      return (0, SD.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, SD.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: vD.map((DD => (0, SD.jsx)(jD, {
            platform: DD,
            link: TD.get(DD),
            editable: aD,
            userContext: cD,
            onLinksUpdated: mD
          }, DD)))
        })
      })
    }
  },
  40174: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(1435);

    function mD(DD) {
      let {
        title: ED
      } = DD;
      return (0, cD.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, cD.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: ED
        })
      })
    }
  },
  39718: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      prefetchStoreOffers: () => vD
    });
    var cD = aD(25),
      mD = aD(5539),
      kD = aD(2490),
      TD = aD(10795);

    function vD(DD) {
      let ED = !1;
      (0, kD.d)((() => {
        (0, mD.k)();
        (ED || void 0 === DD ? "landingPage" === cD.d.get("gameState") : DD) && (0, TD.e)()
      })), ED = !0
    }
  },
  40125: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1435);

    function TD(DD) {
      let {
        owned: ED,
        total: aD
      } = DD;
      return aD <= 1 ? null : (0, kD.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: aD
        }, ((DD, aD) => (0, kD.jsx)("span", {
          className: mD()("TierPip", {
            Filled: aD < ED
          })
        }, aD)))
      })
    }
  },
  40050: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => FD,
      i: () => uD,
      k: () => CD,
      m: () => jD,
      n: () => VD
    });
    var cD = aD(70),
      mD = aD(442),
      kD = aD(25),
      TD = aD(1415),
      vD = aD(5362),
      nD = aD(5364),
      sD = aD(28);
    let ID = null;

    function uD() {
      ID = null
    }

    function yD(DD) {
      const ED = DD.getOwnedCosmeticPacks(),
        aD = (0, nD.e)(DD.dailyDrop, ED);
      return (DD, cD) => (0, vD.w)(DD, cD, ED) || (0, nD.h)(aD, DD, cD)
    }

    function SD(DD, ED) {
      const aD = {};
      for (const cD of Object.keys(DD)) {
        const mD = DD[cD];
        void 0 !== mD && ED(cD, mD) && (aD[cD] = mD)
      }
      return aD
    }

    function CD(DD, ED) {
      return null === ID || (0, TD.y)(DD) !== mD.p.CUSTOMISATION || ID.account !== ED ? null : ID
    }

    function FD(DD) {
      const ED = CD(kD.d.get("menuStack"), DD.whamm);
      if (null === ED) return null;
      const aD = function(DD, ED, aD, cD, mD) {
        const kD = {},
          TD = {};
        let vD = !1,
          nD = !1;
        for (const ID of Object.keys(DD)) {
          const sD = DD[ID];
          if (void 0 === sD || aD[ID] !== cD[ID]) continue;
          const uD = mD(ID, sD);
          ED[ID] !== sD || uD ? (kD[ID] = sD, TD[ID] = uD, vD ||= uD) : nD = !0
        }
        if (!vD) return {};
        if (!nD) return kD;
        const sD = {};
        for (const ID of Object.keys(kD)) TD[ID] && (sD[ID] = kD[ID]);
        return sD
      }(ED.triedOn, ED.lockedThen, ED.worn, DD.getPlayerCosmetics(), yD(DD));
      return {
        ...ED,
        triedOn: aD
      }
    }

    function jD(DD) {
      (0, cD.useEffect)((() => {
        uD()
      }), []);
      const [ED] = (0, cD.useState)((() => FD(DD)));
      return ED
    }

    function VD(DD, ED, aD) {
      const vD = (0, cD.useRef)({
        userContext: DD,
        state: ED,
        scrollTop: aD
      });
      vD.current = {
        userContext: DD,
        state: ED,
        scrollTop: aD
      }, (0, cD.useEffect)((() => () => {
        const DD = vD.current;
        ! function(DD, ED) {
          const aD = (0, TD.g)(DD, mD.p.CUSTOMISATION) && (0, TD.y)(DD) !== mD.p.CUSTOMISATION;
          ID = aD ? ED : null
        }(kD.d.get("menuStack"), function(DD, ED, aD, cD) {
          return {
            ...ED,
            account: DD.whamm,
            scrollTop: aD,
            worn: {
              ...DD.getPlayerCosmetics()
            },
            lockedThen: SD(ED.triedOn, cD)
          }
        }(DD.userContext, DD.state, DD.scrollTop(), yD(DD.userContext)))
      }), [])
    }
    sD.l.subscribe("appManagerUpdated|menuStack", (DD => {
      ! function(DD) {
        null === ID || (0, TD.g)(DD, mD.p.CUSTOMISATION) || (ID = null)
      }(DD)
    }))
  },
  40055: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      h: () => sD
    });
    var cD = aD(70);
    const mD = 48,
      kD = 2,
      TD = 30,
      vD = CSS.supports("content-visibility", "auto");

    function nD(DD, ED) {
      return 0 !== ED.seq && DD.includes(ED.tab) ? ED.tab : DD[0]
    }

    function sD(DD, ED, aD) {
      let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const ID = (0, cD.useRef)(null),
        uD = (0, cD.useRef)(null !== sD && void 0 !== sD ? sD : 0),
        yD = (0, cD.useRef)(sD),
        SD = (0, cD.useRef)(new Map),
        CD = (0, cD.useRef)(null),
        FD = (0, cD.useRef)(null),
        [jD, VD] = (0, cD.useState)(new Set);

      function eD() {
        null !== FD.current && (cancelAnimationFrame(FD.current), FD.current = null)
      }

      function bD(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TD;
        const vD = ID.current,
          nD = vD.scrollTop,
          sD = DD();
        vD.scrollTop = sD, uD.current = ED ? sD : vD.scrollTop;
        const yD = vD.scrollTop === nD ? cD + 1 : 0;
        if (mD <= 1 || yD > kD && (!ED || Math.abs(vD.scrollTop - sD) < 1)) return FD.current = null, void aD();
        FD.current = requestAnimationFrame((() => {
          bD(DD, ED, aD, yD, mD - 1)
        }))
      }

      function WD() {
        if (null !== FD.current) return;
        const ED = ID.current;
        uD.current = ED.scrollTop;
        const cD = ED.getBoundingClientRect().top,
          kD = ED.scrollTop + ED.clientHeight >= ED.scrollHeight - 2;
        let TD = DD[0];
        for (const aD of DD) {
          const DD = SD.current.get(aD);
          DD && (kD || DD.getBoundingClientRect().top <= cD + mD) && (TD = aD)
        }
        TD !== CD.current && (CD.current = TD, aD(TD))
      }
      return (0, cD.useEffect)((() => {
        if (vD) return;
        const DD = new Map;
        for (const [aD, cD] of SD.current) DD.set(cD, aD);
        const ED = new IntersectionObserver((ED => {
          const aD = ED.filter((DD => DD.isIntersecting));
          aD.length > 0 && VD((ED => {
            const cD = new Set(ED);
            for (const mD of aD) cD.add(DD.get(mD.target));
            return cD
          }))
        }), {
          root: ID.current,
          rootMargin: "100% 0px"
        });
        for (const aD of DD.keys()) ED.observe(aD);
        return () => {
          ED.disconnect()
        }
      }), [DD]), (0, cD.useLayoutEffect)((() => {
        const cD = yD.current;
        if (yD.current = null, null !== cD) return bD((() => cD), !0, WD), eD;
        const mD = 0 === ED.seq || DD.includes(ED.tab) || null === CD.current ? nD(DD, ED) : CD.current;
        CD.current = mD, aD(mD);
        const kD = SD.current.get(ED.tab);
        if (0 !== ED.seq && kD) {
          const DD = ID.current;
          bD((() => DD.scrollTop + kD.getBoundingClientRect().top - DD.getBoundingClientRect().top), !1, (() => {}))
        }
        return eD
      }), [ED]), {
        listRef: ID,
        scrollTop: () => uD.current,
        listProps: {
          onScroll: WD,
          onWheel: eD,
          onTouchStart: eD,
          onPointerDown: eD,
          onKeyDown: eD
        },
        isSectionDrawn: DD => vD || jD.has(DD),
        sectionRef: DD => ED => {
          ED ? SD.current.set(DD, ED) : SD.current.delete(DD)
        }
      }
    }
  },
  40138: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD,
      f: () => nD,
      g: () => vD
    });
    var cD = aD(140);
    const mD = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let kD = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      TD = mD;
    new Map, new Map, new Map;

    function vD(DD) {
      var ED;
      return null !== (ED = (0, cD.b)(kD, DD)) && void 0 !== ED ? ED : null
    }

    function nD(DD) {
      var ED;
      return null !== (ED = (0, cD.b)(TD, DD)) && void 0 !== ED ? ED : null
    }

    function sD(DD, ED) {
      const aD = DD[ED];
      return void 0 === aD || null === ("pet" === ED ? vD(aD) : nD(aD)) ? null : aD
    }
  },
  40028: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      g: () => TD,
      k: () => nD,
      o: () => sD,
      q: () => vD
    });
    var cD = aD(104),
      mD = aD(2487);
    const kD = ".bloxdreplay",
      TD = "application/octet-stream";

    function vD() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${kD}`
    }

    function nD() {
      return !(0, cD.isMobileApp)()
    }

    function sD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vD();
      return (0, mD.d)(new Blob([DD], {
        type: TD
      }), ED), ED
    }
  },
  10917: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      h: () => kD
    });
    var cD = aD(10903);
    let mD = {
      open: async () => {
        throw new Error(cD.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function kD(DD) {
      mD = DD
    }

    function TD() {
      return mD
    }
  },
  10903: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      f: () => sD,
      i: () => ID,
      j: () => nD
    });
    var cD = aD(28);
    const mD = 1500,
      kD = 1e3,
      TD = {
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
      vD = new Set(Object.values(TD).filter((DD => "Error" === DD.type)).map((DD => DD.text)));

    function nD(DD) {
      return DD instanceof Error && vD.has(DD.message) ? DD.message : void 0
    }

    function sD(DD) {
      cD.l.Ou("hideBottomMessage", DD.text)
    }

    function ID(DD) {
      var ED;
      const aD = null !== (ED = DD.timeoutMs) && void 0 !== ED ? ED : "Error" === DD.type ? mD : kD;
      cD.l.Ou("showBottomMessage", {
        message: DD.text,
        timeoutLength: aD,
        type: DD.type
      })
    }
  },
  39991: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      e: () => mD
    });
    var cD = aD(25);

    function mD(DD, ED) {
      return DD && !ED
    }

    function kD() {
      return mD(cD.d.get("isTouchScreen"), cD.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  40131: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD
    });
    const cD = (0, aD(1953).e)((DD => DD.PadLobbyShortcuts))
  },
  40128: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => jD,
      D: () => bD,
      F: () => SD,
      H: () => yD,
      I: () => nD,
      K: () => ID,
      N: () => eD,
      d: () => kD,
      g: () => mD,
      k: () => vD,
      o: () => uD,
      q: () => sD,
      s: () => TD,
      w: () => FD
    });
    var cD = aD(148);
    const mD = "bedwarsHud:",
      kD = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function TD(DD) {
      if ("" !== DD) return {
        "--team": (0, cD.K)(DD),
        "--teamText": (0, cD.N)(DD)
      }
    }

    function vD(DD) {
      return `${(0,cD.J)(DD)} Bed`
    }

    function nD(DD) {
      const ED = /^_?(\w+) Bed$/.exec(DD);
      return ED ? (0, cD.C)(ED[1]) : null
    }

    function sD(DD, ED) {
      return DD(`${mD}team_${ED}`)
    }

    function ID(DD, ED) {
      return [...DD.filter((DD => {
        let [aD] = DD;
        return aD === ED
      })), ...DD.filter((DD => {
        let [aD] = DD;
        return aD !== ED
      }))]
    }

    function uD(DD, ED) {
      return DD(`${mD}phase_${ED}`)
    }

    function yD(DD) {
      switch (DD) {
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

    function SD(DD) {
      return "slowerRespawns" === DD ? "hourglass" : "shield-halved"
    }
    const CD = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function FD(DD, ED, aD) {
      return CD.has(ED) ? DD(`${mD}upgrade_${ED}`, {
        level: (0, cD.F)(aD)
      }) : DD("alarm" === ED && aD >= 2 ? `${mD}upgrade_recallAlarm` : `${mD}upgrade_${ED}`)
    }

    function jD(DD) {
      return DD.chest ? null : kD.map((ED => {
        let aD = 0;
        for (const mD of DD.player) {
          var cD;
          if ((null === mD || void 0 === mD ? void 0 : mD.name) === ED) aD += null !== (cD = mD.amount) && void 0 !== cD ? cD : 1
        }
        return aD
      })).join(",")
    }

    function VD(DD) {
      return DD.split(",").map(Number)
    }

    function eD(DD, ED) {
      const aD = null === ED ? void 0 : VD(ED);
      return Object.fromEntries(kD.map(((ED, cD) => {
        var mD;
        const kD = DD[ED],
          TD = null !== (mD = null === kD || void 0 === kD ? void 0 : kD.amount) && void 0 !== mD ? mD : 0,
          vD = null === kD || void 0 === kD ? void 0 : kD.inventoryAmount;
        return [ED, aD && void 0 !== vD ? Math.max(0, TD + aD[cD] - vD) : TD]
      })))
    }

    function bD(DD, ED) {
      const aD = VD(ED);
      return kD.every(((ED, cD) => {
        var mD;
        return (null === (mD = DD[ED]) || void 0 === mD ? void 0 : mD.inventoryAmount) === aD[cD]
      }))
    }
  },
  8816: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD.j,
      e: () => mD,
      i: () => cD.t
    });
    var cD = aD(8818);
    const mD = [!1, !0].flatMap((DD => ["terrain", "liquid", "model", "sky"].map((ED => ({
      strict: DD,
      program: ED
    })))))
  },
  11129: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      g: () => kD
    });
    var cD = aD(44);
    const mD = "shaderPack";
    async function kD() {
      var DD;
      let ED = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (DD = await cD.d.getItem(mD, ED)) && void 0 !== DD ? DD : null
    }
  },
  39746: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => eD,
      g: () => sD,
      i: () => FD,
      m: () => CD
    });
    var cD = aD(412),
      mD = aD(1574),
      kD = aD(1530),
      TD = aD(1456),
      vD = aD(2475);
    const nD = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function sD(DD) {
      return nD[DD]
    }

    function ID(DD) {
      return (0, vD.b)(DD) ? "outdated" : DD instanceof cD.e ? 429 === DD.httpCode ? "busy" : "server" : "offline"
    }

    function uD(DD, ED, aD) {
      return (0, TD.postJsonWithMetricsCookiesAndJsonResponse)(`${kD.clientSideServerUrls.indexUrl}${ED}`, aD, {
        retries: 3
      }, DD.getMetricsCookies()).catch((DD => (console.error("Bad response from the server when trying to change name:", ED, DD), {
        outcome: "failed",
        failure: ID(DD)
      })))
    }

    function yD(DD) {
      return "outcome" in DD && "failed" === DD.outcome
    }

    function SD(DD) {
      return console.error("Error when trying to get with new name from DB", DD), {
        outcome: "refused",
        message: DD
      }
    }
    async function CD(DD) {
      const ED = await uD(DD, "/index/name/random", {});
      return yD(ED) ? ED : "err" in ED ? SD(ED.err) : (DD.setPlayerName(ED.name), {
        outcome: "changed",
        name: ED.name
      })
    }
    async function FD(DD, ED) {
      const aD = await uD(DD, "/index/name/update", {
        name: ED
      });
      return yD(aD) ? aD : "err" in aD ? SD(aD.err) : aD.nameExists ? {
        outcome: "taken"
      } : (DD.setPlayerName(ED), {
        outcome: "changed",
        name: ED
      })
    }

    function jD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const cD = 1 === ED ? 1 : 10 ** (ED - 1),
        kD = String(cD + Math.floor(aD() * (10 ** ED - cD)));
      return `${DD.slice(0,mD.j-ED)}${kD}`
    }
    const VD = [1, 2, 3, 4];
    async function eD(DD, ED) {
      const aD = await FD(DD, ED);
      if ("taken" !== aD.outcome) return aD;
      for (const cD of VD) {
        const aD = jD(ED, cD),
          mD = await FD(DD, aD);
        if ("taken" !== mD.outcome) return mD
      }
      return {
        outcome: "taken"
      }
    }
  },
  39973: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      g: () => kD,
      i: () => TD
    });
    var cD = aD(39841);
    let mD = null;

    function kD(DD) {
      mD = null === DD ? null : {
        ...DD
      }
    }

    function TD(DD) {
      return null === mD ? DD : {
        horizontal: Math.min(DD.horizontal, mD.horizontal),
        vertical: Math.min(DD.vertical, mD.vertical)
      }
    }

    function vD(DD) {
      const [ED, aD] = (0, cD.d)(DD);
      return null === mD ? [ED, aD] : [Math.max(DD[0], Math.min(ED, mD.horizontal)), Math.max(DD[1], Math.min(aD, mD.vertical))]
    }
  },
  39968: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      d: () => nD
    });
    var cD = aD(25);
    const mD = 24,
      kD = "farNametags",
      TD = 1e5;

    function vD() {
      var DD;
      return null === (DD = cD.d.get("showDistantNametags")) || void 0 === DD || DD
    }

    function nD() {
      var DD;
      return null !== (DD = function() {
        const DD = new URLSearchParams(window.location.search).get(kD),
          ED = null === DD || "" === DD ? NaN : Number(DD);
        return Number.isFinite(ED) && ED >= 0 ? Math.min(ED, TD) : null
      }()) && void 0 !== DD ? DD : vD() ? 0 : mD
    }
  },
  10494: (DD, ED, aD) => {
    function cD(DD) {
      let ED = kD[DD];
      const aD = DD.split(" ");
      if (aD.splice(aD.length - 2, 2), aD.length > 0) {
        const DD = aD.join(" "),
          cD = mD[DD];
        cD && (ED = cD)
      }
      return ED
    }
    aD.d(ED, {
      d: () => kD,
      f: () => cD
    });
    const mD = {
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
      kD = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10649: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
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
  10724: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      f: () => TD
    });
    const cD = [{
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

    function mD(DD) {
      let ED, aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof DD) {
        if (!Number.isFinite(DD)) return "0";
        if (Math.abs(DD) < 100) {
          const ED = DD < 0 ? "-" : "",
            aD = Math.abs(DD);
          return aD >= 10 ? `${ED}${aD.toFixed(1).replace(/\.0$/,"")}` : `${ED}${aD.toFixed(2).replace(/\.?0+$/,"")}`
        }
        ED = BigInt(Math.floor(DD))
      } else ED = DD;
      const mD = ED < 0n ? -ED : ED,
        kD = ED < 0n ? "-" : "",
        TD = mD.toString();
      if (TD.length <= aD) return `${kD}${TD}`;
      const vD = 3 * Math.floor((TD.length - 1) / 3);
      if (vD < 3) return `${kD}${TD}`;
      if (vD > 3 * cD.length) {
        const DD = TD[0],
          ED = TD.slice(1, 3).replace(/0+$/, "");
        return `${kD}${ED?`${DD}.${ED}`:DD}e${TD.length-1}`
      }
      const {
        threshold: nD,
        suffix: sD
      } = cD[cD.length - vD / 3], ID = mD / nD, uD = Number(1000n * (mD % nD) / nD), yD = Number(ID) + uD / 1e3;
      let SD;
      return SD = yD >= 100 ? Math.floor(yD).toString() : yD >= 10 ? yD.toFixed(1).replace(/\.0$/, "") : yD.toFixed(2).replace(/\.?0+$/, ""), `${kD}${SD}${sD}`
    }
    const kD = cD.map((DD => {
      let {
        threshold: ED,
        suffix: aD
      } = DD;
      return {
        threshold: Number(ED),
        suffix: aD
      }
    })).filter((DD => {
      let {
        threshold: ED
      } = DD;
      return Number.isFinite(ED)
    }));

    function TD(DD) {
      const ED = Math.abs(DD),
        aD = DD < 0 ? "-" : "";
      for (const {
          threshold: cD,
          suffix: mD
        }
        of kD)
        if (ED >= cD) {
          const DD = ED / cD;
          if (DD >= 1e3) return `${aD}${ED.toExponential(2).replace("e+","e")}`;
          let kD;
          return kD = DD >= 100 ? Math.floor(DD).toString() : DD >= 10 ? DD.toFixed(1).replace(/\.0$/, "") : DD.toFixed(2).replace(/\.?0+$/, ""), `${aD}${kD}${mD}`
        } return `${aD}${ED}`
    }
  },
  39841: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(879);

    function mD(DD) {
      return [Math.max(cD.f.maxChunkHorizAddDistance, DD[0]), Math.max(cD.f.maxChunkVertAddDistance, DD[1])]
    }
  },
  10489: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD,
      e: () => VD,
      f: () => CD,
      j: () => uD,
      n: () => yD
    });
    var cD = aD(10491),
      mD = aD(10498),
      kD = aD(10494),
      TD = aD(140);
    const vD = new Set(["Air", "Unloaded", "temp"]),
      nD = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      sD = new Set(cD.e);

    function ID(DD) {
      var ED;
      return !vD.has(DD) && !nD.test(DD) && (null === (ED = (0, TD.b)(mD.i, DD)) || void 0 === ED ? void 0 : ED.name) === DD
    }

    function uD(DD) {
      return sD.has(DD)
    }

    function yD(DD) {
      return ID(DD) || uD(DD)
    }
    const SD = ["SuperGem", "MemberCore"];

    function CD(DD) {
      return SD.includes(DD)
    }
    let FD = null;

    function jD() {
      return null === FD && (mD.h.finish(), FD = Object.keys(mD.i).filter(ID).sort(((DD, ED) => Number(void 0 === mD.i[DD].type) - Number(void 0 === mD.i[ED].type)))), FD
    }

    function VD(DD) {
      var ED, aD;
      return ("GrayscaleArmour" === (null === (ED = (0, TD.b)(mD.i, DD)) || void 0 === ED ? void 0 : ED.type) || Object.hasOwn(kD.d, DD)) && null !== (aD = (0, kD.f)(DD)) && void 0 !== aD ? aD : null
    }
  },
  10491: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      e: () => mD
    });
    const cD = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      mD = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10632: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      f: () => kD
    });
    var cD = aD(10551);
    const mD = "Air",
      kD = new cD.f(mD, 0, "", (0, cD.k)(""))
  },
  40229: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = 10
  },
  40044: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      e: () => mD,
      i: () => vD,
      j: () => kD,
      n: () => TD
    });
    const cD = 4194304,
      mD = 16777216,
      kD = 25,
      TD = 4096,
      vD = 8192
  },
  40036: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      h: () => nD,
      j: () => mD,
      l: () => vD,
      m: () => TD,
      q: () => ID,
      s: () => sD,
      u: () => uD
    });
    var cD = aD(40044);
    const mD = "/v1/part",
      kD = "/v1/finish",
      TD = "/v1/release",
      vD = "/v1/relay",
      nD = cD.b,
      sD = 6e4,
      ID = 15e3;

    function uD(DD) {
      return Math.ceil(DD / 16384 * 1e3)
    }
  },
  40218: () => {},
  8818: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => ID,
      D: () => yD,
      d: () => vD,
      f: () => TD,
      j: () => cD,
      n: () => FD,
      p: () => uD,
      t: () => mD,
      w: () => kD,
      y: () => sD
    });
    const cD = 5;

    function mD(DD) {
      return DD === cD
    }

    function kD(DD) {
      return [...DD.features]
    }
    const TD = 262144,
      vD = 256,
      nD = 256;

    function sD(DD) {
      if ("object" !== typeof DD || null === DD || Array.isArray(DD)) return "The pack has no files.";
      const ED = [];
      for (const [aD, cD] of Object.entries(DD)) {
        if ("string" !== typeof cD) return `${aD} isn't text.`;
        ED.push({
          path: aD,
          source: cD
        })
      }
      return ED.sort(((DD, ED) => uD(DD.path, ED.path))),
        function(DD) {
          if (0 === DD.length) return "The pack has no .wgsl files.";
          if (DD.length > vD) return `The pack has more than ${vD} .wgsl files.`;
          const ED = new Set;
          for (const {
              path: aD
            }
            of DD) {
            const DD = SD(aD);
            if (null !== DD) return DD;
            if (ED.has(aD)) return `The pack has two files at ${aD}.`;
            ED.add(aD)
          }
          return yD(DD) > TD ? `The pack's .wgsl files are over ${TD/1024} KB in total.` : null
        }(ED) ?? ED
    }

    function ID(DD) {
      const ED = {};
      for (const aD of DD) ED[aD.path] = aD.source;
      return ED
    }

    function uD(DD, ED) {
      return DD < ED ? -1 : DD > ED ? 1 : 0
    }

    function yD(DD) {
      const ED = new TextEncoder;
      let aD = 0;
      for (const {
          source: cD
        }
        of DD) aD += ED.encode(cD).byteLength;
      return aD
    }

    function SD(DD) {
      if (!DD.toLowerCase().endsWith(".wgsl")) return `${DD} isn't a .wgsl file.`;
      if (DD.length > nD) return `A file path is over ${nD} characters.`;
      if (DD.includes("\\") || /[\u0000-\u001f]/.test(DD)) return `${DD} isn't a valid file path.`;
      return DD.split("/").some((DD => "" === DD || "." === DD || ".." === DD)) ? `${DD} isn't a valid file path.` : null
    }
    const CD = /^(.*)\[rot\[([1-4])$/;

    function FD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const cD = new Map;
      ED.forEach(((DD, ED) => {
        let {
          numAnimStates: aD,
          animStartIdx: mD
        } = DD;
        for (let kD = 1; kD < aD; kD++) cD.set(mD + kD - 1, ED)
      }));
      const mD = Object.entries(DD),
        kD = new Map;
      for (const [FD, jD] of mD) {
        const DD = CD.exec(FD);
        "1" === DD?.[2] && kD.set(DD[1], jD + 1)
      }
      const TD = DD => {
          const ED = CD.exec(DD);
          return ED && kD.has(ED[1]) ? {
            root: ED[1],
            rotation: Number(ED[2]) - 1
          } : null
        },
        vD = new Set(mD.map((DD => {
          let [ED] = DD;
          return TD(ED)?.root ?? ED
        }))),
        nD = (DD, aD) => {
          const cD = DD.replace(/_?0$/, "");
          return (ED[aD]?.numAnimStates ?? 0) > 1 && !vD.has(cD) ? cD : DD
        },
        sD = new Map;
      for (const [CD, FD] of mD) sD.set(FD, nD(TD(CD)?.root ?? CD, FD));
      const ID = mD.reduce(((DD, ED) => {
          let [, aD] = ED;
          return Math.max(DD, aD + 1)
        }), 0),
        uD = Array.from({
          length: ID
        }, ((DD, ED) => ({
          id: ED + 1,
          rotation: 0
        }))),
        yD = new Map,
        SD = new Map;
      for (const [CD, FD] of mD) {
        const DD = TD(CD),
          ED = cD.get(FD);
        if (void 0 !== ED) {
          const aD = sD.get(ED);
          SD.set(CD, {
            name: CD,
            texture: aD,
            kind: "frame"
          }), DD && !SD.has(DD.root) && SD.set(DD.root, {
            name: DD.root,
            texture: aD,
            kind: "frame"
          });
          continue
        }
        const aD = sD.get(FD),
          mD = DD?.root ?? CD;
        if (aD !== mD && SD.set(mD, {
            name: mD,
            texture: aD,
            kind: "frame"
          }), DD) {
          const ED = kD.get(DD.root);
          uD[FD] = {
            id: ED,
            rotation: DD.rotation
          }, yD.set(aD, ED), SD.set(CD, {
            name: CD,
            texture: aD,
            kind: "rotation"
          })
        } else yD.set(aD, FD + 1)
      }
      for (const CD of yD.keys()) SD.delete(CD);
      for (const [CD, FD] of aD) {
        const DD = yD.get(FD);
        void 0 === DD || yD.has(CD) || (yD.set(CD, DD), SD.delete(CD))
      }
      return {
        named: [...yD].sort(((DD, ED) => {
          let [aD] = DD, [cD] = ED;
          return aD < cD ? -1 : aD > cD ? 1 : 0
        })).map((DD => {
          let [ED, aD] = DD;
          return {
            name: ED,
            id: aD
          }
        })),
        aliases: [...SD.values()],
        layers: uD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);