export const id = 147;
export const ids = [147];
export const modules = {
  7924: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => AF,
      g: () => rF,
      j: () => CF
    });
    var EF = yF(1546),
      VF = (yF(7930), yF(1469)),
      UF = yF(1302),
      ZF = yF.n(UF),
      pF = yF(1803),
      uF = (yF(70), yF(6751)),
      HF = yF(1824),
      NF = yF(1343);

    function rF(FF) {
      let {
        children: LF,
        label: yF,
        className: UF,
        circleInfoText: uF,
        disabled: rF,
        onLabelClick: AF
      } = FF;
      const {
        t: CF
      } = (0, VF.H)(), JF = (0, NF.jsxs)(EF.d, {
        level: 2,
        surface: "panel",
        className: ZF()("Label", {
          ClickableLabel: void 0 !== AF
        }),
        onClick: AF,
        children: [CF(yF), uF && (0, NF.jsx)(HF.b, {
          name: "circle-info"
        })]
      });
      return (0, NF.jsxs)("div", {
        className: ZF()("LabeledInput", {
          [UF]: UF,
          DisabledLabelInput: rF
        }),
        children: [uF && (0, NF.jsx)(pF.e, {
          tooltipInner: (0, NF.jsx)("div", {
            className: "LabeledInputTooltip",
            children: CF(uF)
          }),
          children: JF
        }), !uF && JF, LF]
      })
    }

    function AF(FF) {
      let {
        checked: LF,
        setChecked: yF,
        disabled: VF = !1,
        ariaLabel: UF
      } = FF;
      return (0, NF.jsx)(EF.d, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": VF || void 0,
        onClick: FF => {
          VF || yF(!LF)
        },
        children: (0, NF.jsx)(uF.e, {
          checked: LF,
          onChange: FF => {
            yF(FF.target.checked)
          },
          disabled: VF,
          ariaLabel: UF
        })
      })
    }

    function CF(FF) {
      let {
        checked: LF,
        setChecked: yF,
        disabled: EF
      } = FF;
      return (0, NF.jsx)("div", {
        className: ZF()("SwitchContainer", {
          SwitchContainerDisabled: EF
        }),
        onClick: () => {
          EF || yF(!LF)
        },
        children: (0, NF.jsx)(uF.e, {
          checked: LF,
          onChange: FF => {
            yF(FF.target.checked)
          },
          disabled: !!EF
        })
      })
    }
  },
  7935: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(7080),
      ZF = yF(1469),
      pF = yF(1546),
      uF = yF(1343);
    const HF = [...UF.j, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function NF(FF) {
      const {
        disabled: LF,
        hideWrapper: yF
      } = FF, {
        t: EF
      } = (0, ZF.H)(), VF = (FF.advancedMode ? HF.map((LF => [LF, FF.callbacks[LF]])) : UF.j.map((LF => [LF, FF.callbacks[LF]]))).map((FF => {
        let [yF, EF] = FF;
        return (0, uF.jsx)(rF, {
          plugin: yF,
          callbacks: EF,
          disabled: LF
        }, yF)
      }));
      return yF ? (0, uF.jsx)("div", {
        className: "PluginsGrid",
        children: VF
      }) : (0, uF.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, uF.jsx)("div", {
          className: "SectionTitle",
          children: EF("worldBuilder:pluginsSection")
        }), (0, uF.jsx)(pF.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: VF
        })]
      })
    }

    function rF(FF) {
      let {
        plugin: LF,
        callbacks: {
          isEnabled: yF,
          Xk: EF
        },
        disabled: UF
      } = FF;
      const {
        t: HF
      } = (0, ZF.H)(), NF = yF();
      return (0, uF.jsxs)(pF.d, {
        level: 2,
        className: VF()("PluginCard", {
          PluginCardEnabled: NF,
          PluginCardDisabledForm: UF
        }),
        "data-pad-focusable": !0,
        "aria-disabled": UF || void 0,
        onClick: () => {
          UF || EF(!NF)
        },
        children: [(0, uF.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, uF.jsx)("img", {
            src: `/textures/games/classic/customGames/${LF}.png`,
            alt: LF
          })
        }), (0, uF.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, uF.jsx)("div", {
            className: "PluginCardTitle",
            children: HF(AF[LF])
          }), (0, uF.jsx)("div", {
            className: "PluginCardDescription",
            children: HF(CF[LF])
          })]
        }), (0, uF.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: HF(NF ? "general:on" : "general:off")
        })]
      })
    }
    const AF = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      CF = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7953: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1469),
      ZF = yF(1824),
      pF = yF(1343);

    function uF(FF) {
      let {
        textKey: LF,
        allowed: yF
      } = FF;
      const {
        t: EF
      } = (0, UF.H)();
      return (0, pF.jsxs)("li", {
        className: VF()("PolicyListItem", yF ? "Allowed" : "NotAllowed"),
        children: [(0, pF.jsx)(ZF.b, {
          name: yF ? "check" : "x"
        }), (0, pF.jsx)("span", {
          children: EF(LF)
        })]
      })
    }

    function HF(FF) {
      let {
        allowed: LF,
        notAllowed: yF
      } = FF;
      return (0, pF.jsxs)("ul", {
        className: "PolicyList",
        children: [LF.map((FF => (0, pF.jsx)(uF, {
          textKey: FF,
          allowed: !0
        }, FF))), yF.map((FF => (0, pF.jsx)(uF, {
          textKey: FF,
          allowed: !1
        }, FF)))]
      })
    }
  },
  7946: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => eF,
      i: () => bF
    });
    var EF = yF(70),
      VF = yF(3894),
      UF = yF(1469),
      ZF = yF(7924),
      pF = yF(1824),
      uF = yF(1798),
      HF = yF(1936),
      NF = yF(7948),
      rF = yF(7953),
      AF = yF(1343);
    const CF = VF.H.map((FF => `worldBuilder:publishingPolicy_${FF}`)),
      JF = Object.keys(VF.K).map((FF => `worldBuilder:publishingPolicy_${FF}`));

    function GF(FF) {
      let {
        onScrolledToEnd: LF
      } = FF;
      return (0, AF.jsx)(NF.d, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: LF,
        children: (0, AF.jsx)(rF.e, {
          allowed: CF,
          notAllowed: JF
        })
      })
    }

    function eF(FF) {
      let {
        onAnswer: LF
      } = FF;
      const [yF, VF] = (0, EF.useState)(!1), [UF, pF] = (0, EF.useState)(!1), HF = (0, EF.useCallback)((() => {
        pF(!0)
      }), []);
      return (0, AF.jsxs)(uF.h, {
        close: () => {
          LF(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !yF,
          onClick: () => {
            LF(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            LF(!1)
          }
        },
        children: [(0, AF.jsx)(GF, {
          onScrolledToEnd: HF
        }), (0, AF.jsx)(ZF.g, {
          className: "PublishingPolicyAgree",
          label: UF ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !UF,
          onLabelClick: () => {
            VF(!yF)
          },
          children: (0, AF.jsx)(ZF.e, {
            checked: yF,
            setChecked: VF,
            disabled: !UF
          })
        })]
      })
    }

    function bF() {
      const {
        t: FF
      } = (0, UF.H)(), [LF, yF] = (0, EF.useState)(!1);
      return (0, AF.jsxs)(AF.Fragment, {
        children: [(0, AF.jsxs)(HF.R, {
          className: "PublishingPolicyLink",
          onClick: () => {
            yF(!0)
          },
          children: [(0, AF.jsx)(pF.b, {
            name: "shield-halved"
          }), " ", FF("worldBuilder:publishingPolicy")]
        }), LF && (0, AF.jsx)(uF.h, {
          close: () => {
            yF(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, AF.jsx)(GF, {})
        })]
      })
    }
  },
  7916: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => GF,
      e: () => eF,
      g: () => vF
    });
    yF(70);
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(430),
      ZF = yF(7080),
      pF = yF(727),
      uF = yF(7924),
      HF = yF(5245),
      NF = yF(1824),
      rF = yF(1469),
      AF = yF(7935),
      CF = yF(1546),
      JF = yF(1343);

    function GF(FF) {
      let {
        icon: LF,
        title: yF,
        disabled: EF,
        children: UF
      } = FF;
      return (0, JF.jsxs)(CF.d, {
        level: 3,
        surface: "control",
        className: VF()("ManageCard", {
          ManageCardDisabled: EF
        }),
        children: [(0, JF.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, JF.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, JF.jsx)(NF.b, {
              name: LF
            })
          }), (0, JF.jsx)("div", {
            children: (0, JF.jsx)("h2", {
              className: "ManageCardTitle",
              children: yF
            })
          })]
        }), (0, JF.jsxs)("div", {
          className: "ManageCardBody",
          children: [UF, EF && (0, JF.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function eF(FF) {
      let {
        label: LF,
        caption: yF,
        problem: EF,
        children: VF
      } = FF;
      return (0, JF.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== LF && (0, JF.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: LF
        }), VF, EF && (0, JF.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: EF
        }), !EF && yF && (0, JF.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: yF
        })]
      })
    }

    function bF(FF) {
      let {
        label: LF,
        caption: yF,
        disabled: EF,
        children: UF
      } = FF;
      return (0, JF.jsxs)("div", {
        className: VF()("ManageField", {
          ManageFieldDisabled: EF
        }),
        children: [(0, JF.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, JF.jsx)("div", {
            className: "ManageFieldLabel",
            children: LF
          }), (0, JF.jsx)("div", {
            className: "ManageFieldCaption",
            children: yF
          })]
        }), (0, JF.jsx)("div", {
          className: "ManageFieldControl",
          children: UF
        })]
      })
    }

    function vF(FF) {
      var LF, yF;
      let {
        schematicData: EF,
        updateSchematicData: VF,
        publishFormEnabled: NF,
        formEnabled: CF
      } = FF;
      const {
        t: eF
      } = (0, rF.H)(), vF = !NF, QF = {
        tpRequests: {
          isEnabled: () => !EF.disableTpRequests,
          Xk: FF => VF("disableTpRequests", !FF)
        },
        spawnProtection: {
          isEnabled: () => !EF.disableSpawnProtection,
          Xk: FF => VF("disableSpawnProtection", !FF)
        },
        spawnReset: {
          isEnabled: () => !!EF.enableSpawnReset,
          Xk: FF => VF("enableSpawnReset", FF)
        },
        smpMarketplace: {
          isEnabled: () => !!EF.enableSmpMarketplace,
          Xk: FF => VF("enableSmpMarketplace", FF)
        },
        survivalGuns: {
          isEnabled: () => !!EF.enableSurvivalGuns,
          Xk: FF => VF("enableSurvivalGuns", FF)
        },
        fallDamage: {
          isEnabled: () => !EF.disableFallDamage,
          Xk: FF => VF("disableFallDamage", !FF)
        },
        dayNight: {
          isEnabled: () => !!EF.enableDayNight,
          Xk: FF => VF("enableDayNight", FF)
        }
      };
      return (0, JF.jsxs)(JF.Fragment, {
        children: [!1 === EF.schematicContainsSpawnBlock && (0, JF.jsx)("div", {
          className: "ManageWarningBanner",
          children: eF("worldBuilder:mustContainSpawnBlock")
        }), (0, JF.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, JF.jsxs)(GF, {
            icon: "globe",
            title: eF("worldBuilder:worldRulesSection"),
            disabled: !CF,
            children: [(0, JF.jsx)(bF, {
              label: eF("classic:defaultGamemode"),
              caption: eF("classic:defaultGamemodeDescription"),
              disabled: vF,
              children: (0, JF.jsx)(HF.b, {
                controlClassName: "ManageDropdown",
                options: ZF.D.map((FF => ({
                  value: FF,
                  label: UF.w[FF]
                }))),
                value: EF.defaultGamemode,
                onChange: FF => VF("defaultGamemode", FF.value)
              })
            }), (0, JF.jsx)(bF, {
              label: eF("classic:voidDeathHeight"),
              caption: eF("classic:voidDeathHeightDescription"),
              disabled: vF,
              children: (0, JF.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, JF.jsx)("input", {
                  type: "number",
                  max: pF.J,
                  value: null !== (LF = EF.voidDeathHeight) && void 0 !== LF ? LF : "",
                  onChange: FF => {
                    const LF = parseInt(FF.target.value);
                    VF("voidDeathHeight", LF)
                  }
                }), (0, JF.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: eF("worldBuilder:blocksUnit")
                })]
              })
            }), (0, JF.jsx)(bF, {
              label: eF("classic:worldBorder"),
              caption: eF("classic:worldBorderDescription"),
              disabled: vF,
              children: (0, JF.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, JF.jsx)("input", {
                  type: "number",
                  min: pF.R,
                  max: pF.N,
                  placeholder: eF("worldBuilder:noWorldBorderLimit"),
                  value: null !== (yF = EF.worldBorder) && void 0 !== yF ? yF : "",
                  onChange: FF => {
                    const LF = parseInt(FF.target.value);
                    VF("worldBorder", isNaN(LF) ? null : LF)
                  }
                }), (0, JF.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: eF("worldBuilder:blocksUnit")
                })]
              })
            }), (0, JF.jsx)(bF, {
              label: eF("classic:disableMobs"),
              caption: eF("classic:disableMobsDescription"),
              disabled: vF,
              children: (0, JF.jsx)(uF.j, {
                checked: EF.disableMobs,
                setChecked: FF => VF("disableMobs", FF),
                disabled: vF
              })
            })]
          }), (0, JF.jsxs)(GF, {
            icon: "user-group",
            title: eF("worldBuilder:playerAndLobbySection"),
            disabled: !CF,
            children: [(0, JF.jsx)(bF, {
              label: eF("classic:disableKeepInventory"),
              caption: eF("classic:disableKeepInventoryDescription"),
              disabled: vF,
              children: (0, JF.jsx)(uF.j, {
                checked: EF.disableKeepInventory,
                setChecked: FF => VF("disableKeepInventory", FF),
                disabled: vF
              })
            }), (0, JF.jsx)(bF, {
              label: eF("classic:persistInventory"),
              caption: eF("classic:persistInventoryDescription"),
              disabled: vF,
              children: (0, JF.jsx)(HF.b, {
                controlClassName: "ManageDropdown",
                options: ZF.k.map((FF => ({
                  value: FF,
                  label: UF.f[FF]
                }))),
                value: EF.persistInventory,
                onChange: FF => VF("persistInventory", FF.value)
              })
            }), (0, JF.jsx)(bF, {
              label: eF("classic:persistWorld"),
              caption: eF("classic:persistWorldDescription"),
              disabled: vF,
              children: (0, JF.jsx)(uF.j, {
                checked: EF.persistWorld,
                setChecked: FF => VF("persistWorld", FF),
                disabled: vF
              })
            }), (0, JF.jsx)(bF, {
              label: eF("classic:disableLobbySpawn"),
              caption: eF("classic:disableLobbySpawnDescription"),
              disabled: vF,
              children: (0, JF.jsx)(uF.j, {
                checked: EF.disableLobbySpawn,
                setChecked: FF => VF("disableLobbySpawn", FF),
                disabled: vF
              })
            }), (0, JF.jsx)(bF, {
              label: eF("classic:hideLobbyCode"),
              caption: eF("classic:hideLobbyCodeDescription"),
              disabled: vF,
              children: (0, JF.jsx)(uF.j, {
                checked: EF.hideLobbyCode,
                setChecked: FF => VF("hideLobbyCode", FF),
                disabled: vF
              })
            })]
          })]
        }), (0, JF.jsx)(GF, {
          icon: "layer-group",
          title: eF("worldBuilder:pluginsSection"),
          disabled: !CF,
          children: (0, JF.jsx)(AF.e, {
            callbacks: QF,
            disabled: vF,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  7908: (FF, LF, yF) => {
    yF.d(LF, {
      h: () => eL,
      c: () => GL,
      f: () => JL,
      j: () => bL
    });
    var EF = yF(70),
      VF = yF(1789),
      UF = yF(1936),
      ZF = yF(2289),
      pF = yF(1469),
      uF = yF(1945),
      HF = yF(1803),
      NF = yF(1824),
      rF = yF(419),
      AF = yF(7916),
      CF = yF(7942),
      JF = yF(1302),
      GF = yF.n(JF),
      eF = yF(2088),
      bF = yF(1984),
      vF = yF(2992),
      QF = yF(1374),
      MF = yF(7892),
      wF = yF(7965),
      aF = yF(6751),
      RF = yF(1938),
      qF = yF(7960),
      gF = yF(7953),
      fF = yF(1583),
      tF = yF(2426),
      XF = yF(683),
      kF = yF(2232);
    const PF = 2048,
      nF = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      IF = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class DF extends Error {}
    class WF extends Error {}
    class KF extends Error {}
    var cF = yF(1343);
    const mF = 50,
      hF = .3;

    function zF(FF, LF) {
      const yF = document.createElement("canvas"),
        {
          width: EF,
          height: VF
        } = function(FF, LF) {
          const yF = Math.min(1, PF / Math.max(FF, LF));
          return {
            width: Math.max(1, Math.round(FF * yF)),
            height: Math.max(1, Math.round(LF * yF))
          }
        }(FF.naturalWidth, FF.naturalHeight);
      yF.width = EF, yF.height = VF;
      const UF = yF.getContext("2d");
      if (!UF) throw new Error(`No 2d context for a ${EF}x${VF} canvas`);
      UF.imageSmoothingQuality = "high", UF.drawImage(FF, 0, 0, EF, VF);
      let ZF = .92,
        pF = yF.toDataURL("image/jpeg", ZF);
      for (; .75 * pF.length > LF && ZF > .05;) ZF -= .05, pF = yF.toDataURL("image/jpeg", ZF);
      if (!pF.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${EF}x${VF} canvas`);
      return {
        dataUrl: pF,
        finalQuality: ZF
      }
    }
    async function BF(FF) {
      const LF = await
      function(FF) {
        return new Promise(((LF, yF) => {
          const EF = new FileReader;
          EF.onload = () => LF(EF.result), EF.onerror = () => {
            var FF;
            return yF(null !== (FF = EF.error) && void 0 !== FF ? FF : new Error("Couldn't read the file"))
          }, EF.readAsDataURL(FF)
        }))
      }(FF), yF = await
      function(FF) {
        return new Promise(((LF, yF) => {
          const EF = new Image;
          EF.onload = () => LF(EF), EF.onerror = () => yF(new KF("Failed to load image")), EF.src = FF
        }))
      }(LF);
      if (0 === yF.naturalWidth || 0 === yF.naturalHeight) throw new KF(`Image has no size (${yF.naturalWidth}x${yF.naturalHeight})`);
      if (yF.naturalHeight > yF.naturalWidth) throw new DF;
      const EF = 1024 * mF,
        {
          dataUrl: VF,
          finalQuality: UF
        } = zF(yF, EF);
      if (Math.ceil(.75 * VF.length) > EF) throw new WF;
      return {
        base64Jpg: VF,
        heavilyCompressed: UF < hF
      }
    }

    function oF(FF) {
      var LF;
      let {
        schematicId: yF,
        hasReadUploadPolicy: VF,
        onPolicyValidationError: uF,
        onThumbnailReady: HF
      } = FF;
      const {
        t: AF
      } = (0, pF.H)(), [CF, JF] = (0, EF.useState)(null), [eF, bF] = (0, EF.useState)(""), [vF, QF] = (0, EF.useState)(""), [MF, RF] = (0, EF.useState)(!0), [qF, gF] = (0, EF.useState)(!1), fF = (0, EF.useRef)(!1), [PF, mF] = (0, EF.useState)(null), [hF, zF] = (0, EF.useState)(!1), [oF, sF] = (0, EF.useState)(!1), SF = (0, EF.useRef)(0), lF = FF => (mF(null), zF(!1), JF(null), bF(FF), ++SF.current), {
        getRootProps: OF,
        getInputProps: jF,
        isDragActive: YF
      } = (0, wF.d)({
        accept: {
          "image/*": nF
        },
        multiple: !1,
        onDropRejected: FF => {
          FF.some((FF => FF.errors.some((FF => "file-invalid-type" === FF.code)))) && (lF(""), mF(AF("feedback:fileTypeImages")))
        },
        onDrop: async FF => {
          if (0 === FF.length) return;
          const LF = FF[0],
            yF = lF(LF.name);
          try {
            const FF = await BF(LF);
            if (yF !== SF.current) return;
            JF(FF), zF(FF.heavilyCompressed)
          } catch (EF) {
            if (yF !== SF.current) return;
            const FF = function(FF, LF) {
              if (FF instanceof DF) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (FF instanceof WF) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (FF instanceof KF) {
                const FF = LF.name.toLowerCase();
                return IF.has(LF.type) || nF.some((LF => FF.endsWith(LF))) ? {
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
            }(EF, LF);
            null !== FF.reportCode && (0, tF.reportClientError)("uncaught", EF, FF.reportCode), mF(AF(FF.key, FF.params))
          }
        },
        useFsAccessApi: !1
      }), xF = eF.length <= 30 ? eF : `${eF.slice(0,27)}...`, TF = null !== (LF = null === CF || void 0 === CF ? void 0 : CF.base64Jpg) && void 0 !== LF ? LF : null, iF = vF.trim(), dF = iF.length >= rF.h && iF.length <= rF.f, FL = oF && !CF && !PF, LL = oF && !dF;
      return (0, cF.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, cF.jsxs)("div", {
          ...OF({
            className: GF()("ThumbnailUploadDropzone", {
              ActiveDrag: YF,
              ValidationError: FL
            })
          }),
          children: [(0, cF.jsx)("input", {
            ...jF()
          }), !YF && TF ? (0, cF.jsxs)(cF.Fragment, {
            children: [(0, cF.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, cF.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, cF.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, cF.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, cF.jsx)("img", {
                    src: TF,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, cF.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, cF.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, cF.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, cF.jsx)("img", {
                    src: TF,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, cF.jsxs)("div", {
              children: [(0, cF.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: xF
              }), (0, cF.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: AF("thumbnail:preview")
              })]
            })]
          }) : (0, cF.jsxs)(cF.Fragment, {
            children: [(0, cF.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, cF.jsx)(NF.b, {
                name: "image"
              })
            }), (0, cF.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: AF("thumbnail:dragImageHere")
            })]
          })]
        }), FL && (0, cF.jsx)("div", {
          className: "ThumbnailUploadError",
          children: AF("thumbnail:imageRequired")
        }), (0, cF.jsx)(ZF.e, {
          className: GF()("ThumbnailUploadNameInput", {
            ValidationError: LL
          }),
          placeholderText: AF("thumbnail:thumbnailName"),
          defaultValue: vF,
          onValueChange: FF => {
            QF(FF)
          },
          maxLength: rF.f
        }), LL && (0, cF.jsx)("div", {
          className: "ThumbnailUploadError",
          children: AF("thumbnail:nameRequired", {
            min: rF.h,
            max: rF.f
          })
        }), (0, cF.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, cF.jsx)(aF.e, {
            checked: MF,
            onChange: FF => {
              RF(FF.target.checked)
            }
          }), AF("thumbnail:setAsThumbnailOnceApproved")]
        }), hF && (0, cF.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: AF("thumbnail:heavyCompressionWarning")
        }), PF && (0, cF.jsx)("div", {
          className: "ThumbnailUploadError",
          children: PF
        }), (0, cF.jsx)(UF.i, {
          disabled: qF,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (sF(!0), !fF.current && CF && dF && VF) {
              fF.current = !0, gF(!0), mF(null);
              try {
                await HF(CF.base64Jpg, iF, MF ? yF : null)
              } catch (FF) {
                const LF = function(FF) {
                  var LF;
                  if (FF instanceof XF.d && FF.errorMessageForUser) return {
                    key: FF.errorMessageForUser,
                    params: null !== (LF = FF.errorMessageTranslationParams) && void 0 !== LF ? LF : void 0,
                    reportCode: null
                  };
                  const yF = `thumbnail_upload_${(0,kF.h)(FF)}`;
                  return FF instanceof XF.d && 429 === FF.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: yF
                  } : (0, kF.e)(FF) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: yF
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: yF
                  }
                }(FF);
                null !== LF.reportCode && (0, tF.reportClientError)("uncaught", FF, LF.reportCode), mF(AF(LF.key, LF.params))
              } finally {
                fF.current = !1, gF(!1)
              }
            } else VF || uF()
          },
          children: AF(qF ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const sF = 2e3;

    function SF(FF) {
      let {
        schematicId: LF,
        ownedThumbnailCount: yF,
        onClose: VF,
        onThumbnailReady: UF
      } = FF;
      const {
        t: ZF
      } = (0, pF.H)(), {
        userContext: HF
      } = (0, QF.e)(), [AF, CF] = (0, EF.useState)(!1), [JF, eF] = (0, EF.useState)(!1), [bF, vF] = (0, EF.useState)(!1), MF = (0, EF.useRef)(), {
        loading: wF,
        eligibility: tF
      } = (0, qF.b)(), XF = (0, qF.f)();
      (0, EF.useEffect)((() => () => {
        clearTimeout(MF.current)
      }), []);
      const kF = [];
      HF.isLoggedIn() || kF.push(ZF("thumbnail:mustBeLoggedInToUpload")), yF >= rF.J && kF.push(ZF("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: rF.J
      }));
      const PF = null === tF || void 0 === tF ? void 0 : tF.thumbnailUploadWait;
      if (PF && kF.push(XF("accountAge" === PF.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", PF.until)), !AF && kF.length > 0) return (0, cF.jsxs)(cF.Fragment, {
        children: [(0, cF.jsx)(fF.e, {
          role: "heading",
          "aria-level": 1,
          children: ZF("thumbnail:cannotUploadThumbnail")
        }), (0, cF.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: kF.map((FF => (0, cF.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, cF.jsx)(NF.b, {
              name: "triangle-exclamation"
            }), (0, cF.jsx)("span", {
              children: FF
            })]
          }, FF)))
        })]
      });
      if (wF) return (0, cF.jsxs)(cF.Fragment, {
        children: [(0, cF.jsx)(fF.e, {
          role: "heading",
          "aria-level": 1,
          children: ZF("thumbnail:uploadThumbnail")
        }), (0, cF.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, cF.jsx)(uF.c, {})
        })]
      });
      return (0, cF.jsxs)(cF.Fragment, {
        children: [(0, cF.jsx)(fF.e, {
          role: "heading",
          "aria-level": 1,
          children: ZF("thumbnail:uploadThumbnail")
        }), (0, cF.jsxs)("div", {
          className: GF()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: AF
          }),
          children: [AF && (0, cF.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, cF.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, cF.jsx)(NF.b, {
                name: "check"
              }), (0, cF.jsx)(RF.b, {})]
            }), (0, cF.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: ZF("thumbnail:thumbnailUploaded")
            })]
          }), (0, cF.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, cF.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, cF.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: ZF("thumbnail:chooseImage", {
                  maxSizeKb: mF
                })
              }), (0, cF.jsx)(oF, {
                schematicId: LF,
                hasReadUploadPolicy: JF,
                onPolicyValidationError: () => {
                  vF(!0)
                },
                onThumbnailReady: async (FF, LF, yF) => {
                  await UF(FF, LF, yF), CF(!0), MF.current = setTimeout(VF, sF)
                }
              })]
            }), (0, cF.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, cF.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: ZF("thumbnail:uploadPolicy")
              }), (0, cF.jsx)(gF.e, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, cF.jsxs)("label", {
                className: GF()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: bF && !JF
                }),
                children: [(0, cF.jsx)(aF.e, {
                  checked: JF,
                  onChange: FF => {
                    eF(FF.target.checked)
                  }
                }), ZF("thumbnail:agreeToUploadPolicy")]
              }), bF && !JF && (0, cF.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: ZF("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var lF = yF(1546);

    function OF(FF) {
      let {
        imageUrl: LF,
        thumbnailName: yF,
        onClose: EF
      } = FF;
      const {
        t: VF
      } = (0, pF.H)();
      return (0, cF.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, cF.jsx)(fF.e, {
          children: VF("thumbnail:deleteThumbnail")
        }), (0, cF.jsxs)(lF.d, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== LF && (0, cF.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: LF,
            alt: yF
          }), (0, cF.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: yF
          })]
        }), (0, cF.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: VF("thumbnail:deleteThumbnailConfirmation")
        }), (0, cF.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, cF.jsxs)(UF.I, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => EF(!0),
            children: [(0, cF.jsx)(NF.b, {
              name: "trash-can"
            }), " ", VF("general:delete")]
          }), (0, cF.jsx)(UF.e, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => EF(!1),
            children: VF("general:cancel")
          })]
        })]
      })
    }
    var jF = yF(144);
    const YF = ["thumbnail:policyFollowGuidelines"],
      xF = {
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
          policyRows: YF,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: YF,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: YF,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function TF(FF) {
      let {
        rejectedThumbnails: LF,
        isAcknowledging: yF,
        onAcknowledge: EF
      } = FF;
      const {
        t: VF
      } = (0, pF.H)();
      return (0, cF.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, cF.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: VF("thumbnail:rejectedByModerators")
        }), LF.map((FF => (0, cF.jsx)(iF, {
          rejected: FF
        }, FF.thumbnail.id))), (0, cF.jsx)(UF.i, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: EF,
          disabled: yF,
          children: yF ? (0, cF.jsx)(uF.c, {}) : VF("thumbnail:gotIt")
        })]
      })
    }

    function iF(FF) {
      var LF;
      let {
        rejected: {
          thumbnail: yF,
          rejection: EF
        }
      } = FF;
      const {
        t: VF
      } = (0, pF.H)(), UF = null !== (LF = (0, jF.b)(xF, EF.policyId)) && void 0 !== LF ? LF : xF["custom-game-bad-thumbnail"], ZF = new Date(EF.at).toLocaleDateString();
      return (0, cF.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, cF.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== yF.preview && (0, cF.jsx)("img", {
            src: yF.preview,
            alt: yF.name
          }), null === yF.preview && (0, cF.jsx)(NF.b, {
            name: "image-slash"
          })]
        }), (0, cF.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, cF.jsx)("div", {
            className: "RejectedThumbnailName",
            children: yF.name
          }), (0, cF.jsx)("div", {
            children: null !== EF.gameName ? VF("thumbnail:rejectedGameAndDate", {
              game: EF.gameName,
              date: ZF
            }) : ZF
          }), null !== EF.reason && (0, cF.jsx)("div", {
            children: VF("creatorModeration:moderatorNote", {
              reason: EF.reason
            })
          }), UF.policyRows.length > 0 && (0, cF.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: UF.policyRows.map((FF => (0, cF.jsxs)("li", {
              children: [(0, cF.jsx)(NF.b, {
                name: "x"
              }), (0, cF.jsx)("span", {
                children: VF(FF)
              })]
            }, FF)))
          }), (0, cF.jsxs)("div", {
            children: [null !== UF.example && null === EF.reason && `${VF(UF.example)} `, VF(UF.fix)]
          })]
        })]
      })
    }
    var dF = yF(1484);

    function FL(FF) {
      return null !== FF.preview ? FF.preview : FF.approved ? `${dF.clientSideServerUrls.s3Url}/${(0,eF.e)(FF.id)}` : null
    }

    function LL(FF) {
      return null !== FF.pendingKey ? {
        pendingKey: FF.pendingKey
      } : {
        thumbnailId: FF.id
      }
    }

    function yL(FF) {
      var LF, yF;
      let {
        schematicData: ZF,
        updateSchematicData: HF,
        publishFormEnabled: rF,
        onClose: AF
      } = FF;
      const {
        t: CF
      } = (0, pF.H)(), {
        userContext: JF,
        isUserContextUpdating: eF
      } = (0, QF.e)(), wF = (0, vF.c)(), [aF, RF] = (0, EF.useState)([]), [qF, gF] = (0, EF.useState)([]), [fF, tF] = (0, EF.useState)(!0), [XF, kF] = (0, EF.useState)(!1), [PF, nF] = (0, EF.useState)(null !== (LF = ZF.customThumbnailId) && void 0 !== LF ? LF : null), [IF, DF] = (0, EF.useState)(null), WF = (0, EF.useRef)(null !== (yF = ZF.customThumbnailId) && void 0 !== yF ? yF : null), KF = (0, EF.useRef)(0), mF = (0, EF.useRef)(null), hF = (0, EF.useRef)(null), zF = (0, EF.useRef)(null), BF = (0, EF.useRef)(!1);

      function oF(FF, LF) {
        zF.current && (clearTimeout(zF.current), zF.current = null), DF(FF), null !== FF && LF && (zF.current = setTimeout((() => {
          DF(null), zF.current = null
        }), 5e3))
      }(0, EF.useEffect)((() => () => {
        clearTimeout(hF.current), clearTimeout(zF.current)
      }), []);
      const sF = (0, EF.useCallback)((() => {
        tF(!0), bF.b.getOwnedThumbnails(JF).then((FF => {
          const LF = [],
            yF = [];
          for (const EF of FF.thumbnails) EF.rejection ? LF.push({
            thumbnail: EF,
            rejection: EF.rejection
          }) : yF.push(EF);
          LF.sort(((FF, LF) => LF.rejection.at - FF.rejection.at)), yF.sort(((FF, LF) => {
            const yF = FF.approved ? 1 : 0,
              EF = (LF.approved ? 1 : 0) - yF;
            return 0 !== EF ? EF : LF.lastUpdatedAt - FF.lastUpdatedAt
          })), gF(LF), RF(yF)
        })).catch((FF => {
          console.error("Failed to fetch thumbnails:", FF)
        })).finally((() => {
          tF(!1)
        }))
      }), [JF]);
      async function jF(FF, LF, yF) {
        return bF.b.uploadSchematicThumbnail(JF, FF, LF, yF).then((() => {
          oF({
            text: CF("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), sF()
        }))
      }

      function YF() {
        KF.current = Date.now(), hF.current = null;
        const FF = mF.current;
        mF.current = null, oF({
          text: CF("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), bF.b.setSchematicThumbnail(JF, ZF.schematicId, FF).then((() => {
          wF.current && (oF({
            text: CF("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), WF.current = FF, HF("customThumbnailId", FF), HF("customThumbnailBlurhash", void 0), HF("customThumbnailVariants", void 0))
        })).catch((FF => {
          wF.current && (oF({
            text: FF.errorMessageForUser ? CF(FF.errorMessageForUser, FF.errorMessageTranslationParams) : CF("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), nF(WF.current))
        }))
      }

      function xF(FF) {
        nF(FF), mF.current = FF;
        const LF = Date.now() - KF.current;
        LF >= 1e3 ? YF() : (oF({
          text: CF("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), hF.current || (hF.current = setTimeout((() => {
          YF()
        }), 1e3 - LF)))
      }
      return (0, EF.useEffect)((() => {
        !1 === eF && sF()
      }), [eF, sF]), (0, cF.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, cF.jsxs)("div", {
          className: "SectionTitle",
          children: [CF("thumbnail:gameThumbnail"), IF && (0, cF.jsx)("span", {
            className: GF()("ThumbnailActionMsg", `ThumbnailActionMsg--${IF.type}`),
            children: IF.text
          })]
        }), (0, cF.jsxs)(lF.d, {
          level: 2,
          className: "SectionBody",
          children: [qF.length > 0 && (0, cF.jsx)(TF, {
            rejectedThumbnails: qF,
            isAcknowledging: XF,
            onAcknowledge: async function() {
              kF(!0);
              const FF = await Promise.allSettled(qF.map((FF => {
                let {
                  thumbnail: LF
                } = FF;
                return bF.b.deleteSchematicThumbnail(JF, LL(LF))
              })));
              if (!wF.current) return;
              kF(!1);
              const LF = FF.filter((FF => "rejected" === FF.status));
              LF.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", LF), oF({
                text: CF("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), sF()
            }
          }), (0, cF.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, cF.jsxs)(lF.d, {
              level: 3,
              surface: "raised",
              className: GF()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === PF
              }),
              onClick: () => xF(null),
              children: [(0, cF.jsx)(MF.c, {
                game: {
                  schematicId: ZF.schematicId,
                  imageBlurhash: ZF.imageBlurhash
                }
              }), (0, cF.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: CF("general:default")
              })]
            }), fF && (0, cF.jsx)(uF.c, {}), aF.map((FF => {
              var LF;
              const yF = FL(FF);
              return (0, cF.jsxs)(lF.d, {
                level: 3,
                surface: "raised",
                className: GF()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: FF.approved && PF === FF.id,
                  ThumbnailGridItemPending: !FF.approved
                }),
                onClick: () => {
                  FF.approved && xF(FF.id)
                },
                children: [null !== yF && (0, cF.jsx)("img", {
                  src: yF,
                  alt: FF.name
                }), (0, cF.jsx)(UF.I, {
                  className: "ThumbnailDeleteButton",
                  onClick: LF => async function(FF, LF) {
                    FF.stopPropagation();
                    const yF = await VF.NotificationProvider.showCustomPopup({
                        body: FF => (0, cF.jsx)(OF, {
                          imageUrl: FL(LF),
                          thumbnailName: LF.name,
                          onClose: LF => {
                            LF && (BF.current = !0), FF()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: AF
                      }).getResult(),
                      EF = BF.current;
                    BF.current = !1, EF && !0 === yF && (wF.current && oF({
                      text: CF("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), bF.b.deleteSchematicThumbnail(JF, LL(LF)).then((() => {
                      wF.current && (oF({
                        text: CF("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== LF.id && WF.current === LF.id && xF(null), sF())
                    })).catch((FF => {
                      wF.current && oF({
                        text: FF.errorMessageForUser ? CF(FF.errorMessageForUser, FF.errorMessageTranslationParams) : CF("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(LF, FF),
                  children: (0, cF.jsx)(NF.b, {
                    name: "trash-can"
                  })
                }), FF.approved && (0, cF.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: FF.name
                }), !FF.approved && (0, cF.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, cF.jsx)(NF.b, {
                    name: "hourglass-clock"
                  })
                }), !FF.approved && (0, cF.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [FF.name, (0, cF.jsx)("br", {}), CF("thumbnail:pendingApproval")]
                })]
              }, null !== (LF = FF.id) && void 0 !== LF ? LF : FF.pendingKey)
            })), (0, cF.jsxs)("div", {
              className: GF()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !rF
              }),
              onClick: () => {
                rF && function(FF) {
                  let {
                    schematicId: LF,
                    ownedThumbnailCount: yF,
                    onThumbnailReady: EF,
                    onClose: UF
                  } = FF;
                  VF.NotificationProvider.showCustomPopup({
                    body: FF => (0, cF.jsx)(SF, {
                      schematicId: LF,
                      ownedThumbnailCount: yF,
                      onClose: FF,
                      onThumbnailReady: EF
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: UF,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: ZF.schematicId,
                  ownedThumbnailCount: aF.length,
                  onThumbnailReady: jF,
                  onClose: AF
                })
              },
              children: [(0, cF.jsx)(NF.b, {
                name: "plus"
              }), (0, cF.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: CF("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var EL = yF(3029),
      VL = yF(7992),
      UL = yF(7995),
      ZL = yF(7997);

    function pL(FF) {
      let {
        schematicData: LF,
        setTexturePack: yF,
        initializeTexturePack: VF,
        publishFormEnabled: UF
      } = FF;
      const {
        t: ZF
      } = (0, pF.H)(), [uF, HF] = (0, EF.useState)(null), [NF, rF] = (0, EF.useState)(null), [AF, CF] = (0, EF.useState)(!1), JF = (0, vF.c)(), eF = UF && !AF, bF = LF.customTexturePackKey;

      function QF(FF) {
        var LF;
        HF(FF.metaData.id), rF(null !== (LF = FF.metaData.fromFolderName) && void 0 !== LF ? LF : null), (FF.metaData.id !== EL.n.CUSTOM || FF.metaData.fromFolderName) && yF(FF)
      }
      return (0, EF.useEffect)((() => {
        bF && (CF(!0), (0, VL.e)(bF).then((FF => {
          var LF;
          JF.current && (FF ? (HF(FF.metaData.id), rF(null !== (LF = FF.metaData.fromFolderName) && void 0 !== LF ? LF : null), VF(FF)) : console.error(`No texture pack at ${bF}`))
        })).catch((FF => {
          console.error("Error fetching texture pack: ", FF)
        })).finally((() => {
          CF(!1)
        })))
      }), [bF, VF, JF]), (0, cF.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, cF.jsx)("div", {
          className: "SectionTitle",
          children: ZF("customTexturePack:customTexturePack")
        }), (0, cF.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, cF.jsx)(lF.d, {
            level: 3,
            className: GF()("TexturePack", {
              Selected: null === uF && !AF,
              Disabled: !eF
            }),
            onClick: () => {
              eF && (HF(null), yF(null), rF(null))
            },
            children: (0, cF.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(EL.n).map((FF => (0, cF.jsx)(UL.i, {
            id: FF,
            isSelected: FF === uF,
            setSelected: QF,
            disabled: !eF
          }, FF)))]
        }), uF === EL.n.CUSTOM && (0, cF.jsx)(ZL.d, {
          folderName: NF,
          onTexturePackUpdated: QF,
          disabled: !eF,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var uL = yF(8048),
      HL = yF(430),
      NL = yF(7924),
      rL = yF(5245);

    function AL(FF) {
      var LF;
      let {
        gameCategory: yF,
        setGameCategory: EF,
        disabled: VF
      } = FF;
      const ZF = null !== (LF = (0, HL.xb)(yF)) && void 0 !== LF ? LF : "other";
      return (0, cF.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, cF.jsx)(NL.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: VF,
          children: (0, cF.jsx)(rL.b, {
            options: HL.fb.map((FF => ({
              value: FF,
              label: HL.bb[FF]
            }))),
            value: ZF,
            onChange: FF => {
              FF.value !== ZF && EF(HL.X[FF.value][0])
            }
          })
        }), (0, cF.jsx)(NL.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: VF,
          children: (0, cF.jsx)(lF.d, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: HL.X[ZF].map((FF => (0, cF.jsx)(UF.R, {
              active: FF === yF,
              onClick: () => {
                EF(FF)
              },
              children: (0, HL.tb)(FF)
            }, FF)))
          })
        })]
      })
    }
    var CL = yF(7946);

    function JL(FF) {
      let {
        editor: LF,
        onClose: yF
      } = FF;
      const {
        t: EF
      } = (0, pF.H)(), {
        schematicData: VF,
        updateSchematicData: UF,
        publishFormEnabled: uF,
        formEnabled: HF
      } = LF;
      return (0, cF.jsxs)(cF.Fragment, {
        children: [(0, cF.jsxs)(AF.c, {
          icon: "pen-to-square",
          title: EF("worldBuilder:basicsSection"),
          disabled: !HF,
          children: [(0, cF.jsx)(AF.e, {
            label: EF("general:name"),
            caption: EF("worldBuilder:schematicNameTagsHint"),
            children: (0, cF.jsx)(ZF.e, {
              className: "SchematicPageName",
              defaultValue: VF.name,
              onValueChange: FF => UF("name", FF),
              placeholderText: EF("worldBuilder:schematicNamePlaceholder"),
              maxLength: rF.W
            })
          }), (0, cF.jsx)(AF.e, {
            label: EF("general:description"),
            children: (0, cF.jsx)(ZF.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: VF.description,
              onValueChange: FF => UF("description", FF),
              placeholderText: EF("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: rF.T
            })
          }), (0, cF.jsx)(AL, {
            gameCategory: VF.gameCategory,
            setGameCategory: FF => UF("gameCategory", FF),
            disabled: !uF
          }), !0 === VF.gamePublished && (0, cF.jsx)(yL, {
            schematicData: VF,
            updateSchematicData: UF,
            publishFormEnabled: uF,
            onClose: function() {
              null === yF || void 0 === yF || yF()
            }
          }), (0, cF.jsx)(CL.i, {})]
        }), (0, cF.jsx)(AF.g, {
          schematicData: VF,
          updateSchematicData: UF,
          publishFormEnabled: uF,
          formEnabled: HF
        }), !0 === VF.gamePublished && (0, cF.jsx)(AF.c, {
          icon: "palette",
          title: EF("worldBuilder:texturePackSection"),
          disabled: !HF,
          children: (0, cF.jsx)(pL, {
            schematicData: VF,
            setTexturePack: LF.setTexturePack,
            initializeTexturePack: LF.initializeTexturePack,
            publishFormEnabled: uF
          })
        })]
      })
    }

    function GL(FF) {
      let {
        editor: LF
      } = FF;
      const {
        t: yF
      } = (0, pF.H)(), {
        schematicData: EF,
        formEnabled: VF,
        hasUnsavedChanges: ZF,
        publishSuspendedUntil: rF
      } = LF, AF = (0, qF.h)(), CF = !0 === EF.gamePublished ? rF : null, JF = VF && ZF && null === CF;
      return (0, cF.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== CF && (0, cF.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: AF(CF)
        }), VF && ZF && null === CF && (0, cF.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, cF.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), yF("worldBuilder:unsavedChanges")]
        }), (0, cF.jsx)(HF.e, {
          tooltipInner: (0, cF.jsx)("div", {
            className: "SaveButtonTooltip",
            children: yF(VF && !ZF ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, cF.jsxs)(UF.d, {
            className: "SaveChangesButton",
            onClick: () => LF.saveSchematic(EF.gamePublished),
            disabled: !JF,
            children: [(0, cF.jsxs)("span", {
              className: VF ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, cF.jsx)(NF.b, {
                name: "wrench"
              }), " ", yF("worldBuilder:saveChanges")]
            }), !VF && (0, cF.jsx)(uF.c, {})]
          })
        })]
      })
    }

    function eL(FF) {
      let {
        schematic: LF,
        onSchematicUpdate: yF,
        onClose: VF,
        inSourceWorld: ZF,
        presetGameCategory: uF
      } = FF;
      const {
        t: HF
      } = (0, pF.H)();

      function NF() {
        null === VF || void 0 === VF || VF()
      }
      const rF = (0, uL.d)(LF, {
        onNavigateAway: NF,
        inSourceWorld: ZF,
        presetGameCategory: uF
      });
      return (0, EF.useEffect)((() => {
        null === yF || void 0 === yF || yF(rF.schematicData)
      }), [rF.schematicData, yF]), (0, cF.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, cF.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, cF.jsx)(UF.c, {
            onClick: NF,
            children: HF("worldBuilder:back")
          }), (0, cF.jsx)(AF.c, {
            icon: "rocket-launch",
            title: HF("worldBuilder:actionsSection"),
            disabled: !rF.formEnabled,
            children: (0, cF.jsx)(CF.b, {
              editor: rF
            })
          }), (0, cF.jsx)(JL, {
            editor: rF,
            onClose: NF
          })]
        }), (0, cF.jsx)(GL, {
          editor: rF
        })]
      })
    }

    function bL(FF) {
      let {
        schematic: LF,
        onSchematicUpdate: yF,
        onClose: EF,
        inSourceWorld: UF,
        presetGameCategory: ZF
      } = FF;
      VF.NotificationProvider.showCustomPopup({
        body: FF => (0, cF.jsx)(eL, {
          schematic: LF,
          onSchematicUpdate: yF,
          onClose: FF,
          inSourceWorld: UF,
          presetGameCategory: ZF
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: EF,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7942: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => GF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1469),
      pF = yF(1824),
      uF = yF(1936),
      HF = yF(1803),
      NF = yF(1945),
      rF = yF(7946),
      AF = yF(1798),
      CF = yF(7960),
      JF = yF(1343);

    function GF(FF) {
      let {
        editor: LF,
        className: yF,
        publishRefusal: VF = null
      } = FF;
      const {
        t: GF
      } = (0, ZF.H)(), {
        schematicData: eF,
        formEnabled: bF,
        publishFormEnabled: vF,
        publishSuspendedUntil: QF
      } = LF, MF = !bF || !vF, wF = (0, CF.h)(), [aF, RF] = (0, EF.useState)(!1), qF = () => {
        RF(!1)
      };
      return (0, JF.jsxs)("div", {
        className: UF()("PublishButtonContainer", yF),
        children: [LF.canEditSourceWorld && (0, JF.jsxs)(uF.d, {
          onClick: LF.editSourceWorld,
          disabled: !bF,
          children: [(0, JF.jsx)(pF.b, {
            name: "edit"
          }), " ", GF("worldBuilder:editSourceWorld")]
        }), !eF.gamePublished && (0, JF.jsx)(HF.e, {
          tooltipInner: (0, JF.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== VF && void 0 !== VF ? VF : GF("worldBuilder:publishAsGameDescription")
          }),
          children: (0, JF.jsxs)(uF.i, {
            onClick: () => {
              if (!0 !== eF.isStarterAutoExport) return LF.saveSchematic(!0);
              RF(!0)
            },
            disabled: MF || null !== VF || null !== QF,
            children: [(0, JF.jsx)(pF.b, {
              name: "rocket-launch"
            }), " ", GF("worldBuilder:publishAsGame"), " ", (0, JF.jsx)(pF.b, {
              name: "info-circle"
            })]
          })
        }), !0 === eF.gamePublished && (0, JF.jsxs)(JF.Fragment, {
          children: [(0, JF.jsx)(HF.e, {
            tooltipInner: (0, JF.jsx)("div", {
              className: "PublishButtonTooltip",
              children: GF("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, JF.jsxs)(uF.I, {
              onClick: LF.unpublishSchematic,
              disabled: MF,
              children: [(0, JF.jsx)(pF.b, {
                name: "rocket-launch"
              }), " ", GF("worldBuilder:unpublishAsGame"), " ", (0, JF.jsx)(pF.b, {
                name: "info-circle"
              })]
            })
          }), (0, JF.jsxs)(uF.d, {
            onClick: LF.playGame,
            disabled: MF,
            children: [(0, JF.jsx)(pF.b, {
              name: "joystick"
            }), " ", GF("general:playGame")]
          })]
        }), !bF && (0, JF.jsx)(NF.c, {
          loaderType: "Secondary"
        }), !eF.gamePublished && null !== QF && (0, JF.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: wF(QF)
        }), LF.askingPublishingPolicy && (0, JF.jsx)(rF.e, {
          onAnswer: LF.answerPublishingPolicy
        }), aF && (0, JF.jsx)(AF.h, {
          close: qF,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: qF
          }
        })]
      })
    }
  },
  7992: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF,
      f: () => UF
    });
    var EF = yF(1484),
      VF = yF(1984);
    async function UF(FF, LF) {
      try {
        return await VF.b.getGame(FF, LF, !0)
      } catch (yF) {
        if ((0, VF.c)(yF)) throw yF;
        return console.error("Failed to get game, asking again", yF), await VF.b.getGame(FF, LF, !0)
      }
    }
    async function ZF(FF) {
      const LF = await fetch(`${EF.clientSideServerUrls.s3Url}/${FF}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === LF.status || 403 === LF.status) return null;
      if (!LF.ok) throw new Error(`Failed to download the texture pack (${LF.status})`);
      return await LF.json()
    }
  },
  7960: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      f: () => uF,
      h: () => HF
    });
    var EF = yF(70),
      VF = yF(1984),
      UF = yF(1469),
      ZF = yF(1374);

    function pF() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: LF
      } = (0, ZF.e)(), [yF, UF] = (0, EF.useState)((() => ({
        loading: FF && LF.isLoggedIn(),
        eligibility: null
      })));
      if ((0, EF.useEffect)((() => {
          if (!FF || !LF.isLoggedIn()) return void UF({
            loading: !1,
            eligibility: null
          });
          let yF = !1;
          return VF.b.getCreatorEligibility(LF).then((FF => {
            yF || UF({
              loading: !1,
              eligibility: FF
            })
          })).catch((FF => {
            console.warn("Failed to load creator eligibility", FF), yF || UF({
              loading: !1,
              eligibility: null
            })
          })), () => {
            yF = !0
          }
        }), [LF, FF]), null === yF.eligibility) return yF;
      const pF = Date.now(),
        {
          thumbnailUploadWait: uF,
          publishSuspendedUntil: HF
        } = yF.eligibility;
      return {
        loading: yF.loading,
        eligibility: {
          thumbnailUploadWait: null !== uF && uF.until > pF ? uF : null,
          publishSuspendedUntil: null !== HF && HF > pF ? HF : null
        }
      }
    }

    function uF() {
      const {
        t: FF,
        selectedLanguage: LF
      } = (0, UF.H)();
      return (yF, EF) => FF(yF, {
        date: (0, UF.f)(LF.code, yF, EF, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function HF() {
      const {
        t: FF,
        selectedLanguage: LF
      } = (0, UF.H)();
      return yF => {
        const EF = "worldBuilder:publishSuspended";
        return FF(EF, {
          date: (0, UF.f)(LF.code, EF, yF, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8048: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => QF
    });
    var EF = yF(70),
      VF = yF(120),
      UF = yF(713),
      ZF = yF(683),
      pF = yF(3894),
      uF = yF(2045),
      HF = yF(15),
      NF = yF(2639),
      rF = yF(1984),
      AF = yF(3086),
      CF = yF(1789),
      JF = yF(2194),
      GF = yF(1374),
      eF = yF(2001),
      bF = yF(7960);

    function vF(FF, LF) {
      return {
        schematicId: FF.schematicId,
        name: FF.name,
        description: FF.description,
        gamePublished: LF,
        gameCategory: FF.gameCategory,
        defaultGamemode: FF.defaultGamemode,
        voidDeathHeight: FF.voidDeathHeight,
        disableKeepInventory: FF.disableKeepInventory,
        disableTpRequests: FF.disableTpRequests,
        disableLobbySpawn: FF.disableLobbySpawn,
        disableMobs: FF.disableMobs,
        disableSpawnProtection: FF.disableSpawnProtection,
        disableFallDamage: FF.disableFallDamage,
        worldBorder: FF.worldBorder,
        hideLobbyCode: FF.hideLobbyCode,
        enableSmpMarketplace: FF.enableSmpMarketplace,
        enableSurvivalGuns: FF.enableSurvivalGuns,
        enableSpawnReset: FF.enableSpawnReset,
        enableDayNight: FF.enableDayNight,
        persistWorld: FF.persistWorld,
        persistInventory: FF.persistInventory
      }
    }

    function QF(FF) {
      var LF, yF;
      let {
        onNavigateAway: QF,
        inSourceWorld: MF = !1,
        canManage: wF = !0,
        presetGameCategory: aF = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: RF
      } = (0, GF.e)(), qF = (0, eF.useNavigatePreserveSearch)(), [gF, fF] = (0, EF.useState)({
        ...FF,
        gameCategory: null !== aF && void 0 !== aF ? aF : FF.gameCategory
      }), [tF, XF] = (0, EF.useState)("Enter"), [kF, PF] = (0, EF.useState)(void 0), [nF, IF] = (0, EF.useState)(!1), DF = (0, EF.useRef)(vF(FF, FF.gamePublished)), WF = (0, EF.useRef)(void 0), KF = "Enter" === tF, cF = null !== (LF = null === (yF = (0, bF.b)(wF).eligibility) || void 0 === yF ? void 0 : yF.publishSuspendedUntil) && void 0 !== LF ? LF : null, mF = RF.playerHasRank("developer") || RF.playerHasRank("admin") || "Enter" === tF && !1 !== gF.schematicContainsSpawnBlock, hF = void 0 !== kF && kF !== WF.current || JSON.stringify(vF(gF, gF.gamePublished)) !== JSON.stringify(DF.current);

      function zF(FF, LF) {
        fF((yF => ({
          ...yF,
          [FF]: LF
        })))
      }
      const BF = (0, EF.useCallback)((FF => {
        WF.current = FF, PF(FF)
      }), []);

      function oF() {
        return (0, uF.y)((0, UF.s)(gF.schematicId), gF)
      }

      function sF(FF, LF) {
        XF("Loading");
        const yF = vF(gF, FF),
          EF = kF !== WF.current ? kF : void 0;
        rF.b.updateSchematic(RF, yF, EF, LF).then((LF => {
          let {
            customTexturePackKey: EF
          } = LF;
          XF("Success"), zF("customTexturePackKey", EF), DF.current = yF, WF.current = void 0, PF(void 0), !FF || gF.gamePublished || QF || JF.g.showGamePublished(gF.name, oF()), setTimeout((() => {
            zF("gamePublished", FF), XF("Enter")
          }), 1e3)
        })).catch((FF => {
          if (FF instanceof ZF.d && FF.errorMessageForUser === pF.O && void 0 === LF) return XF("Enter"), void IF(!0);
          var yF;
          (console.error("Failed to save schematic:", FF), XF("Error"), FF instanceof ZF.d && FF.errorMessageForUser) && CF.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: FF.errorMessageForUser,
            textOpts: {
              subtitle: null !== (yF = FF.errorMessageTranslationParams) && void 0 !== yF ? yF : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            XF("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: gF,
        updateSchematicData: zF,
        setTexturePack: PF,
        initializeTexturePack: BF,
        updateState: tF,
        formEnabled: KF,
        publishFormEnabled: mF,
        hasUnsavedChanges: hF,
        publishSuspendedUntil: cF,
        canEditSourceWorld: !MF,
        saveSchematic: sF,
        unpublishSchematic: function() {
          CF.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((FF => {
            !0 === FF && sF(!1)
          }))
        },
        askingPublishingPolicy: nF,
        answerPublishingPolicy: function(FF) {
          IF(!1), FF && sF(!0, pF.Q)
        },
        editSourceWorld: function() {
          XF("Loading"), AF.e.getSourceWorld(gF.schematicId).then((FF => {
            NF.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, HF.h)("other"), qF((0, VF.e)("classic", FF)), null === QF || void 0 === QF || QF()
          })).catch((FF => {
            console.error("Failed to get source world:", FF), XF("Error"), setTimeout((() => {
              XF("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          NF.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), qF(oF()), null === QF || void 0 === QF || QF()
        }
      }
    }
  },
  7948: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(7046),
      pF = yF(1343);

    function uF(FF) {
      let {
        children: LF,
        className: yF,
        padDefaultFocus: VF = !1,
        onScrolledToEnd: uF
      } = FF;
      const HF = (0, EF.useRef)(null),
        {
          after: NF
        } = (0, ZF.d)(HF, "y");
      return (0, EF.useEffect)((() => {
        NF || null === uF || void 0 === uF || uF()
      }), [NF, uF]), (0, pF.jsx)("div", {
        ref: HF,
        className: UF()("ScrollToEndText", yF, {
          ScrollToEndTextMoreBelow: NF
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": VF || void 0,
        children: LF
      })
    }
  },
  7930: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);