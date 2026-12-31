export const id = 149;
export const ids = [149];
export const modules = {
  8791: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU,
      e: () => vU,
      h: () => nU
    });
    var EU = aU(1651),
      cU = (aU(8794), aU(1609)),
      XU = aU(1423),
      dU = aU.n(XU),
      HU = aU(1906),
      sU = (aU(76), aU(7609)),
      hU = aU(1932),
      DU = aU(1455);

    function vU(UU) {
      let {
        children: pU,
        label: aU,
        className: XU,
        circleInfoText: sU,
        disabled: vU,
        onLabelClick: AU
      } = UU;
      const {
        t: nU
      } = (0, cU.J)(), MU = (0, DU.jsxs)(EU.e, {
        level: 2,
        surface: "panel",
        className: dU()("Label", {
          ClickableLabel: void 0 !== AU
        }),
        "data-click-sound": void 0 === AU || vU ? void 0 : "on",
        onClick: AU,
        children: [nU(aU), sU && (0, DU.jsx)(hU.d, {
          name: "circle-info"
        })]
      });
      return (0, DU.jsxs)("div", {
        className: dU()("LabeledInput", {
          [XU]: XU,
          DisabledLabelInput: vU
        }),
        children: [sU && (0, DU.jsx)(HU.g, {
          tooltipInner: (0, DU.jsx)("div", {
            className: "LabeledInputTooltip",
            children: nU(sU)
          }),
          children: MU
        }), !sU && MU, pU]
      })
    }

    function AU(UU) {
      let {
        checked: pU,
        setChecked: aU,
        disabled: cU = !1,
        ariaLabel: XU
      } = UU;
      return (0, DU.jsx)(EU.e, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": cU || void 0,
        onClick: UU => {
          cU || aU(!pU)
        },
        children: (0, DU.jsx)(sU.b, {
          checked: pU,
          onChange: UU => {
            aU(UU.target.checked)
          },
          disabled: cU,
          ariaLabel: XU
        })
      })
    }

    function nU(UU) {
      let {
        checked: pU,
        setChecked: aU,
        disabled: EU
      } = UU;
      return (0, DU.jsx)("div", {
        className: dU()("SwitchContainer", {
          SwitchContainerDisabled: EU
        }),
        "data-click-sound": EU ? void 0 : "on",
        onClick: () => {
          EU || aU(!pU)
        },
        children: (0, DU.jsx)(sU.b, {
          checked: pU,
          onChange: UU => {
            aU(UU.target.checked)
          },
          disabled: !!EU
        })
      })
    }
  },
  8801: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(8806),
      dU = aU(1609),
      HU = aU(1651),
      sU = aU(1455);
    const hU = [...XU.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function DU(UU) {
      const {
        disabled: pU,
        hideWrapper: aU
      } = UU, {
        t: EU
      } = (0, dU.J)(), cU = (UU.advancedMode ? hU.map((pU => [pU, UU.callbacks[pU]])) : XU.m.map((pU => [pU, UU.callbacks[pU]]))).map((UU => {
        let [aU, EU] = UU;
        return (0, sU.jsx)(vU, {
          plugin: aU,
          callbacks: EU,
          disabled: pU
        }, aU)
      }));
      return aU ? (0, sU.jsx)("div", {
        className: "PluginsGrid",
        children: cU
      }) : (0, sU.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, sU.jsx)("div", {
          className: "SectionTitle",
          children: EU("worldBuilder:pluginsSection")
        }), (0, sU.jsx)(HU.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: cU
        })]
      })
    }

    function vU(UU) {
      let {
        plugin: pU,
        callbacks: {
          isEnabled: aU,
          mq: EU
        },
        disabled: XU
      } = UU;
      const {
        t: hU
      } = (0, dU.J)(), DU = aU();
      return (0, sU.jsxs)(HU.e, {
        level: 2,
        className: cU()("PluginCard", {
          PluginCardEnabled: DU,
          PluginCardDisabledForm: XU
        }),
        "data-pad-focusable": !0,
        "aria-disabled": XU || void 0,
        onClick: () => {
          XU || EU(!DU)
        },
        children: [(0, sU.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, sU.jsx)("img", {
            src: `/textures/games/classic/customGames/${pU}.png`,
            alt: pU
          })
        }), (0, sU.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, sU.jsx)("div", {
            className: "PluginCardTitle",
            children: hU(AU[pU])
          }), (0, sU.jsx)("div", {
            className: "PluginCardDescription",
            children: hU(nU[pU])
          })]
        }), (0, sU.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: hU(DU ? "general:on" : "general:off")
        })]
      })
    }
    const AU = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      nU = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8831: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1609),
      dU = aU(1932),
      HU = aU(1455);

    function sU(UU) {
      let {
        textKey: pU,
        allowed: aU
      } = UU;
      const {
        t: EU
      } = (0, XU.J)();
      return (0, HU.jsxs)("li", {
        className: cU()("PolicyListItem", aU ? "Allowed" : "NotAllowed"),
        children: [(0, HU.jsx)(dU.d, {
          name: aU ? "check" : "x"
        }), (0, HU.jsx)("span", {
          children: EU(pU)
        })]
      })
    }

    function hU(UU) {
      let {
        allowed: pU,
        notAllowed: aU
      } = UU;
      return (0, HU.jsxs)("ul", {
        className: "PolicyList",
        children: [pU.map((UU => (0, HU.jsx)(sU, {
          textKey: UU,
          allowed: !0
        }, UU))), aU.map((UU => (0, HU.jsx)(sU, {
          textKey: UU,
          allowed: !1
        }, UU)))]
      })
    }
  },
  8822: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      f: () => bU
    });
    var EU = aU(76),
      cU = aU(3913),
      XU = aU(1609),
      dU = aU(8791),
      HU = aU(1932),
      sU = aU(1901),
      hU = aU(2018),
      DU = aU(8824),
      vU = aU(8831),
      AU = aU(1455);
    const nU = cU.D.map((UU => `worldBuilder:publishingPolicy_${UU}`)),
      MU = Object.keys(cU.F).map((UU => `worldBuilder:publishingPolicy_${UU}`));

    function KU(UU) {
      let {
        onScrolledToEnd: pU
      } = UU;
      return (0, AU.jsx)(DU.d, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: pU,
        children: (0, AU.jsx)(vU.e, {
          allowed: nU,
          notAllowed: MU
        })
      })
    }

    function VU(UU) {
      let {
        onAnswer: pU
      } = UU;
      const [aU, cU] = (0, EU.useState)(!1), [XU, HU] = (0, EU.useState)(!1), hU = (0, EU.useCallback)((() => {
        HU(!0)
      }), []);
      return (0, AU.jsxs)(sU.g, {
        close: () => {
          pU(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !aU,
          onClick: () => {
            pU(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            pU(!1)
          }
        },
        children: [(0, AU.jsx)(KU, {
          onScrolledToEnd: hU
        }), (0, AU.jsx)(dU.e, {
          className: "PublishingPolicyAgree",
          label: XU ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !XU,
          onLabelClick: () => {
            cU(!aU)
          },
          children: (0, AU.jsx)(dU.c, {
            checked: aU,
            setChecked: cU,
            disabled: !XU
          })
        })]
      })
    }

    function bU() {
      const {
        t: UU
      } = (0, XU.J)(), [pU, aU] = (0, EU.useState)(!1);
      return (0, AU.jsxs)(AU.Fragment, {
        children: [(0, AU.jsxs)(hU.V, {
          className: "PublishingPolicyLink",
          onClick: () => {
            aU(!0)
          },
          children: [(0, AU.jsx)(HU.d, {
            name: "shield-halved"
          }), " ", UU("worldBuilder:publishingPolicy")]
        }), pU && (0, AU.jsx)(sU.g, {
          close: () => {
            aU(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, AU.jsx)(KU, {})
        })]
      })
    }
  },
  8786: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => KU,
      g: () => VU,
      h: () => CU
    });
    aU(76);
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(467),
      dU = aU(8806),
      HU = aU(789),
      sU = aU(8791),
      hU = aU(6170),
      DU = aU(1932),
      vU = aU(1609),
      AU = aU(8801),
      nU = aU(1651),
      MU = aU(1455);

    function KU(UU) {
      let {
        icon: pU,
        title: aU,
        disabled: EU,
        children: XU
      } = UU;
      return (0, MU.jsxs)(nU.e, {
        level: 3,
        surface: "control",
        className: cU()("ManageCard", {
          ManageCardDisabled: EU
        }),
        children: [(0, MU.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, MU.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, MU.jsx)(DU.d, {
              name: pU
            })
          }), (0, MU.jsx)("div", {
            children: (0, MU.jsx)("h2", {
              className: "ManageCardTitle",
              children: aU
            })
          })]
        }), (0, MU.jsxs)("div", {
          className: "ManageCardBody",
          children: [XU, EU && (0, MU.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function VU(UU) {
      let {
        label: pU,
        caption: aU,
        problem: EU,
        children: cU
      } = UU;
      return (0, MU.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== pU && (0, MU.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: pU
        }), cU, EU && (0, MU.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: EU
        }), !EU && aU && (0, MU.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: aU
        })]
      })
    }

    function bU(UU) {
      let {
        label: pU,
        caption: aU,
        disabled: EU,
        children: XU
      } = UU;
      return (0, MU.jsxs)("div", {
        className: cU()("ManageField", {
          ManageFieldDisabled: EU
        }),
        children: [(0, MU.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, MU.jsx)("div", {
            className: "ManageFieldLabel",
            children: pU
          }), (0, MU.jsx)("div", {
            className: "ManageFieldCaption",
            children: aU
          })]
        }), (0, MU.jsx)("div", {
          className: "ManageFieldControl",
          children: XU
        })]
      })
    }

    function CU(UU) {
      var pU, aU;
      let {
        schematicData: EU,
        updateSchematicData: cU,
        publishFormEnabled: DU,
        formEnabled: nU
      } = UU;
      const {
        t: VU
      } = (0, vU.J)(), CU = !DU, rU = {
        tpRequests: {
          isEnabled: () => !EU.disableTpRequests,
          mq: UU => cU("disableTpRequests", !UU)
        },
        spawnProtection: {
          isEnabled: () => !EU.disableSpawnProtection,
          mq: UU => cU("disableSpawnProtection", !UU)
        },
        spawnReset: {
          isEnabled: () => !!EU.enableSpawnReset,
          mq: UU => cU("enableSpawnReset", UU)
        },
        smpMarketplace: {
          isEnabled: () => !!EU.enableSmpMarketplace,
          mq: UU => cU("enableSmpMarketplace", UU)
        },
        survivalGuns: {
          isEnabled: () => !!EU.enableSurvivalGuns,
          mq: UU => cU("enableSurvivalGuns", UU)
        },
        fallDamage: {
          isEnabled: () => !EU.disableFallDamage,
          mq: UU => cU("disableFallDamage", !UU)
        },
        dayNight: {
          isEnabled: () => !!EU.enableDayNight,
          mq: UU => cU("enableDayNight", UU)
        }
      };
      return (0, MU.jsxs)(MU.Fragment, {
        children: [!1 === EU.schematicContainsSpawnBlock && (0, MU.jsx)("div", {
          className: "ManageWarningBanner",
          children: VU("worldBuilder:mustContainSpawnBlock")
        }), (0, MU.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, MU.jsxs)(KU, {
            icon: "globe",
            title: VU("worldBuilder:worldRulesSection"),
            disabled: !nU,
            children: [(0, MU.jsx)(bU, {
              label: VU("classic:defaultGamemode"),
              caption: VU("classic:defaultGamemodeDescription"),
              disabled: CU,
              children: (0, MU.jsx)(hU.d, {
                controlClassName: "ManageDropdown",
                options: dU.F.map((UU => ({
                  value: UU,
                  label: XU.E[UU]
                }))),
                value: EU.defaultGamemode,
                onChange: UU => cU("defaultGamemode", UU.value)
              })
            }), (0, MU.jsx)(bU, {
              label: VU("classic:voidDeathHeight"),
              caption: VU("classic:voidDeathHeightDescription"),
              disabled: CU,
              children: (0, MU.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, MU.jsx)("input", {
                  type: "number",
                  max: HU.A,
                  value: null !== (pU = EU.voidDeathHeight) && void 0 !== pU ? pU : "",
                  onChange: UU => {
                    const pU = parseInt(UU.target.value);
                    cU("voidDeathHeight", pU)
                  }
                }), (0, MU.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: VU("worldBuilder:blocksUnit")
                })]
              })
            }), (0, MU.jsx)(bU, {
              label: VU("classic:worldBorder"),
              caption: VU("classic:worldBorderDescription"),
              disabled: CU,
              children: (0, MU.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, MU.jsx)("input", {
                  type: "number",
                  min: HU.G,
                  max: HU.B,
                  placeholder: VU("worldBuilder:noWorldBorderLimit"),
                  value: null !== (aU = EU.worldBorder) && void 0 !== aU ? aU : "",
                  onChange: UU => {
                    const pU = parseInt(UU.target.value);
                    cU("worldBorder", isNaN(pU) ? null : pU)
                  }
                }), (0, MU.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: VU("worldBuilder:blocksUnit")
                })]
              })
            }), (0, MU.jsx)(bU, {
              label: VU("classic:disableMobs"),
              caption: VU("classic:disableMobsDescription"),
              disabled: CU,
              children: (0, MU.jsx)(sU.h, {
                checked: EU.disableMobs,
                setChecked: UU => cU("disableMobs", UU),
                disabled: CU
              })
            })]
          }), (0, MU.jsxs)(KU, {
            icon: "user-group",
            title: VU("worldBuilder:playerAndLobbySection"),
            disabled: !nU,
            children: [(0, MU.jsx)(bU, {
              label: VU("classic:disableKeepInventory"),
              caption: VU("classic:disableKeepInventoryDescription"),
              disabled: CU,
              children: (0, MU.jsx)(sU.h, {
                checked: EU.disableKeepInventory,
                setChecked: UU => cU("disableKeepInventory", UU),
                disabled: CU
              })
            }), (0, MU.jsx)(bU, {
              label: VU("classic:persistInventory"),
              caption: VU("classic:persistInventoryDescription"),
              disabled: CU,
              children: (0, MU.jsx)(hU.d, {
                controlClassName: "ManageDropdown",
                options: dU.p.map((UU => ({
                  value: UU,
                  label: XU.j[UU]
                }))),
                value: EU.persistInventory,
                onChange: UU => cU("persistInventory", UU.value)
              })
            }), (0, MU.jsx)(bU, {
              label: VU("classic:persistWorld"),
              caption: VU("classic:persistWorldDescription"),
              disabled: CU,
              children: (0, MU.jsx)(sU.h, {
                checked: EU.persistWorld,
                setChecked: UU => cU("persistWorld", UU),
                disabled: CU
              })
            }), (0, MU.jsx)(bU, {
              label: VU("classic:disableLobbySpawn"),
              caption: VU("classic:disableLobbySpawnDescription"),
              disabled: CU,
              children: (0, MU.jsx)(sU.h, {
                checked: EU.disableLobbySpawn,
                setChecked: UU => cU("disableLobbySpawn", UU),
                disabled: CU
              })
            }), (0, MU.jsx)(bU, {
              label: VU("classic:hideLobbyCode"),
              caption: VU("classic:hideLobbyCodeDescription"),
              disabled: CU,
              children: (0, MU.jsx)(sU.h, {
                checked: EU.hideLobbyCode,
                setChecked: UU => cU("hideLobbyCode", UU),
                disabled: CU
              })
            })]
          })]
        }), (0, MU.jsx)(KU, {
          icon: "layer-group",
          title: VU("worldBuilder:pluginsSection"),
          disabled: !nU,
          children: (0, MU.jsx)(AU.d, {
            callbacks: rU,
            disabled: CU,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8781: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => Wp,
      b: () => fp,
      c: () => Tp,
      f: () => qp
    });
    var EU = aU(76),
      cU = aU(1897),
      XU = aU(2018),
      dU = aU(2370),
      HU = aU(1609),
      sU = aU(2027),
      hU = aU(1906),
      DU = aU(1932),
      vU = aU(768),
      AU = aU(8786),
      nU = aU(8814),
      MU = aU(1423),
      KU = aU.n(MU),
      VU = aU(2153),
      bU = aU(2056),
      CU = aU(3212),
      rU = aU(1482),
      TU = aU(8768),
      fU = aU(8840),
      WU = aU(7609),
      qU = aU(2020),
      lU = aU(8835),
      RU = aU(8831),
      FU = aU(1702),
      PU = aU(2526),
      IU = aU(434),
      ZU = aU(2314);
    const xU = 2048,
      zU = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      BU = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class uU extends Error {}
    class YU extends Error {}
    class NU extends Error {}

    function LU(UU, pU) {
      const aU = Math.min(1, xU / Math.max(UU, pU));
      return {
        width: Math.max(1, Math.round(UU * aU)),
        height: Math.max(1, Math.round(pU * aU))
      }
    }

    function GU(UU, pU) {
      if (UU instanceof uU) return {
        key: "thumbnail:portraitImagesNotAllowed",
        reportCode: null
      };
      if (UU instanceof YU) return {
        key: "thumbnail:couldNotCompressImage",
        reportCode: null
      };
      if (UU instanceof NU) {
        const UU = pU.name.toLowerCase();
        return BU.has(pU.type) || zU.some((pU => UU.endsWith(pU))) ? {
          key: "thumbnail:failedToUploadImage",
          reportCode: "thumbnail_decode"
        } : {
          key: "feedback:fileTypeImages",
          reportCode: "thumbnail_decode_type"
        }
      }
      return {
        key: "thumbnail:failedToUploadImage",
        reportCode: "thumbnail_process"
      }
    }

    function SU(UU) {
      var pU;
      if (UU instanceof IU.c && UU.errorMessageForUser) return {
        key: UU.errorMessageForUser,
        params: null !== (pU = UU.errorMessageTranslationParams) && void 0 !== pU ? pU : void 0,
        reportCode: null
      };
      const aU = `thumbnail_upload_${(0,ZU.i)(UU)}`;
      return UU instanceof IU.c && 429 === UU.httpCode ? {
        key: "homePage:changeNameTooFast",
        reportCode: aU
      } : (0, ZU.c)(UU) ? {
        key: "homePage:onboardingNameNoAccount",
        reportCode: aU
      } : {
        key: "thumbnail:failedToUploadImage",
        reportCode: aU
      }
    }
    var iU = aU(1455);
    const jU = 50,
      eU = .3;

    function QU(UU) {
      return new Promise(((pU, aU) => {
        const EU = new FileReader;
        EU.onload = () => pU(EU.result), EU.onerror = () => {
          var UU;
          return aU(null !== (UU = EU.error) && void 0 !== UU ? UU : new Error("Couldn't read the file"))
        }, EU.readAsDataURL(UU)
      }))
    }

    function tU(UU, pU) {
      const aU = document.createElement("canvas"),
        {
          width: EU,
          height: cU
        } = LU(UU.naturalWidth, UU.naturalHeight);
      aU.width = EU, aU.height = cU;
      const XU = aU.getContext("2d");
      if (!XU) throw new Error(`No 2d context for a ${EU}x${cU} canvas`);
      XU.imageSmoothingQuality = "high", XU.drawImage(UU, 0, 0, EU, cU);
      let dU = .92,
        HU = aU.toDataURL("image/jpeg", dU);
      for (; .75 * HU.length > pU && dU > .05;) dU -= .05, HU = aU.toDataURL("image/jpeg", dU);
      if (!HU.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${EU}x${cU} canvas`);
      return {
        dataUrl: HU,
        finalQuality: dU
      }
    }

    function JU(UU) {
      return new Promise(((pU, aU) => {
        const EU = new Image;
        EU.onload = () => pU(EU), EU.onerror = () => aU(new NU("Failed to load image")), EU.src = UU
      }))
    }
    async function yU(UU) {
      const pU = await QU(UU),
        aU = await JU(pU);
      if (0 === aU.naturalWidth || 0 === aU.naturalHeight) throw new NU(`Image has no size (${aU.naturalWidth}x${aU.naturalHeight})`);
      if (aU.naturalHeight > aU.naturalWidth) throw new uU;
      const EU = 1024 * jU,
        {
          dataUrl: cU,
          finalQuality: XU
        } = tU(aU, EU);
      if (Math.ceil(.75 * cU.length) > EU) throw new YU;
      return {
        base64Jpg: cU,
        heavilyCompressed: XU < eU
      }
    }

    function kU(UU) {
      var pU;
      let {
        schematicId: aU,
        hasReadUploadPolicy: cU,
        onPolicyValidationError: sU,
        onThumbnailReady: hU
      } = UU;
      const {
        t: AU
      } = (0, HU.J)(), [nU, MU] = (0, EU.useState)(null), [VU, bU] = (0, EU.useState)(""), [CU, rU] = (0, EU.useState)(""), [TU, qU] = (0, EU.useState)(!0), [lU, RU] = (0, EU.useState)(!1), FU = (0, EU.useRef)(!1), [IU, ZU] = (0, EU.useState)(null), [xU, BU] = (0, EU.useState)(!1), [uU, YU] = (0, EU.useState)(!1), NU = (0, EU.useRef)(0), LU = UU => (ZU(null), BU(!1), MU(null), bU(UU), ++NU.current), {
        getRootProps: jU,
        getInputProps: eU,
        isDragActive: QU
      } = (0, fU.e)({
        accept: {
          "image/*": zU
        },
        multiple: !1,
        onDropRejected: UU => {
          UU.some((UU => UU.errors.some((UU => "file-invalid-type" === UU.code)))) && (LU(""), ZU(AU("feedback:fileTypeImages")))
        },
        onDrop: async UU => {
          if (0 === UU.length) return;
          const pU = UU[0],
            aU = LU(pU.name);
          try {
            const UU = await yU(pU);
            if (aU !== NU.current) return;
            MU(UU), BU(UU.heavilyCompressed)
          } catch (EU) {
            if (aU !== NU.current) return;
            const UU = GU(EU, pU);
            null !== UU.reportCode && (0, PU.reportClientError)("uncaught", EU, UU.reportCode), ZU(AU(UU.key, UU.params))
          }
        },
        useFsAccessApi: !1
      }), tU = VU.length <= 30 ? VU : `${VU.slice(0,27)}...`, JU = null !== (pU = null === nU || void 0 === nU ? void 0 : nU.base64Jpg) && void 0 !== pU ? pU : null, kU = CU.trim(), oU = kU.length >= vU.f && kU.length <= vU.e, gU = uU && !nU && !IU, mU = uU && !oU;
      return (0, iU.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, iU.jsxs)("div", {
          ...jU({
            className: KU()("ThumbnailUploadDropzone", {
              ActiveDrag: QU,
              ValidationError: gU
            })
          }),
          children: [(0, iU.jsx)("input", {
            ...eU()
          }), !QU && JU ? (0, iU.jsxs)(iU.Fragment, {
            children: [(0, iU.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, iU.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, iU.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, iU.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, iU.jsx)("img", {
                    src: JU,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, iU.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, iU.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, iU.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, iU.jsx)("img", {
                    src: JU,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, iU.jsxs)("div", {
              children: [(0, iU.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: tU
              }), (0, iU.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: AU("thumbnail:preview")
              })]
            })]
          }) : (0, iU.jsxs)(iU.Fragment, {
            children: [(0, iU.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, iU.jsx)(DU.d, {
                name: "image"
              })
            }), (0, iU.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: AU("thumbnail:dragImageHere")
            })]
          })]
        }), gU && (0, iU.jsx)("div", {
          className: "ThumbnailUploadError",
          children: AU("thumbnail:imageRequired")
        }), (0, iU.jsx)(dU.e, {
          className: KU()("ThumbnailUploadNameInput", {
            ValidationError: mU
          }),
          placeholderText: AU("thumbnail:thumbnailName"),
          defaultValue: CU,
          onValueChange: UU => {
            rU(UU)
          },
          maxLength: vU.e
        }), mU && (0, iU.jsx)("div", {
          className: "ThumbnailUploadError",
          children: AU("thumbnail:nameRequired", {
            min: vU.f,
            max: vU.e
          })
        }), (0, iU.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, iU.jsx)(WU.b, {
            checked: TU,
            onChange: UU => {
              qU(UU.target.checked)
            }
          }), AU("thumbnail:setAsThumbnailOnceApproved")]
        }), xU && (0, iU.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: AU("thumbnail:heavyCompressionWarning")
        }), IU && (0, iU.jsx)("div", {
          className: "ThumbnailUploadError",
          children: IU
        }), (0, iU.jsx)(XU.j, {
          disabled: lU,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (YU(!0), !FU.current && nU && oU && cU) {
              FU.current = !0, RU(!0), ZU(null);
              try {
                await hU(nU.base64Jpg, kU, TU ? aU : null)
              } catch (UU) {
                const pU = SU(UU);
                null !== pU.reportCode && (0, PU.reportClientError)("uncaught", UU, pU.reportCode), ZU(AU(pU.key, pU.params))
              } finally {
                FU.current = !1, RU(!1)
              }
            } else cU || sU()
          },
          children: AU(lU ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const oU = 2e3;

    function gU(UU) {
      let {
        schematicId: pU,
        ownedThumbnailCount: aU,
        onClose: cU,
        onThumbnailReady: XU
      } = UU;
      const {
        t: dU
      } = (0, HU.J)(), {
        userContext: hU
      } = (0, rU.d)(), [AU, nU] = (0, EU.useState)(!1), [MU, VU] = (0, EU.useState)(!1), [bU, CU] = (0, EU.useState)(!1), TU = (0, EU.useRef)(), {
        loading: fU,
        eligibility: PU
      } = (0, lU.c)(), IU = (0, lU.e)();
      (0, EU.useEffect)((() => () => {
        clearTimeout(TU.current)
      }), []);
      const ZU = [];
      hU.isLoggedIn() || ZU.push(dU("thumbnail:mustBeLoggedInToUpload")), aU >= vU.P && ZU.push(dU("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: vU.P
      }));
      const xU = null === PU || void 0 === PU ? void 0 : PU.thumbnailUploadWait;
      if (xU && ZU.push(IU("accountAge" === xU.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", xU.until)), !AU && ZU.length > 0) return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)(FU.c, {
          role: "heading",
          "aria-level": 1,
          children: dU("thumbnail:cannotUploadThumbnail")
        }), (0, iU.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: ZU.map((UU => (0, iU.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, iU.jsx)(DU.d, {
              name: "triangle-exclamation"
            }), (0, iU.jsx)("span", {
              children: UU
            })]
          }, UU)))
        })]
      });
      if (fU) return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)(FU.c, {
          role: "heading",
          "aria-level": 1,
          children: dU("thumbnail:uploadThumbnail")
        }), (0, iU.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, iU.jsx)(sU.c, {})
        })]
      });
      return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)(FU.c, {
          role: "heading",
          "aria-level": 1,
          children: dU("thumbnail:uploadThumbnail")
        }), (0, iU.jsxs)("div", {
          className: KU()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: AU
          }),
          children: [AU && (0, iU.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, iU.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, iU.jsx)(DU.d, {
                name: "check"
              }), (0, iU.jsx)(qU.b, {})]
            }), (0, iU.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: dU("thumbnail:thumbnailUploaded")
            })]
          }), (0, iU.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, iU.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, iU.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: dU("thumbnail:chooseImage", {
                  maxSizeKb: jU
                })
              }), (0, iU.jsx)(kU, {
                schematicId: pU,
                hasReadUploadPolicy: MU,
                onPolicyValidationError: () => {
                  CU(!0)
                },
                onThumbnailReady: async (UU, pU, aU) => {
                  await XU(UU, pU, aU), nU(!0), TU.current = setTimeout(cU, oU)
                }
              })]
            }), (0, iU.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, iU.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: dU("thumbnail:uploadPolicy")
              }), (0, iU.jsx)(RU.e, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, iU.jsxs)("label", {
                className: KU()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: bU && !MU
                }),
                children: [(0, iU.jsx)(WU.b, {
                  checked: MU,
                  onChange: UU => {
                    VU(UU.target.checked)
                  }
                }), dU("thumbnail:agreeToUploadPolicy")]
              }), bU && !MU && (0, iU.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: dU("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }

    function mU(UU) {
      let {
        schematicId: pU,
        ownedThumbnailCount: aU,
        onThumbnailReady: EU,
        onClose: XU
      } = UU;
      cU.NotificationProvider.showCustomPopup({
        body: UU => (0, iU.jsx)(gU, {
          schematicId: pU,
          ownedThumbnailCount: aU,
          onClose: UU,
          onThumbnailReady: EU
        }),
        middleScreenPopupClassName: "SchematicThumbnailPopup",
        onClose: XU,
        unlockPointerKey: "schematicThumbnailUploaderPopup"
      })
    }
    var wU = aU(1651);

    function OU(UU) {
      let {
        imageUrl: pU,
        thumbnailName: aU,
        onClose: EU
      } = UU;
      const {
        t: cU
      } = (0, HU.J)();
      return (0, iU.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, iU.jsx)(FU.c, {
          children: cU("thumbnail:deleteThumbnail")
        }), (0, iU.jsxs)(wU.e, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== pU && (0, iU.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: pU,
            alt: aU
          }), (0, iU.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: aU
          })]
        }), (0, iU.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: cU("thumbnail:deleteThumbnailConfirmation")
        }), (0, iU.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, iU.jsxs)(XU.K, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => EU(!0),
            children: [(0, iU.jsx)(DU.d, {
              name: "trash-can"
            }), " ", cU("general:delete")]
          }), (0, iU.jsx)(XU.e, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => EU(!1),
            children: cU("general:cancel")
          })]
        })]
      })
    }
    var Up = aU(139);
    const pp = ["thumbnail:policyFollowGuidelines"],
      ap = {
        "custom-game-bad-thumbnail": {
          policyRows: ["thumbnail:rejectionBreaksUploadPolicy"],
          example: null,
          fix: "thumbnail:rejectionBadThumbnailFix"
        },
        "thumbnail-random-irrelevant-content": {
          policyRows: ["thumbnail:policyMustReflectGame"],
          example: "thumbnail:rejectionIrrelevantExample",
          fix: "thumbnail:rejectionIrrelevantFix"
        },
        "thumbnail-copyright-content": {
          policyRows: ["thumbnail:policyCopyrightContent"],
          example: "thumbnail:rejectionCopyrightExample",
          fix: "thumbnail:rejectionCopyrightFix"
        },
        "thumbnail-unauthorized-bloxd-branding": {
          policyRows: ["thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags"],
          example: "thumbnail:rejectionUnauthorisedBrandingExample",
          fix: "thumbnail:rejectionUnauthorisedBrandingFix"
        },
        "thumbnail-sexual-content": {
          policyRows: pp,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: pp,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: pp,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Ep(UU) {
      let {
        rejectedThumbnails: pU,
        isAcknowledging: aU,
        onAcknowledge: EU
      } = UU;
      const {
        t: cU
      } = (0, HU.J)();
      return (0, iU.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, iU.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: cU("thumbnail:rejectedByModerators")
        }), pU.map((UU => (0, iU.jsx)(cp, {
          rejected: UU
        }, UU.thumbnail.id))), (0, iU.jsx)(XU.j, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: EU,
          disabled: aU,
          children: aU ? (0, iU.jsx)(sU.c, {}) : cU("thumbnail:gotIt")
        })]
      })
    }

    function cp(UU) {
      var pU;
      let {
        rejected: {
          thumbnail: aU,
          rejection: EU
        }
      } = UU;
      const {
        t: cU
      } = (0, HU.J)(), XU = null !== (pU = (0, Up.c)(ap, EU.policyId)) && void 0 !== pU ? pU : ap["custom-game-bad-thumbnail"], dU = new Date(EU.at).toLocaleDateString();
      return (0, iU.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, iU.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== aU.preview && (0, iU.jsx)("img", {
            src: aU.preview,
            alt: aU.name
          }), null === aU.preview && (0, iU.jsx)(DU.d, {
            name: "image-slash"
          })]
        }), (0, iU.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, iU.jsx)("div", {
            className: "RejectedThumbnailName",
            children: aU.name
          }), (0, iU.jsx)("div", {
            children: null !== EU.gameName ? cU("thumbnail:rejectedGameAndDate", {
              game: EU.gameName,
              date: dU
            }) : dU
          }), null !== EU.reason && (0, iU.jsx)("div", {
            children: cU("creatorModeration:moderatorNote", {
              reason: EU.reason
            })
          }), XU.policyRows.length > 0 && (0, iU.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: XU.policyRows.map((UU => (0, iU.jsxs)("li", {
              children: [(0, iU.jsx)(DU.d, {
                name: "x"
              }), (0, iU.jsx)("span", {
                children: cU(UU)
              })]
            }, UU)))
          }), (0, iU.jsxs)("div", {
            children: [null !== XU.example && null === EU.reason && `${cU(XU.example)} `, cU(XU.fix)]
          })]
        })]
      })
    }
    var Xp = aU(1577);

    function dp(UU) {
      return null !== UU.preview ? UU.preview : UU.approved ? `${Xp.clientSideServerUrls.s3Url}/${(0,VU.h)(UU.id)}` : null
    }

    function Hp(UU) {
      return null !== UU.pendingKey ? {
        pendingKey: UU.pendingKey
      } : {
        thumbnailId: UU.id
      }
    }

    function sp(UU) {
      var pU, aU;
      let {
        schematicData: dU,
        updateSchematicData: hU,
        publishFormEnabled: vU,
        onClose: AU
      } = UU;
      const {
        t: nU
      } = (0, HU.J)(), {
        userContext: MU,
        isUserContextUpdating: VU
      } = (0, rU.d)(), fU = (0, CU.b)(), [WU, qU] = (0, EU.useState)([]), [lU, RU] = (0, EU.useState)([]), [FU, PU] = (0, EU.useState)(!0), [IU, ZU] = (0, EU.useState)(!1), [xU, zU] = (0, EU.useState)(null !== (pU = dU.customThumbnailId) && void 0 !== pU ? pU : null), [BU, uU] = (0, EU.useState)(null), YU = (0, EU.useRef)(null !== (aU = dU.customThumbnailId) && void 0 !== aU ? aU : null), NU = (0, EU.useRef)(0), LU = (0, EU.useRef)(null), GU = (0, EU.useRef)(null), SU = (0, EU.useRef)(null), jU = (0, EU.useRef)(!1);

      function eU(UU, pU) {
        SU.current && (clearTimeout(SU.current), SU.current = null), uU(UU), null !== UU && pU && (SU.current = setTimeout((() => {
          uU(null), SU.current = null
        }), 5e3))
      }(0, EU.useEffect)((() => () => {
        clearTimeout(GU.current), clearTimeout(SU.current)
      }), []);
      const QU = (0, EU.useCallback)((() => {
        PU(!0), bU.e.getOwnedThumbnails(MU).then((UU => {
          const pU = [],
            aU = [];
          for (const EU of UU.thumbnails) EU.rejection ? pU.push({
            thumbnail: EU,
            rejection: EU.rejection
          }) : aU.push(EU);
          pU.sort(((UU, pU) => pU.rejection.at - UU.rejection.at)), aU.sort(((UU, pU) => {
            const aU = UU.approved ? 1 : 0,
              EU = (pU.approved ? 1 : 0) - aU;
            return 0 !== EU ? EU : pU.lastUpdatedAt - UU.lastUpdatedAt
          })), RU(pU), qU(aU)
        })).catch((UU => {
          console.error("Failed to fetch thumbnails:", UU)
        })).finally((() => {
          PU(!1)
        }))
      }), [MU]);
      async function tU(UU, pU, aU) {
        return bU.e.uploadSchematicThumbnail(MU, UU, pU, aU).then((() => {
          eU({
            text: nU("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), QU()
        }))
      }

      function JU() {
        NU.current = Date.now(), GU.current = null;
        const UU = LU.current;
        LU.current = null, eU({
          text: nU("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), bU.e.setSchematicThumbnail(MU, dU.schematicId, UU).then((() => {
          fU.current && (eU({
            text: nU("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), YU.current = UU, hU("customThumbnailId", UU), hU("customThumbnailBlurhash", void 0), hU("customThumbnailVariants", void 0))
        })).catch((UU => {
          fU.current && (eU({
            text: UU.errorMessageForUser ? nU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : nU("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), zU(YU.current))
        }))
      }
      async function yU(UU, pU) {
        UU.stopPropagation();
        const aU = await cU.NotificationProvider.showCustomPopup({
            body: UU => (0, iU.jsx)(OU, {
              imageUrl: dp(pU),
              thumbnailName: pU.name,
              onClose: pU => {
                pU && (jU.current = !0), UU()
              }
            }),
            middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
            onClose: AU
          }).getResult(),
          EU = jU.current;
        jU.current = !1, EU && !0 === aU && (fU.current && eU({
          text: nU("thumbnail:deletingThumbnail"),
          type: "info"
        }, !1), bU.e.deleteSchematicThumbnail(MU, Hp(pU)).then((() => {
          fU.current && (eU({
            text: nU("thumbnail:thumbnailDeleted"),
            type: "success"
          }, !0), null !== pU.id && YU.current === pU.id && kU(null), QU())
        })).catch((UU => {
          fU.current && eU({
            text: UU.errorMessageForUser ? nU(UU.errorMessageForUser, UU.errorMessageTranslationParams) : nU("thumbnail:failedToDeleteThumbnail"),
            type: "error"
          }, !0)
        })))
      }

      function kU(UU) {
        zU(UU), LU.current = UU;
        const pU = Date.now() - NU.current;
        pU >= 1e3 ? JU() : (eU({
          text: nU("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), GU.current || (GU.current = setTimeout((() => {
          JU()
        }), 1e3 - pU)))
      }
      return (0, EU.useEffect)((() => {
        !1 === VU && QU()
      }), [VU, QU]), (0, iU.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, iU.jsxs)("div", {
          className: "SectionTitle",
          children: [nU("thumbnail:gameThumbnail"), BU && (0, iU.jsx)("span", {
            className: KU()("ThumbnailActionMsg", `ThumbnailActionMsg--${BU.type}`),
            children: BU.text
          })]
        }), (0, iU.jsxs)(wU.e, {
          level: 2,
          className: "SectionBody",
          children: [lU.length > 0 && (0, iU.jsx)(Ep, {
            rejectedThumbnails: lU,
            isAcknowledging: IU,
            onAcknowledge: async function() {
              ZU(!0);
              const UU = await Promise.allSettled(lU.map((UU => {
                let {
                  thumbnail: pU
                } = UU;
                return bU.e.deleteSchematicThumbnail(MU, Hp(pU))
              })));
              if (!fU.current) return;
              ZU(!1);
              const pU = UU.filter((UU => "rejected" === UU.status));
              pU.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", pU), eU({
                text: nU("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), QU()
            }
          }), (0, iU.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, iU.jsxs)(wU.e, {
              level: 3,
              surface: "raised",
              className: KU()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === xU
              }),
              "data-click-sound": "on",
              onClick: () => kU(null),
              children: [(0, iU.jsx)(TU.c, {
                game: {
                  schematicId: dU.schematicId,
                  imageBlurhash: dU.imageBlurhash
                }
              }), (0, iU.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: nU("general:default")
              })]
            }), FU && (0, iU.jsx)(sU.c, {}), WU.map((UU => {
              var pU;
              const aU = dp(UU);
              return (0, iU.jsxs)(wU.e, {
                level: 3,
                surface: "raised",
                className: KU()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: UU.approved && xU === UU.id,
                  ThumbnailGridItemPending: !UU.approved
                }),
                "data-click-sound": UU.approved ? "on" : void 0,
                onClick: () => {
                  UU.approved && kU(UU.id)
                },
                children: [null !== aU && (0, iU.jsx)("img", {
                  src: aU,
                  alt: UU.name
                }), (0, iU.jsx)(XU.K, {
                  className: "ThumbnailDeleteButton",
                  onClick: pU => yU(pU, UU),
                  children: (0, iU.jsx)(DU.d, {
                    name: "trash-can"
                  })
                }), UU.approved && (0, iU.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: UU.name
                }), !UU.approved && (0, iU.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, iU.jsx)(DU.d, {
                    name: "hourglass-clock"
                  })
                }), !UU.approved && (0, iU.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [UU.name, (0, iU.jsx)("br", {}), nU("thumbnail:pendingApproval")]
                })]
              }, null !== (pU = UU.id) && void 0 !== pU ? pU : UU.pendingKey)
            })), (0, iU.jsxs)("div", {
              className: KU()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !vU
              }),
              "data-click-sound": vU ? "on" : void 0,
              onClick: () => {
                vU && mU({
                  schematicId: dU.schematicId,
                  ownedThumbnailCount: WU.length,
                  onThumbnailReady: tU,
                  onClose: AU
                })
              },
              children: [(0, iU.jsx)(DU.d, {
                name: "plus"
              }), (0, iU.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: nU("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var hp = aU(3255),
      Dp = aU(8878),
      vp = aU(8885),
      Ap = aU(8892);

    function np(UU) {
      let {
        schematicData: pU,
        setTexturePack: aU,
        initializeTexturePack: cU,
        publishFormEnabled: XU
      } = UU;
      const {
        t: dU
      } = (0, HU.J)(), [sU, hU] = (0, EU.useState)(null), [DU, vU] = (0, EU.useState)(null), [AU, nU] = (0, EU.useState)(!1), MU = (0, CU.b)(), VU = XU && !AU, bU = pU.customTexturePackKey;

      function rU(UU) {
        var pU;
        hU(UU.metaData.id), vU(null !== (pU = UU.metaData.fromFolderName) && void 0 !== pU ? pU : null), (UU.metaData.id !== hp.u.CUSTOM || UU.metaData.fromFolderName) && aU(UU)
      }
      return (0, EU.useEffect)((() => {
        bU && (nU(!0), (0, Dp.b)(bU).then((UU => {
          var pU;
          MU.current && (UU ? (hU(UU.metaData.id), vU(null !== (pU = UU.metaData.fromFolderName) && void 0 !== pU ? pU : null), cU(UU)) : console.error(`No texture pack at ${bU}`))
        })).catch((UU => {
          console.error("Error fetching texture pack: ", UU)
        })).finally((() => {
          nU(!1)
        })))
      }), [bU, cU, MU]), (0, iU.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, iU.jsx)("div", {
          className: "SectionTitle",
          children: dU("customTexturePack:customTexturePack")
        }), (0, iU.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, iU.jsx)(wU.e, {
            level: 3,
            className: KU()("TexturePack", {
              Selected: null === sU && !AU,
              Disabled: !VU
            }),
            "data-click-sound": VU ? "on" : void 0,
            onClick: () => {
              VU && (hU(null), aU(null), vU(null))
            },
            children: (0, iU.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(hp.u).map((UU => (0, iU.jsx)(vp.g, {
            id: UU,
            isSelected: UU === sU,
            setSelected: rU,
            disabled: !VU
          }, UU)))]
        }), sU === hp.u.CUSTOM && (0, iU.jsx)(Ap.e, {
          folderName: DU,
          onTexturePackUpdated: rU,
          disabled: !VU,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Mp = aU(8929),
      Kp = aU(467),
      Vp = aU(8791),
      bp = aU(6170);

    function Cp(UU) {
      var pU;
      let {
        gameCategory: aU,
        setGameCategory: EU,
        disabled: cU
      } = UU;
      const dU = null !== (pU = (0, Kp.Db)(aU)) && void 0 !== pU ? pU : "other";
      return (0, iU.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, iU.jsx)(Vp.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: cU,
          children: (0, iU.jsx)(bp.d, {
            options: Kp.qb.map((UU => ({
              value: UU,
              label: Kp.mb[UU]
            }))),
            value: dU,
            onChange: UU => {
              UU.value !== dU && EU(Kp.eb[UU.value][0])
            }
          })
        }), (0, iU.jsx)(Vp.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: cU,
          children: (0, iU.jsx)(wU.e, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: Kp.eb[dU].map((UU => (0, iU.jsx)(XU.V, {
              active: UU === aU,
              onClick: () => {
                EU(UU)
              },
              children: (0, Kp.Cb)(UU)
            }, UU)))
          })
        })]
      })
    }
    var rp = aU(8822);

    function Tp(UU) {
      let {
        editor: pU,
        onClose: aU
      } = UU;
      const {
        t: EU
      } = (0, HU.J)(), {
        schematicData: cU,
        updateSchematicData: XU,
        publishFormEnabled: sU,
        formEnabled: hU
      } = pU;
      return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsxs)(AU.e, {
          icon: "pen-to-square",
          title: EU("worldBuilder:basicsSection"),
          disabled: !hU,
          children: [(0, iU.jsx)(AU.g, {
            label: EU("general:name"),
            caption: EU("worldBuilder:schematicNameTagsHint"),
            children: (0, iU.jsx)(dU.e, {
              className: "SchematicPageName",
              defaultValue: cU.name,
              onValueChange: UU => XU("name", UU),
              placeholderText: EU("worldBuilder:schematicNamePlaceholder"),
              maxLength: vU.db
            })
          }), (0, iU.jsx)(AU.g, {
            label: EU("general:description"),
            children: (0, iU.jsx)(dU.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: cU.description,
              onValueChange: UU => XU("description", UU),
              placeholderText: EU("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: vU.bb
            })
          }), (0, iU.jsx)(Cp, {
            gameCategory: cU.gameCategory,
            setGameCategory: UU => XU("gameCategory", UU),
            disabled: !sU
          }), !0 === cU.gamePublished && (0, iU.jsx)(sp, {
            schematicData: cU,
            updateSchematicData: XU,
            publishFormEnabled: sU,
            onClose: function() {
              null === aU || void 0 === aU || aU()
            }
          }), (0, iU.jsx)(rp.f, {})]
        }), (0, iU.jsx)(AU.h, {
          schematicData: cU,
          updateSchematicData: XU,
          publishFormEnabled: sU,
          formEnabled: hU
        }), !0 === cU.gamePublished && (0, iU.jsx)(AU.e, {
          icon: "palette",
          title: EU("worldBuilder:texturePackSection"),
          disabled: !hU,
          children: (0, iU.jsx)(np, {
            schematicData: cU,
            setTexturePack: pU.setTexturePack,
            initializeTexturePack: pU.initializeTexturePack,
            publishFormEnabled: sU
          })
        })]
      })
    }

    function fp(UU) {
      let {
        editor: pU
      } = UU;
      const {
        t: aU
      } = (0, HU.J)(), {
        schematicData: EU,
        formEnabled: cU,
        hasUnsavedChanges: dU,
        publishSuspendedUntil: vU
      } = pU, AU = (0, lU.f)(), nU = !0 === EU.gamePublished ? vU : null, MU = cU && dU && null === nU;
      return (0, iU.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== nU && (0, iU.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: AU(nU)
        }), cU && dU && null === nU && (0, iU.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, iU.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), aU("worldBuilder:unsavedChanges")]
        }), (0, iU.jsx)(hU.g, {
          tooltipInner: (0, iU.jsx)("div", {
            className: "SaveButtonTooltip",
            children: aU(cU && !dU ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, iU.jsxs)(XU.c, {
            className: "SaveChangesButton",
            onClick: () => pU.saveSchematic(EU.gamePublished),
            disabled: !MU,
            children: [(0, iU.jsxs)("span", {
              className: cU ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, iU.jsx)(DU.d, {
                name: "wrench"
              }), " ", aU("worldBuilder:saveChanges")]
            }), !cU && (0, iU.jsx)(sU.c, {})]
          })
        })]
      })
    }

    function Wp(UU) {
      let {
        schematic: pU,
        onSchematicUpdate: aU,
        onClose: cU,
        inSourceWorld: dU,
        presetGameCategory: sU
      } = UU;
      const {
        t: hU
      } = (0, HU.J)();

      function DU() {
        null === cU || void 0 === cU || cU()
      }
      const vU = (0, Mp.b)(pU, {
        onNavigateAway: DU,
        inSourceWorld: dU,
        presetGameCategory: sU
      });
      return (0, EU.useEffect)((() => {
        null === aU || void 0 === aU || aU(vU.schematicData)
      }), [vU.schematicData, aU]), (0, iU.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, iU.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, iU.jsx)(XU.b, {
            onClick: DU,
            children: hU("worldBuilder:back")
          }), (0, iU.jsx)(AU.e, {
            icon: "rocket-launch",
            title: hU("worldBuilder:actionsSection"),
            disabled: !vU.formEnabled,
            children: (0, iU.jsx)(nU.b, {
              editor: vU
            })
          }), (0, iU.jsx)(Tp, {
            editor: vU,
            onClose: DU
          })]
        }), (0, iU.jsx)(fp, {
          editor: vU
        })]
      })
    }

    function qp(UU) {
      let {
        schematic: pU,
        onSchematicUpdate: aU,
        onClose: EU,
        inSourceWorld: XU,
        presetGameCategory: dU
      } = UU;
      cU.NotificationProvider.showCustomPopup({
        body: UU => (0, iU.jsx)(Wp, {
          schematic: pU,
          onSchematicUpdate: aU,
          onClose: UU,
          inSourceWorld: XU,
          presetGameCategory: dU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: EU,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8814: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => KU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(1609),
      HU = aU(1932),
      sU = aU(2018),
      hU = aU(1906),
      DU = aU(2027),
      vU = aU(8822),
      AU = aU(1901),
      nU = aU(8835),
      MU = aU(1455);

    function KU(UU) {
      let {
        editor: pU,
        className: aU,
        publishRefusal: cU = null
      } = UU;
      const {
        t: KU
      } = (0, dU.J)(), {
        schematicData: VU,
        formEnabled: bU,
        publishFormEnabled: CU,
        publishSuspendedUntil: rU
      } = pU, TU = !bU || !CU, fU = (0, nU.f)(), [WU, qU] = (0, EU.useState)(!1), lU = () => {
        qU(!1)
      };
      return (0, MU.jsxs)("div", {
        className: XU()("PublishButtonContainer", aU),
        children: [pU.canEditSourceWorld && (0, MU.jsxs)(sU.c, {
          onClick: pU.editSourceWorld,
          disabled: !bU,
          children: [(0, MU.jsx)(HU.d, {
            name: "edit"
          }), " ", KU("worldBuilder:editSourceWorld")]
        }), !VU.gamePublished && (0, MU.jsx)(hU.g, {
          tooltipInner: (0, MU.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== cU && void 0 !== cU ? cU : KU("worldBuilder:publishAsGameDescription")
          }),
          children: (0, MU.jsxs)(sU.j, {
            onClick: () => {
              if (!0 !== VU.isStarterAutoExport) return pU.saveSchematic(!0);
              qU(!0)
            },
            disabled: TU || null !== cU || null !== rU,
            children: [(0, MU.jsx)(HU.d, {
              name: "rocket-launch"
            }), " ", KU("worldBuilder:publishAsGame"), " ", (0, MU.jsx)(HU.d, {
              name: "info-circle"
            })]
          })
        }), !0 === VU.gamePublished && (0, MU.jsxs)(MU.Fragment, {
          children: [(0, MU.jsx)(hU.g, {
            tooltipInner: (0, MU.jsx)("div", {
              className: "PublishButtonTooltip",
              children: KU("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, MU.jsxs)(sU.K, {
              onClick: pU.unpublishSchematic,
              disabled: TU,
              children: [(0, MU.jsx)(HU.d, {
                name: "rocket-launch"
              }), " ", KU("worldBuilder:unpublishAsGame"), " ", (0, MU.jsx)(HU.d, {
                name: "info-circle"
              })]
            })
          }), (0, MU.jsxs)(sU.c, {
            onClick: pU.playGame,
            disabled: TU,
            children: [(0, MU.jsx)(HU.d, {
              name: "joystick"
            }), " ", KU("general:playGame")]
          })]
        }), !bU && (0, MU.jsx)(DU.c, {
          loaderType: "Secondary"
        }), !VU.gamePublished && null !== rU && (0, MU.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: fU(rU)
        }), pU.askingPublishingPolicy && (0, MU.jsx)(vU.c, {
          onAnswer: pU.answerPublishingPolicy
        }), WU && (0, MU.jsx)(AU.g, {
          close: lU,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: lU
          }
        })]
      })
    }
  },
  8878: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      f: () => XU
    });
    var EU = aU(1577),
      cU = aU(2056);
    async function XU(UU, pU) {
      try {
        return await cU.e.getGame(UU, pU, !0)
      } catch (aU) {
        if ((0, cU.i)(aU)) throw aU;
        return console.error("Failed to get game, asking again", aU), await cU.e.getGame(UU, pU, !0)
      }
    }
    async function dU(UU) {
      const pU = await fetch(`${EU.clientSideServerUrls.s3Url}/${UU}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === pU.status || 403 === pU.status) return null;
      if (!pU.ok) throw new Error(`Failed to download the texture pack (${pU.status})`);
      return await pU.json()
    }
  },
  8835: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      e: () => sU,
      f: () => hU
    });
    var EU = aU(76),
      cU = aU(2056),
      XU = aU(1609),
      dU = aU(1482);

    function HU() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: pU
      } = (0, dU.d)(), [aU, XU] = (0, EU.useState)((() => ({
        loading: UU && pU.isLoggedIn(),
        eligibility: null
      })));
      if ((0, EU.useEffect)((() => {
          if (!UU || !pU.isLoggedIn()) return void XU({
            loading: !1,
            eligibility: null
          });
          let aU = !1;
          return cU.e.getCreatorEligibility(pU).then((UU => {
            aU || XU({
              loading: !1,
              eligibility: UU
            })
          })).catch((UU => {
            console.warn("Failed to load creator eligibility", UU), aU || XU({
              loading: !1,
              eligibility: null
            })
          })), () => {
            aU = !0
          }
        }), [pU, UU]), null === aU.eligibility) return aU;
      const HU = Date.now(),
        {
          thumbnailUploadWait: sU,
          publishSuspendedUntil: hU
        } = aU.eligibility;
      return {
        loading: aU.loading,
        eligibility: {
          thumbnailUploadWait: null !== sU && sU.until > HU ? sU : null,
          publishSuspendedUntil: null !== hU && hU > HU ? hU : null
        }
      }
    }

    function sU() {
      const {
        t: UU,
        selectedLanguage: pU
      } = (0, XU.J)();
      return (aU, EU) => UU(aU, {
        date: (0, XU.g)(pU.code, aU, EU, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function hU() {
      const {
        t: UU,
        selectedLanguage: pU
      } = (0, XU.J)();
      return aU => {
        const EU = "worldBuilder:publishSuspended";
        return UU(EU, {
          date: (0, XU.g)(pU.code, EU, aU, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8929: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => rU
    });
    var EU = aU(76),
      cU = aU(118),
      XU = aU(144),
      dU = aU(434),
      HU = aU(3913),
      sU = aU(2105),
      hU = aU(28),
      DU = aU(2760),
      vU = aU(2056),
      AU = aU(3308),
      nU = aU(1897),
      MU = aU(2265),
      KU = aU(1482),
      VU = aU(2071),
      bU = aU(8835);

    function CU(UU, pU) {
      return {
        schematicId: UU.schematicId,
        name: UU.name,
        description: UU.description,
        gamePublished: pU,
        gameCategory: UU.gameCategory,
        defaultGamemode: UU.defaultGamemode,
        voidDeathHeight: UU.voidDeathHeight,
        disableKeepInventory: UU.disableKeepInventory,
        disableTpRequests: UU.disableTpRequests,
        disableLobbySpawn: UU.disableLobbySpawn,
        disableMobs: UU.disableMobs,
        disableSpawnProtection: UU.disableSpawnProtection,
        disableFallDamage: UU.disableFallDamage,
        worldBorder: UU.worldBorder,
        hideLobbyCode: UU.hideLobbyCode,
        enableSmpMarketplace: UU.enableSmpMarketplace,
        enableSurvivalGuns: UU.enableSurvivalGuns,
        enableSpawnReset: UU.enableSpawnReset,
        enableDayNight: UU.enableDayNight,
        persistWorld: UU.persistWorld,
        persistInventory: UU.persistInventory
      }
    }

    function rU(UU) {
      var pU, aU;
      let {
        onNavigateAway: rU,
        inSourceWorld: TU = !1,
        canManage: fU = !0,
        presetGameCategory: WU = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: qU
      } = (0, KU.d)(), lU = (0, VU.useNavigatePreserveSearch)(), [RU, FU] = (0, EU.useState)({
        ...UU,
        gameCategory: null !== WU && void 0 !== WU ? WU : UU.gameCategory
      }), [PU, IU] = (0, EU.useState)("Enter"), [ZU, xU] = (0, EU.useState)(void 0), [zU, BU] = (0, EU.useState)(!1), uU = (0, EU.useRef)(CU(UU, UU.gamePublished)), YU = (0, EU.useRef)(void 0), NU = "Enter" === PU, LU = null !== (pU = null === (aU = (0, bU.c)(fU).eligibility) || void 0 === aU ? void 0 : aU.publishSuspendedUntil) && void 0 !== pU ? pU : null, GU = qU.playerHasRank("developer") || qU.playerHasRank("admin") || "Enter" === PU && !1 !== RU.schematicContainsSpawnBlock, SU = void 0 !== ZU && ZU !== YU.current || JSON.stringify(CU(RU, RU.gamePublished)) !== JSON.stringify(uU.current);

      function iU(UU, pU) {
        FU((aU => ({
          ...aU,
          [UU]: pU
        })))
      }
      const jU = (0, EU.useCallback)((UU => {
        YU.current = UU, xU(UU)
      }), []);

      function eU() {
        return (0, sU.A)((0, XU.w)(RU.schematicId), RU)
      }

      function QU(UU, pU) {
        IU("Loading");
        const aU = CU(RU, UU),
          EU = ZU !== YU.current ? ZU : void 0;
        vU.e.updateSchematic(qU, aU, EU, pU).then((pU => {
          let {
            customTexturePackKey: EU
          } = pU;
          IU("Success"), iU("customTexturePackKey", EU), uU.current = aU, YU.current = void 0, xU(void 0), !UU || RU.gamePublished || rU || MU.k.showGamePublished(RU.name, eU()), setTimeout((() => {
            iU("gamePublished", UU), IU("Enter")
          }), 1e3)
        })).catch((UU => {
          if (UU instanceof dU.c && UU.errorMessageForUser === HU.I && void 0 === pU) return IU("Enter"), void BU(!0);
          var aU;
          (console.error("Failed to save schematic:", UU), IU("Error"), UU instanceof dU.c && UU.errorMessageForUser) && nU.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: UU.errorMessageForUser,
            textOpts: {
              subtitle: null !== (aU = UU.errorMessageTranslationParams) && void 0 !== aU ? aU : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            IU("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: RU,
        updateSchematicData: iU,
        setTexturePack: xU,
        initializeTexturePack: jU,
        updateState: PU,
        formEnabled: NU,
        publishFormEnabled: GU,
        hasUnsavedChanges: SU,
        publishSuspendedUntil: LU,
        canEditSourceWorld: !TU,
        saveSchematic: QU,
        unpublishSchematic: function() {
          nU.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((UU => {
            !0 === UU && QU(!1)
          }))
        },
        askingPublishingPolicy: zU,
        answerPublishingPolicy: function(UU) {
          BU(!1), UU && QU(!0, HU.M)
        },
        editSourceWorld: function() {
          IU("Loading"), AU.d.getSourceWorld(RU.schematicId).then((UU => {
            DU.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, hU.m)("other"), lU((0, cU.e)("classic", UU)), null === rU || void 0 === rU || rU()
          })).catch((UU => {
            console.error("Failed to get source world:", UU), IU("Error"), setTimeout((() => {
              IU("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          DU.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), lU(eU()), null === rU || void 0 === rU || rU()
        }
      }
    }
  },
  8824: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(2378),
      HU = aU(1455);

    function sU(UU) {
      let {
        children: pU,
        className: aU,
        padDefaultFocus: cU = !1,
        onScrolledToEnd: sU
      } = UU;
      const hU = (0, EU.useRef)(null),
        {
          after: DU
        } = (0, dU.i)(hU, "y");
      return (0, EU.useEffect)((() => {
        DU || null === sU || void 0 === sU || sU()
      }), [DU, sU]), (0, HU.jsx)("div", {
        ref: hU,
        className: XU()("ScrollToEndText", aU, {
          ScrollToEndTextMoreBelow: DU
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": cU || void 0,
        children: pU
      })
    }
  },
  8794: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);