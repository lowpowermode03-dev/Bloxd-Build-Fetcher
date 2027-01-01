export const id = 109;
export const ids = [109, 290, 299];
export const modules = {
  40135: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(81);
    const wC = 2e3,
      cC = 10;

    function gC(CC) {
      let {
        waiting: FC,
        store: zC,
        data: gC,
        arrived: yC,
        onArrived: kC,
        onGaveUp: GC
      } = CC;
      const vC = (0, IC.useRef)({
        arrived: yC,
        onArrived: kC,
        onGaveUp: GC
      });
      vC.current = {
        arrived: yC,
        onArrived: kC,
        onGaveUp: GC
      }, (0, IC.useEffect)((() => {
        FC && vC.current.arrived(gC) && vC.current.onArrived()
      }), [FC, gC]), (0, IC.useEffect)((() => {
        if (!FC) return;
        let CC, IC = !1,
          gC = 0;
        const yC = () => {
            CC = setTimeout((() => {
              kC()
            }), wC)
          },
          kC = async () => {
            gC++, await zC.refresh(), IC || vC.current.arrived(zC.getState().data) || (gC >= cC ? vC.current.onGaveUp() : yC())
          };
        return yC(), () => {
          IC = !0, clearTimeout(CC)
        }
      }), [FC, zC])
    }
  },
  39789: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      EverythingMenu: () => wf
    });
    var IC = zC(81),
      wC = zC(98),
      cC = zC(1473),
      gC = zC(1282),
      yC = zC(5096),
      kC = zC(119),
      GC = zC(1598),
      vC = zC(2744),
      pC = zC(7783),
      nC = zC(1937),
      MC = zC(29),
      NC = zC(1426),
      iC = zC(1435),
      tC = zC(1981),
      JC = zC(481),
      fC = zC(467),
      UC = zC(921),
      SC = zC(39796),
      PC = zC(2707),
      WC = zC(6057),
      VC = zC(1930),
      aC = zC(53),
      HC = zC(7646);
    const RC = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function OC(CC) {
      return RC.has(CC) ? vC.gameBridge.lookup("xW", null) : null
    }

    function bC(CC) {
      if (!(0, fC.C)(MC.b.get("clientEscMenuOptions")[CC])) return MC.b.get("clientEscMenuOptions")[CC];
      const FC = OC(CC);
      return null !== FC ? FC[RC.get(CC)] : aC.k.getItem(CC)
    }

    function xC(CC, FC) {
      if ((0, fC.C)(aC.k.getItem(CC))) return null;
      const zC = "vertical" === RC.get(CC) ? 1 : 0;
      return (0, PC.c)((0, pC.f)()[zC], FC[zC], (0, SC.c)(FC)[zC])
    }

    function ZC(CC, FC, zC) {
      return null !== zC && CC >= FC && zC > CC
    }

    function EC(CC) {
      let FC, zC = null;
      const IC = {
        own(IC) {
          const wC = xC(CC, IC);
          return void 0 !== FC && wC === FC || (zC = wC), zC
        },
        toSave(CC, zC, wC) {
          const cC = IC.own(wC);
          return FC = ZC(CC, zC, cC) ? cC : CC, FC
        }
      };
      return IC
    }

    function QC(CC, FC, zC) {
      return IC => {
        const wC = FC.own(zC);
        return ZC(IC, CC, wC) ? `\u2066${`${wC}\xa0\u2192\xa0${IC}`}\u2069` : String(IC)
      }
    }

    function DC(CC, FC) {
      return !0 === CC.showFog && CC.fogChunkDistance > FC
    }

    function uC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FC;
      if ("useTouchControls" === CC) return void(0, HC.e)(FC);
      CC in MC.b.get("clientEscMenuOptions") && MC.b.setClientEscMenuOptions({
        [CC]: FC
      });
      const IC = OC(CC);
      null !== IC && vC.gameBridge.send("setChunkAddDistance", {
        ...IC,
        [RC.get(CC)]: FC
      }), aC.k.setItem(CC, zC)
    }
    var qC = zC(984),
      dC = zC(2028);
    const hC = /party\s*voice/i;
    let TC = !1;

    function BC(CC) {
      return Object.keys(CC).some((CC => CC.startsWith("__reactFiber$")))
    }
    const XC = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function mC(CC) {
      const FC = new Set;
      for (const zC of CC.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) FC.add(zC);
      for (const zC of [CC, ...CC.querySelectorAll(XC)])
        for (const CC of zC.children) FC.add(CC);
      return [...FC]
    }

    function LC(CC) {
      var FC;
      return (null !== (FC = CC.textContent) && void 0 !== FC ? FC : "").replace(/\s+/g, " ").trim()
    }

    function lC(CC) {
      for (const FC of mC(CC))
        if (!BC(FC) || !FC.matches(XC) && hC.test(LC(FC))) return FC;
      return null
    }

    function eC(CC) {
      return CC.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const sC = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function jC(CC) {
      const FC = document.createTreeWalker(CC, NodeFilter.SHOW_TEXT, {
        acceptNode: CC => {
          var FC, zC;
          return sC.has(null !== (FC = null === (zC = CC.parentElement) || void 0 === zC ? void 0 : zC.tagName.toUpperCase()) && void 0 !== FC ? FC : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let cC = FC.nextNode(); null !== cC; cC = FC.nextNode()) {
        var zC;
        const CC = (null !== (zC = cC.textContent) && void 0 !== zC ? zC : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== CC) {
          var IC, wC;
          return (null !== (IC = null === (wC = CC.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === wC ? void 0 : wC[0]) && void 0 !== IC ? IC : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function KC(CC, FC) {
      const zC = eC(FC).slice(0, 40) || "blank";
      return `${(eC(CC.toLowerCase())||"none").slice(0,Math.max(23,qC.zb-1-zC.length))}:${zC}`.slice(0, qC.zb)
    }

    function YC(CC) {
      if (TC) return () => {};
      let FC = null,
        zC = null;
      const IC = () => {
          var CC;
          null !== zC && (clearTimeout(zC), zC = null), null === (CC = FC) || void 0 === CC || CC.disconnect(), FC = null
        },
        wC = () => {
          const FC = lC(CC);
          null !== FC && (TC = !0, IC(), (0, dC.reportAnalyticsClick)({
            id: "settings.unknown_tab_seen",
            value: KC(window.location.hostname, jC(FC))
          }))
        };
      return zC = setTimeout((() => {
        zC = null, wC(), TC || (FC = new MutationObserver(wC), FC.observe(CC, {
          childList: !0,
          subtree: !0
        }))
      }), 2e3), IC
    }
    var rC = zC(7438),
      AC = zC(39800),
      oC = zC(39802),
      CF = zC(1992);
    const FF = "SettingsClearOfBalance";

    function zF(CC, FC, zC) {
      return null === zC || zC.bottom <= CC.top || FC.right <= zC.right
    }
    var IF = zC(1918),
      wF = zC(8065),
      cF = zC(2346),
      gF = zC(2009),
      yF = zC(11421),
      kF = zC(39836),
      GF = zC(5338),
      vF = zC(1449);

    function pF(CC) {
      let {
        setApplySettingsCallback: FC
      } = CC;
      const {
        clientEscMenuOptions: zC
      } = (0, MC.q)(["clientEscMenuOptions"]), [wC, cC] = (0, IC.useState)(!1), [gC, yC] = (0, IC.useState)(!1), [kC, GC] = (0, IC.useState)(6400), [vC, pC] = (0, IC.useState)(3600), [nC, NC] = (0, IC.useState)(!1), [iC, tC] = (0, IC.useState)(!1);

      function JC(CC) {
        const FC = "screenshot" === CC ? yC : cC;
        FC(!0);
        const zC = nC ? "normals" : iC ? "depth" : null;
        kF.devTools.downloadScene(CC, {
          width: kC,
          height: vC,
          colouring: zC
        }).catch((CC => {
          console.error("Couldn't download the scene", CC)
        })).finally((() => {
          FC(!1)
        }))
      }
      return (0, vF.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, vF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, vF.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, vF.jsx)(CF.h, {
            onClick: GF.i,
            children: "Open Console"
          })]
        }), (0, vF.jsx)(yF.d, {
          label: "Disable Ambient Occlusion",
          checked: zC.disableAmbientOcclusion,
          onClick: CC => {
            MC.b.setClientEscMenuOptions({
              disableAmbientOcclusion: CC
            }), FC(yF.k)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), kF.devTools.supports("ambientLight") && (0, vF.jsx)(yF.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: zC.ambientLightIntensity,
          onChange: CC => {
            kF.devTools.setAmbientLightIntensity(CC).then((() => {
              MC.b.setClientEscMenuOptions({
                ambientLightIntensity: CC
              })
            })).catch((CC => {
              console.error("Couldn't set the ambient light", CC)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), kF.devTools.supports("weaponRaycasts") && (0, vF.jsx)(yF.d, {
          label: "Show Weapon Raycasts",
          checked: zC.showWeaponRaycasts,
          onClick: CC => {
            MC.b.setClientEscMenuOptions({
              showWeaponRaycasts: CC
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, vF.jsx)(yF.d, {
          label: "Hide Nametags",
          checked: zC.hideNametags,
          onClick: CC => {
            MC.b.setClientEscMenuOptions({
              hideNametags: CC
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), kF.devTools.supports("sceneDownload") && (0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, vF.jsx)(yF.d, {
            label: "Apply normal-based coloring",
            checked: nC,
            onClick: CC => {
              NC(CC), CC && tC(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, vF.jsx)(yF.d, {
            label: "Apply depth-based coloring",
            checked: iC,
            onClick: CC => {
              tC(CC), CC && NC(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, vF.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, vF.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, vF.jsx)(cF.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (CC, FC) => {
                const zC = parseInt(CC) || 6400;
                GC(zC)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: kC.toString()
            }), (0, vF.jsx)("span", {
              children: "X"
            }), (0, vF.jsx)(cF.e, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (CC, FC) => {
                const zC = parseInt(CC) || 3600;
                pC(zC)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: vC.toString()
            }), (0, vF.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, vF.jsxs)(CF.h, {
                onClick: () => {
                  JC("screenshot")
                },
                disabled: gC,
                children: [gC && (0, vF.jsx)(gF.b, {}), "Download Screenshot"]
              }), (0, vF.jsxs)(CF.h, {
                onClick: () => {
                  JC("glb")
                },
                disabled: wC,
                children: [wC && (0, vF.jsx)(gF.b, {}), "Download GLB"]
              })]
            })]
          }), (0, vF.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var nF = zC(4841),
      MF = zC(6497),
      NF = zC(1479),
      iF = zC(39711),
      tF = zC(5823),
      JF = zC(5845),
      fF = zC(1631),
      UF = zC(822),
      SF = zC(2068),
      PF = zC(5369);

    function WF() {
      const {
        t: CC
      } = (0, GC.D)(), {
        userContext: FC
      } = (0, cC.d)(), zC = (0, SF.useNavigatePreserveSearch)();
      return (0, vF.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, vF.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, fF.d)(FC.getPlayerName(), !kC.featureFlags.canSeeRealPlayerNames)
        }), (0, vF.jsxs)(CF.bb, {
          className: "AccountSettingsEditName",
          title: CC("playerProfile:changeName"),
          onClick: () => {
            (0, PF.i)(), zC((0, UF.f)({
              name: FC.getPlayerName()
            }), {
              state: PF.e
            })
          },
          children: [(0, vF.jsx)(IF.d, {
            name: "pen"
          }), " ", CC("general:edit")]
        })]
      })
    }
    var VF = zC(5351),
      aF = zC(453),
      HF = zC(2980),
      RF = zC(3150),
      OF = zC(39699),
      bF = zC(7384),
      xF = zC(2052),
      ZF = zC(169),
      EF = zC(433),
      QF = zC(4990),
      DF = zC(2904),
      uF = zC(7596),
      qF = zC(840),
      dF = zC(5625),
      hF = zC(1874),
      TF = zC(5539),
      BF = zC(6136),
      XF = zC(6051);

    function mF(CC) {
      let {
        preview: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), IC = (0, BF.e)().retiredRankRefundTextKey, wC = (0, XF.k)(FC, IC), cC = FC.premiumCurrency.toLocaleString();
      return (0, vF.jsx)(vF.Fragment, {
        children: zC(IC, {
          time: wC,
          amount: cC,
          superFriendLimit: (0, qF.d)([EF.q.rank]),
          friendLimit: (0, qF.d)([])
        })
      })
    }

    function LF(CC, FC) {
      hF.NotificationProvider.showAlertPopup({
        title: CC,
        textOpts: FC,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function lF(CC, FC, zC) {
      const IC = FC instanceof aF.b ? FC.errorMessageForUser : null;
      null === IC && console.error(`Retired rank refund: ${CC} failed:`, FC), LF(null !== IC && void 0 !== IC ? IC : zC)
    }
    async function eF() {
      let CC;
      try {
        CC = await (0, dF.j)()
      } catch (FC) {
        return void lF("loading the preview", FC, "store:rankCheckFailed")
      }
      if (!0 === await hF.NotificationProvider.showPromptPopup({
          title: "store:retiredRankRefundTitle",
          subtitle: (0, vF.jsx)(mF, {
            preview: CC
          }),
          confirmText: "store:retiredRankRefundConfirm",
          cancelText: "general:cancel",
          unlockPointerKey: "retiredRankRefundConfirm"
        }).getResult()) try {
        const CC = await (0, dF.p)();
        (await NF.userContextManager.getCurrentUserContext()).setRanks(CC.ranks), TF.premiumCurrencyWalletStore.refresh(), LF("store:retiredRankRefunded", {
          title: {
            amount: CC.premiumCurrency.toLocaleString()
          }
        })
      } catch (FC) {
        lF("refunding", FC, "store:retiredRankRefundFailed")
      }
    }

    function sF(CC) {
      let {
        className: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), [wC, cC] = (0, IC.useState)(!1);
      return (0, vF.jsx)(CF.k, {
        className: FC,
        loading: wC,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          cC(!0), eF().finally((() => {
            cC(!1)
          }))
        },
        children: zC("store:retiredRankRefund")
      })
    }
    var jF = zC(1684),
      KF = zC(3008),
      YF = zC(7581),
      rF = zC(7588);

    function AF() {
      var CC;
      return (0, KF.c)(jF.ac, (null !== (CC = (0, rF.e)()) && void 0 !== CC ? CC : YF.j).settingsLine)
    }
    var oF = zC(7456),
      Cz = zC(5828),
      Fz = zC(5726),
      zz = zC(2883),
      Iz = zC(10975);

    function wz() {
      const {
        userContext: CC
      } = (0, cC.d)(), {
        superRankInfo: FC
      } = CC, zC = (0, ZF.ic)(FC) ? FC.tier : null, IC = null === zC ? null : (0, EF.i)(zC), wC = null === IC ? null : {
        entitlementId: IC,
        placementId: (0, QF.r)(EF.f.id).placementId,
        renewalPlacementIdOf: CC => (0, Fz.e)({
          productId: CC
        }) ? zz.s : null
      }, gC = (0, Iz.g)(wC, null !== zC || CC.ranksMayChange);
      return {
        ...gC,
        tierId: null === gC.subscription ? null : zC
      }
    }
    var cz = zC(6041);

    function gz(CC) {
      var FC;
      let {
        className: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), wC = wz(), cC = null === wC.tierId ? "" : IC((0, QF.r)(wC.tierId).nameKey), gC = null === (FC = wC.subscription) || void 0 === FC ? void 0 : FC.info, yC = void 0 !== gC && (0, Fz.e)({
        productId: (0, Iz.d)(gC)
      });
      return (0, vF.jsx)(cz.e, {
        management: wC,
        name: cC,
        weeklyName: yC ? IC("store:weeklyPlan", {
          rank: cC
        }) : null,
        className: zC
      })
    }
    var yz = zC(6016),
      kz = zC(4113),
      Gz = zC(5574),
      vz = zC(2846),
      pz = zC(5667),
      nz = zC(3467),
      Mz = zC(2239),
      Nz = zC(5745),
      iz = zC(6024),
      tz = zC(6004);

    function Jz(CC) {
      const {
        t: FC,
        selectedLanguage: zC
      } = (0, GC.D)(), {
        userContext: wC
      } = (0, cC.d)(), {
        superRankInfo: gC
      } = wC, yC = (0, vz.usePurchasesAllowed)(), kC = CC && ((0, ZF.ic)(gC) || wC.ranksMayChange) && yC, {
        accountId: vC,
        data: pC
      } = (0, nz.k)(Nz.b, kC);
      if ((0, IC.useEffect)((() => {
          if (kC) return Nz.b.watchAccount(), Nz.b.refreshOnPush(Mz.b, "billing")
        }), [kC]), !kC || !(0, ZF.ic)(gC) || null === pC || vC !== wC.whamm) return null;
      const nC = (0, EF.i)(gC.tier),
        MC = null === nC ? null : (0, tz.b)(pC, nC, Date.now());
      if (null === MC) return null;
      const NC = MC.renews ? "store:renewsOn" : "store:endsOn",
        iC = (0, GC.i)(zC.code, NC, MC.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        tC = (0, vz.getBillingStore)(),
        JC = null !== tC && (0, pz.f)(tC) ? (0, iz.o)(pC, tC) : null;
      return {
        text: FC(NC, {
          date: iC
        }),
        manageUrl: JC
      }
    }
    var fz = zC(6127),
      Uz = zC(6214),
      Sz = zC(1420),
      Pz = zC.n(Sz);

    function Wz(CC) {
      let {
        subscribable: FC,
        days: zC,
        price: wC,
        buying: cC,
        onBuyDays: gC
      } = CC;
      const {
        t: yC
      } = (0, GC.D)(), [kC, vC] = (0, IC.useState)(vz.subscriptionsSold), pC = (0, fz.d)(FC && kC), nC = FC && kC && !pC;
      return (0, vF.jsxs)(vF.Fragment, {
        children: [FC && (0, vF.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, vF.jsx)(Uz.e, {
            onOfferedChange: vC,
            source: "accountSettings"
          })
        }), nC && (0, vF.jsx)(fz.b, {
          days: zC,
          price: wC,
          disabled: cC,
          onClick: gC
        }), !nC && (0, vF.jsxs)(CF.q, {
          className: Pz()("AccountSettingsHyperRankProlong", {
            GemSalientB: pC
          }),
          loading: cC,
          onClick: gC,
          children: [(0, vF.jsx)(QF.j, {}), yC("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: zC,
            price: wC
          })]
        })]
      })
    }
    var Vz = zC(1644),
      az = zC(39720),
      Hz = zC(6423),
      Rz = zC(5041);

    function Oz() {
      const {
        t: CC
      } = (0, GC.D)(), {
        data: FC,
        failed: zC
      } = (0, nz.k)(Hz.e, !0);
      return 0 === (null === FC || void 0 === FC ? void 0 : FC.length) || null === FC && !zC ? null : (0, vF.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, vF.jsx)("div", {
          className: "AccountSettingsLabel",
          children: CC("paymentHistory:title")
        }), null === FC && zC && (0, vF.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: CC("paymentHistory:loadFailed")
        }), null !== FC && (0, vF.jsx)("ul", {
          className: "PaymentHistoryList",
          children: FC.map((FC => (0, vF.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, vF.jsx)(Rz.d, {
              entry: FC
            }), (0, vF.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, vF.jsx)("div", {
                children: (0, Rz.g)(CC, FC)
              }), (0, vF.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(FC.at).toLocaleDateString(), "number" === typeof FC.orderId && ` \xb7 ${CC("paymentHistory:order",{orderId:FC.orderId})}`]
              })]
            })]
          }, (0, Hz.c)(FC))))
        })]
      })
    }
    var bz = zC(2874),
      xz = zC(5993),
      Zz = zC(10954),
      Ez = zC(10961),
      Qz = zC(10967),
      Dz = zC(11003),
      uz = zC(3403),
      qz = zC(10981),
      dz = zC(5043),
      hz = zC(11001);

    function Tz() {
      return bz.e ? (0, vF.jsx)(Bz, {}) : null
    }

    function Bz() {
      var CC, FC;
      const {
        t: zC
      } = (0, GC.D)(), {
        data: IC,
        failed: wC
      } = (0, Zz.h)(), cC = (0, Iz.g)(Ez.m, !0), gC = null !== (CC = null === IC || void 0 === IC ? void 0 : IC.active) && void 0 !== CC ? CC : [], yC = (0, Qz.f)(cC), kC = (0, Ez.j)(cC.subscription, null !== (FC = null === yC || void 0 === yC ? void 0 : yC.movingTo) && void 0 !== FC ? FC : null, gC), vC = null !== IC && (IC.ownedCores > 0 || gC.length > 0) || null !== cC.subscription && (null !== IC || wC), pC = null !== IC && cC.loaded && !vC, nC = (0, hz.e)(pC);
      return vC || null !== nC ? (0, vF.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, vF.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, vF.jsx)(dz.e, {}), zC("memberCores:planName"), null !== IC && IC.ownedCores > 0 && (0, vF.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", zC("memberCores:freeCount", {
              free: String(IC.freeCores),
              owned: String(IC.ownedCores)
            }), ")"]
          })]
        }), null !== nC && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)("div", {
            className: "SettingNote",
            children: zC("memberCores:getNote")
          }), (0, vF.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, vF.jsxs)(CF.q, {
              className: "AccountSettingsMemberCoresAction",
              to: uz.h,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: NC.d,
              children: [(0, vF.jsx)(dz.e, {}), zC("memberCores:fromPrice", {
                price: (0, xz.g)(zC, nC.smallestPlan, "long")
              })]
            })
          })]
        }), vC && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)(qz.b, {
            management: cC,
            backsMemberships: null === IC || gC.length > 0
          }), null === IC && (0, vF.jsx)("div", {
            className: "SettingNote",
            children: zC("memberCores:loadFailed")
          }), gC.length > 0 && (0, vF.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, Zz.e)(IC, cC) && (0, vF.jsx)("div", {
              className: "SettingNote",
              children: zC("memberCores:coresEnded")
            }), gC.map((CC => {
              var FC;
              return (0, vF.jsx)(Dz.e, {
                delegation: CC,
                endsAt: null !== (FC = kC.get(CC.delegationId)) && void 0 !== FC ? FC : null,
                compact: !0
              }, CC.delegationId)
            }))]
          }), (0, vF.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, vF.jsx)(CF.k, {
              className: "AccountSettingsMemberCoresAction",
              to: uz.h,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: NC.d,
              children: zC("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var Xz = zC(3168),
      mz = zC(39847),
      Lz = zC(39852);

    function lz() {
      hF.NotificationProvider.showCustomPopup({
        body: CC => (0, vF.jsx)(Lz.b, {
          initialCode: null,
          onSpend: () => {
            CC(), (0, kz.o)({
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

    function ez() {
      const {
        t: CC
      } = (0, GC.D)();
      return (0, mz.h)() ? (0, vF.jsxs)("div", {
        className: "SettingBox",
        children: [(0, vF.jsx)("div", {
          className: "AccountSettingsLabel",
          children: CC("giftCardRedeem:settingsLabel")
        }), (0, vF.jsx)(Xz.b, {
          onClick: lz,
          children: CC("giftCardRedeem:link")
        })]
      }) : null
    }
    var sz = zC(6225),
      jz = zC(1574),
      Kz = zC(8020),
      Yz = zC(1229),
      rz = zC(1558),
      Az = zC(1812),
      oz = zC(3209),
      CI = zC(5274);
    const FI = {
      appStore: {
        name: iz.s.appStore,
        ...JC.uc.appStore
      },
      googlePlay: {
        name: iz.s.googlePlay,
        ...JC.uc.googlePlay
      },
      discord: {
        name: iz.s.discord,
        ...JC.uc.discord
      }
    };

    function zI(CC) {
      let {
        warnings: FC,
        subscriptions: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return (0, vF.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [FC.map((CC => (0, vF.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: IC(CC)
        }, CC))), null === zC && (0, vF.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: IC("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== zC && zC.length > 0 && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: IC("auth:deleteAccountStoreSubscriptions")
          }), (0, vF.jsx)(CI.b, {
            className: "DeleteAccountSubtitleLinks",
            links: zC.map((CC => {
              let {
                store: FC,
                managementUrl: zC
              } = CC;
              return {
                ...FI[FC],
                url: zC
              }
            }))
          })]
        })]
      })
    }

    function II(CC) {
      let {
        deletion: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, GC.D)(), wC = CC => null === CC ? "" : (0, GC.i)(IC.code, FC.message, CC, {
        dateStyle: "medium"
      });
      return (0, vF.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [zC(FC.message, {
          date: wC(FC.erasesAt),
          until: wC(FC.keptUntil),
          reviewDate: wC(FC.reviewAt)
        }), (0, vF.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: zC("auth:accountDeletionFooter")
        })]
      })
    }
    var wI = zC(8077);

    function cI() {
      const {
        userContext: CC,
        isUserContextUpdating: FC
      } = (0, cC.d)(), {
        t: zC
      } = (0, GC.D)(), [wC, gC] = (0, IC.useState)(!1), [yC, vC] = (0, IC.useState)(null), [pC, nC] = (0, IC.useState)(null), NC = (0, oz.c)(), iC = FC || wC, tC = wC || FC && (null === pC || void 0 === pC ? void 0 : pC.account) === CC.whamm;
      async function JC() {
        const [FC, IC] = await Promise.all([(0, iz.d)(), yI(CC)]);
        if (!NC.current) return jz.b.ok();
        const wC = (0, fF.d)(CC.getPlayerName(), !kC.featureFlags.canSeeRealPlayerNames);
        if (!0 !== await hF.NotificationProvider.showPromptPopup({
            title: "auth:deleteAccountPopupTitleNamed",
            textOpts: {
              title: {
                playerName: wC
              }
            },
            subtitle: (0, vF.jsx)(zI, {
              warnings: gI(CC.hasLogin(), IC),
              subscriptions: FC
            }),
            confirmText: "auth:deleteAccount",
            tone: "destructive",
            typedConfirm: IC ? zC("auth:deleteAccountTypedConfirm", {
              playerName: wC
            }) : void 0,
            confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
            cancelText: "general:cancel",
            cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
          }).getResult()) return jz.b.ok();
        const cC = await (0, NF.postJsonWithMetricsCookiesAndJsonResponse)(`${rz.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
          gameState: MC.b.get("gameState")
        }, {
          retries: 3
        }, CC.getMetricsCookies());
        if (cC.error) return jz.b.error(cC.error);
        const {
          deletion: gC
        } = cC;
        return await hF.NotificationProvider.showAlertPopup({
          title: "auth:accountDeletionTitle",
          subtitle: (0, vF.jsx)(II, {
            deletion: gC
          }),
          confirmText: "general:ok"
        }).getResult(), (0, UC.isDiscordClient)() && (0, Az.l)("User deleted their account"), wI.d.stopRecordingHere("the player deleted their account", {
          forget: !0
        }), nC({
          account: CC.whamm
        }), (0, Kz.e)(CC.whamm, {
          keepStoredGuest: !0
        }), jz.b.ok()
      }
      return (0, vF.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, vF.jsxs)(Xz.b, {
          onClick: async function() {
            if (!wC) {
              gC(!0);
              try {
                const CC = await JC(),
                  FC = CC.isError() ? CC.asError().message : null;
                vC(FC)
              } catch (CC) {
                console.error("Failed to delete account:", CC), vC(zC("auth:genericDeleteAccountError"))
              }
              gC(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: iC,
          children: [zC("auth:deleteAccount"), tC ? (0, vF.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, vF.jsx)(gF.b, {})
          }) : (0, vF.jsx)(IF.d, {
            name: "arrow-up-right-from-square"
          })]
        }), yC && (0, vF.jsx)("div", {
          className: "DeleteAccountError",
          children: yC
        })]
      })
    }

    function gI(CC, FC) {
      const zC = CC ? ["auth:deleteAccountPromptWarning"] : [FC ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, UC.isDiscordClient)() ? [...zC, "auth:discordActivityKickWarning"] : zC
    }
    async function yI(CC) {
      try {
        const {
          accountCreatedAt: FC
        } = await (0, Yz.p)(xF.d.getPlayerProfile(CC, {
          lowerCaseName: CC.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== FC && Date.now() - FC >= 7 * ZF.h
      } catch (FC) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", FC), !0
      }
    }
    var kI = zC(3465),
      GI = zC(3904),
      vI = zC(3896);

    function pI() {
      const {
        t: CC
      } = (0, GC.D)(), {
        blockNonFriends: FC
      } = (0, MC.q)(["blockNonFriends"]), {
        userContext: zC
      } = (0, cC.d)(), [wC, gC] = (0, IC.useState)(!1), [yC, kC] = (0, IC.useState)(!1);
      return (0, vF.jsx)(yF.d, {
        label: CC("settingsMenu:blockNonFriends"),
        circleInfoText: CC("settingsMenu:blockNonFriendsInfo"),
        note: yC ? CC("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: FC,
        disabled: wC,
        onClick: CC => {
          (0, dC.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: CC ? "on" : "off"
          }), gC(!0), kC(!1), xF.d.setBlockNonFriends(zC, CC).then((() => {
            MC.b.set({
              blockNonFriends: CC
            })
          })).catch((CC => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", CC), kC(!0)
          })).finally((() => {
            gC(!1)
          }))
        }
      })
    }

    function nI() {
      const {
        t: CC
      } = (0, GC.D)(), {
        data: FC,
        failed: zC
      } = (0, nz.k)(kI.e, !0), IC = null === FC ? null : (0, kI.f)(FC);
      return (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsx)(pI, {}), (0, vF.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, vF.jsx)("div", {
            className: "AccountSettingsLabel",
            children: CC("settingsMenu:blockedAndIgnoredPlayers")
          }), null === IC && !zC && (0, vF.jsx)(gF.b, {}), null === IC && zC && (0, vF.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [CC("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, vF.jsx)(CF.h, {
              className: "SmallTextLight",
              onClick: () => {
                kI.e.refresh()
              },
              children: CC("general:tryAgain")
            })]
          }), 0 === (null === IC || void 0 === IC ? void 0 : IC.length) && (0, vF.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: CC("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== IC && IC.length > 0 && (0, vF.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: IC.map((FC => {
              let {
                name: zC,
                exclusion: IC
              } = FC;
              const wC = vI.i[IC];
              return (0, vF.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, vF.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: zC
                }), (0, vF.jsx)(CF.k, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, GI.g)(wC, zC, {
                      chatMessage: null
                    })
                  },
                  children: CC(vI.m[wC].text)
                })]
              }, zC)
            }))
          })]
        })]
      })
    }
    const MI = (0, IC.memo)((function(CC) {
      var FC;
      let {
        inGame: zC
      } = CC;
      const {
        t: wC,
        selectedLanguage: gC
      } = (0, GC.D)(), {
        hideSocialLocationFrom: yC,
        directMessagesOff: vC,
        accountTooNewToDirectMessage: pC
      } = (0, MC.q)(["hideSocialLocationFrom", "directMessagesOff", "accountTooNewToDirectMessage"]), nC = (0, bF.f)(), NC = (0, vz.usePurchasesAllowed)(), iC = (0, sz.i)();
      (0, Cz.j)();
      const tC = (0, nF.e)(),
        {
          userContext: JC,
          isUserContextUpdating: fC
        } = (0, cC.d)();
      (0, VF.m)();
      const UC = (0, ZF.Ub)((0, GC.q)(gC.code, "general:timeLeft"), JC.superRankInfo),
        SC = null === (FC = Jz(!0)) || void 0 === FC ? void 0 : FC.text,
        PC = Date.now(),
        WC = (0, DF.g)(PC),
        VC = (0, QF.z)(PC),
        aC = (0, DF.f)(PC),
        HC = (0, QF.r)(WC.id),
        {
          purchasing: RC,
          error: OC,
          purchase: bC
        } = (0, tF.c)(JF.c),
        xC = aC && (0, vF.jsxs)(CF.q, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, Gz.b)({
              productId: VC.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, vF.jsx)(QF.j, {}), wC(HC.giftKey)]
        }),
        ZC = (0, QF.n)(JC.getPlayerRanks(), PC),
        EC = (0, QF.v)(JC.superRankInfo, PC),
        QC = AF(),
        DC = (0, oF.d)(null !== EC && void 0 !== EC ? EC : PC, "superRankEnds:settingsLine"),
        uC = WC.id !== EF.q.id || (0, ZF.ic)(JC.superRankInfo),
        qC = uC && !ZC && (0, ZF.ic)(JC.superRankInfo) ? JC.superRankInfo : null,
        hC = UC ? wC("general:timeLeft", {
          time: UC
        }) : !(uC && NC) && SC,
        [TC, BC] = (0, IC.useState)(!1),
        [XC, mC] = (0, IC.useState)(!1),
        LC = (0, IC.useRef)(null);
      (0, MF.b)(LC, zC);
      const lC = (0, HF.k)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        eC = JC !== NF.NULL_USER_CONTEXT && !JC.isLoggedIn() && 0 !== (null === lC || void 0 === lC ? void 0 : lC.length),
        [sC, jC] = (0, IC.useState)([]),
        [KC, YC] = (0, IC.useState)(!1),
        rC = JC.playerHasRank("youtuber"),
        AC = (0, IC.useCallback)((() => xF.d.getPlayerProfile(JC, {
          lowerCaseName: JC.getPlayerName().toLowerCase()
        }).then((CC => {
          jC(CC.socialLinks)
        })).catch((CC => {
          console.error("Failed to refresh social links", CC)
        }))), [JC]);
      (0, IC.useEffect)((() => {
        const CC = setInterval(tC, 1e3);
        return () => {
          clearInterval(CC)
        }
      }), [tC]), (0, IC.useEffect)((() => {
        if (!rC || fC) return;
        let CC = !1;
        return YC(!0), jC([]), xF.d.getPlayerProfile(JC, {
          lowerCaseName: JC.getPlayerName().toLowerCase()
        }).then((FC => {
          CC || jC(FC.socialLinks)
        })).catch((CC => {
          console.error("Failed to load social links", CC)
        })).finally((() => {
          CC || YC(!1)
        })), () => {
          CC = !0
        }
      }), [rC, fC, JC]);
      const oC = (0, vF.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [wC("homePage:discordNamePopupTitle"), (0, vF.jsxs)(SF.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, UF.f)({
            name: JC.getPlayerName()
          }),
          showPress: !0,
          ...(0, VF.i)(JC, {
            closeMenus: !zC,
            plainClicksOnly: !0
          }),
          children: [(0, vF.jsx)(IF.d, {
            name: "arrow-up-right-from-square"
          }), " ", wC(zC ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, vF.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [zC && (0, vF.jsx)(Vz.d, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: wC("settingsMenu:accountSettingsInGameWarning")
        }), zC && (0, vF.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [oC, (0, vF.jsx)(WF, {})]
        }), (0, vF.jsxs)("div", {
          ref: LC,
          className: Pz()("AccountSettingsLockable", {
            AccountSettingsLocked: zC
          }),
          "data-pad-ignore": zC || void 0,
          children: [!zC && (0, vF.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [oC, (0, vF.jsx)(OF.b, {})]
          }), (0, vF.jsx)(yF.d, {
            label: (() => {
              if ((0, qF.n)(yC)) {
                const CC = (0, GC.q)(gC.code, "general:timeLeft"),
                  FC = (0, ZF.Y)(CC, Date.now(), yC + qF.m);
                return `${wC("settingsMenu:hideSocialLocation")} (${wC("general:timeLeft",{time:FC})})`
              }
              return wC("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const CC = !(0, qF.n)(yC);
              (0, dC.reportAnalyticsClick)({
                id: "social.hide_location",
                value: CC ? "on" : "off"
              }), BC(!0), xF.d.setHideSocialLocation(JC, CC).then((() => {
                MC.b.set({
                  hideSocialLocationFrom: CC ? Date.now() : null
                })
              })).finally((() => {
                BC(!1)
              }))
            },
            checked: (0, qF.n)(yC),
            disabled: TC
          }), aF.A && null === nC && !pC && (0, vF.jsx)(yF.d, {
            label: wC("directMessage:allowSetting"),
            onClick: CC => {
              (0, dC.reportAnalyticsClick)({
                id: "social.allow_direct_messages",
                value: CC ? "on" : "off"
              }), mC(!0), xF.d.setDirectMessagesOff(JC, !CC).then((() => {
                MC.b.set({
                  directMessagesOff: !CC
                })
              })).catch((CC => {
                console.error("Failed to change whether friends can message the player", CC)
              })).finally((() => {
                mC(!1)
              }))
            },
            checked: !vC,
            disabled: XC
          }), rC && (0, vF.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, vF.jsx)("div", {
              className: "AccountSettingsLabel",
              children: wC("settingsMenu:socialLinks")
            }), KC && (0, vF.jsx)(gF.b, {}), !KC && (0, vF.jsx)(az.d, {
              socialLinks: sC,
              editable: !0,
              userContext: JC,
              onLinksUpdated: AC
            })]
          }), !zC && (0, vF.jsxs)("div", {
            className: "SettingBox",
            children: [(0, vF.jsx)("div", {
              className: "AccountSettingsLabel",
              children: wC(eC ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, vF.jsx)(RF.d, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, iF.h)(JC) && (0, vF.jsxs)(vF.Fragment, {
              children: [(0, vF.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, vF.jsx)(iF.d, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, vF.jsx)(cI, {})]
          }), zC && (0, vF.jsx)(cI, {}), null !== qC && (0, vF.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, vF.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, vF.jsx)(QF.f, {
                tierId: qC.tier
              })
            }), (0, vF.jsx)(gz, {})]
          }), !ZC && NC && (0, vF.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, vF.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, vF.jsx)(QF.f, {
                tierId: WC.id
              })
            }), null !== EC && (0, vF.jsx)(uF.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: EC,
              timeLeft: QC ? DC : void 0
            }), (0, vF.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, vF.jsxs)(CF.q, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, kz.o)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, vF.jsx)(QF.j, {}), wC(null !== EC ? "store:upgradeToHyperRank" : HC.getKey)]
              }), null !== EC && (0, vF.jsx)(sF, {
                className: "AccountSettingsHyperRankProlong"
              }), xC]
            }), (0, vF.jsx)(sz.b, {
              ...iC
            })]
          }), ZC && (0, vF.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, vF.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, vF.jsx)(QF.f, {
                tierId: WC.id
              }), hC && (0, vF.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", hC, ")"]
              })]
            }), uC && (0, vF.jsx)(gz, {}), NC && aC && (0, vF.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, ZF.ic)(JC.superRankInfo) && (0, vF.jsx)(Wz, {
                subscribable: WC.id === EF.f.id,
                days: VC.product.days,
                price: VC.price,
                buying: RC,
                onBuyDays: () => {
                  bC(VC.id, "accountSettings")
                }
              }), xC]
            }), OC && (0, vF.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: wC(OC)
            }), (0, vF.jsx)(sz.b, {
              ...iC
            })]
          }), (0, vF.jsx)(yz.e, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, vF.jsx)(Tz, {}), (0, vF.jsx)(ez, {}), (0, vF.jsx)(Oz, {}), kC.featureFlags.useSocialFeatures && (0, vF.jsx)(nI, {})]
        })]
      })
    }));
    var NI = zC(5141),
      iI = zC(39877),
      tI = zC(6171),
      JI = zC(1623),
      fI = zC(1977),
      UI = zC(2808),
      SI = zC(14017),
      PI = zC(39889);

    function WI() {
      const {
        t: CC
      } = (0, GC.D)();
      return (0, UI.k)("localPlayerAlive") ? (0, vF.jsx)(SI.d, {
        icon: "camera-alt",
        title: CC("screenshotMode:title"),
        sub: CC("screenshotMode:entrySub"),
        onClick: PI.d
      }) : null
    }
    var VI = zC(39900),
      aI = zC(39909);
    const HI = [.8, .9, 1, 1.1, 1.25];

    function RI(CC, FC) {
      if (null !== CC && "site" !== CC) return FC("disableChat" === CC ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    async function OI(CC) {
      if ("topRight" === CC) {
        const CC = hF.NotificationProvider.showPromptPopup({
          title: "hudInfo:topRightPopupTitle",
          subtitle: "hudInfo:topRightNote",
          confirmText: "hudInfo:topRightPopupConfirm",
          confirmTooltip: "",
          cancelText: "general:cancel",
          cancelTooltip: "",
          unlockPointerKey: "hudInfoTopRightPopup"
        });
        if (!0 !== await CC.getResult()) return
      }
      MC.b.setClientEscMenuOptions({
        hudInfoPosition: CC
      })
    }
    const bI = (0, IC.memo)((function(CC) {
      let {
        inGame: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: IC
      } = (0, GC.D)(), {
        clientEscMenuOptions: wC,
        showDebugOverlay: cC,
        isTouchScreen: gC
      } = (0, MC.q)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), vC = (0, yC.l)("hideCoordinates"), pC = (0, bF.f)(), nC = (0, aI.e)(wC, gC);
      let NC = "settingsMenu:showCoordinates",
        iC = "settingsMenu:showChunkCoordinates";

      function tC(CC) {
        const FC = new Intl.DisplayNames([CC], {
          type: "language"
        }).of(CC);
        return FC.charAt(0).toUpperCase() + FC.slice(1)
      }
      return vC && (NC = "settingsMenu:showCoordinatesHidden", iC = "settingsMenu:showChunkCoordinatesHidden"), (0, vF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [FC && (0, NI.f)() && (0, vF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, vF.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: zC("settingsMenu:inviteLink")
          }), (0, vF.jsx)(iI.e, {})]
        }), (0, vF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, vF.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: zC("settingsMenu:language")
          }), (0, vF.jsx)(tI.d, {
            options: Object.entries(GC.m).map((CC => {
              let [FC, zC] = CC;
              return {
                label: (0, vF.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, vF.jsx)("img", {
                    src: zC.flagImg,
                    alt: "flag"
                  }), (0, vF.jsxs)("span", {
                    children: [tC(FC), " ", (0, vF.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", FC, ")"]
                    })]
                  })]
                }),
                value: FC
              }
            })),
            value: IC.code,
            onChange: CC => {
              JI.e.get().setCurrentLanguage(CC.value)
            }
          })]
        }), (0, vF.jsx)(yF.f, {
          label: zC("settingsMenu:uiSize"),
          options: HI.map((CC => ({
            value: String(CC),
            label: `${Math.round(100*CC)}%`
          }))),
          value: String(wC.uiSize),
          onChange: CC => {
            MC.b.setClientEscMenuOptions({
              uiSize: Number(CC)
            })
          },
          circleInfoText: zC("settingsMenu:uiSizeInfo")
        }), FC && gC && (0, VI.b)() && (0, vF.jsx)(WI, {}), !(0, kC.isMobileApp)() && (0, fI.g)() && kC.featureFlags.useForceRotateForceFullscreenOverlay && (0, vF.jsx)(yF.d, {
          label: zC("settingsMenu:disableFullscreenMode"),
          checked: wC.disableFullscreen,
          onClick: CC => {
            MC.b.setClientEscMenuOptions({
              disableFullscreen: CC
            })
          }
        }), (0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, vF.jsx)(yF.d, {
            label: zC(NC),
            checked: wC.showCoordinates,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                showCoordinates: CC
              })
            },
            disabled: vC
          }), (0, vF.jsx)(yF.d, {
            label: zC(iC),
            checked: wC.showChunkCoordinates,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                showChunkCoordinates: CC
              })
            },
            disabled: vC
          }), (0, vF.jsx)(yF.d, {
            label: zC("settingsMenu:showFps"),
            checked: wC.showFPS,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                showFPS: CC
              })
            }
          }), wC.experimentalNewHud && (0, vF.jsx)(yF.f, {
            label: zC("hudInfo:position"),
            options: JC.Db.filter((CC => (0, aI.c)(CC, gC))).map((CC => ({
              value: CC,
              label: zC(`hudInfo:${CC}`)
            }))),
            value: nC,
            onChange: CC => {
              OI(CC)
            },
            circleInfoText: zC("hudInfo:positionInfo"),
            note: "topRight" === nC ? zC("hudInfo:topRightNote") : void 0
          }), "site" !== pC && (0, vF.jsx)(yF.d, {
            label: zC("settingsMenu:showChat"),
            checked: null === pC && wC.showChat,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                showChat: CC
              })
            },
            disabled: null !== pC,
            note: RI(pC, zC)
          }), (0, vF.jsx)(yF.d, {
            label: zC("settingsMenu:showDebugOverlay"),
            checked: cC,
            onClick: CC => {
              MC.b.set({
                showDebugOverlay: CC
              })
            }
          }), (0, vF.jsx)(yF.d, {
            label: zC("settingsMenu:showNewItemIndicator"),
            checked: wC.showNewItemIndicator,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                showNewItemIndicator: CC
              })
            }
          }), (0, vF.jsx)(yF.d, {
            label: zC("settingsMenu:showTeamSymbols"),
            checked: wC.showTeamSymbols,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                showTeamSymbols: CC
              })
            },
            circleInfoText: zC("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, vF.jsx)(yF.d, {
          label: zC("settingsMenu:legacyNavigationBar"),
          checked: wC.legacyNavigationBar,
          onClick: CC => {
            MC.b.setClientEscMenuOptions({
              legacyNavigationBar: CC
            })
          },
          circleInfoText: zC("settingsMenu:legacyNavigationBarInfo")
        }), (0, vF.jsx)(yF.d, {
          label: zC("newHud:setting"),
          checked: wC.experimentalNewHud,
          onClick: CC => {
            MC.b.setClientEscMenuOptions({
              experimentalNewHud: CC
            }), (0, dC.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: CC ? "on" : "off"
            })
          },
          circleInfoText: zC("newHud:settingInfo")
        })]
      })
    }));

    function xI(CC) {
      return `${Math.round(100*CC)}%`
    }
    const ZI = (0, IC.memo)((function() {
      const {
        t: CC
      } = (0, GC.D)(), {
        soundVolume: FC,
        musicVolume: zC,
        clientEscMenuOptions: IC
      } = (0, MC.q)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, vF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, vF.jsx)(yF.i, {
            name: CC("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: zC,
            onChange: CC => {
              MC.b.set({
                musicVolume: Math.round(100 * CC) / 100
              })
            },
            format: xI
          }), (0, vF.jsx)(yF.i, {
            name: CC("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: FC,
            onChange: CC => {
              MC.b.set({
                soundVolume: Math.round(100 * CC) / 100
              })
            },
            format: xI
          })]
        }), (0, vF.jsx)(yF.d, {
          label: CC("settingsMenu:showSoundDirections"),
          checked: IC.showSoundDirections,
          onClick: CC => {
            MC.b.setClientEscMenuOptions({
              showSoundDirections: CC
            })
          },
          circleInfoText: CC("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var EI = zC(1194),
      QI = zC(3421),
      DI = zC(3410);
    const uI = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function qI() {
      const {
        t: CC
      } = (0, GC.D)(), FC = (0, oz.c)(), {
        mobilePushNotificationsCanAsk: zC
      } = (0, MC.q)(["mobilePushNotificationsCanAsk"]), [wC, cC] = (0, IC.useState)(null), [gC, yC] = (0, IC.useState)(!1), [kC, vC] = (0, IC.useState)(null), [pC, nC] = (0, IC.useState)(!1), NC = (0, IC.useCallback)((() => {
        (0, QI.e)().then((CC => {
          FC.current && (cC(CC), yC(!1))
        })).catch((CC => {
          console.error("Failed to load push notification targets:", CC), FC.current && yC(!0)
        }))
      }), [FC]), iC = (0, IC.useCallback)((() => {
        (0, DI.f)().then((CC => {
          FC.current && vC((() => CC))
        }))
      }), [FC]);
      (0, IC.useEffect)((() => {
        NC()
      }), [NC]), (0, IC.useEffect)((() => {
        iC()
      }), [iC, zC]), (0, tC.d)(QI.h, NC);
      const JC = null === wC ? [] : Object.keys(uI).filter((CC => wC[CC] > 0));
      return (0, vF.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, vF.jsx)("div", {
          className: "SliderText",
          children: CC("notificationSettings:pushNotifications")
        }), null === wC && gC && (0, vF.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: CC("notificationSettings:pushTargetsLoadFailed")
        }), null !== wC && 0 === JC.length && (0, vF.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: CC("notificationSettings:pushTargetsNone")
        }), JC.length > 0 && (0, vF.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: JC.map((FC => {
            var zC;
            return (0, vF.jsx)("li", {
              children: CC(uI[FC], {
                count: null !== (zC = null === wC || void 0 === wC ? void 0 : wC[FC]) && void 0 !== zC ? zC : 0
              })
            }, FC)
          }))
        }), null !== kC && (0, vF.jsx)(CF.h, {
          className: "PushNotificationSettingsButton",
          loading: pC,
          onClick: () => {
            nC(!0), kC().catch((CC => {
              console.error("Failed to turn on push notifications:", CC)
            })).finally((() => {
              FC.current && (nC(!1), iC())
            }))
          },
          children: CC("notificationSettings:pushTurnOn")
        })]
      })
    }
    var dI = zC(5395),
      hI = zC(3388),
      TI = zC(2251);
    async function BI() {
      return "dailyDropReminderAsked_" + (await NF.userContextManager.getCurrentUserContext()).whamm
    }

    function XI(CC) {
      return mI(CC).catch((CC => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", CC), null)))
    }
    async function mI(CC) {
      if (CC.remindersOn || (0, MC.f)(MC.b.get("gameState"))) return null;
      const FC = await BI();
      if (null !== aC.k.getItem(FC)) return null;
      const [zC, IC] = await Promise.all([(0, DI.f)().catch((CC => (console.error("Couldn't tell whether this device can take push notifications:", CC), null))), (0, QI.e)().then((CC => CC.app + CC.browser + CC.msnPlay > 0), (CC => (console.error("Couldn't tell where push notifications reach this account:", CC), !0)))]);
      return null !== zC || IC ? null !== zC && ((0, hI.e)() || (0, DI.i)()) ? null : {
        askedKey: FC,
        requester: zC
      } : null
    }

    function LI(CC, FC) {
      aC.k.setItem(CC.askedKey, !0), (0, DI.j)(), (0, dI.q)("daily_drop.remind", FC ? "yes" : "no"), FC && lI(CC.requester)
    }
    async function lI(CC) {
      const FC = (0, dI.r)({
          remindersOn: !0
        }),
        zC = null === CC ? Promise.resolve() : CC(),
        [IC, wC] = await Promise.allSettled([FC, zC]);
      "rejected" === IC.status && console.error("Failed to turn on Lucky Skin Block reminders:", IC.reason), "rejected" === wC.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", wC.reason), "rejected" !== IC.status && "rejected" !== wC.status || TI.f.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    async function eI(CC) {
      let FC = null;
      try {
        const zC = await BI();
        null === CC || CC.remindersOn || null !== aC.k.getItem(zC) || (FC = zC)
      } catch (IC) {
        console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", IC)
      }
      if (null === FC) return void await (0, hI.m)("dailyDrop");
      const zC = FC;
      await (0, hI.m)("dailyDrop", {
        copy: {
          title: "mobilePushNotifications:optInTitle",
          subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
        },
        onAllow: () => {
          aC.k.setItem(zC, !0), lI(null)
        }
      })
    }
    const sI = {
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
      jI = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function KI(CC) {
      let {
        setting: FC,
        value: zC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)(), cC = (0, oz.c)(), [gC, yC] = (0, IC.useState)(null), [kC, vC] = (0, IC.useState)(!1), [pC, nC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        "remindersOn" === FC && (0, DI.f)().then((CC => {
          cC.current && nC((() => CC))
        }), (CC => {
          console.error("Couldn't tell whether this device can take push notifications:", CC)
        }))
      }), [FC, cC]), (0, vF.jsx)(yF.d, {
        className: Pz()({
          DailyDropSettingFailed: kC
        }),
        label: wC(jI[FC].label),
        checked: null !== gC && void 0 !== gC ? gC : zC,
        note: kC ? wC("dailyDrop:settingFailed") : void 0,
        onClick: CC => {
          null === gC && (yC(CC), vC(!1), CC && null !== pC && pC().catch((CC => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", CC)
          })), (0, dI.q)("daily_drop.setting", `${jI[FC].reportAs}_${CC?"on":"off"}`), "remindersOn" === FC && BI().then((CC => {
            aC.k.setItem(CC, !0)
          }), (CC => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", CC)
          })), (0, dI.r)("hidden" === FC ? {
            hidden: CC
          } : {
            remindersOn: CC
          }).catch((CC => {
            console.error(`Failed to save the Lucky Skin Block's ${FC} setting:`, CC), cC.current && vC(!0)
          })).finally((() => {
            cC.current && yC(null)
          })))
        }
      })
    }
    const YI = (0, IC.memo)((function() {
      const {
        t: CC
      } = (0, GC.D)(), {
        clientEscMenuOptions: FC
      } = (0, MC.q)(["clientEscMenuOptions"]), {
        userContext: zC
      } = (0, cC.d)(), IC = zC.dailyDrop;
      return (0, vF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [kC.featureFlags.useSocialFeatures && (0, vF.jsx)(yF.f, {
          label: CC("notificationSettings:friendRequests"),
          options: EI.d.map((FC => ({
            value: FC,
            label: CC(sI[FC].label)
          }))),
          value: FC.friendRequestNotifications,
          onChange: CC => {
            MC.b.setClientEscMenuOptions({
              friendRequestNotifications: CC
            })
          },
          circleInfoText: (0, vF.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: EI.d.map((FC => (0, vF.jsxs)("div", {
              children: [(0, vF.jsx)("b", {
                children: CC(sI[FC].label)
              }), ": ", CC(sI[FC].info)]
            }, FC)))
          })
        }), kC.featureFlags.useSocialFeatures && (0, vF.jsx)(yF.d, {
          label: CC("settingsMenu:showFriendOnlineToasts"),
          checked: FC.showFriendOnlineToasts,
          onClick: CC => {
            MC.b.setClientEscMenuOptions({
              showFriendOnlineToasts: CC
            })
          }
        }), null !== IC && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)(KI, {
            setting: "remindersOn",
            value: IC.remindersOn
          }), (0, vF.jsx)(KI, {
            setting: "hidden",
            value: IC.hidden
          })]
        }), (0, vF.jsx)(qI, {})]
      })
    }));
    var rI = zC(990),
      AI = zC(1080),
      oI = zC(1152),
      Cw = zC(11401),
      Fw = zC(6599),
      zw = zC(37),
      Iw = zC(1243),
      ww = zC(1265),
      gw = zC(1245);

    function yw(CC, FC, zC) {
      return CC ? FC ? ["portrait", "landscape"] : ["portrait"] : zC ? ["landscape", "portrait"] : ["landscape"]
    }

    function kw(CC) {
      return "portrait" === CC ? "cameraFOVPortrait" : "cameraFOV"
    }

    function Gw() {
      const {
        t: CC
      } = (0, GC.D)(), {
        clientEscMenuOptions: FC
      } = (0, MC.q)(["clientEscMenuOptions"]), zC = (0, gw.q)(Iw.q), wC = (0, IC.useRef)({
        landscape: !1,
        portrait: !1
      });
      wC.current.landscape ||= (0, ww.e)(), wC.current.portrait ||= (0, ww.f)();
      const cC = yw(zC, wC.current.landscape, wC.current.portrait);
      return (0, vF.jsx)(vF.Fragment, {
        children: cC.map((zC => {
          const IC = kw(zC),
            wC = "portrait" === zC || cC.length > 1,
            gC = CC("portrait" === zC ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, vF.jsx)(yF.i, {
            name: wC ? `${CC("settingsMenu:fieldOfView")} (${gC})` : CC("settingsMenu:fieldOfView"),
            min: Iw.m,
            max: Iw.i,
            step: 1,
            initValue: FC[IC],
            onChange: CC => {
              MC.b.setClientEscMenuOptions("cameraFOVPortrait" === IC ? {
                cameraFOVPortrait: CC
              } : {
                cameraFOV: CC
              })
            }
          }, zC)
        }))
      })
    }

    function vw(CC, FC) {
      return CC && !FC
    }

    function pw(CC, FC, zC, IC, wC, cC) {
      return cC ? {
        translationKey: "ios27WebGpuPause:graphicsLabel",
        checked: !1,
        disabled: !0
      } : vw(zC, IC) && !0 === FC ? {
        translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
        checked: !0,
        disabled: !0
      } : {
        translationKey: !1 !== FC ? "settingsMenu:newWebGpu" : wC ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
        checked: CC && !1 !== FC,
        disabled: !0 !== FC
      }
    }
    var nw = zC(7087),
      Mw = zC(39913);

    function Nw() {
      var CC;
      const {
        t: FC
      } = (0, GC.D)(), {
        clientEscMenuOptions: zC
      } = (0, MC.q)(["clientEscMenuOptions"]), [wC, cC] = (0, IC.useState)(!1), [gC, yC] = (0, IC.useState)(!1), kC = () => {
        cC((0, Mw.I)()), yC((0, nw.f)("pixelScale"))
      };
      (0, IC.useEffect)((() => (kC(), (0, Mw.T)(kC))), []), (0, tC.d)("appManagerUpdated|clientEscMenuOptions", kC);
      const vC = zC.pixelSmoothing && (gC || wC) ? (0, vF.jsx)(iw, {
        on: !gC
      }) : null;
      return (0, vF.jsx)(yF.i, {
        name: FC("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (CC = zC.pixelScale) && void 0 !== CC ? CC : 1,
        onChange: CC => {
          const FC = CC !== MC.b.get("clientEscMenuOptions").pixelScale || (0, Mw.E)();
          FC && (0, nw.i)("pixelScale"), MC.b.setClientEscMenuOptions({
            pixelScale: CC
          }), FC && (0, Mw.e)()
        },
        circleInfoText: FC("settingsMenu:pixelScaleInfo"),
        note: wC ? FC("settingsMenu:pixelScaleLowered") : void 0,
        format: CC => `${CC}x`,
        labelAction: vC
      })
    }

    function iw(CC) {
      let {
        on: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)();
      return (0, vF.jsx)(CF.bb, {
        ariaLabel: zC("settingsMenu:pixelScaleAutoLabel"),
        active: FC,
        pressed: FC,
        onClick: () => {
          FC ? (0, nw.i)("pixelScale") : ((0, nw.e)("pixelScale"), MC.b.setClientEscMenuOptions({
            pixelScale: (0, kC.getDeviceDefaultPixelScale)()
          })), (0, Mw.e)()
        },
        children: zC("settingsMenu:pixelScaleAuto")
      })
    }
    var tw = zC(39936),
      Jw = zC(39944),
      fw = zC(39951);

    function Uw(CC) {
      var FC, zC, wC;
      let {
        minChunkAddDist: cC,
        getValue: gC,
        onChange: vC,
        setApplySettingsCallback: pC
      } = CC;
      const {
        t: nC
      } = (0, GC.D)(), {
        clientEscMenuOptions: NC
      } = (0, MC.q)(["clientEscMenuOptions", "showDistantNametags"]), [, iC] = (0, IC.useReducer)((CC => CC + 1), 0);
      (0, tC.d)("updatedChunkLoadDist", iC);
      const UC = (0, IC.useRef)(NC.antiAliasing),
        PC = (0, IC.useRef)(NC.useWebGpu),
        [WC, VC] = (0, IC.useState)(null),
        [HC, RC] = (0, IC.useState)(!1),
        [OC, bC] = (0, IC.useState)((() => (0, Fw.c)(kC.featureFlags.settings.canUseShaderPacks))),
        [xC] = (0, IC.useState)((() => MC.b.isWebGpuDefaultOff())),
        [ZC] = (0, IC.useState)(AI.k),
        [uC] = (0, IC.useState)(oI.k),
        [qC] = (0, IC.useState)((() => !0 === aC.k.getItem(JC.Lc)));
      (0, IC.useEffect)((() => {
        let CC = !1;
        return (0, kC.hasUsableWebGpuAdapter)().then((async FC => {
          const zC = !FC && await (0, fw.e)();
          CC || (VC(FC || zC), RC(zC))
        })), (0, Fw.g)(kC.featureFlags.settings.canUseShaderPacks) && (0, Cw.e)().then((async FC => {
          const zC = null !== FC && await Sw(FC);
          CC || bC(zC)
        })), () => {
          CC = !0
        }
      }), []);
      const dC = (!(OC && !qC) || !HC) && WC,
        hC = pw(NC.useWebGpu, dC, OC, xC, ZC, uC),
        TC = (0, yC.l)("lightingOverride"),
        BC = !(0, fC.C)(TC);
      let XC = "settingsMenu:enableLighting";
      BC && (XC = TC ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const mC = CC => {
          var FC, zC;
          const IC = null !== (FC = CC.antiAliasing) && void 0 !== FC ? FC : NC.antiAliasing,
            wC = null !== (zC = CC.useWebGpu) && void 0 !== zC ? zC : NC.useWebGpu,
            cC = IC !== UC.current || wC !== PC.current;
          pC(cC ? yF.k : null)
        },
        LC = (0, yC.l)("fogChunkDistanceOverride"),
        lC = (0, yC.l)("fogBlockDistanceOverride"),
        eC = !(0, fC.C)(LC) || !(0, fC.C)(lC),
        sC = eC ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [jC, KC] = (0, SC.c)(cC),
        [YC, rC] = (0, Jw.d)(cC),
        AC = nC("settingsMenu:chunkLoadDistanceDeviceLimit"),
        oC = Math.min(null !== (FC = gC("chunkHorizAddDist")) && void 0 !== FC ? FC : cC[0], YC),
        [CF] = (0, IC.useState)((() => EC("chunkHorizAddDist"))),
        [FF] = (0, IC.useState)((() => EC("chunkVertAddDist"))),
        zF = !eC && DC(NC, oC);
      return (0, vF.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, vF.jsx)(yF.i, {
            name: nC("settingsMenu:horizontalChunkLoadDistance"),
            min: cC[0],
            max: jC,
            selectableMax: YC,
            cappedNote: AC,
            cappedNoteOnPush: !0,
            formatLabel: QC(YC, CF, cC),
            step: 1,
            initValue: oC,
            onChange: CC => {
              !0 === gC("showFog") && CC < gC("fogChunkDistance") && vC("fogChunkDistance", CC), vC("chunkHorizAddDist", CC, CF.toSave(CC, YC, cC)), zw.k.sp("updatedChunkLoadDist")
            },
            circleInfoText: nC("settingsMenu:chunkLoadDistanceInfo")
          }), (0, vF.jsx)(yF.i, {
            name: nC("settingsMenu:verticalChunkLoadDistance"),
            min: cC[1],
            max: KC,
            selectableMax: rC,
            cappedNote: AC,
            cappedNoteOnPush: !0,
            formatLabel: QC(rC, FF, cC),
            step: 1,
            initValue: Math.min(null !== (zC = gC("chunkVertAddDist")) && void 0 !== zC ? zC : cC[1], rC),
            onChange: CC => {
              vC("chunkVertAddDist", CC, FF.toSave(CC, rC, cC)), zw.k.sp("updatedChunkLoadDist")
            },
            circleInfoText: nC("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, vF.jsx)(yF.d, {
            label: nC(sC),
            checked: NC.showFog,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                showFog: CC
              })
            },
            disabled: eC,
            className: Pz()({
              SettingBoxWarning: zF
            })
          }), (0, vF.jsx)(yF.i, {
            name: nC("settingsMenu:fogChunkDistance"),
            min: cC[0],
            max: rI.j.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (wC = NC.fogChunkDistance) && void 0 !== wC ? wC : cC[0],
            onChange: CC => {
              MC.b.setClientEscMenuOptions({
                fogChunkDistance: CC
              }), zw.k.sp("fogChunkDistanceChanged", CC)
            },
            circleInfoText: nC("settingsMenu:fogChunkDistanceInfo"),
            disabled: eC || !1 === gC("showFog"),
            className: Pz()({
              SettingBoxWarning: zF
            })
          }), zF && (0, vF.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: nC("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, vF.jsx)(Gw, {}), (0, vF.jsx)(Nw, {})]
        }), (0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, vF.jsx)(yF.d, {
            label: nC("settingsMenu:chunkFadeIn"),
            checked: NC.chunkFadeIn,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                chunkFadeIn: CC
              })
            },
            circleInfoText: nC("settingsMenu:chunkFadeInInfo")
          }), kF.devTools.supports("chunkBorders") && (0, vF.jsx)(yF.d, {
            label: nC("settingsMenu:showChunkBorders"),
            checked: NC.showChunkBorders,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                showChunkBorders: CC
              })
            },
            circleInfoText: nC("settingsMenu:showChunkBordersInfo")
          }), (0, vF.jsx)(yF.d, {
            label: nC(XC),
            checked: NC.enableLighting,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                enableLighting: CC
              })
            },
            disabled: BC
          }), (0, vF.jsx)(yF.d, {
            label: nC("settingsMenu:disableViewBobbing"),
            checked: NC.disableBobbing,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                disableBobbing: CC
              })
            },
            circleInfoText: nC("settingsMenu:disableViewBobbingInfo")
          }), (0, vF.jsx)(yF.d, {
            label: nC("settingsMenu:antiAliasing"),
            checked: NC.antiAliasing,
            onClick: CC => {
              mC({
                antiAliasing: CC
              }), (0, nw.i)("antiAliasing"), MC.b.setClientEscMenuOptions({
                antiAliasing: CC
              })
            },
            circleInfoText: nC("settingsMenu:antiAliasingInfo")
          }), (0, vF.jsx)(yF.d, {
            label: nC("settingsMenu:pixelSmoothing"),
            checked: NC.pixelSmoothing,
            onClick: CC => {
              MC.b.setClientEscMenuOptions({
                pixelSmoothing: CC
              })
            },
            circleInfoText: nC("settingsMenu:pixelSmoothingInfo")
          }), (0, vF.jsx)(yF.d, {
            label: nC("settingsMenu:distantNametags"),
            checked: (0, tw.d)(),
            onClick: CC => {
              MC.b.set({
                showDistantNametags: CC
              })
            },
            circleInfoText: nC("settingsMenu:distantNametagsInfo")
          }), (0, vF.jsx)(yF.d, {
            label: nC(hC.translationKey),
            checked: hC.checked,
            onClick: CC => {
              mC({
                useWebGpu: CC
              }), MC.b.setWebGpuSettingByToggle(CC)
            },
            circleInfoText: nC("settingsMenu:newWebGpuInfo"),
            disabled: hC.disabled
          })]
        })]
      })
    }
    async function Sw(CC) {
      const [{
        isShaderPackActive: FC
      }, {
        loadPageShaderPackCompiler: IC
      }] = await Promise.all([zC.e(209).then((() => zC(11392))), Promise.all([zC.e(107), zC.e(205), zC.e(208)]).then((() => zC(11343)))]);
      return FC(CC, await IC())
    }
    var Pw = zC(13988),
      Ww = zC(39959),
      Vw = zC(14001),
      aw = zC(14020),
      Hw = zC(39967);
    const Rw = {
        color: 16777215,
        name: "white"
      },
      Ow = {
        color: 0,
        name: "black"
      },
      bw = [Rw, {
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
      }, Ow],
      xw = [Ow, Rw];

    function Zw(CC) {
      return `${CC} px`
    }

    function Ew(CC) {
      return `${CC}%`
    }

    function Qw(CC) {
      let {
        settings: FC,
        onChange: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), wC = (CC, IC) => {
        zC((0, Hw.x)(FC, CC, IC))
      }, cC = function(CC, zC) {
        let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zw;
        const {
          min: cC,
          max: gC,
          step: yC
        } = Hw.e[CC];
        return (0, vF.jsx)(yF.i, {
          name: zC,
          min: cC,
          max: gC,
          step: yC,
          initValue: FC[CC],
          format: IC,
          onChange: FC => {
            wC(CC, FC)
          }
        }, CC)
      }, gC = (CC, zC, cC) => (0, vF.jsx)(aw.d, {
        label: CC,
        value: (0, Hw.l)(FC[zC]),
        swatches: cC.map((CC => {
          let {
            color: FC,
            name: zC
          } = CC;
          return {
            colour: (0, Hw.l)(FC),
            label: IC(`crosshairSettings:color_${zC}`)
          }
        })),
        customLabel: IC("crosshairSettings:customColor"),
        onChange: CC => {
          const FC = (0, Hw.r)(CC);
          null !== FC && wC(zC, FC)
        }
      }), yC = ["lines", "dot", "circle"].filter((CC => FC[CC])), kC = (CC, zC, IC) => (0, vF.jsx)(yF.d, {
        label: zC,
        checked: FC[CC],
        disabled: 1 === yC.length && yC[0] === CC,
        circleInfoText: IC,
        onClick: FC => {
          wC(CC, FC)
        }
      }, CC), vC = "shapes" === FC.style;
      return (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsx)(yF.f, {
          label: IC("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: IC("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: IC("crosshairSettings:styleShapes")
          }],
          value: FC.style,
          onChange: CC => {
            wC("style", CC)
          }
        }), gC(IC("crosshairSettings:color"), "color", bw), cC("opacity", IC("crosshairSettings:opacity"), Ew), !vC && cC("size", IC("crosshairSettings:size"), Ew), vC && (0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [kC("lines", IC("crosshairSettings:lines")), FC.lines && cC("lineLength", IC("crosshairSettings:lineLength")), FC.lines && cC("lineThickness", IC("crosshairSettings:lineThickness")), FC.lines && cC("gap", IC("crosshairSettings:gap")), FC.lines && kC("tStyle", IC("crosshairSettings:tStyle"))]
        }), vC && (0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [kC("dot", IC("crosshairSettings:dot")), FC.dot && cC("dotSize", IC("crosshairSettings:dotSize"))]
        }), vC && (0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [kC("circle", IC("crosshairSettings:circle")), FC.circle && cC("circleRadius", IC("crosshairSettings:circleRadius")), FC.circle && cC("circleThickness", IC("crosshairSettings:circleThickness"))]
        }), (0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [cC("outline", IC("crosshairSettings:outline"), (CC => CC > 0 ? Zw(CC) : IC("crosshairSettings:off"))), FC.outline > 0 && gC(IC("crosshairSettings:outlineColor"), "outlineColor", xw)]
        }), kC("growOnClick", IC("crosshairSettings:growOnClick")), vC && kC("forGuns", IC("crosshairSettings:forGuns"), IC("crosshairSettings:forGunsInfo"))]
      })
    }
    var Dw = zC(1654),
      uw = zC(8208),
      qw = zC(8329),
      dw = zC(8368),
      hw = zC(8379);
    const Tw = ["sky", "grass", "stone", "sand", "snow", "night"],
      Bw = "4rem";

    function Xw(CC) {
      return {
        backgroundImage: `url(${CC})`,
        backgroundSize: `${Bw} ${Bw}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function mw(CC) {
      return {
        ...(() => {
          switch (CC) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Xw(uw);
            case "stone":
              return Xw(qw);
            case "sand":
              return Xw(dw);
            case "snow":
              return Xw(hw);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function Lw(CC) {
      return Object.freeze({
        ...Hw.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...CC
      })
    }
    const lw = [{
        id: "default",
        settings: Hw.f
      }, {
        id: "cross",
        settings: Lw({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Lw({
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
        settings: Lw({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Lw({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Lw({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Lw({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Lw({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      ew = ["growOnClick", "forGuns"];

    function sw(CC, FC) {
      return {
        ...FC.settings,
        growOnClick: CC.growOnClick,
        forGuns: CC.forGuns
      }
    }

    function jw(CC) {
      var FC;
      return null !== (FC = lw.find((FC => (0, Hw.v)(FC.settings, CC, ew)))) && void 0 !== FC ? FC : null
    }
    var Kw = zC(39972);

    function Yw(CC) {
      let {
        label: FC,
        selected: zC,
        onClick: IC,
        className: wC,
        style: cC,
        children: gC
      } = CC;
      return (0, vF.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": zC,
        title: FC,
        "aria-label": FC,
        "data-pad-focusable": !0,
        className: Pz()("CrosshairBackdropSwatch", wC, {
          Selected: zC
        }),
        style: cC,
        onClick: IC,
        children: gC
      })
    }

    function rw(CC) {
      let {
        backdrop: FC,
        onChange: zC,
        game: IC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)();
      return (0, vF.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": wC("crosshairSettings:background"),
        children: [IC && (0, vF.jsx)(Yw, {
          label: wC("crosshairSettings:bg_game"),
          selected: IC.selected,
          onClick: IC.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, vF.jsx)(IF.d, {
            name: "cube"
          })
        }), Tw.map((CC => (0, vF.jsx)(Yw, {
          label: wC(`crosshairSettings:bg_${CC}`),
          selected: !(null !== IC && void 0 !== IC && IC.selected) && CC === FC,
          style: mw(CC),
          onClick: () => {
            zC(CC)
          }
        }, CC)))]
      })
    }

    function Aw(CC) {
      let {
        settings: FC,
        touch: zC,
        backdrop: IC,
        onChange: wC
      } = CC;
      const {
        t: cC
      } = (0, GC.D)(), gC = jw(FC);
      return (0, vF.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": cC("crosshairSettings:presets"),
        children: lw.map((CC => {
          const yC = (null === gC || void 0 === gC ? void 0 : gC.id) === CC.id;
          return (0, vF.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": yC,
            "data-pad-focusable": !0,
            className: Pz()("CrosshairPreset", {
              Selected: yC
            }),
            onClick: () => {
              wC(sw(FC, CC))
            },
            children: [(0, vF.jsx)("div", {
              className: "CrosshairPresetStage",
              style: mw(IC),
              children: (0, vF.jsx)(Kw.b, {
                settings: CC.settings,
                touch: zC,
                inPreview: !0
              })
            }), (0, vF.jsx)("div", {
              className: "CrosshairPresetName",
              children: cC(`crosshairSettings:preset_${CC.id}`)
            })]
          }, CC.id)
        }))
      })
    }
    var ow = zC(2329);

    function Cc(CC, FC) {
      const [zC, wC] = (0, IC.useState)(!1), cC = () => {
        wC(!1)
      }, [gC, yC] = (0, IC.useState)(!1), kC = (0, IC.useRef)({
        growOnClick: CC.growOnClick,
        forGuns: CC.forGuns
      });
      (0, IC.useEffect)((() => {
        const FC = kC.current;
        kC.current = {
          growOnClick: CC.growOnClick,
          forGuns: CC.forGuns
        }, (CC.growOnClick && !FC.growOnClick || CC.forGuns && !FC.forGuns) && yC(!0)
      }), [CC.growOnClick, CC.forGuns]), (0, IC.useEffect)((() => {
        if (!gC) return;
        const CC = setTimeout((() => {
          yC(!1)
        }), 600);
        return () => {
          clearTimeout(CC)
        }
      }), [gC]);
      const GC = zC || gC;
      return {
        view: {
          pressed: GC,
          spread: GC && CC.forGuns && !CC.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: CC => {
            !CC.target.closest(FC) && (0, ow.b)(CC.currentTarget, CC.pointerId) && wC(!0)
          },
          onPointerUp: cC,
          onPointerCancel: cC,
          onLostPointerCapture: cC
        }
      }
    }

    function Fc(CC) {
      let {
        settings: FC,
        touch: zC,
        backdrop: IC,
        className: wC,
        children: cC,
        label: gC
      } = CC;
      const yC = Cc(FC, ".CrosshairStageControls");
      return (0, vF.jsxs)(Vz.d, {
        level: 2,
        className: Pz()("CrosshairStage", wC),
        style: mw(IC),
        ...yC.handlers,
        children: [(0, vF.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": gC,
          children: (0, vF.jsx)(Kw.b, {
            settings: FC,
            touch: zC,
            inPreview: !0,
            ...yC.view
          })
        }), cC]
      })
    }
    var zc = zC(1985);
    const Ic = "crosshairFullScreen";

    function wc(CC) {
      const FC = (0, IC.useRef)(CC);
      FC.current = CC, (0, IC.useEffect)((() => {
        window.history.pushState({
          ...window.history.state,
          [Ic]: !0
        }, "");
        let CC = !1;
        const zC = () => {
          CC = !0, FC.current()
        };
        return window.addEventListener("popstate", zC), () => {
          var FC;
          window.removeEventListener("popstate", zC), !CC && null !== (FC = window.history.state) && void 0 !== FC && FC[Ic] && window.history.back()
        }
      }), [])
    }

    function cc(CC) {
      let {
        settings: FC,
        touch: zC,
        backdrop: cC,
        onBackdrop: gC,
        inGame: yC,
        onChange: kC,
        onClose: vC
      } = CC;
      const {
        t: pC
      } = (0, GC.D)(), nC = (0, IC.useRef)(null);
      (0, Dw.j)("popup", nC, vC), wc(vC);
      const NC = (0, IC.useRef)(vC);
      NC.current = vC, (0, IC.useEffect)((() => {
        function CC(CC) {
          "Escape" === CC.key && (CC.stopPropagation(), NC.current())
        }
        return window.addEventListener("keydown", CC, !0), () => {
          window.removeEventListener("keydown", CC, !0)
        }
      }), []);
      const iC = Cc(FC, ".CrosshairFullScreenPanel"),
        [tC, JC] = (0, IC.useState)(!0),
        fC = tC && yC;
      (0, IC.useEffect)((() => {
        if (fC) return MC.b.set({
          crosshairGameView: !0
        }), () => {
          MC.b.set({
            crosshairGameView: !1
          })
        }
      }), [fC]);
      const [UC, SC] = (0, IC.useState)(!0);
      return (0, wC.createPortal)((0, vF.jsxs)("div", {
        ref: nC,
        className: "CrosshairFullScreen",
        style: fC ? void 0 : mw(cC),
        ...iC.handlers,
        children: [(0, vF.jsx)(Kw.b, {
          settings: FC,
          touch: zC,
          inEditor: !0,
          ...iC.view
        }), (0, vF.jsxs)(Vz.d, {
          level: 2,
          className: Pz()("CrosshairFullScreenPanel", {
            Collapsed: !UC
          }),
          children: [(0, vF.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, vF.jsx)(rw, {
              backdrop: cC,
              onChange: CC => {
                JC(!1), gC(CC)
              },
              game: yC ? {
                selected: fC,
                onSelect: () => {
                  JC(!0)
                }
              } : void 0
            }), (0, vF.jsx)(CF.bb, {
              className: "CrosshairPanelToggle",
              ariaLabel: pC(UC ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                SC(!UC)
              },
              children: (0, vF.jsx)(IF.d, {
                name: UC ? "caret-up" : "pen"
              })
            }), (0, vF.jsx)(CF.h, {
              className: "CrosshairFullScreenDone",
              onClick: vC,
              padDefaultFocus: !0,
              children: pC("crosshairSettings:done")
            })]
          }), UC && (0, vF.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, vF.jsx)(Aw, {
              settings: FC,
              touch: zC,
              backdrop: cC,
              onChange: kC
            }), (0, vF.jsx)(Qw, {
              settings: FC,
              onChange: kC
            })]
          })]
        })]
      }), (0, zc.h)())
    }
    var gc = zC(5155),
      yc = zC(39986);

    function kc(CC) {
      let {
        settings: FC,
        onChange: zC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)(), cC = (0, yc.f)(FC), [gC, yC] = (0, gc.h)(), [kC, vC] = (0, IC.useState)(!1), pC = (0, IC.useRef)(null), [nC, MC] = (0, gc.h)(), [NC, iC] = (0, IC.useState)(!1);
      return (0, vF.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, vF.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, vF.jsxs)(CF.bb, {
            className: Pz()("CrosshairCopy", {
              ActiveSecondaryButton: gC
            }),
            onClick: () => {
              (0, gc.g)(cC, {
                useShareSheet: !1,
                onOutcome: CC => {
                  vC("failed" === CC), "copied" === CC && yC()
                }
              })
            },
            children: [(0, vF.jsx)(IF.d, {
              name: gC ? "check" : "copy"
            }), " ", wC(gC ? "general:copied" : "crosshairSettings:copy")]
          }), (0, vF.jsx)(cF.e, {
            className: "CrosshairPaste",
            domRef: pC,
            ariaLabel: wC("crosshairSettings:paste"),
            placeholderText: wC("crosshairSettings:paste"),
            onValueChange: CC => {
              const FC = (0, yc.c)(CC);
              iC(!FC && CC.trim().length >= yc.b), FC && (zC(FC), pC.current.value = "", MC())
            }
          })]
        }), kC && (0, vF.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: cC,
          "aria-label": wC("crosshairSettings:copy"),
          onFocus: CC => {
            CC.currentTarget.select()
          }
        }), (0, vF.jsxs)("div", {
          "aria-live": "polite",
          children: [NC && (0, vF.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: wC("crosshairSettings:pasteInvalid")
          }), nC && !NC && (0, vF.jsx)("div", {
            className: "CrosshairShareNote",
            children: wC("crosshairSettings:applied")
          })]
        })]
      })
    }
    var Gc = zC(39988);
    let vc = "sky";

    function pc() {
      const {
        t: CC
      } = (0, GC.D)(), {
        isTouchScreen: FC,
        gameState: zC,
        clientEscMenuOptions: wC
      } = (0, MC.q)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), cC = (0, Gc.j)(), [gC, yC] = (0, IC.useState)(vc), kC = CC => {
        vc = CC, yC(CC)
      }, [vC, pC] = (0, IC.useState)(!1);
      return (0, vF.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, vF.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, vF.jsx)(Fc, {
            className: "CrosshairPreviewStage",
            settings: cC,
            touch: FC,
            backdrop: gC,
            label: CC("crosshairSettings:preview"),
            children: (0, vF.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, vF.jsx)(rw, {
                backdrop: gC,
                onChange: kC
              }), (0, vF.jsxs)(CF.bb, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  pC(!0)
                },
                children: [(0, vF.jsx)(IF.d, {
                  name: "expand"
                }), " ", CC("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, vF.jsx)("div", {
          className: "SettingBox",
          children: (0, vF.jsx)(Aw, {
            settings: cC,
            touch: FC,
            backdrop: gC,
            onChange: Gc.c
          })
        }), (0, vF.jsx)(kc, {
          settings: cC,
          onChange: Gc.c
        }), FC && (0, vF.jsx)(Vw.c, {
          note: (0, Ww.f)(FC, wC.touchActionButtons) ? CC("crosshairSettings:touchNote") : void 0
        }), (0, vF.jsx)(Qw, {
          settings: cC,
          onChange: Gc.c
        }), vC && (0, vF.jsx)(cc, {
          settings: cC,
          touch: FC,
          backdrop: gC,
          onBackdrop: kC,
          inGame: "inGame" === zC,
          onChange: Gc.c,
          onClose: () => {
            pC(!1)
          }
        })]
      })
    }
    var nc = zC(13994),
      Mc = zC(8928),
      Nc = zC(39990),
      ic = zC(7404),
      tc = zC(2719),
      Jc = zC(39999),
      fc = zC(11124),
      Uc = zC(1201);

    function Sc() {
      const {
        clientEscMenuOptions: CC
      } = (0, MC.q)(["clientEscMenuOptions"]), {
        recording: FC,
        clipping: zC,
        hasClipBuffer: IC
      } = (0, UI.k)("replayRecorder"), wC = (0, UI.j)("connectedGame", (CC => CC.replay)), cC = (0, ic.o)(), gC = !1 === (0, yC.l)("canRecordReplays"), kC = !(0, Jc.e)(), GC = cC || wC, pC = !GC && !gC && !kC, nC = FC || pC, iC = pC, tC = iC && zC && !FC;

      function JC() {
        nC && vC.gameBridge.send("toggleRecording", null)
      }
      return (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, vF.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: FC ? (0, vF.jsxs)(vF.Fragment, {
              children: [(0, vF.jsxs)(CF.V, {
                className: "ReplayViewerCategoryButton",
                onClick: JC,
                disabled: !nC,
                children: [(0, vF.jsx)("span", {
                  children: "Stop Recording"
                }), (0, vF.jsx)(tc.b, {
                  noaAction: "recordGame"
                })]
              }), (0, vF.jsx)(Nc.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, vF.jsxs)(CF.h, {
              className: "ReplayViewerCategoryButton",
              onClick: JC,
              disabled: !nC,
              children: [(0, vF.jsx)("span", {
                children: "Start Recording"
              }), (0, vF.jsx)(tc.b, {
                noaAction: "recordGame"
              })]
            })
          }), kC && (0, vF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: fc.d.appCantSave.text
          }), gC && !kC && (0, vF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), GC && !FC && !kC && (0, vF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, vF.jsx)(yF.d, {
          label: "Include chat",
          checked: CC.includeReplayChat,
          disabled: kC,
          onClick: function(CC) {
            kC || MC.b.setClientEscMenuOptions({
              includeReplayChat: CC
            })
          },
          className: Pz()({
            SettingBoxDisabled: kC
          })
        }), (0, vF.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, vF.jsx)(yF.d, {
            label: "Enable clipping",
            checked: CC.enableClipping,
            disabled: !iC,
            onClick: function(CC) {
              iC && MC.b.setClientEscMenuOptions({
                enableClipping: CC
              })
            },
            className: Pz()({
              SettingBoxDisabled: !iC
            })
          }), (0, vF.jsx)(yF.i, {
            name: "Clip duration (seconds)",
            min: Uc.i,
            max: Uc.h,
            step: Uc.d,
            initValue: CC.clipDurationSeconds,
            onChange: function(CC) {
              MC.b.setClientEscMenuOptions({
                clipDurationSeconds: CC
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !iC || !CC.enableClipping
          })]
        }), (0, vF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, vF.jsxs)(CF.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              tC && vC.gameBridge.send("saveClip", null)
            },
            disabled: !tC,
            children: [(0, vF.jsx)("span", {
              children: "Record clip"
            }), (0, vF.jsx)(tc.b, {
              noaAction: "recordClip"
            })]
          }), CC.enableClipping && !IC && iC && !FC && (0, vF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), FC && (0, vF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, vF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, vF.jsxs)(CF.h, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, ic.k)(!0), NC.f.close()
            },
            disabled: cC,
            children: [(0, vF.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, vF.jsx)(tc.b, {
              noaAction: "replayViewerOpen"
            })]
          }), cC && (0, vF.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, vF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, vF.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, vF.jsx)("iframe", {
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
    const Pc = (0, IC.memo)((function() {
      const {
        enableReplayMode: CC
      } = (0, MC.q)(["clientEscMenuOptions"]).clientEscMenuOptions;
      return (0, vF.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, vF.jsx)(yF.d, {
          label: "Replay Mode",
          checked: CC,
          note: CC ? void 0 : "You can still watch match replays.",
          onClick: CC => {
            MC.b.setClientEscMenuOptions({
              enableReplayMode: CC
            })
          }
        }), CC && (0, vF.jsx)(Sc, {})]
      })
    }));

    function Wc(CC, FC) {
      const zC = 10 ** FC;
      return Math.round(CC * zC) / zC
    }

    function Vc(CC, FC) {
      return `${Wc(CC,1)}x${Wc(FC,1)}`
    }

    function ac(CC, FC, zC, IC) {
      return `${Vc(CC,FC)}+${Wc(zC,1)}+${Wc(IC,1)}`
    }

    function Hc() {
      var CC, FC;
      const zC = [`inner ${Vc(window.innerWidth,window.innerHeight)}`, `screen ${Vc(window.screen.width,window.screen.height)}`],
        IC = window.visualViewport;
      IC && zC.push(`visual ${ac(IC.width,IC.height,IC.offsetLeft,IC.offsetTop)}@${Wc(IC.scale,2)}`), zC.push(`dpr ${Wc(window.devicePixelRatio,2)}`, "fullscreen " + ((0, fI.p)() ? "yes" : "no"));
      const wC = null === (CC = window.screen.orientation) || void 0 === CC ? void 0 : CC.type;
      wC && zC.push(`orientation ${wC}`);
      const cC = null !== (FC = document.getElementById("wasm-game-canvas")) && void 0 !== FC ? FC : document.getElementById("noa-canvas");
      if (cC) {
        const CC = cC.getBoundingClientRect(),
          FC = "hidden" === getComputedStyle(cC).visibility ? " hidden" : "";
        zC.push(`canvas ${ac(CC.width,CC.height,CC.left,CC.top)}${FC}`)
      } else zC.push("canvas none");
      return zC.join(" ")
    }
    let Rc = null;

    function Oc() {
      try {
        Rc = Hc()
      } catch (CC) {
        Rc = null, console.warn("The player report's viewport wasn't read", CC)
      }
    }

    function bc() {
      var CC;
      return null !== (CC = Rc) && void 0 !== CC ? CC : Hc()
    }
    const xc = ["bug", "feedback"],
      Zc = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      Ec = ["idea", "balance", "like", "dislike", "other"],
      Qc = {
        bug: Zc,
        feedback: Ec
      },
      Dc = ["minor", "moderate", "urgent"];

    function uc(CC, FC) {
      return void 0 === FC || null === FC ? "bug" !== CC : Dc.includes(FC)
    }
    const qc = ["image/png", "image/jpeg", "image/webp"],
      dc = [...qc, "video/mp4", "video/webm"];

    function hc(CC) {
      return CC ? {
        maxAttachments: 2,
        contentTypes: qc
      } : {
        maxAttachments: 5,
        contentTypes: dc
      }
    }
    const Tc = {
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
      Bc = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Xc = zC(40006),
      mc = zC(1555);
    const Lc = 1024 * Number.parseInt("32KB", 10),
      lc = ["recentErrors", "deviceLines"];

    function ec(CC) {
      var FC;
      return (new TextEncoder).encode(null !== (FC = JSON.stringify(CC)) && void 0 !== FC ? FC : "").length
    }

    function sc() {
      var CC, FC;
      const zC = null !== (CC = null === (FC = NF.userContextManager.peekCurrentUserContext()) || void 0 === FC ? void 0 : FC.getMetricsCookies()) && void 0 !== CC ? CC : null;
      return Lc - (null === zC ? 4096 : ec(zC) + 512)
    }

    function jc(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sc(),
        zC = CC;
      for (const IC of lc) {
        if (ec(zC) <= FC) break;
        const CC = {
          ...zC.context
        };
        delete CC[IC], zC = {
          ...zC,
          context: CC
        }
      }
      return zC
    }
    var Kc = zC(474),
      Yc = zC(810),
      rc = zC(2033),
      Ac = zC(2376),
      oc = zC(8116),
      Cg = zC(2593),
      Fg = zC(1817),
      zg = zC(1324);
    async function Ig(CC, FC) {
      let zC;
      const IC = new Promise((CC => {
        zC = setTimeout((() => {
          CC(!1)
        }), FC)
      }));
      try {
        return await Promise.race([CC.then((() => !0)), IC])
      } finally {
        clearTimeout(zC)
      }
    }
    var wg = zC(1312),
      cg = zC(10683),
      gg = zC(1694),
      yg = zC(8710),
      kg = zC(5071),
      Gg = zC(1821);
    const vg = [
      [kg.z.Keyboard, "typing"],
      [kg.z.KeysDisabled, "keys off"],
      [kg.z.LookFrozen, "look frozen"],
      [kg.z.ClicksSuppressed, "clicks swallowed"],
      [kg.z.Qte, "qte"],
      [kg.z.TouchControls, "touch controls"],
      [kg.z.Menu, "menu"],
      [kg.z.InventoryOpen, "inventory"],
      [kg.z.ScreenshotMode, "screenshot mode"]
    ];

    function pg(CC) {
      return `${Math.max(0,Math.round(CC/1e3))}s`
    }

    function ng(CC) {
      try {
        return (0, cg.g)(CC).slice(0, 60)
      } catch {
        return `block ${CC}`
      }
    }

    function Mg(CC, FC) {
      switch (CC[FC + yg.s.Rule]) {
        case yg.N.Default:
          return "game default";
        case yg.N.Cell:
          return "block rule";
        case yg.N.Type:
          return "block type rule";
        case yg.N.Area: {
          const zC = FC + yg.s.Area,
            [IC, wC, cC] = [CC[zC], CC[zC + 1], CC[zC + 2]];
          return wC >= 1e4 ? `area rule ${IC}x${cC} full height` : `area rule ${IC}x${wC}x${cC}`
        }
        default:
          return `rule ${CC[FC+yg.s.Rule]}`
      }
    }

    function Ng(CC) {
      const FC = CC[yg.s.Block];
      return 0 === FC ? "target none" : `target ${ng(FC)}, ${1===CC[yg.s.CanChange]?"can":"can't"} change it (${Mg(CC,0)})`
    }

    function ig(CC) {
      const FC = CC[yg.s.Refused + yg.s.Block],
        zC = 1 === CC[yg.s.Refused + yg.s.CanChange] ? ", can change it now" : "";
      return 0 === FC ? "" : ` on ${ng(FC)} (${Mg(CC,yg.s.Refused)}${zC})`
    }

    function tg() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: FC,
        LN: zC,
        refusedAtMs: IC
      } = (0, Gg.q)();
      if (null === FC || FC.length < yg.s.Words) return;
      const wC = [Ng(FC)];
      if (null === zC) wC.push("pointer never locked");
      else {
        const FC = pg(CC - zC.atMs),
          IC = null === zC.zW ? "" : ` after ${pg(zC.zW)} on`;
        wC.push(zC.locked ? `pointer lock on ${FC}` : `pointer lock off ${FC}${IC}`)
      }
      wC.push(null === IC ? "no refusal" : `last refusal ${pg(CC-IC)} ago${ig(FC)}`);
      const cC = FC[yg.s.Undos];
      wC.push(0 === cC ? "no server undo" : `server undos ${cC} in a minute, last ${pg(FC[yg.s.UndoAgeMs])} ago`), 1 === FC[yg.s.AltHeld] && wC.push("alt held"), 1 === FC[yg.s.BreakHeld] && wC.push("break held");
      const gC = FC[yg.s.Capture],
        yC = vg.filter((CC => {
          let [FC] = CC;
          return 0 !== (gC & FC)
        })).map((CC => {
          let [, FC] = CC;
          return FC
        }));
      wC.push(`capture ${0===yC.length?"none":yC.join("+")}`);
      const kC = (0, gg.s)();
      return wC.push(`open menus ${0===kC.length?"none":kC.join("+")}`), wC.join("; ").slice(0, Tc.breakStateLength)
    }
    var Jg = zC(2541);

    function fg() {
      const CC = Tc.recentErrorFieldLength;
      return (0, Jg.i)().slice(-Tc.recentErrors).map((FC => {
        let {
          atMs: zC,
          kind: IC,
          code: wC,
          message: cC,
          fingerprint: gC
        } = FC;
        const yC = {
          atMs: Math.round(zC),
          kind: IC.slice(0, CC),
          code: wC.slice(0, CC),
          message: cC
        };
        return null !== gC && (yC.fingerprint = gC), yC
      }))
    }
    async function Ug() {
      let CC;
      return await Ig((async () => {
        const FC = await zC.e(38).then((() => zC(14486)));
        await Ig(FC.clientHintsRead, 300), CC = FC.debugDeviceLines().slice(0, Tc.deviceLines).map((CC => CC.slice(0, Tc.deviceLineLength)))
      })().catch((CC => {
        console.warn("The player report's device lines didn't load", CC)
      })), 1500), CC
    }

    function Sg(CC) {
      if (null !== CC) try {
        return new URL(CC).host || void 0
      } catch {
        return
      }
    }
    async function Pg(CC) {
      const FC = Tc,
        zC = (0, zg.e)(),
        IC = {
          build: "" === zC ? String(Kc.e) : `${Kc.e}+${zC}`,
          client: Cg.n.client,
          site: UC.siteUsed,
          userAgent: navigator.userAgent.slice(0, FC.userAgentLength),
          language: JI.e.get().getCurrentLanguageCode()
        },
        wC = (0, wg.t)();
      null !== wC && (IC.visitSessionId = wC);
      const cC = (0, rc.c)().route.slice(0, FC.routeLength);
      "" !== cC && (IC.route = cC), IC.viewport = bc().slice(0, FC.stringLength);
      const gC = (0, oc.h)();
      null !== gC && (IC.replayRecordingId = gC);
      const yC = Ac.appBridge.appHello;
      if (yC) {
        IC.app = {
          platform: yC.platform
        };
        const CC = [yC.appVersion, "" === yC.build ? "" : `(${yC.build})`].filter(Boolean).join(" ");
        "" !== CC && (IC.app.version = CC.slice(0, FC.stringLength))
      }
      const kC = (0, Gg.s)();
      null !== kC.renderBackend && (IC.renderBackend = kC.renderBackend.slice(0, FC.stringLength));
      const GC = (0, Fg.b)();
      if (null !== GC.gameNameWithVariation) {
        IC.game = GC.gameNameWithVariation, null !== GC.lobbyName && (IC.lobby = (0, Yc.A)(GC.lobbyName) ? String(GC.lobbyName) : "private");
        const CC = Sg(GC.websocketUrl);
        void 0 !== CC && (IC.serverId = CC.slice(0, FC.stringLength)), null !== kC.fps && (IC.fps = Math.round(10 * kC.fps) / 10), null !== kC.pingMs && (IC.pingMs = Math.round(kC.pingMs));
        const zC = tg();
        void 0 !== zC && (IC.breakState = zC)
      } else void 0 !== CC && "" !== CC && (IC.game = CC.slice(0, FC.stringLength));
      const vC = fg();
      vC.length > 0 && (IC.recentErrors = vC);
      const pC = await Ug();
      return void 0 !== pC && (IC.deviceLines = pC), IC
    }
    var Wg = zC(7440);

    function Vg(CC) {
      const {
        maxAttachments: FC,
        contentTypes: zC
      } = hc(CC);
      return {
        maxFiles: FC,
        contentTypes: zC,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function ag() {
      return Vg(Hg())
    }

    function Hg() {
      var CC;
      const FC = null === (CC = NF.userContextManager.peekCurrentUserContext()) || void 0 === CC ? void 0 : CC.signedInAccountId();
      return void 0 === FC || null === FC
    }

    function Rg(CC, FC) {
      let {
        kind: zC,
        category: IC,
        severity: wC,
        text: cC,
        files: gC
      } = CC;
      if (!(zC in Qc)) return "invalid";
      if (!Qc[zC].includes(IC)) return "badCategory";
      if (!uc(zC, wC)) return "badSeverity";
      if (cC.length < FC.minTextLength) return "textTooShort";
      if (cC.length > FC.maxTextLength) return "textTooLong";
      if (gC.length > FC.maxFiles) return "tooManyAttachments";
      for (const yC of gC) {
        if (!FC.contentTypes.includes(yC.type)) return "attachmentTypeNotAllowed";
        if (yC.size < 1) return "invalid";
        if (yC.size > FC.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function Og(CC, FC) {
      try {
        const zC = await fetch(CC.uploadUrl, {
            method: "PUT",
            headers: CC.headers,
            body: FC,
            credentials: "omit",
            referrerPolicy: "no-referrer",
            signal: (0, mc.n)(Xc.r + (0, Xc.v)(FC.size))
          }),
          IC = zC.ok || 412 === zC.status;
        return IC || console.warn(`A player report attachment's upload was answered ${zC.status}`), IC
      } catch (zC) {
        return console.warn("A player report attachment didn't upload", zC instanceof Error ? zC.name : ""), !1
      }
    }
    async function bg(CC, FC) {
      const zC = new Set,
        IC = new Set;
      return await Promise.all(CC.map((async CC => {
        const wC = FC[CC.index];
        void 0 === wC || IC.has(CC.index) || (IC.add(CC.index), await Og(CC, wC) && zC.add(CC.index))
      }))), FC.flatMap(((CC, FC) => zC.has(FC) ? [] : [FC]))
    }

    function xg(CC) {
      return "string" === typeof CC && Bc.includes(CC)
    }

    function Zg(CC) {
      if (!(CC instanceof aF.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === CC.httpCode) {
        const FC = CC.responseBody,
          zC = xg(null === FC || void 0 === FC ? void 0 : FC.reason) ? FC.reason : "invalid";
        return "disabled" === zC ? ((0, Wg.d)(), {
          ok: !1,
          reason: zC
        }) : "rateLimited" === zC ? {
          ok: !1,
          reason: zC
        } : {
          ok: !1,
          reason: "refused",
          refusal: zC
        }
      }
      return 429 === CC.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === CC.httpCode || 400 === CC.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function Eg(CC) {
      return (0, NF.postJsonWithMetricsCookiesAndJsonResponse)(`${rz.clientSideServerUrls.indexUrl}/index/player-report/submit`, CC, {
        retries: 0
      })
    }
    async function Qg(CC) {
      const FC = jc(CC);
      try {
        return await Eg(FC)
      } catch (zC) {
        const IC = jc(CC, 0);
        if (!(zC instanceof aF.b) || 413 !== zC.httpCode || JSON.stringify(IC) === JSON.stringify(FC)) throw zC;
        return await Eg(IC)
      }
    }
    async function Dg(CC) {
      try {
        if ((0, Wg.n)()) return {
          ok: !1,
          reason: "disabled"
        };
        const zC = {
            ...CC,
            text: CC.text.trim(),
            files: [...CC.files]
          },
          IC = Rg(zC, ag());
        if (null !== IC) return {
          ok: !1,
          reason: "refused",
          refusal: IC
        };
        const wC = zC.files.map((CC => ({
            contentType: CC.type,
            byteLength: CC.size
          }))),
          cC = await Pg(zC.game).catch((CC => (console.warn("A player report's context couldn't be read", CC), {}))),
          gC = {
            kind: zC.kind,
            category: zC.category,
            text: zC.text,
            attachments: wC,
            context: cC
          };
        let yC;
        void 0 !== zC.severity && (gC.severity = zC.severity);
        try {
          yC = await Qg(gC)
        } catch (FC) {
          return Zg(FC)
        }
        const kC = !0 === yC.attachmentsRefused,
          GC = kC ? [] : await bg(Array.isArray(yC.uploads) ? yC.uploads : [], zC.files);
        return {
          ok: !0,
          reportId: String(yC.reportId),
          attachmentsFailed: GC.length,
          attachmentsRefused: kC
        }
      } catch (zC) {
        return console.warn("A player report couldn't be sent", zC instanceof Error ? zC.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var ug = zC(5950),
      qg = zC(7449);
    const dg = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      hg = {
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
      Tg = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Bg = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      Xg = {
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
      mg = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Lg = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      lg = 1048576;

    function eg(CC) {
      return CC.contentTypes.some((CC => CC.startsWith("video/")))
    }

    function sg(CC) {
      return {
        min: String(CC.minTextLength),
        max: String(CC.maxFiles),
        size: String(Math.floor(CC.maxFileBytes / lg))
      }
    }
    const jg = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function Kg(CC, FC) {
      return "attachmentTypeNotAllowed" !== CC || eg(FC) ? jg[CC] : "feedback:fileTypeImages"
    }
    var Yg = zC(6899);
    const rg = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Ag(CC) {
      var FC;
      const zC = null === (FC = /\.([a-z0-9]+)$/i.exec(CC.name)) || void 0 === FC ? void 0 : FC[1].toLowerCase(),
        IC = "" === CC.type && void 0 !== zC ? rg[zC] : void 0;
      return void 0 === IC ? CC : new File([CC], CC.name, {
        type: IC,
        lastModified: CC.lastModified
      })
    }

    function og(CC, FC) {
      return CC.contentTypes.some((CC => CC === FC))
    }

    function Cy(CC, FC, zC) {
      const IC = [...CC];
      let wC = null;
      for (const cC of FC.map(Ag)) {
        let CC = null;
        og(zC, cC.type) ? 0 === cC.size ? CC = "invalid" : cC.size > zC.maxFileBytes ? CC = "attachmentTooLarge" : IC.length >= zC.maxFiles && (CC = "tooManyAttachments") : CC = "attachmentTypeNotAllowed", null === CC ? IC.push(cC) : wC ??= CC
      }
      return {
        files: IC,
        refusal: wC
      }
    }

    function Fy(CC) {
      let {
        files: FC,
        onChange: zC,
        limits: wC,
        disabled: cC
      } = CC;
      const {
        t: gC
      } = (0, GC.D)(), yC = (0, IC.useRef)(null), [kC, vC] = (0, IC.useState)(null), pC = sg(wC);
      return (0, vF.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, vF.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, vF.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [eg(wC) && gC("feedback:attachHintClips", pC), !eg(wC) && gC("feedback:attachHintImages", pC)]
          }), (0, vF.jsx)("input", {
            ref: yC,
            type: "file",
            accept: wC.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: CC => {
              var IC;
              const cC = Array.from(null !== (IC = CC.target.files) && void 0 !== IC ? IC : []);
              CC.target.value = "";
              const gC = Cy(FC, cC, wC);
              vC(gC.refusal), zC(gC.files)
            }
          }), (0, vF.jsx)(CF.h, {
            className: "PlayerFeedbackAttachButton",
            disabled: cC || FC.length >= wC.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, Yg.f)(yC.current)
            },
            children: gC("feedback:attach")
          })]
        }), FC.length > 0 && (0, vF.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: FC.map(((CC, IC) => {
            return (0, vF.jsxs)(Vz.d, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, vF.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: CC.name
              }), (0, vF.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (wC = CC.size, wC >= lg ? `${(wC/lg).toFixed(1)} MB` : `${Math.max(1,Math.round(wC/1024))} KB`)
              }), (0, vF.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": gC("feedback:removeFile", {
                  name: CC.name
                }),
                onClick: () => {
                  vC(null), zC(FC.filter(((CC, FC) => FC !== IC)))
                },
                children: (0, vF.jsx)(IF.d, {
                  name: "xmark"
                })
              })]
            }, `${IC}:${CC.name}`);
            var wC
          }))
        }), null !== kC && (0, vF.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: gC(Kg(kC, wC), pC)
        })]
      })
    }

    function zy(CC) {
      "inGame" === CC ? (NC.f.openPage(JC.v.LOBBY_LEADERBOARD), TI.f.showMessage({
        translationKey: "feedback:reportPlayerInGame"
      })) : kC.featureFlags.useSocialFeatures ? (NC.f.openPage(JC.v.SOCIAL), TI.f.showMessage({
        translationKey: "feedback:reportPlayerOutOfGame"
      })) : TI.f.showMessage({
        translationKey: "general:reportFromGame"
      })
    }

    function Iy(CC, FC, zC) {
      return CC.attachmentsRefused && FC > 0 ? "feedback:sentWithoutAttachments" : CC.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : Lg[zC]
    }

    function wy(CC, FC) {
      switch (CC.reason) {
        case "rateLimited":
          return "feedback:rateLimited";
        case "disabled":
          return "feedback:disabled";
        case "refused":
          return Kg(CC.refusal, FC);
        default:
          return "feedback:failed"
      }
    }

    function cy(CC) {
      let {
        onSent: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), {
        gameState: wC
      } = (0, MC.q)(["gameState"]), cC = ag(), [gC] = (0, IC.useState)(qg.i), {
        opened: yC
      } = gC, [vC, pC] = (0, IC.useState)(yC.kind), [nC, NC] = (0, IC.useState)(yC.categories), [iC, tC] = (0, IC.useState)(yC.severities), [JC, fC] = (0, IC.useState)(yC.text), [UC, SC] = (0, IC.useState)(yC.game), [PC, WC] = (0, IC.useState)([]), [VC, aC] = (0, IC.useState)(!1), [HC, RC] = (0, IC.useState)(null), [OC, bC] = (0, IC.useState)(0), xC = (0, IC.useRef)(!0), ZC = (0, IC.useRef)(!1), EC = (0, IC.useRef)(yC);
      EC.current = {
        kind: vC,
        categories: nC,
        severities: iC,
        text: JC,
        game: UC
      }, (0, IC.useEffect)((() => () => {
        xC.current = !1, ZC.current || (0, qg.j)(EC.current, gC)
      }), [gC]);
      const QC = "bug" === vC,
        DC = nC[vC],
        uC = iC[vC],
        qC = JC.trim(),
        dC = qC.length >= cC.minTextLength,
        hC = null !== DC && dC && !VC,
        TC = "inGame" !== wC,
        BC = !(0, kC.isMobileApp)(),
        XC = sg(cC),
        mC = async () => {
          if (null === DC || !hC) return;
          aC(!0), RC(null);
          const CC = UC.trim(),
            zC = {
              kind: vC,
              category: DC,
              ...null === uC ? {} : {
                severity: uC
              },
              text: qC,
              files: PC,
              ...TC && "" !== CC ? {
                game: CC
              } : {}
            },
            IC = EC.current;
          let wC;
          ZC.current = !0, (0, qg.n)(IC, gC.owner);
          try {
            wC = await Dg(zC)
          } catch (kC) {
            console.warn("The feedback form's report threw", kC), wC = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === wC.ok) return (0, qg.d)(IC), TI.f.showMessage({
            translationKey: Iy(wC, PC.length, vC)
          }), void FC();
          if (!xC.current) {
            const CC = "disabled" === wC.reason ? "feedback:disabled" : (0, qg.h)(IC) ? "feedback:failedKept" : "feedback:failed";
            return void TI.f.showMessage({
              translationKey: CC
            })
          }
          const yC = wy(wC, cC);
          ZC.current = !1, aC(!1), RC(yC)
        }, LC = QC ? Zc.map((CC => ({
          value: CC,
          label: zC(hg[CC])
        }))) : Ec.map((CC => ({
          value: CC,
          label: zC(Tg[CC])
        })));
      return (0, vF.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, vF.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: VC,
          children: (0, vF.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, vF.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, vF.jsx)(ug.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: zC("feedback:title"),
                options: xc.map((CC => ({
                  value: CC,
                  label: zC(dg[CC])
                }))),
                value: vC,
                onChange: pC
              })
            }), (0, vF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, vF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: zC("feedback:type")
              }), (0, vF.jsx)(tI.d, {
                options: LC,
                value: null !== DC && void 0 !== DC ? DC : "",
                placeholder: zC("feedback:chooseType"),
                disabled: VC,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: CC => {
                  if (QC && "social" === CC.value) return bC(OC + 1), void zy(wC);
                  NC(QC ? {
                    ...nC,
                    bug: CC.value
                  } : {
                    ...nC,
                    feedback: CC.value
                  })
                }
              }, `${vC}-${OC}`)]
            }), (0, vF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, vF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: zC(Bg[vC])
              }), (0, vF.jsx)(ug.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: zC(Bg[vC]),
                options: Dc.map((CC => ({
                  value: CC,
                  label: zC(Xg[vC][CC])
                }))),
                value: uC,
                onChange: CC => {
                  tC({
                    ...iC,
                    [vC]: CC
                  })
                }
              })]
            }), TC && (0, vF.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, vF.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: zC("general:game")
              }), (0, vF.jsx)(cF.e, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: yC.game,
                placeholderText: zC("feedback:gamePlaceholder"),
                ariaLabel: zC("feedback:gamePlaceholder"),
                onValueChange: SC
              })]
            }), (0, vF.jsx)(cF.e, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: cC.maxTextLength,
              defaultValue: yC.text,
              placeholderText: zC(mg[vC]),
              ariaLabel: zC(mg[vC]),
              onValueChange: fC
            }), (0, vF.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, vF.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!dC && zC("feedback:tooShort", XC), dC && null === DC && zC("feedback:chooseTypeToSend")]
              }), (0, vF.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${JC.length} / ${cC.maxTextLength}`
              })]
            }), BC && (0, vF.jsx)(Fy, {
              files: PC,
              onChange: WC,
              limits: cC,
              disabled: VC
            }), QC && (0, vF.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: zC("feedback:playerReportNote")
            })]
          })
        }), null !== HC && (0, vF.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: zC(HC, XC)
        }), (0, vF.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, vF.jsx)(CF.h, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              mC()
            },
            disabled: !hC,
            loading: VC,
            children: zC("feedback:send")
          })
        })]
      })
    }

    function gy() {
      const [CC, FC] = (0, IC.useState)(0);
      return (0, IC.useEffect)((() => {
        Oc()
      }), []), (0, vF.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, vF.jsx)(cy, {
          onSent: () => {
            FC((CC => CC + 1))
          }
        }, CC)
      })
    }
    var yy = zC(4982),
      ky = zC(4979);

    function Gy() {
      NC.f.close()
    }

    function vy() {
      const [CC, FC] = (0, IC.useState)([]);
      return (0, IC.useEffect)((() => {
        let CC = !1;
        return (0, yy.e)().then((zC => {
          CC || FC(zC)
        })).catch((CC => {
          console.warn("Failed to load the update logs", CC)
        })), () => {
          CC = !0
        }
      }), []), (0, vF.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, vF.jsx)("div", {
          className: "UpdateLogsContainer",
          children: CC.map(((CC, FC) => (0, vF.jsx)(ky.g, {
            updateLog: CC,
            index: FC,
            close: Gy
          }, FC)))
        })
      })
    }

    function py() {
      return Promise.all([zC.e(107), zC.e(204), zC.e(205), zC.e(201)]).then((() => zC(45328))).then((CC => ({
        default: CC.ShaderPackCategory
      })), (CC => (console.error("Failed to load the shader pack settings", CC), {
        default: ny
      })))
    }

    function ny() {
      const {
        t: CC
      } = (0, GC.D)();
      return (0, vF.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: CC("shaderPack:tabLoadFailed")
      })
    }
    const My = (0, IC.lazy)((() => zC.e(358).then((() => zC(45316))).then((CC => ({
        default: CC.BloxdInformation
      }))))),
      Ny = (0, IC.lazy)(py);

    function iy() {
      const CC = new Date,
        FC = 6 * (CC.getMonth() + CC.getDate()) % JC.G.length;
      return [...JC.G, ...JC.G].slice(FC, FC + 6)
    }

    function ty() {
      const {
        t: CC
      } = (0, GC.D)(), [FC] = (0, IC.useState)(iy);
      return (0, vF.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, vF.jsxs)("div", {
          className: "SettingBox",
          children: [(0, vF.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: CC("settingsMenu:unblockedDomainsDescription")
          }), (0, vF.jsx)("div", {
            className: "AlternativeDomainsList",
            children: FC.map((CC => (0, vF.jsxs)(CF.h, {
              onClick: () => {
                window.open(`https://${CC}`)
              },
              children: [(0, vF.jsx)(IF.d, {
                name: "arrow-up-right-from-square"
              }), " ", CC]
            }, CC)))
          })]
        })
      })
    }
    const Jy = (0, IC.memo)((function(CC) {
      let {
        tab: FC,
        inGame: zC,
        minChunkAddDist: wC,
        setApplySettingsCallback: cC
      } = CC;
      switch (FC) {
        case "account":
          return (0, vF.jsx)(MI, {
            inGame: zC
          });
        case "general":
          return (0, vF.jsx)(bI, {
            inGame: zC
          });
        case "audio":
          return (0, vF.jsx)(ZI, {});
        case "notifications":
          return (0, vF.jsx)(YI, {});
        case "graphics":
          return (0, vF.jsx)(Uw, {
            minChunkAddDist: wC,
            getValue: bC,
            onChange: uC,
            setApplySettingsCallback: cC
          });
        case "texturePack":
          return (0, vF.jsx)(Mc.d, {});
        case "JN":
          return (0, vF.jsx)(IC.Suspense, {
            fallback: (0, vF.jsx)(wF.e, {}),
            children: (0, vF.jsx)(Ny, {
              setApplySettingsCallback: cC
            })
          });
        case "controls":
          return (0, vF.jsx)(Pw.f, {});
        case "crosshair":
          return (0, vF.jsx)(pc, {});
        case "controller":
          return (0, vF.jsx)(nc.d, {});
        case "updateLog":
          return (0, vF.jsx)(vy, {});
        case "information":
          return (0, vF.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, vF.jsx)("div", {
              className: "SettingBox",
              children: (0, vF.jsx)(IC.Suspense, {
                fallback: (0, vF.jsx)(wF.e, {}),
                children: (0, vF.jsx)(My, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, vF.jsx)(ty, {});
        case "replayViewer":
          return (0, vF.jsx)(Pc, {});
        case "developerTools":
          return (0, vF.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, vF.jsx)(pF, {
              setApplySettingsCallback: cC
            })
          });
        case "feedback":
          return (0, vF.jsx)(gy, {})
      }
    }));

    function fy(CC) {
      return CC ? "general" : "account"
    }
    const Uy = new Map,
      Sy = [2, 2],
      Py = (0, IC.memo)((function(CC) {
        let {
          show: FC
        } = CC;
        const {
          gameState: zC,
          openSettingsCategory: wC
        } = (0, MC.q)(["gameState", "openSettingsCategory"]), {
          userContext: aC
        } = (0, cC.d)(), {
          t: HC
        } = (0, GC.D)(), RC = (0, rC.c)(), OC = (0, IC.useContext)(AC.g).tabs, [xC, ZC] = (0, IC.useState)(null), EC = (0, IC.useRef)(null), QC = (0, yC.l)("minChunkAddDist"), DC = "inGame" === zC, [qC, dC] = (0, IC.useState)({
          tab: fy(DC),
          seq: 0
        }), hC = (0, IC.useRef)(0), [TC, BC] = (0, IC.useState)(null), XC = (0, IC.useRef)(TC);
        XC.current = TC;
        const [mC, LC] = (0, IC.useState)(!1), lC = (0, IC.useRef)(null), eC = (0, tC.g)(nC.g, (0, nC.b)()), sC = (CC, FC, zC) => {
          switch (CC) {
            case "replayViewer":
              return DC;
            case "developerTools":
              return (0, gC.f)(aC);
            case "texturePack":
              return kC.featureFlags.settings.canChangeTexturePack;
            case "JN":
              return kC.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return kC.featureFlags.useSocialFeatures || null !== aC.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== UC.siteUsed;
            case "controller":
              return kC.featureFlags.useControllerSupport && (eC || "controller" === FC);
            case "feedback":
              return zC;
            default:
              return !0
          }
        }, jC = qC.tab, KC = Object.keys(WC.e).filter((CC => sC(CC, jC, RC || mC))), IF = KC.includes(jC) ? jC : fy(DC), [wF, cF] = (0, IC.useState)(!1), gF = (0, IC.useRef)(null);
        if (wF !== FC)
          if (cF(FC), hC.current++, FC) {
            var yF;
            const CC = MC.b.get("openSettingsCategory");
            lC.current = CC, LC(RC);
            const FC = (0, VC.n)() ? Uy.get(DC) : void 0,
              zC = gF.current,
              IC = zC && NC.f.stack().includes(zC.screen) ? zC.tab : null,
              wC = null !== (yF = null !== CC && void 0 !== CC ? CC : IC) && void 0 !== yF ? yF : FC;
            gF.current = null, dC({
              tab: void 0 !== wC && sC(wC, wC, RC) ? wC : fy(DC),
              seq: qC.seq + 1
            }), BC(null)
          } else {
            const CC = NC.f.stack().find((CC => "page" === CC.kind && CC.page === JC.v.SETTINGS));
            gF.current = CC ? {
              tab: IF,
              screen: CC
            } : null
          }(0, tC.d)("toggleFullCoordinateOverlay", (() => {
            const CC = bC("showCoordinates") && bC("showChunkCoordinates") && bC("showFPS");
            uC("showCoordinates", !CC), uC("showChunkCoordinates", !CC), uC("showFPS", !CC)
          }));
        const kF = null !== xC && void 0 !== xC ? xC : OC;
        (0, IC.useEffect)((() => {
          if (FC && null !== kF) return YC(kF)
        }), [FC, kF]), (0, IC.useLayoutEffect)((() => {
          null !== EC.current && (EC.current.scrollTop = 0)
        }), [qC.seq]), (0, IC.useEffect)((() => {
          if ((0, fC.C)(QC)) return;
          const [CC, FC] = (0, pC.f)(), [zC, IC] = (0, SC.c)(QC), wC = (0, PC.c)(QC[0], CC, zC), cC = (0, PC.c)(QC[1], FC, IC);
          vC.gameBridge.send("setChunkAddDistance", {
            horizontal: wC,
            vertical: cC
          })
        }), [QC]);
        const GF = (0, IC.useCallback)((CC => {
            BC((() => CC))
          }), []),
          pF = (0, IC.useRef)(!1),
          nF = (0, IC.useRef)(null),
          MF = (0, IC.useCallback)((async () => {
            const CC = XC.current;
            if (null !== CC) {
              XC.current = null, BC(null), pF.current = !0;
              try {
                await CC()
              } finally {
                pF.current = !1;
                const CC = nF.current;
                nF.current = null, CC && (0, iC.x)(NC.f.stack()) === JC.v.SETTINGS && CC()
              }
            }
          }), []),
          NF = (0, IC.useCallback)((async CC => {
            Uy.set(DC, CC);
            const FC = ++hC.current;
            CC !== IF && await MF(), FC === hC.current && dC((FC => ({
              tab: CC,
              seq: FC.seq + 1
            })))
          }), [DC, IF, MF]);
        var iF, tF;
        return (0, IC.useEffect)((() => {
          if (null !== wC) {
            if (MC.b.set({
                openSettingsCategory: null
              }), lC.current === wC) return lC.current = null, void Uy.set(DC, wC);
            NF(wC)
          }
        }), [wC, DC, NF]), (0, IC.useEffect)((() => {
          if (!FC) return;
          const CC = NC.f.registerHold((CC => pF.current ? (nF.current = CC, !0) : null !== XC.current && (nF.current = CC, MF(), !0)));
          return () => {
            CC(), nF.current = null, MF()
          }
        }), [FC, MF]), iF = EC, tF = FC && !DC, (0, IC.useLayoutEffect)((() => {
          const CC = iF.current,
            FC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".SettingsMenuRight"),
            zC = document.querySelector(".EverythingMenuBarControls");
          if (!tF || !CC || !FC || !zC || "undefined" === typeof ResizeObserver) return;
          const IC = document.documentElement.classList,
            wC = new ResizeObserver((() => {
              const wC = zC.querySelector(".StoreWallet .CurrencyIcon");
              IC.toggle(FF, zF(CC.getBoundingClientRect(), FC.getBoundingClientRect(), wC ? wC.getBoundingClientRect() : null))
            }));
          for (const cC of [CC, FC, zC]) wC.observe(cC);
          return () => {
            wC.disconnect(), IC.remove(FF)
          }
        }), [iF, tF]), FC ? (0, vF.jsx)(oC.f, {
          tabs: KC.map((CC => ({
            value: CC,
            icon: WC.e[CC].icon,
            label: HC(WC.e[CC].displayName)
          }))),
          value: IF,
          ariaLabel: HC("general:settings"),
          swipeable: !0,
          tabsRef: ZC,
          tallTabs: !0,
          onChange: CC => {
            NF(CC)
          },
          children: (0, vF.jsx)("div", {
            ref: EC,
            className: "SettingsMenu",
            children: (0, vF.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, vF.jsx)(Jy, {
                tab: IF,
                inGame: DC,
                minChunkAddDist: null !== QC && void 0 !== QC ? QC : Sy,
                setApplySettingsCallback: GF
              }, IF), null !== TC && (0, vF.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, vF.jsx)(CF.h, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    MF()
                  },
                  children: HC("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var Wy = zC(3849),
      Vy = zC(3863),
      ay = zC(40020);

    function Hy() {
      var CC;
      const {
        userContext: FC
      } = (0, cC.d)();
      return (0, vF.jsx)("div", {
        className: "CharacterCustomisationLoading",
        children: (0, vF.jsx)(Wy.e, {
          OF: !0,
          outfit: (0, Vy.q)(FC.getPlayerCosmetics(), null === (CC = (0, ay.d)(FC)) || void 0 === CC ? void 0 : CC.triedOn)
        })
      })
    }
    var Ry = zC(3880),
      Oy = zC(4177),
      by = zC(40029),
      xy = zC(8003),
      Zy = zC(5406);
    const Ey = (0, IC.lazy)((() => (0, Ry.d)((CC => CC.loadCharacterCustomisationUI()), (CC => CC.CharacterCustomisationUI))));

    function Qy(CC) {
      let {
        mountKey: FC,
        ...zC
      } = CC;
      const {
        userContext: wC
      } = (0, cC.d)(), gC = (0, xy.c)(), {
        sections: yC,
        jump: kC,
        onSectionShown: GC
      } = zC;
      return (0, IC.useLayoutEffect)((() => {
        gC || null !== (0, ay.h)(MC.b.get("menuStack"), wC.whamm) || GC((0, by.d)(yC, kC))
      }), [kC]), gC ? (0, vF.jsx)(IC.Suspense, {
        fallback: (0, vF.jsx)(Hy, {}),
        children: (0, vF.jsx)(Ey, {
          ...zC
        }, FC)
      }) : (0, vF.jsx)(Hy, {})
    }
    const Dy = "openCustomisationTab";

    function uy(CC) {
      var FC, zC, wC;
      let {
        show: gC
      } = CC;
      const {
        t: yC
      } = (0, GC.D)(), {
        userContext: kC
      } = (0, cC.d)(), vC = (0, vz.usePurchasesAllowed)(), pC = (0, IC.useRef)(null);
      var nC, MC;
      kC !== NF.NULL_USER_CONTEXT && (null === (FC = pC.current) || void 0 === FC ? void 0 : FC.whamm) !== kC.whamm && (pC.current = {
        whamm: kC.whamm,
        mountKey: (null !== (nC = null === (MC = pC.current) || void 0 === MC ? void 0 : MC.mountKey) && void 0 !== nC ? nC : -1) + 1
      });
      const [NC, iC] = (0, IC.useState)("characters"), [fC, UC] = (0, IC.useState)({
        tab: "characters",
        seq: 0
      }), SC = CC => {
        UC((FC => ({
          tab: CC,
          seq: FC.seq + 1
        })))
      };
      (0, tC.d)(Dy, SC);
      const PC = null !== (0, Zy.k)(),
        WC = kC.getOwnedCosmeticPacks(),
        VC = JC.lc.filter((CC => "pet" === CC || "aura" === CC || "hands" === CC || "walk" === CC ? PC || (0, Oy.r)(CC).some((FC => FC !== `${CC}_none` && (0, Oy.J)(CC, FC, WC))) : "cape" !== CC && "nameColour" !== CC || ((0, EF.b)(kC.getPlayerRanks()) || vC || "cape" === CC && (0, Oy.r)(CC).some((FC => !(0, Oy.y)(CC, FC) && (0, Oy.J)(CC, FC, WC)))))).join(),
        aC = (0, IC.useMemo)((() => VC.split(",")), [VC]);
      return gC ? (0, vF.jsx)(oC.f, {
        tabs: aC.map((CC => ({
          value: CC,
          icon: JC.Q[CC],
          label: yC(JC.R[CC])
        }))),
        value: NC,
        ariaLabel: yC("general:customize"),
        reselectable: !0,
        onChange: SC,
        children: (0, vF.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, vF.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, vF.jsx)(Qy, {
              mountKey: null !== (zC = null === (wC = pC.current) || void 0 === wC ? void 0 : wC.mountKey) && void 0 !== zC ? zC : 0,
              sections: aC,
              jump: fC,
              onSectionShown: iC
            })
          })
        })
      }) : null
    }
    var qy = zC(40037),
      dy = zC(7836),
      hy = zC(7236),
      Ty = zC(13851),
      By = zC(40046),
      Xy = zC(40052),
      my = zC(4888),
      Ly = zC(10655),
      ly = zC(2925),
      ey = zC(8811);

    function sy(CC) {
      let {
        item: FC,
        size: zC
      } = CC;
      const {
        image: IC,
        schematicId: wC,
        imageColour: cC
      } = FC;
      if (wC) return (0, vF.jsx)("div", {
        className: "ShopSchematic",
        style: zC && {
          width: `${zC.width}rem`,
          height: `${zC.height}rem`
        },
        children: (0, vF.jsx)(ey.c, {
          game: {
            schematicId: wC
          }
        })
      });
      if ((0, Ly.h)(IC)) {
        const CC = zC && `${zC.height}rem`;
        return (0, vF.jsx)("img", {
          src: dz.k[IC],
          style: zC && {
            width: CC,
            height: CC
          },
          alt: IC,
          draggable: !1
        })
      }
      var gC, yC, kC;
      if ((0, ly.d)(IC)) return zC ? (0, vF.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${zC.width}rem`,
          height: "0",
          minHeight: `${zC.height}rem`
        },
        children: (0, vF.jsx)(ly.b, {
          itemName: IC,
          amount: null !== (gC = FC.amount) && void 0 !== gC ? gC : 0,
          amountFontSize: zC.height / 4 + "rem",
          enchantmentTier: null === (yC = FC.enchant) || void 0 === yC ? void 0 : yC.tier
        })
      }) : (0, vF.jsx)(ly.b, {
        itemName: IC,
        amount: 0,
        enchantmentTier: null === (kC = FC.enchant) || void 0 === kC ? void 0 : kC.tier
      });
      const GC = IC.slice(-4);
      return ".jpg" === GC || ".png" === GC ? (0, vF.jsx)(jy, {
        image: IC,
        width: null === zC || void 0 === zC ? void 0 : zC.width
      }) : (0, vF.jsx)(IF.d, {
        name: IC,
        className: "SelectedItemImage",
        style: {
          color: cC
        }
      })
    }

    function jy(CC) {
      let {
        image: FC,
        width: zC
      } = CC;
      const {
        gameNameWithVariation: IC
      } = (0, UI.k)("connectedGame"), wC = FC.endsWith(".jpg");
      return (0, vF.jsx)("img", {
        className: Pz()({
          ShopPixelImage: !wC
        }),
        style: void 0 === zC ? void 0 : {
          width: `${wC?1.6*zC:zC}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,ZF.Ab)(IC)}/${FC}`,
        alt: FC,
        draggable: !1
      })
    }

    function Ky(CC, FC, zC) {
      const IC = FC ? CC : Yy(CC);
      return (0, my.h)(IC, zC) ? ry(IC) : IC
    }

    function Yy(CC) {
      var FC, zC, IC, wC, cC;
      const gC = CC.ifHyperRankUnsold;
      return gC ? {
        ...CC,
        canBuy: null !== (FC = gC.canBuy) && void 0 !== FC ? FC : CC.canBuy,
        buyButtonText: null !== (zC = gC.buyButtonText) && void 0 !== zC ? zC : CC.buyButtonText,
        customTitle: null !== (IC = gC.customTitle) && void 0 !== IC ? IC : CC.customTitle,
        description: null !== (wC = gC.description) && void 0 !== wC ? wC : CC.description,
        hidden: null !== (cC = gC.hidden) && void 0 !== cC ? cC : CC.hidden
      } : CC
    }

    function ry(CC) {
      return {
        ...CC,
        ...CC.ifNoAds,
        buyButtonText: CC.isRewardedAd ? my.b : CC.buyButtonText
      }
    }
    var Ay = zC(3053),
      oy = zC(39831),
      Ck = zC(2715),
      Fk = zC(40061),
      zk = zC(1628),
      Ik = zC(2325),
      wk = zC(13964),
      ck = zC(5110),
      gk = zC(5119),
      yk = zC(40065),
      kk = zC(13856),
      Gk = zC(2333);
    const vk = {
        normal: "0.8em",
        big: "1em"
      },
      pk = (0, IC.memo)((function(CC) {
        let {
          item: FC,
          amount: zC = 0,
          size: IC = "normal",
          tier: wC = null
        } = CC;
        return (0, vF.jsx)("div", {
          className: Pz()("SmpSlot", `SmpSlot-${IC}`),
          children: FC && (0, vF.jsx)(ly.b, {
            itemName: FC,
            amount: zC > 1 ? zC : 0,
            amountFontSize: vk[IC],
            enchantmentTier: wC
          })
        })
      }));

    function nk(CC) {
      let {
        enchant: FC
      } = CC;
      const zC = FC ? (0, By.k)(FC.enchantments) : [];
      return 0 === zC.length ? null : (0, vF.jsx)("small", {
        className: "SmpEnchantments",
        children: zC.map((CC => {
          let [zC, IC] = CC;
          return (0, vF.jsxs)("span", {
            children: [(0, vF.jsx)(Ck.d, {
              text: [{
                icon: (0, By.e)(zC, null === FC || void 0 === FC ? void 0 : FC.enchantmentData)
              }]
            }), (0, By.i)(zC, IC)]
          }, zC)
        }))
      })
    }

    function Mk(CC) {
      let {
        amount: FC,
        exact: zC = !1,
        className: IC
      } = CC;
      return (0, vF.jsxs)("span", {
        className: Pz()("SmpGold", IC),
        children: [(0, vF.jsx)("span", {
          className: "SmpCoin",
          children: (0, vF.jsx)(ly.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), zC ? FC.toLocaleString("en-US") : (0, kk.i)(FC)]
      })
    }

    function Nk(CC) {
      let {
        className: FC,
        children: zC
      } = CC;
      return (0, vF.jsx)(Vz.d, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: FC,
        children: zC
      })
    }

    function ik(CC) {
      let {
        className: FC,
        children: zC,
        ...IC
      } = CC;
      return (0, vF.jsx)(Vz.d, {
        ...IC,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: FC,
        children: zC
      })
    }

    function tk(CC) {
      let {
        count: FC = 5,
        grid: zC = !1
      } = CC;
      return (0, vF.jsx)("div", {
        className: zC ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: FC
        }, ((CC, FC) => (0, vF.jsxs)(Nk, {
          className: Pz()(zC ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, vF.jsx)("div", {
            className: Pz()("SmpSlot", zC ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, vF.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, vF.jsx)("b", {}), (0, vF.jsx)("small", {})]
          }), (0, vF.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, FC)))
      })
    }

    function Jk(CC) {
      let {
        title: FC,
        children: zC
      } = CC;
      return (0, vF.jsxs)(Vz.d, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, vF.jsx)("b", {
          children: FC
        }), zC && (0, vF.jsx)("small", {
          children: zC
        })]
      })
    }

    function fk(CC) {
      let {
        entry: FC
      } = CC;
      return (0, vF.jsx)(Jk, {
        title: (0, vF.jsx)(Ck.d, {
          text: FC.item.customTitle
        }),
        children: (0, vF.jsx)(Ck.d, {
          text: FC.item.description
        })
      })
    }

    function Uk(CC) {
      return 0 === CC.options.length ? null : (0, vF.jsx)(ug.d, {
        ...CC,
        className: Pz()("SmpChoice", CC.className),
        reselectable: !0
      })
    }

    function Sk() {
      return (0, vF.jsx)("span", {
        className: "SmpLoader",
        children: (0, vF.jsx)(gF.b, {})
      })
    }

    function Pk(CC) {
      let {
        value: FC,
        onChange: zC,
        min: wC = 1,
        max: cC,
        step: gC = 1,
        label: yC
      } = CC;
      const kC = (0, IC.useRef)(null),
        GC = (0, IC.useRef)(FC);
      GC.current = FC;
      const [vC, pC] = (0, IC.useState)(null), nC = CC => Math.max(wC, Math.min(cC, Math.floor(CC))), MC = CC => {
        const FC = GC.current,
          IC = "function" === typeof gC ? gC(FC, CC) : gC,
          wC = nC(FC + IC * CC);
        GC.current = wC, zC(wC)
      };
      (0, IC.useEffect)((() => {
        if (null === vC) return;
        let CC;
        const FC = () => {
            pC(null)
          },
          zC = setTimeout((() => {
            CC = setInterval((() => {
              MC(vC);
              const CC = GC.current;
              (vC > 0 ? CC >= cC : CC <= wC) && FC()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", FC), window.addEventListener("pointercancel", FC), window.addEventListener("blur", FC), () => {
          clearTimeout(zC), clearInterval(CC), window.removeEventListener("pointerup", FC), window.removeEventListener("pointercancel", FC), window.removeEventListener("blur", FC)
        }
      }), [vC]), (0, IC.useEffect)((() => {
        const CC = kC.current;
        CC && document.activeElement !== CC && CC.value !== String(FC) && (CC.value = String(FC))
      }), [FC]), (0, IC.useEffect)((() => {
        const CC = kC.current;
        if (!CC) return;
        const FC = () => {
          CC.value = String(GC.current)
        };
        return CC.addEventListener("blur", FC), () => {
          CC.removeEventListener("blur", FC)
        }
      }), []);
      const NC = CC => (0, vF.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${CC>0?"More":"Less"} ${yC}`,
        disabled: CC > 0 ? FC >= cC : FC <= wC,
        onPointerDown: FC => {
          0 === FC.button && ((0, Gk.r)(), MC(CC), pC(CC))
        },
        onKeyDown: FC => {
          "Enter" !== FC.key && " " !== FC.key || MC(CC)
        },
        onContextMenu: CC => {
          CC.preventDefault()
        },
        children: CC > 0 ? "+" : "\u2212"
      });
      return (0, vF.jsxs)("div", {
        className: "SmpStepper",
        children: [NC(-1), (0, vF.jsx)(cF.e, {
          className: "SmpStepperInput",
          domRef: kC,
          defaultValue: String(FC),
          ariaLabel: yC,
          type: "text",
          blurOnEnter: !0,
          onValueChange: CC => {
            const FC = CC.replace(/[^\d]/g, "");
            kC.current && FC !== CC && (kC.current.value = FC), "" !== FC && zC(nC(Number(FC)))
          }
        }), NC(1)]
      })
    }

    function Wk(CC) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, CC))) - 1))
    }
    var Vk = zC(40069),
      ak = zC(830);
    const Hk = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    ak.s, ZF.tc.length;
    new Map;
    var Rk = zC(7106);

    function Ok(CC) {
      for (const FC in CC)
        if (CC[FC].smp) return !0;
      return !1
    }

    function bk(CC, FC) {
      var zC;
      return FC && (null === (zC = CC[FC]) || void 0 === zC ? void 0 : zC.smp) || null
    }

    function xk(CC, FC) {
      const zC = [];
      for (const wC of (0, yk.j)(CC)) {
        var IC;
        const cC = CC[wC];
        (null === (IC = cC.smp) || void 0 === IC ? void 0 : IC.kind) === FC && zC.push({
          key: wC,
          item: cC,
          meta: cC.smp
        })
      }
      return zC
    }

    function Zk(CC, FC) {
      var zC;
      return null !== (zC = xk(CC, FC)[0]) && void 0 !== zC ? zC : null
    }
    const Ek = "50% 0% 50% 0%",
      Qk = [{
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

    function Dk(CC) {
      const FC = CC - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: zC,
          suffix: IC
        }
        of Qk)
        if (FC >= zC) return `${Math.floor(FC/zC)}${IC}`;
      return "<1s"
    }

    function uk(CC) {
      const FC = CC.match(/\d+/);
      return FC ? Number(FC[0]) : 0
    }

    function qk(CC) {
      const FC = CC.map(Ty.f),
        zC = [];
      return FC.forEach(((CC, IC) => {
        const wC = uk(CC),
          cC = IC === FC.length - 1;
        (cC || 1 === wC || 10 === wC || 100 === wC) && zC.push({
          label: CC,
          quantity: wC,
          isAll: cC
        })
      })), zC
    }
    let dk = null;

    function hk() {
      var CC;
      let FC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
        zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
        IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const wC = `${(0,Rk.i)()}\x1f${FC.join("\x1e")}\x1f${zC.join("\x1e")}\x1f${JSON.stringify(IC)}`;
      if ((null === (CC = dk) || void 0 === CC ? void 0 : CC.key) === wC) return dk.items;
      const cC = new Set(zC),
        gC = new Set,
        yC = [],
        kC = (CC, FC) => {
          var zC;
          if (!CC || gC.has(CC) || cC.has(CC)) return;
          gC.add(CC);
          const wC = null !== (zC = IC[CC]) && void 0 !== zC ? zC : CC;
          yC.push({
            name: CC,
            label: wC,
            lowerLabel: wC.toLowerCase(),
            lowerName: CC.toLowerCase(),
            category: FC
          })
        };
      for (const vC of (0, Vk.creativeItemIds)()) {
        var GC;
        if (!(0, Vk.itemIsDisabled)(vC, !0, !0, !1) && !(0, Vk.showOnlyInCreativeSearch)(vC)) kC((0, Rk.h)(vC), null !== (GC = (0, Vk.creativeCategoryOf)(vC)) && void 0 !== GC ? GC : "other")
      }
      for (const vC of FC) kC(vC, "other");
      return dk = {
        key: wC,
        items: yC
      }, yC
    }

    function Tk(CC) {
      const FC = new Map;
      for (const zC of CC) {
        let CC = FC.get(zC.category);
        CC || (CC = [], FC.set(zC.category, CC)), CC.push(zC)
      }
      return [...Hk, "other"].filter((CC => FC.has(CC))).map((CC => ({
        category: CC,
        items: FC.get(CC)
      })))
    }

    function Bk(CC, FC) {
      const zC = FC.trim().toLowerCase();
      if (!zC) return [];
      const IC = CC => {
          if (CC === zC) return 0;
          if (CC.startsWith(zC)) return 1;
          const FC = CC.indexOf(zC);
          return -1 === FC ? -1 : 2 + FC
        },
        wC = [];
      for (const yC of CC) {
        const CC = [IC(yC.lowerLabel), IC(yC.lowerName)].filter((CC => -1 !== CC));
        CC.length && wC.push({
          item: yC,
          rank: Math.min(...CC)
        })
      }
      if (wC.length > 0) return wC.sort(((CC, FC) => CC.rank - FC.rank)).map((CC => CC.item));
      const cC = [...zC],
        gC = CC => {
          let FC = 0;
          for (const zC of cC) {
            if (FC = CC.indexOf(zC, FC), -1 === FC) return !1;
            FC++
          }
          return !0
        };
      return CC.filter((CC => gC(CC.lowerLabel) || gC(CC.lowerName)))
    }

    function Xk(CC, FC) {
      var zC;
      return null !== (zC = null === CC || void 0 === CC ? void 0 : CC[FC]) && void 0 !== zC ? zC : FC
    }

    function mk(CC) {
      const FC = CC.userInput;
      if ("dropdown" !== (null === FC || void 0 === FC ? void 0 : FC.type) || 0 === FC.dropdownOptions.length) return null;
      const zC = FC.dropdownOptions.map(Ty.f);
      return FC.initialValue && zC.includes(FC.initialValue) ? FC.initialValue : zC[zC.length - 1]
    }

    function Lk(CC, FC) {
      const zC = CC.userInput;
      return void 0 !== FC && "dropdown" === (null === zC || void 0 === zC ? void 0 : zC.type) && zC.dropdownOptions.map(Ty.f).includes(FC) ? FC : mk(CC)
    }

    function lk(CC) {
      return void 0 === CC ? "" : JSON.stringify(CC)
    }
    const ek = (0, IC.createContext)(null);

    function sk() {
      return (0, IC.useContext)(ek)
    }
    var jk = zC(4041);
    const Kk = (0, IC.memo)((function(CC) {
        let {
          name: FC,
          label: zC,
          onPick: IC
        } = CC;
        return (0, vF.jsxs)(ik, {
          className: "SmpCatalogueTile",
          title: zC,
          onClick: () => {
            IC(FC)
          },
          children: [(0, vF.jsx)(pk, {
            item: FC,
            size: "big"
          }), (0, vF.jsx)("span", {
            children: zC
          })]
        })
      })),
      Yk = (0, IC.memo)((function(CC) {
        let {
          items: FC,
          query: zC,
          onPick: wC
        } = CC;
        const {
          t: cC
        } = (0, GC.D)(), [gC, yC] = (0, IC.useState)(new Set), kC = (0, IC.useMemo)((() => Tk(FC)), [FC]), vC = (0, IC.useMemo)((() => Bk(FC, zC).slice(0, 60)), [FC, zC]);
        return zC.trim() ? 0 === vC.length ? (0, vF.jsx)(Jk, {
          title: cC("smpShop:noItemsFound", {
            query: zC.trim()
          }),
          children: cC("smpShop:tryShorterName")
        }) : (0, vF.jsx)(jk.b, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: Ek,
          observerUpdateDeps: [zC],
          children: vC.map((CC => (0, vF.jsx)(Kk, {
            name: CC.name,
            label: CC.label,
            onPick: wC
          }, CC.name)))
        }) : (0, vF.jsx)(vF.Fragment, {
          children: kC.map((CC => {
            let {
              category: FC,
              items: zC
            } = CC;
            const IC = gC.has(FC) || zC.length <= 48,
              kC = IC ? zC : zC.slice(0, 48);
            return (0, vF.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, vF.jsxs)("h4", {
                children: [cC("other" === FC ? "smpShop:otherItems" : `creativeInventory:${FC}`), !IC && (0, vF.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    yC(new Set([...gC, FC]))
                  },
                  children: cC("smpShop:showAll", {
                    count: zC.length
                  })
                })]
              }), (0, vF.jsx)(jk.b, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: Ek,
                observerUpdateDeps: [IC],
                children: kC.map((CC => (0, vF.jsx)(Kk, {
                  name: CC.name,
                  label: CC.label,
                  onPick: wC
                }, CC.name)))
              })]
            }, FC)
          }))
        })
      }));

    function rk(CC, FC) {
      var zC;
      const wC = sk(),
        [cC, gC] = (0, IC.useState)(void 0),
        yC = (0, IC.useRef)(void 0),
        kC = (0, IC.useRef)(0),
        GC = (0, IC.useRef)(void 0),
        vC = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.meta.item) && void 0 !== zC ? zC : null,
        pC = !!CC && wC.isPending(CC.key);
      (0, IC.useEffect)((() => {
        if (!CC || pC || !FC || void 0 === cC || cC === vC) return;
        const zC = cC === yC.current && wC.gaveUpAt(CC.key) > kC.current && GC.current !== cC;
        (cC !== yC.current || zC) && wC.act(CC.key, null !== cC && void 0 !== cC ? cC : kk.d, zC) && (zC && (GC.current = cC), yC.current = cC, kC.current = Date.now())
      }), [CC, pC, FC, cC, vC, wC]);
      const nC = (0, IC.useCallback)((CC => {
          yC.current = void 0, GC.current = void 0, gC(CC)
        }), []),
        MC = void 0 !== cC && cC !== vC && (pC || yC.current !== cC);
      return {
        searched: vC,
        shown: MC ? cC : vC,
        searchFor: nC,
        loading: MC || pC || null !== vC && !FC
      }
    }

    function Ak(CC, FC) {
      const {
        searched: zC,
        shown: wC,
        searchFor: cC,
        loading: gC
      } = rk(CC, FC), yC = (0, IC.useMemo)((() => hk(null === CC || void 0 === CC ? void 0 : CC.meta.extra, null === CC || void 0 === CC ? void 0 : CC.meta.excluded, null === CC || void 0 === CC ? void 0 : CC.meta.names)), [null === CC || void 0 === CC ? void 0 : CC.meta.extra, null === CC || void 0 === CC ? void 0 : CC.meta.excluded, null === CC || void 0 === CC ? void 0 : CC.meta.names]), [kC, GC] = (0, IC.useState)(""), [vC, pC] = (0, IC.useState)(0), [nC, MC] = (0, IC.useState)("recent"), NC = (0, IC.useCallback)((CC => {
        GC(""), pC((CC => CC + 1)), cC(CC)
      }), [cC]), iC = "browse" === nC || "" !== kC.trim();
      return {
        searched: zC,
        shown: wC,
        searchFor: cC,
        loading: gC,
        catalogue: yC,
        names: null === CC || void 0 === CC ? void 0 : CC.meta.names,
        query: kC,
        setQuery: GC,
        searchBoxKey: vC,
        pickItem: NC,
        setView: MC,
        browsing: iC
      }
    }

    function CG(CC) {
      let {
        browser: FC,
        children: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), wC = sk();
      return (0, vF.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, vF.jsx)("div", {
          className: "SmpSearch",
          children: (0, vF.jsx)(cF.e, {
            className: "SmpSearchInput",
            placeholderText: IC("smpShop:searchPlaceholder"),
            defaultValue: FC.query,
            onValueChange: CC => {
              FC.setQuery(CC), FC.searched && CC.trim() && FC.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const CC = Bk(FC.catalogue, FC.query)[0];
              CC ? FC.pickItem(CC.name) : FC.query.trim() && wC.notify(IC("smpShop:noItemsFound", {
                query: FC.query.trim()
              }))
            }
          }, FC.searchBoxKey)
        }), zC]
      })
    }

    function FG(CC) {
      let {
        browser: FC,
        recentLabel: zC,
        children: IC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)();
      return (0, vF.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, vF.jsx)(Uk, {
          options: [{
            value: "recent",
            label: zC
          }, {
            value: "browse",
            label: wC("smpShop:browseItems")
          }],
          value: FC.browsing ? "browse" : "recent",
          onChange: FC.setView,
          ariaLabel: wC("smpShop:show")
        }), !FC.browsing && IC]
      })
    }

    function zG(CC) {
      let {
        item: FC,
        names: zC,
        summary: IC,
        onBack: wC,
        children: cC
      } = CC;
      const {
        t: gC
      } = (0, GC.D)();
      return (0, vF.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, vF.jsx)(CF.d, {
          className: "SmpBackButton",
          onClick: wC,
          children: gC("general:back")
        }), (0, vF.jsx)(pk, {
          item: FC,
          size: "big"
        }), (0, vF.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, vF.jsx)("b", {
            children: Xk(zC, FC)
          }), IC && (0, vF.jsx)("small", {
            children: IC
          })]
        }), cC]
      })
    }

    function IG(CC) {
      let {
        browser: FC,
        className: zC,
        action: IC,
        above: wC,
        list: cC,
        summary: gC,
        recentLabel: yC,
        listControls: kC,
        onBack: GC
      } = CC;
      return (0, vF.jsxs)("div", {
        className: Pz()("SmpScreen", zC),
        children: [(0, vF.jsx)(CG, {
          browser: FC,
          children: IC
        }), FC.shown && (0, vF.jsx)(zG, {
          item: FC.shown,
          names: FC.names,
          summary: !FC.loading && gC,
          onBack: () => {
            null === GC || void 0 === GC || GC(), FC.searchFor(null)
          },
          children: kC
        }), wC, FC.shown ? cC : (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)(FG, {
            browser: FC,
            recentLabel: yC,
            children: kC
          }), FC.browsing ? (0, vF.jsx)(Yk, {
            items: FC.catalogue,
            query: FC.query,
            onPick: FC.pickItem
          }) : cC]
        })]
      })
    }

    function wG(CC, FC) {
      const zC = CC.map((CC => {
        let {
          meta: FC
        } = CC;
        return FC.pricePerItem
      }));
      return "min" === FC ? Math.min(...zC) : Math.max(...zC)
    }
    var cG = zC(11299);
    const gG = (0, IC.memo)((function(CC) {
      var FC, zC, IC;
      const {
        t: wC
      } = (0, GC.D)(), cC = null === CC.seller, gC = CC.quantity * CC.pricePerItem;
      return (0, vF.jsxs)(Nk, {
        className: CC.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, vF.jsx)(pk, {
          item: CC.item,
          amount: CC.quantity,
          size: CC.grid ? "big" : "normal",
          tier: null !== (FC = null === (zC = CC.enchant) || void 0 === zC ? void 0 : zC.tier) && void 0 !== FC ? FC : null
        }), (0, vF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, vF.jsx)("b", {
            children: (0, vF.jsx)(Ck.d, {
              text: null !== (IC = CC.title) && void 0 !== IC ? IC : `${CC.quantity}x ${CC.item}`
            })
          }), (0, vF.jsx)(nk, {
            enchant: CC.enchant
          }), (0, vF.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, vF.jsx)("span", {
              children: cC ? wC("smpShop:you") : (0, vF.jsx)(Ck.d, {
                text: [{
                  entityName: CC.seller
                }]
              })
            }), (0, vF.jsx)("span", {
              children: wC("smpShop:timeLeft", {
                time: Dk(CC.expiresAt)
              })
            })]
          })]
        }), (0, vF.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, vF.jsx)(Mk, {
            amount: CC.pricePerItem
          }), (0, vF.jsx)("small", {
            children: wC("smpShop:each")
          })]
        }), (0, vF.jsx)(CF.h, {
          className: "SmpBuyButton",
          disabled: cC || !CC.canAfford && !CC.busy,
          loading: CC.busy,
          onClick: () => {
            CC.onBuy(CC.itemKey)
          },
          children: cC ? wC("smpShop:yours") : (0, vF.jsx)(Mk, {
            amount: gC
          })
        })]
      })
    }));

    function yG() {
      const [CC, FC] = (0, cG.c)("smpMarketView", "list");
      return ["grid" === CC ? "grid" : "list", FC]
    }

    function kG(CC) {
      let {
        view: FC,
        onChange: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return (0, vF.jsx)(ug.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: IC("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, vF.jsx)(IF.d, {
            name: "list"
          }),
          ariaLabel: IC("smpShop:listView")
        }, {
          value: "grid",
          label: (0, vF.jsx)(IF.d, {
            name: "grid-2"
          }),
          ariaLabel: IC("smpShop:gridView")
        }],
        value: FC,
        onChange: zC
      })
    }

    function GG(CC) {
      let {
        entries: FC,
        view: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), wC = sk(), cC = "grid" === zC;
      return (0, vF.jsxs)(vF.Fragment, {
        children: [!cC && (0, vF.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, vF.jsx)("span", {}), (0, vF.jsx)("span", {
            children: IC("smpShop:columnItem")
          }), (0, vF.jsx)("span", {
            children: IC("smpShop:columnPriceEach")
          }), (0, vF.jsx)("span", {
            children: IC("smpShop:columnTotal")
          })]
        }), (0, vF.jsx)(jk.b, {
          lazyLoadedClassName: cC ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: Ek,
          observerUpdateDeps: [FC.length],
          children: FC.map((CC => {
            let {
              key: FC,
              item: zC,
              meta: IC
            } = CC;
            const gC = IC.quantity * IC.pricePerItem;
            return (0, vF.jsx)(gG, {
              itemKey: FC,
              item: IC.item,
              title: zC.customTitle,
              quantity: IC.quantity,
              pricePerItem: IC.pricePerItem,
              seller: IC.seller,
              expiresAt: IC.expiresAt,
              enchant: zC.enchant,
              busy: wC.isPending(FC) || null !== IC.seller && !1 === zC.canBuy,
              canAfford: wC.canAfford(zC, gC),
              grid: cC,
              onBuy: wC.act
            }, FC)
          }))
        }, zC)]
      })
    }
    const vG = [1, 10, 100],
      pG = [1, 10, 100, 999];

    function nG(CC) {
      var FC, zC, wC, cC, gC, yC, kC, vC, pC, nC;
      const {
        t: MC
      } = (0, GC.D)(), NC = sk(), {
        creator: iC,
        mode: tC
      } = CC, [JC, fC] = (0, IC.useState)(null !== (FC = null === iC || void 0 === iC ? void 0 : iC.meta.item) && void 0 !== FC ? FC : null), [UC, SC] = (0, IC.useState)(1), [PC, WC] = (0, IC.useState)(0), [VC, aC] = (0, IC.useState)(""), [HC, RC] = (0, IC.useState)(0), OC = (0, IC.useRef)(JC), bC = (0, IC.useRef)(!1), [xC, ZC] = (0, IC.useState)(!1), EC = null !== (zC = null === iC || void 0 === iC ? void 0 : iC.meta.item) && void 0 !== zC ? zC : null, QC = null !== (wC = null === iC || void 0 === iC ? void 0 : iC.meta.owned) && void 0 !== wC ? wC : 0;
      (0, IC.useEffect)((() => {
        CC.searching || null === EC || EC === OC.current || (OC.current = EC, bC.current = !1, fC(EC), WC(0), SC("list" === tC ? Math.max(1, QC) : 1))
      }), [EC, CC.searching]);
      const DC = !!iC && !!JC && iC.meta.item === JC,
        uC = DC ? iC.meta.owned : null !== (cC = null === (gC = CC.inventory) || void 0 === gC || null === (yC = gC.find((CC => CC.item === JC))) || void 0 === yC ? void 0 : yC.quantity) && void 0 !== cC ? cC : 0,
        qC = "list" === tC ? Math.max(1, uC) : 45954,
        dC = null !== (kC = CC.prices[0]) && void 0 !== kC ? kC : null,
        hC = CC.prices.length ? Math.round(CC.prices.reduce(((CC, FC) => CC + FC), 0) / CC.prices.length) : null,
        TC = null === (vC = CC.inventory) || void 0 === vC || null === (pC = vC.find((CC => CC.item === JC))) || void 0 === pC ? void 0 : pC.sellPrice;
      (0, IC.useEffect)((() => {
        var CC;
        DC && (SC((CC => "list" === tC ? Math.min(Math.max(1, CC), Math.max(1, uC)) : CC)), bC.current || WC(null !== (CC = null !== dC && void 0 !== dC ? dC : hC) && void 0 !== CC ? CC : Math.max(1, null !== TC && void 0 !== TC ? TC : 1)))
      }), [DC, uC, JC, dC, hC]);
      const BC = CC => {
          bC.current = !0, WC(CC)
        },
        XC = FC => {
          var zC, IC, wC;
          OC.current = FC, bC.current = !1, ZC(!1), aC(""), RC((CC => CC + 1)), fC(FC), WC(0), SC("list" === tC && null !== (zC = null === (IC = CC.inventory) || void 0 === IC || null === (wC = IC.find((CC => CC.item === FC))) || void 0 === wC ? void 0 : wC.quantity) && void 0 !== zC ? zC : 1), (null === iC || void 0 === iC ? void 0 : iC.meta.item) !== FC && CC.onPickItem(FC)
        },
        mC = UC * PC,
        LC = "list" === tC && null !== iC && void 0 !== iC && iC.meta.fee ? (0, kk.j)(iC.meta.fee, mC) : 0,
        lC = !!iC && NC.isPending(iC.key),
        eC = DC && !CC.searching && UC >= 1 && PC >= 1 && ("order" === tC || uC >= UC) && !lC,
        sC = !!JC && !DC && !CC.searching && UC >= 1 && PC >= 1,
        jC = () => {
          eC ? NC.act(iC.key, `${UC}${kk.g}${PC}`) : sC && (CC.onPickItem(JC), ZC(!0))
        };
      (0, IC.useEffect)((() => {
        xC && DC && !CC.searching && (ZC(!1), jC())
      }), [xC, DC, CC.searching]);
      const KC = !!JC && !DC && (CC.searching || xC),
        YC = JC ? Xk(CC.names, JC) : "",
        rC = (0, IC.useMemo)((() => Bk(CC.catalogue, VC).slice(0, 8)), [CC.catalogue, VC]),
        AC = ("list" === tC ? vG.filter((CC => CC < uC)) : pG).map((CC => ({
          value: CC,
          label: String(CC)
        })));
      "list" === tC && uC > 0 && AC.push({
        value: uC,
        label: MC("smpShop:all", {
          count: uC
        })
      });
      const oC = [];
      return null !== dC && (dC > 1 && oC.push({
        value: dC - 1,
        label: MC("smpShop:undercut", {
          price: (0, kk.i)(dC - 1)
        })
      }), oC.push({
        value: dC,
        label: MC("smpShop:lowest", {
          price: (0, kk.i)(dC)
        })
      })), null !== hC && hC !== dC && oC.push({
        value: hC,
        label: MC("smpShop:average", {
          price: (0, kk.i)(hC)
        })
      }), (0, vF.jsxs)(Vz.d, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, vF.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, vF.jsx)("b", {
            children: MC("list" === tC ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, vF.jsx)(ik, {
            className: "SmpIconButton",
            "aria-label": MC("smpShop:close"),
            onClick: CC.onClose,
            children: (0, vF.jsx)(IF.d, {
              name: "xmark"
            })
          })]
        }), "list" === tC && (0, vF.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (nC = CC.inventory) && void 0 !== nC && nC.length ? CC.inventory.map((CC => {
            let {
              item: FC,
              quantity: zC
            } = CC;
            return (0, vF.jsx)(ik, {
              title: FC,
              className: Pz()("SmpPickerSlot", {
                SmpPickerSlotOn: FC === JC
              }),
              onClick: () => {
                XC(FC)
              },
              children: (0, vF.jsx)(pk, {
                item: FC,
                amount: zC
              })
            }, FC)
          })) : (0, vF.jsx)("span", {
            className: "SmpMuted",
            children: MC("smpShop:nothingToList")
          })
        }), ("list" === tC || !JC) && (0, vF.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, vF.jsx)(cF.e, {
            className: "SmpSearchInput",
            placeholderText: MC("list" === tC ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: VC,
            onValueChange: aC,
            blurOnEnter: !0,
            onEnter: () => {
              rC[0] && XC(rC[0].name)
            }
          }, HC), rC.length > 0 && (0, vF.jsx)("div", {
            className: "SmpPicker",
            children: rC.map((CC => {
              let {
                name: FC
              } = CC;
              return (0, vF.jsx)(ik, {
                title: FC,
                className: Pz()("SmpPickerSlot", {
                  SmpPickerSlotOn: FC === JC
                }),
                onClick: () => {
                  XC(FC)
                },
                children: (0, vF.jsx)(pk, {
                  item: FC
                })
              }, FC)
            }))
          })]
        }), JC && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsxs)("div", {
            className: "SmpPickedName",
            children: [YC, KC && (0, vF.jsx)(Sk, {})]
          }), (0, vF.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, vF.jsxs)("div", {
              className: "SmpField",
              children: [(0, vF.jsxs)("span", {
                children: [MC("smpShop:quantity"), "list" === tC && DC && (0, vF.jsx)("small", {
                  children: MC("smpShop:youHave", {
                    count: uC
                  })
                })]
              }), (0, vF.jsx)(Pk, {
                value: UC,
                onChange: SC,
                max: qC,
                label: MC("smpShop:quantity")
              }), (0, vF.jsx)(Uk, {
                options: AC,
                value: UC,
                onChange: SC,
                ariaLabel: MC("smpShop:quantity")
              })]
            }), (0, vF.jsxs)("div", {
              className: "SmpField",
              children: [(0, vF.jsx)("span", {
                children: MC("smpShop:pricePerItem")
              }), (0, vF.jsx)(Pk, {
                value: Math.max(1, PC),
                onChange: BC,
                max: 9999999,
                step: Wk,
                label: MC("smpShop:pricePerItem")
              }), (0, vF.jsx)(Uk, {
                options: oC,
                value: PC,
                onChange: BC,
                ariaLabel: MC("smpShop:pricePerItem")
              })]
            })]
          }), "list" === tC && (0, vF.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, vF.jsxs)("span", {
              children: [MC("smpShop:youGet"), " ", (0, vF.jsx)(Mk, {
                amount: Math.max(0, mC - LC),
                exact: !0
              })]
            }), (0, vF.jsx)("small", {
              children: LC > 0 ? MC("smpShop:listingFee", {
                fee: LC.toLocaleString("en-US")
              }) : MC("smpShop:listingRules")
            })]
          }), (0, vF.jsx)(CF.w, {
            className: "SmpSubmit",
            disabled: !eC && !sC && !lC,
            loading: lC || KC || DC && CC.searching,
            onClick: jC,
            children: "list" === tC ? MC("smpShop:listButton", {
              count: UC,
              item: YC
            }) : (0, vF.jsxs)(vF.Fragment, {
              children: [MC("smpShop:orderButton", {
                count: UC,
                item: YC
              }), " ", PC >= 1 && (0, vF.jsx)(Mk, {
                amount: mC
              })]
            })
          })]
        })]
      })
    }

    function MG(CC) {
      for (const FC in CC)
        if ("sell" === CC[FC].smp) return xk(CC[FC].items, "sell").filter((CC => {
          let {
            item: FC
          } = CC;
          return !FC.enchant
        })).map((CC => {
          let {
            meta: FC
          } = CC;
          return {
            item: FC.item,
            quantity: FC.quantity,
            sellPrice: FC.pricePerItem
          }
        }));
      return []
    }

    function NG() {
      var CC;
      const {
        t: FC
      } = (0, GC.D)(), zC = sk(), wC = null === (CC = zC.shopInfo[zC.categoryKey]) || void 0 === CC ? void 0 : CC.items, cC = Zk(wC, "search"), gC = Zk(wC, "creator"), yC = xk(wC, "enchantedCreator"), kC = xk(wC, "listing"), vC = Zk(wC, "empty"), pC = Ak(cC, kC.length > 0 || null !== vC), {
        searched: nC,
        shown: MC,
        loading: NC
      } = pC, [iC, tC] = (0, IC.useState)(!1), [JC, fC] = yG(), UC = "grid" === JC, SC = (0, IC.useMemo)((() => kC.filter((CC => {
        let {
          meta: FC
        } = CC;
        return null !== FC.seller && FC.item === nC
      })).map((CC => {
        let {
          meta: FC
        } = CC;
        return FC.pricePerItem
      })).sort(((CC, FC) => CC - FC))), [kC, nC]), PC = (0, IC.useMemo)((() => {
        const CC = new Set(pC.catalogue.map((CC => {
          let {
            name: FC
          } = CC;
          return FC
        })));
        return MG(zC.shopInfo).filter((FC => {
          let {
            item: zC
          } = FC;
          return CC.has(zC)
        }))
      }), [zC.shopInfo, pC.catalogue]);
      return (0, vF.jsx)(IG, {
        browser: pC,
        className: "SmpMarketTab",
        recentLabel: FC("smpShop:recentlyListed"),
        action: (0, vF.jsx)(CF.w, {
          className: "SmpSellButton",
          onClick: () => {
            tC((CC => !CC))
          },
          children: FC("smpShop:sell")
        }),
        above: iC && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)(nG, {
            mode: "list",
            creator: gC,
            inventory: PC,
            catalogue: pC.catalogue,
            names: pC.names,
            searching: NC,
            prices: SC,
            onPickItem: pC.searchFor,
            onClose: () => {
              tC(!1)
            }
          }), yC.length > 0 && (0, vF.jsx)(iG, {
            entries: yC
          })]
        }),
        listControls: (0, vF.jsx)(kG, {
          view: JC,
          onChange: fC
        }),
        summary: MC && (kC.length > 0 ? FC(1 === kC.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: kC.length,
          price: (0, kk.i)(wG(kC, "min"))
        }) : FC("smpShop:noOneSelling", {
          item: Xk(pC.names, MC)
        })),
        list: NC ? (0, vF.jsx)(tk, {
          grid: UC
        }) : kC.length > 0 ? (0, vF.jsx)(GG, {
          entries: kC,
          view: JC
        }) : vC ? (0, vF.jsx)(fk, {
          entry: vC
        }) : (0, vF.jsx)(tk, {
          count: 3,
          grid: UC
        })
      })
    }

    function iG(CC) {
      let {
        entries: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), wC = sk(), [cC, gC] = (0, IC.useState)({});
      return (0, vF.jsx)("div", {
        className: "SmpList",
        children: FC.map((CC => {
          var FC, IC, yC;
          let {
            key: kC,
            item: GC,
            meta: vC
          } = CC;
          const pC = null !== (FC = cC[kC]) && void 0 !== FC ? FC : 1;
          return (0, vF.jsxs)(Nk, {
            className: "SmpRow",
            children: [(0, vF.jsx)(pk, {
              item: vC.item,
              amount: vC.quantity,
              tier: null !== (IC = null === (yC = GC.enchant) || void 0 === yC ? void 0 : yC.tier) && void 0 !== IC ? IC : null
            }), (0, vF.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, vF.jsx)("b", {
                children: (0, vF.jsx)(Ck.d, {
                  text: GC.customTitle
                })
              }), (0, vF.jsx)(nk, {
                enchant: GC.enchant
              })]
            }), (0, vF.jsx)(Pk, {
              value: pC,
              onChange: CC => {
                gC({
                  ...cC,
                  [kC]: CC
                })
              },
              max: 9999999,
              step: Wk,
              label: zC("smpShop:pricePerItem")
            }), (0, vF.jsxs)(CF.w, {
              loading: wC.isPending(kC),
              onClick: () => {
                wC.act(kC, String(pC))
              },
              children: [zC("smpShop:list"), " ", (0, vF.jsx)(Mk, {
                amount: pC
              })]
            })]
          }, kC)
        }))
      })
    }
    const tG = (0, IC.memo)((function(CC) {
      let {
        itemKey: FC,
        item: zC,
        quantity: IC,
        pricePerItem: wC,
        tier: cC,
        selected: gC,
        onSelect: yC
      } = CC;
      return (0, vF.jsxs)(ik, {
        className: Pz()("SmpInventorySlot", {
          SmpInventorySlotOn: gC
        }),
        title: zC,
        onClick: () => {
          yC(FC)
        },
        children: [(0, vF.jsx)(pk, {
          item: zC,
          amount: IC,
          tier: cC
        }), (0, vF.jsx)(Mk, {
          amount: wC
        })]
      })
    }));

    function JG() {
      var CC;
      const {
        t: FC
      } = (0, GC.D)(), zC = sk(), wC = null === (CC = zC.shopInfo[zC.categoryKey]) || void 0 === CC ? void 0 : CC.items, cC = xk(wC, "sell"), gC = Zk(wC, "empty"), [yC, kC] = (0, IC.useState)(null), [vC, pC] = (0, IC.useState)({}), nC = cC.find((CC => {
        let {
          key: FC
        } = CC;
        return FC === yC
      }));
      return 0 === cC.length ? (0, vF.jsx)("div", {
        className: "SmpScreen",
        children: (0, vF.jsx)(Jk, {
          title: gC ? (0, vF.jsx)(Ck.d, {
            text: gC.item.customTitle
          }) : FC("smpShop:nothingToSell"),
          children: gC && (0, vF.jsx)(Ck.d, {
            text: gC.item.description
          })
        })
      }) : (0, vF.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, vF.jsx)("div", {
          className: "SmpInventoryGrid",
          children: cC.map((CC => {
            var FC, zC;
            let {
              key: IC,
              item: wC,
              meta: cC
            } = CC;
            return (0, vF.jsx)(tG, {
              itemKey: IC,
              item: cC.item,
              quantity: cC.quantity,
              pricePerItem: cC.pricePerItem,
              tier: null !== (FC = null === (zC = wC.enchant) || void 0 === zC ? void 0 : zC.tier) && void 0 !== FC ? FC : null,
              selected: IC === yC,
              onSelect: kC
            }, IC)
          }))
        }), (0, vF.jsx)(Vz.d, {
          level: 3,
          surface: "panel",
          className: Pz()("SmpSellBar", {
            SmpSellBarIdle: !nC
          }),
          children: nC ? (0, vF.jsx)(fG, {
            entry: nC,
            choice: Lk(nC.item, vC[nC.key]),
            onChoose: CC => {
              pC({
                ...vC,
                [nC.key]: CC
              })
            }
          }) : (0, vF.jsx)("span", {
            className: "SmpMuted",
            children: FC("smpShop:tapToSell")
          })
        })]
      })
    }

    function fG(CC) {
      var FC, zC, IC, wC;
      let {
        entry: cC,
        choice: gC,
        onChoose: yC
      } = CC;
      const {
        t: kC
      } = (0, GC.D)(), vC = sk(), {
        key: pC,
        item: nC,
        meta: MC
      } = cC, NC = qk("dropdown" === (null === (FC = nC.userInput) || void 0 === FC ? void 0 : FC.type) ? nC.userInput.dropdownOptions : []), iC = null === gC ? 0 : -(0, Ty.e)(nC, gC);
      return (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsx)(pk, {
          item: MC.item,
          amount: MC.quantity,
          tier: null !== (zC = null === (IC = nC.enchant) || void 0 === IC ? void 0 : IC.tier) && void 0 !== zC ? zC : null
        }), (0, vF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, vF.jsx)("b", {
            children: (0, vF.jsx)(Ck.d, {
              text: null !== (wC = nC.customTitle) && void 0 !== wC ? wC : MC.item
            })
          }), (0, vF.jsx)(nk, {
            enchant: nC.enchant
          }), (0, vF.jsx)("small", {
            children: kC("smpShop:sellEach", {
              count: MC.quantity
            })
          })]
        }), (0, vF.jsx)(Uk, {
          options: NC.map((CC => {
            let {
              label: FC,
              quantity: zC,
              isAll: IC
            } = CC;
            return {
              value: FC,
              label: IC ? kC("smpShop:all", {
                count: zC
              }) : String(zC)
            }
          })),
          value: gC,
          onChange: yC,
          ariaLabel: kC("smpShop:quantity")
        }), (0, vF.jsxs)(CF.w, {
          loading: vC.isPending(pC),
          disabled: null === gC,
          onClick: () => {
            vC.act(pC, gC)
          },
          children: [kC("smpShop:sellButton"), " ", (0, vF.jsx)(Mk, {
            amount: iC
          })]
        })]
      })
    }
    var UG = zC(4894),
      SG = zC(2955),
      PG = zC(2844),
      WG = zC(4891);

    function VG(CC) {
      let {
        count: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), IC = (0, cC.d)().userContext.getPlayerRanks().includes(EF.f.rank), wC = (0, PG.c)(), gC = IC ? UG.m : UG.f;
      return (0, vF.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [zC(FC > gC ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: FC,
          limit: gC
        }), !IC && wC && (0, vF.jsxs)(ik, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, WG.u)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, vF.jsx)(SG.c, {}), " ", zC("smpShop:hyperRankUpTo", {
            count: UG.m
          })]
        })]
      })
    }

    function aG() {
      var CC;
      const {
        t: FC
      } = (0, GC.D)(), zC = sk(), IC = null === (CC = zC.shopInfo[zC.categoryKey]) || void 0 === CC ? void 0 : CC.items, wC = xk(IC, "collect"), cC = xk(IC, "myListing"), gC = (CC, FC) => zC.isPending(CC) || !1 === FC.canBuy;
      return (0, vF.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, vF.jsx)("h3", {
          className: "SmpSectionTitle",
          children: FC("smpShop:readyToCollect")
        }), wC.length > 0 ? (0, vF.jsx)("div", {
          className: "SmpList",
          children: wC.map((CC => {
            var IC, wC;
            let {
              key: cC,
              item: yC,
              meta: kC
            } = CC;
            return (0, vF.jsxs)(Nk, {
              className: "SmpRow",
              children: [(0, vF.jsx)(pk, {
                item: "sold" === kC.type ? "Gold Coin" : kC.item,
                amount: "sold" === kC.type ? 0 : kC.quantity,
                tier: null !== (IC = null === (wC = yC.enchant) || void 0 === wC ? void 0 : wC.tier) && void 0 !== IC ? IC : null
              }), (0, vF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, vF.jsx)("b", {
                  children: (0, vF.jsx)(Ck.d, {
                    text: yC.customTitle
                  })
                }), (0, vF.jsx)(nk, {
                  enchant: yC.enchant
                }), (0, vF.jsx)("small", {
                  children: (0, vF.jsx)(Ck.d, {
                    text: yC.description
                  })
                })]
              }), (0, vF.jsx)(CF.q, {
                loading: gC(cC, yC),
                onClick: () => {
                  zC.act(cC)
                },
                children: FC("smpShop:collect")
              })]
            }, cC)
          }))
        }) : (0, vF.jsx)(Jk, {
          title: FC("smpShop:nothingToCollect"),
          children: FC("smpShop:nothingToCollectHint")
        }), (0, vF.jsx)(VG, {
          count: cC.length
        }), cC.length > 0 ? (0, vF.jsx)("div", {
          className: "SmpList",
          children: cC.map((CC => {
            var IC, wC;
            let {
              key: cC,
              item: yC,
              meta: kC
            } = CC;
            return (0, vF.jsxs)(Nk, {
              className: "SmpRow",
              children: [(0, vF.jsx)(pk, {
                item: kC.item,
                amount: kC.quantity,
                tier: null !== (IC = null === (wC = yC.enchant) || void 0 === wC ? void 0 : wC.tier) && void 0 !== IC ? IC : null
              }), (0, vF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, vF.jsx)("b", {
                  children: (0, vF.jsx)(Ck.d, {
                    text: yC.customTitle
                  })
                }), (0, vF.jsx)(nk, {
                  enchant: yC.enchant
                }), (0, vF.jsx)("small", {
                  children: FC("smpShop:timeLeft", {
                    time: Dk(kC.expiresAt)
                  })
                })]
              }), (0, vF.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, vF.jsx)(Mk, {
                  amount: kC.pricePerItem
                }), (0, vF.jsx)("small", {
                  children: FC("smpShop:each")
                })]
              }), (0, vF.jsx)(CF.V, {
                loading: gC(cC, yC),
                onClick: () => {
                  zC.act(cC)
                },
                children: FC("smpShop:cancel")
              })]
            }, cC)
          }))
        }) : (0, vF.jsx)(Jk, {
          title: FC("smpShop:noActiveListings"),
          children: FC("smpShop:noActiveListingsHint")
        })]
      })
    }

    function HG(CC) {
      let {
        done: FC,
        of: zC
      } = CC;
      return (0, vF.jsx)("span", {
        className: "SmpProgress",
        children: (0, vF.jsx)("i", {
          style: {
            width: `${Math.min(100,FC/Math.max(1,zC)*100)}%`
          }
        })
      })
    }

    function RG(CC) {
      var FC, zC, IC;
      let {
        entry: wC,
        choice: cC,
        onChoose: gC
      } = CC;
      const {
        t: yC
      } = (0, GC.D)(), kC = sk(), {
        key: vC,
        item: pC,
        meta: nC
      } = wC, MC = "dropdown" === (null === (FC = pC.userInput) || void 0 === FC ? void 0 : FC.type) ? pC.userInput.dropdownOptions : [], NC = !0 === nC.processing, iC = null !== nC.creator && (nC.owned > 0 || NC), tC = iC && nC.owned > 0 ? qk(MC) : [], JC = null === cC ? 0 : null !== (zC = null === (IC = tC.find((CC => CC.label === cC))) || void 0 === IC ? void 0 : IC.quantity) && void 0 !== zC ? zC : 0;
      return (0, vF.jsxs)(Nk, {
        className: "SmpRow SmpOrderRow",
        children: [(0, vF.jsx)(pk, {
          item: nC.item
        }), (0, vF.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, vF.jsx)("b", {
            children: (0, vF.jsx)(Ck.d, {
              text: pC.customTitle
            })
          }), (0, vF.jsxs)("small", {
            children: [(0, vF.jsx)(Mk, {
              amount: nC.pricePerItem
            }), " ", yC("smpShop:each"), " \xb7", " ", null === nC.creator ? yC("smpShop:you") : (0, vF.jsx)(Ck.d, {
              text: [{
                entityName: nC.creator
              }]
            })]
          }), (0, vF.jsx)(HG, {
            done: nC.delivered,
            of: nC.wanted
          })]
        }), iC ? (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)(Uk, {
            options: tC.map((CC => {
              let {
                label: FC,
                quantity: zC,
                isAll: IC
              } = CC;
              return {
                value: FC,
                label: IC ? yC("smpShop:max", {
                  count: zC
                }) : String(zC)
              }
            })),
            value: cC,
            onChange: gC,
            ariaLabel: yC("smpShop:quantity")
          }), (0, vF.jsxs)(CF.w, {
            loading: kC.isPending(vC) || NC,
            disabled: null === cC,
            onClick: () => {
              kC.act(vC, cC)
            },
            children: [yC("smpShop:deliver"), " ", (0, vF.jsx)(Mk, {
              amount: JC * nC.pricePerItem
            })]
          })]
        }) : (0, vF.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === nC.creator ? yC("smpShop:yourOrder") : yC("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function OG() {
      var CC;
      const {
        t: FC
      } = (0, GC.D)(), zC = sk(), wC = null === (CC = zC.shopInfo[zC.categoryKey]) || void 0 === CC ? void 0 : CC.items, cC = Zk(wC, "search"), gC = Zk(wC, "creator"), yC = xk(wC, "order"), kC = Zk(wC, "empty"), vC = Ak(cC, yC.length > 0 || null !== kC), [pC, nC] = (0, IC.useState)(!1), [MC, NC] = (0, IC.useState)({});
      return (0, vF.jsx)(IG, {
        browser: vC,
        recentLabel: FC("smpShop:recentOrders"),
        action: (0, vF.jsx)(CF.w, {
          onClick: () => {
            nC((CC => !CC))
          },
          children: FC("smpShop:createOrder")
        }),
        above: pC && (0, vF.jsx)(nG, {
          mode: "order",
          creator: gC,
          catalogue: vC.catalogue,
          names: vC.names,
          searching: vC.loading,
          prices: [],
          onPickItem: vC.searchFor,
          onClose: () => {
            nC(!1)
          }
        }),
        onBack: () => {
          nC(!1)
        },
        summary: yC.length > 0 && FC(1 === yC.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: yC.length,
          price: (0, kk.i)(wG(yC, "max"))
        }),
        list: vC.loading ? (0, vF.jsx)(tk, {}) : yC.length > 0 ? (0, vF.jsx)(jk.b, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: Ek,
          observerUpdateDeps: [yC.length],
          children: yC.map((CC => (0, vF.jsx)(RG, {
            entry: CC,
            choice: Lk(CC.item, MC[CC.key]),
            onChoose: FC => {
              NC({
                ...MC,
                [CC.key]: FC
              })
            }
          }, CC.key)))
        }) : kC ? (0, vF.jsx)(fk, {
          entry: kC
        }) : (0, vF.jsx)(tk, {
          count: 3
        })
      })
    }

    function bG() {
      var CC;
      const {
        t: FC
      } = (0, GC.D)(), zC = sk(), IC = xk(null === (CC = zC.shopInfo[zC.categoryKey]) || void 0 === CC ? void 0 : CC.items, "myOrder");
      return 0 === IC.length ? (0, vF.jsx)("div", {
        className: "SmpScreen",
        children: (0, vF.jsx)(Jk, {
          title: FC("smpShop:noOrders"),
          children: FC("smpShop:noOrdersHint")
        })
      }) : (0, vF.jsx)("div", {
        className: "SmpScreen",
        children: (0, vF.jsx)("div", {
          className: "SmpList",
          children: IC.map((CC => {
            let {
              key: IC,
              item: wC,
              meta: cC
            } = CC;
            const gC = zC.isPending(IC) || !1 === wC.canBuy;
            return (0, vF.jsxs)(Nk, {
              className: "SmpRow",
              children: [(0, vF.jsx)(pk, {
                item: cC.item,
                amount: cC.collectable
              }), (0, vF.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, vF.jsx)("b", {
                  children: (0, vF.jsx)(Ck.d, {
                    text: wC.customTitle
                  })
                }), (0, vF.jsxs)("small", {
                  children: [(0, vF.jsx)(Mk, {
                    amount: cC.pricePerItem
                  }), " ", FC("smpShop:each"), cC.collectable > 0 && ` \xb7 ${FC("smpShop:readyCount",{count:cC.collectable})}`]
                }), (0, vF.jsx)(HG, {
                  done: cC.delivered,
                  of: cC.wanted
                })]
              }), cC.collectable > 0 ? (0, vF.jsx)(CF.q, {
                loading: gC,
                onClick: () => {
                  zC.act(IC)
                },
                children: FC("smpShop:collectCount", {
                  count: cC.collectable
                })
              }) : (0, vF.jsx)(CF.V, {
                loading: gC,
                onClick: () => {
                  zC.act(IC)
                },
                children: FC("smpShop:cancel")
              })]
            }, IC)
          }))
        })
      })
    }
    const xG = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      ZG = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function EG(CC, FC) {
      let zC = !1;
      const IC = {};
      for (const wC in CC) FC(wC, CC[wC]) ? IC[wC] = CC[wC] : zC = !0;
      return zC ? IC : CC
    }

    function QG(CC) {
      var FC, zC, wC, cC;
      const {
        show: gC,
        shopInfo: yC,
        selectedCategoryKey: kC
      } = CC, {
        t: vC
      } = (0, GC.D)(), pC = null !== kC && void 0 !== kC ? kC : "", nC = bk(yC, pC), MC = null === (FC = yC[pC]) || void 0 === FC ? void 0 : FC.items, NC = null !== nC, [iC, tC] = (0, IC.useState)({}), [JC, fC] = (0, IC.useState)([]), [UC, SC] = (0, IC.useState)(!1), [PC, WC] = (0, IC.useState)(null), [, VC] = (0, IC.useState)(0), aC = (0, IC.useRef)(0), HC = (0, IC.useRef)({}), RC = (0, IC.useRef)({
        items: MC,
        pending: iC,
        shopInfo: yC,
        active: NC,
        show: gC,
        canAfford: CC.canAfford,
        buy: CC.buy
      });
      RC.current = {
        items: MC,
        pending: iC,
        shopInfo: yC,
        active: NC,
        show: gC,
        canAfford: CC.canAfford,
        buy: CC.buy
      };
      const OC = (0, IC.useCallback)((CC => {
        aC.current++;
        const FC = aC.current;
        fC((zC => [{
          id: FC,
          text: CC
        }, ...zC].slice(0, 8))), WC(FC)
      }), []);
      (0, IC.useEffect)((() => {
        if (null === PC) return;
        const CC = setTimeout((() => {
          WC(null)
        }), yk.b);
        return () => {
          clearTimeout(CC)
        }
      }), [PC]), (0, IC.useEffect)((() => {
        const FC = CC.message;
        if (!FC) return;
        const {
          shopInfo: zC,
          active: IC,
          items: wC
        } = RC.current, cC = null !== FC.categoryKey ? null !== bk(zC, FC.categoryKey) : IC;
        (cC || IC) && OC(FC.text), cC && tC((CC => EG(CC, (CC => {
          var FC, zC;
          return !xG.has(null === wC || void 0 === wC || null === (FC = wC[CC]) || void 0 === FC || null === (zC = FC.smp) || void 0 === zC ? void 0 : zC.kind)
        }))))
      }), [CC.message, OC]), (0, IC.useEffect)((() => {
        tC((CC => EG(CC, ((CC, FC) => lk(null === MC || void 0 === MC ? void 0 : MC[CC]) === FC.snapshot))))
      }), [yC, MC]);
      const bC = Object.keys(iC).length > 0;
      (0, IC.useEffect)((() => {
        if (!bC) return;
        const CC = setInterval((() => {
          const {
            pending: CC,
            items: FC,
            show: zC
          } = RC.current;
          if (!zC) return;
          VC((CC => CC + 1));
          const IC = Date.now(),
            wC = Object.keys(CC).filter((zC => IC - CC[zC].at >= 12e3 && lk(null === FC || void 0 === FC ? void 0 : FC[zC]) === CC[zC].snapshot));
          if (0 === wC.length) return;
          const cC = wC.some((zC => {
            var IC, wC;
            return "search" !== (null === FC || void 0 === FC || null === (IC = FC[zC]) || void 0 === IC || null === (wC = IC.smp) || void 0 === wC ? void 0 : wC.kind) || CC[zC].resend
          }));
          for (const gC of wC) HC.current[gC] = IC;
          tC((CC => EG(CC, (CC => !wC.includes(CC))))), cC && OC(vC("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(CC)
        }
      }), [bC]), (0, IC.useEffect)((() => {
        tC({})
      }), [pC]), (0, IC.useEffect)((() => {
        gC || SC(!1)
      }), [gC]);
      const xC = (0, IC.useCallback)((function(CC, FC) {
          let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: IC,
            pending: wC,
            canAfford: cC,
            buy: gC
          } = RC.current, yC = null === IC || void 0 === IC ? void 0 : IC[CC];
          if (!yC || CC in wC || !1 === yC.canBuy) return !1;
          if (!cC(yC, (0, Ty.e)(yC, FC))) return !1;
          gC(CC, yC, FC);
          const kC = {
            snapshot: lk(yC),
            at: Date.now(),
            resend: zC
          };
          return RC.current.pending = {
            ...RC.current.pending,
            [CC]: kC
          }, tC((FC => ({
            ...FC,
            [CC]: kC
          }))), !0
        }), []),
        ZC = (0, IC.useMemo)((() => ({
          shopInfo: yC,
          categoryKey: pC,
          canAfford: CC.canAfford,
          isPending: CC => CC in iC,
          gaveUpAt: CC => {
            var FC;
            return null !== (FC = HC.current[CC]) && void 0 !== FC ? FC : 0
          },
          act: xC,
          notify: OC
        })), [yC, pC, CC.canAfford, iC, xC, OC]),
        EC = Math.min(...Object.values(iC).map((CC => CC.at))),
        QC = bC && Date.now() - EC > 1500,
        DC = JC.length > 1,
        uC = null !== (zC = null === (wC = yC[pC]) || void 0 === wC ? void 0 : wC.customTitle) && void 0 !== zC ? zC : pC,
        qC = null === (cC = yC[pC]) || void 0 === cC ? void 0 : cC.description;
      let dC = null;
      return "market" === nC ? dC = (0, vF.jsx)(NG, {}) : "sell" === nC ? dC = (0, vF.jsx)(JG, {}) : "collect" === nC ? dC = (0, vF.jsx)(aG, {}) : "orders" === nC ? dC = (0, vF.jsx)(OG, {}) : "myOrders" === nC && (dC = (0, vF.jsx)(bG, {})), (0, vF.jsx)(ek.Provider, {
        value: ZC,
        children: (0, vF.jsx)("div", {
          className: "SmpShopHost",
          hidden: !NC,
          children: (0, vF.jsxs)("div", {
            className: "SmpShop",
            children: [(0, vF.jsx)("header", {
              className: "SmpHeader",
              children: (0, vF.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, vF.jsxs)("h2", {
                  children: [nC && (0, vF.jsx)(IF.d, {
                    name: ZG[nC]
                  }), vC(uC)]
                }), qC && (0, vF.jsx)("p", {
                  children: (0, vF.jsx)(Ck.d, {
                    text: qC
                  })
                })]
              })
            }), (0, vF.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: gC && dC
            }), (0, vF.jsxs)("button", {
              type: "button",
              className: Pz()("SmpStatus", {
                SmpStatusWaiting: bC,
                SmpStatusFresh: !bC && null !== PC,
                SmpStatusHasHistory: DC
              }),
              "aria-live": "polite",
              "aria-expanded": DC ? UC : void 0,
              onClick: () => {
                DC && SC((CC => !CC))
              },
              children: [bC ? (0, vF.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, vF.jsx)(Sk, {}), vC(QC ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : JC[0] ? (0, vF.jsx)("span", {
                className: "SmpStatusText",
                children: (0, vF.jsx)(Ck.d, {
                  text: JC[0].text
                })
              }, JC[0].id) : (0, vF.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: vC("smpShop:ready")
              }), DC && (0, vF.jsx)("small", {
                children: vC("smpShop:recentMessages", {
                  count: JC.length
                })
              })]
            }), UC && DC && (0, vF.jsx)(Vz.d, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: JC.map((CC => (0, vF.jsx)("div", {
                children: (0, vF.jsx)(Ck.d, {
                  text: CC.text
                })
              }, CC.id)))
            })]
          })
        })
      })
    }
    var DG = zC(2778),
      uG = zC(10838);
    const qG = "\x1floadout";

    function dG(CC, FC) {
      var zC;
      return !!FC && !(null === (zC = CC[FC]) || void 0 === zC || !zC.loadout)
    }

    function hG(CC) {
      const FC = [];
      for (const zC in CC) {
        const IC = CC[zC].loadout;
        IC && FC.push({
          categoryKey: zC,
          config: IC
        })
      }
      return FC.sort(((CC, FC) => TG(CC.config) - TG(FC.config)))
    }

    function TG(CC) {
      return "gun" === CC.slot ? 0 : CC.tier
    }

    function BG(CC) {
      const FC = [];
      for (const zC of (0, yk.j)(CC)) CC[zC].loadout ? FC.includes(qG) || FC.push(qG) : FC.push(zC);
      return FC
    }

    function XG(CC, FC) {
      const zC = [];
      for (const IC in CC) {
        const wC = CC[IC].loadout;
        (null === wC || void 0 === wC ? void 0 : wC.kind) === FC && zC.push({
          key: IC,
          item: CC[IC],
          meta: wC
        })
      }
      return zC.sort(((CC, FC) => {
        const zC = LG(CC.meta) - LG(FC.meta);
        return 0 !== zC ? zC : CC.meta.free !== FC.meta.free ? CC.meta.free ? -1 : 1 : CC.key.localeCompare(FC.key)
      }))
    }
    const mG = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function LG(CC) {
      return "gun" === CC.kind ? mG.indexOf(CC.gunClass) : 0
    }
    const lG = ["damage", "fireRate", "accuracy"];

    function eG(CC, FC) {
      var zC, IC, wC;
      const cC = uG.c[CC];
      if (!cC) return null;
      const gC = {
        ...cC,
        ...FC
      };
      return {
        damage: gC.damage * (null !== (zC = gC.shotPelletCount) && void 0 !== zC ? zC : 1),
        fireRate: sG(gC.fireRate, null !== (IC = gC.burstCount) && void 0 !== IC ? IC : 1, null !== (wC = gC.burstDelay) && void 0 !== wC ? wC : 0),
        accuracy: -(gC.altInaccuracyStanding + gC.altInaccuracyFromShot),
        clipSize: gC.clipSize
      }
    }

    function sG(CC, FC, zC) {
      return 6e4 * FC / (6e4 / CC + (FC - 1) * zC)
    }

    function jG(CC) {
      const FC = {},
        zC = {};
      for (const wC of lG) {
        FC[wC] = -1 / 0, zC[wC] = 1 / 0;
        for (const IC in CC) FC[wC] = Math.max(FC[wC], CC[IC][wC]), zC[wC] = Math.min(zC[wC], CC[IC][wC])
      }
      const IC = {};
      for (const wC in CC) {
        IC[wC] = {};
        for (const cC of lG) IC[wC][cC] = Math.max(.06, KG(cC, CC[wC][cC], FC[cC], zC[cC]))
      }
      return IC
    }

    function KG(CC, FC, zC, IC) {
      if ("accuracy" !== CC) return zC <= 0 ? 1 : FC / zC;
      const wC = Math.sqrt(-IC) - Math.sqrt(-zC);
      return wC <= 0 ? 1 : 1 - (Math.sqrt(-FC) - Math.sqrt(-zC)) / wC * .94
    }

    function YG(CC, FC) {
      const zC = Math.max(Math.abs(CC), Math.abs(FC), 1);
      return Math.abs(CC - FC) / zC < .05 ? null : CC > FC ? "better" : "worse"
    }

    function rG(CC) {
      let {
        iconName: FC
      } = CC;
      return vC.gameBridge.lookup("isItemName", FC) ? (0, vF.jsx)(ly.b, {
        itemName: FC,
        amount: 1
      }) : (0, vF.jsx)(IF.d, {
        name: FC,
        className: "2x"
      })
    }

    function AG(CC) {
      let {
        currency: FC,
        className: zC,
        iconRef: IC
      } = CC;
      return (0, vF.jsx)("span", {
        ref: IC,
        className: zC,
        style: {
          color: FC.iconColour
        },
        children: (0, vF.jsx)(rG, {
          iconName: FC.icon
        })
      })
    }
    const oG = {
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

    function Cv(CC) {
      let {
        entry: FC,
        stats: zC,
        bars: IC,
        compared: wC,
        buy: cC,
        canAfford: gC,
        currency: yC
      } = CC;
      const {
        t: kC
      } = (0, GC.D)(), {
        meta: vC
      } = FC;
      return (0, vF.jsxs)("div", {
        className: Pz()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: vC.equipped,
          LoadoutCardLocked: !vC.unlocked
        }),
        children: [!vC.unlocked && (0, vF.jsx)(IF.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, vF.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, vF.jsx)(ly.b, {
            itemName: vC.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, vF.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, vF.jsx)("b", {
            children: FC.key
          }), (0, vF.jsxs)("small", {
            children: [kC(oG[vC.gunClass]), zC && (0, vF.jsxs)(vF.Fragment, {
              children: [" \xb7 ", kC("loadoutShop:rounds", {
                count: zC.clipSize
              })]
            })]
          })]
        }), zC && IC && (0, vF.jsx)("div", {
          className: "LoadoutStats",
          children: lG.map((CC => {
            const FC = wC ? YG(zC[CC], wC[CC]) : null;
            return (0, vF.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, vF.jsx)("span", {
                children: kC(`loadoutShop:${CC}`)
              }), (0, vF.jsx)("div", {
                className: "LoadoutBar",
                children: (0, vF.jsx)("i", {
                  className: Pz()({
                    LoadoutBarBetter: "better" === FC,
                    LoadoutBarWorse: "worse" === FC
                  }),
                  style: {
                    width: 100 * IC[CC] + "%"
                  }
                })
              })]
            }, CC)
          }))
        }), (0, vF.jsx)(zv, {
          entry: FC,
          buy: cC,
          canAfford: gC,
          currency: yC
        })]
      })
    }

    function Fv(CC) {
      let {
        entry: FC,
        buy: zC,
        canAfford: IC,
        currency: wC
      } = CC;
      const {
        meta: cC
      } = FC;
      return (0, vF.jsxs)("div", {
        className: Pz()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: cC.equipped,
          LoadoutCardLocked: !cC.unlocked
        }),
        children: [!cC.unlocked && (0, vF.jsx)(IF.d, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, vF.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, vF.jsx)(IF.d, {
            name: cC.icon
          })
        }), (0, vF.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, vF.jsx)("b", {
            children: FC.key
          }), (0, vF.jsx)("small", {
            children: cC.description
          })]
        }), (0, vF.jsx)(zv, {
          entry: FC,
          buy: zC,
          canAfford: IC,
          currency: wC
        })]
      })
    }

    function zv(CC) {
      let {
        entry: FC,
        buy: zC,
        canAfford: IC,
        currency: wC
      } = CC;
      const {
        t: cC
      } = (0, GC.D)(), {
        meta: gC,
        item: yC
      } = FC, kC = () => {
        zC(FC.key, yC)
      };
      return (0, vF.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [gC.equipped && (0, vF.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, vF.jsx)(IF.d, {
            name: "check"
          }), cC("loadoutShop:equipped")]
        }), gC.unlocked && !gC.equipped && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)("span", {
            className: "LoadoutCardState",
            children: gC.free ? cC("loadoutShop:free") : cC("loadoutShop:owned")
          }), (0, vF.jsx)(CF.h, {
            className: "LoadoutCardButton",
            disabled: !IC,
            onClick: kC,
            children: cC("loadoutShop:equip")
          })]
        }), !gC.unlocked && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsxs)("span", {
            className: Pz()("LoadoutPrice", {
              LoadoutPriceShort: !IC
            }),
            children: [wC && (0, vF.jsx)(AG, {
              currency: wC,
              className: "LoadoutPriceIcon"
            }), yC.cost]
          }), (0, vF.jsx)(CF.q, {
            className: "LoadoutCardButton",
            disabled: !IC,
            onClick: kC,
            children: cC("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Iv(CC) {
      let {
        shopInfo: FC,
        selectedCategoryKey: zC,
        selectCategory: wC,
        buy: cC,
        canAfford: gC,
        currencyAmounts: yC
      } = CC;
      const {
        t: kC
      } = (0, GC.D)(), vC = hG(FC), {
        loadout: pC,
        items: nC
      } = FC[zC], MC = CC => gC(CC, (0, Ty.e)(CC, null)), NC = {
        buy: (CC, FC) => {
          MC(FC) && cC(CC, FC)
        },
        affordable: MC,
        currencyAmounts: yC
      };
      return (0, vF.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, vF.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, vF.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, vF.jsx)("h2", {
              children: kC("loadoutShop:title")
            }), (0, vF.jsx)("p", {
              children: kC("loadoutShop:subtitle")
            })]
          }), (0, vF.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: vC.map((CC => {
              var cC, gC;
              const {
                config: kC
              } = CC;
              return (0, vF.jsxs)(IC.Fragment, {
                children: ["perk" === kC.slot && (0, vF.jsx)(cv, {
                  points: kC.points,
                  reached: (null !== (cC = null === yC || void 0 === yC || null === (gC = yC[kC.pointsCurrency]) || void 0 === gC ? void 0 : gC.amount) && void 0 !== cC ? cC : 0) >= kC.points
                }), (0, vF.jsx)(gv, {
                  slot: CC,
                  items: FC[CC.categoryKey].items,
                  selected: CC.categoryKey === zC,
                  onClick: () => {
                    wC(CC.categoryKey)
                  }
                })]
              }, CC.categoryKey)
            }))
          }), (0, vF.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === pC || void 0 === pC ? void 0 : pC.slot) && (0, vF.jsx)(kv, {
              items: nC,
              ...NC
            }), "perk" === (null === pC || void 0 === pC ? void 0 : pC.slot) && (0, vF.jsxs)(vF.Fragment, {
              children: [(0, vF.jsx)("p", {
                className: "LoadoutPickerNote",
                children: kC("loadoutShop:tierPicker", {
                  tier: pC.tier,
                  points: pC.points
                })
              }), (0, vF.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: XG(nC, "perk").map((CC => (0, vF.jsx)(Fv, {
                  entry: CC,
                  buy: NC.buy,
                  canAfford: MC(CC.item),
                  currency: wv(yC, CC.item)
                }, CC.key)))
              })]
            })]
          })]
        })
      })
    }

    function wv(CC, FC) {
      return FC.currency ? null === CC || void 0 === CC ? void 0 : CC[FC.currency] : void 0
    }

    function cv(CC) {
      let {
        points: FC,
        reached: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return (0, vF.jsxs)("div", {
        className: Pz()("LoadoutStep", {
          LoadoutStepReached: zC
        }),
        title: IC("loadoutShop:pointsTooltip", {
          points: FC
        }),
        children: [(0, vF.jsx)(IF.d, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, vF.jsxs)("span", {
          children: [zC && (0, vF.jsx)(IF.d, {
            name: "check"
          }), IC("loadoutShop:points", {
            points: FC
          })]
        })]
      })
    }

    function gv(CC) {
      let {
        slot: FC,
        items: zC,
        selected: IC,
        onClick: wC
      } = CC;
      const {
        t: cC
      } = (0, GC.D)(), {
        config: gC
      } = FC, yC = "gun" === gC.slot ? yv(XG(zC, "gun")) : yv(XG(zC, "perk")), kC = "gun" === gC.slot ? cC("loadoutShop:gun") : cC("loadoutShop:tier", {
        tier: gC.tier
      });
      return (0, vF.jsxs)("button", {
        type: "button",
        className: Pz()("LoadoutSlot", {
          LoadoutSlotSelected: IC,
          LoadoutSlotEmpty: !yC
        }),
        "data-pad-tab": !0,
        "data-pad-selected": IC ? "true" : void 0,
        "aria-pressed": IC,
        onClick: wC,
        children: [(0, vF.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === yC || void 0 === yC ? void 0 : yC.meta.kind) && (0, vF.jsx)(ly.b, {
            itemName: yC.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === yC || void 0 === yC ? void 0 : yC.meta.kind) && (0, vF.jsx)(IF.d, {
            name: yC.meta.icon
          }), !yC && (0, vF.jsx)(IF.d, {
            name: "plus"
          })]
        }), (0, vF.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, vF.jsx)("small", {
            children: kC
          }), (0, vF.jsx)("b", {
            children: yC ? yC.key : cC("gun" === gC.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function yv(CC) {
      var FC;
      return null !== (FC = CC.find((CC => CC.meta.equipped))) && void 0 !== FC ? FC : null
    }

    function kv(CC) {
      let {
        items: FC,
        buy: zC,
        affordable: IC,
        currencyAmounts: wC
      } = CC;
      const {
        t: cC
      } = (0, GC.D)(), gC = XG(FC, "gun"), yC = yv(gC), kC = {};
      for (const {
          meta: GC
        }
        of gC) {
        const CC = DG.d.get(`${GC.gun}GunStats`),
          FC = eG(GC.gun, CC);
        FC && (kC[GC.gun] = FC)
      }
      const vC = jG(kC),
        pC = yC ? kC[yC.meta.gun] : void 0,
        [nC, MC] = cC("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, vF.jsxs)(vF.Fragment, {
        children: [yC && (0, vF.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [nC, (0, vF.jsx)("b", {
            className: "LoadoutGold",
            children: yC.key
          }), MC]
        }), (0, vF.jsx)("div", {
          className: "LoadoutGunGrid",
          children: gC.map((CC => (0, vF.jsx)(Cv, {
            entry: CC,
            stats: kC[CC.meta.gun],
            bars: vC[CC.meta.gun],
            compared: CC.meta.equipped ? void 0 : pC,
            buy: zC,
            canAfford: IC(CC.item),
            currency: wv(wC, CC.item)
          }, CC.key)))
        })]
      })
    }
    var Gv = zC(2470),
      vv = zC(2342);
    const pv = (0, IC.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var nv = zC(6924),
      Mv = zC(40074);

    function Nv(CC) {
      var FC;
      const zC = (0, Mv.h)(CC).find((CC => {
          let {
            tab: FC
          } = CC;
          return "quickBuy" === FC
        })),
        IC = zC && (null === (FC = CC[zC.categoryKey].bedwars) || void 0 === FC ? void 0 : FC.quickBuy);
      return zC && IC ? {
        categoryKey: zC.categoryKey,
        ...IC
      } : null
    }

    function iv(CC) {
      const FC = new Map;
      for (const {
          categoryKey: IC,
          tab: wC
        }
        of(0, Mv.h)(CC)) {
        if (null === wC || "quickBuy" === wC) continue;
        const cC = CC[IC].items;
        for (const CC in cC) {
          var zC;
          const wC = null === (zC = cC[CC].bedwars) || void 0 === zC ? void 0 : zC.pin;
          void 0 === wC || FC.has(wC) || FC.set(wC, {
            categoryKey: IC,
            itemKey: CC
          })
        }
      }
      return FC
    }

    function tv(CC) {
      return (0, Mv.D)(CC).filter((FC => {
        var zC;
        return void 0 === (null === (zC = CC[FC].bedwars) || void 0 === zC ? void 0 : zC.pin)
      }))
    }

    function Jv(CC, FC) {
      return "quickBuy" === CC || Object.values(FC).some((CC => {
        var FC;
        return void 0 !== (null === (FC = CC.bedwars) || void 0 === FC ? void 0 : FC.pin)
      }))
    }

    function fv(CC, FC, zC) {
      return CC.includes(FC) ? CC.filter((CC => CC !== FC)) : CC.length < zC ? [...CC, FC] : null
    }

    function Uv(CC, FC, zC) {
      const IC = CC.filter((CC => CC !== FC));
      return IC.splice(zC, 0, FC), IC
    }

    function Sv(CC, FC) {
      return CC.length === FC.length && CC.every(((CC, zC) => CC === FC[zC]))
    }
    var Pv = zC(40083);

    function Wv(CC) {
      let {
        count: FC,
        max: zC,
        canReset: wC,
        onReset: cC,
        onDone: gC
      } = CC;
      const {
        t: yC
      } = (0, GC.D)(), [kC, vC] = (0, IC.useState)(!1);
      return (0, IC.useEffect)((() => {
        if (!kC) return;
        const CC = window.setTimeout((() => {
          vC(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(CC)
        }
      }), [kC]), (0, vF.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, vF.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: yC("bedwarsShop:editing")
        }), (0, vF.jsxs)(Vz.d, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: Pz()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: FC >= zC
          }),
          title: yC("bedwarsShop:pinnedCount", {
            pinned: FC,
            max: zC
          }),
          children: [(0, vF.jsx)(IF.d, {
            name: "thumbs-up"
          }), FC, "/", zC]
        }), (0, vF.jsxs)(Vz.d, {
          level: 3,
          surface: "raised",
          interactive: wC,
          as: "button",
          type: "button",
          className: Pz()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: kC
          }),
          disabled: !wC,
          "aria-label": yC("bedwarsShop:resetQuickBuy"),
          title: yC("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            kC ? (vC(!1), cC()) : vC(!0)
          },
          children: [(0, vF.jsx)(IF.d, {
            name: "rotate-left"
          }), kC && yC("bedwarsShop:resetConfirm")]
        }), (0, vF.jsxs)(Vz.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: gC,
          children: [(0, vF.jsx)(IF.d, {
            name: "check"
          }), yC("bedwarsShop:done")]
        })]
      })
    }
    var Vv = zC(40089),
      av = zC(2020);

    function Hv(CC) {
      let {
        item: FC,
        state: zC,
        currency: IC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)();
      if ((0, Mv.w)(zC)) {
        var cC;
        const CC = null === (cC = FC.bedwars) || void 0 === cC ? void 0 : cC.tiers,
          IC = void 0 !== CC && CC.owned >= CC.total;
        return (0, vF.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, vF.jsx)(IF.d, {
            name: "done" === zC ? "check" : "xmark"
          }), IC && wC("bedwarsShop:max"), !IC && FC.buyButtonText && (0, vF.jsx)(Ck.d, {
            text: FC.buyButtonText
          })]
        })
      }
      return (0, vF.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [IC && (0, vF.jsx)(AG, {
          currency: IC,
          className: "BedwarsTilePriceIcon"
        }), (0, vF.jsx)("b", {
          children: (0, Ty.e)(FC, null)
        }), "short" === zC && (0, vF.jsx)(IF.d, {
          name: "lock"
        })]
      })
    }

    function Rv(CC) {
      let {
        paid: FC,
        price: zC
      } = CC;
      return (0, vF.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, vF.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * FC / zC + "%"
          }
        }), (0, vF.jsxs)("b", {
          children: [FC, "/", zC]
        })]
      })
    }

    function Ov(CC) {
      var FC;
      let {
        item: zC
      } = CC;
      return (0, vF.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, vF.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [zC.image && (0, vF.jsx)(sy, {
            item: zC
          }), (null !== (FC = zC.amount) && void 0 !== FC ? FC : 0) > 1 && (0, vF.jsx)("b", {
            className: "BedwarsTileAmount",
            children: zC.amount
          })]
        })
      })
    }

    function bv(CC) {
      var FC, zC, wC, cC, gC, yC;
      let {
        itemKey: kC,
        keyCode: vC,
        touch: pC,
        item: nC,
        state: MC,
        currency: NC,
        waiting: iC,
        actions: tC
      } = CC;
      const {
        t: JC
      } = (0, GC.D)(), fC = (0, IC.useRef)(null), UC = (0, IC.useRef)({
        itemKey: kC,
        state: MC,
        actions: tC
      });
      UC.current = {
        itemKey: kC,
        state: MC,
        actions: tC
      };
      const SC = (0, IC.useRef)(null),
        PC = (0, IC.useRef)(0),
        WC = (0, IC.useRef)(0),
        VC = (0, IC.useRef)(null),
        aC = (0, IC.useRef)(!1),
        HC = !0 === (null === (FC = nC.bedwars) || void 0 === FC ? void 0 : FC.stackable),
        RC = null === (zC = nC.bedwars) || void 0 === zC ? void 0 : zC.board,
        OC = () => {
          var CC, FC;
          window.clearTimeout(PC.current), window.clearInterval(WC.current), null === (CC = VC.current) || void 0 === CC || CC.abort(), VC.current = null, SC.current = null, null === (FC = fC.current) || void 0 === FC || FC.classList.remove("BedwarsTileHolding")
        };
      (0, IC.useEffect)((() => OC), []);
      const bC = CC => {
          const FC = fC.current;
          if (!SC.current || !FC) return;
          const zC = HC && "buy" === UC.current.state;
          if ((zC || CC) && (aC.current = !0, (0, Gk.x)(), CC && UC.current.actions.showTip(UC.current.itemKey, FC), zC && UC.current.actions.attempt(UC.current.itemKey, FC, !1))) {
            FC.classList.add("BedwarsTileHolding");
            const CC = new AbortController;
            window.addEventListener("pointerdown", OC, {
              capture: !0,
              signal: CC.signal
            }), window.addEventListener("blur", OC, {
              signal: CC.signal
            }), document.addEventListener("visibilitychange", OC, {
              signal: CC.signal
            }), VC.current = CC;
            let zC = 0;
            WC.current = window.setInterval((() => {
              (++zC > 16 || !UC.current.actions.attempt(UC.current.itemKey, FC, !0)) && OC()
            }), 250)
          }
        },
        xC = (0, Mv.w)(MC);
      return (0, vF.jsxs)(Vz.d, {
        as: "button",
        level: 3,
        interactive: !xC,
        ref: fC,
        type: "button",
        className: Pz()("BedwarsTile", `BedwarsTile-${MC}`),
        "data-key-code": null !== vC && void 0 !== vC ? vC : void 0,
        "aria-disabled": xC || void 0,
        "data-pad-repeat": null !== (wC = (0, wk.e)(nC)) && void 0 !== wC ? wC : void 0,
        "data-pad-repeat-wait": iC || void 0,
        onPointerDown: CC => {
          if (CC.button > 0 || (0, Ik.s)(CC.nativeEvent)) return;
          OC(), aC.current = !1, SC.current = {
            x: CC.clientX,
            y: CC.clientY
          };
          const FC = "mouse" !== CC.pointerType;
          PC.current = window.setTimeout((() => {
            bC(FC)
          }), 380)
        },
        onPointerMove: CC => {
          const FC = SC.current;
          !FC || aC.current || (0, av.b)(FC, CC) || window.clearTimeout(PC.current)
        },
        onPointerUp: OC,
        onPointerCancel: OC,
        onPointerLeave: CC => {
          OC(), "mouse" === CC.pointerType && tC.showTip(null, null)
        },
        onPointerEnter: CC => {
          "mouse" === CC.pointerType && fC.current && tC.showTip(kC, fC.current)
        },
        onContextMenu: CC => {
          CC.preventDefault()
        },
        onClick: CC => {
          const FC = aC.current && CC.detail > 0;
          CC.detail > 0 && (aC.current = !1), FC || fC.current && tC.attempt(kC, fC.current, !1)
        },
        children: [(vC || pC || nC.badge) && (0, vF.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [vC && (0, vF.jsx)(tc.b, {
            keyCode: vC,
            padHidesKey: !0
          }), pC && (0, vF.jsx)(Vz.d, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "data-click-sound": "off",
            "aria-hidden": "true",
            onPointerDown: CC => {
              CC.stopPropagation()
            },
            onClick: CC => {
              CC.stopPropagation(), tC.showTip(kC, fC.current)
            },
            children: (0, vF.jsx)(IF.d, {
              name: "circle-info"
            })
          }), nC.badge && (0, vF.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, vF.jsx)(Ck.d, {
              text: nC.badge.text
            })
          })]
        }), (null === (cC = nC.bedwars) || void 0 === cC ? void 0 : cC.tiers) && (0, vF.jsx)(Vv.d, {
          owned: nC.bedwars.tiers.owned,
          total: nC.bedwars.tiers.total
        }), (0, vF.jsx)(Ov, {
          item: nC
        }), (0, vF.jsxs)("span", {
          className: "BedwarsTileName",
          children: [RC && JC(`bedwarsShop:${RC}`), !RC && (0, vF.jsx)(Ck.d, {
            text: null !== (gC = nC.customTitle) && void 0 !== gC ? gC : kC
          })]
        }), RC && (0, vF.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, vF.jsx)(Ck.d, {
            text: nC.description
          })
        }), (null === (yC = nC.bedwars) || void 0 === yC ? void 0 : yC.chipIn) && (0, vF.jsx)(Rv, {
          paid: nC.bedwars.chipIn.paid,
          price: nC.bedwars.chipIn.price
        }), (0, vF.jsx)(Hv, {
          item: nC,
          state: MC,
          currency: NC
        })]
      })
    }

    function xv(CC) {
      const [FC, zC] = (0, IC.useState)(null), wC = (0, IC.useRef)(null), cC = (0, IC.useRef)(null), gC = (0, IC.useRef)(!1), yC = (0, IC.useRef)(CC);
      yC.current = CC, (0, IC.useEffect)((() => () => {
        var CC;
        null === (CC = cC.current) || void 0 === CC || CC.abort()
      }), []);
      return {
        dragging: FC,
        ghostRef: wC,
        onPointerDown: (CC, FC) => {
          var IC;
          if (gC.current = !1, FC.button > 0 || (0, Ik.s)(FC.nativeEvent)) return;
          null === (IC = cC.current) || void 0 === IC || IC.abort();
          const kC = new AbortController;
          cC.current = kC;
          const GC = {
              x: FC.clientX,
              y: FC.clientY
            },
            vC = FC.pointerId;
          let pC = !1;
          window.addEventListener("pointermove", (FC => {
            if (FC.pointerId !== vC || !pC && (0, av.b)(GC, FC)) return;
            pC || (pC = !0, (0, Gk.x)(), zC({
              pin: CC,
              x: FC.clientX,
              y: FC.clientY
            }));
            const IC = wC.current;
            IC && (IC.style.left = `${FC.clientX}px`, IC.style.top = `${FC.clientY}px`), yC.current(CC, FC.clientX, FC.clientY)
          }), {
            signal: kC.signal
          });
          const nC = CC => {
            CC.pointerId === vC && (kC.abort(), pC && (gC.current = !0, zC(null)))
          };
          window.addEventListener("pointerup", nC, {
            signal: kC.signal
          }), window.addEventListener("pointercancel", nC, {
            signal: kC.signal
          })
        },
        endsDrag: () => {
          const CC = gC.current;
          return gC.current = !1, CC
        }
      }
    }

    function Zv(CC) {
      CC.animate([{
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

    function Ev(CC) {
      var FC, zC;
      let {
        itemKey: IC,
        item: wC,
        className: cC,
        corner: gC,
        extra: yC,
        bar: kC,
        ...GC
      } = CC;
      return (0, vF.jsxs)(Vz.d, {
        as: "button",
        level: 3,
        type: "button",
        className: Pz()("BedwarsTile", "BedwarsEditTile", cC),
        onContextMenu: CC => {
          CC.preventDefault()
        },
        ...GC,
        children: [(0, vF.jsx)("span", {
          className: "BedwarsTileCorner",
          children: gC
        }), yC, (null === (FC = wC.bedwars) || void 0 === FC ? void 0 : FC.tiers) && (0, vF.jsx)(Vv.d, {
          owned: wC.bedwars.tiers.owned,
          total: wC.bedwars.tiers.total
        }), (0, vF.jsx)(Ov, {
          item: wC
        }), (0, vF.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, vF.jsx)(Ck.d, {
            text: null !== (zC = wC.customTitle) && void 0 !== zC ? zC : IC
          })
        }), kC]
      })
    }

    function Qv(CC) {
      let {
        shopInfo: FC,
        categoryKey: zC,
        editable: wC,
        draft: cC,
        setDraft: gC,
        touch: yC,
        tileStateOf: kC,
        currencyOf: vC,
        keyCodes: pC
      } = CC;
      const {
        t: nC
      } = (0, GC.D)(), MC = wC.maxPins, [NC, iC] = (0, IC.useState)(null), tC = null !== NC && cC.includes(NC) ? NC : null, JC = xv(((CC, FC, zC) => {
        var IC;
        const wC = null === (IC = document.elementFromPoint(FC, zC)) || void 0 === IC ? void 0 : IC.closest("[data-qb-slot]"),
          yC = wC ? Math.min(Number(wC.dataset.qbSlot), cC.length - 1) : -1; - 1 !== yC && cC[yC] !== CC && gC(Uv(cC, CC, yC))
      })), fC = FC[zC].items;
      if (zC !== wC.categoryKey) return (0, vF.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, Mv.D)(fC).map((CC => {
          var FC;
          const zC = fC[CC],
            IC = null === (FC = zC.bedwars) || void 0 === FC ? void 0 : FC.pin,
            wC = void 0 !== IC && cC.includes(IC);
          return (0, vF.jsx)(Ev, {
            itemKey: CC,
            item: zC,
            className: Pz()({
              BedwarsEditTilePinned: wC,
              BedwarsEditTileOff: void 0 === IC || !wC && cC.length >= MC
            }),
            "aria-disabled": void 0 === IC || void 0,
            "aria-pressed": wC,
            corner: null,
            bar: (0, vF.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, vF.jsx)(IF.d, {
                name: wC ? "check" : "plus"
              }), nC(wC ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: CC => {
              const FC = void 0 === IC ? null : fv(cC, IC, MC);
              FC ? gC(FC) : Zv(CC.currentTarget)
            }
          }, CC)
        }))
      });
      const UC = iv(FC),
        SC = cC.flatMap((CC => {
          const zC = UC.get(CC);
          return zC ? [{
            pin: CC,
            ...zC,
            item: FC[zC.categoryKey].items[zC.itemKey]
          }] : []
        })),
        PC = tv(fC),
        WC = Math.max(0, MC - SC.length),
        VC = JC.dragging && UC.get(JC.dragging.pin),
        aC = CC => {
          null !== tC && gC(Uv(cC, tC, Math.min(CC, cC.length - 1))), iC(null)
        };
      return (0, vF.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [SC.map(((CC, FC) => {
          var zC, IC;
          let {
            pin: wC,
            itemKey: GC,
            item: MC
          } = CC;
          const NC = yC ? null : null !== (zC = pC[FC]) && void 0 !== zC ? zC : null;
          return (0, vF.jsx)(Ev, {
            itemKey: GC,
            item: MC,
            className: Pz()("BedwarsEditTileMovable", `BedwarsTile-${kC(MC)}`, {
              BedwarsEditTileSelected: tC === wC,
              BedwarsEditTileDragging: (null === (IC = JC.dragging) || void 0 === IC ? void 0 : IC.pin) === wC
            }),
            "data-qb-slot": FC,
            "data-pad-key": `quickBuy-${wC}`,
            "aria-pressed": tC === wC,
            corner: (0, vF.jsxs)(vF.Fragment, {
              children: [NC && (0, vF.jsx)(tc.b, {
                keyCode: NC,
                padHidesKey: !0
              }), yC && (0, vF.jsx)(IF.d, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, vF.jsx)(Vz.d, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "data-click-sound": "on",
              "aria-label": nC("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: CC => {
                CC.stopPropagation()
              },
              onClick: CC => {
                CC.stopPropagation(), iC(null), gC(cC.filter((CC => CC !== wC)))
              },
              children: (0, vF.jsx)(IF.d, {
                name: "xmark"
              })
            }),
            bar: (0, vF.jsx)(Hv, {
              item: MC,
              state: kC(MC),
              currency: vC(MC)
            }),
            onPointerDown: CC => {
              JC.onPointerDown(wC, CC)
            },
            onClick: () => {
              JC.endsDrag() || (null === tC || tC === wC ? iC(tC === wC ? null : wC) : aC(FC))
            }
          }, wC)
        })), PC.map(((CC, FC) => {
          var zC;
          const IC = fC[CC],
            wC = yC ? null : null !== (zC = pC[SC.length + FC]) && void 0 !== zC ? zC : null;
          return (0, vF.jsx)(Ev, {
            itemKey: CC,
            item: IC,
            className: Pz()("BedwarsEditTileLocked", `BedwarsTile-${kC(IC)}`),
            "data-qb-slot": SC.length + FC,
            title: nC("bedwarsShop:luckyLocked"),
            corner: (0, vF.jsxs)(vF.Fragment, {
              children: [wC && (0, vF.jsx)(tc.b, {
                keyCode: wC,
                padHidesKey: !0
              }), IC.badge && (0, vF.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, vF.jsx)(Ck.d, {
                  text: IC.badge.text
                })
              })]
            }),
            extra: (0, vF.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, vF.jsx)(IF.d, {
                name: "lock"
              })
            }),
            bar: (0, vF.jsx)(Hv, {
              item: IC,
              state: kC(IC),
              currency: vC(IC)
            }),
            onClick: CC => {
              null === tC ? Zv(CC.currentTarget) : aC(cC.length - 1)
            }
          }, CC)
        })), Array.from({
          length: WC
        }, ((CC, FC) => (0, vF.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": SC.length + PC.length + FC,
          children: (0, vF.jsx)(IF.d, {
            name: "plus"
          })
        }, FC))), JC.dragging && VC && (0, vF.jsx)("span", {
          ref: JC.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: JC.dragging.x,
            top: JC.dragging.y
          },
          children: (0, vF.jsx)(sy, {
            item: FC[VC.categoryKey].items[VC.itemKey]
          })
        })]
      })
    }
    var Dv = zC(2785);
    const uv = {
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
      qv = new Map([
        [Dv.i, "shield-halved"],
        [Dv.l, "gavel"],
        [Dv.o, "hammer"]
      ]);

    function dv(CC) {
      let {
        tabs: FC,
        labels: zC,
        named: IC,
        selectedCategoryKey: wC,
        selectCategory: cC,
        traderDot: gC,
        disabled: yC,
        editKey: kC,
        manageLobby: vC
      } = CC;
      const {
        t: pC
      } = (0, GC.D)();
      return (0, vF.jsxs)("nav", {
        className: Pz()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: IC
        }),
        "data-pad-tabs": "2",
        children: [FC.map(((CC, FC) => {
          var kC;
          const {
            categoryKey: GC,
            tab: vC
          } = CC, pC = GC === wC, nC = zC[FC], MC = yC(CC);
          return (0, vF.jsxs)(Vz.d, {
            level: 3,
            surface: "raised",
            interactive: !MC,
            as: "button",
            type: "button",
            className: Pz()("BedwarsShopTab", {
              BedwarsShopTabSelected: pC
            }),
            "aria-label": IC ? void 0 : nC,
            title: IC ? void 0 : nC,
            "aria-pressed": pC,
            disabled: MC,
            "data-pad-tab": !0,
            "data-pad-selected": pC ? "true" : void 0,
            "data-pad-default-focus": pC && (0, wk.h)(GC) || void 0,
            onClick: () => {
              cC(GC)
            },
            children: [(0, vF.jsx)(IF.d, {
              name: null === vC ? null !== (kC = qv.get(GC)) && void 0 !== kC ? kC : "list" : uv[vC]
            }), IC && (0, vF.jsx)("span", {
              className: "BedwarsShopTabName",
              children: nC
            }), (0, Mv.y)(vC) && !pC && gC && (0, vF.jsx)(Ay.b, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, GC)
        })), kC && (0, vF.jsx)(Vz.d, {
          level: 3,
          surface: "raised",
          interactive: !kC.disabled,
          as: "button",
          type: "button",
          className: Pz()("BedwarsShopTab", {
            "BedwarsShopTabSelected BedwarsShopTabDone": kC.editing
          }),
          "aria-label": pC(kC.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: pC(kC.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": kC.editing,
          disabled: kC.disabled,
          onClick: kC.toggle,
          children: (0, vF.jsx)(IF.d, {
            name: kC.editing ? "check" : "pen"
          })
        }), vC && (0, vF.jsx)(Vz.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": pC("lobbyManageEntry:manageLobby"),
          title: pC("lobbyManageEntry:manageLobby"),
          onClick: vC,
          "data-pad-destructive": !0,
          children: (0, vF.jsx)(IF.d, {
            name: "users-gear"
          })
        })]
      })
    }

    function hv(CC) {
      var FC;
      const zC = Nv(CC),
        [wC, cC] = (0, IC.useState)(null),
        gC = (0, IC.useRef)(wC);
      gC.current = wC;
      const yC = null === zC || void 0 === zC ? void 0 : zC.pins,
        kC = (0, IC.useRef)(yC);
      kC.current = yC;
      const [GC, pC] = (0, IC.useState)(null), nC = () => {
        var CC;
        const FC = gC.current;
        if (!FC) return null;
        const zC = null !== (CC = kC.current) && void 0 !== CC ? CC : FC.from;
        return Sv(FC.pins, FC.from) || Sv(FC.pins, zC) ? null : (vC.gameBridge.send("saveBedwarsQuickBuy", {
          pins: FC.pins
        }), zC)
      }, MC = () => {
        const CC = nC();
        CC && pC(CC), cC(null)
      }, NC = null !== zC;
      (0, IC.useEffect)((() => {
        !NC && gC.current && MC()
      }), [NC]), (0, IC.useEffect)((() => () => {
        nC()
      }), []);
      const iC = null !== GC && void 0 !== yC && Sv(yC, GC);
      return GC && !iC && pC(null), {
        editable: zC,
        saving: iC,
        draft: null !== (FC = null === wC || void 0 === wC ? void 0 : wC.pins) && void 0 !== FC ? FC : null,
        setDraft: CC => {
          cC((FC => FC && {
            from: FC.from,
            pins: CC
          }))
        },
        start: () => {
          zC && cC({
            from: zC.pins,
            pins: [...zC.pins]
          })
        },
        finish: MC
      }
    }

    function Tv(CC) {
      let {
        scrollerRef: FC
      } = CC;
      const zC = (0, IC.useRef)(null),
        wC = (0, IC.useRef)(null);
      (0, IC.useEffect)((() => {
        const CC = FC.current,
          IC = zC.current,
          cC = wC.current;
        if (!CC || !IC || !cC) return;
        const gC = () => {
          const FC = CC.clientHeight / Math.max(1, CC.scrollHeight);
          IC.classList.toggle("BedwarsShopScrollbarIdle", CC.scrollHeight - CC.clientHeight <= 1);
          const zC = Math.max(28, Math.round(IC.clientHeight * Math.min(1, FC))),
            wC = Math.max(1, CC.scrollHeight - CC.clientHeight);
          cC.style.height = `${zC}px`, cC.style.transform = `translateY(${Math.round((IC.clientHeight-zC)*CC.scrollTop/wC)}px)`
        };
        gC(), CC.addEventListener("scroll", gC, {
          passive: !0
        });
        const yC = new ResizeObserver(gC);
        return yC.observe(CC), CC.firstElementChild && yC.observe(CC.firstElementChild), () => {
          CC.removeEventListener("scroll", gC), yC.disconnect()
        }
      }), [FC]);
      return (0, vF.jsx)("div", {
        ref: zC,
        className: "BedwarsShopScrollbar",
        onPointerDown: CC => {
          const zC = FC.current,
            IC = wC.current;
          if (!zC || !IC || CC.target !== CC.currentTarget) return;
          const cC = CC.clientY < IC.getBoundingClientRect().top;
          zC.scrollBy({
            top: (cC ? -1 : 1) * zC.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, vF.jsx)(Vz.d, {
          level: 2,
          surface: "control",
          ref: wC,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: CC => {
            const IC = FC.current,
              cC = zC.current,
              gC = wC.current;
            if (!IC || !cC || !gC) return;
            CC.preventDefault(), CC.stopPropagation(), gC.setPointerCapture(CC.pointerId);
            const yC = CC.clientY,
              kC = IC.scrollTop,
              GC = (IC.scrollHeight - IC.clientHeight) / Math.max(1, cC.clientHeight - gC.offsetHeight),
              vC = CC => {
                IC.scrollTop = kC + (CC.clientY - yC) * GC
              },
              pC = () => {
                gC.removeEventListener("pointermove", vC), gC.removeEventListener("pointerup", pC), gC.removeEventListener("pointercancel", pC)
              };
            gC.addEventListener("pointermove", vC), gC.addEventListener("pointerup", pC), gC.addEventListener("pointercancel", pC)
          }
        })
      })
    }
    var Bv = zC(10923),
      Xv = zC(5542),
      mv = zC(40091);

    function Lv(CC) {
      let {
        currencyAmounts: FC,
        fx: zC,
        onFxEnd: IC
      } = CC;
      return (0, vF.jsx)("div", {
        className: "BedwarsShopWallet",
        children: FC && lv(Object.keys(FC)).map((CC => {
          const wC = FC[CC];
          return wC.hidden ? null : (0, vF.jsx)(ev, {
            currency: CC,
            info: wC,
            fx: zC.filter((FC => FC.currency === CC)),
            onFxEnd: IC
          }, CC)
        }))
      })
    }

    function lv(CC) {
      const FC = CC => {
        const FC = mv.e.indexOf(CC);
        return -1 === FC ? mv.e.length : FC
      };
      return [...CC].sort(((CC, zC) => FC(CC) - FC(zC)))
    }

    function ev(CC) {
      var FC;
      let {
        currency: zC,
        info: wC,
        fx: cC,
        onFxEnd: gC
      } = CC;
      const yC = (0, IC.useRef)(null),
        kC = (0, IC.useRef)(null);
      (0, Xv.k)(zC, kC);
      const GC = (0, Xv.m)(zC, wC.amount),
        vC = null === (FC = cC.findLast((CC => null === CC.amount))) || void 0 === FC ? void 0 : FC.id;
      return (0, IC.useEffect)((() => {
        var CC;
        void 0 !== vC && (null === (CC = yC.current) || void 0 === CC || CC.animate([{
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
      }), [vC]), (0, vF.jsxs)(Vz.d, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: yC,
        className: Pz()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === GC
        }),
        title: zC,
        children: [(0, vF.jsx)(AG, {
          currency: wC,
          className: "BedwarsShopChipIcon",
          iconRef: kC
        }), (0, vF.jsx)("b", {
          children: (0, Bv.b)(GC, 4)
        }), cC.map((CC => (0, vF.jsx)("i", {
          className: null === CC.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            gC(CC.id)
          },
          children: null !== CC.amount && `-${CC.amount}`
        }, CC.id)))]
      })
    }
    const sv = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";

    function jv(CC, FC) {
      const [zC, wC] = (0, IC.useState)(""), [cC, gC] = (0, IC.useState)("measureIcons"), yC = (0, IC.useRef)(0), [kC, GC] = (0, IC.useState)(""), vC = `${zC}|${FC}`, pC = (0, IC.useRef)(null);
      return (0, IC.useLayoutEffect)((() => {
        const FC = CC.current;
        if (!FC) return;
        const zC = new ResizeObserver((() => {
          var CC, zC;
          const IC = FC.querySelector(sv);
          wC(`${FC.offsetWidth}:${null!==(CC=null===IC||void 0===IC?void 0:IC.offsetWidth)&&void 0!==CC?CC:0}x${null!==(zC=null===IC||void 0===IC?void 0:IC.offsetHeight)&&void 0!==zC?zC:0}`)
        }));
        return zC.observe(FC), pC.current = zC, () => {
          zC.disconnect(), pC.current = null
        }
      }), [CC]), (0, IC.useLayoutEffect)((() => {
        var FC;
        const zC = pC.current,
          IC = null === (FC = CC.current) || void 0 === FC ? void 0 : FC.querySelector(sv);
        if (zC && IC) return zC.observe(IC), () => {
          zC.unobserve(IC)
        }
      }), [CC, FC]), (0, IC.useLayoutEffect)((() => {
        gC("measureIcons")
      }), [zC, FC]), (0, IC.useLayoutEffect)((() => {
        const FC = CC.current;
        if (FC && 0 !== FC.offsetWidth)
          if ("measureIcons" === cC) yC.current = FC.offsetHeight, gC("measureNames");
          else if ("measureNames" === cC) {
          GC(vC);
          const CC = FC.querySelector(".BedwarsShopTabs"),
            zC = FC.getBoundingClientRect().right - parseFloat(getComputedStyle(FC).paddingRight),
            IC = FC.scrollWidth > FC.clientWidth + 1 || null !== CC && CC.getBoundingClientRect().right > zC + 1;
          gC(FC.offsetHeight > yC.current || IC ? "icons" : "names")
        }
      }), [cC, zC, CC, vC]), {
        named: "names" === cC || "measureNames" === cC,
        settled: ("names" === cC || "icons" === cC) && kC === vC
      }
    }

    function Kv(CC, FC, zC, wC, cC) {
      const [gC, yC] = (0, IC.useState)(""), [kC, GC] = (0, IC.useState)(!1);
      return (0, IC.useLayoutEffect)((() => {
        const FC = CC.current;
        if (!FC) return;
        const zC = new ResizeObserver((() => {
          yC(`${FC.offsetWidth}x${FC.offsetHeight}`)
        }));
        return zC.observe(FC), () => {
          zC.disconnect()
        }
      }), [CC]), (0, IC.useLayoutEffect)((() => {
        GC(!1)
      }), [gC, wC]), (0, IC.useLayoutEffect)((() => {
        const CC = FC.current,
          IC = zC.current;
        !kC && cC && CC && IC && CC.offsetHeight > 0 && IC.offsetHeight > CC.offsetHeight + 1 && GC(!0)
      }), [FC, zC, kC, cC, gC, wC]), kC
    }
    const Yv = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let rv = !1;

    function Av() {
      return !rv
    }

    function ov(CC, FC) {
      const zC = (0, IC.useRef)(CC);
      zC.current = CC, (0, IC.useEffect)((() => {
        const CC = () => {
          rv = zC.current, FC(null)
        };
        return window.addEventListener("pointerdown", CC, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", CC, {
            capture: !0
          }), rv = !1
        }
      }), [FC])
    }
    const Cp = ["upgrades", "luckyUpgrades"],
      Fp = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function zp(CC) {
      var FC, zC, wC;
      const {
        shopInfo: cC,
        selectedCategoryKey: gC,
        selectCategory: yC,
        canAfford: kC,
        currencyAmounts: vC,
        awaitingPurchase: pC,
        message: nC,
        renderCategoryRows: NC,
        manageLobby: iC
      } = CC, {
        t: tC
      } = (0, GC.D)(), {
        isTouchScreen: JC
      } = (0, MC.q)(["isTouchScreen"]), fC = !0 === (null === (FC = (0, Pv.e)()) || void 0 === FC ? void 0 : FC.goldDot), UC = (0, IC.useContext)(pv), SC = (0, gw.q)(Mv.e), PC = (0, Mv.b)(cC, SC), WC = (0, Mv.A)(cC, PC), VC = (0, Mv.O)(cC, PC, SC), aC = (0, IC.useRef)(null), HC = (0, IC.useRef)(null), RC = (0, IC.useRef)(null), OC = (0, IC.useRef)(0), [bC, xC] = (0, IC.useState)(null), [ZC, EC] = (0, IC.useState)([]), [QC, DC] = (0, IC.useState)([]), uC = hv(cC), qC = uC.draft, dC = (0, Mv.h)(cC), hC = (0, IC.useRef)(null), TC = dC.map((CC => {
        var FC;
        let {
          categoryKey: zC,
          tab: IC
        } = CC;
        return tC(null === IC ? null !== (FC = cC[zC].customTitle) && void 0 !== FC ? FC : zC : `bedwarsShop:${IC}`)
      })), BC = [...TC, iC && "manageLobby", uC.editable && "editQuickBuy", qC && "editing"].join(), XC = jv(hC, BC), mC = Kv(aC, HC, RC, `${VC}|${BC}`, XC.settled), LC = null === (zC = dC.find((CC => CC.categoryKey === gC))) || void 0 === zC ? void 0 : zC.tab, lC = (0, Mv.t)(null !== LC && void 0 !== LC ? LC : null), eC = cC[gC].items, sC = (0, Mv.j)(eC), jC = (0, Mv.D)(eC), KC = (0, Mv.K)(cC, gC, SC), YC = CC => kC(CC, (0, Ty.e)(CC, null)), rC = CC => CC.currency ? null === vC || void 0 === vC ? void 0 : vC[CC.currency] : void 0, AC = (0, IC.useRef)({
        props: CC,
        items: eC,
        selectedTab: LC
      });
      AC.current = {
        props: CC,
        items: eC,
        selectedTab: LC
      }, (0, IC.useEffect)((() => {
        var CC;
        null === (CC = HC.current) || void 0 === CC || CC.scrollTo({
          top: 0
        }), xC(null)
      }), [gC]), (0, nv.c)((CC => !JC && Fp.includes(CC.code) && !CC.ctrlKey && !CC.altKey && !CC.metaKey && !(0, Gv.isTypingInInput)()), (CC => {
        if (CC.stopPropagation(), !CC.repeat) {
          var FC;
          const zC = null === (FC = HC.current) || void 0 === FC ? void 0 : FC.querySelector(`.BedwarsTile[data-key-code="${CC.code}"]`);
          (0, vv.d)((() => {
            null === zC || void 0 === zC || zC.click()
          }))
        }
      }));
      const oC = CC => {
          EC((FC => [...FC, CC]))
        },
        CF = {
          attempt: (CC, FC, zC) => {
            const {
              props: IC,
              items: wC,
              selectedTab: cC
            } = AC.current, gC = wC[CC];
            if (!gC) return !1;
            if (zC && IC.awaitingPurchase) return !0;
            const yC = (0, Ty.e)(gC, null),
              kC = (0, Mv.G)(gC, IC.canAfford(gC, yC));
            if ("buy" !== kC) return FC.animate([{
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
            }), "short" === kC && gC.currency && oC({
              id: OC.current++,
              currency: gC.currency,
              amount: null
            }), !1;
            IC.buy(CC, gC), FC.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), gC.currency && yC > 0 && oC({
              id: OC.current++,
              currency: gC.currency,
              amount: yC
            });
            const GC = FC.querySelector(".BedwarsTileArtBox");
            if (GC && cC && !Cp.includes(cC)) {
              const CC = GC.getBoundingClientRect(),
                FC = {
                  id: OC.current++,
                  item: gC,
                  left: CC.left,
                  top: CC.top,
                  size: CC.width,
                  drop: window.innerHeight - CC.top
                };
              DC((CC => [...CC, FC]))
            }
            return !0
          },
          showTip: (CC, FC) => {
            if (null === CC || null === FC) return void xC(null);
            const zC = FC.getBoundingClientRect();
            xC({
              itemKey: CC,
              left: zC.left + zC.width / 2,
              top: zC.top,
              bottom: zC.bottom
            })
          }
        },
        FF = (CC, FC, zC) => {
          var IC;
          const wC = eC[FC];
          return (0, vF.jsx)(bv, {
            itemKey: FC,
            keyCode: null !== (IC = Fp[zC]) && void 0 !== IC ? IC : null,
            touch: JC,
            item: wC,
            state: (0, Mv.G)(wC, YC(wC)),
            currency: rC(wC),
            waiting: pC,
            actions: CF
          }, CC)
        },
        zF = uC.editable,
        IF = zF && {
          editing: null !== qC,
          disabled: uC.saving,
          toggle: () => {
            null === qC ? uC.start() : uC.finish(), yC(zF.categoryKey)
          }
        },
        wF = bC ? eC[bC.itemKey] : void 0;
      ov(void 0 !== wF, xC);
      const cF = {
        "--bwRows": WC,
        "--bwCols": PC.columns,
        "--bwTileMinW": `${PC.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, vF.jsxs)("div", {
        ref: aC,
        className: Pz()("BedwarsShopHost", {
          BedwarsShopTouch: JC,
          BedwarsShopScrolls: mC,
          BedwarsShopFullTiles: PC.fullTiles
        }),
        style: cF,
        children: [(0, vF.jsxs)(Vz.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Pz()("BedwarsShop", {
            BedwarsShopEditing: qC
          }),
          children: [(0, vF.jsxs)("header", {
            ref: hC,
            className: "BedwarsShopHead",
            children: [(0, vF.jsx)(dv, {
              tabs: dC,
              labels: TC,
              named: XC.named,
              selectedCategoryKey: gC,
              selectCategory: yC,
              traderDot: fC,
              disabled: CC => {
                let {
                  categoryKey: FC,
                  tab: zC
                } = CC;
                return null !== qC && !Jv(zC, cC[FC].items)
              },
              editKey: IF,
              manageLobby: iC
            }), qC && zF && IF && (0, vF.jsx)(Wv, {
              count: qC.length,
              max: zF.maxPins,
              canReset: !Sv(qC, zF.defaults),
              onReset: () => {
                uC.setDraft([...zF.defaults])
              },
              onDone: IF.toggle
            }), !qC && (0, vF.jsx)(Lv, {
              currencyAmounts: vC,
              fx: ZC,
              onFxEnd: CC => {
                EC((FC => FC.filter((FC => FC.id !== CC))))
              }
            }), (0, vF.jsx)("div", {
              ref: UC,
              className: "BedwarsShopClose"
            })]
          }), (0, vF.jsxs)(Vz.d, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": VC
            },
            children: [(0, vF.jsx)("div", {
              ref: RC,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, vF.jsx)("div", {
              ref: HC,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                xC(null)
              },
              children: (0, vF.jsxs)("div", {
                className: Pz()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, Mv.n)(eC)
                }),
                children: [lC && (0, vF.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: NC()
                }), sC.length > 0 && (0, vF.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": sC.length
                  },
                  children: sC.map(((CC, FC) => {
                    let {
                      stat: zC,
                      itemKey: IC
                    } = CC;
                    return FF(zC, IC, FC)
                  }))
                }), qC && zF && !lC && (0, vF.jsx)(Qv, {
                  shopInfo: cC,
                  categoryKey: gC,
                  editable: zF,
                  draft: qC,
                  setDraft: uC.setDraft,
                  touch: JC,
                  tileStateOf: CC => (0, Mv.G)(CC, YC(CC)),
                  currencyOf: rC,
                  keyCodes: Fp
                }, gC), !qC && !lC && (0, vF.jsx)("div", {
                  className: Pz()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== KC
                  }),
                  style: null === KC ? void 0 : {
                    "--bwGridRows": KC
                  },
                  children: jC.map(((CC, FC) => FF(CC, CC, sC.length + FC)))
                })]
              })
            }), (0, vF.jsx)(Tv, {
              scrollerRef: HC
            })]
          }), nC]
        }), bC && wF && (0, vF.jsxs)(Vz.d, {
          level: 3,
          surface: "page",
          className: Pz()("BedwarsShopTip", {
            BedwarsShopTipBelow: bC.top < 120
          }),
          style: {
            "--bwTipX": `${bC.left}px`,
            top: bC.top < 120 ? bC.bottom : bC.top
          },
          children: [(0, vF.jsx)("b", {
            children: (0, vF.jsx)(Ck.d, {
              text: null !== (wC = wF.customTitle) && void 0 !== wC ? wC : bC.itemKey
            })
          }), (0, vF.jsx)(Ck.d, {
            text: wF.description
          })]
        }), QC.map((CC => (0, vF.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: CC.left,
            top: CC.top,
            width: CC.size,
            height: CC.size,
            "--bwDrop": `${CC.drop}px`
          },
          onAnimationEnd: () => {
            DC((FC => FC.filter((FC => FC.id !== CC.id))))
          },
          children: CC.item.image && (0, vF.jsx)(sy, {
            item: CC.item
          })
        }, CC.id)))]
      })
    }

    function Ip(CC) {
      let {
        currency: FC,
        info: zC,
        smaller: wC,
        show: cC
      } = CC;
      const gC = (0, IC.useRef)(null);
      (0, Xv.k)(FC, gC, cC);
      const yC = (0, Xv.m)(FC, zC.amount);
      return (0, vF.jsxs)("div", {
        className: Pz()("ShopCurrencyDiv", {
          SmallText: wC
        }),
        children: [(0, vF.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, vF.jsx)("div", {
            ref: gC,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: zC.iconColour
            },
            children: (0, vF.jsx)(rG, {
              iconName: zC.icon
            })
          }), "\xa0", (0, Bv.b)(yC, 6)]
        }), void 0 !== zC.subtext && zC.subtext.length > 0 && (0, vF.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, vF.jsx)(Ck.d, {
            text: zC.subtext
          })
        })]
      })
    }
    class wp {
      constructor(CC) {
        this.info = CC
      }
      static fromShopInfo(CC) {
        const FC = {};
        for (const zC in CC) {
          const IC = !0 === CC[zC].redDot && !0 !== CC[zC].forceRemoveRedDot;
          FC[zC] = {
            redDot: IC,
            items: {}
          };
          for (const wC in CC[zC].items) {
            const IC = CC[zC].items[wC],
              cC = !0 === IC.redDot && !0 !== IC.forceRemoveRedDot;
            FC[zC].items[wC] = {
              redDot: cC
            }
          }
        }
        return new wp(FC)
      }
      anyCategoryHasRedDots() {
        for (const CC in this.info)
          if (this.categoryHasRedDot(CC)) return !0;
        return !1
      }
      doesCategoryExist(CC) {
        return !(0, fC.C)(this.info[CC])
      }
      categoryHasRedDot(CC) {
        return !0 === this.info[CC].redDot
      }
      updateCategoryRedDot(CC, FC) {
        this.info[CC].redDot = FC
      }
      doesItemExist(CC, FC) {
        return this.doesCategoryExist(CC) && !(0, fC.C)(this.info[CC].items[FC])
      }
      itemHasRedDot(CC, FC) {
        return !0 === this.info[CC].items[FC].redDot
      }
      updateItemRedDot(CC, FC, zC) {
        this.info[CC].items[FC].redDot = zC
      }
      shallowCopy() {
        return new wp(this.info)
      }
    }

    function cp(CC, FC) {
      return `${CC}\x1f${FC}`
    }

    function gp(CC) {
      const FC = UC.siteUsedData[UC.siteUsed].adConfig.showRewardedAds,
        zC = {};
      let IC = null;
      for (const wC in CC) {
        const cC = CC[wC],
          gC = {};
        let yC = !1;
        for (const CC in cC.items) {
          const zC = cC.items[CC];
          (0, Ty.l)(zC, FC) && (gC[CC] = zC, yC = !0)
        }
        yC && (zC[wC] = {
          ...cC,
          items: gC
        }, !0 === cC.autoSelectCategory && (IC = wC))
      }
      return {
        shopInfo: zC,
        autoSelectCategory: IC
      }
    }

    function yp(CC, FC, zC) {
      const IC = wp.fromShopInfo(CC);
      for (const yC in CC) {
        var wC;
        if (zC.doesCategoryExist(yC)) {
          (null === (wC = FC[yC]) || void 0 === wC ? void 0 : wC.redDot) === CC[yC].redDot && IC.updateCategoryRedDot(yC, zC.categoryHasRedDot(yC));
          for (const wC in CC[yC].items) {
            var cC, gC;
            zC.doesItemExist(yC, wC) && ((null === (cC = FC[yC]) || void 0 === cC || null === (gC = cC.items[wC]) || void 0 === gC ? void 0 : gC.redDot) === CC[yC].items[wC].redDot && IC.updateItemRedDot(yC, wC, zC.itemHasRedDot(yC, wC)))
          }
        }
      }
      return IC
    }

    function kp(CC, FC, zC, IC, wC) {
      if (null !== FC && !IC) return FC;
      if (null === zC || !CC[zC] || wC && !IC) {
        const FC = (0, Mv.m)(CC);
        return FC.length > 0 ? FC[0] : null
      }
      return zC
    }

    function Gp(CC) {
      return Object.keys(CC).length > 0
    }

    function vp(CC, FC, zC) {
      if ((0, fC.C)(CC) || !Gp(CC)) return {
        shopInfo: {},
        redDotInfo: wp.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: IC,
        autoSelectCategory: wC
      } = gp(CC);
      return {
        shopInfo: IC,
        redDotInfo: yp(IC, FC.shopInfo, FC.redDotInfo),
        selectedCategoryKey: kp(IC, wC, FC.selectedCategoryKey, zC, (0, Mv.p)(IC) && !(0, Mv.p)(FC.shopInfo))
      }
    }

    function pp(CC, FC, zC, IC, wC) {
      const cC = {},
        gC = (CC, FC, gC, yC) => {
          var kC, GC;
          const vC = cp(CC, FC),
            pC = null !== (kC = zC[vC]) && void 0 !== kC ? kC : zC[FC];
          if (null !== (GC = yC.userInput) && void 0 !== GC && GC.type) switch (yC.userInput.type) {
            case "dropdown": {
              var nC;
              const CC = !pC || !yC.userInput.dropdownOptions.some((CC => (0, Ty.f)(CC) === pC)),
                FC = yC.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === gC || void 0 === gC || null === (nC = gC.userInput) || void 0 === nC ? void 0 : nC.type) || JSON.stringify(gC.userInput.dropdownOptions) !== JSON.stringify(yC.userInput.dropdownOptions)),
                zC = yC.userInput,
                IC = !(0, fC.C)(zC.initialValue) && zC.dropdownOptions.some((CC => (0, Ty.f)(CC) === zC.initialValue));
              var MC;
              if (CC || FC)
                if (IC) cC[vC] = null !== (MC = yC.userInput.initialValue) && void 0 !== MC ? MC : null;
                else yC.userInput.dropdownOptions.length > 0 ? cC[vC] = (0, Ty.f)(yC.userInput.dropdownOptions[0]) : cC[vC] = null;
              else cC[vC] = pC;
              return
            }
            case "text":
            case "number": {
              const CC = "number" !== yC.userInput.type || (0, Ty.p)(yC, pC) ? pC : void 0;
              var NC, iC, tC;
              if ((null === gC || void 0 === gC ? void 0 : gC.userInput) !== yC.userInput) cC[vC] = null !== (NC = null !== (iC = yC.userInput.initialValue) && void 0 !== iC ? iC : CC) && void 0 !== NC ? NC : "";
              else cC[vC] = null !== (tC = null !== CC && void 0 !== CC ? CC : yC.userInput.initialValue) && void 0 !== tC ? tC : "";
              return
            }
            case "color":
              var JC, UC, SC;
              if ((null === gC || void 0 === gC ? void 0 : gC.userInput) !== yC.userInput) cC[vC] = null !== (JC = null !== (UC = yC.userInput.initialValue) && void 0 !== UC ? UC : pC) && void 0 !== JC ? JC : "#000000";
              else cC[vC] = null !== (SC = null !== pC && void 0 !== pC ? pC : yC.userInput.initialValue) && void 0 !== SC ? SC : "#000000";
              return;
            case "player": {
              const CC = (0, Ty.i)(IC, wC, yC.userInput);
              return void(pC && CC.includes(pC) ? cC[vC] = pC : cC[vC] = CC.length > 0 ? CC[0] : null)
            }
          }
        };
      for (const kC in CC)
        for (const zC in CC[kC].items) {
          var yC;
          const IC = CC[kC].items[zC];
          gC(kC, zC, null === (yC = FC[kC]) || void 0 === yC ? void 0 : yC.items[zC], IC)
        }
      return cC
    }
    var np = zC(1021);

    function Mp(CC, FC, zC) {
      const wC = (0, IC.useRef)(null),
        cC = (0, IC.useRef)(null),
        gC = (0, UI.j)("connectedGame", (CC => CC.gameNameWithVariation)),
        yC = (0, IC.useRef)(gC),
        kC = (0, IC.useRef)(0),
        [GC, vC] = (0, IC.useState)(null),
        pC = (0, IC.useRef)(FC);
      pC.current = FC;
      const nC = (0, IC.useRef)(null);
      var MC;
      yC.current !== gC && (yC.current = gC, kC.current++, wC.current = null, null === (MC = nC.current) || void 0 === MC || MC.call(nC), nC.current = null);
      const NC = GC === kC.current;
      (0, IC.useEffect)((() => () => {
        var CC;
        null === (CC = nC.current) || void 0 === CC || CC.call(nC)
      }), []), (0, IC.useEffect)((() => {
        const FC = cC.current;
        if (CC || null === FC) return;
        (0, tI.h)(FC), document.activeElement instanceof HTMLElement && FC.contains(document.activeElement) && document.activeElement.blur();
        const zC = FC.closest(".ShopItemsWrapper");
        null !== zC && (zC.scrollTop = 0)
      }), [CC]), (0, IC.useLayoutEffect)((() => {
        NC && zC()
      }), [NC]);
      return {
        schedulePremount: () => {
          if (NC || null !== nC.current || !FC() || !(0, np.d)()) return;
          const CC = kC.current;
          nC.current = (0, np.g)((() => {
            nC.current = null, pC.current() && vC(CC)
          }))
        },
        itemsToDraw: (FC, zC) => {
          if (null !== wC.current && (!FC || !CC)) return wC.current;
          if (!CC && (!FC || !NC)) return null;
          const gC = (0, IC.cloneElement)(zC(), {
            ref: cC
          });
          return wC.current = gC, gC
        }
      }
    }
    const Np = (0, IC.memo)((function(CC) {
      let {
        show: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), wC = (0, UI.j)("players", fp), cC = (0, UI.j)("players", Up), gC = (0, ck.e)(), {
        hideAds: kC
      } = (0, MC.q)(["hideAds"]), [pC, nC] = (0, IC.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: wp.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), iC = (0, IC.useRef)(""), fC = (0, IC.useRef)(null), UC = (0, IC.useRef)(0), SC = (0, IC.useRef)(null), PC = (0, IC.useRef)(void 0), WC = (0, IC.useRef)(null), VC = (0, IC.useRef)(pC), aC = (0, IC.useRef)(null), HC = (0, IC.useRef)(!1), RC = pC.redDotInfo.anyCategoryHasRedDots(), [OC, bC] = (0, IC.useState)(null), xC = (0, IC.useRef)(!1);
      let ZC = !1,
        EC = 0,
        QC = 0;
      if (pC.currencyAmounts) {
        for (const CC in pC.currencyAmounts) {
          var DC;
          const FC = pC.currencyAmounts[CC];
          FC.hidden || (EC++, (null === (DC = FC.subtext) || void 0 === DC ? void 0 : DC.length) > 0 && QC++)
        }
        ZC = EC + QC > 4
      }(0, IC.useEffect)((() => {
        zw.k.sp("showShopIconRedDot", RC, !0)
      }), [RC]), (0, IC.useEffect)((() => {
        vC.gameBridge.send("setShopOpen", FC), FC || (clearTimeout(PC.current), nC((CC => CC.awaitingPurchase ? {
          ...CC,
          awaitingPurchase: !1
        } : CC)))
      }), [FC]), (0, IC.useEffect)((() => () => {
        vC.gameBridge.send("setShopOpen", !1), clearTimeout(PC.current)
      }), []), (0, IC.useEffect)((() => {
        var CC;
        VC.current = pC, (0, Pv.c)((null !== (CC = aC.current) && void 0 !== CC ? CC : pC).shopInfo, pC.currencyAmounts)
      }), [pC]), (0, IC.useEffect)((() => {
        if (null === OC) return;
        return (0, Ik.c)("pointerdown", (CC => {
          const FC = CC.target;
          null !== FC && void 0 !== FC && FC.closest(".ShopItem") || bC(null)
        }))
      }), [OC]);
      const uC = CC => {
          nC((FC => ({
            ...FC,
            ...CC
          })))
        },
        qC = CC => {
          var FC;
          clearTimeout(null === (FC = pC.onBoughtInfo) || void 0 === FC ? void 0 : FC.timeout);
          const zC = setTimeout((() => {
            uC({
              onBoughtInfo: null
            })
          }), yk.b);
          iC.current = CC, uC({
            onBoughtInfo: {
              text: CC,
              timeout: zC,
              categoryKey: fC.current
            }
          })
        },
        dC = (CC, FC, zC) => {
          const IC = cp(CC, FC),
            wC = {
              ...pC.userInputsPerItem
            };
          wC[IC] = zC, uC({
            userInputsPerItem: wC
          })
        },
        hC = CC => {
          const FC = vp(CC, pC, !0);
          return (!Gp(FC.shopInfo) || HC.current && !(0, Mv.p)(FC.shopInfo)) && NC.f.closePage(JC.v.SHOP), {
            ...FC,
            userInputsPerItem: pp(FC.shopInfo, pC.shopInfo, pC.userInputsPerItem, wC, cC)
          }
        },
        TC = () => {
          var CC;
          return null !== (CC = aC.current) && void 0 !== CC ? CC : pC
        },
        BC = CC => {
          const FC = TC(),
            zC = vp(CC, FC, !1);
          aC.current = zC, (0, Pv.c)(zC.shopInfo, VC.current.currencyAmounts);
          const IC = zC.redDotInfo.anyCategoryHasRedDots();
          IC !== FC.redDotInfo.anyCategoryHasRedDots() && zw.k.sp("showShopIconRedDot", IC, !0)
        },
        XC = () => {
          const CC = aC.current;
          null !== CC && (aC.current = null, nC((FC => {
            const zC = pp(CC.shopInfo, FC.shopInfo, FC.userInputsPerItem, wC, cC);
            return {
              ...FC,
              ...CC,
              userInputsPerItem: zC
            }
          })))
        },
        {
          schedulePremount: mC,
          itemsToDraw: LC
        } = Mp(FC, (() => Gp(TC().shopInfo)), XC),
        lC = (CC, FC, zC) => {
          const IC = pC.selectedCategoryKey,
            wC = cp(IC, CC),
            cC = null !== zC && void 0 !== zC ? zC : pC.userInputsPerItem[wC],
            gC = {
              categoryKey: IC,
              itemKey: CC,
              userInput: cC
            };
          if (fC.current = IC, FC.isRewardedAd) {
            const zC = (0, my.h)(FC, kC);
            if (!(zC && SC.current !== wC) && Date.now() - UC.current < 5e3) return;
            (0, my.e)(zC, (() => {
              var zC, IC, cC;
              console.log("bought rewarded ad");
              const yC = aC.current,
                kC = (null !== yC && void 0 !== yC ? yC : VC.current).shopInfo,
                GC = gC.categoryKey ? null === (zC = kC[gC.categoryKey]) || void 0 === zC ? void 0 : zC.items[CC] : null;
              if (!GC || !GC.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (IC = FC.userInput) || void 0 === IC ? void 0 : IC.type) === (null === GC || void 0 === GC || null === (cC = GC.userInput) || void 0 === cC ? void 0 : cC.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: pC,
                userInputsPerItem: nC
              } = VC.current, MC = jC.current;
              gC.userInput = (null === yC ? nC : pp(yC.shopInfo, pC, nC, MC.playerIds, MC.localPlayerId))[wC], vC.gameBridge.send("buyShopItem", gC), FC.onBoughtMessage && qC(FC.onBoughtMessage)
            })), UC.current = Date.now(), SC.current = wC
          } else {
            vC.gameBridge.send("buyShopItem", gC), uC({
              awaitingPurchase: !0
            }), clearTimeout(PC.current), PC.current = setTimeout((() => {
              WC.current = null, uC({
                awaitingPurchase: !1
              })
            }), 1e3);
            const CC = (0, Ty.e)(FC, cC);
            if (WC.current = null, !isNaN(CC) && (0, yk.e)(pC.currencyAmounts, FC.currency)) {
              0 !== CC && (WC.current = {
                currency: FC.currency,
                amountBefore: pC.currencyAmounts[FC.currency].amount
              });
              const zC = {
                ...pC.currencyAmounts
              };
              zC[FC.currency].amount -= CC, uC({
                currencyAmounts: zC
              })
            }
            FC.onBoughtMessage && qC(FC.onBoughtMessage)
          }
        },
        eC = (CC, FC) => {
          if (null === FC || !CC.shopInfo[FC]) return CC;
          let zC = CC.redDotInfo;
          return zC.categoryHasRedDot(FC) && (zC.updateCategoryRedDot(FC, !1), zC = zC.shallowCopy()), {
            ...CC,
            selectedCategoryKey: FC,
            redDotInfo: zC
          }
        },
        sC = CC => {
          XC(), nC((FC => eC(FC, CC)))
        };
      (0, tC.d)(wk.m, (() => {
        XC(), nC((CC => {
          const FC = (0, wk.p)((0, Mv.m)(CC.shopInfo), CC.selectedCategoryKey, (FC => (0, wk.k)(CC.shopInfo[FC].items)));
          return FC === CC.selectedCategoryKey ? CC : eC(CC, FC)
        }))
      })), (0, tC.d)("showShopFromServer", (CC => {
        let {
          toggle: zC,
          UF: IC
        } = CC;
        const wC = Gp(TC().shopInfo);
        IC && sC(IC), !wC || zC && FC ? NC.f.closePage(JC.v.SHOP) : NC.f.openPage(JC.v.SHOP)
      })), (0, tC.d)(yk.h, (CC => {
        sC(CC), NC.f.openPage(JC.v.SHOP)
      })), (0, tC.d)("closeShopOnDamaged", (() => {
        FC && NC.f.close()
      })), (0, tC.d)("overShopInfo", (CC => {
        qC(CC)
      })), (0, yC.i)("currencyAmounts", (CC => {
        var FC;
        const zC = WC.current;
        zC && (null === CC || void 0 === CC || null === (FC = CC[zC.currency]) || void 0 === FC ? void 0 : FC.amount) === zC.amountBefore ? uC({
          currencyAmounts: CC
        }) : (WC.current = null, uC({
          currencyAmounts: CC,
          awaitingPurchase: !1
        }))
      })), (0, yC.i)("shopInfo", (CC => {
        if (!FC) return BC(CC), void mC();
        uC({
          ...hC(CC),
          awaitingPurchase: !1
        })
      })), (0, IC.useLayoutEffect)((() => {
        FC && (HC.current = (0, Mv.p)(TC().shopInfo), XC())
      }), [FC]);
      const jC = (0, IC.useRef)({
        playerIds: wC,
        localPlayerId: cC
      });
      (0, IC.useEffect)((() => {
        jC.current.playerIds === wC && jC.current.localPlayerId === cC || (jC.current = {
          playerIds: wC,
          localPlayerId: cC
        }, FC ? nC((CC => {
          const FC = hC(CC.shopInfo);
          return {
            ...CC,
            ...FC
          }
        })) : BC(TC().shopInfo))
      }), [wC, cC]);
      const KC = pC.selectedCategoryKey,
        YC = (0, PG.c)(),
        rC = (CC, FC) => (0, yk.d)(pC.currencyAmounts, CC, FC),
        AC = (CC, FC) => {
          var zC, IC, wC;
          const cC = cp(KC, CC),
            gC = Ky(pC.shopInfo[KC].items[CC], YC, kC);
          if (gC.hidden) return null;
          const yC = pC.userInputsPerItem[cC],
            GC = (0, Ty.e)(gC, yC),
            vC = rC(gC, GC),
            nC = gC.enchant,
            MC = nC ? (0, ZF.mb)(null !== (zC = gC.customTitle) && void 0 !== zC ? zC : CC, {
              colour: ZF.gb[nC.tier]
            }) : null !== (IC = gC.customTitle) && void 0 !== IC ? IC : CC,
            NC = FC => {
              const zC = null !== FC && void 0 !== FC ? FC : yC,
                IC = void 0 !== FC ? (0, Ty.e)(gC, FC) : GC;
              rC(gC, IC) && null !== zC && lC(CC, gC, FC);
              let wC = pC.redDotInfo;
              wC.itemHasRedDot(KC, CC) && (wC.updateItemRedDot(KC, CC, !1), wC = wC.shallowCopy()), uC({
                redDotInfo: wC
              })
            };
          return gC.hyperRankOffer && !gC.userInput ? (0, vF.jsx)(Fk.c, {
            title: MC,
            buttonText: gC.buyButtonText,
            onClick: () => {
              NC()
            }
          }, cC) : (0, vF.jsxs)(Vz.d, {
            level: 3,
            size: "medium",
            interactive: !gC.userInput && vC,
            className: Pz()("ShopItem", {
              ShopItemNoInput: !gC.userInput,
              ShopItemNoInputCanBuy: !gC.userInput && vC,
              ShopItemNoInputSelected: gC.isSelected,
              ShopItemEnchant: !!nC
            }),
            "data-pad-focusable": !gC.userInput || void 0,
            "data-pad-unavailable": !gC.userInput && !vC || void 0,
            "data-pad-repeat": null !== (wC = (0, wk.e)(gC)) && void 0 !== wC ? wC : void 0,
            "data-pad-repeat-wait": pC.awaitingPurchase || void 0,
            onClick: () => {
              if (nC && xC.current) {
                if (OC !== cC) return void bC(cC);
                bC(null)
              }
              gC.userInput || NC()
            },
            onPointerDown: CC => {
              nC && (xC.current = (0, Xy.s)(CC))
            },
            onPointerEnter: CC => {
              nC && !(0, Xy.s)(CC) && bC(cC)
            },
            onPointerLeave: CC => {
              nC && !(0, Xy.s)(CC) && bC((CC => CC === cC ? null : CC))
            },
            style: {
              zIndex: Object.keys(pC.shopInfo[KC].items).length - FC
            },
            children: [pC.redDotInfo.itemHasRedDot(KC, CC) && (0, vF.jsx)(Ay.b, {
              top: "-6px",
              right: "-6px"
            }), gC.badge && (0, vF.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, vF.jsx)("div", {
                className: Pz()("ShopBadgeMain", gC.badge.type),
                children: (0, vF.jsx)(Ck.d, {
                  text: gC.badge.text
                })
              })
            }), (0, vF.jsx)("div", {
              className: "ShopItemLeft",
              children: gC.image && (0, vF.jsx)(sy, {
                item: gC,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, vF.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, vF.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, vF.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, vF.jsx)(Ck.d, {
                    text: MC
                  })
                }), (0, vF.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, vF.jsx)(Ck.d, {
                    text: gC.description
                  })
                })]
              }), gC.userInput && (0, vF.jsxs)("div", {
                className: "ShopItemInputsContainer",
                "data-click-sound": "off",
                onClick: CC => {
                  CC.stopPropagation()
                },
                children: [(0, vF.jsx)(tp, {
                  item: gC,
                  currInput: yC,
                  updateInput: FC => {
                    dC(KC, CC, FC)
                  },
                  onSubmit: CC => {
                    NC(CC)
                  }
                }), ("dropdown" !== gC.userInput.type || !gC.userInput.autoSubmit) && (0, vF.jsx)(CF.h, {
                  className: "ItemCostButton",
                  disabled: !vC && null !== yC,
                  onClick: () => {
                    NC()
                  },
                  children: (0, vF.jsx)(ip, {
                    item: gC,
                    cost: GC,
                    currencyAmounts: pC.currencyAmounts
                  })
                })]
              })]
            }), !gC.userInput && (0, vF.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, vF.jsx)(ip, {
                item: gC,
                cost: GC,
                currencyAmounts: pC.currencyAmounts
              })
            }), nC && OC === cC && (0, vF.jsxs)(Vz.d, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, vF.jsx)(Ck.d, {
                text: MC
              }), (0, vF.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, vF.jsx)(Ck.d, {
                  text: (0, By.b)("", nC.enchantments, nC.enchantmentData)
                })
              })]
            })]
          }, cC)
        },
        oC = Ok(pC.shopInfo),
        FF = bk(pC.shopInfo, KC),
        zF = dG(pC.shopInfo, KC),
        IF = () => {
          (0, gk.e)({
            page: (0, gk.d)(),
            source: "shop"
          })
        },
        wF = (0, Mv.p)(pC.shopInfo),
        cF = wF && FC,
        gF = () => {
          var CC;
          return (0, vF.jsxs)(vF.Fragment, {
            children: [(null === (CC = pC.shopInfo[KC]) || void 0 === CC ? void 0 : CC.description) && (0, vF.jsx)(Vz.d, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, vF.jsx)(Ck.d, {
                text: pC.shopInfo[KC].description
              })
            }), LC(null === aC.current, (() => {
              var CC;
              return (0, vF.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, yk.j)(null === (CC = pC.shopInfo[KC]) || void 0 === CC ? void 0 : CC.items).map(((CC, FC) => AC(CC, FC)))
              })
            }))]
          })
        },
        yF = (0, vF.jsx)("div", {
          className: Pz()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== pC.onBoughtInfo
          }),
          children: (0, vF.jsx)(Ck.d, {
            text: iC.current
          })
        });
      return (0, vF.jsxs)(hy.c, {
        className: Pz()("Menu ShopBody", {
          ShopBodyBedwars: cF
        }),
        show: FC,
        children: [cF && pC.shopInfo[KC] && (0, vF.jsx)(zp, {
          shopInfo: pC.shopInfo,
          selectedCategoryKey: KC,
          selectCategory: sC,
          buy: lC,
          canAfford: rC,
          currencyAmounts: pC.currencyAmounts,
          awaitingPurchase: pC.awaitingPurchase,
          message: yF,
          renderCategoryRows: gF,
          manageLobby: gC ? IF : null
        }), Gp(pC.shopInfo) && !wF && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, vF.jsx)(oy.d, {
              items: BG(pC.shopInfo).map((CC => {
                var FC;
                return CC === qG ? {
                  id: CC,
                  title: zC("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: CC,
                  title: zC(null !== (FC = pC.shopInfo[CC].customTitle) && void 0 !== FC ? FC : CC),
                  redDot: pC.redDotInfo.categoryHasRedDot(CC)
                }
              })),
              link: gC ? {
                faIcon: "users-gear",
                title: zC("lobbyManageEntry:manageLobby"),
                onClick: IF
              } : void 0,
              selectedItemId: zF ? qG : KC,
              onClick: CC => {
                CC !== qG ? sC(CC) : zF || sC(hG(pC.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, wk.h)(KC)
            }), (0, vF.jsx)("div", {
              className: "MenuSideBarFooter",
              children: pC.currencyAmounts && Object.keys(pC.currencyAmounts).map((CC => {
                const zC = pC.currencyAmounts[CC];
                return zC.hidden ? null : (0, vF.jsx)(Ip, {
                  currency: CC,
                  info: zC,
                  smaller: ZC,
                  show: FC
                }, CC)
              }))
            })]
          }), (0, vF.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [oC && (0, vF.jsx)(QG, {
              show: FC,
              shopInfo: pC.shopInfo,
              selectedCategoryKey: KC,
              buy: (CC, FC, zC) => {
                lC(CC, FC, zC)
              },
              canAfford: rC,
              message: pC.onBoughtInfo
            }), zF && FC && (0, vF.jsxs)(vF.Fragment, {
              children: [yF, (0, vF.jsx)(Iv, {
                shopInfo: pC.shopInfo,
                selectedCategoryKey: KC,
                selectCategory: sC,
                buy: lC,
                canAfford: rC,
                currencyAmounts: pC.currencyAmounts
              })]
            }), null === FF && !zF && (0, vF.jsxs)(vF.Fragment, {
              children: [yF, (0, vF.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, vF.jsx)("div", {
                  className: "ShopItemsInner",
                  children: gF()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function ip(CC) {
      let {
        item: FC,
        cost: zC,
        currencyAmounts: IC
      } = CC;
      const wC = !isNaN(zC) && 0 !== zC && (0, yk.e)(IC, FC.currency);
      let cC = null;
      return FC.buyButtonText ? cC = FC.buyButtonText : wC ? (cC = zC, FC.sell && (cC = -1 * zC), cC = cC.toString()) : 0 === zC ? cC = "Free" : FC.isRewardedAd && (cC = "Watch ad"), (0, fC.C)(cC) || " " === cC ? null : (0, vF.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [wC && (0, vF.jsx)("div", {
          style: {
            color: IC[FC.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, vF.jsx)(rG, {
            iconName: IC[FC.currency].icon
          })
        }), (0, vF.jsx)("div", {
          className: "BuyItemCost",
          children: (0, vF.jsx)(Ck.d, {
            text: cC
          })
        })]
      })
    }

    function tp(CC) {
      let {
        item: FC,
        currInput: zC,
        updateInput: wC,
        onSubmit: cC
      } = CC;
      const {
        t: gC
      } = (0, GC.D)(), yC = (0, IC.useRef)(null);
      if ((0, IC.useEffect)((() => {
          const CC = yC.current;
          CC && CC.value !== zC && document.activeElement !== CC && (CC.value = null !== zC && void 0 !== zC ? zC : "")
        }), [zC]), !FC.userInput) return null;
      let vC = FC.userInput;
      if (kC.featureFlags.sanitizeShopInput && "text" === FC.userInput.type && (vC = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === vC.type || "number" === vC.type) {
        var pC, nC;
        console.assert(void 0 !== zC, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(FC)}`);
        const CC = "text" === vC.type && vC.wordCharsOnly;
        return (0, vF.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, vF.jsx)(cF.e, {
            className: "ShopItemUserInputText",
            placeholderText: gC(vC.placeholderText),
            defaultValue: zC,
            domRef: yC,
            onValueChange: (FC, zC) => {
              !0 === CC && (FC = (0, Yc._)(FC)), yC.current.value = FC, wC(FC)
            },
            onEnter: cC,
            type: vC.type
          }, (null !== (pC = vC.initialValue) && void 0 !== pC ? pC : "") + (null !== (nC = vC.placeholderText) && void 0 !== nC ? nC : ""))
        })
      }
      if ("dropdown" === vC.type) {
        console.assert(void 0 !== zC, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(FC)}`);
        const CC = vC.autoSubmit;
        return (0, vF.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, vF.jsx)(tI.d, {
            revealOnOpen: !0,
            options: vC.dropdownOptions.map((CC => (0, Ty.f)(CC))),
            value: zC,
            onChange: FC => {
              let {
                value: zC
              } = FC;
              wC(zC), CC && cC(zC)
            }
          })
        })
      }
      return "player" === vC.type ? (0, vF.jsx)(Jp, {
        userInput: vC,
        currInput: zC,
        updateInput: wC
      }) : "color" === vC.type ? (0, vF.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, vF.jsx)("input", {
          type: "color",
          value: zC,
          onChange: CC => {
            wC(CC.target.value)
          }
        })
      }) : null
    }

    function Jp(CC) {
      let {
        userInput: FC,
        currInput: zC,
        updateInput: IC
      } = CC;
      const wC = (0, UI.k)("players"),
        cC = (0, UI.k)("hiddenPlayerNames"),
        gC = (0, Ty.i)(wC.ids, wC.localId, FC);
      return (0, vF.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, vF.jsx)(tI.d, {
          revealOnOpen: !0,
          options: gC.map((CC => {
            const {
              name: FC
            } = wC.byId[CC];
            return {
              value: CC,
              label: null === FC ? "" : (0, zk.f)(FC, cC)
            }
          })),
          value: zC,
          onChange: CC => {
            let {
              value: FC
            } = CC;
            IC(FC)
          }
        })
      })
    }

    function fp(CC) {
      let {
        ids: FC
      } = CC;
      return FC
    }

    function Up(CC) {
      let {
        localId: FC
      } = CC;
      return FC
    }
    var Sp = zC(40099),
      Pp = zC(39807);
    const Wp = (0, IC.lazy)((() => Promise.resolve().then((() => zC(8022))).then((CC => CC.inGameUiLoaded().then((() => ({
        default: CC.Lobbyleaderboard
      }))))))),
      Vp = (0, IC.lazy)((() => zC.e(154).then((() => zC(45334))).then((CC => ({
        default: CC.LobbyManageView
      })))));

    function ap(CC) {
      let {
        show: FC
      } = CC;
      return FC ? (0, vF.jsx)(Hp, {}) : null
    }

    function Hp() {
      const {
        t: CC
      } = (0, GC.D)(), FC = (0, ck.e)(), zC = (0, yC.l)("lobbyTeamColumns"), [wC, cC] = (0, IC.useState)(zC ? "teams" : "lobby"), gC = [{
        value: "lobby",
        icon: "trophy",
        label: CC(zC ? "lobbyManage:allStats" : "general:lobby")
      }];
      return zC && gC.unshift({
        value: "teams",
        icon: "user-group",
        label: CC("lobbyManage:teams")
      }), (0, vF.jsxs)(IC.Suspense, {
        fallback: (0, vF.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, vF.jsx)(gF.b, {})
        }),
        children: [FC && (0, vF.jsx)(Vp, {
          leaderboard: (0, vF.jsx)(Wp, {})
        }), !FC && (0, vF.jsxs)(oC.e, {
          bleed: !0,
          children: [(0, vF.jsx)(Pp.e, {
            tabs: gC,
            value: wC,
            ariaLabel: CC("general:lobby"),
            onChange: cC
          }), (0, vF.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, vF.jsx)(Sp.c, {}), (0, vF.jsx)(Wp, {
              fillsPage: !0,
              teamColumns: "teams" === wC ? zC : null
            })]
          })]
        })]
      })
    }
    var Rp = zC(5311);
    const Op = (0, Rp.e)() ? {
      Count: (0, IC.lazy)((() => Promise.all([zC.e(322), zC.e(317), zC.e(320), zC.e(324), zC.e(356), zC.e(357)]).then((() => zC(45305))).then((CC => ({
        default: CC.AchievementsTabCount
      }))))),
      Shown: (0, IC.lazy)((() => Promise.all([zC.e(322), zC.e(317), zC.e(320), zC.e(324), zC.e(356), zC.e(357)]).then((() => zC(45305))).then((CC => ({
        default: CC.AchievementsTabShown
      })))))
    } : null;
    const bp = Op && {
      Label: function(CC) {
        let {
          nameClassName: FC,
          short: zC = !1
        } = CC;
        const {
          t: wC
        } = (0, GC.D)(), {
          Count: cC
        } = Op;
        return (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)("span", {
            className: FC,
            children: (0, vF.jsx)("span", {
              children: wC(zC ? "achievementsTab:short" : "achievementsTab:name")
            })
          }), (0, vF.jsx)(IC.Suspense, {
            fallback: null,
            children: (0, vF.jsx)(cC, {})
          })]
        })
      },
      Shown: function(CC) {
        let {
          children: FC
        } = CC;
        const {
          Shown: zC
        } = Op;
        return (0, vF.jsx)(IC.Suspense, {
          fallback: FC,
          children: (0, vF.jsx)(zC, {
            children: FC
          })
        })
      }
    };
    var xp = zC(6907),
      Zp = zC(39823),
      Ep = zC(450),
      Qp = zC(3846),
      Dp = zC(3819);

    function qp(CC, FC, zC) {
      var wC, cC;
      let gC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const yC = (0, IC.useRef)(null);
      return yC.current = null !== (wC = null !== (cC = null !== FC && void 0 !== FC ? FC : yC.current) && void 0 !== cC ? cC : dp(CC)) && void 0 !== wC ? wC : zC, (0, IC.useEffect)((() => {
        null === FC || gC || dp(CC) === FC || aC.k.setItem(CC, FC)
      }), [CC, FC, gC]), yC.current
    }

    function dp(CC) {
      const FC = aC.k.getItem(CC);
      return "boolean" === typeof FC ? FC : null
    }

    function hp(CC, FC) {
      const zC = (0, IC.useRef)(FC);
      return CC || (zC.current = FC), zC.current
    }

    function Tp(CC, FC, zC) {
      const wC = (0, IC.useRef)(zC);
      wC.current = zC, (0, IC.useEffect)((() => {
        if (!CC) return;
        const zC = setTimeout((() => {
          wC.current()
        }), FC);
        return () => {
          clearTimeout(zC)
        }
      }), [CC, FC])
    }
    var Bp = zC(1258),
      Xp = zC(40102);
    const mp = {
      radius: 50,
      min: 36,
      max: 70
    };
    let Lp = !1;

    function lp(CC) {
      const [FC, zC] = (0, IC.useState)(Lp), wC = CC === NF.NULL_USER_CONTEXT && !FC;
      return Tp(wC, 1e4, (() => {
        Lp = !0, zC(!0)
      })), wC
    }

    function ep() {
      var CC;
      const {
        userContext: FC
      } = (0, cC.d)(), zC = hp(FC === NF.NULL_USER_CONTEXT, FC), wC = lp(zC), gC = (0, IC.useRef)(null), yC = (0, Bp.e)("(max-aspect-ratio: 2/3)"), [kC, GC] = (0, IC.useState)(!1), vC = (0, xy.c)(), pC = zC === NF.NULL_USER_CONTEXT ? "" : zC.getPlayerName(), nC = zC.getPlayerRanks(), MC = null !== (CC = zC.getPlayerCosmetics().nameColour) && void 0 !== CC ? CC : Ep.c, NC = (0, IC.useMemo)((() => ({
        name: pC,
        ranks: nC,
        nameColour: MC
      })), [pC, nC, MC]), iC = zC.getPlayerCosmetics(), tC = JSON.stringify(iC);
      (0, IC.useEffect)((() => {
        var CC;
        null !== (CC = gC.current) && void 0 !== CC && CC.isReady() && gC.current.setAllCosmetics(iC)
      }), [tC, wC]);
      const JC = (0, vF.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, vF.jsx)(Dp.c, {
          cosmetics: iC
        })
      });
      if (kC) return (0, vF.jsx)("div", {
        className: "PauseMenuCharacter",
        children: JC
      });
      const fC = yC ? void 0 : mp;
      return vC ? (0, vF.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, vF.jsx)(Qp.e, {
          ref: gC,
          owner: "pauseMenu",
          nametag: NC,
          zoom: fC,
          loadingOutfit: iC,
          loadingAwaits: wC ? "outfit" : "nametag",
          still: !(0, Xp.x)(iC),
          onReady: () => {
            gC.current.setAllCosmetics(iC)
          },
          onSetupFailed: () => {
            GC(!0)
          }
        })
      }) : (0, vF.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, vF.jsx)(Wy.e, {
          zoom: fC,
          outfit: (0, Vy.q)(iC, void 0)
        })
      })
    }
    var sp = zC(1446),
      jp = zC(3499),
      Kp = zC(1464),
      Yp = zC(8417);

    function rp() {
      const {
        t: CC
      } = (0, GC.D)();
      return (0, UC.isDiscordClient)() ? (0, vF.jsx)(CF.V, {
        onClick: () => {
          (0, Az.l)()
        },
        children: (0, vF.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, vF.jsx)(IF.d, {
            name: "right-from-bracket"
          }), CC("settingsMenu:exitGame")]
        })
      }) : null
    }

    function Ap() {
      const {
        userContext: CC
      } = (0, cC.d)(), FC = CC !== NF.NULL_USER_CONTEXT, zC = FC && !CC.isLoggedIn(), IC = (0, HF.l)({
        enabled: zC
      });
      return !(FC && !zC) && (IC && IC.length > 0)
    }

    function op(CC) {
      let {
        shown: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), IC = Ap();
      return hp(FC, qp("hubOffersLogin", IC, (0, HF.i)())) ? (0, vF.jsx)(CF.h, {
        disabled: !1 === IC,
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          NC.f.openAccountSettings()
        },
        children: (0, vF.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, vF.jsx)(IF.d, {
            name: "triangle-exclamation"
          }), zC("auth:login")]
        })
      }) : null
    }

    function Cn(CC) {
      var FC;
      let {
        onPressEarly: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), {
        userContext: wC,
        isUserContextUpdating: gC
      } = (0, cC.d)();
      (0, VF.m)();
      const yC = gC ? null : (0, VF.i)(wC, {
        holdsPress: !1
      });
      return (0, vF.jsx)(CF.h, {
        padKey: "pauseMenu-profile",
        onPointerDown: null === yC || void 0 === yC ? void 0 : yC.onPointerDownCapture,
        touchPressOn: "pointerup",
        onClick: null !== (FC = null === yC || void 0 === yC ? void 0 : yC.onClick) && void 0 !== FC ? FC : zC,
        children: (0, vF.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, vF.jsx)(IF.d, {
            name: "user"
          }), (0, vF.jsx)("span", {
            className: "PauseMenuIconName",
            children: IC("general:profile")
          })]
        })
      })
    }

    function Fn(CC) {
      let {
        onBack: FC
      } = CC;
      const {
        userContext: zC,
        isUserContextUpdating: wC
      } = (0, cC.d)();
      return (0, IC.useEffect)((() => {
        wC || (0, VF.d)(zC)
      }), [zC, wC]), (0, vF.jsx)("div", {
        className: "PauseMenuHubProfileOpening",
        children: (0, vF.jsx)(Yp.e, {
          onBack: FC
        })
      })
    }

    function zn() {
      const {
        userContext: CC
      } = (0, cC.d)(), FC = CC.getPlayerCosmetics().profileEffect, zC = FC ? jp.f[FC] : void 0;
      return (0, vF.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [zC && (0, vF.jsx)(zC, {
          simple: !0
        }), (0, Kp.d)().motion && (0, vF.jsx)(sp.b, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var In = zC(40111);

    function wn(CC) {
      let {
        canInvite: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), {
        shownLobbyName: IC
      } = (0, UI.k)("connectedGame"), wC = (0, In.c)();
      return (0, vF.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, vF.jsx)(cn, {
          gameTitle: wC,
          lobbyName: IC
        }), FC && (0, vF.jsxs)(CF.bb, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: NI.k,
          children: [(0, vF.jsx)(IF.d, {
            name: "user-plus"
          }), zC("general:invite")]
        })]
      })
    }

    function cn(CC) {
      let {
        gameTitle: FC,
        lobbyName: zC
      } = CC;
      const wC = (0, IC.useRef)(null),
        [cC, gC] = (0, IC.useState)("closed"),
        [yC, kC] = (0, IC.useState)(!1);
      (0, IC.useLayoutEffect)((() => {
        const CC = wC.current,
          FC = new ResizeObserver((() => {
            const FC = Array.from(CC.children).some((CC => CC.scrollWidth > CC.clientWidth));
            kC(FC), FC || gC("closed")
          }));
        return FC.observe(CC), () => {
          FC.disconnect()
        }
      }), [FC, zC]);
      const GC = "closed" !== cC && yC;
      return (0, vF.jsxs)("div", {
        className: Pz()("PauseMenuGameNames", {
          Expandable: yC
        }),
        ...yC ? (0, CF.mb)() : {},
        "aria-expanded": yC ? "open" === cC : void 0,
        onClick: yC ? () => {
          gC("open" === cC ? "closing" : "open")
        } : void 0,
        children: [(0, vF.jsxs)("div", {
          ref: wC,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === cC || void 0,
          children: [(0, vF.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === FC && (0, vF.jsx)(gF.b, {}), FC]
          }), zC && (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, vF.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: zC
            })]
          })]
        }), GC && (0, vF.jsxs)("div", {
          className: Pz()("PauseMenuGameNamesFull", {
            Closing: "closing" === cC
          }),
          onAnimationEnd: () => {
            "closing" === cC && gC("closed")
          },
          children: [(0, vF.jsxs)("div", {
            children: [null === FC && (0, vF.jsx)(gF.b, {}), FC]
          }), zC && (0, vF.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: zC
          })]
        })]
      })
    }

    function gn(CC) {
      const FC = (0, vz.usePurchasesAnswer)(),
        {
          userContext: zC
        } = (0, cC.d)(),
        {
          storeAnswerOverdue: IC
        } = (0, MC.q)(["storeAnswerOverdue"]),
        wC = !0 === FC || null !== CC,
        gC = !wC && !IC && (null === FC || zC === NF.NULL_USER_CONTEXT);
      return Tp(gC, 1e4, (() => {
        MC.b.set({
          storeAnswerOverdue: !0
        })
      })), gC ? null : wC
    }

    function yn() {
      return (0, vF.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function kn() {
      const CC = (0, kz.G)(),
        {
          view: FC
        } = (0, dI.s)(),
        {
          storeAnswerOverdue: zC
        } = (0, MC.q)(["storeAnswerOverdue"]),
        IC = gn(FC);
      return {
        shown: qp("menuStoreShown", IC, !(0, vz.isBillingStoreKnown)() || null !== (0, vz.getBillingStore)(), zC && !1 === IC),
        badge: null !== CC && void 0 !== CC ? CC : "ready" === (null === FC || void 0 === FC ? void 0 : FC.kind) ? "dot" : null
      }
    }

    function Gn(CC) {
      let {
        badge: FC
      } = CC;
      return (0, vF.jsxs)(vF.Fragment, {
        children: ["new" === FC && (0, vF.jsx)(yn, {}), "dot" === FC && (0, vF.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var vn = zC(5087),
      pn = zC(5167),
      nn = zC(3872),
      Mn = zC(8490);

    function Nn(CC) {
      let {
        icon: FC,
        name: zC,
        shortName: IC = zC,
        padKey: wC,
        className: cC,
        analyticsClick: gC,
        onClick: yC,
        badges: kC,
        children: GC
      } = CC;
      return (0, vF.jsx)(CF.bb, {
        className: Pz()("PauseMenuIconButton", cC),
        title: zC,
        analyticsClick: gC,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: wC,
        onClick: yC,
        children: (0, vF.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, vF.jsx)(IF.d, {
            name: FC
          }), IC && (0, vF.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, vF.jsx)("span", {
              children: IC
            })
          }), GC, kC && (0, vF.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: kC
          })]
        })
      })
    }

    function tn(CC) {
      let {
        labelled: FC,
        open: zC,
        children: wC
      } = CC;
      const cC = (0, IC.useRef)(null);
      return (0, IC.useLayoutEffect)((() => {
        if (FC || !zC) return;
        const CC = cC.current;
        let IC = 1;
        const wC = new ResizeObserver((() => {
            const FC = CC.querySelectorAll(".PauseMenuIconButton");
            if (0 === FC.length || 0 === CC.clientWidth) return;
            const zC = getComputedStyle(FC[0]),
              wC = parseFloat(zC.fontSize),
              cC = parseFloat(zC.paddingLeft) + parseFloat(zC.paddingRight),
              gC = parseFloat(getComputedStyle(FC[0].querySelector(".PauseMenuIconFace")).columnGap),
              yC = [];
            for (const CC of FC) {
              const FC = CC.querySelector(".PauseMenuIconName"),
                zC = CC.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              yC.push({
                box: FC,
                width: FC.firstElementChild.getBoundingClientRect().width / IC,
                room: CC.clientWidth - cC - zC - gC - 1
              })
            }
            let kC = Math.max(Math.min(1, Mn.d.minText / wC), Math.min(1, ...yC.map((CC => CC.room / CC.width))));
            const GC = (0, nn.b)() ? 1 : 4 / 3,
              vC = yC.every((CC => CC.room / CC.width * GC >= kC));
            CC.dataset.iconWords = vC ? "shown" : "none", vC || (kC = 1), Math.abs(kC - IC) > .001 && (IC = kC, CC.style.setProperty("--pauseMenuIconWordScale", String(IC)));
            for (const CC of yC) {
              const FC = CC.width * IC - CC.room,
                zC = vC && FC > .5;
              CC.box.toggleAttribute("data-scrolls", zC), zC && CC.box.style.setProperty("--pauseMenuIconWordShift", `${FC}px`)
            }
          })),
          gC = () => {
            wC.disconnect(), wC.observe(CC);
            for (const FC of CC.querySelectorAll(".PauseMenuIconFace > :first-child")) wC.observe(FC)
          };
        gC();
        const yC = new MutationObserver(gC);
        return yC.observe(CC, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", gC), () => {
          wC.disconnect(), yC.disconnect(), document.fonts.removeEventListener("loadingdone", gC), delete CC.dataset.iconWords, CC.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [FC, zC]), (0, vF.jsx)("div", {
        ref: cC,
        className: Pz()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: FC
        }),
        children: wC
      })
    }

    function Jn(CC) {
      let {
        action: FC
      } = CC;
      const {
        isTouchScreen: zC
      } = (0, MC.q)(["isTouchScreen"]), IC = (0, VC.C)();
      return zC && !IC ? null : (0, vF.jsx)(tc.b, {
        className: "PauseMenuKey",
        noaAction: FC,
        padHidesKey: !0
      })
    }

    function fn(CC) {
      let {
        page: FC,
        icon: zC,
        Button: IC = CF.h,
        className: wC,
        title: cC,
        analyticsClick: gC,
        padDefaultFocus: yC,
        disabled: kC,
        children: GC
      } = CC;
      return (0, vF.jsx)(IC, {
        className: wC,
        title: cC,
        analyticsClick: gC,
        padDefaultFocus: yC,
        disabled: kC,
        padKey: `pauseMenu-${FC}`,
        touchPressOn: "pointerup",
        onClick: () => {
          NC.f.openPage(FC)
        },
        children: (0, vF.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, vF.jsx)(IF.d, {
            name: zC
          }), GC]
        })
      })
    }

    function Un(CC) {
      let {
        page: FC,
        labelled: zC = !1,
        ...IC
      } = CC;
      return zC ? (0, vF.jsxs)(fn, {
        page: FC,
        icon: IC.icon,
        className: IC.className,
        title: IC.name,
        analyticsClick: IC.analyticsClick,
        children: [IC.name && (0, vF.jsx)("span", {
          className: "PauseMenuIconName",
          children: IC.name
        }), IC.children, IC.badges]
      }) : (0, vF.jsx)(Nn, {
        ...IC,
        padKey: `pauseMenu-${FC}`,
        onClick: () => {
          NC.f.openPage(FC)
        }
      })
    }

    function Sn(CC) {
      let {
        shown: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), IC = kn();
      return hp(FC, IC.shown) ? (0, vF.jsxs)(fn, {
        page: JC.v.COSMETIC_SHOP,
        icon: "store",
        className: "PauseMenuBadgedButton",
        Button: CF.N,
        disabled: !IC.shown,
        children: [zC("store:title"), (0, vF.jsx)(Gn, {
          badge: IC.badge
        })]
      }) : null
    }

    function Pn(CC) {
      let {
        inGame: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)();
      return (0, Zy.k)() ? (0, vF.jsx)(Un, {
        page: JC.v.SEASON_PASS,
        icon: "ticket-perforated",
        name: zC("seasonPass:title"),
        shortName: zC("seasonPass:titleShort"),
        className: Pz()({
          PauseMenuChristmasButton: !FC && (0, Kp.d)().theme
        }),
        labelled: !FC
      }) : null
    }

    function Wn() {
      const CC = (0, vn.t)().length > 0;
      return (0, vF.jsx)(wn, {
        canInvite: CC
      })
    }

    function Vn(CC) {
      let {
        inGame: FC,
        keyBadge: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), wC = !!(0, yC.l)("canCustomiseChar");
      return FC && !wC ? null : (0, vF.jsxs)(fn, {
        page: JC.v.CUSTOMISATION,
        icon: "shirt",
        children: [IC("general:customize"), zC && (0, vF.jsx)(Jn, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function an() {
      const {
        t: CC
      } = (0, GC.D)();
      return (0, pn.e)() ? (0, vF.jsx)(Nn, {
        icon: vn.k.icon,
        name: CC("general:lobby"),
        padKey: `pauseMenu-${JC.v.LOBBY_LEADERBOARD}`,
        onClick: vn.k.open
      }) : null
    }

    function Hn() {
      const {
        t: CC
      } = (0, GC.D)(), FC = (0, vn.v)();
      return null === FC ? null : (0, vF.jsx)(Nn, {
        icon: vn.m.icon,
        name: CC("general:tasksAndLeaderboards"),
        shortName: CC("tasks" === FC ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: vn.m.open
      })
    }

    function Rn() {
      const {
        t: CC
      } = (0, GC.D)(), FC = (0, vn.q)();
      return FC ? (0, vF.jsx)(Nn, {
        icon: FC.icon,
        name: CC("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: FC.open
      }) : null
    }
    var On = zC(5371),
      bn = zC(40113);

    function xn(CC) {
      let {
        show: FC,
        open: zC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)(), {
        gameState: cC
      } = (0, MC.q)(["gameState"]), gC = "inGame" === cC, [yC, vC] = (0, IC.useState)(!1);
      (0, IC.useEffect)((() => {
        FC || vC(!1)
      }), [FC]);
      const pC = FC && !gC && yC,
        nC = FC && !pC,
        iC = bp && (0, vF.jsx)(Un, {
          page: JC.D,
          icon: "trophy",
          className: Pz()({
            PauseMenuBadgedButton: !gC
          }),
          labelled: !gC,
          children: (0, vF.jsx)(bp.Label, {
            nameClassName: "PauseMenuIconName",
            short: gC
          })
        }),
        tC = zC && iC && bp && (0, vF.jsx)(bp.Shown, {
          children: iC
        }),
        fC = (0, vF.jsxs)("div", {
          className: Pz()("PauseMenuScroll", {
            PauseMenuHub: !gC
          }),
          style: nC ? void 0 : {
            display: "none"
          },
          children: [!gC && (0, vF.jsx)(zn, {}), (0, vF.jsxs)("div", {
            className: "PauseMenu",
            children: [(0, vF.jsxs)("div", {
              className: "PauseMenuMain",
              children: [(0, vF.jsxs)("div", {
                className: "PauseMenuHeader",
                children: [(0, vF.jsxs)("div", {
                  className: "PauseMenuHeaderLogo",
                  children: [(0, vF.jsx)(gF.b, {
                    showFace: !0,
                    loading: !1
                  }), "bloxd.io"]
                }), gC && zC && (0, vF.jsx)(Wn, {})]
              }), gC && (0, vF.jsx)(CF.q, {
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  NC.f.close(), (0, gg.t)(gg.c), zw.k.sp(xp.i)
                },
                children: (0, vF.jsxs)("span", {
                  className: "PauseMenuButtonLabel",
                  children: [(0, vF.jsx)(IF.d, {
                    name: "play"
                  }), wC("general:resume")]
                })
              }), zC && (0, vF.jsx)(Sn, {
                shown: FC
              }), (0, vF.jsxs)(fn, {
                page: JC.v.SETTINGS,
                icon: "gear",
                className: "PauseMenuSettings",
                padDefaultFocus: !gC,
                children: [wC("general:settings"), zC && (0, vF.jsx)(Jn, {
                  action: "OpenSettingsPage"
                })]
              }), gC && (0, vF.jsx)(Zp.e, {
                className: "PauseMenuLeave",
                labelClassName: "PauseMenuButtonLabel"
              }), !gC && (0, vF.jsx)(op, {
                shown: FC
              }), !gC && (0, vF.jsx)(rp, {}), (0, vF.jsxs)(tn, {
                labelled: !gC,
                open: zC,
                children: [!gC && tC, gC && kC.featureFlags.useSocialFeatures && (0, vF.jsx)(Un, {
                  page: JC.v.SOCIAL,
                  icon: "user-group",
                  name: wC("socialBar:social"),
                  analyticsClick: {
                    id: "social.open_menu",
                    value: "menu_tab"
                  },
                  badges: zC && (0, vF.jsx)(On.e, {})
                }), zC && (0, vF.jsx)(Pn, {
                  inGame: gC
                }), gC && tC, !gC && (0, vF.jsx)(Cn, {
                  onPressEarly: () => {
                    vC(!0)
                  }
                }), (0, vF.jsx)(an, {}), gC && (0, vF.jsx)(Hn, {}), gC && (0, vF.jsx)(Rn, {})]
              })]
            }), (0, vF.jsxs)("div", {
              className: "PauseMenuPlayer",
              children: [nC && (0, vF.jsx)(ep, {}), (0, vF.jsx)(Vn, {
                inGame: gC,
                keyBadge: zC
              })]
            })]
          })]
        });
      return (0, vF.jsxs)(vF.Fragment, {
        children: [fC, pC && (0, vF.jsx)(Fn, {
          onBack: () => {
            vC(!1)
          }
        })]
      })
    }
    const Zn = (0, IC.memo)((function(CC) {
      let {
        open: FC,
        show: zC
      } = CC;
      return (0, bn.b)(FC, {
        idleOnly: !0
      }) ? (0, vF.jsx)(xn, {
        show: zC,
        open: FC
      }) : null
    }));
    zC(5577);
    var En = zC(5899),
      Qn = zC(2121),
      Dn = zC(4996),
      un = zC(5628),
      qn = zC(5596),
      dn = zC(5600),
      hn = zC(2e3),
      Tn = zC(5818),
      Bn = zC(5633),
      Xn = zC(5959),
      mn = zC(4187),
      Ln = zC(6195),
      en = zC(4182),
      sn = zC(3348),
      jn = zC(8035),
      Kn = zC(5645);
    const Yn = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function rn(CC) {
      const FC = (0, VC.C)(),
        wC = CC && !FC;
      (0, IC.useEffect)((() => {
        if (!wC) return;
        let CC = null,
          FC = null,
          IC = null;
        const cC = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Kn.getBillingClient)().purchaseUnderWay,
          gC = () => {
            var zC;
            null === (zC = IC) || void 0 === zC || zC(), IC = null, null !== CC && (clearTimeout(CC), CC = null), null !== FC && (clearTimeout(FC), FC = null)
          },
          yC = () => {
            (0, jn.n)(!1), (0, jn.k)(!1), gC(), CC = setTimeout((() => {
              CC = null, IC = (0, np.g)((() => {
                IC = null, cC() ? yC() : ((0, jn.n)(!0), FC = setTimeout((() => {
                  FC = null, IC = (0, np.g)((() => {
                    IC = null, cC() ? yC() : (0, jn.k)(!0)
                  }))
                }), 3e3), Promise.resolve().then((() => zC(8022))).then((CC => {
                  CC.startBackgroundGameSetup()
                }), (CC => {
                  console.warn("Background game setup: its chunk failed to load", CC)
                })))
              }))
            }), 2e3)
          };
        for (const zC of Yn) window.addEventListener(zC, yC, {
          capture: !0,
          passive: !0
        });
        return yC(), () => {
          for (const CC of Yn) window.removeEventListener(CC, yC, {
            capture: !0
          });
          gC(), (0, jn.n)(!1), (0, jn.k)(!1)
        }
      }), [wC])
    }

    function An(CC, FC) {
      const [zC] = (0, IC.useState)(sn.i), [wC, cC] = (0, IC.useState)(!1);
      zC && FC && !wC && cC(!0), rn(zC && wC && CC)
    }
    var CM = zC(4117),
      FM = zC(6142),
      zM = zC(6166),
      IM = zC(6191),
      wM = zC(6193);

    function cM(CC) {
      let {
        giftRecipient: FC,
        selfName: zC,
        inputRef: IC,
        pickerRef: wC
      } = CC;
      const {
        t: cC
      } = (0, GC.D)(), gC = (0, wM.j)(), {
        suggestions: yC,
        loaded: kC
      } = (0, wM.k)({
        selfName: zC,
        max: gC ? void 0 : 0
      }), {
        query: vC,
        via: pC,
        recipient: nC,
        recipientCosmetics: MC
      } = FC, NC = vC.trim().toLowerCase(), iC = "search" !== pC && NC ? yC.find((CC => CC.name.toLowerCase() === NC)) : void 0, tC = "" !== NC && !iC, {
        showPicker: JC,
        showChooseFriendLink: fC,
        typeNameInstead: UC,
        chooseFriendInstead: SC
      } = (0, wM.g)({
        pickerOn: gC,
        suggestions: yC,
        loaded: kC,
        typedName: tC,
        friendChosen: void 0 !== iC,
        inputRef: IC
      }), PC = (0, vF.jsx)(zM.d, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: cC("socialBar:enterPlayerName"),
        giftRecipient: FC,
        inputRef: IC,
        text: vC
      });
      return gC ? JC ? (0, vF.jsx)(IM.f, {
        className: "CosmeticShopGiftPicker",
        handleRef: wC,
        suggestions: yC,
        loaded: kC,
        chosenName: null !== (WC = null === iC || void 0 === iC ? void 0 : iC.name) && void 0 !== WC ? WC : null,
        chosenCosmetics: iC ? MC : null,
        pending: void 0 !== iC && "pending" === nC.status,
        onChoose: CC => {
          "gift" !== (0, mn.q)(vC) && (0, dC.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), FC.choose(CC.name, CC.kind)
        },
        onTypeNameInstead: UC
      }) : (0, vF.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [PC, fC && (0, vF.jsx)(IM.c, {
          onClick: () => {
            SC(), tC && FC.clear()
          }
        })]
      }) : PC;
      var WC
    }
    var gM = zC(6113),
      yM = zC(5905),
      kM = zC(2132),
      GM = zC(5607),
      vM = zC(1612),
      pM = zC(7378),
      nM = zC(6868),
      MM = zC(6431);

    function NM(CC) {
      let {
        wearer: FC
      } = CC;
      return (0, vF.jsx)(MM.e, {
        className: "HyperRankShowcase",
        wearer: FC,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var iM = zC(6083),
      tM = zC(3785);
    const JM = zC.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function fM() {
      (0, tM.j)(JM, {
        lowPriority: !1
      })
    }

    function UM() {
      const {
        t: CC
      } = (0, GC.D)(), [FC, zC] = (0, IC.useState)("starting"), wC = (0, IC.useRef)(null), cC = (0, oz.c)(), gC = (0, IC.useRef)(null), yC = (0, IC.useCallback)((() => {
        const CC = wC.current;
        null !== CC.error && CC.load();
        const FC = CC.play();
        gC.current = FC, FC.catch((CC => {
          (0, pM.c)("Failed to play Super Rank video", CC), cC.current && gC.current === FC && zC("failed")
        }))
      }), [cC]);
      return (0, IC.useEffect)((() => {
        const CC = wC.current;
        let FC;

        function zC() {
          clearTimeout(FC), FC = setTimeout(yC, 3e3)
        }
        return yC(), CC.addEventListener("ended", zC), () => {
          clearTimeout(FC), CC.removeEventListener("ended", zC)
        }
      }), [yC]), (0, vF.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, vF.jsx)("video", {
          ref: wC,
          src: (0, vM.k)(`${rz.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`),
          poster: JM,
          muted: !0,
          playsInline: !0,
          controls: "playing" === FC,
          onPlaying: () => {
            zC("playing")
          },
          onError: () => {
            zC("failed")
          }
        }), ("failed" === FC || "loading" === FC) && (0, vF.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, vF.jsx)(CF.h, {
            ariaLabel: CC("general:play"),
            loading: "loading" === FC,
            onClick: () => {
              zC("loading"), yC()
            },
            touchPressOn: "pointerup",
            children: (0, vF.jsx)(IF.d, {
              name: "play"
            })
          })
        })]
      })
    }

    function SM(CC) {
      let {
        tierId: FC,
        wearer: zC,
        onBack: IC,
        cta: wC,
        recipient: cC,
        afterCta: gC
      } = CC;
      const {
        t: yC
      } = (0, GC.D)(), kC = "hyper" === (0, QF.r)(FC).look;
      return (0, vF.jsxs)("div", {
        className: Pz()("StoreSuperRankDetail", {
          StoreHyperRankDetail: kC
        }),
        children: [(0, vF.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, vF.jsx)(CF.d, {
            className: "StoreDetailBackButton",
            onClick: IC,
            padBack: !0,
            showPress: !0,
            children: yC("general:back")
          }), (0, vF.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, vF.jsx)(QF.f, {
              tierId: FC
            })
          }), cC]
        }), (0, vF.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [kC && (0, vF.jsx)(NM, {
            wearer: zC
          }), !kC && (0, vF.jsx)(UM, {}), (0, vF.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [kC && (0, vF.jsx)(iM.b, {}), !kC && (0, vF.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, vF.jsx)(nM.e, {
                tierId: FC
              })
            }), (0, vF.jsxs)("div", {
              className: "StoreTileActions",
              children: [wC, gC]
            })]
          })]
        })]
      })
    }
    var PM = zC(6240),
      WM = zC(6249),
      VM = zC(5914);

    function aM() {
      const {
        t: CC
      } = (0, GC.D)();
      return (0, vF.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, vF.jsxs)("li", {
          children: [(0, vF.jsx)(IF.d, {
            name: "check"
          }), (0, vF.jsx)(gM.g, {
            text: CC("store:colourfulNames")
          })]
        }), (0, vF.jsxs)("li", {
          children: [(0, vF.jsx)(IF.d, {
            name: "check"
          }), CC("store:perkCapes")]
        }), (0, vF.jsxs)("li", {
          children: [(0, vF.jsx)(IF.d, {
            name: "check"
          }), CC((0, BF.e)().key)]
        }), (0, vF.jsxs)("li", {
          children: [(0, vF.jsx)(IF.d, {
            name: "check"
          }), CC("store:perkFriends", {
            count: (0, qF.d)(["super"])
          })]
        })]
      })
    }

    function HM(CC, FC) {
      return 1 === FC ? CC("store:oneDayLeft") : CC("store:daysLeft", {
        days: FC
      })
    }

    function RM(CC) {
      let {
        daysLeft: FC,
        totalDays: zC,
        urgent: IC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)(), cC = zC > 0 ? Math.min(1, Math.max(.03, FC / zC)) : 1;
      return (0, vF.jsxs)("div", {
        className: Pz()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: IC
        }),
        children: [(0, vF.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: HM(wC, FC)
        }), (0, vF.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, vF.jsx)("i", {
            style: {
              width: 100 * cC + "%"
            }
          })
        })]
      })
    }

    function OM(CC) {
      var FC;
      let {
        state: zC,
        urgent: wC,
        daysLeft: cC,
        totalDays: gC,
        recipientHasSuperRank: yC,
        busy: kC,
        highlight: vC,
        onOpen: pC,
        onAct: nC,
        onNeedRecipient: MC,
        wearer: NC,
        live: iC,
        portrait: tC,
        half: JC = !1
      } = CC;
      const {
        t: fC
      } = (0, GC.D)(), UC = Date.now(), SC = (0, QF.w)(UC), PC = "hyper" === SC.look, WC = (0, Zy.e)(), VC = PC ? void 0 : fM, aC = (0, gM.n)(zC), HC = (0, QF.z)(UC), {
        days: RC
      } = HC.product, OC = fC("store:recipientHasSuperRank", {
        giftDays: RC
      }), bC = null === (FC = Jz("subscribed" === zC)) || void 0 === FC ? void 0 : FC.text, xC = PC && !aC && "subscribed" !== zC && "pending" !== zC && (0, vz.subscriptionsSold)(), [ZC, EC] = (0, IC.useState)(!0), [QC, DC] = (0, IC.useState)(!1), uC = null !== (0, GM.h)(dn.f), qC = (0, IC.useContext)(WM.d), dC = (0, IC.useRef)(null);
      return (0, VM.d)(dC), (0, vF.jsx)(Vz.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: Pz()("StoreTile StoreSuperRankTile", {
          StoreTileGift: aC,
          BoxLiftByOffset: aC,
          StoreSuperRankTileUrgent: wC,
          StoreSuperRankTileWithChip: yC,
          StoreSuperRankTileGiftReady: "gift" === zC,
          StoreHyperRankTile: PC,
          StoreHyperRankTileHalf: JC,
          StoreHyperRankTileButtonsAside: JC || null === WC,
          StoreHyperRankTileInGameAds: JC && (0, BF.i)(),
          StoreHyperRankTileWeekly: xC && QC,
          StoreHyperRankTileStopped: PC && uC
        }),
        ...(0, gM.l)(fC(SC.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: VC,
        onFocus: VC,
        onClick: pC,
        children: (0, vF.jsxs)("div", {
          className: "StoreTileClip",
          children: [PC && (0, vF.jsx)(MM.e, {
            className: "StoreHyperRankTileStage",
            wearer: NC,
            active: iC && !qC,
            turnable: !0
          }), !PC && (0, vF.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${SC.artUrl})`
            }
          }), aC && (0, vF.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, vF.jsxs)("div", {
            className: "StoreTileContent",
            children: [yC && (0, vF.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: OC,
              children: OC
            }), (0, vF.jsx)("div", {
              ref: dC,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, vF.jsx)(QF.f, {
                tierId: (0, DF.g)(UC).id
              })
            }), aC && (0, vF.jsx)("div", {
              className: "StoreTilePitch",
              children: fC("store:giftPitch", {
                days: RC
              })
            }), "recharge" === zC && (0, vF.jsx)(RM, {
              daysLeft: cC,
              totalDays: gC,
              urgent: wC
            }), bC && (0, vF.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, vF.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: bC
              })
            }), PC && (0, vF.jsx)(iM.e, {
              portrait: tC,
              summary: JC
            }), !PC && (0, vF.jsx)(aM, {}), (0, vF.jsxs)("div", {
              className: "StoreTileActions",
              children: [xC && (0, vF.jsx)(Uz.e, {
                onOfferedChange: EC,
                onWeeklyShownChange: DC,
                advertisesPass: !0
              }), (0, kM.i)(HC.product.tierId, UC) && (0, vF.jsx)(gM.i, {
                state: zC,
                item: "superRank",
                price: HC.price,
                busy: kC,
                highlight: vC,
                quiet: xC && ZC,
                onAct: nC,
                onNeedRecipient: MC
              }), (0, vF.jsx)(PM.c, {
                button: "superGems"
              }), "needsRecipient" === zC && (0, vF.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: fC("store:pickRecipientFirst")
              }), wC && (0, vF.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === cC ? fC((0, BF.e)().endsInOneDayKey) : fC((0, BF.e)().endsInDaysKey, {
                  days: cC
                })
              })]
            })]
          })]
        })
      })
    }
    var bM = zC(2115),
      xM = zC(1431),
      ZM = zC(6063),
      EM = zC(2014),
      QM = zC(2124),
      DM = zC(40123);

    function uM(CC) {
      let {
        character: FC,
        drawn: zC,
        onDrawn: wC
      } = CC;
      const cC = (0, IC.useRef)(null);
      if ((0, IC.useContext)(WM.d)) return null;
      const gC = (0, DM.b)(FC);
      return (0, vF.jsx)("div", {
        className: Pz()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: zC
        }),
        children: (0, vF.jsx)(Qp.e, {
          ref: cC,
          framing: "store",
          turntableFromYaw: zC ? gC.yaw : null,
          loadingCover: zC,
          onReady: () => {
            var CC, zC;
            null === (CC = cC.current) || void 0 === CC || CC.setOrbit(gC), null === (zC = cC.current) || void 0 === zC || zC.setAllCosmetics(QM.c[FC].cosmetics)
          },
          onDrawn: wC
        })
      })
    }
    var qM = zC(5872),
      dM = zC(5878);
    const hM = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      TM = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function BM(CC) {
      var FC;
      let {
        tile: zC,
        seasonPass: wC,
        canGoLive: cC,
        live: gC,
        busy: yC,
        highlight: kC,
        onLiveStart: vC,
        onLiveEnd: pC,
        onOpen: nC,
        onAct: MC,
        onNeedRecipient: NC
      } = CC;
      const {
        t: iC
      } = (0, GC.D)(), {
        pack: tC,
        state: JC
      } = zC, fC = Qn.b[tC], UC = (0, Qn.f)(tC), SC = (0, CM.n)(tC), PC = Tn.l[SC], WC = TM.has(SC), {
        tier: VC
      } = fC, aC = (0, dM.k)(tC), HC = "legendary" === VC || "mythic" === VC || "ultra" === VC, RC = (0, IC.useRef)(null);
      (0, EM.e)(RC, "epic" === VC || HC || WC);
      const [OC, bC] = (0, IC.useState)(!1);
      return !gC && OC && bC(!1), (0, vF.jsx)(Vz.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: RC,
        className: Pz()("StoreCharacterCard", hM[VC], {
          StoreCharacterCardOwned: "owned" === JC || "recipientOwns" === JC,
          StoreCharacterCardGift: (0, gM.n)(JC),
          BoxLiftByOffset: (0, gM.n)(JC),
          StoreCharacterCardItem: void 0 === UC
        }),
        onPointerMove: CC => {
          "mouse" !== CC.pointerType || 0 === CC.movementX && 0 === CC.movementY || !cC || gC || void 0 === UC || vC()
        },
        onPointerLeave: pC,
        children: (0, vF.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, vF.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: PC && (0, vF.jsx)(PC, {
              simple: !0
            })
          }), HC && (0, vF.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, vF.jsxs)(SF.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, bM.e)({
              kind: "pack",
              pack: tC
            }, Date.now()),
            "data-store-item": tC,
            onClick: CC => {
              (0, xM.d)(CC) && (CC.preventDefault(), nC())
            },
            children: [(0, vF.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, vF.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, vF.jsx)("div", {
                className: Pz()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: OC
                }),
                style: {
                  backgroundImage: `url(${(0,CM.v)(tC)})`
                }
              }), gC && void 0 !== UC && (0, vF.jsx)(uM, {
                character: UC,
                drawn: OC,
                onDrawn: () => {
                  bC(!0)
                }
              })]
            }), (0, vF.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (FC = fC.displayName) && void 0 !== FC ? FC : tC
            }), (0, vF.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, vF.jsx)(qM.b, {
                tier: VC
              }), aC.length > 0 && (0, vF.jsx)("span", {
                className: Pz()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: aC.length > 1
                }),
                children: aC.map((CC => {
                  let {
                    icon: FC,
                    label: zC
                  } = CC;
                  return (0, vF.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, vF.jsx)(IF.d, {
                      name: FC,
                      className: "StoreCharacterAnimatedIcon"
                    }), zC]
                  }, FC)
                }))
              }), null !== wC && (0, ZM.U)(wC, tC) && (0, vF.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: iC("store:inBlockPass", {
                  emoji: wC.emoji
                })
              })]
            })]
          }), (0, vF.jsx)("div", {
            className: "StoreCharacterScrim"
          }), WC && (0, vF.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, vF.jsx)(yn, {})
          }), (0, vF.jsx)(dM.e, {
            labels: aC,
            iconOnly: !0,
            className: Pz()({
              PackAnimationBadgesBelowOwned: "owned" === JC
            })
          }), "owned" === JC && (0, vF.jsx)("span", {
            className: "StoreCharacterOwned",
            title: iC("general:owned"),
            "aria-label": iC("general:owned"),
            children: (0, vF.jsx)(IF.d, {
              name: "check"
            })
          }), (0, vF.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, vF.jsx)(gM.i, {
              state: JC,
              item: tC,
              price: (0, Dn.i)(tC),
              busy: yC,
              highlight: kC,
              onAct: MC,
              onNeedRecipient: NC
            })
          })]
        })
      })
    }

    function XM(CC) {
      let {
        tiles: FC,
        busy: zC,
        highlightItem: wC,
        onOpen: cC,
        onAct: gC,
        onNeedRecipient: yC,
        livePack: kC,
        setLivePack: GC
      } = CC;
      const [vC] = (0, IC.useState)(sn.i), pC = (0, Zy.e)();
      return (0, vF.jsx)("div", {
        className: "StoreCharacterGrid",
        children: FC.map((CC => (0, vF.jsx)(BM, {
          tile: CC,
          seasonPass: pC,
          canGoLive: !vC,
          live: kC === CC.pack,
          busy: zC,
          highlight: wC === CC.pack,
          onLiveStart: () => {
            GC(CC.pack)
          },
          onLiveEnd: () => {
            GC((FC => FC === CC.pack ? null : FC))
          },
          onOpen: () => {
            cC(CC.pack)
          },
          onAct: () => {
            gC(CC.pack)
          },
          onNeedRecipient: yC
        }, CC.pack)))
      })
    }
    const mM = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      LM = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();

    function lM(CC, FC) {
      const zC = new Map(CC.map((CC => [CC.pack, CC]))),
        IC = CC => CC.flatMap((CC => {
          const FC = zC.get(CC);
          return FC ? [FC] : []
        })),
        wC = IC(mM),
        cC = FC ? wC.slice(0, wC.length - wC.length % 2) : wC,
        gC = new Set([...mM, ...LM]),
        yC = CC.filter((CC => !gC.has(CC.pack)));
      return {
        featured: cC,
        rest: [...wC.slice(cC.length), ...IC(LM), ...yC]
      }
    }
    var eM = zC(895);
    const sM = new URLSearchParams(window.location.search).has("storeFeatured"),
      jM = sM || "featured" === eM.d.store_featured_v1;
    var KM = zC(40135),
      YM = zC(11024),
      rM = zC(11034),
      AM = zC(11015),
      oM = zC(5048);
    const CN = [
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

    function FN(CC) {
      let {
        count: FC,
        lit: zC = FC
      } = CC;
      const IC = CN[Math.min(FC, 10) - 1];
      let wC = 0;
      return (0, vF.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": IC.length,
          "--clusterWidest": Math.max(...IC)
        },
        "aria-hidden": !0,
        children: IC.map(((CC, FC) => (0, vF.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: CC
          }, (() => {
            const CC = wC++;
            return (0, vF.jsx)("img", {
              className: Pz()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: CC >= zC
              }),
              style: {
                "--coreIndex": CC
              },
              src: oM.b,
              alt: "",
              draggable: !1
            }, CC)
          }))
        }, FC)))
      })
    }

    function zN() {
      return (0, vF.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((CC, FC) => (0, vF.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * FC + 22.5 + "deg"
          }
        }, FC)))
      })
    }
    var IN = zC(10988);

    function wN(CC) {
      let {
        cluster: FC,
        burstFrom: zC = null,
        children: IC
      } = CC;
      return (0, vF.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, vF.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, vF.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== zC && performance.now() - zC < 1200 && (0, vF.jsx)(zN, {}, zC), (0, vF.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((CC, FC) => (0, vF.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, FC)))
          }), FC]
        }), (0, vF.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: IC
        })]
      })
    }

    function cN(CC) {
      const [FC, zC] = (0, IC.useState)(null), wC = (0, IC.useRef)(null);
      return (0, IC.useEffect)((() => {
        null === CC ? zC(null) : null !== wC.current && CC > wC.current && zC(performance.now()), wC.current = CC
      }), [CC]), FC
    }

    function gN(CC, FC) {
      return zC => {
        let {
          game: IC,
          fewestCores: wC
        } = zC;
        return wC <= CC && !FC.some((CC => {
          let {
            schematicId: FC
          } = CC;
          return FC === IC.schematicId
        }))
      }
    }

    function yN(CC) {
      let {
        games: FC,
        joinable: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return 0 === FC.length ? null : (0, vF.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, vF.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: IC("memberCores:storeGames")
        }), (0, vF.jsx)(IN.e, {
          games: FC,
          layout: "card",
          joinable: zC,
          analyticsValue: "game",
          onClick: NC.d
        })]
      })
    }

    function kN(CC) {
      var FC, zC;
      let {
        offer: {
          games: wC,
          levels: cC
        },
        active: gC,
        waiting: yC,
        onSubscribed: kC,
        onNoneSold: vC
      } = CC;
      const {
        t: pC
      } = (0, GC.D)(), {
        plans: nC,
        loadFailed: MC,
        retry: NC,
        purchaseUnderWay: iC,
        subscribeHeld: tC,
        notice: JC,
        subscribePlan: fC
      } = (0, Qz.b)(JF.c), [UC, SC] = (0, IC.useState)(null), PC = 0 === (null === nC || void 0 === nC ? void 0 : nC.length) && null === JC;
      (0, IC.useEffect)((() => {
        PC && vC()
      }), [PC, vC]);
      const WC = null !== (FC = null === (zC = (0, YM.e)(nC, UC)) || void 0 === zC ? void 0 : zC.cores) && void 0 !== FC ? FC : cC[0];
      return (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsx)(wN, {
          cluster: (0, vF.jsx)(FN, {
            count: WC
          }, WC),
          children: (0, zz.E)(WC)
        }), (0, vF.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [MC && (0, vF.jsx)(YM.d, {
            retry: NC
          }), !MC && (0, vF.jsx)(YM.b, {
            plans: yC ? null : nC,
            loadingLevels: cC,
            Ii: {
              cores: UC,
              set: SC
            },
            actionLabel: CC => pC("payments:subscribe", {
              price: CC
            }),
            busy: iC,
            paymentPending: tC,
            notice: JC,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: CC => {
              fC(CC, "memberCores").then((CC => {
                "completed" === (null === CC || void 0 === CC ? void 0 : CC.kind) && kC()
              }))
            }
          })]
        }), (0, vF.jsx)(yN, {
          games: wC,
          joinable: gN(WC, gC)
        })]
      })
    }

    function GN(CC) {
      var FC, zC, wC;
      let {
        games: cC,
        mine: gC,
        subscription: yC,
        awaitingCores: kC,
        arrivedAt: vC,
        canJoin: pC
      } = CC;
      const {
        t: nC
      } = (0, GC.D)(), MC = (0, Qz.j)(yC), [iC, tC] = (0, IC.useState)(null), JC = null !== (FC = null === gC || void 0 === gC ? void 0 : gC.ownedCores) && void 0 !== FC ? FC : 0, fC = null !== (zC = null === gC || void 0 === gC ? void 0 : gC.freeCores) && void 0 !== zC ? zC : 0, UC = JC > 0 && null !== iC && iC > JC && null !== MC && void 0 !== MC && MC.levels.includes(iC) ? iC : null, SC = null === UC ? 0 : UC - JC, PC = null !== (wC = null === gC || void 0 === gC ? void 0 : gC.active) && void 0 !== wC ? wC : [], WC = (0, vF.jsx)(yN, {
        games: cC,
        joinable: gN(fC + SC, PC)
      }, "games");
      return (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsxs)(wN, {
          burstFrom: vC,
          cluster: (0, vF.jsx)(FN, {
            count: null !== UC && void 0 !== UC ? UC : Math.max(JC, 1),
            lit: fC + SC
          }, `${JC}/${fC}/${UC}`),
          children: [null !== UC && (0, zz.E)(UC), null === UC && null !== gC && JC > 0 && (0, vF.jsx)(AM.c, {
            mine: gC,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === JC && kC && nC("creatorPurchase:awaitingCores")]
        }), pC && WC, (0, vF.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== MC && (0, vF.jsx)(rM.c, {
            upgrading: MC,
            quiet: pC,
            Ii: {
              cores: iC,
              set: tC
            }
          }), (0, vF.jsx)(CF.k, {
            className: "StoreMemberCoresMine",
            to: uz.h,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: NC.d,
            children: nC("memberCores:title")
          })]
        }), !pC && WC]
      })
    }
    const vN = (0, IC.memo)((function(CC) {
      var FC, zC, wC, gC;
      let {
        offer: yC,
        onNoneSold: kC
      } = CC;
      const {
        t: vC
      } = (0, GC.D)(), pC = (0, IC.useRef)(null);
      (0, EM.e)(pC);
      const {
        data: nC,
        failed: MC
      } = (0, Zz.h)(), NC = cN(null === nC ? null : nC.ownedCores), iC = (0, Iz.g)(Ez.m, !0), {
        userContext: tC
      } = (0, cC.d)(), JC = (0, IC.useRef)(tC.whamm);
      JC.current = tC.whamm;
      const [fC, UC] = (0, IC.useState)(void 0), SC = fC === tC.whamm;
      (0, KM.d)({
        waiting: SC,
        store: Zz.d,
        data: nC,
        arrived: CC => {
          var FC;
          return (null !== (FC = null === CC || void 0 === CC ? void 0 : CC.ownedCores) && void 0 !== FC ? FC : 0) > 0
        },
        onArrived: () => {
          UC(void 0)
        },
        onGaveUp: () => {
          UC(void 0)
        }
      });
      const PC = (null !== (FC = null === nC || void 0 === nC ? void 0 : nC.ownedCores) && void 0 !== FC ? FC : 0) > 0 || null !== iC.subscription || SC,
        WC = yC.games.some(gN(null !== (zC = null === nC || void 0 === nC ? void 0 : nC.freeCores) && void 0 !== zC ? zC : 0, null !== (wC = null === nC || void 0 === nC ? void 0 : nC.active) && void 0 !== wC ? wC : []));
      return (0, vF.jsxs)(Vz.d, {
        ref: pC,
        level: 3,
        size: "medium",
        surface: "content",
        className: Pz()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: WC
        }),
        "data-store-item": "memberCores",
        children: [(0, vF.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, vF.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, vF.jsx)(IF.d, {
              name: "gamepad"
            }), vC("memberCores:stepJoin")]
          }), (0, vF.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, vF.jsx)(IF.d, {
              name: "star"
            }), vC("memberCores:stepPerks")]
          })]
        }), !PC && (0, vF.jsx)(kN, {
          offer: yC,
          active: null !== (gC = null === nC || void 0 === nC ? void 0 : nC.active) && void 0 !== gC ? gC : [],
          waiting: !iC.loaded && !iC.loadFailed || null === nC && !MC,
          onSubscribed: () => {
            UC(JC.current), iC.reload()
          },
          onNoneSold: kC
        }), PC && (0, vF.jsx)(GN, {
          games: yC.games,
          mine: nC,
          subscription: iC,
          awaitingCores: SC,
          arrivedAt: NC,
          canJoin: WC
        })]
      })
    }));
    var pN = zC(40142),
      nN = zC(5027),
      MN = zC(40146),
      NN = zC(5010),
      iN = zC(5021);

    function tN() {
      (0, iN.h)(), lz()
    }

    function JN() {
      const {
        t: CC
      } = (0, GC.D)();
      return (0, vF.jsxs)(Vz.d, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, vF.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, vF.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: MN.f,
            alt: "",
            draggable: !1
          }), (0, vF.jsx)(IF.d, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, vF.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: CC("giftCard:subline")
        }), (0, vF.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, vF.jsxs)(CF.q, {
            className: "GiftCardStoreTileBuy",
            onClick: NN.e,
            ariaLabel: CC("giftCard:storeTileBuyLabel"),
            children: [CC("general:buy"), " ", (0, vF.jsx)(IF.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, vF.jsx)(CF.bb, {
            className: "GiftCardStoreTileRedeem",
            onClick: tN,
            children: CC("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var fN = zC(4123);

    function UN() {
      const {
        t: CC
      } = (0, GC.D)(), FC = (0, hz.e)(), [zC, wC] = (0, IC.useState)(!1), cC = (0, IC.useCallback)((() => {
        wC(!0)
      }), []);
      return null === FC || zC ? null : (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsx)(pN.e, {
          title: CC("memberCores:planName")
        }), (0, vF.jsx)(vN, {
          offer: FC,
          onNoneSold: cC
        })]
      })
    }

    function SN(CC) {
      let {
        mountAtOnce: FC,
        children: zC
      } = CC;
      const wC = (0, IC.useRef)(null),
        [cC, gC] = (0, IC.useState)(FC),
        yC = (0, xy.c)();
      return (0, IC.useLayoutEffect)((() => {
        const CC = wC.current;
        CC && CC.getBoundingClientRect().top < CC.parentElement.getBoundingClientRect().bottom && gC(!0)
      }), []), cC || yC ? (0, vF.jsx)(vF.Fragment, {
        children: zC
      }) : (0, vF.jsx)("div", {
        ref: wC
      })
    }

    function PN(CC) {
      const [FC, zC] = (0, IC.useState)(null), [wC, cC] = (0, IC.useState)(CC.hidden);
      wC !== CC.hidden && (cC(CC.hidden), CC.hidden || zC(null));
      const gC = (0, xy.c)(),
        yC = (0, IC.useRef)(!1);
      return (gC || CC.mountAtOnce || CC.hidden) && (yC.current = !0), yC.current ? (0, vF.jsx)(WM.d.Provider, {
        value: CC.hidden,
        children: (0, vF.jsx)(HN, {
          ...CC,
          livePack: FC,
          setLivePack: zC
        })
      }) : (0, vF.jsx)(VN, {
        layout: CC.layout,
        portrait: CC.portrait,
        bundlesShown: null === CC.bundleGift || !(0, kC.isMobileApp)(),
        dailyDrop: !!CC.dailyDropTile,
        dealBanner: CC.dealBanner ? CC.dealPackCount : 0
      })
    }

    function WN(CC) {
      let {
        count: FC,
        className: zC
      } = CC;
      return (0, vF.jsx)(vF.Fragment, {
        children: Array.from({
          length: FC
        }, ((CC, FC) => (0, vF.jsx)("div", {
          className: Pz()("StoreSkeletonBlock", zC)
        }, FC)))
      })
    }

    function VN(CC) {
      let {
        layout: FC,
        portrait: zC,
        bundlesShown: IC,
        dailyDrop: wC,
        dealBanner: cC
      } = CC;
      const {
        t: gC
      } = (0, GC.D)(), {
        packTiles: yC,
        featuredTiles: kC,
        otherCharacterTiles: vC,
        featuredBand: pC,
        rankHalf: nC
      } = aN(FC, zC), MC = IC ? (0, fN.e)().length : 0, NC = null !== FC.superRank && (0, vF.jsx)("div", {
        className: Pz()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, QF.w)(Date.now()).look,
          StoreSkeletonRankHalf: nC,
          StoreSkeletonRankEnding: !nC && FC.superRank.urgent && (0, vz.subscriptionsSold)()
        })
      }), iC = (0, vF.jsx)(WN, {
        count: cC > 0 ? 1 : 0,
        className: Pz()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: cC > 1
        })
      }), tC = (0, vF.jsx)(WN, {
        count: MC,
        className: "StoreSkeletonBundle"
      });
      return (0, vF.jsxs)(vF.Fragment, {
        children: [(MC > 0 || wC || cC > 0) && (0, vF.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!wC && iC, (MC > 0 || wC) && (0, vF.jsxs)("div", {
            className: Pz()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === MC
            }),
            children: [wC && (0, vF.jsx)(WN, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), wC && cC > 0 && (0, vF.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: iC
            }), MC > 0 && (0, vF.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: tC
            })]
          })]
        }), NC && !nC && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)(pN.e, {
            title: gC("store:rank")
          }), NC]
        }), pC && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)(pN.e, {
            title: gC("store:featured")
          }), (0, vF.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, vF.jsxs)("div", {
              className: Pz()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: nC
              }),
              style: {
                "--featuredCount": kC.length
              },
              children: [nC && NC, (0, vF.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, vF.jsx)(WN, {
                  count: kC.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), yC.length > 0 && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)(pN.e, {
            title: gC("store:bundles")
          }), (0, vF.jsx)("div", {
            className: "StorePackGrid",
            children: (0, vF.jsx)(WN, {
              count: yC.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, vF.jsx)(pN.e, {
          title: gC("store:characters")
        }), (0, vF.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, vF.jsx)(WN, {
            count: vC.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function aN(CC, FC) {
      const zC = CC.packs.filter((CC => void 0 === (0, Qn.f)(CC.pack) && !(0, Qn.l)(CC.pack))),
        IC = CC.packs.filter((CC => void 0 !== (0, Qn.f)(CC.pack))),
        wC = CC.packs.filter((CC => (0, Qn.l)(CC.pack))),
        {
          featured: cC,
          rest: gC
        } = jM ? lM(IC, FC) : {
          featured: [],
          rest: IC
        },
        yC = cC.length > 0;
      return {
        packTiles: zC,
        itemTiles: wC,
        featuredTiles: cC,
        otherCharacterTiles: gC,
        featuredBand: yC,
        rankHalf: yC && null !== CC.superRank && "hyper" === (0, QF.w)(Date.now()).look
      }
    }
    const HN = (0, IC.memo)(RN, ((CC, FC) => FC.hidden));

    function RN(CC) {
      let {
        layout: FC,
        livePack: zC,
        setLivePack: wC,
        mountAtOnce: cC,
        bundleGift: gC,
        superRankTotalDays: yC,
        busy: kC,
        highlightItem: vC,
        onOpen: pC,
        onAct: nC,
        onNeedRecipient: MC,
        dailyDropTile: NC,
        dealBanner: iC,
        rankWearer: tC,
        portrait: JC,
        memberCoresShown: fC
      } = CC;
      const {
        t: UC
      } = (0, GC.D)(), SC = (0, nN.m)(), {
        packTiles: PC,
        itemTiles: WC,
        featuredTiles: VC,
        otherCharacterTiles: aC,
        featuredBand: HC,
        rankHalf: RC
      } = aN(FC, JC);
      (0, IC.useEffect)((() => {
        !sM && (0, eM.f)("store_featured_v1") && (0, eM.g)("store_featured_v1")
      }), []);
      const OC = null === zC,
        bC = null !== FC.superRank && (0, vF.jsx)(OM, {
          state: FC.superRank.state,
          urgent: FC.superRank.urgent,
          daysLeft: FC.superRankDaysLeft,
          totalDays: yC,
          recipientHasSuperRank: FC.recipientHasSuperRank,
          wearer: tC,
          live: OC,
          portrait: JC,
          half: RC,
          busy: kC,
          highlight: "superRank" === vC,
          onOpen: () => {
            pC("superRank")
          },
          onAct: () => {
            nC("superRank")
          },
          onNeedRecipient: MC
        });
      return (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsx)(yM.c, {
          className: "StoreSuperGems",
          gift: gC,
          highlightSku: vC,
          leadingTile: NC,
          afterLeadingTile: iC
        }), bC && !RC && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)(pN.e, {
            title: UC("store:rank")
          }), bC]
        }), HC && (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)(pN.e, {
            title: UC("store:featured")
          }), (0, vF.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, vF.jsxs)("div", {
              className: Pz()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: RC
              }),
              style: {
                "--featuredCount": VC.length
              },
              children: [RC && bC, (0, vF.jsx)(XM, {
                tiles: VC,
                busy: kC,
                highlightItem: vC,
                onOpen: pC,
                onAct: nC,
                onNeedRecipient: MC,
                livePack: zC,
                setLivePack: wC
              })]
            })
          })]
        }), (0, vF.jsxs)(SN, {
          mountAtOnce: cC,
          children: [PC.length > 0 && (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsx)(pN.e, {
              title: UC("store:bundles")
            }), (0, vF.jsx)("div", {
              className: "StorePackGrid",
              children: PC.map((CC => (0, vF.jsx)(gM.c, {
                pack: CC.pack,
                state: CC.state,
                busy: kC,
                onOpen: () => {
                  pC(CC.pack)
                },
                onAct: () => {
                  nC(CC.pack)
                },
                onNeedRecipient: MC
              }, CC.pack)))
            })]
          }), (0, vF.jsxs)(SN, {
            mountAtOnce: cC,
            children: [(0, vF.jsx)(pN.e, {
              title: UC("store:characters")
            }), (0, vF.jsx)(XM, {
              tiles: aC,
              busy: kC,
              highlightItem: vC,
              onOpen: pC,
              onAct: nC,
              onNeedRecipient: MC,
              livePack: zC,
              setLivePack: wC
            }), WC.length > 0 && (0, vF.jsxs)(vF.Fragment, {
              children: [(0, vF.jsx)(pN.e, {
                title: UC("store:premiumItems")
              }), (0, vF.jsx)(XM, {
                tiles: WC,
                busy: kC,
                highlightItem: vC,
                onOpen: pC,
                onAct: nC,
                onNeedRecipient: MC,
                livePack: zC,
                setLivePack: wC
              })]
            }), SC && (0, vF.jsxs)(vF.Fragment, {
              children: [(0, vF.jsx)(pN.e, {
                title: UC("giftCard:storeTileTitle")
              }), (0, vF.jsx)(JN, {})]
            }), fC && (0, vF.jsx)(UN, {})]
          })]
        })]
      })
    }
    var ON = zC(39666),
      bN = zC(5012);

    function xN(CC) {
      let {
        giftName: FC,
        onChooseRecipient: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return FC ? (0, vF.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: IC("store:giftFor", {
          name: FC
        }),
        children: [mn.e, " ", IC("store:giftFor", {
          name: FC
        })]
      }) : (0, vF.jsxs)("div", {
        ...(0, CF.mb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: zC,
        children: [mn.e, " ", IC("store:chooseRecipient")]
      })
    }

    function ZN(CC) {
      return (0, DF.b)(Date.now()) ? (0, vF.jsx)(QN, {
        ...CC
      }) : (0, vF.jsx)(EN, {
        ...CC
      })
    }

    function EN(CC) {
      let {
        state: FC,
        wearer: zC,
        mode: IC,
        giftName: wC,
        busy: cC,
        highlight: gC,
        purchaseError: yC,
        onBack: kC,
        onChooseRecipient: vC,
        onAct: pC
      } = CC;
      const {
        t: nC
      } = (0, GC.D)(), MC = Jz("gift" !== IC);
      return (0, vF.jsx)(SM, {
        tierId: EF.q.id,
        wearer: zC,
        onBack: kC,
        recipient: "gift" === IC && (0, vF.jsx)(xN, {
          giftName: wC,
          onChooseRecipient: vC
        }),
        cta: (0, vF.jsx)(gM.i, {
          state: FC,
          item: "superRank",
          price: (0, QF.z)(Date.now()).price,
          busy: cC,
          highlight: gC,
          onAct: pC,
          onNeedRecipient: vC
        }),
        afterCta: (0, vF.jsxs)(vF.Fragment, {
          children: [MC && (0, vF.jsx)("span", {
            className: "StoreTileNote",
            children: MC.text
          }), (null === MC || void 0 === MC ? void 0 : MC.manageUrl) && (0, vF.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: MC.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: CC => {
              (0, bN.g)(CC, MC.manageUrl)
            },
            children: nC("payments:manageSubscription")
          }), yC && (0, vF.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: nC(yC)
          })]
        })
      })
    }

    function QN(CC) {
      let {
        state: FC,
        daysLeft: zC,
        wearer: wC,
        mode: cC,
        giftName: gC,
        busy: yC,
        highlight: kC,
        purchaseError: vC,
        onBack: pC,
        onChooseRecipient: nC,
        onAct: MC
      } = CC;
      const {
        t: NC
      } = (0, GC.D)(), iC = Date.now(), tC = "gift" !== cC, JC = tC && "subscribed" === FC, fC = tC && !JC && "pending" !== FC && (0, vz.subscriptionsSold)(), [UC, SC] = (0, IC.useState)(!0);
      return (0, vF.jsx)(SM, {
        tierId: EF.f.id,
        wearer: wC,
        onBack: pC,
        recipient: !tC && (0, vF.jsx)(xN, {
          giftName: gC,
          onChooseRecipient: nC
        }),
        cta: (0, vF.jsxs)(vF.Fragment, {
          children: ["recharge" === FC && zC > 0 && (0, vF.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: HM(NC, zC)
          }), fC && (0, vF.jsx)(Uz.e, {
            onOfferedChange: SC,
            prefetch: !0,
            advertisesPass: !0
          }), tC && (0, vF.jsx)(gz, {}), !JC && (0, kM.i)(EF.f.id, iC) && (0, vF.jsx)(gM.i, {
            state: FC,
            item: "superRank",
            price: (0, QF.z)(iC).price,
            busy: yC,
            highlight: kC,
            quiet: fC && UC,
            onAct: MC,
            onNeedRecipient: nC
          })]
        }),
        afterCta: (0, vF.jsxs)(vF.Fragment, {
          children: [(0, vF.jsx)(PM.c, {
            button: "superGems"
          }), vC && (0, vF.jsx)("span", {
            className: "StoreTileNote StoreDetailNote StoreTileNoteError",
            children: NC(vC)
          })]
        })
      })
    }
    var DN = zC(5837);

    function uN(CC, FC, zC) {
      const {
        state: wC,
        view: cC
      } = (0, dI.s)(), [gC, yC] = (0, IC.useState)(!1), [kC, GC] = (0, IC.useState)(!1), [vC, pC] = (0, IC.useState)(null), nC = (0, IC.useRef)(null), MC = (0, IC.useRef)(!1), iC = FC && "ready" === (null === cC || void 0 === cC ? void 0 : cC.kind);
      (0, IC.useEffect)((() => {
        CC ? iC && !MC.current && (MC.current = !0, (0, dI.q)("daily_drop.shown", "tile")) : MC.current = !1
      }), [CC, iC]), (0, IC.useEffect)((() => {
        CC || (PC(), GC(!1))
      }), [CC]);
      const tC = (0, IC.useRef)(!1),
        fC = null !== vC;
      (0, IC.useEffect)((() => {
        CC && !1 === zC ? tC.current ? NC.f.closePage(JC.v.COSMETIC_SHOP) : fC || NC.f.openPage(JC.v.CUSTOMISATION) : tC.current = CC && null === zC
      }), [CC, zC, fC]);
      const UC = (0, IC.useRef)(!1),
        SC = (0, IC.useRef)(CC);

      function PC() {
        null !== nC.current && (nC.current = null, pC(null))
      }
      return SC.current = CC, {
        state: wC,
        view: cC,
        claiming: gC,
        claimFailed: kC,
        reveal: vC,
        open: async function() {
          if (!UC.current) {
            UC.current = !0, yC(!0), GC(!1);
            try {
              const {
                state: CC,
                drop: FC
              } = await (0, dI.c)();
              if (null === CC || null === FC) return;
              if (!SC.current) return;
              (0, dI.q)("daily_drop.open", FC), nC.current = {
                state: CC,
                drop: FC
              }, pC(nC.current)
            } catch (CC) {
              console.error("Failed to claim the Lucky Skin Block", CC), SC.current && GC(!0)
            } finally {
              UC.current = !1, yC(!1)
            }
          }
        },
        closeReveal: PC
      }
    }
    var qN = zC(5502);

    function dN(CC) {
      let {
        state: FC,
        view: zC,
        claiming: wC,
        onOpen: cC
      } = CC;
      const {
        t: gC
      } = (0, GC.D)(), yC = (0, IC.useRef)(null), kC = "ready" === zC.kind;
      return (0, EM.e)(yC, kC), (0, vF.jsxs)(Vz.d, {
        level: 3,
        ref: yC,
        className: Pz()("DailyDropTile", {
          DailyDropTileReady: kC
        }),
        children: [kC && (0, vF.jsx)(Ay.b, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, vF.jsx)("div", {
          className: "DailyDropTileTitle",
          children: gC("dailyDrop:name")
        }), (0, vF.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, vF.jsx)(qN.c, {
            className: "DailyDropTileBlock"
          }), (0, vF.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, vF.jsx)("span", {
              children: gC("dailyDrop:basicItems")
            }), " ", (0, vF.jsx)("span", {
              children: gC("dailyDrop:collected", {
                count: FC.collected.length,
                total: FC.total
              })
            })]
          })]
        }), "ready" === zC.kind && (0, vF.jsx)(CF.q, {
          className: "DailyDropTileOpen",
          onClick: cC,
          loading: wC,
          children: gC("dailyDrop:open")
        }), "waiting" === zC.kind && (0, vF.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: gC("dailyDrop:nextIn", {
            count: zC.hours
          })
        })]
      })
    }
    var hN = zC(3822);
    const TN = Math.PI / 180;

    function BN() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
      const FC = [],
        zC = new Set;
      for (let IC = CC / 2; IC >= 1 && Number.isInteger(IC); IC /= 2)
        for (let wC = 0; wC < CC; wC += IC) zC.has(wC) || (zC.add(wC), FC.push(wC));
      for (let IC = 0; IC < CC; IC++) zC.has(IC) || FC.push(IC);
      return FC
    }

    function XN(CC) {
      return CC / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function mN(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const IC = (CC / (2 * Math.PI / zC) % zC + zC) % zC;
      let wC = null,
        cC = 1 / 0;
      for (let gC = 0; gC < zC; gC++) {
        if (!FC[gC]) continue;
        const CC = Math.abs(gC - IC),
          yC = Math.min(CC, zC - CC);
        yC < cC && (wC = gC, cC = yC)
      }
      return wC
    }

    function LN(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const IC = mN(CC, FC, zC);
      if (null === IC) return CC;
      const wC = XN(IC, zC) - CC;
      return CC + wC - 2 * Math.PI * Math.round(wC / (2 * Math.PI))
    }
    const lN = 32;

    function eN(CC) {
      if (0 === CC.width || 0 === CC.height) return !0;
      const FC = document.createElement("canvas");
      FC.width = lN, FC.height = lN;
      const zC = FC.getContext("2d", {
        willReadFrequently: !0
      });
      if (!zC) return !0;
      zC.drawImage(CC, 0, 0, lN, lN);
      const {
        data: IC
      } = zC.getImageData(0, 0, lN, lN);
      for (let wC = 3; wC < IC.length; wC += 4)
        if (IC[wC] > 0) return !1;
      return !0
    }

    function sN(CC) {
      CC.width = 0, CC.height = 0
    }

    function jN() {
      return "hidden" === document.visibilityState
    }
    async function KN(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (jN() ? new Promise((CC => {
          const FC = () => {
            jN() || (document.removeEventListener("visibilitychange", FC), CC())
          };
          document.addEventListener("visibilitychange", FC)
        })) : Promise.resolve());
        const zC = Math.min(FC(), 1e3);
        if (zC <= 0) return null;
        const IC = await CC.captureFrame(zC);
        if (null !== IC || !jN()) return null !== IC && eN(IC) ? (sN(IC), null) : IC
      }
    }
    async function YN(CC, FC) {
      const zC = performance.now();
      let IC = 0,
        wC = jN() ? zC : null;
      const cC = () => {
          jN() ? wC ??= performance.now() : null !== wC && (IC += performance.now() - wC, wC = null)
        },
        gC = () => {
          const CC = performance.now();
          return 3e3 - (CC - zC - IC - (null === wC ? 0 : CC - wC))
        };
      document.addEventListener("visibilitychange", cC);
      try {
        let zC = await KN(CC);
        for (; null === zC && FC() && gC() > 0;) zC = await KN(CC, gC);
        return zC
      } finally {
        document.removeEventListener("visibilitychange", cC)
      }
    }

    function rN(CC) {
      let {
        cosmetics: FC
      } = CC;
      return (0, vF.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, vF.jsx)(Dp.c, {
          cosmetics: FC
        })
      })
    }

    function AN(CC) {
      let {
        worn: FC,
        Pc: zC,
        Wc: wC,
        prompting: cC,
        className: gC
      } = CC;
      const {
        t: yC
      } = (0, GC.D)(), kC = (0, IC.useRef)(null), [vC, pC] = (0, IC.useState)(null), [nC, MC] = (0, IC.useState)(!1), NC = (0, IC.useMemo)((() => ({
        ...FC,
        [zC]: wC
      })), [FC, zC, wC]), iC = (0, IC.useRef)([]), tC = (0, IC.useRef)(null), JC = (0, IC.useRef)(0), fC = (0, IC.useRef)(null), UC = (0, IC.useRef)(!0), SC = (0, IC.useCallback)((() => {
        const CC = tC.current,
          FC = iC.current,
          zC = mN(JC.current, FC),
          IC = null === zC ? null : FC[zC],
          wC = null === CC || void 0 === CC ? void 0 : CC.getContext("2d");
        CC && IC && wC && (CC.width === IC.width && CC.height === IC.height || (CC.width = IC.width, CC.height = IC.height), wC.clearRect(0, 0, CC.width, CC.height), wC.drawImage(IC, 0, 0))
      }), []);
      async function PC(CC, FC) {
        const zC = performance.now(),
          IC = () => kC.current === CC;
        let wC = 0;
        for (const cC of BN()) {
          if (!IC()) break;
          CC.turnCamera(XN(cC));
          const zC = 0 === cC ? await YN(FC, IC) : await KN(FC);
          if (!IC()) {
            null !== zC && sN(zC);
            break
          }
          if (null !== zC) iC.current[cC] = zC, wC++, 0 === cC && pC("stills");
          else if (0 === cC) break
        }
        wC > 0 && console.info(`Lucky Skin Block's Before: ${wC} stills in ${Math.round(performance.now()-zC)} ms`)
      }
      async function WC() {
        const CC = kC.current;
        if (!CC) return;
        const FC = CC.getDevTools();
        try {
          FC && await PC(CC, FC)
        } catch (cC) {
          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", cC)
        } finally {
          UC.current = !1
        }
        if (kC.current !== CC) return;
        iC.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, dI.q)("daily_drop.before_head", "no_front_still"), pC("head")), null === fC.current && (JC.current = LN(JC.current, iC.current)), CC.turnCamera(JC.current), SC(), CC.updateCosmetic(zC, wC);
        const IC = new Promise((CC => {
          setTimeout(CC, 1e4)
        }));
        await Promise.race([CC.ensureReadyForCapture(zC), IC]).catch((CC => {
          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", CC)
        })), kC.current === CC && MC(!0)
      }

      function VC(CC) {
        var FC, zC;
        (null === (FC = fC.current) || void 0 === FC ? void 0 : FC.pointerId) === CC.pointerId && (fC.current = null, UC.current || (JC.current = LN(JC.current, iC.current), SC(), null === (zC = kC.current) || void 0 === zC || zC.turnCamera(JC.current)))
      }(0, IC.useEffect)((() => {
        "stills" === vC && SC()
      }), [vC, SC]), (0, IC.useEffect)((() => () => {
        for (const CC of iC.current) CC && sN(CC);
        iC.current = []
      }), []);
      const aC = cC,
        HC = aC ? {
          onPointerDown: CC => {
            null === fC.current && (CC.currentTarget.setPointerCapture(CC.pointerId), fC.current = {
              pointerId: CC.pointerId,
              startX: CC.clientX,
              startTurn: JC.current
            })
          },
          onPointerMove: CC => {
            const FC = fC.current;
            var zC;
            null !== FC && FC.pointerId === CC.pointerId && (JC.current = FC.startTurn - (CC.clientX - FC.startX) * TN, SC(), UC.current || null === (zC = kC.current) || void 0 === zC || zC.turnCamera(JC.current))
          },
          onPointerUp: VC,
          onPointerCancel: VC
        } : {};
      return (0, vF.jsxs)("div", {
        className: Pz()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: aC
        }, gC),
        children: [(0, vF.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, vF.jsxs)(Vz.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...HC,
            children: ["stills" === vC && (0, vF.jsx)("canvas", {
              ref: tC,
              className: "DailyDropRevealBeforeStill"
            }), "head" === vC && (0, vF.jsx)(rN, {
              cosmetics: FC
            }), null === vC && (0, vF.jsx)(Wy.f, {
              outfit: FC
            })]
          }), (0, vF.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: yC("dailyDrop:before")
          })]
        }), (0, vF.jsx)(IF.d, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, vF.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, vF.jsxs)(Vz.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, vF.jsx)("div", {
              className: Pz()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: nC
              }),
              children: (0, vF.jsx)(Qp.e, {
                ref: kC,
                loadingCover: !1,
                onReady: () => {
                  var CC, zC;
                  null === (CC = kC.current) || void 0 === CC || CC.resetCamera(), null === (zC = kC.current) || void 0 === zC || zC.setAllCosmetics(FC)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    WC()
                  }))
                }
              })
            }), !nC && (0, vF.jsx)(Wy.f, {
              outfit: NC
            }), (0, vF.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...HC
            })]
          }), (0, vF.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: yC("dailyDrop:after")
          })]
        })]
      })
    }
    const oN = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      Ci = {
        opening: 900,
        shrinking: 700
      };

    function Fi(CC) {
      let {
        drop: FC,
        onClose: zC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)(), {
        userContext: gC
      } = (0, cC.d)(), {
        state: yC,
        view: kC
      } = (0, dI.s)(), [vC, pC] = (0, IC.useState)("closed"), [nC] = (0, IC.useState)((() => ({
        ...gC.getPlayerCosmetics()
      }))), [iC] = (0, IC.useState)((() => (0, dI.g)(FC, nC))), [tC, fC] = (0, IC.useState)(!1), [UC, SC] = (0, IC.useState)(!1), [PC] = (0, IC.useState)((() => null === yC ? Promise.resolve(null) : XI(yC))), [WC, VC] = (0, IC.useState)(null), aC = (0, oz.c)(), {
        gameState: HC
      } = (0, MC.q)(["gameState"]);
      async function RC() {
        (0, dI.q)("daily_drop.equip", FC), fC(!0), SC(!1);
        try {
          await (0, dI.d)(gC, iC.Pc, iC.Wc)
        } catch (CC) {
          return console.error("Failed to equip the Lucky Skin Block's piece", CC), fC(!1), void SC(!0)
        }
        await OC()
      }
      async function OC() {
        const CC = await PC;
        aC.current && (null === CC ? (zC(), eI(yC)) : ((0, hI.h)(), VC(CC), pC("remind")))
      }

      function bC(CC) {
        null !== WC && LI(WC, CC), zC()
      }(0, IC.useEffect)((() => {
        (0, dI.q)("daily_drop.reveal_step", vC)
      }), [vC]), (0, IC.useEffect)((() => {
        const CC = Ci[vC];
        if (void 0 === CC) return;
        const FC = setTimeout((() => {
          pC(oN[vC])
        }), CC);
        return () => {
          clearTimeout(FC)
        }
      }), [vC]);
      const xC = wC(`dailyDrop:kind_${iC.Pc}`),
        ZC = yC && wC("dailyDrop:collected", {
          count: yC.collected.length,
          total: yC.total
        }),
        EC = "revealed" === vC || "shrinking" === vC,
        QC = "equip" !== vC && "remind" !== vC;
      return (0, vF.jsx)(dy.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === vC ? () => {
          bC(!1)
        } : zC,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, vF.jsxs)(Vz.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Pz()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === vC,
            DailyDropRevealShrinking: "shrinking" === vC,
            DailyDropRevealFiguresShown: "shrinking" === vC || "equip" === vC || "remind" === vC
          }),
          children: [(0, vF.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, vF.jsx)(AN, {
              className: "DailyDropRevealStageFigures",
              worn: nC,
              Pc: iC.Pc,
              Wc: iC.Wc,
              prompting: !QC
            }), ("closed" === vC || "opening" === vC) && (0, vF.jsx)(qN.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === vC
            }), EC && (0, vF.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, vF.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,hN.j)(iC.Pc,iC.Wc).previewTex}.png`,
                alt: xC,
                draggable: !1
              })
            })]
          }), QC && (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, vF.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: EC ? xC : wC("dailyDrop:name")
              }), "closed" === vC && (0, vF.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: wC("dailyDrop:tapToOpen")
              }), "revealed" === vC && (0, vF.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: wC("dailyDrop:tapToContinue")
              })]
            }), (0, vF.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-click-sound": "off",
              "data-pad-default-focus": !0,
              "aria-label": wC("closed" === vC ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                pC(oN[vC])
              }
            })]
          }), "equip" === vC && (0, vF.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, vF.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: xC
            }), (0, vF.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: wC("dailyDrop:equipQuestion")
            }), (0, vF.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, vF.jsx)(CF.h, {
                className: "DailyDropRevealButton",
                disabled: tC,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, dI.q)("daily_drop.not_now", FC), OC()
                },
                children: wC("dailyDrop:notNow")
              }), (0, vF.jsx)(CF.h, {
                className: "DailyDropRevealButton",
                loading: tC,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  RC()
                },
                children: wC("dailyDrop:equip")
              })]
            }), UC && (0, vF.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: wC("dailyDrop:equipFailed")
            }), !(0, MC.f)(HC) && (0, vF.jsxs)(Xz.b, {
              disabled: tC,
              onClick: () => {
                var CC;
                (0, dI.q)("daily_drop.customise", FC), CC = iC.Pc, (0, ay.e)(), zw.k.sp(Dy, CC), NC.f.openPage(JC.v.CUSTOMISATION), zC()
              },
              children: [wC("dailyDrop:customise"), " ", (0, vF.jsx)(IF.d, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), ZC && (0, vF.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [ZC, "waiting" === (null === kC || void 0 === kC ? void 0 : kC.kind) && ` \xb7 ${wC("dailyDrop:nextInInline",{count:kC.hours})}`]
            })]
          }), "remind" === vC && (0, vF.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, vF.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: wC("dailyDrop:remindTitle")
            }), (0, vF.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: wC("dailyDrop:remindSubtitle")
            }), (0, vF.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, vF.jsx)(CF.h, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  bC(!1)
                },
                children: wC("dailyDrop:remindNo")
              }), (0, vF.jsx)(CF.q, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  bC(!0)
                },
                children: wC("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var zi = zC(6268);

    function Ii(CC, FC) {
      const {
        t: zC
      } = (0, GC.D)(), IC = gn((0, dI.s)().view), wC = uN(CC, FC, IC), cC = null !== wC.view || null !== wC.reveal;
      return {
        shown: cC || null !== IC ? cC : null,
        tile: wC.state && wC.view && (0, vF.jsx)(dN, {
          state: wC.state,
          view: wC.view,
          claiming: wC.claiming,
          onOpen: wC.open
        }),
        claimFailed: wC.claimFailed && (0, vF.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: zC("dailyDrop:claimFailed")
        }),
        reveal: wC.reveal && (0, vF.jsx)(Fi, {
          drop: wC.reveal.drop,
          onClose: wC.closeReveal
        })
      }
    }

    function wi(CC) {
      let {
        show: FC
      } = CC;
      const zC = Ii(FC, FC);
      return (0, kz.C)(FC && !0 === zC.shown, (0, kz.D)(), (CC => {
        (0, dI.q)("daily_drop.store_only_open", CC)
      })), FC && !1 !== zC.shown ? null === zC.shown ? (0, vF.jsx)(wF.e, {}) : (0, vF.jsx)(oC.e, {
        className: "Store",
        children: (0, vF.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [zC.claimFailed, zC.tile && (0, vF.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [zC.tile, (0, vF.jsx)(zi.c, {})]
          }), zC.reveal]
        })
      }) : null
    }
    var ci = zC(2179),
      gi = zC(6325),
      yi = zC(7639),
      ki = zC(1692);

    function Gi(CC) {
      if (!(0, bM.f)(window.location.pathname)) return void CC();
      let FC = 0;
      const zC = () => {
        FC++, (0, bM.f)(window.location.pathname) && FC < 60 ? requestAnimationFrame(zC) : ((0, bM.f)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(CC))
      };
      requestAnimationFrame(zC)
    }

    function vi(CC) {
      let {
        close: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), [wC, cC] = (0, IC.useState)(!1), gC = (yC = window.location.origin, kC = zC("giftCard:heading"), {
        link: `${yC}${ci.f}`,
        text: kC
      });
      var yC, kC;
      return (0, vF.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, vF.jsx)(ki.c, {
          children: zC("giftCardExitPrompt:title")
        }), (0, vF.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: zC("giftCardExitPrompt:text")
        }), (0, vF.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, vF.jsxs)(CF.q, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, NN.e)(), FC()
            },
            children: [zC("giftCardExitPrompt:view"), " ", (0, vF.jsx)(IF.d, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, vF.jsx)(gi.c, {
            getLink: () => gC.link,
            shareText: gC.text,
            label: CC => CC ? (0, vF.jsxs)(vF.Fragment, {
              children: [(0, vF.jsx)(IF.d, {
                name: "up-from-bracket"
              }), " ", zC("giftCardExitPrompt:share")]
            }) : (0, vF.jsxs)(vF.Fragment, {
              children: [(0, vF.jsx)(IF.d, {
                name: "copy"
              }), " ", zC("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, vF.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, vF.jsx)(yi.c, {
            checked: wC,
            onChange: CC => {
              var FC;
              FC = CC.target.checked, cC(FC), (0, iN.n)(FC)
            }
          }), zC("giftCardExitPrompt:neverAgain")]
        }), (0, vF.jsx)(CF.V, {
          className: "GiftCardExitPromptCancel",
          onClick: FC,
          children: zC("general:cancel")
        })]
      })
    }

    function ni(CC) {
      const FC = (0, nN.m)(),
        zC = (0, IC.useRef)(null);
      (0, IC.useEffect)((() => {
        if (CC) return void(zC.current = (0, iN.e)());
        const IC = zC.current;
        if (null === IC) return;
        zC.current = null;
        const wC = () => {
            var CC, FC;
            return "pause" === (null !== (CC = null === (FC = (0, iC.H)(MC.b.get("menuStack"))) || void 0 === FC ? void 0 : FC.kind) && void 0 !== CC ? CC : "pause")
          },
          cC = () => (0, MC.f)(MC.b.get("gameState")),
          gC = (0, iN.q)(Date.now());
        (0, iN.d)({
          giftCardsInStore: FC,
          menuClosed: wC(),
          inGame: cC(),
          idleVisit: (0, iN.s)(IC) && "giftCardRedeem" !== (0, kz.j)(),
          ...(0, iN.l)(),
          today: gC
        }) && Gi((() => {
          wC() && !cC() && (0, iN.l)().lastShownDay !== gC && ((0, iN.o)(gC), hF.NotificationProvider.showCustomPopup({
            body: CC => (0, vF.jsx)(vi, {
              close: CC
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [CC])
    }
    var Mi = zC(5515),
      Ni = zC(5926),
      ii = zC(40174),
      ti = zC(40180);

    function Ji(CC) {
      let {
        view: FC,
        highlight: zC,
        scrollSignal: wC,
        onScrolledIntoView: cC
      } = CC;
      const {
        t: gC
      } = (0, GC.D)(), {
        purchaseUnderWay: yC,
        notice: kC,
        needsLogin: vC,
        buyPack: pC
      } = (0, ti.d)("banner");
      (0, Mi.$)(FC.arm, "banner");
      const nC = (0, IC.useRef)(null);
      return (0, IC.useEffect)((() => {
        var CC;
        wC > 0 && (null === (CC = nC.current) || void 0 === CC || CC.scrollIntoView({
          block: "nearest"
        }), cC())
      }), [wC]), (0, vF.jsxs)(Vz.d, {
        level: 3,
        size: "medium",
        ref: nC,
        className: "NewPlayerDealBanner",
        children: [(0, vF.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, vF.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: gC("newPlayerDeal:title")
          }), (0, vF.jsx)(ii.b, {
            endsAt: FC.endsAt
          })]
        }), (0, vF.jsx)(ii.e, {
          view: FC,
          needsLogin: vC,
          busy: yC,
          highlight: zC,
          onBuy: CC => {
            pC(FC, CC)
          }
        }), (0, vF.jsx)(Ni.b, {
          notice: kC,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    zC(40177);
    var fi = zC(5523);

    function Ui(CC) {
      let {
        wallet: FC,
        close: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return (0, vF.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, vF.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, vF.jsx)("span", {
            children: IC("newPlayerDeal:giftable")
          }), (0, vF.jsx)(dz.g, {
            amount: (0, TF.getGiftableBalance)(FC)
          }), (0, vF.jsx)("span", {
            children: IC("newPlayerDeal:ungiftable")
          }), (0, vF.jsx)(dz.g, {
            amount: FC.ungiftable
          })]
        }), (0, vF.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: IC("newPlayerDeal:ungiftableWhy")
        }), (0, vF.jsx)(CF.q, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: zC,
          children: IC("general:ok")
        })]
      })
    }

    function Si(CC) {
      hF.NotificationProvider.showCustomPopup({
        body: FC => (0, vF.jsx)(Ui, {
          wallet: CC,
          close: FC
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    async function Pi(CC) {
      var FC;
      if ("gift" === (null === (FC = (0, fi.l)()) || void 0 === FC ? void 0 : FC.show)) return void Si(fi.e);
      const zC = await (0, TF.getPremiumCurrencyWallet)();
      null !== zC && zC.ungiftable > 0 && CC() && Si(zC)
    }
    const Wi = {
        kind: "board"
      },
      Vi = {
        display: "none"
      };
    let ai = !1;

    function Hi(CC) {
      return "superRank" === CC.kind ? "superRank" : "pack" === CC.kind ? CC.pack : null
    }

    function Ri(CC) {
      let {
        show: FC,
        onHomepage: zC,
        onPackPage: wC
      } = CC;
      const {
        userContext: gC
      } = (0, cC.d)(), yC = (0, NC.h)();
      An(FC && yC && zC, wC), (0, IC.useEffect)((() => {
        yC && (0, ON.prefetchStoreOffers)(zC)
      }), [yC, zC]), (0, IC.useEffect)((() => {
        yC && !FC && zC && (0, CM.x)()
      }), [yC, FC, zC]);
      const kC = Date.now(),
        GC = (0, mn.u)({
          superRankDaysLeft: (0, mn.w)(gC.superRankInfo, (0, QF.z)(kC).product.tierId, kC),
          openedThisSession: ai || FC,
          seenNewItems: (0, kz.k)()
        });
      return (0, IC.useEffect)((() => {
        (0, kz.x)(GC)
      }), [GC]), null
    }(0, kz.w)(ON.prefetchStoreOffers);
    const Oi = (0, IC.memo)((function(CC) {
      var FC, zC;
      let {
        show: wC
      } = CC;
      const {
        t: gC
      } = (0, GC.D)(), {
        userContext: yC
      } = (0, cC.d)(), kC = (0, vz.usePurchasesAllowed)(), vC = yC !== NF.NULL_USER_CONTEXT, pC = (0, Ln.m)(yC, wC), [nC, NC] = (0, En.d)(), {
        pageTabs: iC
      } = (0, IC.useContext)(AC.g), {
        page: tC,
        urlMode: JC,
        goTo: fC
      } = (0, en.e)(), UC = Hi(tC), {
        gameState: SC
      } = (0, MC.q)(["gameState"]), PC = "landingPage" === SC;
      (0, Cz.j)(wC), ni(wC);
      const WC = (0, nN.m)(),
        [VC, aC] = (0, IC.useState)(0),
        HC = (0, IC.useRef)(0),
        [RC, OC] = (0, IC.useState)(null),
        [bC, xC] = (0, IC.useState)(null),
        [ZC, EC] = (0, IC.useState)(null),
        [QC, DC] = (0, IC.useState)(null),
        [uC, qC] = (0, IC.useState)(0),
        hC = (0, IC.useRef)(null),
        TC = (0, IC.useRef)(null),
        [BC, XC] = (0, IC.useState)(!1),
        mC = (0, IC.useRef)(null),
        LC = (0, IC.useRef)(null),
        lC = (0, IC.useRef)(null),
        eC = (0, IC.useRef)(null),
        sC = (0, IC.useRef)(!1),
        jC = (0, IC.useRef)(0);
      (0, IC.useEffect)((() => () => {
        jC.current++
      }), [wC, tC.kind]);
      const KC = (0, kz.D)(),
        YC = (0, IC.useRef)(0);

      function rC() {
        aC((CC => CC + 1))
      }(0, IC.useEffect)((() => {
        if (wC) {
          if (ai = !0, (0, kz.n)(), KC && KC.seq !== YC.current) {
            var CC;
            YC.current = KC.seq, "loginResume" !== KC.source && (0, kz.z)();
            const FC = (0, kz.b)(KC);
            JC || fC(FC), DC(null !== (CC = KC.highlight) && void 0 !== CC ? CC : null);
            const zC = "newPlayerDeal" === KC.source || "loginResume" === KC.source && void 0 !== KC.highlight && (0, Mi.g)(yC).includes(KC.highlight);
            qC((CC => zC ? CC + 1 : 0)), xC(null), "gift" === KC.mode && KC.giftRecipientName ? pC.choose(KC.giftRecipientName, "prefilled") : pC.clear(), "gift" !== KC.mode || KC.giftRecipientName || rC()
          }
        } else qC(0)
      }), [wC, KC]), (0, kz.C)(wC, KC, (CC => {
        (0, dC.reportAnalyticsClick)({
          id: "store.open",
          value: CC
        })
      }));
      const CF = (0, Mi.Z)(),
        FF = null !== QC && null === CF && null === (0, Mi.k)((0, Mi.d)(yC)) && (0, Mi.g)(yC).includes(QC);
      (0, IC.useEffect)((() => {
        if (!QC) return;
        const CC = setTimeout((() => {
          DC(null)
        }), FF ? 15e3 : 4e3);
        return () => {
          clearTimeout(CC)
        }
      }), [QC, FF]), (0, IC.useLayoutEffect)((() => {
        if (!wC) return lC.current = null, void(eC.current = null);
        var CC, FC;
        if (UC) return lC.current = UC, void(null === (CC = TC.current) || void 0 === CC || null === (FC = CC.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === FC || FC.focus());
        const zC = hC.current;
        if (zC && lC.current) {
          const CC = eC.current;
          null !== CC && (zC.scrollTop = CC);
          const FC = zC.querySelector(`[data-store-item="${lC.current}"]`);
          if (FC) {
            const IC = FC.getBoundingClientRect(),
              wC = zC.getBoundingClientRect();
            FC.focus({
              preventScroll: null !== CC && IC.bottom > wC.top && IC.top < wC.bottom
            })
          }
          lC.current = null
        }
      }), [UC, wC]), (0, IC.useEffect)((() => {
        xC(null), dn.f.set(null)
      }), [pC.query, UC]), (0, IC.useEffect)((() => {
        if (!ZC) return;
        const CC = setTimeout((() => {
          EC(null)
        }), 8e3);
        return () => {
          clearTimeout(CC)
        }
      }), [ZC]);
      const zF = yC.superRankInfo,
        IF = yC.getOwnedCosmeticPacks(),
        wF = (0, mn.q)(pC.query),
        cF = (0, mn.g)({
          mode: wF,
          playerKnown: vC,
          superRankInfo: zF,
          soldTierId: (0, QF.z)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: IF,
          packs: Qn.q,
          recipient: pC.recipient
        }),
        gF = yC.isLoggedIn();
      (0, IC.useEffect)((() => {
        if (!gF || !wC) return;
        const CC = (0, Mi.g)(yC),
          FC = (0, kz.z)((FC => !0 !== FC.newPlayerDeal && !CC.includes(FC.item))),
          zC = FC && (0, mn.o)(FC, Qn.q);
        FC && zC && ((0, dC.reportAnalyticsClick)({
          id: "store.login_resume",
          value: FC.item
        }), (0, kz.o)(zC))
      }), [gF, wC]);
      const yF = wC && "gift" === wF,
        kF = (0, IC.useRef)(yF);
      kF.current = yF;
      const GF = "none" !== pC.recipient.status,
        pF = (0, IC.useRef)(!1);
      (0, IC.useEffect)((() => {
        yF ? GF && !pF.current && (pF.current = !0, Pi((() => kF.current))) : pF.current = !1
      }), [yF, GF]);
      const nF = "self" === wF,
        MF = Ii(wC, wC && nF && "board" === tC.kind),
        iF = (0, vF.jsx)(Ri, {
          show: wC,
          onHomepage: PC,
          onPackPage: "pack" === tC.kind
        });
      if (!wC || !kC) return BC && XC(!1), (0, vF.jsx)(vF.Fragment, {
        children: iF
      });
      const tF = NC > nC,
        fF = tF && nC <= 700,
        UF = !fF && NC <= 420,
        SF = "gift" === wF ? (0, mn.n)(pC.recipient) : null,
        PF = null !== RC,
        WF = "gift" === wF ? {
          name: SF,
          cosmetics: pC.recipientCosmetics,
          gift: !0
        } : {
          name: vC && yC.getPlayerName() || null,
          cosmetics: yC.getPlayerCosmetics(),
          gift: !1
        };

      function VF(CC, FC) {
        (0, dC.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${FC?"gift":"self"}:${CC}`
        }), FC && (pC.recordGift(FC.name, CC), aF(FC))
      }

      function aF(CC) {
        (0, Ln.i)({
          name: CC.name,
          cosmetics: CC.cosmetics
        }), fC(Wi), EC((FC => {
          var zC;
          return {
            name: CC.name,
            seq: (null !== (zC = null === FC || void 0 === FC ? void 0 : FC.seq) && void 0 !== zC ? zC : 0) + 1
          }
        }))
      }
      async function HF(CC) {
        var FC, zC;
        if (sC.current) return;
        xC(null), DC(null);
        const IC = "gift" === wF ? {
          name: (0, mn.n)(pC.recipient),
          cosmetics: pC.recipientCosmetics
        } : null;
        if (IC && !IC.name) return void rC();
        const wC = "superRank" === CC ? (0, QF.z)(Date.now()).id : (0, Dn.e)(CC),
          cC = (0, kz.j)();
        sC.current = !0;
        const gC = "superRank" !== CC || (0, qn.c)();
        if (!0 !== gC) {
          OC(CC);
          const FC = jC.current,
            zC = await gC;
          if (OC(null), jC.current !== FC) return void(sC.current = !1);
          if (!zC.stands) return sC.current = !1, void(0, dn.b)("superGems", zC.says)
        }
        const yC = await (0, Bn.g)(wC, null !== (FC = null === IC || void 0 === IC ? void 0 : IC.name) && void 0 !== FC ? FC : null, JF.e, cC);
        if (sC.current = !1, !yC) return;
        OC(CC);
        const kC = await TF.premiumCurrencyWalletStore.purchase(wC, null !== (zC = null === IC || void 0 === IC ? void 0 : IC.name) && void 0 !== zC ? zC : null, yC, cC);
        if (OC(null), kC) return kC === un.c.rankTierNotSold && (0, Cz.e)(wC), void xC(kC);
        VF(CC, IC), IC ? (0, Xn.i)(yC) : (0, DN.b)(wC)
      }
      const RF = Pz()("Store", {
        StoreGift: "gift" === wF,
        StorePortrait: fF,
        StoreCompact: UF
      });
      let OF = null;
      if ("pack" === tC.kind) {
        const CC = tC.pack,
          FC = cF.packs.find((FC => FC.pack === CC)),
          zC = "error" === pC.recipient.status ? pC.recipient.error : null,
          IC = null !== bC && void 0 !== bC ? bC : zC;
        OF = (0, vF.jsx)(oC.e, {
          ref: TC,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, vF.jsx)(Tn.e, {
            pack: CC,
            onBack: () => {
              fC(Wi)
            },
            onPurchased: () => {
              VF(CC, null)
            },
            giftCta: FC && (0, vF.jsx)(gM.i, {
              state: "gift" === wF ? FC.state : "needsRecipient",
              item: CC,
              price: (bF = CC, "superRank" === bF ? (0, QF.z)(Date.now()).price : (0, Dn.i)(bF)),
              busy: PF,
              onAct: () => {
                HF(CC)
              },
              onNeedRecipient: () => {
                mC.current ? mC.current.focus() : LC.current ? LC.current.open() : (fC(Wi), rC())
              },
              highlight: QC === CC
            }),
            giftNote: IC && gC(IC),
            recipientInput: (0, vF.jsx)(cM, {
              giftRecipient: pC,
              selfName: vC ? yC.getPlayerName() : "",
              inputRef: mC,
              pickerRef: LC
            }),
            onBuyForYourself: pC.clear,
            ownedPacks: IF,
            startAsGift: "gift" === wF,
            highlightCta: QC === CC
          }, CC)
        })
      }
      var bF;
      "superRank" === tC.kind && null !== cF.superRank && (OF = (0, vF.jsx)(oC.e, {
        ref: TC,
        className: Pz()(RF, "StoreDetailView"),
        clearFoot: !0,
        children: (0, vF.jsx)(ZN, {
          state: cF.superRank.state,
          daysLeft: cF.superRankDaysLeft,
          wearer: WF,
          mode: wF,
          giftName: SF,
          busy: PF,
          highlight: "superRank" === QC,
          purchaseError: bC,
          onBack: () => {
            fC(Wi)
          },
          onChooseRecipient: () => {
            fC(Wi), rC()
          },
          onAct: () => {
            HF("superRank")
          }
        })
      }));
      const xF = null === OF;
      if (xF && !BC && XC(!0), !xF && !BC) return (0, vF.jsxs)(vF.Fragment, {
        children: [iF, OF]
      });
      const ZF = (0, vF.jsx)(FM.e, {
        selfName: vC ? yC.getPlayerName() : "",
        giftRecipient: pC,
        suggestionsVersion: null !== (FC = null === ZC || void 0 === ZC ? void 0 : ZC.seq) && void 0 !== FC ? FC : 0,
        pulseSignal: xF ? VC : 0,
        focusedSignalRef: HC,
        disabled: PF || !vC,
        self: WC ? "menu" : "radio",
        onAskForName: rC
      });
      return (0, vF.jsxs)(vF.Fragment, {
        children: [iF, OF, (0, vF.jsx)(oC.e, {
          className: RF,
          style: xF ? void 0 : Vi,
          children: (0, vF.jsxs)("div", {
            ref: hC,
            className: "StoreScroller",
            onScroll: CC => {
              xF && (eC.current = CC.currentTarget.scrollTop)
            },
            children: [(tF || iC) && ZF, !tF && !iC && xF && (0, vF.jsx)(AC.f, {
              children: (0, vF.jsx)("div", {
                className: Pz()("StoreBarControls", {
                  StoreCompact: UF
                }),
                children: ZF
              })
            }), ZC && (0, vF.jsxs)(Vz.d, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              "data-click-sound": "on",
              onClick: () => {
                EC(null)
              },
              children: [(0, vF.jsx)(hn.e, {
                showSignal: ZC.seq
              }), mn.e, " ", gC("store:giftSent", {
                name: ZC.name
              })]
            }, ZC.seq), !ZC && bC && (0, vF.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: gC(bC)
            }), nF && MF.claimFailed, (0, vF.jsx)(PN, {
              layout: cF,
              hidden: !xF,
              mountAtOnce: null !== lC.current,
              bundleGift: "gift" === wF ? {
                recipientName: SF,
                lookingUp: "pending" === pC.recipient.status,
                busy: PF,
                onNeedRecipient: rC,
                onSent: CC => {
                  (0, dC.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), aF({
                    name: CC,
                    cosmetics: pC.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, mn.x)(zF),
              busy: PF,
              highlightItem: QC,
              onOpen: function(CC) {
                (0, dC.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: CC
                }), fC((0, kz.f)(CC))
              },
              onAct: HF,
              onNeedRecipient: rC,
              dailyDropTile: nF && MF.tile,
              rankWearer: WF,
              portrait: fF,
              memberCoresShown: "self" === wF && PC,
              dealPackCount: null !== (zC = null === CF || void 0 === CF ? void 0 : CF.packs.length) && void 0 !== zC ? zC : 0,
              dealBanner: "self" === wF && null !== CF && (0, vF.jsx)(Ji, {
                view: CF,
                highlight: QC,
                scrollSignal: uC,
                onScrolledIntoView: () => {
                  qC(0)
                }
              })
            }), MF.reveal]
          })
        })]
      })
    }));
    var bi = zC(13749),
      xi = zC(6486),
      Zi = zC(7287),
      Ei = zC(6712);

    function Qi(CC) {
      const {
        userContext: FC
      } = (0, cC.d)(), zC = qp("menuAdForRanks", FC !== NF.NULL_USER_CONTEXT ? (0, Zi.f)(FC.getPlayerRanks()) : null, !0), IC = !(0, kC.isMobileApp)() && (0, Ei.q)() && zC;
      return {
        shown: hp(CC, IC) && CC,
        mountsAd: IC
      }
    }
    var Di = zC(3327),
      ui = zC(3894),
      qi = zC(1889),
      di = zC(6307),
      Ti = zC(4071),
      Bi = zC(4058);

    function Xi(CC) {
      let {
        children: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)();
      return (0, vF.jsxs)(Ti.c, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, vF.jsx)(Bi.e, {
          label: (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsx)(IF.d, {
              name: "user-group"
            }), " ", zC("socialBar:party")]
          })
        }), (0, vF.jsx)(di.b, {}), FC]
      })
    }
    var mi = zC(6385),
      Li = zC(4046),
      li = zC(6395),
      ei = zC(4063),
      si = zC(4032),
      ji = zC(3473),
      Ki = zC(5033),
      Yi = zC(3266),
      ri = zC(3382),
      Ai = zC(2821),
      oi = zC(6380),
      Ct = zC(6378),
      Ft = zC(4098),
      zt = zC(1354),
      It = zC(4028),
      wt = zC(4090),
      ct = zC(4022);

    function gt() {
      var CC;
      const {
        t: FC
      } = (0, GC.D)(), zC = (0, bF.f)(), {
        conversations: IC = [],
        canStart: wC = !1
      } = null !== (CC = (0, It.i)()) && void 0 !== CC ? CC : {};
      if (0 === IC.length && !wC || null !== zC) return null;
      const cC = IC.filter((CC => {
        let {
          isUnread: FC
        } = CC;
        return FC
      })).length;
      return (0, vF.jsxs)(Ti.c, {
        className: "SocialMenuBox SocialMenuMessages",
        children: [(0, vF.jsx)(Bi.e, {
          label: (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsx)(IF.d, {
              name: "comment-dots"
            }), " ", FC("conversation:messages")]
          }),
          meta: cC > 0 ? (0, vF.jsx)(Bi.d, {
            count: cC
          }) : void 0
        }), IC.slice(0, 3).map((CC => (0, vF.jsx)(wt.d, {
          conversation: CC,
          analyticsValue: "social_menu",
          onClick: () => {
            (0, ct.b)({
              kind: "conversation",
              id: CC.id
            })
          }
        }, CC.id))), (0, vF.jsx)(CF.bb, {
          className: "SmallTextLight",
          onClick: () => {
            (0, ct.b)({
              kind: "list"
            })
          },
          children: FC("conversation:openMessages")
        })]
      })
    }

    function yt(CC) {
      Mz.b.removeFriendFromState(CC)
    }

    function kt(CC) {
      let {
        friends: FC,
        loading: zC,
        followsLeader: IC,
        showHiddenLocationWarning: wC
      } = CC;
      const {
        t: gC
      } = (0, GC.D)(), {
        userContext: yC
      } = (0, cC.d)();
      return (0, vF.jsxs)(Ti.c, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, vF.jsx)(Bi.e, {
          label: (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsx)(IF.d, {
              name: Ai.c
            }), " ", gC("socialBar:friends")]
          }),
          meta: (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsx)(Bi.d, {
              count: FC.length
            }), FC.length >= (0, qF.d)(yC.getPlayerRanks()) && (0, vF.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: gC("socialBar:limitReached")
            })]
          })
        }), wC && (0, vF.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, vF.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, vF.jsx)(IF.d, {
              name: "info-circle"
            })
          }), (0, vF.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: gC("socialBar:locationIsHidden")
          })]
        }), zC && (0, vF.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, vF.jsx)(gF.b, {})
        }), !zC && 0 === FC.length && (0, vF.jsx)(ei.e, {
          icon: "user-plus",
          children: gC("socialBar:noFriends")
        }), !zC && FC.length > 0 && (0, vF.jsx)("div", {
          className: "PlayerRows",
          children: (0, vF.jsx)(jk.b, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [FC],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: FC.map(((CC, zC) => (0, vF.jsx)(Li.f, {
              playerSocialPreview: CC,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: yt,
              zIndex: FC.length - zC,
              children: (0, vF.jsx)(Li.e, {
                friend: CC,
                followsLeader: IC,
                analyticsSurface: "social_menu"
              })
            }, `${CC.name}_${CC.isError}`)))
          })
        })]
      })
    }
    var Gt = zC(6369);

    function vt(CC) {
      let {
        show: FC
      } = CC;
      return FC ? (0, vF.jsx)(pt, {}) : null
    }

    function pt() {
      const {
        t: CC
      } = (0, GC.D)(), {
        followsLeader: FC,
        partyInformation: zC
      } = (0, Di.k)(), {
        loading: wC,
        friends: cC,
        requests: gC,
        invites: yC,
        sameNetwork: kC
      } = (0, Mz.h)(), {
        hideSocialLocationFrom: vC
      } = (0, MC.q)(["hideSocialLocationFrom"]), pC = zt.j && (0, qF.n)(vC), [nC, NC] = (0, IC.useState)(Ft.m);
      (0, IC.useEffect)((() => {
        (0, Ft.d)()
      }), []);
      const iC = (0, ui.e)(),
        tC = gC.map((CC => CC.name)),
        {
          state: JC,
          recentRequesters: fC
        } = (0, ji.i)(),
        UC = new Map([...("loaded" === JC.status ? JC.recentPlayers : []).map((CC => [CC.preview.name, CC])), ...fC.map((CC => [CC.name, CC]))]);
      return (0, vF.jsx)(oC.e, {
        children: (0, vF.jsx)("div", {
          className: "SocialMenu",
          ref: iC,
          children: (0, vF.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, vF.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, vF.jsx)(Xi, {
                children: !(0, Gt.d)() && (0, vF.jsx)(mi.d, {
                  title: CC("socialBar:inviteFriendsToParty"),
                  players: (0, mi.f)(cC, zC),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, vF.jsxs)(Ti.c, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, vF.jsx)(Bi.e, {
                  label: (0, vF.jsxs)(vF.Fragment, {
                    children: [(0, vF.jsx)(IF.d, {
                      name: "user-plus"
                    }), " ", CC("socialBar:addFriend")]
                  })
                }), (0, vF.jsx)(Ct.c, {
                  analyticsValue: "social_menu"
                }), (0, vF.jsx)(oi.d, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), (0, vF.jsx)(gt, {}), yC.length > 0 && (0, vF.jsxs)(Ti.c, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, vF.jsx)(Bi.e, {
                  label: (0, vF.jsxs)(vF.Fragment, {
                    children: [(0, vF.jsx)(IF.d, {
                      name: "bell"
                    }), " ", CC("socialBar:invites")]
                  }),
                  meta: (0, vF.jsx)(Bi.d, {
                    count: yC.length
                  })
                }), yC.map((FC => (0, vF.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, vF.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, vF.jsx)(Ki.c, {
                      invite: FC
                    })
                  }), (0, vF.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, vF.jsx)(Ki.g, {
                      invite: FC
                    })
                  }), (0, vF.jsx)(CF.q, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, Yi.c)(FC)
                    },
                    analyticsClick: (0, Yi.g)(FC, !0, "social_menu"),
                    children: "playRequest" === FC.destination.kind ? CC("general:accept") : CC("general:join")
                  }), (0, vF.jsx)(qi.g, {
                    tooltipInner: (0, vF.jsx)(vF.Fragment, {
                      children: CC("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, vF.jsx)(CF.k, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === nC || void 0 === nC ? void 0 : nC.kind) && nC.inviteId === FC.id,
                      onClick: () => {
                        Mz.b.declineInvite(FC.id)
                      },
                      analyticsClick: (0, Yi.g)(FC, !1, "social_menu"),
                      children: (0, vF.jsx)(IF.d, {
                        name: "xmark"
                      })
                    })
                  })]
                }, FC.id)))]
              }), (0, vF.jsxs)(Ti.c, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, vF.jsx)(Bi.e, {
                  label: (0, vF.jsxs)(vF.Fragment, {
                    children: [(0, vF.jsx)(IF.d, {
                      name: Ai.g
                    }), " ", CC("socialBar:requests")]
                  }),
                  meta: (0, vF.jsxs)(vF.Fragment, {
                    children: [(0, vF.jsx)(Bi.d, {
                      count: gC.length
                    }), gC.length === qF.t && (0, vF.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: CC("socialBar:limitReached")
                    })]
                  })
                }), wC && (0, vF.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, vF.jsx)(gF.b, {})
                }), !wC && 0 === gC.length && (0, vF.jsx)(ei.e, {
                  icon: "user-check",
                  children: CC("socialBar:noFriendRequests")
                }), !wC && gC.length > 0 && (0, vF.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, vF.jsx)(jk.b, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [gC],
                    children: gC.map(((FC, zC) => {
                      const IC = UC.get(FC.name);
                      return (0, vF.jsxs)(Li.f, {
                        playerSocialPreview: FC,
                        zIndex: gC.length - zC,
                        padDefaultFocus: (0, Ft.k)(nC, FC.name, zC),
                        status: IC && (0, vF.jsx)(si.c, {
                          gameNameWithVariation: IC.gameNameWithVariation,
                          isPrivateLobby: IC.isPrivateLobby
                        }),
                        children: [(0, vF.jsx)(qi.g, {
                          tooltipInner: (0, vF.jsx)(vF.Fragment, {
                            children: CC("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, vF.jsx)(CF.h, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              NC((0, Ft.g)(tC, zC)), (0, ri.d)(FC.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, vF.jsx)(IF.d, {
                              name: "check"
                            })
                          })
                        }), (0, vF.jsx)(qi.g, {
                          tooltipInner: (0, vF.jsx)(vF.Fragment, {
                            children: CC("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, vF.jsx)(CF.k, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              NC((0, Ft.g)(tC, zC)), (0, ri.d)(FC.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, vF.jsx)(IF.d, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${FC.name}_${FC.isError}`)
                    }))
                  })
                })]
              }), (0, vF.jsx)(si.i, {}), zt.j && !wC && kC.length > 0 && (0, vF.jsxs)(Ti.c, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, vF.jsx)(Bi.e, {
                  label: (0, vF.jsxs)(vF.Fragment, {
                    children: [(0, vF.jsx)(IF.d, {
                      name: "wifi"
                    }), " ", CC("socialBar:sameNetwork")]
                  }),
                  meta: (0, vF.jsx)(Bi.d, {
                    count: kC.length
                  })
                }), (0, vF.jsx)(li.e, {
                  players: kC,
                  friends: cC,
                  followsLeader: FC
                })]
              })]
            }), (0, vF.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, vF.jsx)(kt, {
                friends: cC,
                loading: wC,
                followsLeader: FC,
                showHiddenLocationWarning: pC
              })
            })]
          })
        })
      })
    }
    var nt = zC(5453),
      Mt = zC(4107),
      Nt = zC(5410),
      it = zC(2141),
      tt = zC(5401);
    let Jt = null,
      ft = 0;

    function Ut(CC) {
      var FC;
      let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const IC = (0, tt.y)(zC),
        wC = (0, it.m)(IC);
      if (null === wC) return null;
      if ((null === (FC = Jt) || void 0 === FC ? void 0 : FC.config) !== wC || Jt.state.hasHyperRank !== CC || ft !== (0, tt.e)()) {
        ft = (0, tt.e)();
        const FC = {
          seasonId: wC.seasonId,
          seasonNumber: wC.seasonNumber,
          xp: 0,
          endsInMs: wC.endsAtMs - IC,
          claimEndsInMs: wC.endsAtMs + wC.claimGraceMs - IC,
          hasHyperRank: CC,
          claimedFree: [],
          claimedHyper: [],
          xpBoost: null
        };
        Jt = {
          ...(0, Nt.d)(wC, FC, zC),
          claimable: [],
          placeholder: !0
        }
      }
      return Jt
    }
    var St = zC(40189),
      Pt = zC(1289),
      Wt = zC(6068);

    function Vt(CC) {
      let {
        count: FC,
        claiming: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return 0 === FC ? null : (0, vF.jsx)(CF.q, {
        className: "SeasonPassClaimAllButton",
        loading: zC,
        onClick: () => {
          Zy.c.claimAll().catch((CC => {
            console.error("Failed to claim all season pass rewards", CC)
          }))
        },
        children: IC("seasonPass:claimAll", {
          count: FC
        })
      })
    }

    function Ht(CC) {
      let {
        view: FC,
        claiming: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), {
        userContext: wC
      } = (0, cC.d)(), {
        config: gC,
        state: yC,
        tier: kC,
        xpIntoTier: vC,
        xpForNextTier: pC,
        placeholder: nC
      } = FC, MC = Date.now(), NC = (0, Nt.r)(FC, MC), iC = kC >= gC.tierCount, tC = !nC && NC && !iC && pC > 0, JC = pC > 0 && !iC ? Math.min(100, vC / pC * 100) : 100, fC = (0, Nt.i)(FC, MC);
      return (0, vF.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, vF.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, vF.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, vF.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: IC("seasonPass:titleSeason", {
                season: (0, ZM.P)(IC, yC.seasonId)
              })
            }), (0, vF.jsx)(qi.c, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, vF.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, vF.jsx)("li", {
                  children: IC("seasonPass:infoEarnXp", {
                    xp: St.e
                  })
                }), (0, vF.jsx)("li", {
                  children: IC("seasonPass:infoTiers", {
                    xp: gC.xpPerTier,
                    tiers: gC.tierCount
                  })
                }), (0, vF.jsx)("li", {
                  children: IC("seasonPass:infoTracks")
                }), (0, vF.jsx)("li", {
                  children: IC("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, vF.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, vF.jsx)(IF.d, {
              name: "hourglass"
            }), " ", NC ? IC("seasonPass:endsIn", {
              time: (0, Wt.e)((FC.endsAtMs - MC) / 6e4)
            }) : (0, ZM.d)(FC.claimEndsAtMs, IC, MC)]
          })]
        }), (0, vF.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, vF.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, vF.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: IC("seasonPass:tier"),
              "aria-label": nC ? void 0 : `${IC("seasonPass:tier")} ${kC}`,
              children: !nC && kC
            }), (0, vF.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": nC ? void 0 : Math.round(JC),
              "aria-busy": nC,
              children: [(0, vF.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${JC}%`
                }
              }), (0, vF.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!nC && iC && IC("seasonPass:passComplete"), tC && IC("seasonPass:xpProgress", {
                  xp: vC,
                  xpForNextTier: pC
                })]
              })]
            }), tC && (0, vF.jsxs)(vF.Fragment, {
              children: [(0, vF.jsx)(IF.d, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, vF.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: kC + 1
              })]
            })]
          }), (0, vF.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [NC && !iC && fC && (0, vF.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, vF.jsx)(IF.d, {
                name: "angles-up"
              }), " ", IC("seasonPass:xpBoostActive", {
                multiplier: fC.multiplier,
                time: (0, Wt.e)(Math.ceil((fC.endsAtMs - MC) / 6e4))
              })]
            }), NC && !iC && !fC && (0, vF.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: IC("seasonPass:playToEarn")
            }), wC.type === Pt.e.ANONYMOUS && (0, vF.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: IC("seasonPass:logInToKeep")
            })]
          })]
        }), (0, vF.jsx)(Vt, {
          count: FC.claimable.length,
          claiming: zC
        })]
      })
    }
    var Rt = zC(6091),
      Ot = zC(5919),
      bt = zC(40193),
      xt = zC(40203),
      Zt = zC(40199);

    function Et(CC) {
      let {
        view: FC
      } = CC;
      const {
        t: zC,
        selectedLanguage: wC
      } = (0, GC.D)(), {
        config: cC,
        state: gC
      } = FC, yC = cC.tierCount, kC = (0, Nt.r)(FC) ? (0, nt.i)(cC, gC.xp, yC) : null, [vC, pC] = (0, IC.useState)(null), nC = (0, IC.useRef)(!0);
      if ((0, IC.useEffect)((() => (nC.current = !0, () => {
          nC.current = !1
        })), []), null === kC && null === vC) return null;
      const MC = async CC => {
        const FC = (0, nt.h)(cC, {
          tier: yC,
          track: gC.hasHyperRank ? "hyper" : "free"
        });
        if (!await (0, Zt.e)(zC, wC.code, FC, yC, CC)) return;
        pC(CC);
        const IC = await (0, Zt.g)(yC, CC);
        nC.current && pC(null), null !== IC && TI.f.showMessage({
          translationKey: IC
        })
      };
      return (0, vF.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, vF.jsx)(qi.g, {
          tooltipInner: (0, vF.jsx)("div", {
            className: "CircleInfoTooltip",
            children: zC(gC.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, vF.jsx)(CF.q, {
            loading: null !== vC,
            onClick: () => {
              null !== kC && null === vC && MC(kC)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${yC}:${kC}`
            },
            children: (0, vF.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [zC("seasonPass:unlockAll"), (0, vF.jsx)("span", {
                children: "\xb7"
              }), (0, vF.jsx)(dz.g, {
                amount: null !== kC && void 0 !== kC ? kC : vC
              })]
            })
          })
        })
      })
    }
    var Qt = zC(40207),
      Dt = zC(6150),
      ut = zC(39817),
      qt = zC(7974);
    const dt = {
      display: "none"
    };

    function ht(CC) {
      const [FC, zC] = (0, IC.useState)({
        show: CC,
        key: 0,
        hiddenKeys: []
      });
      FC.show !== CC && zC(CC ? {
        ...FC,
        show: CC
      } : {
        show: CC,
        key: FC.key + 1,
        hiddenKeys: [...FC.hiddenKeys, FC.key]
      });
      const wC = FC.hiddenKeys.length > 0;
      return (0, IC.useEffect)((() => {
        if (wC) return (0, np.g)((() => {
          zC((CC => ({
            ...CC,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [wC]), CC ? {
        keys: [...FC.hiddenKeys, FC.key],
        shownKey: FC.key
      } : {
        keys: FC.hiddenKeys,
        shownKey: null
      }
    }
    const Tt = {
        left: 1,
        right: 1
      },
      Bt = {
        left: 0,
        right: 0
      };

    function Xt(CC, FC, zC, IC, wC) {
      const cC = Math.max(0, Math.min(1, wC));
      if (CC < FC) return Tt;
      const gC = IC && FC < zC;
      return CC === FC ? gC ? {
        left: 1,
        right: Math.min(1, 2 * cC)
      } : Tt : gC && CC === FC + 1 ? {
        left: 0 === FC ? cC : Math.max(0, 2 * cC - 1),
        right: 0
      } : Bt
    }

    function mt(CC) {
      var FC, zC;
      let {
        view: wC,
        claimingKeys: gC,
        hyperWaitingCount: yC,
        onClaim: kC,
        hidden: vC = !1
      } = CC;
      const {
        t: pC
      } = (0, GC.D)(), nC = (0, IC.useRef)(null), MC = (0, IC.useRef)(null);
      (0, EM.e)(MC);
      const {
        config: NC,
        tier: iC,
        xpIntoTier: tC,
        xpForNextTier: JC,
        state: fC
      } = wC, UC = (0, cC.d)().userContext.getOwnedCosmeticPacks(), SC = (0, Nt.r)(wC), PC = (0, xt.i)(fC.hasHyperRank, SC), WC = (0, IC.useRef)(!1);
      (0, IC.useLayoutEffect)((() => {
        wC.placeholder || (WC.current = !1)
      }), [wC.placeholder]);
      const VC = null !== (FC = null === (zC = wC.claimable[0]) || void 0 === zC ? void 0 : zC.tier) && void 0 !== FC ? FC : Math.min(iC + 1, NC.tierCount),
        {
          drawn: aC,
          allDrawn: HC,
          show: RC,
          showAll: OC
        } = (0, qt.g)(NC.tierCount, Lt, vC),
        bC = (0, IC.useRef)(null);
      (0, IC.useLayoutEffect)((() => {
        const CC = nC.current;
        if (!WC.current) {
          const FC = CC.querySelector(`[data-tier="${VC}"]`).getBoundingClientRect(),
            zC = CC.getBoundingClientRect();
          CC.scrollLeft += FC.left - zC.left - .3 * CC.clientWidth, CC.scrollTop += FC.top - zC.top - .3 * CC.clientHeight, bC.current = {
            left: CC.scrollLeft,
            top: CC.scrollTop
          }
        }
        HC || RC((0, qt.c)(CC, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [VC, wC.placeholder]), (0, IC.useLayoutEffect)((() => {
        if (HC) return;
        const CC = nC.current;
        return (0, qt.f)(CC, (() => {
          RC((0, qt.c)(CC, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [HC, RC]), (0, ut.b)(nC, {
        onWheel: () => {
          WC.current = !0
        }
      });
      const xC = (0, Dt.c)(),
        ZC = JC > 0 ? tC / JC : 1;
      return (0, vF.jsxs)("div", {
        className: Pz()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !fC.hasHyperRank
        }),
        style: vC ? dt : void 0,
        children: [(0, vF.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, vF.jsxs)("div", {
            className: Pz()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !fC.hasHyperRank || PC
            }),
            ref: MC,
            children: [(0, vF.jsx)(Ot.b, {
              track: "hyper",
              name: pC("seasonPass:hyperTrack"),
              locked: !fC.hasHyperRank
            }), (0, vF.jsx)(xt.b, {
              waitingCount: yC,
              hasHyperRank: fC.hasHyperRank,
              accruing: SC
            })]
          }), (0, vF.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, vF.jsx)(Ot.b, {
              track: "free",
              name: pC("seasonPass:freeTrack")
            })
          })]
        }), (0, vF.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: nC,
          ...xC,
          onPointerDown: CC => {
            WC.current = !0, xC.onPointerDown(CC)
          },
          onScroll: CC => {
            const FC = bC.current,
              {
                scrollLeft: zC,
                scrollTop: IC
              } = CC.currentTarget;
            HC || (null === FC || void 0 === FC ? void 0 : FC.left) === zC && FC.top === IC || OC()
          },
          children: (0, vF.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [NC.tiers.map((CC => {
              const FC = CC.tier,
                zC = lt(FC, iC, SC),
                IC = "earning" === zC,
                cC = FC === NC.tierCount,
                yC = Xt(FC, iC, NC.tierCount, SC, ZC);
              return (0, vF.jsx)(et, {
                tierRewards: CC,
                final: cC,
                drawTiles: cC || FC >= aC.from && FC <= aC.to,
                nodeState: zC,
                roadFillLeft: yC.left,
                roadFillRight: yC.right,
                progress: IC ? ZC : 0,
                freeState: wC.tileState({
                  tier: FC,
                  track: "free"
                }),
                hyperState: wC.tileState({
                  tier: FC,
                  track: "hyper"
                }),
                freeClaiming: gC.has((0, Nt.u)({
                  tier: FC,
                  track: "free"
                })),
                hyperClaiming: gC.has((0, Nt.u)({
                  tier: FC,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, ZM.k)(NC, {
                  tier: FC,
                  track: "free"
                }, UC),
                hyperOwnedSuperGems: (0, ZM.k)(NC, {
                  tier: FC,
                  track: "hyper"
                }, UC),
                hasHyperRank: fC.hasHyperRank,
                onClaim: kC
              }, FC)
            })), !wC.placeholder && (0, vF.jsx)(Et, {
              view: wC
            })]
          })
        })]
      })
    }
    const Lt = 2;

    function lt(CC, FC, zC) {
      return CC <= FC ? "reached" : zC && CC === FC + 1 ? "earning" : "locked"
    }
    const et = (0, IC.memo)((function(CC) {
      let {
        tierRewards: FC,
        final: zC,
        drawTiles: IC,
        nodeState: wC,
        roadFillLeft: cC,
        roadFillRight: gC,
        progress: yC,
        freeState: kC,
        hyperState: GC,
        freeClaiming: vC,
        hyperClaiming: pC,
        freeOwnedSuperGems: nC,
        hyperOwnedSuperGems: MC,
        hasHyperRank: NC,
        onClaim: iC
      } = CC;
      const {
        tier: tC
      } = FC;
      return (0, vF.jsxs)("div", {
        className: Pz()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: zC
        }),
        "data-tier": tC,
        children: [(0, vF.jsx)(Kt, {
          tier: tC,
          track: "hyper",
          reward: IC ? FC.hyper : null,
          tileState: GC,
          claiming: pC,
          ownedSuperGems: MC,
          hyperMark: jt(NC, GC),
          final: zC,
          onClaim: iC
        }), (0, vF.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, vF.jsx)(st, {
            side: "left",
            fill: cC
          }), (0, vF.jsx)(st, {
            side: "right",
            fill: gC
          }), (0, vF.jsx)(Qt.e, {
            tier: tC,
            state: wC,
            progress: yC
          })]
        }), (0, vF.jsx)(Kt, {
          tier: tC,
          track: "free",
          reward: IC ? FC.free : null,
          tileState: kC,
          claiming: vC,
          ownedSuperGems: nC,
          hyperMark: null,
          final: zC,
          onClaim: iC
        })]
      })
    }));

    function st(CC) {
      let {
        side: FC,
        fill: zC
      } = CC;
      return (0, vF.jsx)("span", {
        className: Pz()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === FC,
          SeasonPassTrackRoadRight: "right" === FC,
          SeasonPassTrackRoadFilled: zC >= 1
        }),
        children: zC > 0 && zC < 1 && (0, vF.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": zC
          }
        })
      })
    }

    function jt(CC, FC) {
      return CC ? null : "claimed" === FC ? "bolt" : "padlock"
    }

    function Kt(CC) {
      let {
        tier: FC,
        track: zC,
        reward: IC,
        tileState: wC,
        claiming: cC,
        ownedSuperGems: gC,
        hyperMark: yC,
        final: kC,
        onClaim: vC
      } = CC;
      const {
        t: pC
      } = (0, GC.D)();
      return IC ? (0, vF.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${zC}`,
        children: (0, vF.jsx)(Rt.f, {
          reward: IC,
          tileState: wC,
          track: zC,
          size: "large",
          onClaim: () => {
            vC({
              tier: FC,
              track: zC
            })
          },
          claiming: cC,
          hyperMark: yC,
          ownedSuperGems: gC,
          onPreview: () => {
            (0, bt.m)(IC, {
              tier: FC,
              track: zC
            })
          },
          children: kC && (0, vF.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: pC("seasonPass:finalReward")
          })
        })
      }) : (0, vF.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${zC}`
      })
    }
    var Yt = zC(5459),
      rt = (zC(40216), zC(7954)),
      At = zC(5884);

    function ot(CC, FC) {
      return null === CC ? {
        name: FC("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : CJ(CC)
    }

    function CJ(CC) {
      var FC;
      return {
        name: null !== (FC = Qn.b[CC].displayName) && void 0 !== FC ? FC : CC,
        previewUrl: (0, At.e)(CC)
      }
    }

    function FJ(CC) {
      let {
        className: FC,
        onBeforeOpen: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return (0, vz.usePurchasesAllowed)() ? (0, vF.jsxs)(CF.q, {
        className: FC,
        onClick: () => {
          null === zC || void 0 === zC || zC(), (0, kz.o)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, vF.jsx)(IF.d, {
          name: "gift"
        }), " ", IC("store:sendGift")]
      }) : null
    }

    function zJ(CC, FC, zC) {
      let IC = null;
      return null !== zC && (IC = zC.unlocked[FC] ? 0 : CC.superGems - zC.superGems), {
        pack: CC.pack,
        earnedBy: (0, vF.jsx)(dz.g, {
          amount: CC.superGems
        }),
        toGo: IC
      }
    }

    function IJ(CC, FC) {
      (0, bt.i)((0, vF.jsx)(wJ, {
        prize: CC,
        accruing: FC
      }))
    }

    function wJ(CC) {
      let {
        prize: {
          pack: FC,
          earnedBy: zC,
          toGo: wC,
          topPlaces: cC
        },
        accruing: gC
      } = CC;
      const {
        t: yC
      } = (0, GC.D)(), kC = null !== (0, Zy.e)() && gC, vC = ot(FC, yC), pC = (0, IC.useMemo)((() => null === FC ? null : (0, ZM.o)(FC)), [FC]), nC = cJ(yC, wC, kC);
      return (0, vF.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, vF.jsx)(ki.c, {
          children: vC.name
        }), (0, vF.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, vF.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: zC
          }), (0, vF.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, vF.jsx)(IF.d, {
              name: "gift"
            }), yC("seasonPass:giftingTab")]
          })]
        }), (0, vF.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== pC && (0, vF.jsx)(bt.d, {
            outfit: pC
          }), null === pC && (0, vF.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, vF.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== vC.previewUrl && (0, vF.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: vC.previewUrl,
                alt: "",
                draggable: !1
              }), null === vC.previewUrl && (0, vF.jsx)(IF.d, {
                name: "crown"
              })]
            })
          })]
        }), null === FC && (0, vF.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: yC(kC ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== FC && void 0 !== cC && (0, vF.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, vF.jsx)(qM.b, {
            tier: Qn.b[FC].tier
          }), yC(kC ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: cC
          })]
        }), null !== nC && (0, vF.jsxs)("div", {
          className: Pz()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === wC
          }),
          children: [(0, vF.jsx)(IF.d, {
            name: 0 === wC ? "check" : "lock"
          }), nC]
        }), 0 !== wC && kC && (0, vF.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, vF.jsx)(FJ, {
            onBeforeOpen: bt.h
          })
        })]
      })
    }

    function cJ(CC, FC, zC) {
      return null === FC ? null : 0 === FC ? CC("seasonPass:giftingUnlocked") : zC ? CC("seasonPass:giftingPreviewLocked", {
        superGems: FC.toLocaleString()
      }) : CC("seasonPass:seasonOver")
    }
    var gJ = zC(6257);

    function yJ(CC) {
      let {
        config: FC,
        own: zC,
        accruing: IC,
        endsAtMs: wC
      } = CC;
      const {
        t: cC,
        selectedLanguage: gC
      } = (0, GC.D)(), yC = (0, vz.usePurchasesAllowed)(), kC = (0, gJ.h)(IC && yC), vC = wC + 1743e5;
      let pC = cC("seasonPass:giftingExplainerText");
      if (!IC && (0, tt.y)() < vC + 21e5) {
        const CC = (0, GC.i)(gC.code, "seasonPass:giftingOverResultsText", vC, {
          day: "numeric",
          month: "short"
        });
        pC = cC("seasonPass:giftingOverResultsText", {
          date: CC
        })
      } else IC || (pC = cC("seasonPass:giftingOverText"));
      return (0, vF.jsxs)(Vz.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, vF.jsxs)("div", {
          children: [(0, vF.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, vF.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: cC("seasonPass:giftingExplainerTitle")
            }), (0, vF.jsx)(qi.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, vF.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, vF.jsx)("li", {
                  children: cC(IC ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, vF.jsx)("li", {
                  children: cC("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, vF.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: pC
          })]
        }), (0, vF.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [FC.tiers.map(((CC, FC) => (0, vF.jsx)(kJ, {
            prize: zJ(CC, FC, zC),
            accruing: IC
          }, CC.pack))), (0, vF.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), FC.topPacks.map(((CC, FC) => {
            let {
              pack: wC,
              places: gC
            } = CC;
            return (0, vF.jsx)(kJ, {
              prize: {
                pack: wC,
                earnedBy: cC("seasonPass:giftingTopPlaces", {
                  places: gC
                }),
                toGo: null !== zC && void 0 !== zC && zC.topPacksOwned[FC] ? 0 : null,
                topPlaces: gC
              },
              accruing: IC
            }, wC)
          })), (0, vF.jsx)(kJ, {
            prize: {
              pack: null,
              earnedBy: cC("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: IC
          })]
        }), IC && (0, vF.jsx)(FJ, {
          className: "SeasonGiftingExplainerCta"
        }), kC && (0, vF.jsx)(gJ.d, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function kJ(CC) {
      let {
        prize: FC,
        accruing: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)(), wC = ot(FC.pack, IC);
      return (0, vF.jsxs)("button", {
        type: "button",
        className: Pz()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === FC.pack
        }),
        onClick: () => {
          IJ(FC, zC)
        },
        children: [(0, vF.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== wC.previewUrl && (0, vF.jsx)("img", {
            src: wC.previewUrl,
            alt: "",
            draggable: !1
          }), null === wC.previewUrl && (0, vF.jsx)(IF.d, {
            name: "crown"
          })]
        }), (0, vF.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: wC.name
        }), (0, vF.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: FC.earnedBy
        })]
      })
    }
    zC(40219);
    var GJ = zC(5056),
      vJ = zC(5450),
      pJ = zC(3487);

    function nJ(CC) {
      var FC, zC;
      let {
        leaderboard: IC,
        config: wC,
        accruing: gC
      } = CC;
      const {
        t: yC
      } = (0, GC.D)(), kC = (0, rt.c)(IC), vC = (0, At.e)((0, GJ.f)(wC).pack), {
        userContext: pC
      } = (0, cC.d)(), nC = (0, GJ.n)(wC.tiers, IC.own.superGems, pC.playerHasRank("developer"), !0 === IC.totalsForAll) ? IC.own.superGems : null, MC = wC.tiers.length, NC = void 0 !== IC.around && IC.around.length > 0 ? IC.around : null, iC = null !== NC && NC[0].rank > (null !== (FC = null === (zC = IC.entries.at(-1)) || void 0 === zC ? void 0 : zC.rank) && void 0 !== FC ? FC : 0) + 1;
      return (0, vF.jsxs)(Vz.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, vF.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: yC("seasonPass:giftingLeaderboard")
        }), 0 === IC.entries.length && (0, vF.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: yC(gC ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), IC.entries.length > 0 && (0, vF.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: IC.entries.map((CC => (0, vF.jsx)(MJ, {
            entry: CC,
            totalsForAll: !0 === IC.totalsForAll,
            config: wC,
            accruing: gC,
            topPackUrl: vC,
            lastTier: MC
          }, CC.player.name)))
        }), null !== NC && (0, vF.jsxs)("div", {
          className: Pz()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === IC.totalsForAll
          }),
          children: [iC && (0, vF.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, vF.jsx)(IF.d, {
              name: "ellipsis"
            })
          }), (0, vF.jsx)("ol", {
            className: Pz()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !iC
            }),
            role: "list",
            children: NC.map((CC => (0, vF.jsx)(MJ, {
              entry: CC,
              totalsForAll: !0 === IC.totalsForAll,
              config: wC,
              accruing: gC,
              topPackUrl: vC,
              lastTier: MC
            }, CC.player.name)))
          })]
        }), null === NC && null !== kC && (0, vF.jsxs)("div", {
          className: Pz()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === IC.totalsForAll
          }),
          children: ["number" === typeof kC && (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsx)("span", {
              className: "SeasonGiftingRank",
              children: kC.toLocaleString()
            }), (0, vF.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: yC("seasonPass:giftingYou")
            })]
          }), "unnumbered" === kC && (0, vF.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: yC("seasonPass:giftingYou")
          }), "unranked" === kC && (0, vF.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: yC("seasonPass:giftingNotRanked", {
              places: vJ.g.toLocaleString()
            })
          }), (0, vF.jsx)(tJ, {
            superGems: nC,
            lastTier: MC
          })]
        })]
      })
    }

    function MJ(CC) {
      let {
        entry: FC,
        totalsForAll: zC,
        config: IC,
        accruing: wC,
        topPackUrl: cC,
        lastTier: gC
      } = CC;
      const {
        t: yC
      } = (0, GC.D)();
      return (0, vF.jsxs)("li", {
        className: Pz()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: FC.isOwn,
          SeasonGiftingRowTop: null !== FC.topPlace
        }),
        children: [(0, vF.jsx)("span", {
          className: "SeasonGiftingRank",
          children: FC.rank.toLocaleString()
        }), (0, vF.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, vF.jsx)(pJ.g, {
            playerSocialPreview: {
              ...FC.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), zC && (0, vF.jsx)(iJ, {
          topPlace: FC.topPlace,
          config: IC,
          accruing: wC
        }), !zC && (0, vF.jsxs)(vF.Fragment, {
          children: [1 === FC.topPlace && (0, vF.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: yC("seasonPass:giftingWinsCharacter"),
            "aria-label": yC("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, vF.jsx)(IF.d, {
              name: "crown"
            })
          }), null !== FC.topPlace && null !== cC && (0, vF.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: cC,
            alt: yC("seasonPass:giftingWinsCape"),
            title: yC("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, vF.jsx)(tJ, {
          superGems: FC.superGems,
          lastTier: gC
        })]
      })
    }
    const NJ = {
      seasonGifting1GiftBot: "robot"
    };

    function iJ(CC) {
      let {
        topPlace: FC,
        config: zC,
        accruing: IC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)(), gC = (0, cC.d)().userContext.getOwnedCosmeticPacks();
      if (null === FC) return null;
      const yC = [];
      1 === FC && yC.push({
        key: "ultra",
        name: wC("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: wC("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const kC = [...zC.topPacks].sort(((CC, FC) => CC.places - FC.places));
      for (const {
          pack: cC,
          places: GC
        }
        of kC)
        if (FC <= GC) {
          var vC;
          const CC = CJ(cC);
          yC.push({
            key: cC,
            name: CC.name,
            previewUrl: CC.previewUrl,
            icon: null !== (vC = NJ[cC]) && void 0 !== vC ? vC : null,
            prize: {
              pack: cC,
              earnedBy: wC("seasonPass:giftingTopPlaces", {
                places: GC
              }),
              toGo: gC.includes(cC) ? 0 : null,
              topPlaces: GC
            }
          })
        } return (0, vF.jsx)(vF.Fragment, {
        children: yC.map((CC => {
          let {
            key: FC,
            name: zC,
            previewUrl: wC,
            icon: cC,
            prize: gC
          } = CC;
          return (0, vF.jsxs)("button", {
            type: "button",
            className: Pz()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === cC
            }),
            title: zC,
            "aria-label": zC,
            onClick: () => {
              IJ(gC, IC)
            },
            children: [null !== cC && (0, vF.jsx)(IF.d, {
              name: cC
            }), null === cC && null !== wC && (0, vF.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: wC,
              alt: "",
              draggable: !1
            })]
          }, FC)
        }))
      })
    }

    function tJ(CC) {
      let {
        superGems: FC,
        lastTier: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return null === FC ? (0, vF.jsx)(qi.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: IC("seasonPass:giftingTotalsHidden", {
          tier: zC
        })
      }) : (0, vF.jsx)(dz.g, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: FC
      })
    }

    function JJ(CC) {
      var FC, zC;
      let {
        config: wC,
        own: cC,
        accruing: gC
      } = CC;
      const {
        t: yC
      } = (0, GC.D)(), kC = null !== (FC = null === cC || void 0 === cC ? void 0 : cC.superGems) && void 0 !== FC ? FC : 0, vC = null !== (zC = null === cC || void 0 === cC ? void 0 : cC.unlocked) && void 0 !== zC ? zC : [], pC = wC.tiers[wC.tiers.length - 1], nC = null !== cC && vC.every(Boolean), MC = Math.min((0, GJ.b)(wC.tiers, kC), wC.tiers.length - 1);
      return (0, vF.jsxs)(Vz.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, vF.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, vF.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: yC("seasonPass:giftingYourGifts")
          }), nC && gC && (0, vF.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: yC("seasonPass:giftingAllUnlocked")
          }), !gC && (0, vF.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: yC("seasonPass:seasonOver")
          })]
        }), null !== cC && (0, vF.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": yC("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": pC.superGems,
          "aria-valuenow": Math.min(kC, pC.superGems),
          "aria-valuetext": yC("seasonPass:giftingTotalA11y", {
            superGems: kC.toLocaleString()
          })
        }), (0, vF.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: wC.tiers.map(((CC, FC) => {
            const zC = CJ(CC.pack),
              GC = (0, rt.b)(wC.tiers, FC, kC);
            return (0, vF.jsxs)(IC.Fragment, {
              children: [(0, vF.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, vF.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * GC + "%"
                  }
                }), null !== cC && FC === MC && (0, vF.jsx)(Vz.d, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": GC
                  },
                  children: (0, vF.jsx)(dz.g, {
                    amount: kC
                  })
                })]
              }), (0, vF.jsxs)("button", {
                type: "button",
                className: Pz()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: vC[FC]
                }),
                onClick: () => {
                  IJ(zJ(CC, FC, cC), gC)
                },
                children: [(0, vF.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, vF.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: yC("seasonPass:previewTier", {
                      tier: FC + 1
                    })
                  }), null !== zC.previewUrl && (0, vF.jsx)("img", {
                    src: zC.previewUrl,
                    alt: "",
                    draggable: !1
                  }), vC[FC] && (0, vF.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: yC("seasonPass:giftingUnlocked"),
                    children: (0, vF.jsx)(IF.d, {
                      name: "check"
                    })
                  })]
                }), (0, vF.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: zC.name
                }), (0, vF.jsx)(dz.g, {
                  className: "SeasonGiftingRoadAmount",
                  amount: CC.superGems
                })]
              })]
            }, CC.pack)
          }))
        })]
      })
    }

    function fJ(CC) {
      let {
        message: FC,
        onRetry: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return (0, vF.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, vF.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: FC
        }), (0, vF.jsx)(CF.h, {
          className: "SeasonPassScreenRetry",
          onClick: zC,
          children: IC("seasonPass:retry")
        })]
      })
    }
    var UJ = zC(7958);

    function SJ(CC) {
      let {
        seasonId: FC,
        config: zC,
        accruing: IC,
        endsAtMs: wC
      } = CC;
      const {
        t: gC
      } = (0, GC.D)(), {
        state: yC,
        retry: kC
      } = (0, UJ.b)(FC, !0), vC = (0, cC.d)().userContext.getOwnedCosmeticPacks(), pC = "loaded" === yC.status ? {
        superGems: yC.leaderboard.own.superGems,
        unlocked: (0, rt.e)(zC.tiers, yC.leaderboard.own.superGems, vC),
        topPacksOwned: zC.topPacks.map((CC => {
          let {
            pack: FC
          } = CC;
          return vC.includes(FC)
        }))
      } : null;
      return (0, vF.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, vF.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === yC.status && (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsx)(JJ, {
              config: zC,
              own: null,
              accruing: IC
            }), (0, vF.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, vF.jsx)(gF.b, {})
            })]
          }), "error" === yC.status && (0, vF.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, vF.jsx)(fJ, {
              message: gC("seasonPass:errorLoadGifting"),
              onRetry: kC
            })
          }), "loaded" === yC.status && null !== pC && (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsx)(JJ, {
              config: zC,
              own: pC,
              accruing: IC
            }), (0, vF.jsx)(nJ, {
              leaderboard: yC.leaderboard,
              config: zC,
              accruing: IC
            })]
          })]
        }), (0, vF.jsx)(yJ, {
          config: zC,
          own: pC,
          accruing: IC,
          endsAtMs: wC
        })]
      })
    }
    var PJ = zC(11454);

    function WJ(CC) {
      let {
        show: FC
      } = CC;
      const {
        keys: zC,
        shownKey: IC
      } = ht(FC);
      return (0, vF.jsx)(vF.Fragment, {
        children: zC.map((CC => (0, vF.jsx)(VJ, {
          show: CC === IC
        }, CC)))
      })
    }

    function VJ(CC) {
      let {
        show: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), wC = (0, Zy.i)();
      (0, IC.useEffect)((() => FC ? bt.h : void 0), [FC]);
      const [gC, yC] = (0, Mt.d)(FC, (CC => {
        (0, dC.reportAnalyticsClick)({
          id: "season_pass.open",
          value: CC
        })
      })), {
        userContext: kC
      } = (0, cC.d)(), vC = "loaded" === wC.status ? wC.view : "noSeason" === wC.status ? null : Ut(kC.getPlayerRanks().includes("hyper"));
      return (0, vF.jsxs)(oC.e, {
        className: "SeasonPassScreen",
        style: FC ? void 0 : dt,
        bleed: !0,
        children: [null === vC && "loading" === wC.status && (0, vF.jsx)(gF.b, {}), null === vC && "error" === wC.status && (0, vF.jsx)(aJ, {}), "noSeason" === wC.status && (0, vF.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, vF.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, ZM.h)(zC)
          })
        }), null !== vC && (0, vF.jsx)(RJ, {
          show: FC,
          view: vC,
          claimingKeys: "loaded" === wC.status ? wC.claimingKeys : HJ,
          loadFailed: "error" === wC.status,
          tab: gC,
          onTabChange: yC
        })]
      })
    }

    function aJ() {
      const {
        t: CC
      } = (0, GC.D)();
      return (0, vF.jsx)(fJ, {
        message: CC("seasonPass:errorLoad"),
        onRetry: () => {
          Zy.c.retry()
        }
      })
    }
    const HJ = new Set;

    function RJ(CC) {
      let {
        show: FC,
        view: zC,
        claimingKeys: wC,
        loadFailed: cC,
        tab: gC,
        onTabChange: yC
      } = CC;
      const {
        t: kC
      } = (0, GC.D)(), vC = zC.config.gifting, pC = null !== vC && "gifting" === gC, nC = (0, Nt.f)(zC), MC = wC.size > 0, NC = (0, Yt.y)(), iC = (0, IC.useRef)({
        view: zC,
        itemsEnabled: NC
      });
      iC.current = {
        view: zC,
        itemsEnabled: NC
      };
      const tC = (0, IC.useCallback)((CC => {
          const {
            view: FC,
            itemsEnabled: zC
          } = iC.current, IC = (0, nt.h)(FC.config, CC);
          null !== IC && (0, Nt.s)(IC, FC, zC) ? (0, bt.m)(IC, CC) : OJ(CC)
        }), []),
        {
          body: JC,
          pageTabs: fC
        } = (0, IC.useContext)(AC.g);
      (0, PJ.f)(JC, FC && null !== vC && fC, (CC => {
        yC(1 === CC ? "gifting" : "pass")
      }));
      const {
        keys: UC,
        shownKey: SC
      } = ht(!pC && !cC);
      return (0, vF.jsxs)("div", {
        className: Pz()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: pC,
          SeasonPassScreenPlaceholder: zC.placeholder
        }),
        children: [(0, vF.jsx)(Ht, {
          view: zC,
          claiming: MC
        }), FC && null !== vC && !fC && (0, vF.jsx)(Pp.e, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: kC("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: kC("seasonPass:giftingTab")
          }],
          value: gC,
          ariaLabel: kC("seasonPass:title"),
          onChange: yC,
          swipeable: !0
        }), pC && (0, vF.jsx)(SJ, {
          seasonId: zC.state.seasonId,
          config: vC,
          accruing: (0, Nt.r)(zC),
          endsAtMs: zC.config.endsAtMs
        }, zC.state.seasonId), !pC && cC && (0, vF.jsx)(aJ, {}), UC.map((CC => {
          const cC = !FC || CC !== SC;
          return (0, vF.jsxs)(IC.Fragment, {
            children: [(0, vF.jsx)(mt, {
              view: zC,
              claimingKeys: wC,
              hyperWaitingCount: nC,
              onClaim: tC,
              hidden: cC
            }), (0, vF.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: cC ? dt : void 0,
              children: [(0, vF.jsx)(Vt, {
                count: zC.claimable.length,
                claiming: MC
              }), (0, vF.jsx)(xt.b, {
                waitingCount: nC,
                hasHyperRank: zC.state.hasHyperRank,
                accruing: (0, Nt.r)(zC)
              })]
            })]
          }, CC)
        }))]
      })
    }

    function OJ(CC) {
      Zy.c.claim(CC).catch((CC => {
        console.error("Failed to claim season pass reward", CC)
      }))
    }
    var bJ = zC(5535);

    function xJ() {
      return (0, vF.jsx)(bJ.f, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var ZJ = zC(1648);

    function EJ(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return zC => (0, vF.jsxs)(vF.Fragment, {
        children: [(0, vF.jsx)("span", {
          className: zC,
          children: CC
        }), FC]
      })
    }

    function QJ(CC) {
      return (0, iC.r)((0, iC.y)(CC))
    }

    function DJ() {
      const {
        t: CC
      } = (0, GC.D)(), {
        gameState: FC
      } = (0, MC.q)(["gameState"]), zC = (0, Zy.k)(), IC = kn(), wC = !!(0, yC.l)("canCustomiseChar"), cC = (0, pn.e)(), gC = "inGame" === FC, vC = CC => () => {
        NC.f.openPage(CC)
      }, pC = [{
        key: QJ(JC.v.SETTINGS),
        page: JC.v.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: CC("general:settings"),
        name: EJ(CC("general:settings")),
        open: vC(JC.v.SETTINGS),
        Shown: null
      }];
      if (gC && !wC || pC.push({
          key: QJ(JC.v.CUSTOMISATION),
          page: JC.v.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: CC("general:customize"),
          name: EJ(CC("general:customize")),
          open: vC(JC.v.CUSTOMISATION),
          Shown: null
        }), kC.featureFlags.useSocialFeatures && pC.push({
          key: QJ(JC.v.SOCIAL),
          page: JC.v.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: CC("socialBar:social"),
          name: EJ(CC("socialBar:social"), (0, vF.jsx)(On.e, {})),
          open: () => {
            (0, dC.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), NC.f.openPage(JC.v.SOCIAL)
          },
          Shown: null
        }), zC) {
        const FC = null !== zC.gifting;
        pC.push({
          key: QJ(JC.v.SEASON_PASS),
          page: JC.v.SEASON_PASS,
          seasonPassTab: FC ? "pass" : null,
          icon: "ticket-perforated",
          title: CC("seasonPass:title"),
          name: EJ(CC("seasonPass:title")),
          open: () => {
            (0, Mt.b)("menuTab")
          },
          Shown: null
        }), FC && pC.push({
          key: `${QJ(JC.v.SEASON_PASS)}_gifting`,
          page: JC.v.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: CC("seasonPass:giftingTab"),
          name: EJ(CC("seasonPass:giftingTab")),
          open: () => {
            (0, Mt.b)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (bp) {
        const {
          Label: CC,
          Shown: FC
        } = bp;
        pC.push({
          key: QJ(JC.D),
          page: JC.D,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: FC => (0, vF.jsx)(CC, {
            nameClassName: FC
          }),
          open: vC(JC.D),
          Shown: FC
        })
      }
      return IC.shown && pC.push({
        key: QJ(JC.v.COSMETIC_SHOP),
        page: JC.v.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: CC("store:title"),
        name: EJ(CC("store:title"), (0, vF.jsx)(Gn, {
          badge: IC.badge
        })),
        open: vC(JC.v.COSMETIC_SHOP),
        Shown: null
      }), cC && pC.push({
        key: QJ(JC.v.LOBBY_LEADERBOARD),
        page: JC.v.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: vn.k.icon,
        title: CC("general:lobby"),
        name: EJ(CC("general:lobby")),
        open: vn.k.open,
        Shown: null
      }), pC
    }

    function uJ(CC) {
      let {
        entry: FC,
        children: zC
      } = CC;
      const {
        Shown: IC
      } = FC;
      return null === IC ? (0, vF.jsx)(vF.Fragment, {
        children: zC
      }) : (0, vF.jsx)(IC, {
        children: zC
      })
    }

    function qJ(CC, FC, zC) {
      return CC.page === FC && (null === CC.seasonPassTab || CC.seasonPassTab === zC)
    }
    var dJ = zC(1470);
    const hJ = ["full", "named", "compact", "icons"];

    function TJ(CC, FC) {
      (0, IC.useLayoutEffect)((() => {
        if (!CC || !FC) return;
        const zC = CC.parentElement,
          IC = () => FC.offsetWidth <= CC.clientWidth + 1,
          wC = new ResizeObserver((() => {
            var CC;
            if ((0, dJ.t)(window.innerWidth, window.innerHeight)) return void(zC.dataset.pageTabs = "dropdown");
            let FC = hJ.indexOf(null !== (CC = zC.dataset.pageTabs) && void 0 !== CC ? CC : "");
            if (-1 === FC && (FC = void 0 === zC.dataset.pageTabs ? 0 : hJ.length - 1, zC.dataset.pageTabs = hJ[FC]), IC()) {
              for (; FC > 0; FC--)
                if (zC.dataset.pageTabs = hJ[FC - 1], !IC()) return void(zC.dataset.pageTabs = hJ[FC])
            } else {
              for (FC++; FC < hJ.length; FC++)
                if (zC.dataset.pageTabs = hJ[FC], IC()) return;
              zC.dataset.pageTabs = "dropdown"
            }
          }));
        wC.observe(zC), wC.observe(CC), wC.observe(FC);
        for (const FC of zC.children)
          if (FC !== CC) {
            wC.observe(FC);
            for (const CC of FC.children) wC.observe(CC)
          } return () => {
          wC.disconnect(), delete zC.dataset.pageTabs
        }
      }), [CC, FC])
    }

    function BJ(CC) {
      var FC;
      let {
        entry: zC,
        open: IC,
        joined: wC,
        inGame: cC
      } = CC;
      const gC = {
          ...cC ? {
            role: "button"
          } : (0, CF.mb)({
            focusOnClick: !1
          }),
          ...ZJ.h
        },
        yC = (0, av.d)((CC => {
          (0, CF.hb)(CC.currentTarget), IC || zC.open()
        }), "pointerup");
      return (0, vF.jsxs)("div", {
        ...gC,
        ...(0, dC.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: zC.key
        }, IC),
        onPointerDown: CC => {
          gC.onPointerDown(CC), yC.onPointerDown(CC)
        },
        onPointerUp: CC => {
          gC.onPointerUp(CC), yC.onPointerUp(CC)
        },
        onClick: yC.onClick,
        title: null !== (FC = zC.title) && void 0 !== FC ? FC : void 0,
        "aria-current": IC ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": IC ? "true" : void 0,
        className: Pz()("MenuPageTab", {
          MenuPageTabOpen: IC,
          MenuPageTabJoined: wC
        }),
        children: [(0, vF.jsx)(IF.d, {
          name: zC.icon,
          fixedWidth: !0
        }), zC.name("MenuPageTabName")]
      })
    }

    function XJ(CC) {
      let {
        page: FC
      } = CC;
      const {
        t: zC
      } = (0, GC.D)(), {
        gameState: wC
      } = (0, MC.q)(["gameState"]), cC = DJ(), gC = (0, Mt.h)(), [yC, kC] = (0, IC.useState)(null), [vC, pC] = (0, IC.useState)(null);
      TJ(yC, vC);
      const nC = "inGame" === wC;
      return (0, vF.jsx)("div", {
        ref: kC,
        className: "MenuPageTabs",
        children: (0, vF.jsx)("div", {
          ref: pC,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": zC("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: cC.map(((CC, zC) => (0, vF.jsx)(uJ, {
            entry: CC,
            children: (0, vF.jsx)(BJ, {
              entry: CC,
              open: qJ(CC, FC, gC),
              joined: zC > 0 && cC[zC - 1].page === CC.page,
              inGame: nC
            })
          }, CC.key)))
        })
      })
    }
    var mJ = zC(2229);

    function LJ(CC) {
      let {
        entryKey: FC,
        onCount: zC
      } = CC;
      return (0, IC.useEffect)((() => (zC(FC, 1), () => {
        zC(FC, -1)
      })), [FC, zC]), null
    }

    function lJ(CC) {
      let {
        entry: FC,
        onTouchPick: zC
      } = CC;
      const IC = (0, av.d)((() => {
        zC(FC)
      }), "pointerup");
      return (0, vF.jsxs)("div", {
        ...ZJ.h,
        onPointerDown: CC => {
          ZJ.h.onPointerDown(CC), IC.onPointerDown(CC)
        },
        onPointerUp: CC => {
          ZJ.h.onPointerUp(CC), IC.onPointerUp(CC)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, vF.jsx)(IF.d, {
          name: FC.icon,
          fixedWidth: !0
        }), FC.name("MenuPageTabsDropdownRowName")]
      })
    }

    function eJ(CC) {
      var FC, zC;
      let {
        page: wC
      } = CC;
      const {
        t: cC
      } = (0, GC.D)(), {
        gameState: gC
      } = (0, MC.q)(["gameState"]), yC = DJ(), kC = (0, Mt.h)(), vC = (0, IC.useRef)(null), [pC, nC] = (0, IC.useState)((() => new Map)), NC = (0, IC.useCallback)(((CC, FC) => {
        nC((zC => {
          var IC;
          return new Map(zC).set(CC, (null !== (IC = zC.get(CC)) && void 0 !== IC ? IC : 0) + FC)
        }))
      }), []);
      (0, IC.useEffect)((() => {
        const CC = vC.current;
        return (0, mJ.b)((() => (0, mJ.t)() && (0, tI.h)(CC)))
      }), []), (0, IC.useEffect)((() => {
        const CC = vC.current,
          FC = new ResizeObserver((FC => {
            let [zC] = FC;
            0 === zC.contentRect.height && (0, tI.h)(CC)
          }));
        return FC.observe(CC), () => {
          FC.disconnect()
        }
      }), []);
      const iC = yC.filter((CC => null !== CC.Shown)),
        tC = yC.filter((CC => {
          var FC;
          return null === CC.Shown || (null !== (FC = pC.get(CC.key)) && void 0 !== FC ? FC : 0) > 0
        })),
        JC = yC.find((CC => qJ(CC, wC, kC))),
        fC = CC => {
          CC !== JC && ((0, dC.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: CC.key
          }), CC.open())
        },
        UC = CC => {
          (0, tI.h)(vC.current), fC(CC)
        };
      return (0, vF.jsxs)("div", {
        ref: vC,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: CC => {
          (0, CF.hb)(CC.currentTarget)
        },
        children: [iC.map((CC => (0, vF.jsx)(uJ, {
          entry: CC,
          children: (0, vF.jsx)(LJ, {
            entryKey: CC.key,
            onCount: NC
          })
        }, CC.key))), (0, vF.jsx)(tI.d, {
          options: tC.map((CC => ({
            value: CC.key,
            label: (0, vF.jsx)(lJ, {
              entry: CC,
              onTouchPick: UC
            })
          }))),
          value: null !== (FC = null === JC || void 0 === JC ? void 0 : JC.key) && void 0 !== FC ? FC : "",
          label: (0, vF.jsxs)(vF.Fragment, {
            children: [(0, vF.jsx)(IF.d, {
              name: null !== (zC = null === JC || void 0 === JC ? void 0 : JC.icon) && void 0 !== zC ? zC : "layer-group",
              fixedWidth: !0
            }), (0, vF.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === JC || void 0 === JC ? void 0 : JC.name("MenuPageTabsDropdownName"), void 0 === JC && (0, vF.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: cC("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== gC,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: CC => {
            const FC = tC.find((FC => FC.key === CC.value));
            fC(FC)
          }
        })]
      })
    }
    var sJ = zC(40222),
      jJ = zC(4956),
      KJ = zC(40230),
      YJ = zC(40235),
      rJ = zC(40240),
      AJ = zC(1437);
    const oJ = (0, IC.lazy)((() => Promise.all([zC.e(149), zC.e(272), zC.e(273), zC.e(151)]).then((() => zC(43229))).then((CC => ({
      default: CC.CodeEditor
    })))));

    function Cf() {
      NC.f.openPage(JC.v.WORLD_CODE)
    }

    function Ff() {
      null === NC.f.topDialog() ? NC.f.close() : NC.f.closePage(JC.v.WORLD_CODE)
    }
    const zf = (0, IC.memo)((function(CC) {
        let {
          show: FC
        } = CC;
        const {
          gameState: zC
        } = (0, MC.q)(["gameState"]);
        return "inGame" === zC && (0, vF.jsx)(IC.Suspense, {
          fallback: null,
          children: (0, vF.jsx)(oJ, {
            show: FC,
            onOpen: Cf,
            onClose: Ff,
            isLobbyCode: !0
          })
        })
      })),
      If = (0, Rp.e)() ? (0, IC.lazy)((() => Promise.all([zC.e(322), zC.e(317), zC.e(320), zC.e(324), zC.e(356), zC.e(357)]).then((() => zC(45305))))) : null,
      wf = (0, IC.memo)((function() {
        const {
          t: CC
        } = (0, GC.D)(), {
          gameState: FC,
          crosshairGameView: zC,
          everythingMenuOverLoadingScreen: cC,
          worldPanelHud: gC
        } = (0, MC.q)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), yC = (0, sJ.c)("legacyNavigationBar"), kC = (0, NC.l)(), vC = (0, AJ.b)(kC), pC = (0, iC.x)(vC), nC = (0, iC.p)(vC), tC = (0, iC.l)(kC), fC = (0, iC.g)(kC), SC = "inGame" === FC, PC = (0, vz.usePurchasesAllowed)(), [WC, VC] = (0, IC.useState)(null), aC = (0, IC.useRef)(null), HC = (0, iC.k)(kC, JC.v.CUSTOMISATION);
        (0, IC.useEffect)((() => {
          HC && (0, dC.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, jJ.g)()
          })
        }), [HC]), (0, IC.useEffect)((() => {
          !fC && MC.b.get("everythingMenuOverLoadingScreen") && MC.b.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [fC]);
        const RC = pC === JC.v.SHOP,
          OC = (0, IC.useRef)(null),
          bC = (0, IC.useCallback)((() => null !== OC.current && (0, bi.d)(OC.current)), []);
        (0, IC.useEffect)((() => NC.f.registerStepBack(bC)), [bC]);
        const xC = fC && !zC && null === (0, iC.D)(kC),
          ZC = Qi(xC && pC !== JC.v.COSMETIC_SHOP && pC !== JC.v.WORLD_CODE),
          EC = !SC,
          QC = xC && EC;
        let DC = EC || pC === JC.D ? "1" : "0.85";
        null !== gC && (DC = "0"), (0, IC.useLayoutEffect)((() => {
          if (QC) return MC.b.set({
            menuCoversPage: !0
          }), () => {
            MC.b.set({
              menuCoversPage: !1
            })
          }
        }), [QC]), (0, YJ.b)("EverythingMenuShown", xC), (0, YJ.b)("EverythingMenuCoversPage", QC);
        const uC = (0, IC.useRef)(null),
          qC = xC && SC;
        (0, KJ.g)(uC, qC && nC, ".PauseMenuLeave", "leave"), (0, KJ.g)(uC, qC, ".EverythingMenuBody", "menu");
        const hC = null !== pC && !RC,
          TC = hC && pC !== JC.v.WORLD_CODE && yC,
          [BC, XC] = (0, IC.useState)(null),
          [mC, LC] = (0, IC.useState)(null),
          lC = (0, IC.useMemo)((() => ({
            page: BC,
            tabs: mC,
            body: OC,
            pageTabs: TC
          })), [BC, mC, TC]),
          [eC, sC] = (0, IC.useState)(0),
          jC = eC > 0;
        (0, KJ.g)(uC, qC && hC, jC ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const KC = (0, vF.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: LC
          }),
          YC = (0, vF.jsx)("div", {
            className: Pz()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== WC,
              EverythingMenuCloseButtonInBar: hC
            }),
            "data-click-sound": "on",
            onClick: () => {
              NC.f.closeTop()
            },
            children: (0, vF.jsx)(CF.m, {
              className: "EverythingMenuCloseButton",
              padBack: null === WC
            })
          });
        return (0, vF.jsx)(qy.e, {
          showing: fC,
          globallyUniqueKey: gg.c,
          alwaysMountChildren: !0,
          keepsMovement: RC,
          doGameplayStartStopOnShow: SC && pC !== JC.v.WORLD_CODE,
          children: (0, vF.jsx)(hy.c, {
            className: Pz()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: cC,
              EverythingMenuWorldTouchControl: "touchControls" === gC
            }),
            show: xC,
            children: (0, vF.jsx)(dy.e, {
              close: () => {
                NC.f.back()
              },
              escDoesExit: pC !== JC.v.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== WC ? Yv : void 0,
              closeOnPressBackground: Av,
              children: (0, vF.jsxs)("div", {
                className: Pz()("EverythingMenu", {
                  EverythingMenuWithBar: hC && !jC,
                  EverythingMenuWithAd: ZC.shown
                }),
                ref: uC,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": DC
                },
                children: [(null !== pC && !hC || nC && !SC) && null === WC && YC, null !== pC && null !== WC && (0, wC.createPortal)(YC, WC), (0, vF.jsx)("div", {
                  ref: OC,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, vF.jsx)(AC.g.Provider, {
                    value: lC,
                    children: (0, vF.jsxs)(AC.b.Provider, {
                      value: sC,
                      children: [(tC || SC) && (0, vF.jsx)(Zn, {
                        open: tC,
                        show: nC
                      }), (0, vF.jsx)(Py, {
                        show: pC === JC.v.SETTINGS
                      }), (0, vF.jsx)(uy, {
                        show: pC === JC.v.CUSTOMISATION
                      }), (0, vF.jsx)(pv.Provider, {
                        value: VC,
                        children: (0, vF.jsx)(IC.Suspense, {
                          fallback: null,
                          children: (0, vF.jsx)(Np, {
                            show: RC
                          })
                        })
                      }), (0, vF.jsx)(ap, {
                        show: pC === JC.v.LOBBY_LEADERBOARD
                      }), PC && (0, vF.jsx)(Oi, {
                        show: pC === JC.v.COSMETIC_SHOP
                      }), !PC && (0, vF.jsx)(wi, {
                        show: pC === JC.v.COSMETIC_SHOP
                      }), (0, vF.jsx)(vt, {
                        show: pC === JC.v.SOCIAL
                      }), (0, vF.jsx)(WJ, {
                        show: pC === JC.v.SEASON_PASS
                      }), (0, vF.jsx)(zf, {
                        show: pC === JC.v.WORLD_CODE
                      }), If && pC === JC.D && (0, vF.jsx)(IC.Suspense, {
                        fallback: (0, vF.jsx)(wF.e, {}),
                        children: (0, vF.jsx)(If, {})
                      })]
                    })
                  })
                }), hC && (0, vF.jsxs)("div", {
                  className: Pz()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: jC,
                    EverythingMenuBarWithPageTabs: TC
                  }),
                  "data-taps-while-playing": "touchControls" === gC ? "" : void 0,
                  children: [(0, vF.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!jC && (0, vF.jsx)(Zp.i, {
                      place: "bar"
                    }), TC && (0, vF.jsx)(eJ, {
                      page: pC
                    }), TC && KC, (0, vF.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: XC
                    })]
                  }), !TC && KC, TC && (0, vF.jsx)(XJ, {
                    page: pC
                  }), (0, vF.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!SC && (0, UC.isDiscordClient)() && (0, vF.jsx)(CF.V, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, Az.l)()
                      },
                      children: CC("settingsMenu:exitGame")
                    }), PC && (0, vF.jsx)(xJ, {}), null === WC && YC]
                  })]
                }), (0, vF.jsx)(IC.Suspense, {
                  fallback: null,
                  children: (0, vF.jsx)(rJ.c, {})
                }), (ZC.mountsAd || ZC.shown) && (0, vF.jsx)(hy.c, {
                  ref: aC,
                  className: Pz()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: RC
                  }),
                  show: ZC.shown,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: ZC.mountsAd && (0, vF.jsx)(xi.d, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: aC
                    },
                    showing: ZC.shown,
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
  40146: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => GC,
      f: () => vC
    });
    const IC = zC.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      wC = zC.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      cC = zC.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      gC = zC.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      yC = zC.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      kC = new Map([
        [2100, IC],
        [5250, cC],
        [11e3, gC],
        [22e3, yC]
      ]);

    function GC(CC) {
      return kC.get(CC)
    }
    const vC = wC
  },
  40046: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      e: () => gC,
      i: () => yC,
      k: () => cC
    });
    var IC = zC(169),
      wC = zC(40048);

    function cC(CC) {
      return Object.entries(CC).sort(((CC, FC) => FC[1] - CC[1]))
    }

    function gC(CC, FC) {
      var zC, IC;
      return null !== (zC = null === FC || void 0 === FC || null === (IC = FC[CC]) || void 0 === IC ? void 0 : IC.icon) && void 0 !== zC ? zC : `${CC} Enchantment`
    }

    function yC(CC, FC) {
      var zC;
      return `${CC}\xa0${null!==(zC=(0,IC.E)(FC))&&void 0!==zC?zC:FC}`
    }

    function kC(CC, FC, zC) {
      const kC = cC(FC),
        GC = (0, IC.mb)(CC);
      GC.push(CC ? "\n\n" : "\n");
      for (const [IC, wC] of kC) GC.push({
        icon: gC(IC, zC),
        style: {
          fontSize: "1.5rem"
        }
      }), GC.push({
        str: `${yC(IC,wC)}\n`
      });
      GC.push({
        str: "\n"
      });
      for (const [IC, cC] of kC) {
        var vC, pC;
        const CC = gC(IC, zC),
          FC = null !== (vC = null === zC || void 0 === zC || null === (pC = zC[IC]) || void 0 === pC ? void 0 : pC.description) && void 0 !== vC ? vC : (0, wC.e)(IC);
        GC.push({
          icon: CC,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), GC.push({
          str: FC,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), GC.push({
          str: "\n"
        })
      }
      return GC
    }
  },
  40102: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => tC,
      g: () => nC,
      k: () => MC,
      l: () => pC,
      o: () => fC,
      s: () => iC,
      t: () => NC,
      u: () => JC,
      x: () => UC
    });
    var IC = zC(460),
      wC = zC(830),
      cC = zC(3822),
      gC = zC(5881),
      yC = zC(40106),
      kC = zC(7273);
    const GC = 420,
      vC = 200,
      pC = 120,
      nC = .146,
      MC = 16;

    function NC(CC, FC) {
      const zC = (CC - 2 * MC) / kC.d,
        IC = Math.floor(Math.min(FC, GC, zC));
      return IC >= vC ? IC : 0
    }

    function iC(CC, FC) {
      const zC = CC.slice(-IC.c.length),
        wC = new Uint32Array(IC.c.length);
      for (let gC = 0; gC < IC.c.length; gC++) {
        var cC;
        const CC = null !== (cC = zC[gC]) && void 0 !== cC ? cC : null,
          IC = null === CC ? void 0 : FC(CC.name);
        void 0 !== IC && (wC[gC] = IC | SC(CC) << 16)
      }
      return wC
    }
    const tC = 15;

    function JC(CC, FC, zC) {
      return zC || !CC && !FC ? "still" : CC && FC ? "glint_animated" : CC ? "glint" : "animated"
    }

    function fC(CC) {
      return CC.some((CC => CC >>> 16 > 0))
    }

    function UC(CC) {
      const FC = void 0 !== CC.pet && null !== (0, yC.j)(CC.pet),
        zC = void 0 !== CC.aura && null !== (0, yC.i)(CC.aura);
      return !(!FC && !zC) || wC.r.some((FC => {
        var zC, IC;
        const wC = CC[FC],
          yC = void 0 === wC || null === (zC = (0, cC.j)(FC, wC)) || void 0 === zC ? void 0 : zC.attachments;
        return null !== (IC = null === yC || void 0 === yC ? void 0 : yC.some((CC => {
          var FC;
          return void 0 !== CC.animation || void 0 !== (0, gC.c)(null !== (FC = CC.texture) && void 0 !== FC ? FC : CC.modelGlb)
        }))) && void 0 !== IC && IC
      }))
    }

    function SC(CC) {
      var FC, zC;
      const IC = null === CC || void 0 === CC || null === (FC = CC.attributes) || void 0 === FC || null === (zC = FC.customAttributes) || void 0 === zC ? void 0 : zC.enchantmentTier,
        wC = "string" === typeof IC ? /^Tier ([1-5])$/.exec(IC) : null;
      return null === wC ? 0 : Number(wC[1])
    }
  },
  40052: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => tC,
      d: () => NC,
      h: () => aC,
      k: () => WC,
      l: () => pC,
      m: () => nC,
      o: () => VC,
      q: () => iC,
      s: () => JC,
      w: () => PC,
      z: () => MC
    });
    var IC = zC(460),
      wC = zC(481),
      cC = zC(467),
      gC = zC(169),
      yC = zC(4813),
      kC = zC(40055),
      GC = zC(5401),
      vC = zC(40046);

    function pC(CC, FC) {
      var zC;
      let {
        player: IC,
        chestOrCreative: wC
      } = CC;
      var cC;
      return FC < IC.length ? null !== (cC = IC[FC]) && void 0 !== cC ? cC : null : null !== (zC = wC[FC - IC.length]) && void 0 !== zC ? zC : null
    }

    function nC(CC, FC) {
      return CC.creative && !CC.chest && FC >= CC.player.length
    }

    function MC(CC, FC) {
      var zC, wC;
      const cC = CC.player.length;
      if (FC >= cC || !CC.chest) return [0, cC - IC.c.length];
      const [gC, yC] = null !== (zC = null === (wC = (0, kC.b)(CC.chest.type)) || void 0 === wC ? void 0 : wC.quickMoveRange) && void 0 !== zC ? zC : [0, CC.chest.numSlots];
      return [cC + gC, cC + yC]
    }

    function NC(CC) {
      var FC;
      return null !== (FC = CC.amount) && void 0 !== FC ? FC : 0
    }

    function iC(CC) {
      return 0 === CC.button || void 0 === CC.button
    }

    function tC(CC) {
      return !!CC.shiftKey
    }

    function JC(CC) {
      return "touches" in CC || "touch" === CC.pointerType || "pen" === CC.pointerType
    }

    function fC(CC, FC) {
      var zC;
      if (void 0 === CC || null !== (zC = FC.customAttributes) && void 0 !== zC && zC.author) return CC;
      const IC = (0, wC.Gc)(CC);
      return IC.every((CC => "string" === typeof CC)) ? CC : IC.map((CC => "string" === typeof CC ? CC : {
        icon: CC.icon,
        style: {
          fontSize: "1.5em"
        }
      }))
    }
    const UC = new Set,
      SC = 50;

    function PC(CC, FC) {
      var zC;
      const IC = null === (zC = CC[FC]) || void 0 === zC ? void 0 : zC.displayName;
      return (0, cC.C)(IC) ? "string" !== typeof FC ? "" : (!UC.has(FC) && UC.size < SC && (UC.add(FC), console.warn(`No item called "${FC}", so its hover shows the name as given`)), FC) : IC
    }

    function WC(CC, FC, zC) {
      var IC, wC, kC, pC, nC, MC, NC, iC, tC, JC, UC, SC, WC, VC;
      const aC = CC.attributes,
        HC = null !== (IC = null === (wC = FC[CC.name]) || void 0 === wC ? void 0 : wC.rootName) && void 0 !== IC ? IC : CC.name,
        RC = null !== (kC = null !== (pC = aC.customDisplayName) && void 0 !== pC ? pC : null === (nC = FC[CC.name]) || void 0 === nC ? void 0 : nC.displayName) && void 0 !== kC ? kC : PC(FC, HC);
      let OC = RC;
      const bC = null === (MC = aC.customAttributes) || void 0 === MC ? void 0 : MC.enchantmentTier;
      bC && (OC = (0, gC.mb)(RC, {
        colour: gC.gb[bC]
      }));
      const xC = null !== (NC = null !== (iC = null !== (tC = fC(aC.customDescription, aC)) && void 0 !== tC ? tC : null === (JC = FC[CC.name]) || void 0 === JC ? void 0 : JC.description) && void 0 !== iC ? iC : null === (UC = FC[HC]) || void 0 === UC ? void 0 : UC.description) && void 0 !== NC ? NC : "";
      let ZC = xC;
      if (null !== (SC = aC.customAttributes) && void 0 !== SC && SC.enchantments) ZC = (0, vC.b)(xC, aC.customAttributes.enchantments, aC.customAttributes.enchantmentData);
      else if (zC[HC]) ZC = (0, gC.mb)(xC), ZC.push({
        str: "\n"
      }), ZC.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (WC = aC.customAttributes) && void 0 !== WC && WC.mobSettings) {
        var EC, QC;
        const CC = aC.customAttributes.mobSettings;
        var DC, uC;
        if (ZC = [], (0, cC.C)(aC.customAttributes.health) || (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: aC.customAttributes.health.toString()
          }), (0, cC.C)(CC.maxHealth) || (ZC.push({
            str: "/"
          }), ZC.push({
            str: CC.maxHealth.toString()
          }))), !(0, cC.C)(CC.attackDamage) && CC.attackDamage > 0 && (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: CC.attackDamage.toString()
          })), !(0, cC.C)(CC.secondaryAttackDamage) && CC.secondaryAttackDamage > 0 && (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: CC.secondaryAttackDamage.toString()
          })), (0, cC.C)(CC.baseRunningSpeed) || (ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: " "
          }), ZC.push({
            str: CC.baseRunningSpeed.toFixed(2)
          })), "Saddled" === CC.metaInfo) ZC.push({
          str: "\n"
        }), ZC.push({
          str: {
            translationKey: "general:has"
          }
        }), ZC.push({
          str: " "
        }), ZC.push({
          icon: null !== (DC = null === (uC = CC.tameInfo) || void 0 === uC ? void 0 : uC.saddleItemName) && void 0 !== DC ? DC : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (ZC.push({
            str: "\n"
          }), ZC.push({
            str: "\n"
          }), CC.petInfo && null !== (EC = CC.tameInfo) && void 0 !== EC && EC.supportsFriendship) {
          const FC = yC.c.getIconsFromFriendshipPoints(CC.petInfo.friendshipPoints);
          for (const CC of FC) ZC.push({
            icon: CC,
            style: {
              fontSize: "1.5em"
            }
          });
          ZC.push({
            str: "\n"
          });
          const zC = yC.c.getMobHungerLevel(CC.petInfo.lastFedAt, (0, GC.y)());
          for (const CC of yC.c.hungerLevelIcons[zC]) ZC.push({
            icon: CC,
            style: {
              fontSize: "1.5em"
            }
          });
          ZC.push({
            str: " "
          }), ZC.push({
            str: yC.c.hungerLevelTranslations[zC],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (CC.tameInfo && null !== (QC = CC.tameInfo) && void 0 !== QC && QC.supportsFriendship) {
          var qC, dC;
          let FC = null !== (qC = CC.tameInfo.likedFoods) && void 0 !== qC ? qC : [];
          ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yC.c.feedTextColours[yC.c.MobFoodType.Superliked]
            }
          }), ZC.push({
            str: " "
          }), null !== (dC = CC.petInfo) && void 0 !== dC && dC.superlikedFoodKnown ? (ZC.push({
            icon: CC.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), FC = FC.filter((FC => FC !== CC.petInfo.superlikedFood))) : ZC.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yC.c.feedTextColours[yC.c.MobFoodType.Liked]
            }
          }), ZC.push({
            str: " "
          });
          for (const CC of FC) ZC.push({
            icon: CC,
            style: {
              fontSize: "1.5em"
            }
          });
          ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yC.c.feedTextColours[yC.c.MobFoodType.Neutral]
            }
          }), ZC.push({
            str: " "
          });
          for (const zC of null !== (hC = CC.tameInfo.neutralFoods) && void 0 !== hC ? hC : []) {
            var hC;
            ZC.push({
              icon: zC,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          ZC.push({
            str: "\n"
          }), ZC.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yC.c.feedTextColours[yC.c.MobFoodType.Disliked]
            }
          }), ZC.push({
            str: " "
          });
          for (const zC of null !== (TC = CC.tameInfo.dislikedFoods) && void 0 !== TC ? TC : []) {
            var TC;
            ZC.push({
              icon: zC,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        ZC.length > 0 ? (ZC.shift(), ZC.unshift(...(0, gC.mb)(xC))) : ZC = (0, gC.mb)(xC)
      }
      return {
        name: OC,
        desc: ZC,
        fontStyle: null !== (VC = aC.customAttributes) && void 0 !== VC && VC.author ? "italic" : "normal"
      }
    }

    function VC(CC, FC, zC, IC) {
      const wC = pC(CC, zC),
        cC = pC(CC, IC);
      if (!wC) return !1;
      const gC = FC[wC.name].armourReduction,
        yC = FC[cC.name].armourReduction;
      if (yC === gC) {
        var kC, GC, vC, nC;
        const CC = null !== (kC = null === (GC = wC.attributes.customAttributes) || void 0 === GC ? void 0 : GC.enchantmentTier) && void 0 !== kC ? kC : "Tier 0",
          FC = null !== (vC = null === (nC = cC.attributes.customAttributes) || void 0 === nC ? void 0 : nC.enchantmentTier) && void 0 !== vC ? vC : "Tier 0";
        return parseInt(CC.replace("Tier ", "")) >= parseInt(FC.replace("Tier ", ""))
      }
      return gC > yC
    }

    function aC(CC) {
      let FC;
      if ("number" === typeof CC) {
        const zC = document.querySelector(`[data-inven-idx="${CC}"]`);
        if (!zC) return null;
        FC = zC.getBoundingClientRect()
      } else FC = CC.getBoundingClientRect();
      return {
        x: FC.left + FC.width / 2,
        y: FC.top + FC.height / 2
      }
    }
  },
  39877: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => iC,
      e: () => tC,
      g: () => JC
    });
    var IC = zC(1644),
      wC = zC(81),
      cC = zC(1812),
      gC = zC(7836),
      yC = zC(1692),
      kC = zC(3494),
      GC = zC(1598),
      vC = zC(5141),
      pC = zC(2808),
      nC = zC(39885),
      MC = zC(2009),
      NC = zC(1449);

    function iC(CC) {
      let {
        show: FC,
        onClose: zC
      } = CC;
      const {
        t: wC
      } = (0, GC.D)(), {
        requestedGameNameWithVariation: cC,
        lobbyName: nC,
        shownLobbyName: iC
      } = (0, pC.k)("connectedGame"), JC = (0, kC.c)(cC, nC, !1);
      return (0, vC.f)() && (0, NC.jsx)(gC.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: FC,
        close: zC,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, NC.jsxs)(IC.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, NC.jsx)(yC.c, {
            children: wC("worldSocial:title")
          }), (0, NC.jsxs)("div", {
            className: "InviteLinkBoxGame",
            children: [(0, NC.jsx)("div", {
              className: "SmallTextBold",
              children: null === JC ? (0, NC.jsx)(MC.b, {}) : JC
            }), (0, NC.jsxs)("div", {
              className: "InviteLinkBoxLobby",
              children: [wC("homePage:lobbyName"), ": ", iC]
            })]
          }), (0, NC.jsx)(tC, {})]
        })
      })
    }

    function tC() {
      const {
        t: CC
      } = (0, GC.D)(), FC = JC(!0);
      return (0, NC.jsx)(nC.b, {
        kind: "link",
        text: FC,
        label: CC("settingsMenu:inviteLink"),
        clickId: "invite_link.copy_link"
      })
    }

    function JC(CC) {
      const [FC, zC] = (0, wC.useState)(null);
      return (0, wC.useEffect)((() => {
        if (!CC) return;
        let FC = !0;
        return (0, cC.w)().then((CC => {
          FC && zC(CC)
        })).catch((CC => {
          console.error("Failed to get invite link:", CC)
        })), () => {
          FC = !1
        }
      }), [CC]), FC
    }
  },
  39885: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(2251),
      kC = zC(29),
      GC = zC(2028),
      vC = zC(5155),
      pC = zC(1992),
      nC = zC(1918),
      MC = zC(1644),
      NC = zC(1449);

    function iC(CC) {
      let {
        kind: FC,
        text: zC,
        label: wC,
        clickId: iC,
        pending: tC = !1,
        extraButton: JC
      } = CC;
      const {
        t: fC
      } = (0, gC.D)(), {
        isTouchScreen: UC
      } = (0, kC.q)(["isTouchScreen"]), [SC] = (0, IC.useState)(UC), [PC, WC] = (0, vC.h)(), VC = (0, IC.useRef)(null), aC = SC && "link" === FC && (0, vC.e)(), HC = CC => {
        null !== zC && (0, vC.g)(zC, {
          useShareSheet: CC,
          shareText: fC("socialBar:worldLinkShareText"),
          onOutcome: CC => {
            if ((0, GC.reportAnalyticsClick)({
                id: iC,
                value: "copied" === CC && "code" === FC ? "code" : CC
              }), "copied" === CC) WC();
            else if ("failed" === CC) {
              var zC;
              null === (zC = VC.current) || void 0 === zC || zC.focus(), yC.f.showMessage({
                translationKey: "partyBar:copyFailed"
              })
            }
          }
        })
      };
      return (0, NC.jsxs)("div", {
        className: cC()("InviteLinkRow", {
          InviteLinkRowShares: aC
        }),
        children: ["code" === FC && (0, NC.jsx)("span", {
          className: "InviteLinkRowCodeLabel",
          children: wC
        }), (0, NC.jsx)(MC.d, {
          as: "input",
          level: 2,
          surface: "input",
          ref: VC,
          className: "InviteLinkRowLink",
          readOnly: !0,
          value: null !== zC && void 0 !== zC ? zC : "",
          "aria-label": wC,
          onFocus: CC => {
            CC.currentTarget.select()
          }
        }), (0, NC.jsxs)(pC.h, {
          className: "InviteLinkRowCopy",
          disabled: tC || null === zC,
          onClick: () => {
            HC(!1)
          },
          children: [(0, NC.jsx)(nC.d, {
            name: PC ? "check" : "copy"
          }), " ", fC(PC ? "general:copied" : "general:copy")]
        }), JC, aC && (0, NC.jsxs)(pC.h, {
          className: "InviteLinkRowShare",
          disabled: tC || null === zC,
          onClick: () => {
            HC(!0)
          },
          children: [(0, NC.jsx)(nC.d, {
            name: "up-from-bracket"
          }), " ", fC("worldSocial:share")]
        })]
      })
    }
  },
  39807: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => JC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(98),
      yC = zC(39810),
      kC = zC(39800),
      GC = zC(11454),
      vC = zC(6171),
      pC = zC(5950),
      nC = zC(1470),
      MC = zC(39817),
      NC = zC(1245),
      iC = zC(6182),
      tC = zC(1449);

    function JC(CC) {
      let {
        tabs: FC,
        value: zC,
        onChange: IC,
        ariaLabel: JC,
        reselectable: fC,
        rowRef: UC,
        swipeable: SC = !1,
        dropdown: PC = !1
      } = CC;
      const WC = (0, cC.useRef)(null),
        VC = null !== UC && void 0 !== UC ? UC : WC,
        {
          tabs: aC,
          body: HC,
          pageTabs: RC
        } = (0, cC.useContext)(kC.g);
      (0, GC.f)(HC, SC && null !== aC, (CC => {
        const wC = FC.findIndex((CC => CC.value === zC)),
          cC = FC[wC + CC];
        void 0 !== cC && IC(cC.value)
      }));
      const OC = (0, NC.q)(nC.t),
        bC = FC.length > 1 && (OC || PC || RC),
        xC = RC && FC.length < 2;
      if ((0, MC.b)(VC, {
          attached: null !== aC && !xC
        }), (0, cC.useLayoutEffect)((() => {
          const CC = VC.current,
            FC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".SegmentedToggleOptionSelected");
          CC && FC && (0, iC.e)(CC, FC, "x")
        }), [zC, aC, VC, bC]), null === aC || xC) return null;
      const ZC = FC.map((CC => ({
        value: CC.value,
        label: (0, tC.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": CC.value,
          children: [(0, tC.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, tC.jsx)(yC.d, {
              icon: CC.icon
            })
          }), (0, tC.jsx)("span", {
            className: "MenuBarTabLabel",
            children: CC.label
          })]
        }),
        ariaLabel: CC.label
      })));
      return (0, gC.createPortal)((0, tC.jsxs)("div", {
        ref: VC,
        className: wC()({
          MenuBarTabsDropdown: bC,
          MenuBarTabs: !bC
        }),
        children: [bC && (0, tC.jsx)(vC.d, {
          options: ZC,
          value: zC,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: CC => {
            IC(CC.value)
          }
        }), !bC && (0, tC.jsx)(pC.d, {
          options: ZC,
          value: zC,
          padTabs: "2",
          ariaLabel: JC,
          reselectable: fC,
          onChange: IC
        })]
      }), aC)
    }
  },
  39802: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => NC,
      f: () => iC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(39800),
      yC = zC(39807),
      kC = zC(39823),
      GC = zC(39831),
      vC = zC(1470),
      pC = zC(1245),
      nC = zC(6182),
      MC = zC(1449);
    const NC = (0, cC.forwardRef)((function(CC, FC) {
      let {
        className: zC,
        bleed: IC = !1,
        clearFoot: cC = !1,
        ...gC
      } = CC;
      return (0, MC.jsx)("div", {
        ref: FC,
        className: wC()("FullScreenMenu", {
          FullScreenMenuBleed: IC,
          FullScreenMenuClearFoot: cC
        }, zC),
        ...gC
      })
    }));

    function iC(CC) {
      let {
        tabs: FC,
        value: zC,
        onChange: IC,
        ariaLabel: NC,
        reselectable: iC = !1,
        swipeable: tC = !1,
        tabsRef: JC,
        tallTabs: fC = !1,
        children: UC
      } = CC;
      const SC = (0, pC.q)(vC.i),
        {
          pageTabs: PC
        } = (0, cC.useContext)(gC.g);
      (0, gC.i)(!SC && !PC);
      const WC = (0, cC.useRef)(null),
        VC = (0, cC.useCallback)((CC => {
          WC.current = CC, null === JC || void 0 === JC || JC(CC)
        }), [JC]);
      return (0, cC.useLayoutEffect)((() => {
        const CC = WC.current,
          FC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".ActiveMenuSideBarBodyTab");
        CC && FC && (0, nC.e)(CC, FC, "y")
      }), [zC, SC]), (0, MC.jsxs)("div", {
        className: wC()("TabbedMenu", {
          TabbedMenuTabsInBar: SC,
          TabbedMenuUnderBar: PC && !SC
        }),
        children: [SC && (0, MC.jsx)(yC.e, {
          tabs: FC,
          value: zC,
          onChange: IC,
          ariaLabel: NC,
          reselectable: iC,
          swipeable: tC,
          dropdown: !0
        }), !SC && (0, MC.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!PC && (0, MC.jsx)(kC.i, {
            place: "tabs"
          }), (0, MC.jsx)("div", {
            ref: VC,
            className: "TabbedMenuTabs",
            children: (0, MC.jsx)(GC.d, {
              items: FC.map((CC => ({
                id: CC.value,
                title: CC.label,
                icon: CC.icon,
                redDot: !1
              }))),
              selectedItemId: zC,
              ariaLabel: NC,
              onClick: CC => {
                (CC !== zC || iC) && IC(CC)
              },
              tall: fC
            })
          })]
        }), (0, MC.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: UC
        })]
      })
    }
  },
  39823: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => iC,
      i: () => tC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(29),
      yC = zC(13956),
      kC = zC(1426),
      GC = zC(1437),
      vC = zC(1435),
      pC = zC(1598),
      nC = zC(1918),
      MC = zC(1992),
      NC = zC(1449);

    function iC(CC) {
      let {
        className: FC,
        labelClassName: zC,
        quiet: IC,
        titled: wC,
        analyticsClick: cC
      } = CC;
      const {
        t: gC
      } = (0, pC.D)(), kC = gC("settingsMenu:exitGame");
      return (0, NC.jsx)(MC.V, {
        quiet: IC,
        className: FC,
        analyticsClick: cC,
        title: wC ? kC : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, yC.c)()
        },
        children: (0, NC.jsxs)("span", {
          className: zC,
          children: [(0, NC.jsx)(nC.d, {
            name: "right-from-bracket"
          }), (0, NC.jsx)("span", {
            className: "LeaveLobbyText",
            children: kC
          })]
        })
      })
    }
    const tC = (0, IC.memo)((function(CC) {
      let {
        place: FC
      } = CC;
      const {
        gameState: zC
      } = (0, gC.q)(["gameState"]), IC = (0, vC.H)((0, GC.b)((0, kC.l)()));
      return "inGame" !== zC || "page" !== (null === IC || void 0 === IC ? void 0 : IC.kind) ? null : (0, NC.jsx)(iC, {
        quiet: !0,
        className: cC()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === FC,
          MenuPageLeaveOnTabs: "tabs" === FC
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === FC,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, vC.r)(IC)
        }
      })
    }))
  },
  40174: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC,
      e: () => JC
    });
    zC(40177);
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(1644),
      kC = zC(1992),
      GC = zC(5531),
      vC = zC(1918),
      pC = zC(5043),
      nC = zC(5905),
      MC = zC(4117),
      NC = zC(1449);

    function iC(CC) {
      let {
        endsAt: FC,
        className: zC,
        children: IC
      } = CC;
      return (0, NC.jsxs)(yC.d, {
        level: 2,
        as: "span",
        className: cC()("NewPlayerDealClock", zC),
        children: [(0, NC.jsx)(vC.d, {
          name: "hourglass"
        }), (0, NC.jsx)(GC.g, {
          toTime: FC
        }), IC]
      })
    }

    function tC(CC) {
      let {
        offered: FC,
        needsLogin: zC,
        busy: IC,
        highlight: wC,
        lit: GC,
        onBuy: vC
      } = CC;
      const {
        t: iC
      } = (0, gC.D)(), {
        pack: tC
      } = FC, JC = (0, nC.d)(FC.package), fC = iC("newPlayerDeal:split", {
        usual: tC.usualGems.toLocaleString(),
        bonus: (tC.gems - tC.usualGems).toLocaleString()
      });
      return (0, NC.jsxs)(yC.d, {
        level: 2,
        className: cC()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: wC
        }),
        children: [(0, NC.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [GC && (0, NC.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, NC.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, NC.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, NC.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, NC.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, NC.jsx)("img", {
            src: MC.d[FC.tier],
            alt: "",
            draggable: !1
          }), (0, NC.jsx)(yC.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: iC("newPlayerDeal:tag")
          })]
        }), (0, NC.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, NC.jsx)(pC.g, {
            className: "NewPlayerDealPackAmount",
            amount: tC.gems
          }), GC && (0, NC.jsx)(yC.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: fC
          }), !GC && (0, NC.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: fC
          })]
        }), (0, NC.jsx)(kC.q, {
          className: "NewPlayerDealBuy",
          loading: IC,
          onClick: vC,
          ariaLabel: iC("newPlayerDeal:buyLabel", {
            amount: tC.gems.toLocaleString(),
            price: JC
          }),
          children: iC(zC ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: JC
          })
        })]
      })
    }

    function JC(CC) {
      let {
        view: FC,
        needsLogin: zC,
        busy: wC,
        highlight: kC,
        lit: GC = !1,
        limitBelow: vC = !0,
        onBuy: pC
      } = CC;
      const {
        t: nC
      } = (0, gC.D)();
      return (0, NC.jsxs)("div", {
        className: cC()("NewPlayerDealPacks", FC.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [FC.packs.map(((CC, FC) => (0, NC.jsxs)(IC.Fragment, {
          children: [FC > 0 && (0, NC.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, NC.jsx)("i", {})
          }), (0, NC.jsx)(tC, {
            offered: CC,
            needsLogin: zC,
            busy: wC,
            highlight: kC === CC.pack.packageId,
            lit: GC,
            onBuy: () => {
              pC(CC)
            }
          })]
        }, CC.pack.packageId))), vC && (0, NC.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, NC.jsx)(yC.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: nC("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40180: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => xC,
      d: () => EC,
      f: () => OC
    });
    zC(40177);
    var IC = zC(5628),
      wC = zC(2028),
      cC = zC(5616),
      gC = zC(5703),
      yC = zC(5777),
      kC = zC(5763),
      GC = zC(5645),
      vC = zC(1598),
      pC = zC(1874),
      nC = zC(1473),
      MC = zC(1992),
      NC = zC(1918),
      iC = zC(5043),
      tC = zC(5539),
      JC = zC(5713),
      fC = zC(5515),
      UC = zC(5523),
      SC = zC(5525),
      PC = zC(1449);
    const WC = new yC.c(GC.getBillingClient, GC.addPurchaseRecordListener);

    function VC(CC, FC) {
      return (null === CC || !(0, fC.w)(CC)) && ((0, wC.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${FC.pack.packageId}`
      }), null !== CC && (0, fC.E)(CC), (0, JC.v)() || xC(FC.pack.gems), !0)
    }

    function aC(CC, FC, zC) {
      const wC = (0, fC.d)(FC);
      switch (CC.kind) {
        case "completed":
          VC(wC, zC);
          break;
        case "pending":
        case "blocked":
          WC.followForPage(CC.intentId, (() => {
            tC.premiumCurrencyWalletStore.refresh(), VC(wC, zC)
          }));
          break;
        case "unknownPackage":
          (0, fC.W)(FC, null);
          break;
        case "failed":
          CC.errorKey === IC.c.newPlayerDealUnavailable && (0, fC.W)(FC, null)
      }
    }
    const HC = "newPlayerDeal";

    function RC(CC, FC) {
      const zC = CC.packs[FC];
      return void 0 === zC ? null : {
        pkg: zC.package,
        hostInput: (0, kC.e)(HC, null)
      }
    }

    function OC(CC, FC) {
      const zC = null === (0, UC.l)() && !FC;
      (0, kC.o)(zC ? RC(CC, 0) : null), (0, kC.o)(zC ? RC(CC, 1) : null)
    }

    function bC(CC) {
      return {
        sku: CC.pack.packageId,
        tier: CC.tier,
        amount: CC.pack.gems,
        bonusPercent: 0,
        package: CC.package
      }
    }

    function xC(CC) {
      pC.NotificationProvider.showCustomPopup({
        body: FC => (0, PC.jsx)(ZC, {
          gems: CC,
          close: FC
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function ZC(CC) {
      let {
        gems: FC,
        close: zC
      } = CC;
      const {
        t: IC
      } = (0, vC.D)();
      return (0, PC.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, PC.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, PC.jsx)(NC.d, {
            name: "circle-check"
          }), (0, PC.jsx)(iC.g, {
            amount: FC
          }), (0, PC.jsx)("span", {
            children: IC("newPlayerDeal:added")
          })]
        }), (0, PC.jsx)(MC.q, {
          className: "NewPlayerDealAddedOk",
          onClick: zC,
          children: IC("general:ok")
        })]
      })
    }

    function EC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: zC
      } = (0, nC.d)(), IC = (CC, zC) => {
        FC(), (0, cC.e)(CC, zC, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: wC,
        notice: yC,
        buy: kC
      } = (0, gC.b)(IC), vC = (0, GC.usePageBillingEligible)(zC), pC = (0, UC.l)(), MC = null === pC ? !vC : pC.guest && !zC.isLoggedIn();
      return {
        purchaseUnderWay: wC,
        notice: yC,
        needsLogin: MC,
        buyPack: function(FC, wC) {
          (0, fC.N)("new_player_deal.buy", (0, SC.d)(FC.arm, CC, wC.pack.packageId)), null === pC ? kC(bC(wC), null, HC, {
            followPending: !1
          }).then((CC => {
            aC(CC, zC, wC)
          })) : MC ? IC(wC.pack.packageId, null) : VC((0, fC.d)(zC), wC) && (0, JC.v)() && (0, JC.I)({
            amount: wC.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: wC.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40240: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => HC,
      g: () => OC,
      k: () => RC
    });
    var IC = zC(81),
      wC = zC(481),
      cC = zC(5096),
      gC = zC(1644),
      yC = zC(1992),
      kC = zC(1918),
      GC = zC(1598),
      vC = zC(29),
      pC = zC(1435),
      nC = zC(40249),
      MC = zC(11113),
      NC = zC(40254);
    const iC = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function tC(CC, FC) {
      const zC = 0 === CC.kills ? null : FC(1 === CC.kills && CC.finalKill ? "postMatch:potgFinalKill" : iC[Math.min(CC.kills, iC.length - 1)]);
      if (0 === CC.beds) return null !== zC && void 0 !== zC ? zC : "";
      if (null === zC) return 1 === CC.beds ? FC("postMatch:potgBedBreak") : FC("postMatch:potgBedBreaks", {
        count: String(CC.beds)
      });
      const IC = 1 === CC.beds ? FC("postMatch:potgBedBreakJoined") : FC("postMatch:potgBedBreaks", {
        count: String(CC.beds)
      });
      return FC("postMatch:potgKillsAndBeds", {
        kills: zC,
        beds: IC
      })
    }
    var JC = zC(40261),
      fC = zC(1449);
    let UC = null;
    const SC = new Set;

    function PC(CC) {
      UC = CC;
      for (const FC of SC) FC()
    }

    function WC() {
      const [CC, FC] = (0, IC.useState)(UC);
      return (0, IC.useEffect)((() => {
        const CC = () => {
          FC(UC)
        };
        return SC.add(CC), CC(), () => {
          SC.delete(CC)
        }
      }), []), CC
    }

    function VC() {
      const CC = RC(),
        FC = WC(),
        zC = (0, JC.j)(),
        IC = (0, nC.g)(),
        {
          isUiHidden: wC
        } = (0, vC.q)(["isUiHidden"]);
      return null === CC || FC === CC.key || zC || IC || wC ? null : CC
    }

    function aC() {
      const {
        isTouchScreen: CC,
        menuStack: FC
      } = (0, vC.q)(["isTouchScreen", "menuStack"]);
      return !CC && (0, pC.g)(FC) && !(0, pC.k)(FC, wC.v.SHOP) && !(0, pC.k)(FC, wC.v.WORLD_CODE)
    }

    function HC() {
      const CC = VC(),
        FC = aC(),
        {
          crosshairGameView: zC
        } = (0, vC.q)(["crosshairGameView"]);
      return null === CC || !FC || zC ? null : (0, fC.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, fC.jsx)(OC, {
          offer: CC,
          close: () => {
            PC(CC.key)
          }
        })
      })
    }

    function RC() {
      const CC = (0, cC.l)("matchReplay");
      return null !== CC && (0, MC.i)(CC.key) ? null : CC
    }

    function OC(CC) {
      let {
        offer: FC,
        close: zC
      } = CC;
      const {
        t: IC
      } = (0, GC.D)();
      return (0, fC.jsxs)(gC.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== FC.play && (0, fC.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, fC.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: IC("postMatch:playOfTheGame", {
              name: FC.play.name
            })
          }), (0, fC.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: tC(FC.play, IC)
          })]
        }), (0, fC.jsxs)(yC.k, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var CC, zC;
            (0, MC.o)(FC.key, null !== (CC = null === (zC = FC.play) || void 0 === zC ? void 0 : zC.playerEntityId) && void 0 !== CC ? CC : null).catch(NC.h)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, fC.jsx)(kC.d, {
            name: "play"
          }), " ", null !== FC.play ? IC("postMatch:watch") : IC("postMatch:watchMatch")]
        }), void 0 !== zC && (0, fC.jsx)(yC.m, {
          className: "MatchReplayCardClose",
          onClick: zC,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  40261: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => tC,
      f: () => JC,
      j: () => kC,
      k: () => vC,
      m: () => nC,
      n: () => iC
    });
    var IC = zC(81),
      wC = zC(1697),
      cC = zC(29);
    let gC = !1;
    const yC = new wC.b;

    function kC() {
      const [CC, FC] = (0, IC.useState)(gC);
      return (0, IC.useEffect)((() => (FC(gC), yC.add(FC))), []), CC
    }
    const GC = 800;

    function vC(CC) {
      return UC(CC + GC)
    }
    const pC = 600;

    function nC(CC) {
      return UC(CC + pC)
    }
    let MC = 0,
      NC = 0;

    function iC(CC) {
      (0, IC.useEffect)((() => {
        if (CC) return fC(MC + 1, NC), () => {
          fC(MC - 1, NC)
        }
      }), [CC])
    }

    function tC(CC) {
      (0, IC.useEffect)((() => {
        if (CC) return cC.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          cC.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [CC])
    }

    function JC(CC) {
      (0, IC.useEffect)((() => {
        if (CC) return fC(MC, NC + 1), () => {
          fC(MC, NC - 1)
        }
      }), [CC])
    }

    function fC(CC, FC) {
      MC = CC, NC = FC, cC.b.set({
        isUiHiddenByPostMatch: CC > 0
      });
      const zC = CC + FC > 0;
      zC !== gC && (gC = zC, yC.forEach((CC => {
        CC(zC)
      })))
    }

    function UC(CC) {
      const [FC, zC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        const FC = CC - performance.now();
        if (FC <= 0) return void zC(CC);
        const IC = window.setTimeout((() => {
          zC(CC)
        }), FC);
        return () => {
          window.clearTimeout(IC)
        }
      }), [CC]), FC === CC || performance.now() >= CC
    }
  },
  39990: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => GC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(2808),
      yC = zC(1449);

    function kC(CC) {
      const FC = Math.floor(CC / 3600),
        zC = Math.floor(CC % 3600 / 60),
        IC = Math.floor(CC % 60),
        wC = `${zC.toString().padStart(2,"0")}:${IC.toString().padStart(2,"0")}`;
      return FC > 0 ? `${FC}:${wC}` : wC
    }
    const GC = (0, IC.memo)((function(CC) {
      let {
        className: FC
      } = CC;
      const {
        recording: zC,
        seconds: IC
      } = (0, gC.k)("replayRecorder");
      return zC ? (0, yC.jsxs)("div", {
        className: cC()("RecordingIndicator", FC),
        "data-camera-keeper": "",
        children: [(0, yC.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, yC.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, yC.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: kC(IC)
        })]
      }) : null
    }))
  },
  40254: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      h: () => yC,
      k: () => gC
    });
    var IC = zC(1874),
      wC = zC(11124);
    const cC = "Failed to load recording";

    function gC(CC, FC, zC) {
      var cC;
      console.error(FC), IC.NotificationProvider.showAlertPopup({
        title: CC,
        subtitle: null !== (cC = (0, wC.l)(FC)) && void 0 !== cC ? cC : zC,
        confirmText: "OK"
      })
    }

    function yC(CC) {
      gC(cC, CC, wC.d.cantOpen.text)
    }
  },
  40249: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => gC
    });
    var IC = zC(2808),
      wC = zC(5607),
      cC = zC(7404);

    function gC() {
      const CC = (0, cC.o)(),
        FC = (0, IC.j)("replay", (CC => null !== CC));
      return CC || FC
    }

    function yC() {
      const CC = gC(),
        FC = (0, wC.h)(cC.j),
        zC = (0, IC.j)("connectedGame", (CC => CC.replay));
      return CC || FC || zC
    }
  },
  40207: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1449);
    const gC = 21,
      yC = 2 * Math.PI * gC;

    function kC(CC) {
      let {
        tier: FC,
        state: zC,
        progress: IC,
        size: kC = "large"
      } = CC;
      const GC = wC()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === kC,
        SeasonPassTierNodeLarge: "large" === kC,
        SeasonPassTierNodeReached: "reached" === zC,
        SeasonPassTierNodeEarning: "earning" === zC
      });
      if ("earning" !== zC || "large" === kC) return (0, cC.jsx)("span", {
        className: GC,
        children: (0, cC.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: FC
        })
      });
      const vC = Math.max(0, Math.min(1, IC));
      return (0, cC.jsxs)("span", {
        className: GC,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * vC),
        children: [(0, cC.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, cC.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, cC.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: gC
          }), (0, cC.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: gC,
            strokeDasharray: `${vC*yC} ${yC}`,
            transform: "rotate(-90 28 28)"
          }), (0, cC.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, cC.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: FC
        })]
      })
    }
  },
  8933: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => JC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(8895),
      yC = zC(2009),
      kC = zC(1598),
      GC = zC(6964),
      vC = zC(7118),
      pC = zC(1918),
      nC = zC(6969),
      MC = zC(8940),
      NC = zC(8958),
      iC = zC(1449);

    function tC(CC, FC) {
      const IC = CC.modelOverrides;
      IC && zC.e(304).then((() => zC(40288))).then((zC => {
        let {
          packDisplayName: wC,
          refusedPackModels: cC,
          packModelSummary: gC
        } = zC;
        const yC = wC(CC.metaData),
          kC = gC(yC, cC(yC, IC, !1));
        kC && FC(kC)
      })).catch((CC => {
        console.error("Checking the texture pack's models failed:", CC)
      }))
    }

    function JC(CC) {
      let {
        folderName: FC,
        onTexturePackUpdated: zC,
        disabled: wC = !1,
        maxFileSizeMb: JC,
        packOwner: fC
      } = CC;
      const {
        t: UC
      } = (0, kC.D)(), [SC, PC] = (0, IC.useState)(!1), [WC, VC] = (0, IC.useState)(null), [aC, HC] = (0, IC.useState)([]), RC = (0, IC.useRef)(null);
      async function OC(CC) {
        PC(!0), HC([]), RC.current = null;
        try {
          const {
            texturePackJson: FC,
            warnings: IC
          } = await (0, GC.k)(CC);
          if ("customGame" === fC && (0, vC.m)(FC)) return void VC(UC(vC.e));
          if (void 0 !== JC) {
            const CC = JSON.stringify(FC).length / 1048576;
            if (CC > JC) return void VC(UC("customTexturePack:packTooBig", {
              size: CC.toFixed(1),
              max: JC
            }))
          }
          VC(null);
          const wC = IC.map((CC => {
            let {
              translationKey: FC,
              params: zC
            } = CC;
            return (0, MC.g)(UC, FC, zC)
          }));
          HC(wC), zC(FC), RC.current = FC, tC(FC, (CC => {
            RC.current === FC && HC([...wC, CC])
          }))
        } catch (FC) {
          if (FC instanceof nC.b) {
            const CC = "customTexturePack:invalidPack" !== FC.translationKey || (0, NC.d)() ? FC.translationKey : "customTexturePack:invalidPackZip";
            VC((0, MC.g)(UC, CC, FC.params))
          } else console.error("Couldn't read the texture pack", FC), VC(UC("customTexturePack:errorTitle"))
        } finally {
          PC(!1)
        }
      }
      const {
        getRootProps: bC,
        getInputProps: xC,
        isDragActive: ZC,
        open: EC
      } = (0, gC.e)({
        onDrop: OC,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: wC
      });
      return (0, iC.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, iC.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [UC("settingsMenu:customTextureWarning"), ".", (0, iC.jsx)("br", {}), UC("settingsMenu:viewDocumentation"), ":", " ", (0, iC.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), WC && (0, iC.jsxs)("div", {
          className: "CustomTextureError",
          children: [UC("general:error"), ": ", WC]
        }), aC.length > 0 && (0, iC.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, iC.jsx)("div", {
            children: UC("customTexturePack:loadedWithSkips")
          }), aC.map((CC => (0, iC.jsx)("div", {
            children: CC
          }, CC)))]
        }), (0, iC.jsxs)("div", {
          ...bC({
            className: cC()("CustomTextureFolderUpload", {
              ActiveDrag: ZC,
              Disabled: wC
            })
          }),
          children: [(0, iC.jsx)("input", {
            ...xC({
              webkitdirectory: "true"
            })
          }), SC && (0, iC.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, iC.jsx)(yC.b, {})
          }), !SC && !ZC && FC && (0, iC.jsxs)(iC.Fragment, {
            children: [(0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, iC.jsx)(pC.d, {
                name: "folder-image"
              })
            }), (0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: FC
            })]
          }), !SC && (ZC || !FC) && (0, iC.jsxs)(iC.Fragment, {
            children: [(0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, iC.jsx)(pC.d, {
                name: "up-from-bracket"
              })
            }), (0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: UC((0, NC.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !SC && (0, iC.jsx)(NC.b, {
            disabled: wC,
            openFolderPicker: EC,
            onFiles: CC => {
              OC(CC)
            }
          })]
        })]
      })
    }
  },
  8958: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      d: () => GC
    });
    var IC = zC(81),
      wC = zC(1992),
      cC = zC(1598),
      gC = zC(119),
      yC = zC(6899),
      kC = zC(1449);

    function GC() {
      return !(0, gC.isMobile)()
    }

    function vC(CC) {
      let {
        disabled: FC,
        openFolderPicker: zC,
        onFiles: gC
      } = CC;
      const {
        t: vC
      } = (0, cC.D)(), pC = (0, IC.useRef)(null);
      return (0, kC.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, kC.jsx)("input", {
          ref: pC,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(CC) {
            const FC = Array.from(CC.target.files);
            CC.target.value = "", gC(FC)
          }
        }), GC() && (0, kC.jsx)(wC.h, {
          disabled: FC,
          onClick: zC,
          children: vC("general:chooseFolder")
        }), (0, kC.jsx)(wC.h, {
          disabled: FC,
          onClick: () => {
            (0, yC.f)(pC.current)
          },
          children: vC("general:chooseZip")
        })]
      })
    }
  },
  39699: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => MC
    });
    var IC = zC(81),
      wC = zC(1631),
      cC = zC(1598),
      gC = zC(119),
      yC = zC(39701),
      kC = zC(1473),
      GC = zC(1992),
      vC = zC(2346),
      pC = zC(1918),
      nC = zC(1449);

    function MC(CC) {
      var FC;
      let {
        onRenamed: zC,
        passEscape: MC = !1,
        autoFocus: NC = !1
      } = CC;
      const {
        t: iC
      } = (0, cC.D)(), {
        userContext: tC
      } = (0, kC.d)(), [JC, fC] = (0, IC.useState)(null !== (FC = tC.getPlayerName()) && void 0 !== FC ? FC : ""), [UC, SC] = (0, IC.useState)(null), [PC, WC] = (0, IC.useState)(!1), VC = (0, IC.useRef)(null), aC = (0, IC.useRef)(zC);
      aC.current = zC;
      const HC = (0, IC.useRef)(!0);

      function RC(CC) {
        CC !== JC && ((0, wC.i)(CC) ? (CC = (0, wC.l)(CC), SC(iC("homePage:nameCharacters"))) : SC(null), VC.current && VC.current.value.slice(0, wC.g) !== CC && (VC.current.value = CC), fC(CC))
      }
      return (0, IC.useEffect)((() => (HC.current = !0, () => {
        HC.current = !1
      })), []), (0, IC.useEffect)((() => {
        var CC;
        fC(null !== (CC = tC.getPlayerName()) && void 0 !== CC ? CC : "")
      }), [tC]), (0, IC.useEffect)((() => {
        const CC = VC.current;
        NC && CC && (CC.focus(), CC.setSelectionRange(CC.value.length, CC.value.length))
      }), []), (0, nC.jsxs)(nC.Fragment, {
        children: [(0, nC.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, nC.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [gC.featureFlags.canChangeName && (0, nC.jsx)(vC.e, {
              className: "EnterName",
              placeholderText: iC("homePage:enterName"),
              maxLength: wC.g,
              defaultValue: JC,
              onValueChange: CC => {
                RC(CC)
              },
              forcedText: PC || !gC.featureFlags.canChangeName ? JC : null,
              blurOnEnter: !0,
              passEscape: MC,
              domRef: VC
            }), (0, nC.jsx)(GC.h, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                RC((0, wC.e)())
              },
              children: (0, nC.jsx)(pC.d, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !gC.featureFlags.canChangeName && (0, nC.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, wC.d)(JC, !gC.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, nC.jsx)(GC.h, {
            className: "ChooseNameButton",
            disabled: PC || JC === tC.getPlayerName(),
            onClick: () => {
              JC.length < wC.h ? SC(iC("homePage:changeNameMinLengthError", {
                length: wC.h
              })) : JC.length > wC.g ? SC(iC("homePage:changeNameMaxLengthError", {
                length: wC.g
              })) : (WC(!0), SC(null), (0, yC.i)(tC, JC).then((CC => {
                var FC;
                "changed" === CC.outcome && (null === (FC = aC.current) || void 0 === FC || FC.call(aC, CC.name));
                HC.current && (WC(!1), "taken" === CC.outcome ? SC(iC("homePage:nameTaken")) : "refused" === CC.outcome ? SC(CC.message) : "failed" === CC.outcome && SC(iC((0, yC.e)(CC.failure))))
              })))
            },
            children: iC("general:choose")
          })]
        }), UC && (0, nC.jsx)("div", {
          className: "ChooseAccNameError",
          children: UC
        })]
      })
    }
  },
  8928: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => iC,
      f: () => tC
    });
    var IC = zC(6964),
      wC = zC(3244),
      cC = zC(81),
      gC = zC(1420),
      yC = zC.n(gC),
      kC = zC(1644),
      GC = zC(2009),
      vC = zC(6956),
      pC = zC(1874),
      nC = zC(8933),
      MC = zC(8961),
      NC = zC(1449);

    function iC() {
      var CC;
      const [, FC] = (0, cC.useReducer)((CC => CC + 1), 0);

      function zC(CC) {
        vC.c.setFromJson(CC, "player");
        const zC = vC.c.saveTexturePack(),
          IC = vC.c.toJson();
        zC.then((CC => {
          CC && (0, MC.e)(IC)
        })), FC()
      }
      async function gC(CC) {
        if (vC.c.getId() !== CC.metaData.id) {
          if (vC.c.getId() === wC.l.CUSTOM && vC.c.getFromFolderName()) {
            const CC = pC.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await CC.getResult()) return
          }
          zC(CC)
        }
      }
      const yC = IC.e,
        kC = [yC, ...Object.values(wC.l).filter((CC => CC !== yC))];
      return (0, NC.jsx)(NC.Fragment, {
        children: (0, NC.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, NC.jsx)("div", {
            className: "TexturePackList",
            children: kC.map((CC => (0, NC.jsx)(tC, {
              id: CC,
              isSelected: CC === vC.c.getId(),
              setSelected: gC
            }, CC)))
          }), vC.c.getId() === wC.l.CUSTOM && (0, NC.jsx)(nC.d, {
            folderName: null !== (CC = vC.c.getFromFolderName()) && void 0 !== CC ? CC : null,
            onTexturePackUpdated: function(CC) {
              zC(CC)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function tC(CC) {
      let {
        id: FC,
        isSelected: zC,
        setSelected: gC,
        disabled: vC = !1
      } = CC;
      const [pC, nC] = (0, cC.useState)(!0), [MC, iC] = (0, cC.useState)(""), [tC, JC] = (0, cC.useState)(""), [fC, UC] = (0, cC.useState)(""), SC = (0, cC.useRef)({});
      return (0, cC.useEffect)((() => {
        (0, IC.i)(FC).then((CC => {
          var FC;
          CC && (SC.current = CC, nC(!1), iC(SC.current.metaData.name), JC(SC.current.metaData.author), UC(null !== (FC = SC.current.metaData.previewImage) && void 0 !== FC ? FC : ""))
        })).catch((CC => {
          console.warn(`Failed to fetch texture pack ${FC}`, CC)
        }))
      }), [FC]), (0, NC.jsxs)(kC.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": vC || void 0,
        className: yC()("TexturePack", {
          Selected: zC,
          Custom: FC === wC.l.CUSTOM,
          Disabled: vC
        }),
        onClick: () => {
          pC || vC || gC(SC.current)
        },
        children: [(0, NC.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: fC ? `url(${fC})` : void 0
          }
        }), pC && (0, NC.jsx)("div", {
          className: "TexturePackName",
          children: (0, NC.jsx)(GC.b, {})
        }), !pC && MC && (0, NC.jsx)("div", {
          className: "TexturePackName",
          children: MC
        }), !pC && tC && (0, NC.jsx)("div", {
          className: "TexturePackAuthor",
          children: tC
        })]
      })
    }
  },
  8940: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      e: () => gC,
      g: () => cC
    });
    var IC = zC(8946);
    const wC = [CC => CC.strict ? "strict" : "nonStrict", CC => CC.program];

    function cC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const IC = {};
      for (const wC in zC) IC[wC] = `\0${wC}\0`;
      return CC(FC, IC).replace(/\0(\w+)\0/g, ((CC, FC) => zC[FC]))
    }

    function gC(CC) {
      return null === CC.file ? null : CC.line > 0 ? `${CC.file}:${CC.line}` : CC.file
    }

    function yC(CC) {
      const FC = new Map(CC.map((CC => [kC(CC).join("."), CC])));
      if (0 === FC.size) return [];
      const zC = vC([...FC.values()]);
      return 0 === zC[0].length ? [] : zC
    }

    function kC(CC) {
      return wC.map((FC => FC(CC)))
    }
    const GC = wC.map((CC => new Set(IC.h.map(CC)).size));

    function vC(CC) {
      const FC = wC.map((FC => new Set(CC.map(FC)))),
        zC = FC.reduce(((CC, FC) => CC * FC.size), 1),
        IC = FC.every(((CC, FC) => 1 === CC.size || CC.size === GC[FC]));
      if (zC === CC.length && IC) return [wC.filter(((CC, zC) => 1 === FC[zC].size)).map((FC => FC(CC[0])))];
      let cC = null;
      for (let gC = 0; gC < wC.length; gC++) {
        if (1 === FC[gC].size) continue;
        const zC = pC(CC, wC[gC]).flatMap(vC);
        (null === cC || zC.length < cC.length) && (cC = zC)
      }
      return cC
    }

    function pC(CC, FC) {
      const zC = new Map;
      for (const wC of CC) {
        var IC;
        const CC = FC(wC);
        zC.set(CC, [...null !== (IC = zC.get(CC)) && void 0 !== IC ? IC : [], wC])
      }
      return [...zC.values()]
    }
  },
  40061: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC
    });
    var IC = zC(1644),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(2028),
      yC = zC(2020),
      kC = zC(2955),
      GC = zC(2715),
      vC = zC(1449);

    function pC(CC) {
      return Array.isArray(CC) ? CC.map((CC => "object" === typeof CC && "style" in CC && CC.style ? {
        ...CC,
        style: {
          ...CC.style,
          colour: void 0,
          color: void 0
        }
      } : CC)) : CC
    }

    function nC(CC) {
      var FC, zC;
      let {
        title: wC,
        buttonText: nC,
        onClick: MC,
        analyticsClick: NC,
        touchPressOn: iC,
        compact: tC = !1
      } = CC;
      return (0, vC.jsxs)(IC.d, {
        level: 2,
        className: cC()("ShopHyperOffer", {
          Compact: tC
        }),
        "data-pad-focusable": !0,
        ...(0, gC.getAnalyticsClickAttributes)(NC),
        ...iC ? (0, yC.d)(MC, iC) : {
          onClick: MC
        },
        children: [(0, vC.jsx)(kC.c, {
          className: "ShopHyperOfferLogo"
        }), (0, vC.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, vC.jsx)(GC.d, {
            text: null !== (FC = pC(wC)) && void 0 !== FC ? FC : ""
          })
        }), !tC && void 0 !== nC && (0, vC.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, vC.jsx)(GC.d, {
            text: null !== (zC = pC(nC)) && void 0 !== zC ? zC : ""
          })
        })]
      })
    }
  },
  39711: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      h: () => vC
    });
    var IC = zC(1598),
      wC = zC(119),
      cC = zC(8020),
      gC = zC(1473),
      yC = zC(1992),
      kC = zC(1918),
      GC = zC(1449);

    function vC(CC) {
      return wC.featureFlags.useLogin && (null !== CC.loggedInInfo || CC.isLoggedIn())
    }

    function pC(CC) {
      let {
        className: FC
      } = CC;
      const {
        t: zC
      } = (0, IC.D)(), {
        userContext: wC
      } = (0, gC.d)();
      return vC(wC) ? (0, GC.jsxs)(yC.V, {
        onClick: () => {
          (0, cC.e)(wC.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: wC.type
        },
        className: FC,
        children: [(0, GC.jsx)(kC.d, {
          name: "right-from-bracket"
        }), zC("auth:signOut")]
      }) : null
    }
  },
  39720: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => JC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(7934),
      gC = zC(1598),
      yC = zC(1918),
      kC = zC(1992),
      GC = zC(2052),
      vC = zC(1874),
      pC = zC(5280),
      nC = zC(1644),
      MC = zC(1449);
    const NC = {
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

    function iC(CC) {
      let {
        platform: FC
      } = CC;
      const zC = "youtube" === FC;
      return (0, MC.jsxs)("span", {
        className: wC()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: zC
        }),
        children: [zC && (0, MC.jsx)(pC.e, {
          variant: "white"
        }), !zC && (0, MC.jsx)(yC.d, {
          name: NC[FC].icon,
          kit: "brands"
        })]
      })
    }

    function tC(CC) {
      let {
        platform: FC,
        link: zC,
        editable: IC,
        userContext: wC,
        onLinksUpdated: pC
      } = CC;
      const {
        t: tC
      } = (0, gC.D)(), JC = NC[FC];
      if (!zC && !IC) return null;

      function fC() {
        var CC;
        if (!wC || !pC) return;
        vC.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: JC.name
            }
          },
          prefixText: cC.u[FC],
          placeholderText: "playBloxd",
          initialValue: null !== (CC = null === zC || void 0 === zC ? void 0 : zC.handle) && void 0 !== CC ? CC : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: zC ? "general:remove" : void 0
        }).getResult().then((async CC => {
          if ("notificationTornDown" !== CC && null !== CC) try {
            "submit" === CC.type ? await GC.d.setSocialLink(wC, FC, CC.value) : await GC.d.clearSocialLink(wC, FC), pC()
          } catch (zC) {
            console.error("Failed to update social link", zC), vC.NotificationProvider.showAlertPopup({
              title: zC.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (zC) {
        const CC = `@${zC.handle}`;
        return (0, MC.jsxs)(nC.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": JC.color
          },
          href: zC.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, MC.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, MC.jsx)(iC, {
              platform: FC
            }), (0, MC.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, MC.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: CC
              })
            })]
          }), IC && (0, MC.jsx)(nC.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, kC.mb)({
              stopPropagation: !0
            }),
            onClick: CC => {
              CC.stopPropagation(), CC.preventDefault(), fC()
            },
            children: (0, MC.jsx)(yC.d, {
              name: "pen-to-square"
            })
          }), !IC && (0, MC.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, MC.jsx)(yC.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, MC.jsxs)(nC.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": JC.color
        },
        ...(0, kC.mb)(),
        onClick: () => {
          fC()
        },
        children: [(0, MC.jsx)(iC, {
          platform: FC
        }), (0, MC.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, MC.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: JC.name
          }), (0, MC.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: tC("homePage:profileSocialLinkAdd")
          })]
        }), (0, MC.jsx)(nC.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, MC.jsx)(yC.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function JC(CC) {
      let {
        socialLinks: FC,
        editable: zC = !1,
        userContext: IC,
        onLinksUpdated: wC
      } = CC;
      if (!zC && 0 === FC.length) return null;
      const gC = new Map(FC.map((CC => [CC.platform, CC]))),
        yC = zC ? cC.t : FC.map((CC => CC.platform));
      return (0, MC.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, MC.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: yC.map((CC => (0, MC.jsx)(tC, {
            platform: CC,
            link: gC.get(CC),
            editable: zC,
            userContext: IC,
            onLinksUpdated: wC
          }, CC)))
        })
      })
    }
  },
  40142: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => wC
    });
    var IC = zC(1449);

    function wC(CC) {
      let {
        title: FC
      } = CC;
      return (0, IC.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, IC.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: FC
        })
      })
    }
  },
  39666: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      prefetchStoreOffers: () => yC
    });
    var IC = zC(29),
      wC = zC(5639),
      cC = zC(2486),
      gC = zC(11001);

    function yC(CC) {
      let FC = !1;
      (0, cC.f)((() => {
        (0, wC.l)();
        (FC || void 0 === CC ? "landingPage" === IC.b.get("gameState") : CC) && (0, gC.b)()
      })), FC = !0
    }
  },
  40037: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    var IC = zC(7843),
      wC = zC(7833);

    function cC(CC) {
      let {
        children: FC,
        showing: zC,
        globallyUniqueKey: cC,
        alwaysMountChildren: gC = !1,
        doGameplayStartStopOnShow: yC = !0,
        keepsMovement: kC = !1
      } = CC;
      return (0, wC.b)(!0, zC, cC, kC), (0, IC.d)(yC, zC), zC || gC ? FC : null
    }
  },
  39831: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1918),
      gC = zC(3053),
      yC = zC(1992),
      kC = zC(39810),
      GC = zC(1449);

    function vC(CC) {
      let {
        items: FC,
        link: zC,
        onClick: IC,
        selectedItemId: vC,
        padStartsOnTab: pC = !0,
        ariaLabel: nC,
        tall: MC = !1
      } = CC;
      return (0, GC.jsxs)("div", {
        className: wC()("MenuSideBarBody", {
          MenuSideBarBodyTall: MC
        }),
        "data-pad-tabs": "2",
        children: [(0, GC.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": nC,
          children: FC.map((CC => (0, GC.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": CC.id,
            "data-pad-selected": vC === CC.id ? "true" : void 0,
            "data-pad-default-focus": pC && vC === CC.id || void 0,
            "aria-pressed": vC === CC.id,
            className: wC()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: vC === CC.id
            }),
            onMouseDown: yC.jb,
            onClick: () => {
              IC(CC.id)
            },
            children: [void 0 !== CC.icon && (0, GC.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, GC.jsx)(kC.d, {
                icon: CC.icon
              })
            }), (0, GC.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: CC.title
            }), CC.redDot && (0, GC.jsx)(gC.b, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, CC.id)))
        }), zC && (0, GC.jsxs)("div", {
          ...(0, yC.mb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: zC.onClick,
          children: [(0, GC.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, GC.jsx)(cC.d, {
              name: zC.faIcon
            })
          }), (0, GC.jsx)("div", {
            children: zC.title
          }), (0, GC.jsx)(cC.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  40089: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1449);

    function gC(CC) {
      let {
        owned: FC,
        total: zC
      } = CC;
      return zC <= 1 ? null : (0, cC.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: zC
        }, ((CC, zC) => (0, cC.jsx)("span", {
          className: wC()("TierPip", {
            Filled: zC < FC
          })
        }, zC)))
      })
    }
  },
  40111: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(162),
      wC = zC(2808),
      cC = zC(5096),
      gC = zC(3494);

    function yC() {
      const {
        requestedGameNameWithVariation: CC,
        gameNameWithVariation: FC,
        lobbyName: zC
      } = (0, wC.k)("connectedGame"), yC = (0, gC.c)(CC, zC, !1), kC = (0, cC.l)("customVariationTitle") || (0, IC.r)(FC || CC || "");
      return null !== yC && kC ? `${yC} ${kC}` : yC
    }
  },
  40222: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(81),
      wC = zC(29),
      cC = zC(1981);

    function gC(CC) {
      const [FC, zC] = (0, IC.useState)((() => wC.b.get("clientEscMenuOptions")[CC]));
      return (0, cC.d)("appManagerUpdated|clientEscMenuOptions", (FC => {
        zC(FC[CC])
      })), FC
    }
  },
  11299: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC
    });
    var IC = zC(81),
      wC = zC(53);

    function cC(CC, FC) {
      var zC;
      const [cC, gC] = (0, IC.useState)(null !== (zC = wC.k.getItem(CC)) && void 0 !== zC ? zC : FC);
      return [cC, FC => {
        wC.k.setItem(CC, FC), gC(FC)
      }]
    }
  },
  40113: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC
    });
    var IC = zC(81),
      wC = zC(1021);
    const cC = 2e3,
      gC = 1e3;

    function yC(CC) {
      let {
        idleOnly: FC = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [zC, yC] = (0, IC.useState)(CC);
      return CC && !zC && yC(!0), (0, IC.useEffect)((() => {
        if (zC) return;
        if (FC) return (0, wC.d)() ? (0, wC.g)((() => {
          yC(!0)
        })) : void 0;
        let CC = !0;
        const IC = () => {
            CC && (CC = !1, yC(!0))
          },
          kC = "function" === typeof window.requestIdleCallback,
          GC = kC ? window.requestIdleCallback(IC, {
            timeout: cC
          }) : void 0,
          vC = setTimeout(IC, kC ? cC : gC);
        return () => {
          CC = !1, clearTimeout(vC), void 0 !== GC && window.cancelIdleCallback(GC)
        }
      }), [zC, FC]), zC
    }
  },
  40235: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(81);

    function wC(CC, FC) {
      (0, IC.useLayoutEffect)((() => {
        if (!FC) return;
        const zC = document.documentElement.classList;
        return zC.add(CC), () => {
          zC.remove(CC)
        }
      }), [CC, FC])
    }
  },
  39817: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(81);

    function wC(CC) {
      let {
        attached: FC = !0,
        onWheel: zC
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const wC = (0, IC.useRef)(zC);
      wC.current = zC, (0, IC.useEffect)((() => {
        if (!FC) return;
        const zC = CC.current;

        function IC(CC) {
          var FC;
          null === (FC = wC.current) || void 0 === FC || FC.call(wC), Math.abs(CC.deltaY) <= Math.abs(CC.deltaX) || zC.scrollWidth <= zC.clientWidth || (CC.preventDefault(), zC.scrollLeft += CC.deltaY)
        }
        return zC.addEventListener("wheel", IC, {
          passive: !1
        }), () => {
          zC.removeEventListener("wheel", IC)
        }
      }), [CC, FC])
    }
  },
  40083: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      e: () => pC
    });
    var IC = zC(13851),
      wC = zC(37),
      cC = zC(1981),
      gC = zC(40065),
      yC = zC(40074);
    const kC = "bedwarsShopKey";
    let GC = null;

    function vC(CC, FC) {
      const zC = (0, yC.C)(CC, (CC => (0, gC.d)(FC, CC, (0, IC.e)(CC, null))));
      JSON.stringify(zC) !== JSON.stringify(GC) && (GC = zC, wC.k.sp(kC, zC, !0))
    }

    function pC() {
      return (0, cC.g)(kC, GC)
    }
  },
  40074: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => JC,
      C: () => EC,
      D: () => aC,
      G: () => VC,
      K: () => PC,
      O: () => UC,
      b: () => tC,
      e: () => kC,
      h: () => nC,
      j: () => HC,
      m: () => MC,
      n: () => WC,
      p: () => pC,
      t: () => GC,
      w: () => vC,
      y: () => bC
    });
    var IC = zC(40079),
      wC = zC(40065),
      cC = zC(1470);
    const gC = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      yC = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function kC(CC, FC) {
      return (0, cC.t)(CC, FC) ? "upright" : (0, cC.k)(CC, FC) ? "phone" : "wide"
    }

    function GC(CC) {
      return null === CC || "recycle" === CC
    }

    function vC(CC) {
      return "done" === CC || "lost" === CC
    }

    function pC(CC) {
      return Object.keys(CC).some((FC => !!CC[FC].bedwars))
    }

    function nC(CC) {
      const FC = [],
        zC = [];
      for (const IC of (0, wC.j)(CC)) {
        const wC = CC[IC].bedwars;
        wC ? FC.push({
          categoryKey: IC,
          tab: wC.tab
        }) : zC.push({
          categoryKey: IC,
          tab: null
        })
      }
      return [...FC, ...zC]
    }

    function MC(CC) {
      return nC(CC).map((CC => {
        let {
          categoryKey: FC
        } = CC;
        return FC
      }))
    }

    function NC(CC, FC) {
      var zC, IC;
      return null !== (zC = null === (IC = nC(CC).find((CC => {
        let {
          tab: zC
        } = CC;
        return FC(zC)
      }))) || void 0 === IC ? void 0 : IC.categoryKey) && void 0 !== zC ? zC : null
    }

    function iC(CC) {
      for (const zC in CC) {
        var FC;
        const IC = null === (FC = CC[zC].bedwars) || void 0 === FC ? void 0 : FC.grid;
        if (IC) return IC
      }
      return null
    }

    function tC(CC, FC) {
      const zC = iC(CC);
      return zC ? "upright" === FC ? {
        ...yC,
        columns: zC.uprightColumns,
        fullTiles: !0
      } : "phone" === FC ? {
        columns: zC.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...gC,
        columns: zC.columns
      } : "upright" === FC ? yC : gC
    }

    function JC(CC, FC) {
      return iC(CC) ? FC.maxRows : Math.min(FC.maxRows, RC(CC, FC))
    }

    function fC(CC, FC, zC) {
      const IC = new Map;
      for (const {
          categoryKey: wC,
          tab: cC
        }
        of nC(CC)) {
        if (GC(cC)) continue;
        const gC = CC[wC].items,
          yC = Math.max(1, SC(gC, FC.columns, PC(CC, wC, zC))),
          kC = WC(gC) ? yC : 0;
        IC.set(`${yC}:${kC}`, {
          rows: yC,
          chipRows: kC
        })
      }
      return [...IC.values()]
    }

    function UC(CC, FC, zC) {
      return `max(${[{rows:JC(CC,FC),chipRows:0},...fC(CC,FC,zC)].map((CC=>{let{rows:FC,chipRows:zC}=CC;return`
      $ {
        FC
      }*
      var (--bwTileH) + $ {
        zC
      }*
      var (--bwChipH) + $ {
        FC - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function SC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const IC = null !== zC && void 0 !== zC ? zC : Math.ceil(aC(CC).length / FC);
      return HC(CC).length > 0 ? IC + 1 : IC
    }

    function PC(CC, FC, zC) {
      var IC;
      const wC = iC(CC);
      return "upright" === zC && wC && null !== (IC = CC[FC].bedwars) && void 0 !== IC && IC.transposeUpright ? wC.columns : null
    }

    function WC(CC) {
      return Object.values(CC).some((CC => {
        var FC;
        return void 0 !== (null === (FC = CC.bedwars) || void 0 === FC ? void 0 : FC.chipIn)
      }))
    }

    function VC(CC, FC) {
      const zC = CC.bedwars;
      return null !== zC && void 0 !== zC && zC.lost ? "lost" : !1 === CC.canBuy || null !== zC && void 0 !== zC && zC.tiers && zC.tiers.owned >= zC.tiers.total ? "done" : FC ? "buy" : "short"
    }

    function aC(CC) {
      return (0, wC.j)(CC).filter((FC => {
        var zC;
        return !(null !== (zC = CC[FC].bedwars) && void 0 !== zC && zC.board)
      }))
    }

    function HC(CC) {
      const FC = [];
      for (const wC of IC.i)
        for (const IC in CC) {
          var zC;
          (null === (zC = CC[IC].bedwars) || void 0 === zC ? void 0 : zC.board) === wC && FC.push({
            stat: wC,
            itemKey: IC
          })
        }
      return FC
    }

    function RC(CC, FC) {
      let {
        columns: zC
      } = FC, IC = 1;
      for (const {
          categoryKey: wC,
          tab: cC
        }
        of nC(CC)) GC(cC) || (IC = Math.max(IC, SC(CC[wC].items, zC)));
      return IC
    }
    const OC = ["quickBuy", "luckyBlocks"];

    function bC(CC) {
      return null !== CC && OC.includes(CC)
    }

    function xC(CC) {
      var FC;
      return null !== (FC = NC(CC, bC)) && void 0 !== FC ? FC : NC(CC, (CC => "upgrades" === CC))
    }

    function ZC(CC, FC) {
      const zC = NC(CC, bC);
      return null !== zC && Object.values(CC[zC].items).some(FC)
    }

    function EC(CC, FC) {
      return pC(CC) ? {
        opens: xC(CC),
        goldDot: ZC(CC, FC)
      } : null
    }
  },
  39972: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => PC
    });
    zC(39981);
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(39967);

    function yC(CC, FC) {
      return Math.max(1, Math.round(CC * FC))
    }

    function kC(CC, FC) {
      const zC = FC * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        IC = GC(CC, FC),
        wC = pC(CC.lineThickness * zC, IC),
        cC = yC(CC.lineLength, zC),
        gC = Math.round(CC.gap * zC),
        kC = CC.outline > 0 ? yC(CC.outline, zC) : 0,
        NC = [];
      if (CC.lines && (NC.push({
          x: wC + gC,
          y: 0,
          w: cC,
          h: wC,
          arm: "right"
        }), NC.push({
          x: -gC - cC,
          y: 0,
          w: cC,
          h: wC,
          arm: "left"
        }), NC.push({
          x: 0,
          y: wC + gC,
          w: wC,
          h: cC,
          arm: "down"
        }), CC.tStyle || NC.push({
          x: 0,
          y: -gC - cC,
          w: wC,
          h: cC,
          arm: "up"
        }), 0 === gC && NC.push({
          x: 0,
          y: 0,
          w: wC,
          h: wC
        })), CC.dot) {
        const FC = pC(CC.dotSize * zC, IC),
          cC = CC.lines && 0 === gC && CC.dotSize > CC.lineThickness ? Math.max(FC, wC + 2) : FC,
          yC = (wC - cC) / 2;
        NC.push({
          x: yC,
          y: yC,
          w: cC,
          h: cC
        })
      }
      const iC = NC.map((CC => ({
        ...CC,
        x: CC.x - kC,
        y: CC.y - kC,
        w: CC.w + 2 * kC,
        h: CC.h + 2 * kC
      })));
      let tC = null,
        JC = null;
      if (CC.circle) {
        const FC = yC(CC.circleThickness, zC),
          cC = nC(vC(CC, zC), IC),
          gC = (wC - cC) / 2;
        tC = MC(gC, cC, FC), kC > 0 && (JC = MC(gC - kC, cC + 2 * kC, FC + 2 * kC))
      }
      return {
        cell: wC,
        fills: NC,
        outlines: kC > 0 ? iC : [],
        ring: tC,
        ringOutline: JC
      }
    }

    function GC(CC, FC) {
      return CC.lines ? yC(CC.lineThickness, FC) % 2 : CC.dot ? yC(CC.dotSize, FC) % 2 : vC(CC, FC) % 2
    }

    function vC(CC, FC) {
      return Math.round(CC.circleRadius * FC * 2 + yC(CC.circleThickness, FC))
    }

    function pC(CC, FC) {
      return Math.max(2 - FC, 2 * Math.round((CC - FC) / 2) + FC)
    }

    function nC(CC, FC) {
      return CC + (CC % 2 === FC ? 0 : 1)
    }

    function MC(CC, FC, zC) {
      const IC = 2 * zC >= FC - 1;
      return {
        x: CC,
        y: CC,
        size: FC,
        border: Math.min(zC, Math.floor(FC / 2)),
        filled: IC
      }
    }

    function NC(CC, FC, zC) {
      const IC = Math.round((CC.left + CC.width / 2) * zC - FC / 2),
        wC = Math.round((CC.top + CC.height / 2) * zC - FC / 2);
      return {
        x: IC / zC - CC.left,
        y: wC / zC - CC.top
      }
    }
    var iC = zC(4870),
      tC = zC(1449);
    const JC = 1.4,
      fC = .999,
      UC = .001;

    function SC(CC) {
      return String(CC ? fC : UC)
    }

    function PC(CC) {
      return "classic" === CC.settings.style ? (0, tC.jsx)(aC, {
        ...CC
      }) : (0, tC.jsx)(DC, {
        ...CC
      })
    }
    const WC = .125;

    function VC(CC, FC) {
      const zC = {};
      if (CC.color !== gC.f.color && (zC.color = (0, gC.l)(CC.color)), CC.opacity !== gC.f.opacity && (zC.opacity = CC.opacity / 100), CC.outline !== gC.f.outline || CC.outlineColor !== gC.f.outlineColor) {
        const FC = CC.outline,
          IC = (0, gC.l)(CC.outlineColor);
        zC.textShadow = FC > 0 ? `-${FC}px 0 ${IC}, 0 ${FC}px ${IC}, ${FC}px 0 ${IC}, 0 -${FC}px ${IC}` : "none"
      }
      if (CC.size !== gC.f.size) {
        const IC = CC.size / 100;
        zC.fontSize = FC ? `calc(max(1.3rem, 18px) * ${IC})` : `calc(1.3rem * ${IC})`, zC.marginTop = `-${WC}em`, zC.transformOrigin = `50% calc(50% + ${WC}em)`
      }
      return zC
    }

    function aC(CC) {
      let {
        settings: FC,
        touch: zC,
        inPreview: IC,
        inEditor: gC,
        pressed: yC = !1,
        pressRef: kC
      } = CC;
      const GC = (0, cC.useRef)(null),
        vC = (0, cC.useRef)(null),
        pC = void 0 !== kC && FC.growOnClick;
      (0, cC.useLayoutEffect)((() => {
        if (kC && pC) return kC.current = CC => {
          GC.current && vC.current && (GC.current.style.opacity = SC(!CC), vC.current.style.opacity = SC(CC))
        }, () => {
          kC.current = null
        }
      }), [kC, pC]);
      const nC = CC => (0, tC.jsx)("div", {
        className: wC()("Crosshair", {
          Touch: zC,
          CrosshairInPreview: IC,
          CrosshairInEditor: gC || IC
        }),
        style: {
          transform: CC ? `scale(${JC})` : "scale(1)",
          ...VC(FC, zC)
        },
        children: "+"
      });
      return pC ? (0, tC.jsxs)(tC.Fragment, {
        children: [(0, tC.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: GC,
          style: {
            opacity: SC(!yC)
          },
          children: nC(!1)
        }), (0, tC.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: vC,
          style: {
            opacity: SC(yC)
          },
          children: nC(!0)
        })]
      }) : nC(yC && FC.growOnClick)
    }

    function HC(CC, FC) {
      return CC / FC + "px"
    }

    function RC(CC, FC, zC, IC) {
      return {
        ...xC(CC, FC, zC),
        width: HC(CC.w, zC),
        height: HC(CC.h, zC),
        background: IC
      }
    }

    function OC(CC, FC, zC) {
      return {
        left: HC(CC.x, FC),
        top: HC(CC.y, FC),
        width: HC(CC.size, FC),
        height: HC(CC.size, FC),
        borderWidth: HC(CC.border, FC),
        borderColor: zC,
        background: CC.filled ? zC : void 0
      }
    }
    const bC = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function xC(CC, FC, zC) {
      const [IC, wC] = CC.arm ? bC[CC.arm] : [0, 0], cC = Math.round(FC * zC);
      return {
        left: HC(CC.x + IC * cC, zC),
        top: HC(CC.y + wC * cC, zC)
      }
    }

    function ZC(CC) {
      return CC.arm ? {
        "data-arm": CC.arm,
        "data-x": CC.x,
        "data-y": CC.y
      } : {}
    }

    function EC(CC) {
      return {
        x: Number(CC.dataset.x),
        y: Number(CC.dataset.y),
        arm: CC.dataset.arm
      }
    }

    function QC(CC) {
      const [FC, zC] = (0, cC.useState)({
        box: {
          left: 0,
          top: 0,
          width: 0,
          height: 0
        },
        dpr: 1
      });
      return (0, cC.useLayoutEffect)((() => {
        const FC = CC.current;
        if (!FC) return;
        const IC = () => {
          const CC = FC.getBoundingClientRect(),
            IC = window.devicePixelRatio || 1;
          zC((FC => FC.dpr === IC && FC.box.left === CC.left && FC.box.top === CC.top && FC.box.width === CC.width && FC.box.height === CC.height ? FC : {
            box: {
              left: CC.left,
              top: CC.top,
              width: CC.width,
              height: CC.height
            },
            dpr: IC
          }))
        };
        IC();
        const wC = new ResizeObserver(IC);
        wC.observe(FC);
        const cC = (0, iC.n)(IC);
        return window.addEventListener("scroll", IC, !0), () => {
          wC.disconnect(), cC(), window.removeEventListener("scroll", IC, !0)
        }
      }), [CC]), FC
    }

    function DC(CC) {
      let {
        settings: FC,
        inPreview: zC,
        inEditor: IC,
        pressed: yC = !1,
        spread: GC,
        spreadRef: vC
      } = CC;
      const pC = (0, cC.useRef)(null),
        {
          box: nC,
          dpr: MC
        } = QC(pC),
        iC = (0, cC.useRef)(MC);
      iC.current = MC;
      const fC = kC(FC, MC, yC && FC.growOnClick ? JC : 1),
        UC = NC(nC, fC.cell, MC),
        SC = (0, gC.l)(FC.color),
        PC = (0, gC.l)(FC.outlineColor),
        WC = (0, cC.useRef)(0);
      (0, cC.useLayoutEffect)((() => {
        if (vC) return vC.current = CC => {
          var FC;
          WC.current = CC, null === (FC = pC.current) || void 0 === FC || FC.querySelectorAll("[data-arm]").forEach((FC => {
            Object.assign(FC.style, xC(EC(FC), CC, iC.current))
          }))
        }, () => {
          vC.current = null
        }
      }), [vC]);
      const VC = null !== GC && void 0 !== GC ? GC : WC.current;
      return (0, tC.jsx)("div", {
        ref: pC,
        className: wC()("CrosshairShapes", {
          CrosshairInPreview: zC,
          CrosshairInEditor: IC || zC,
          CrosshairSpreads: void 0 !== vC
        }),
        children: (0, tC.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: UC.x,
            top: UC.y,
            opacity: FC.opacity / 100
          },
          children: (0, tC.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [fC.ringOutline && (0, tC.jsx)("div", {
              className: "CrosshairRing",
              style: OC(fC.ringOutline, MC, PC)
            }), fC.outlines.map(((CC, FC) => (0, tC.jsx)("div", {
              className: "CrosshairPart",
              ...ZC(CC),
              style: RC(CC, VC, MC, PC)
            }, `o${FC}`))), fC.ring && (0, tC.jsx)("div", {
              className: "CrosshairRing",
              style: OC(fC.ring, MC, SC)
            }), fC.fills.map(((CC, FC) => (0, tC.jsx)("div", {
              className: "CrosshairPart",
              ...ZC(CC),
              style: RC(CC, VC, MC, SC)
            }, `f${FC}`)))]
          })
        })
      })
    }
  },
  39986: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      c: () => JC,
      f: () => tC
    });
    var IC = zC(39967);
    const wC = "XH1-",
      cC = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      gC = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      yC = ["color", "outlineColor"],
      kC = 1 + 3 * yC.length + gC.length + 1,
      GC = Math.ceil(8 * kC / Math.log2(62)),
      vC = wC.length + GC;

    function pC(CC) {
      let FC = 90;
      for (const zC of CC) FC = 31 * FC + zC & 255;
      return FC
    }
    const nC = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      MC = BigInt(nC.length);

    function NC(CC, FC) {
      let zC = 0n;
      for (const wC of CC) zC = zC << 8n | BigInt(wC);
      let IC = "";
      for (let wC = 0; wC < FC; wC++) IC = nC[Number(zC % MC)] + IC, zC /= MC;
      return IC
    }

    function iC(CC, FC) {
      let zC = 0n;
      for (const wC of CC) {
        const CC = nC.indexOf(wC);
        if (CC < 0) return null;
        zC = zC * MC + BigInt(CC)
      }
      if (zC >> BigInt(8 * FC) !== 0n) return null;
      const IC = [];
      for (let wC = 0; wC < FC; wC++) IC.unshift(Number(0xffn & zC)), zC >>= 8n;
      return IC
    }

    function tC(CC) {
      let FC = "shapes" === CC.style ? 1 : 0;
      cC.forEach(((zC, IC) => {
        CC[zC] && (FC |= 1 << IC + 1)
      }));
      const zC = [FC];
      for (const wC of yC) {
        const FC = (0, IC.j)(wC, CC[wC]);
        zC.push(FC >> 16 & 255, FC >> 8 & 255, 255 & FC)
      }
      for (const wC of gC) {
        const {
          min: FC,
          step: cC
        } = IC.e[wC];
        zC.push(Math.round(((0, IC.j)(wC, CC[wC]) - FC) / cC))
      }
      return zC.push(pC(zC)), wC + NC(zC, GC)
    }

    function JC(CC) {
      for (const FC of CC.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${GC}})`, "gi"))) {
        const CC = fC(iC(FC[1], kC));
        if (CC) return CC
      }
      return null
    }

    function fC(CC) {
      if (!CC || CC.length !== kC || pC(CC.slice(0, -1)) !== CC[CC.length - 1]) return null;
      const FC = CC[0],
        zC = {
          ...IC.f,
          style: 1 & FC ? "shapes" : "classic"
        };
      cC.forEach(((CC, IC) => {
        zC[CC] = 0 !== (FC & 1 << IC + 1)
      }));
      let wC = 1;
      for (const IC of yC) zC[IC] = CC[wC] << 16 | CC[wC + 1] << 8 | CC[wC + 2], wC += 3;
      for (const cC of gC) {
        const {
          min: FC,
          step: gC
        } = IC.e[cC];
        zC[cC] = (0, IC.j)(cC, FC + CC[wC] * gC), wC++
      }
      return zC
    }
  },
  39967: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      f: () => wC,
      j: () => cC,
      l: () => GC,
      n: () => kC,
      r: () => vC,
      v: () => yC,
      x: () => gC
    });
    const IC = {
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
      wC = Object.freeze({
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

    function cC(CC, FC) {
      var zC;
      const {
        min: cC,
        max: gC,
        step: yC
      } = IC[CC];
      if (!Number.isFinite(FC)) return wC[CC];
      const kC = (null !== (zC = String(yC).split(".")[1]) && void 0 !== zC ? zC : "").length,
        GC = Number((Math.round(FC / yC) * yC).toFixed(kC));
      return Math.min(gC, Math.max(cC, GC))
    }

    function gC(CC, FC, zC) {
      const IC = "number" === typeof zC ? cC(FC, zC) : zC;
      return {
        ...CC,
        [FC]: IC
      }
    }

    function yC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(wC).every((IC => zC.includes(IC) || CC[IC] === FC[IC]))
    }

    function kC(CC) {
      return yC(CC, wC)
    }

    function GC(CC) {
      return `#${CC.toString(16).padStart(6,"0")}`
    }

    function vC(CC) {
      const FC = /^#?([0-9a-f]{6})$/i.exec(CC.trim());
      return FC ? parseInt(FC[1], 16) : null
    }
  },
  39988: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      c: () => pC,
      g: () => nC,
      j: () => MC
    });
    var IC = zC(81),
      wC = zC(53),
      cC = zC(39986),
      gC = zC(39967);
    const yC = "crosshairCode";
    let kC = null;
    const GC = new Set;

    function vC() {
      if (null === kC) {
        var CC;
        const FC = wC.k.getItem(yC);
        kC = null !== (CC = "string" === typeof FC ? (0, cC.c)(FC) : null) && void 0 !== CC ? CC : gC.f
      }
      return kC
    }

    function pC(CC) {
      kC = CC, (0, gC.n)(CC) ? wC.k.removeItem(yC) : wC.k.setItem(yC, (0, cC.f)(CC));
      for (const FC of GC) FC()
    }

    function nC(CC) {
      return GC.add(CC), () => {
        GC.delete(CC)
      }
    }

    function MC() {
      const [CC, FC] = (0, IC.useState)(vC);
      return (0, IC.useEffect)((() => {
        const CC = () => {
          FC(vC())
        };
        return CC(), nC(CC)
      }), []), CC
    }
  },
  40020: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => fC,
      e: () => MC,
      h: () => JC,
      k: () => UC,
      o: () => PC
    });
    var IC = zC(81),
      wC = zC(481),
      cC = zC(29),
      gC = zC(1435),
      yC = zC(5466),
      kC = zC(5475),
      GC = zC(37);
    let vC = null;

    function pC(CC, FC) {
      const zC = (0, gC.k)(CC, wC.v.CUSTOMISATION) && (0, gC.x)(CC) !== wC.v.CUSTOMISATION;
      vC = zC ? FC : null
    }

    function nC(CC) {
      null === vC || (0, gC.k)(CC, wC.v.CUSTOMISATION) || (vC = null)
    }

    function MC() {
      vC = null
    }

    function NC(CC) {
      const FC = CC.getOwnedCosmeticPacks(),
        zC = (0, kC.e)(CC.dailyDrop, FC);
      return (CC, IC) => (0, yC.z)(CC, IC, FC) || (0, kC.g)(zC, CC, IC)
    }

    function iC(CC, FC) {
      const zC = {};
      for (const IC of Object.keys(CC)) {
        const wC = CC[IC];
        void 0 !== wC && FC(IC, wC) && (zC[IC] = wC)
      }
      return zC
    }

    function tC(CC, FC, zC, IC, wC) {
      const cC = {},
        gC = {};
      let yC = !1,
        kC = !1;
      for (const vC of Object.keys(CC)) {
        const GC = CC[vC];
        if (void 0 === GC || zC[vC] !== IC[vC]) continue;
        const pC = wC(vC, GC);
        FC[vC] !== GC || pC ? (cC[vC] = GC, gC[vC] = pC, yC ||= pC) : kC = !0
      }
      if (!yC) return {};
      if (!kC) return cC;
      const GC = {};
      for (const vC of Object.keys(cC)) gC[vC] && (GC[vC] = cC[vC]);
      return GC
    }

    function JC(CC, FC) {
      return null === vC || (0, gC.x)(CC) !== wC.v.CUSTOMISATION || vC.account !== FC ? null : vC
    }

    function fC(CC) {
      const FC = JC(cC.b.get("menuStack"), CC.whamm);
      if (null === FC) return null;
      const zC = tC(FC.triedOn, FC.lockedThen, FC.worn, CC.getPlayerCosmetics(), NC(CC));
      return {
        ...FC,
        triedOn: zC
      }
    }

    function UC(CC) {
      (0, IC.useEffect)((() => {
        MC()
      }), []);
      const [FC] = (0, IC.useState)((() => fC(CC)));
      return FC
    }

    function SC(CC, FC, zC, IC) {
      return {
        ...FC,
        account: CC.whamm,
        scrollTop: zC,
        worn: {
          ...CC.getPlayerCosmetics()
        },
        lockedThen: iC(FC.triedOn, IC)
      }
    }

    function PC(CC, FC, zC) {
      const wC = (0, IC.useRef)({
        userContext: CC,
        state: FC,
        scrollTop: zC
      });
      wC.current = {
        userContext: CC,
        state: FC,
        scrollTop: zC
      }, (0, IC.useEffect)((() => () => {
        const CC = wC.current;
        pC(cC.b.get("menuStack"), SC(CC.userContext, CC.state, CC.scrollTop(), NC(CC.userContext)))
      }), [])
    }
    GC.k.subscribe("appManagerUpdated|menuStack", (CC => {
      nC(CC)
    }))
  },
  39909: (CC, FC, zC) => {
    function IC(CC, FC) {
      return FC || "hotbar" !== CC
    }

    function wC(CC, FC) {
      const zC = CC.hudInfoPosition;
      return null !== zC && IC(zC, FC) ? zC : "bottomLeft"
    }
    zC.d(FC, {
      c: () => IC,
      e: () => wC
    })
  },
  39800: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      f: () => yC,
      g: () => cC,
      i: () => kC
    });
    var IC = zC(81),
      wC = zC(98);
    const cC = (0, IC.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      gC = (0, IC.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function yC(CC) {
      let {
        children: FC
      } = CC;
      const zC = (0, IC.useContext)(cC).page;
      return null === zC ? null : (0, wC.createPortal)(FC, zC)
    }

    function kC(CC) {
      const FC = (0, IC.useContext)(gC);
      (0, IC.useLayoutEffect)((() => {
        if (CC) return FC((CC => CC + 1)), () => {
          FC((CC => CC - 1))
        }
      }), [CC, FC])
    }
  },
  39810: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC
    });
    var IC = zC(1918),
      wC = zC(1449);

    function cC(CC) {
      let {
        icon: FC
      } = CC;
      return "string" === typeof FC ? (0, wC.jsx)(IC.d, {
        name: FC
      }) : (0, wC.jsx)(FC, {})
    }
  },
  11454: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      f: () => nC
    });
    var IC = zC(81);
    const wC = "data-tab-swipe-ignore",
      cC = {
        [wC]: ""
      },
      gC = 60,
      yC = 2.5,
      kC = 700,
      GC = 24,
      vC = `input, textarea, select, [contenteditable], [${wC}]`;

    function pC(CC, FC) {
      for (let zC = CC; null !== zC && zC !== FC; zC = zC.parentElement)
        if (zC.scrollWidth > zC.clientWidth + 1) {
          const CC = getComputedStyle(zC).overflowX;
          if ("auto" === CC || "scroll" === CC) return !0
        } return !1
    }

    function nC(CC, FC, zC) {
      const wC = (0, IC.useRef)(zC);
      wC.current = zC, (0, IC.useEffect)((() => {
        const zC = CC.current;
        if (!FC || null === zC) return;
        let IC = null;
        const cC = CC => {
            IC = null;
            const FC = CC.touches[0];
            1 !== CC.touches.length || !(CC.target instanceof Element) || FC.clientX < GC || FC.clientX > window.innerWidth - GC || null !== CC.target.closest(vC) || (IC = {
              x: FC.clientX,
              y: FC.clientY,
              time: CC.timeStamp,
              target: CC.target
            })
          },
          nC = CC => {
            const FC = IC;
            if (IC = null, null === FC || CC.touches.length > 0 || CC.timeStamp - FC.time > kC) return;
            const cC = CC.changedTouches[0],
              GC = cC.clientX - FC.x,
              vC = cC.clientY - FC.y;
            Math.abs(GC) >= gC && Math.abs(GC) >= yC * Math.abs(vC) && !pC(FC.target, zC) && wC.current(GC < 0 ? 1 : -1)
          },
          MC = () => {
            IC = null
          };
        return zC.addEventListener("touchstart", cC, {
          passive: !0
        }), zC.addEventListener("touchend", nC, {
          passive: !0
        }), zC.addEventListener("touchcancel", MC, {
          passive: !0
        }), () => {
          zC.removeEventListener("touchstart", cC), zC.removeEventListener("touchend", nC), zC.removeEventListener("touchcancel", MC)
        }
      }), [CC, FC])
    }
  },
  39891: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      e: () => IC
    });
    const IC = "image/jpeg",
      wC = "jpg"
  },
  39900: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      d: () => GC,
      e: () => vC
    });
    var IC = zC(2376),
      wC = zC(7020),
      cC = zC(119),
      gC = zC(2477),
      yC = zC(39891);

    function kC() {
      return !(0, cC.isMobileApp)() || IC.appBridge.supports("photos")
    }
    async function GC(CC) {
      var FC, zC;
      if ((0, cC.isMobileApp)()) {
        const {
          saved: FC
        } = await IC.appBridge.request("photos.save", {
          data: await (0, wC.f)(CC),
          mimeType: yC.e
        });
        return FC ? "saved" : "denied"
      }
      return (0, cC.isIOS)() && null !== (FC = (zC = navigator).canShare) && void 0 !== FC && FC.call(zC, {
        files: [CC]
      }) ? vC(CC) : ((0, gC.e)(CC, CC.name), "saved")
    }
    async function vC(CC) {
      try {
        return await navigator.share({
          files: [CC]
        }), "shared"
      } catch (FC) {
        if (FC instanceof DOMException && "AbortError" === FC.name) return "EF";
        if (FC instanceof DOMException && "NotAllowedError" === FC.name) return "needsTap";
        throw FC
      }
    }
  },
  39889: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC,
      d: () => tC,
      f: () => JC,
      i: () => SC
    });
    var IC = zC(29),
      wC = zC(39836),
      cC = zC(2229),
      gC = zC(13925);
    const yC = 64,
      kC = 8;

    function GC(CC) {
      for (let FC = 0; FC < CC.length; FC += 4)
        if (CC[FC] > kC || CC[FC + 1] > kC || CC[FC + 2] > kC) return !1;
      return !0
    }
    async function vC(CC) {
      try {
        const FC = await createImageBitmap(CC, {
          resizeWidth: yC,
          resizeHeight: yC,
          resizeQuality: "high"
        });
        try {
          const CC = document.createElement("canvas");
          CC.width = yC, CC.height = yC;
          const zC = CC.getContext("2d", {
            willReadFrequently: !0
          });
          return zC.drawImage(FC, 0, 0, yC, yC), GC(zC.getImageData(0, 0, yC, yC).data)
        } finally {
          FC.close()
        }
      } catch (FC) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", FC), !1
      }
    }
    var pC = zC(39891);
    const nC = 8294400,
      MC = .92,
      NC = 3;
    class iC extends Error {
      constructor(CC) {
        super(`The photo came out blank ${CC} times`), this.name = "BlankPhotoError"
      }
    }

    function tC() {
      (0, cC.i)(), IC.b.set({
        screenshotMode: !0
      })
    }

    function JC() {
      IC.b.set({
        screenshotMode: !1
      })
    }

    function fC(CC, FC, zC) {
      const IC = Math.max(1, CC),
        wC = Math.max(1, FC),
        cC = Math.min(Math.max(1, zC), Math.sqrt(nC / (IC * wC)));
      return {
        width: Math.round(IC * cC),
        height: Math.round(wC * cC),
        scale: cC
      }
    }
    async function UC(CC, FC) {
      let zC = 0;
      for (; zC < NC;) {
        let wC;
        try {
          wC = await CC()
        } catch (IC) {
          if (0 === zC) throw IC;
          return {
            outcome: "failed",
            error: IC,
            blanks: zC
          }
        }
        if (!await FC(wC)) return {
          outcome: "saved",
          blob: wC,
          blanks: zC
        };
        zC++
      }
      return {
        outcome: "refused",
        blanks: zC
      }
    }
    async function SC() {
      const CC = performance.now(),
        FC = await UC((async () => {
          const {
            width: CC,
            height: FC,
            scale: zC
          } = fC(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await wC.devTools.capturePhoto(CC, FC, {
            scale: zC,
            type: pC.e,
            quality: MC
          })).blob
        }), vC);
      if (FC.blanks > 0) {
        const IC = (0, gC.e)();
        zC.e(359).then((() => zC(45320))).then((zC => {
          let {
            reportBlankPhoto: wC
          } = zC;
          wC(FC.blanks, FC.outcome, CC, IC)
        })).catch((CC => {
          console.warn("Screenshot mode: couldn't report a blank photo", CC)
        }))
      }
      switch (FC.outcome) {
        case "saved":
          return new File([FC.blob], PC(new Date), {
            type: pC.e
          });
        case "refused":
          throw new iC(FC.blanks);
        case "failed":
          throw FC.error
      }
    }

    function PC(CC) {
      const FC = CC => String(CC).padStart(2, "0");
      return `bloxd-${`${CC.getFullYear()}${FC(CC.getMonth()+1)}${FC(CC.getDate())}`}-${`${FC(CC.getHours())}${FC(CC.getMinutes())}${FC(CC.getSeconds())}`}.${pC.b}`
    }
  },
  40065: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      d: () => cC,
      e: () => wC,
      h: () => kC,
      j: () => gC
    });
    var IC = zC(467);

    function wC(CC, FC) {
      return !(0, IC.C)(FC) && !(0, IC.C)(CC) && FC in CC
    }

    function cC(CC, FC, zC) {
      var wC, cC;
      return (isNaN(zC) || (0, IC.C)(FC.currency) || !(0, IC.C)(CC) && FC.currency in CC && zC <= CC[FC.currency].amount) && (null === (wC = FC.canBuy) || void 0 === wC || wC) && !(null !== (cC = FC.hidden) && void 0 !== cC && cC)
    }

    function gC(CC) {
      return CC ? Object.keys(CC).sort(((FC, zC) => {
        var IC, wC, cC, gC;
        const yC = (null !== (IC = null === (wC = CC[zC]) || void 0 === wC ? void 0 : wC.sortPriority) && void 0 !== IC ? IC : 0) - (null !== (cC = null === (gC = CC[FC]) || void 0 === gC ? void 0 : gC.sortPriority) && void 0 !== cC ? cC : 0);
        return 0 !== yC ? yC : FC.localeCompare(zC)
      })) : []
    }
    const yC = 3e3,
      kC = "openShopOnCategory"
  },
  40230: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      g: () => yC
    });
    var IC = zC(81),
      wC = zC(8480),
      cC = zC(119),
      gC = zC(2808);

    function yC(CC, FC, zC, gC) {
      (0, IC.useEffect)((() => {
        var IC;
        const yC = (0, wC.d)();
        if (!FC || null === yC || (0, cC.isMobileApp)()) return;
        const kC = null === (IC = CC.current) || void 0 === IC ? void 0 : IC.querySelector(zC);
        return kC ? yC(kC, gC) : void 0
      }), [CC, FC, zC, gC])
    }

    function kC(CC) {
      const FC = (0, IC.useRef)(null);
      return yC(FC, CC, ".InvenBody", (0, gC.j)("inventory", (CC => null !== CC.chest)) ? "chest" : "inventory"), FC
    }
  },
  40029: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      g: () => GC
    });
    var IC = zC(81);
    const wC = 48,
      cC = 2,
      gC = 30,
      yC = CSS.supports("content-visibility", "auto");

    function kC(CC, FC) {
      return 0 !== FC.seq && CC.includes(FC.tab) ? FC.tab : CC[0]
    }

    function GC(CC, FC, zC) {
      let GC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const vC = (0, IC.useRef)(null),
        pC = (0, IC.useRef)(null !== GC && void 0 !== GC ? GC : 0),
        nC = (0, IC.useRef)(GC),
        MC = (0, IC.useRef)(new Map),
        NC = (0, IC.useRef)(null),
        iC = (0, IC.useRef)(null),
        [tC, JC] = (0, IC.useState)(new Set);

      function fC() {
        null !== iC.current && (cancelAnimationFrame(iC.current), iC.current = null)
      }

      function UC(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : gC;
        const yC = vC.current,
          kC = yC.scrollTop,
          GC = CC();
        yC.scrollTop = GC, pC.current = FC ? GC : yC.scrollTop;
        const nC = yC.scrollTop === kC ? IC + 1 : 0;
        if (wC <= 1 || nC > cC && (!FC || Math.abs(yC.scrollTop - GC) < 1)) return iC.current = null, void zC();
        iC.current = requestAnimationFrame((() => {
          UC(CC, FC, zC, nC, wC - 1)
        }))
      }

      function SC() {
        if (null !== iC.current) return;
        const FC = vC.current;
        pC.current = FC.scrollTop;
        const IC = FC.getBoundingClientRect().top,
          cC = FC.scrollTop + FC.clientHeight >= FC.scrollHeight - 2;
        let gC = CC[0];
        for (const zC of CC) {
          const CC = MC.current.get(zC);
          CC && (cC || CC.getBoundingClientRect().top <= IC + wC) && (gC = zC)
        }
        gC !== NC.current && (NC.current = gC, zC(gC))
      }
      return (0, IC.useEffect)((() => {
        if (yC) return;
        const CC = new Map;
        for (const [zC, IC] of MC.current) CC.set(IC, zC);
        const FC = new IntersectionObserver((FC => {
          const zC = FC.filter((CC => CC.isIntersecting));
          zC.length > 0 && JC((FC => {
            const IC = new Set(FC);
            for (const wC of zC) IC.add(CC.get(wC.target));
            return IC
          }))
        }), {
          root: vC.current,
          rootMargin: "100% 0px"
        });
        for (const zC of CC.keys()) FC.observe(zC);
        return () => {
          FC.disconnect()
        }
      }), [CC]), (0, IC.useLayoutEffect)((() => {
        const IC = nC.current;
        if (nC.current = null, null !== IC) return UC((() => IC), !0, SC), fC;
        const wC = 0 === FC.seq || CC.includes(FC.tab) || null === NC.current ? kC(CC, FC) : NC.current;
        NC.current = wC, zC(wC);
        const cC = MC.current.get(FC.tab);
        if (0 !== FC.seq && cC) {
          const CC = vC.current;
          UC((() => CC.scrollTop + cC.getBoundingClientRect().top - CC.getBoundingClientRect().top), !1, (() => {}))
        }
        return fC
      }), [FC]), {
        listRef: vC,
        scrollTop: () => pC.current,
        listProps: {
          onScroll: SC,
          onWheel: fC,
          onTouchStart: fC,
          onPointerDown: fC,
          onKeyDown: fC
        },
        isSectionDrawn: CC => yC || tC.has(CC),
        sectionRef: CC => FC => {
          FC ? MC.current.set(CC, FC) : MC.current.delete(CC)
        }
      }
    }
  },
  40106: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC,
      i: () => kC,
      j: () => yC
    });
    var IC = zC(156);
    const wC = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let cC = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      gC = wC;
    new Map, new Map, new Map;

    function yC(CC) {
      var FC;
      return null !== (FC = (0, IC.b)(cC, CC)) && void 0 !== FC ? FC : null
    }

    function kC(CC) {
      var FC;
      return null !== (FC = (0, IC.b)(gC, CC)) && void 0 !== FC ? FC : null
    }

    function GC(CC, FC) {
      const zC = CC[FC];
      return void 0 === zC || null === ("pet" === FC ? yC(zC) : kC(zC)) ? null : zC
    }
  },
  39999: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      d: () => gC,
      e: () => kC,
      f: () => GC,
      i: () => yC
    });
    var IC = zC(119),
      wC = zC(2477);
    const cC = ".bloxdreplay",
      gC = "application/octet-stream";

    function yC() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${cC}`
    }

    function kC() {
      return !(0, IC.isMobileApp)()
    }

    function GC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yC();
      return (0, wC.e)(new Blob([CC], {
        type: gC
      }), FC), FC
    }
  },
  11144: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      g: () => cC
    });
    var IC = zC(11124);
    let wC = {
      open: async () => {
        throw new Error(IC.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function cC(CC) {
      wC = CC
    }

    function gC() {
      return wC
    }
  },
  11124: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      f: () => GC,
      h: () => vC,
      l: () => kC
    });
    var IC = zC(37);
    const wC = 1500,
      cC = 1e3,
      gC = {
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
      yC = new Set(Object.values(gC).filter((CC => "Error" === CC.type)).map((CC => CC.text)));

    function kC(CC) {
      return CC instanceof Error && yC.has(CC.message) ? CC.message : void 0
    }

    function GC(CC) {
      IC.k.sp("hideBottomMessage", CC.text)
    }

    function vC(CC) {
      var FC;
      const zC = null !== (FC = CC.timeoutMs) && void 0 !== FC ? FC : "Error" === CC.type ? wC : cC;
      IC.k.sp("showBottomMessage", {
        message: CC.text,
        timeoutLength: zC,
        type: CC.type
      })
    }
  },
  11150: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC,
      g: () => yC,
      k: () => GC
    });
    var IC = zC(11126);
    const wC = (new TextEncoder).encode("BLXFOLLO"),
      cC = "w",
      gC = "m";

    function yC(CC, FC) {
      if (null === FC || !IC.d.test(FC.Fw)) return CC;
      const zC = (new TextEncoder).encode(`${FC.whole?cC:gC}${FC.Fw}`),
        yC = new Uint8Array(CC.length + zC.length + 1 + wC.length);
      return yC.set(CC), yC.set(zC, CC.length), yC[CC.length + zC.length] = zC.length, yC.set(wC, CC.length + zC.length + 1), yC
    }

    function kC(CC) {
      const FC = CC.length - wC.length - 1,
        zC = wC.every(((zC, IC) => CC[FC + 1 + IC] === zC));
      return FC < 0 || !zC || CC[FC] > FC ? -1 : FC
    }

    function GC(CC) {
      const FC = kC(CC);
      return FC < 0 ? CC : CC.subarray(0, FC - CC[FC])
    }

    function vC(CC) {
      const FC = kC(CC);
      if (FC < 0) return null;
      const zC = (new TextDecoder).decode(CC.subarray(FC - CC[FC], FC)),
        wC = zC.slice(1);
      return (zC[0] === cC || zC[0] === gC) && IC.d.test(wC) ? {
        Fw: wC,
        whole: zC[0] === cC
      } : null
    }

    function pC(CC, FC) {
      var zC;
      const IC = null !== (zC = FC.followEntityId) && void 0 !== zC ? zC : null;
      return null !== IC ? {
        Fw: IC,
        whole: !0 === FC.fromStart
      } : void 0 === FC.matchKey ? vC(CC) : null
    }
  },
  39959: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      f: () => wC
    });
    var IC = zC(29);

    function wC(CC, FC) {
      return CC && !FC
    }

    function cC() {
      return wC(IC.b.get("isTouchScreen"), IC.b.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  13753: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      e: () => IC
    });
    const IC = "controllerOpenKeyboard",
      wC = "controllerKeyboardVisible"
  },
  13865: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => fC,
      d: () => WC,
      e: () => PC,
      h: () => SC,
      j: () => VC,
      k: () => aC
    });
    var IC = zC(169),
      wC = zC(81),
      cC = zC(1981),
      gC = zC(1598),
      yC = zC(37),
      kC = zC(53),
      GC = zC(13861);
    const vC = "quickChatPhrases",
      pC = "quickChatCustomPhrasesChanged",
      nC = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      MC = CC => {
        if ("string" !== typeof CC) return null;
        const FC = CC.trim().slice(0, IC.Bc).trim();
        return "" === FC || FC.startsWith("/") ? null : FC
      },
      NC = CC => {
        const FC = {};
        if (!Array.isArray(CC)) return FC;
        for (const zC of CC) {
          if (!Array.isArray(zC)) continue;
          const CC = GC.g.find((CC => nC[CC] === zC[0])),
            IC = MC(zC[1]);
          void 0 !== CC && null !== IC && (FC[CC] = IC)
        }
        return FC
      },
      iC = CC => GC.g.flatMap((FC => {
        const zC = CC[FC];
        return void 0 === zC ? [] : [
          [nC[FC], zC]
        ]
      }));
    let tC = NC(kC.k.getItem(vC));
    const JC = () => {
      tC = NC(kC.k.getItem(vC))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (CC => {
      CC.key !== kC.k.userKeyToStorageKey(vC) && null !== CC.key || (JC(), yC.k.sp(pC, tC))
    }));
    const fC = () => tC,
      UC = CC => {
        tC = CC;
        const FC = iC(CC);
        0 === FC.length ? kC.k.removeItem(vC) : kC.k.setItem(vC, FC), yC.k.sp(pC, CC)
      },
      SC = (CC, FC, zC) => {
        const IC = MC(FC),
          wC = {
            ...tC
          };
        null === IC || IC === zC ? delete wC[CC] : wC[CC] = IC, wC[CC] !== tC[CC] && UC(wC)
      },
      PC = CC => {
        if (void 0 !== tC[CC]) {
          const FC = {
            ...tC
          };
          delete FC[CC], UC(FC)
        }
      },
      WC = () => {
        Object.keys(tC).length > 0 && UC({})
      },
      VC = () => (0, cC.g)(pC, tC),
      aC = () => {
        const {
          t: CC
        } = (0, gC.D)(), FC = VC();
        return (0, wC.useMemo)((() => GC.g.map((zC => {
          var IC;
          return null !== (IC = FC[zC]) && void 0 !== IC ? IC : CC(zC)
        }))), [CC, FC])
      }
  },
  13861: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      g: () => IC,
      k: () => wC
    });
    const IC = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const wC = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(CC) {
          return !(CC - this.lastSendMs < 2e3) && (this.lastSendMs = CC, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      cC = (CC, FC, zC) => {
        if (!CC.startsWith("/")) return [];
        const IC = [];
        for (let wC = FC.length - 1; wC >= 0 && IC.length < zC; wC--) {
          const zC = FC[wC].trim();
          zC.startsWith(CC) && zC !== CC && !IC.includes(zC) && IC.push(zC)
        }
        return IC
      }
  },
  40099: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC
    });
    const IC = (0, zC(1943).j)((CC => CC.PadLobbyShortcuts))
  },
  13956: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(29),
      wC = zC(3225),
      cC = zC(1874),
      gC = zC(1930);
    const yC = async () => {
      if ((0, gC.n)()) {
        if (!0 !== await cC.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== IC.b.get("gameState")) return
      }(0, wC.g)()
    }
  },
  8480: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      h: () => wC
    });
    let IC = null;

    function wC(CC) {
      IC = CC
    }

    function cC() {
      return IC
    }
  },
  39843: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC
    });
    const IC = new Set(["chunkBorders"])
  },
  39836: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      coreDevTools: () => wC,
      devTools: () => cC
    });
    var IC = zC(1701);
    const wC = {
      tools: zC(39843).c,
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
    const cC = new class {
      constructor() {
        this.host = wC
      }
      setHost(CC) {
        this.host = null !== CC && void 0 !== CC ? CC : wC
      }
      supports(CC) {
        return this.host.tools.has(CC)
      }
      downloadScene(CC, FC) {
        return this.host.downloadScene(CC, FC)
      }
      setAmbientLightIntensity(CC) {
        return this.host.setAmbientLightIntensity(CC)
      }
      capturePhoto(CC, FC, zC) {
        return this.host.capturePhoto(CC, FC, zC)
      }
    };
    (0, IC.qb)((() => {
      cC.setHost(wC)
    }))
  },
  40126: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      d: () => GC
    });
    var IC = zC(2124),
      wC = zC(3857);

    function cC(CC) {
      var FC;
      return {
        ...wC.c.store,
        yaw: wC.c.store.yaw + (null !== (FC = IC.c[CC].previewYaw) && void 0 !== FC ? FC : 0)
      }
    }

    function gC(CC, FC) {
      CC instanceof Promise ? CC.then(FC).catch((CC => {
        console.error("Couldn't open the preview", CC)
      })) : FC(CC)
    }
    class yC {
      constructor(CC) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
        }))
      }
      show(CC) {
        var FC;
        this.view = CC, null === (FC = this.opened) || void 0 === FC || FC.show(CC)
      }
      resize(CC, FC) {
        var zC;
        this.size = {
          width: CC,
          height: FC
        }, null === (zC = this.opened) || void 0 === zC || zC.resize(CC, FC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    class kC {
      constructor(CC) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), gC(CC, (CC => {
          if (this.closed) CC.close();
          else {
            this.opened = CC, null !== this.size && CC.resize(...this.size);
            for (const [FC, zC] of this.cosmetics) CC.setCosmetic(FC, zC);
            null !== this.armour && CC.setArmour(this.armour), this.still && CC.setStill(!0), this.sceneShown && CC.showScene(!0), this.parked && CC.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.isReady()) && void 0 !== CC && CC
      }
      setCosmetic(CC, FC) {
        var zC;
        this.cosmetics.set(CC, FC), null === (zC = this.opened) || void 0 === zC || zC.setCosmetic(CC, FC)
      }
      setNametag(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setNametag(CC)
      }
      async untilNametagSet() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilNametagSet) || void 0 === FC ? void 0 : FC.call(CC))
      }
      playEmote(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.playEmote(CC)
      }
      setArmour(CC) {
        var FC;
        this.armour = CC, null === (FC = this.opened) || void 0 === FC || FC.setArmour(CC)
      }
      showScene(CC) {
        var FC;
        this.sceneShown = CC, null === (FC = this.opened) || void 0 === FC || FC.showScene(CC)
      }
      setParked(CC) {
        var FC;
        this.parked = CC, null === (FC = this.opened) || void 0 === FC || FC.setParked(CC)
      }
      setStill(CC) {
        var FC;
        this.still = CC, null === (FC = this.opened) || void 0 === FC || FC.setStill(CC)
      }
      setOrbit(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setOrbit(CC)
      }
      resetCamera() {
        var CC;
        null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
      }
      setZoom(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setZoom(CC)
      }
      async untilDrawn(CC) {
        var FC;
        await this.ready, await (null === (FC = this.opened) || void 0 === FC ? void 0 : FC.untilDrawn(CC))
      }
      async untilShown() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilShown) || void 0 === FC ? void 0 : FC.call(CC))
      }
      lastShown() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.lastShown()) && void 0 !== CC ? CC : null
      }
      drawWaitState() {
        var CC, FC, zC;
        return null === this.opened ? {
          opened: "false"
        } : null !== (CC = null === (FC = (zC = this.opened).drawWaitState) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : {}
      }
      cantDraw() {
        var CC, FC, zC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC || null === (zC = FC.cantDraw) || void 0 === zC ? void 0 : zC.call(FC)) && void 0 !== CC && CC
      }
      resize() {
        for (var CC, FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        this.size = zC, null === (CC = this.opened) || void 0 === CC || CC.resize(...zC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    const GC = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(CC) {
        this.host = CC
      }
      setDefaultHost(CC) {
        this.makeDefault = CC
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
      openMob(CC) {
        return new yC(this.current().openMob(CC))
      }
      openPet(CC) {
        return new yC(this.current().openPet(CC))
      }
      openMobLineup(CC) {
        return new yC(this.current().openMobLineup(CC))
      }
      client() {
        return this.current().client
      }
      openCharacter(CC, FC) {
        return new kC(this.current().openCharacter(CC, FC))
      }
    }
  },
  40123: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC.c,
      f: () => cC,
      h: () => IC.d
    });
    var IC = zC(40126);
    class wC {
      constructor() {
        this.client = "wasm"
      }
      open(CC) {
        return zC.e(236).then((() => zC(14047))).then((CC => CC.loadWasmPreviews())).then((() => {
          const FC = IC.d.hostNow();
          if (FC === this) throw new Error("the wasm client's previews set no host");
          return CC(FC)
        }))
      }
      openMob(CC) {
        return this.open((FC => FC.openMob(CC)))
      }
      openPet(CC) {
        return this.open((FC => FC.openPet(CC)))
      }
      openMobLineup(CC) {
        return this.open((FC => FC.openMobLineup(CC)))
      }
      openCharacter(CC, FC) {
        return this.open((zC => zC.openCharacter(CC, FC)))
      }
    }

    function cC(CC) {
      return IC.d.openMobLineup(CC)
    }
    IC.d.setDefaultHost((() => new wC))
  },
  40055: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      c: () => cC
    });
    const IC = new Map;

    function wC(CC) {
      var FC;
      return null === CC ? null : null !== (FC = IC.get(CC)) && void 0 !== FC ? FC : null
    }

    function cC(CC, FC) {
      return IC.set(CC, FC), () => {
        IC.get(CC) === FC && IC.delete(CC)
      }
    }
  },
  40091: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => nC,
      B: () => kC,
      C: () => vC,
      F: () => fC,
      e: () => cC,
      f: () => wC,
      i: () => yC,
      k: () => pC,
      n: () => GC,
      p: () => gC,
      s: () => iC,
      t: () => tC,
      v: () => UC,
      w: () => MC
    });
    var IC = zC(169);
    const wC = "bedwarsHud:",
      cC = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function gC(CC) {
      if ("" !== CC) return {
        "--team": (0, IC.K)(CC),
        "--teamText": (0, IC.O)(CC)
      }
    }

    function yC(CC) {
      return `${(0,IC.J)(CC)} Bed`
    }

    function kC(CC) {
      const FC = /^_?(\w+) Bed$/.exec(CC);
      return FC ? (0, IC.C)(FC[1]) : null
    }

    function GC(CC, FC) {
      return CC(`${wC}team_${FC}`)
    }

    function vC(CC, FC) {
      return [...CC.filter((CC => {
        let [zC] = CC;
        return zC === FC
      })), ...CC.filter((CC => {
        let [zC] = CC;
        return zC !== FC
      }))]
    }

    function pC(CC, FC) {
      return CC(`${wC}phase_${FC}`)
    }

    function nC(CC) {
      switch (CC) {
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

    function MC(CC) {
      return "slowerRespawns" === CC ? "hourglass" : "shield-halved"
    }
    const NC = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function iC(CC, FC, zC) {
      return NC.has(FC) ? CC(`${wC}upgrade_${FC}`, {
        level: (0, IC.E)(zC)
      }) : CC("alarm" === FC && zC >= 2 ? `${wC}upgrade_recallAlarm` : `${wC}upgrade_${FC}`)
    }

    function tC(CC) {
      return CC.chest ? null : cC.map((FC => {
        let zC = 0;
        for (const wC of CC.player) {
          var IC;
          if ((null === wC || void 0 === wC ? void 0 : wC.name) === FC) zC += null !== (IC = wC.amount) && void 0 !== IC ? IC : 1
        }
        return zC
      })).join(",")
    }

    function JC(CC) {
      return CC.split(",").map(Number)
    }

    function fC(CC, FC) {
      const zC = null === FC ? void 0 : JC(FC);
      return Object.fromEntries(cC.map(((FC, IC) => {
        var wC;
        const cC = CC[FC],
          gC = null !== (wC = null === cC || void 0 === cC ? void 0 : cC.amount) && void 0 !== wC ? wC : 0,
          yC = null === cC || void 0 === cC ? void 0 : cC.inventoryAmount;
        return [FC, zC && void 0 !== yC ? Math.max(0, gC + zC[IC] - yC) : gC]
      })))
    }

    function UC(CC, FC) {
      const zC = JC(FC);
      return cC.every(((FC, IC) => {
        var wC;
        return (null === (wC = CC[FC]) || void 0 === wC ? void 0 : wC.inventoryAmount) === zC[IC]
      }))
    }
  },
  8946: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC.k,
      h: () => wC,
      k: () => IC.p
    });
    var IC = zC(8952);
    const wC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model", "sky"].map((FC => ({
      strict: CC,
      program: FC
    })))))
  },
  11401: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      e: () => cC
    });
    var IC = zC(53);
    const wC = "shaderPack";
    async function cC() {
      var CC;
      let FC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (CC = await IC.h.getItem(wC, FC)) && void 0 !== CC ? CC : null
    }
  },
  14011: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      h: () => kC
    });
    var IC = zC(29),
      wC = zC(1817),
      cC = zC(119);
    const gC = {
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

    function yC() {
      return (0, cC.isMobile)() && "function" === typeof navigator.vibrate
    }
    const kC = new class {
      constructor(CC) {
        this.deps = CC, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(CC, FC) {
        var zC;
        if (!this.deps.enabled()) return;
        const IC = gC[CC],
          wC = null !== FC && void 0 !== FC ? FC : IC.pattern;
        if (null === wC) return void console.warn("No vibration pattern for", CC);
        const cC = this.deps.now();
        cC - this.lastAnyAt < 40 && IC.priority < this.playingPriority || cC - (null !== (zC = this.lastAt.get(CC)) && void 0 !== zC ? zC : -1 / 0) < IC.minGapMs || cC < this.playingUntil && IC.priority < this.playingPriority || (this.lastAt.set(CC, cC), this.lastAnyAt = cC, this.playingUntil = cC + wC.reduce(((CC, FC) => CC + FC), 0), this.playingPriority = IC.priority, this.deps.vibrate(wC))
      }
    }({
      vibrate: CC => {
        navigator.vibrate([...CC])
      },
      now: () => performance.now(),
      enabled: () => yC() && IC.b.get("isTouchScreen") && IC.b.get("clientEscMenuOptions").vibration && !(0, wC.e)()
    })
  },
  39701: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => fC,
      e: () => GC,
      i: () => iC,
      k: () => NC
    });
    var IC = zC(453),
      wC = zC(1631),
      cC = zC(1558),
      gC = zC(1479),
      yC = zC(2467);
    const kC = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function GC(CC) {
      return kC[CC]
    }

    function vC(CC) {
      return (0, yC.b)(CC) ? "outdated" : CC instanceof IC.b ? 429 === CC.httpCode ? "busy" : "server" : "offline"
    }

    function pC(CC, FC, zC) {
      return (0, gC.postJsonWithMetricsCookiesAndJsonResponse)(`${cC.clientSideServerUrls.indexUrl}${FC}`, zC, {
        retries: 3
      }, CC.getMetricsCookies()).catch((CC => (console.error("Bad response from the server when trying to change name:", FC, CC), {
        outcome: "failed",
        failure: vC(CC)
      })))
    }

    function nC(CC) {
      return "outcome" in CC && "failed" === CC.outcome
    }

    function MC(CC) {
      return console.error("Error when trying to get with new name from DB", CC), {
        outcome: "refused",
        message: CC
      }
    }
    async function NC(CC) {
      const FC = await pC(CC, "/index/name/random", {});
      return nC(FC) ? FC : "err" in FC ? MC(FC.err) : (CC.setPlayerName(FC.name), {
        outcome: "changed",
        name: FC.name
      })
    }
    async function iC(CC, FC) {
      const zC = await pC(CC, "/index/name/update", {
        name: FC
      });
      return nC(zC) ? zC : "err" in zC ? MC(zC.err) : zC.nameExists ? {
        outcome: "taken"
      } : (CC.setPlayerName(FC), {
        outcome: "changed",
        name: FC
      })
    }

    function tC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const IC = 1 === FC ? 1 : 10 ** (FC - 1),
        cC = String(IC + Math.floor(zC() * (10 ** FC - IC)));
      return `${CC.slice(0,wC.g-FC)}${cC}`
    }
    const JC = [1, 2, 3, 4];
    async function fC(CC, FC) {
      const zC = await iC(CC, FC);
      if ("taken" !== zC.outcome) return zC;
      for (const IC of JC) {
        const zC = tC(FC, IC),
          wC = await iC(CC, zC);
        if ("taken" !== wC.outcome) return wC
      }
      return {
        outcome: "taken"
      }
    }
  },
  39944: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      e: () => cC,
      h: () => gC
    });
    var IC = zC(39796);
    let wC = null;

    function cC(CC) {
      wC = null === CC ? null : {
        ...CC
      }
    }

    function gC(CC) {
      return null === wC ? CC : {
        horizontal: Math.min(CC.horizontal, wC.horizontal),
        vertical: Math.min(CC.vertical, wC.vertical)
      }
    }

    function yC(CC) {
      const [FC, zC] = (0, IC.c)(CC);
      return null === wC ? [FC, zC] : [Math.max(CC[0], Math.min(FC, wC.horizontal)), Math.max(CC[1], Math.min(zC, wC.vertical))]
    }
  },
  39936: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      f: () => GC
    });
    var IC = zC(29);
    const wC = 24,
      cC = "farNametags",
      gC = 1e5;

    function yC() {
      const CC = new URLSearchParams(window.location.search).get(cC),
        FC = null === CC || "" === CC ? NaN : Number(CC);
      return Number.isFinite(FC) && FC >= 0 ? Math.min(FC, gC) : null
    }

    function kC() {
      var CC;
      return null === (CC = IC.b.get("showDistantNametags")) || void 0 === CC || CC
    }

    function GC() {
      var CC;
      return null !== (CC = yC()) && void 0 !== CC ? CC : kC() ? 0 : wC
    }
  },
  8963: (CC, FC, zC) => {
    function IC(CC, FC) {
      return gC(CC, FC)
    }

    function wC(CC, FC) {
      return gC(cC(CC), cC(FC))
    }

    function cC(CC) {
      var FC, zC, IC, wC, cC;
      return {
        textureOverrides: null !== (FC = CC.textureOverrides) && void 0 !== FC ? FC : {},
        modelOverrides: null !== (zC = CC.modelOverrides) && void 0 !== zC ? zC : {},
        skyBoxes: null !== (IC = CC.skyBoxes) && void 0 !== IC ? IC : {},
        customCss: null !== (wC = CC.customCss) && void 0 !== wC ? wC : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (cC = CC.animations) && void 0 !== cC ? cC : {}
      }
    }

    function gC(CC, FC) {
      if (CC === FC) return !0;
      if ("object" !== typeof CC || "object" !== typeof FC || null === CC || null === FC || Array.isArray(CC) !== Array.isArray(FC)) return !1;
      const zC = CC,
        IC = FC,
        wC = Object.keys(zC);
      return wC.length === Object.keys(IC).length && wC.every((CC => Object.prototype.hasOwnProperty.call(IC, CC) && gC(zC[CC], IC[CC])))
    }
    zC.d(FC, {
      c: () => wC,
      e: () => IC
    })
  },
  8961: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      f: () => yC
    });
    var IC = zC(3244),
      wC = zC(8963);
    let cC = null;

    function gC(CC) {
      cC = {
        pack: CC.metaData.id === IC.d ? null : CC
      }
    }

    function yC(CC) {
      return !(null === cC || !(0, wC.e)(cC.pack, CC)) && (cC = null, !0)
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
  10923: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      e: () => gC
    });
    const IC = [{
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

    function wC(CC) {
      let FC, zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof CC) {
        if (!Number.isFinite(CC)) return "0";
        if (Math.abs(CC) < 100) {
          const FC = CC < 0 ? "-" : "",
            zC = Math.abs(CC);
          return zC >= 10 ? `${FC}${zC.toFixed(1).replace(/\.0$/,"")}` : `${FC}${zC.toFixed(2).replace(/\.?0+$/,"")}`
        }
        FC = BigInt(Math.floor(CC))
      } else FC = CC;
      const wC = FC < 0n ? -FC : FC,
        cC = FC < 0n ? "-" : "",
        gC = wC.toString();
      if (gC.length <= zC) return `${cC}${gC}`;
      const yC = 3 * Math.floor((gC.length - 1) / 3);
      if (yC < 3) return `${cC}${gC}`;
      if (yC > 3 * IC.length) {
        const CC = gC[0],
          FC = gC.slice(1, 3).replace(/0+$/, "");
        return `${cC}${FC?`${CC}.${FC}`:CC}e${gC.length-1}`
      }
      const {
        threshold: kC,
        suffix: GC
      } = IC[IC.length - yC / 3], vC = wC / kC, pC = Number(1000n * (wC % kC) / kC), nC = Number(vC) + pC / 1e3;
      let MC;
      return MC = nC >= 100 ? Math.floor(nC).toString() : nC >= 10 ? nC.toFixed(1).replace(/\.0$/, "") : nC.toFixed(2).replace(/\.?0+$/, ""), `${cC}${MC}${GC}`
    }
    const cC = IC.map((CC => {
      let {
        threshold: FC,
        suffix: zC
      } = CC;
      return {
        threshold: Number(FC),
        suffix: zC
      }
    })).filter((CC => {
      let {
        threshold: FC
      } = CC;
      return Number.isFinite(FC)
    }));

    function gC(CC) {
      const FC = Math.abs(CC),
        zC = CC < 0 ? "-" : "";
      for (const {
          threshold: IC,
          suffix: wC
        }
        of cC)
        if (FC >= IC) {
          const CC = FC / IC;
          if (CC >= 1e3) return `${zC}${FC.toExponential(2).replace("e+","e")}`;
          let cC;
          return cC = CC >= 100 ? Math.floor(CC).toString() : CC >= 10 ? CC.toFixed(1).replace(/\.0$/, "") : CC.toFixed(2).replace(/\.?0+$/, ""), `${zC}${cC}${wC}`
        } return `${zC}${FC}`
    }
  },
  39796: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(990);

    function wC(CC) {
      return [Math.max(IC.j.maxChunkHorizAddDistance, CC[0]), Math.max(IC.j.maxChunkVertAddDistance, CC[1])]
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
  },
  11126: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC,
      g: () => gC,
      j: () => wC,
      n: () => MC
    });
    const IC = {
      reason: "matchNotKept"
    };

    function wC(CC) {
      return "object" === typeof CC && null !== CC && CC.reason === IC.reason
    }
    const cC = "replays/m/",
      gC = 7776e6,
      yC = "A-Za-z0-9_",
      kC = new RegExp(`^${cC.replace(/\//g,"\\/")}\\d{8}\\/[${yC}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function GC(CC) {
      return "string" === typeof CC && kC.test(CC)
    }
    const vC = /^[0-9A-Za-z_-]{1,24}$/;
    const pC = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${kC.source})|(${pC.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function nC(CC) {
      return "string" === typeof CC && pC.test(CC)
    }

    function MC(CC) {
      return GC(CC) || nC(CC)
    }
  },
  40189: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    const IC = 10
  },
  40012: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      i: () => wC,
      j: () => yC,
      n: () => cC,
      o: () => gC
    });
    const IC = 4194304,
      wC = 16777216,
      cC = 25,
      gC = 4096,
      yC = 8192
  },
  40006: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      d: () => kC,
      g: () => wC,
      h: () => yC,
      l: () => gC,
      o: () => vC,
      r: () => GC,
      v: () => pC
    });
    var IC = zC(40012);
    const wC = "/v1/part",
      cC = "/v1/finish",
      gC = "/v1/release",
      yC = "/v1/relay",
      kC = IC.e,
      GC = 6e4,
      vC = 15e3;

    function pC(CC) {
      return Math.ceil(CC / 16384 * 1e3)
    }
  },
  13851: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      f: () => cC,
      i: () => yC,
      l: () => wC,
      p: () => pC
    });
    var IC = zC(13856);

    function wC(CC, FC) {
      return !CC.hidden && (FC || !CC.isRewardedAd)
    }

    function cC(CC) {
      return "object" === typeof CC ? CC.option : CC
    }

    function gC(CC, FC) {
      var zC;
      if ("dropdown" === (null === (zC = CC.userInput) || void 0 === zC ? void 0 : zC.type) && "object" === typeof CC.userInput.dropdownOptions[0]) {
        for (const zC of CC.userInput.dropdownOptions)
          if (cC(zC) === FC) return "object" === typeof zC ? zC.cost : CC.cost;
        console.error("Didn't find matching option for dropdown item. Item:", CC, "input:", FC)
      }
      return CC.cost
    }

    function yC(CC, FC, zC) {
      var IC;
      const wC = null !== (IC = zC.excludedPlayers) && void 0 !== IC ? IC : [FC];
      return CC.filter((CC => !wC.includes(CC)))
    }
    const kC = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      GC = 32;

    function vC(CC) {
      return CC.length <= GC && kC.test(CC)
    }

    function pC(CC, FC) {
      var zC, wC, cC, gC;
      return "number" === (null === (zC = CC.userInput) || void 0 === zC ? void 0 : zC.type) && "string" === typeof FC && (!("" !== FC && FC !== CC.userInput.initialValue && !vC(FC)) || "creator" === (null === (wC = CC.smp) || void 0 === wC ? void 0 : wC.kind) && null !== (cC = null === (gC = (0, IC.n)(FC)) || void 0 === gC ? void 0 : gC.every(vC)) && void 0 !== cC && cC)
    }
  },
  13856: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC,
      g: () => IC,
      i: () => kC,
      j: () => gC,
      n: () => wC
    });
    const IC = "|";

    function wC(CC) {
      const FC = CC.indexOf(IC);
      return -1 === FC ? null : [CC.slice(0, FC), CC.slice(FC + 1)]
    }
    const cC = "*";

    function gC(CC, FC) {
      const zC = Math.max(0, FC - CC.taxFreeAllowance);
      return Math.ceil(Math.round(zC * CC.rate * 1e6) / 1e6)
    }
    const yC = [{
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

    function kC(CC) {
      for (const {
          threshold: FC,
          suffix: zC
        }
        of yC)
        if (CC >= FC) {
          const IC = CC / FC;
          return IC >= 100 ? `${Math.floor(IC)}${zC}` : IC >= 10 ? `${IC.toFixed(1).replace(/\.0$/,"")}${zC}` : `${IC.toFixed(2).replace(/\.?0+$/,"")}${zC}`
        } return String(CC)
    }
  },
  40079: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      i: () => wC
    });
    const IC = "bedwarsQuickBuy",
      wC = ["damage", "protection", "generator"]
  },
  39981: () => {},
  40177: () => {},
  8952: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => gC,
      k: () => IC,
      l: () => tC,
      n: () => nC,
      p: () => wC,
      q: () => cC,
      s: () => vC,
      w: () => pC,
      y: () => MC
    });
    const IC = 5;

    function wC(CC) {
      return CC === IC
    }

    function cC(CC) {
      return [...CC.features]
    }
    const gC = 262144,
      yC = 256,
      kC = 256;

    function GC(CC) {
      if (0 === CC.length) return "The pack has no .wgsl files.";
      if (CC.length > yC) return `The pack has more than ${yC} .wgsl files.`;
      const FC = new Set;
      for (const {
          path: zC
        }
        of CC) {
        const CC = NC(zC);
        if (null !== CC) return CC;
        if (FC.has(zC)) return `The pack has two files at ${zC}.`;
        FC.add(zC)
      }
      return MC(CC) > gC ? `The pack's .wgsl files are over ${gC/1024} KB in total.` : null
    }

    function vC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
      const FC = [];
      for (const [zC, IC] of Object.entries(CC)) {
        if ("string" !== typeof IC) return `${zC} isn't text.`;
        FC.push({
          path: zC,
          source: IC
        })
      }
      return FC.sort(((CC, FC) => nC(CC.path, FC.path))), GC(FC) ?? FC
    }

    function pC(CC) {
      const FC = {};
      for (const zC of CC) FC[zC.path] = zC.source;
      return FC
    }

    function nC(CC, FC) {
      return CC < FC ? -1 : CC > FC ? 1 : 0
    }

    function MC(CC) {
      const FC = new TextEncoder;
      let zC = 0;
      for (const {
          source: IC
        }
        of CC) zC += FC.encode(IC).byteLength;
      return zC
    }

    function NC(CC) {
      if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
      if (CC.length > kC) return `A file path is over ${kC} characters.`;
      if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
      return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
    }
    const iC = /^(.*)\[rot\[([1-4])$/;

    function tC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const IC = new Map;
      FC.forEach(((CC, FC) => {
        let {
          numAnimStates: zC,
          animStartIdx: wC
        } = CC;
        for (let cC = 1; cC < zC; cC++) IC.set(wC + cC - 1, FC)
      }));
      const wC = Object.entries(CC),
        cC = new Map;
      for (const [NC, tC] of wC) {
        const CC = iC.exec(NC);
        "1" === CC?.[2] && cC.set(CC[1], tC + 1)
      }
      const gC = CC => {
          const FC = iC.exec(CC);
          return FC && cC.has(FC[1]) ? {
            root: FC[1],
            rotation: Number(FC[2]) - 1
          } : null
        },
        yC = new Set(wC.map((CC => {
          let [FC] = CC;
          return gC(FC)?.root ?? FC
        }))),
        kC = (CC, zC) => {
          const IC = CC.replace(/_?0$/, "");
          return (FC[zC]?.numAnimStates ?? 0) > 1 && !yC.has(IC) ? IC : CC
        },
        GC = new Map;
      for (const [NC, iC] of wC) GC.set(iC, kC(gC(NC)?.root ?? NC, iC));
      const vC = wC.reduce(((CC, FC) => {
          let [, zC] = FC;
          return Math.max(CC, zC + 1)
        }), 0),
        pC = Array.from({
          length: vC
        }, ((CC, FC) => ({
          id: FC + 1,
          rotation: 0
        }))),
        nC = new Map,
        MC = new Map;
      for (const [NC, iC] of wC) {
        const CC = gC(NC),
          FC = IC.get(iC);
        if (void 0 !== FC) {
          const zC = GC.get(FC);
          MC.set(NC, {
            name: NC,
            texture: zC,
            kind: "frame"
          }), CC && !MC.has(CC.root) && MC.set(CC.root, {
            name: CC.root,
            texture: zC,
            kind: "frame"
          });
          continue
        }
        const zC = GC.get(iC),
          wC = CC?.root ?? NC;
        if (zC !== wC && MC.set(wC, {
            name: wC,
            texture: zC,
            kind: "frame"
          }), CC) {
          const FC = cC.get(CC.root);
          pC[iC] = {
            id: FC,
            rotation: CC.rotation
          }, nC.set(zC, FC), MC.set(NC, {
            name: NC,
            texture: zC,
            kind: "rotation"
          })
        } else nC.set(zC, iC + 1)
      }
      for (const NC of nC.keys()) MC.delete(NC);
      for (const [NC, iC] of zC) {
        const CC = nC.get(iC);
        void 0 === CC || nC.has(NC) || (nC.set(NC, CC), MC.delete(NC))
      }
      return {
        named: [...nC].sort(((CC, FC) => {
          let [zC] = CC, [IC] = FC;
          return zC < IC ? -1 : zC > IC ? 1 : 0
        })).map((CC => {
          let [FC, zC] = CC;
          return {
            name: FC,
            id: zC
          }
        })),
        aliases: [...MC.values()],
        layers: pC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);