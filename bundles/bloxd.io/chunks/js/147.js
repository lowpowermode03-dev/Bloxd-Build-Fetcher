export const id = 147;
export const ids = [147];
export const modules = {
  8001: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => cE,
      e: () => IE,
      f: () => LE
    });
    var uE = XE(1607),
      OE = (XE(8005), XE(1530)),
      pE = XE(1392),
      lE = XE.n(pE),
      UE = XE(1865),
      DE = (XE(86), XE(6828)),
      qE = XE(1897),
      CE = XE(1412);

    function IE(EE) {
      let {
        children: mE,
        label: XE,
        className: pE,
        circleInfoText: DE,
        disabled: IE,
        onLabelClick: cE
      } = EE;
      const {
        t: LE
      } = (0, OE.F)(), ME = (0, CE.jsxs)(uE.e, {
        level: 2,
        surface: "panel",
        className: lE()("Label", {
          ClickableLabel: void 0 !== cE
        }),
        onClick: cE,
        children: [LE(XE), DE && (0, CE.jsx)(qE.d, {
          name: "circle-info"
        })]
      });
      return (0, CE.jsxs)("div", {
        className: lE()("LabeledInput", {
          [pE]: pE,
          DisabledLabelInput: IE
        }),
        children: [DE && (0, CE.jsx)(UE.g, {
          tooltipInner: (0, CE.jsx)("div", {
            className: "LabeledInputTooltip",
            children: LE(DE)
          }),
          children: ME
        }), !DE && ME, mE]
      })
    }

    function cE(EE) {
      let {
        checked: mE,
        setChecked: XE,
        disabled: OE = !1,
        ariaLabel: pE
      } = EE;
      return (0, CE.jsx)(uE.e, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": OE || void 0,
        onClick: EE => {
          OE || XE(!mE)
        },
        children: (0, CE.jsx)(DE.c, {
          checked: mE,
          onChange: EE => {
            XE(EE.target.checked)
          },
          disabled: OE,
          ariaLabel: pE
        })
      })
    }

    function LE(EE) {
      let {
        checked: mE,
        setChecked: XE,
        disabled: uE
      } = EE;
      return (0, CE.jsx)("div", {
        className: lE()("SwitchContainer", {
          SwitchContainerDisabled: uE
        }),
        onClick: () => {
          uE || XE(!mE)
        },
        children: (0, CE.jsx)(DE.c, {
          checked: mE,
          onChange: EE => {
            XE(EE.target.checked)
          },
          disabled: !!uE
        })
      })
    }
  },
  8009: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(7094),
      lE = XE(1530),
      UE = XE(1607),
      DE = XE(1412);
    const qE = [...pE.g, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function CE(EE) {
      const {
        disabled: mE,
        hideWrapper: XE
      } = EE, {
        t: uE
      } = (0, lE.F)(), OE = (EE.advancedMode ? qE.map((mE => [mE, EE.callbacks[mE]])) : pE.g.map((mE => [mE, EE.callbacks[mE]]))).map((EE => {
        let [XE, uE] = EE;
        return (0, DE.jsx)(IE, {
          plugin: XE,
          callbacks: uE,
          disabled: mE
        }, XE)
      }));
      return XE ? (0, DE.jsx)("div", {
        className: "PluginsGrid",
        children: OE
      }) : (0, DE.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, DE.jsx)("div", {
          className: "SectionTitle",
          children: uE("worldBuilder:pluginsSection")
        }), (0, DE.jsx)(UE.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: OE
        })]
      })
    }

    function IE(EE) {
      let {
        plugin: mE,
        callbacks: {
          isEnabled: XE,
          kR: uE
        },
        disabled: pE
      } = EE;
      const {
        t: qE
      } = (0, lE.F)(), CE = XE();
      return (0, DE.jsxs)(UE.e, {
        level: 2,
        className: OE()("PluginCard", {
          PluginCardEnabled: CE,
          PluginCardDisabledForm: pE
        }),
        "data-pad-focusable": !0,
        "aria-disabled": pE || void 0,
        onClick: () => {
          pE || uE(!CE)
        },
        children: [(0, DE.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, DE.jsx)("img", {
            src: `/textures/games/classic/customGames/${mE}.png`,
            alt: mE
          })
        }), (0, DE.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, DE.jsx)("div", {
            className: "PluginCardTitle",
            children: qE(cE[mE])
          }), (0, DE.jsx)("div", {
            className: "PluginCardDescription",
            children: qE(LE[mE])
          })]
        }), (0, DE.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: qE(CE ? "general:on" : "general:off")
        })]
      })
    }
    const cE = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      LE = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8022: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1530),
      lE = XE(1897),
      UE = XE(1412);

    function DE(EE) {
      let {
        textKey: mE,
        allowed: XE
      } = EE;
      const {
        t: uE
      } = (0, pE.F)();
      return (0, UE.jsxs)("li", {
        className: OE()("PolicyListItem", XE ? "Allowed" : "NotAllowed"),
        children: [(0, UE.jsx)(lE.d, {
          name: XE ? "check" : "x"
        }), (0, UE.jsx)("span", {
          children: uE(mE)
        })]
      })
    }

    function qE(EE) {
      let {
        allowed: mE,
        notAllowed: XE
      } = EE;
      return (0, UE.jsxs)("ul", {
        className: "PolicyList",
        children: [mE.map((EE => (0, UE.jsx)(DE, {
          textKey: EE,
          allowed: !0
        }, EE))), XE.map((EE => (0, UE.jsx)(DE, {
          textKey: EE,
          allowed: !1
        }, EE)))]
      })
    }
  },
  8013: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => AE,
      g: () => PE
    });
    var uE = XE(86),
      OE = XE(3939),
      pE = XE(1530),
      lE = XE(8001),
      UE = XE(1897),
      DE = XE(1859),
      qE = XE(1991),
      CE = XE(8017),
      IE = XE(8022),
      cE = XE(1412);
    const LE = OE.D.map((EE => `worldBuilder:publishingPolicy_${EE}`)),
      ME = Object.keys(OE.G).map((EE => `worldBuilder:publishingPolicy_${EE}`));

    function eE(EE) {
      let {
        onScrolledToEnd: mE
      } = EE;
      return (0, cE.jsx)(CE.d, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: mE,
        children: (0, cE.jsx)(IE.d, {
          allowed: LE,
          notAllowed: ME
        })
      })
    }

    function AE(EE) {
      let {
        onAnswer: mE
      } = EE;
      const [XE, OE] = (0, uE.useState)(!1), [pE, UE] = (0, uE.useState)(!1), qE = (0, uE.useCallback)((() => {
        UE(!0)
      }), []);
      return (0, cE.jsxs)(DE.i, {
        close: () => {
          mE(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !XE,
          onClick: () => {
            mE(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            mE(!1)
          }
        },
        children: [(0, cE.jsx)(eE, {
          onScrolledToEnd: qE
        }), (0, cE.jsx)(lE.e, {
          className: "PublishingPolicyAgree",
          label: pE ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !pE,
          onLabelClick: () => {
            OE(!XE)
          },
          children: (0, cE.jsx)(lE.b, {
            checked: XE,
            setChecked: OE,
            disabled: !pE
          })
        })]
      })
    }

    function PE() {
      const {
        t: EE
      } = (0, pE.F)(), [mE, XE] = (0, uE.useState)(!1);
      return (0, cE.jsxs)(cE.Fragment, {
        children: [(0, cE.jsxs)(qE.V, {
          className: "PublishingPolicyLink",
          onClick: () => {
            XE(!0)
          },
          children: [(0, cE.jsx)(UE.d, {
            name: "shield-halved"
          }), " ", EE("worldBuilder:publishingPolicy")]
        }), mE && (0, cE.jsx)(DE.i, {
          close: () => {
            XE(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, cE.jsx)(eE, {})
        })]
      })
    }
  },
  7996: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE,
      d: () => AE,
      g: () => oE
    });
    XE(86);
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(452),
      lE = XE(7094),
      UE = XE(787),
      DE = XE(8001),
      qE = XE(5262),
      CE = XE(1897),
      IE = XE(1530),
      cE = XE(8009),
      LE = XE(1607),
      ME = XE(1412);

    function eE(EE) {
      let {
        icon: mE,
        title: XE,
        disabled: uE,
        children: pE
      } = EE;
      return (0, ME.jsxs)(LE.e, {
        level: 3,
        surface: "control",
        className: OE()("ManageCard", {
          ManageCardDisabled: uE
        }),
        children: [(0, ME.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, ME.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, ME.jsx)(CE.d, {
              name: mE
            })
          }), (0, ME.jsx)("div", {
            children: (0, ME.jsx)("h2", {
              className: "ManageCardTitle",
              children: XE
            })
          })]
        }), (0, ME.jsxs)("div", {
          className: "ManageCardBody",
          children: [pE, uE && (0, ME.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function AE(EE) {
      let {
        label: mE,
        caption: XE,
        problem: uE,
        children: OE
      } = EE;
      return (0, ME.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== mE && (0, ME.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: mE
        }), OE, uE && (0, ME.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: uE
        }), !uE && XE && (0, ME.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: XE
        })]
      })
    }

    function PE(EE) {
      let {
        label: mE,
        caption: XE,
        disabled: uE,
        children: pE
      } = EE;
      return (0, ME.jsxs)("div", {
        className: OE()("ManageField", {
          ManageFieldDisabled: uE
        }),
        children: [(0, ME.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, ME.jsx)("div", {
            className: "ManageFieldLabel",
            children: mE
          }), (0, ME.jsx)("div", {
            className: "ManageFieldCaption",
            children: XE
          })]
        }), (0, ME.jsx)("div", {
          className: "ManageFieldControl",
          children: pE
        })]
      })
    }

    function oE(EE) {
      var mE, XE;
      let {
        schematicData: uE,
        updateSchematicData: OE,
        publishFormEnabled: CE,
        formEnabled: LE
      } = EE;
      const {
        t: AE
      } = (0, IE.F)(), oE = !CE, JE = {
        tpRequests: {
          isEnabled: () => !uE.disableTpRequests,
          kR: EE => OE("disableTpRequests", !EE)
        },
        spawnProtection: {
          isEnabled: () => !uE.disableSpawnProtection,
          kR: EE => OE("disableSpawnProtection", !EE)
        },
        spawnReset: {
          isEnabled: () => !!uE.enableSpawnReset,
          kR: EE => OE("enableSpawnReset", EE)
        },
        smpMarketplace: {
          isEnabled: () => !!uE.enableSmpMarketplace,
          kR: EE => OE("enableSmpMarketplace", EE)
        },
        survivalGuns: {
          isEnabled: () => !!uE.enableSurvivalGuns,
          kR: EE => OE("enableSurvivalGuns", EE)
        },
        fallDamage: {
          isEnabled: () => !uE.disableFallDamage,
          kR: EE => OE("disableFallDamage", !EE)
        },
        dayNight: {
          isEnabled: () => !!uE.enableDayNight,
          kR: EE => OE("enableDayNight", EE)
        }
      };
      return (0, ME.jsxs)(ME.Fragment, {
        children: [!1 === uE.schematicContainsSpawnBlock && (0, ME.jsx)("div", {
          className: "ManageWarningBanner",
          children: AE("worldBuilder:mustContainSpawnBlock")
        }), (0, ME.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, ME.jsxs)(eE, {
            icon: "globe",
            title: AE("worldBuilder:worldRulesSection"),
            disabled: !LE,
            children: [(0, ME.jsx)(PE, {
              label: AE("classic:defaultGamemode"),
              caption: AE("classic:defaultGamemodeDescription"),
              disabled: oE,
              children: (0, ME.jsx)(qE.e, {
                controlClassName: "ManageDropdown",
                options: lE.A.map((EE => ({
                  value: EE,
                  label: pE.y[EE]
                }))),
                value: uE.defaultGamemode,
                onChange: EE => OE("defaultGamemode", EE.value)
              })
            }), (0, ME.jsx)(PE, {
              label: AE("classic:voidDeathHeight"),
              caption: AE("classic:voidDeathHeightDescription"),
              disabled: oE,
              children: (0, ME.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ME.jsx)("input", {
                  type: "number",
                  max: UE.L,
                  value: null !== (mE = uE.voidDeathHeight) && void 0 !== mE ? mE : "",
                  onChange: EE => {
                    const mE = parseInt(EE.target.value);
                    OE("voidDeathHeight", mE)
                  }
                }), (0, ME.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: AE("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ME.jsx)(PE, {
              label: AE("classic:worldBorder"),
              caption: AE("classic:worldBorderDescription"),
              disabled: oE,
              children: (0, ME.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ME.jsx)("input", {
                  type: "number",
                  min: UE.Q,
                  max: UE.N,
                  placeholder: AE("worldBuilder:noWorldBorderLimit"),
                  value: null !== (XE = uE.worldBorder) && void 0 !== XE ? XE : "",
                  onChange: EE => {
                    const mE = parseInt(EE.target.value);
                    OE("worldBorder", isNaN(mE) ? null : mE)
                  }
                }), (0, ME.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: AE("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ME.jsx)(PE, {
              label: AE("classic:disableMobs"),
              caption: AE("classic:disableMobsDescription"),
              disabled: oE,
              children: (0, ME.jsx)(DE.f, {
                checked: uE.disableMobs,
                setChecked: EE => OE("disableMobs", EE),
                disabled: oE
              })
            })]
          }), (0, ME.jsxs)(eE, {
            icon: "user-group",
            title: AE("worldBuilder:playerAndLobbySection"),
            disabled: !LE,
            children: [(0, ME.jsx)(PE, {
              label: AE("classic:disableKeepInventory"),
              caption: AE("classic:disableKeepInventoryDescription"),
              disabled: oE,
              children: (0, ME.jsx)(DE.f, {
                checked: uE.disableKeepInventory,
                setChecked: EE => OE("disableKeepInventory", EE),
                disabled: oE
              })
            }), (0, ME.jsx)(PE, {
              label: AE("classic:persistInventory"),
              caption: AE("classic:persistInventoryDescription"),
              disabled: oE,
              children: (0, ME.jsx)(qE.e, {
                controlClassName: "ManageDropdown",
                options: lE.k.map((EE => ({
                  value: EE,
                  label: pE.i[EE]
                }))),
                value: uE.persistInventory,
                onChange: EE => OE("persistInventory", EE.value)
              })
            }), (0, ME.jsx)(PE, {
              label: AE("classic:persistWorld"),
              caption: AE("classic:persistWorldDescription"),
              disabled: oE,
              children: (0, ME.jsx)(DE.f, {
                checked: uE.persistWorld,
                setChecked: EE => OE("persistWorld", EE),
                disabled: oE
              })
            }), (0, ME.jsx)(PE, {
              label: AE("classic:disableLobbySpawn"),
              caption: AE("classic:disableLobbySpawnDescription"),
              disabled: oE,
              children: (0, ME.jsx)(DE.f, {
                checked: uE.disableLobbySpawn,
                setChecked: EE => OE("disableLobbySpawn", EE),
                disabled: oE
              })
            }), (0, ME.jsx)(PE, {
              label: AE("classic:hideLobbyCode"),
              caption: AE("classic:hideLobbyCodeDescription"),
              disabled: oE,
              children: (0, ME.jsx)(DE.f, {
                checked: uE.hideLobbyCode,
                setChecked: EE => OE("hideLobbyCode", EE),
                disabled: oE
              })
            })]
          })]
        }), (0, ME.jsx)(eE, {
          icon: "layer-group",
          title: AE("worldBuilder:pluginsSection"),
          disabled: !LE,
          children: (0, ME.jsx)(cE.b, {
            callbacks: JE,
            disabled: oE,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  7992: (EE, mE, XE) => {
    XE.d(mE, {
      g: () => Am,
      c: () => em,
      f: () => Mm,
      j: () => Pm
    });
    var uE = XE(86),
      OE = XE(1850),
      pE = XE(1991),
      lE = XE(2306),
      UE = XE(1530),
      DE = XE(2001),
      qE = XE(1865),
      CE = XE(1897),
      IE = XE(441),
      cE = XE(7996),
      LE = XE(8011),
      ME = XE(1392),
      eE = XE.n(ME),
      AE = XE(2116),
      PE = XE(2032),
      oE = XE(2978),
      JE = XE(1441),
      TE = XE(7961),
      yE = XE(8038),
      bE = XE(6828),
      HE = XE(1993),
      hE = XE(8029),
      jE = XE(8022),
      zE = XE(1640),
      QE = XE(2433),
      SE = XE(739),
      iE = XE(2260);
    const sE = 2048,
      RE = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      BE = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class fE extends Error {}
    class KE extends Error {}
    class gE extends Error {}
    var WE = XE(1412);
    const xE = 50,
      NE = .3;

    function FE(EE, mE) {
      const XE = document.createElement("canvas"),
        {
          width: uE,
          height: OE
        } = function(EE, mE) {
          const XE = Math.min(1, sE / Math.max(EE, mE));
          return {
            width: Math.max(1, Math.round(EE * XE)),
            height: Math.max(1, Math.round(mE * XE))
          }
        }(EE.naturalWidth, EE.naturalHeight);
      XE.width = uE, XE.height = OE;
      const pE = XE.getContext("2d");
      if (!pE) throw new Error(`No 2d context for a ${uE}x${OE} canvas`);
      pE.imageSmoothingQuality = "high", pE.drawImage(EE, 0, 0, uE, OE);
      let lE = .92,
        UE = XE.toDataURL("image/jpeg", lE);
      for (; .75 * UE.length > mE && lE > .05;) lE -= .05, UE = XE.toDataURL("image/jpeg", lE);
      if (!UE.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${uE}x${OE} canvas`);
      return {
        dataUrl: UE,
        finalQuality: lE
      }
    }
    async function wE(EE) {
      const mE = await
      function(EE) {
        return new Promise(((mE, XE) => {
          const uE = new FileReader;
          uE.onload = () => mE(uE.result), uE.onerror = () => {
            var EE;
            return XE(null !== (EE = uE.error) && void 0 !== EE ? EE : new Error("Couldn't read the file"))
          }, uE.readAsDataURL(EE)
        }))
      }(EE), XE = await
      function(EE) {
        return new Promise(((mE, XE) => {
          const uE = new Image;
          uE.onload = () => mE(uE), uE.onerror = () => XE(new gE("Failed to load image")), uE.src = EE
        }))
      }(mE);
      if (0 === XE.naturalWidth || 0 === XE.naturalHeight) throw new gE(`Image has no size (${XE.naturalWidth}x${XE.naturalHeight})`);
      if (XE.naturalHeight > XE.naturalWidth) throw new fE;
      const uE = 1024 * xE,
        {
          dataUrl: OE,
          finalQuality: pE
        } = FE(XE, uE);
      if (Math.ceil(.75 * OE.length) > uE) throw new KE;
      return {
        base64Jpg: OE,
        heavilyCompressed: pE < NE
      }
    }

    function GE(EE) {
      var mE;
      let {
        schematicId: XE,
        hasReadUploadPolicy: OE,
        onPolicyValidationError: DE,
        onThumbnailReady: qE
      } = EE;
      const {
        t: cE
      } = (0, UE.F)(), [LE, ME] = (0, uE.useState)(null), [AE, PE] = (0, uE.useState)(""), [oE, JE] = (0, uE.useState)(""), [TE, HE] = (0, uE.useState)(!0), [hE, jE] = (0, uE.useState)(!1), zE = (0, uE.useRef)(!1), [sE, xE] = (0, uE.useState)(null), [NE, FE] = (0, uE.useState)(!1), [GE, vE] = (0, uE.useState)(!1), nE = (0, uE.useRef)(0), VE = EE => (xE(null), FE(!1), ME(null), PE(EE), ++nE.current), {
        getRootProps: YE,
        getInputProps: kE,
        isDragActive: rE
      } = (0, yE.d)({
        accept: {
          "image/*": RE
        },
        multiple: !1,
        onDropRejected: EE => {
          EE.some((EE => EE.errors.some((EE => "file-invalid-type" === EE.code)))) && (VE(""), xE(cE("feedback:fileTypeImages")))
        },
        onDrop: async EE => {
          if (0 === EE.length) return;
          const mE = EE[0],
            XE = VE(mE.name);
          try {
            const EE = await wE(mE);
            if (XE !== nE.current) return;
            ME(EE), FE(EE.heavilyCompressed)
          } catch (uE) {
            if (XE !== nE.current) return;
            const EE = function(EE, mE) {
              if (EE instanceof fE) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (EE instanceof KE) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (EE instanceof gE) {
                const EE = mE.name.toLowerCase();
                return BE.has(mE.type) || RE.some((mE => EE.endsWith(mE))) ? {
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
            }(uE, mE);
            null !== EE.reportCode && (0, QE.reportClientError)("uncaught", uE, EE.reportCode), xE(cE(EE.key, EE.params))
          }
        },
        useFsAccessApi: !1
      }), ZE = AE.length <= 30 ? AE : `${AE.slice(0,27)}...`, dE = null !== (mE = null === LE || void 0 === LE ? void 0 : LE.base64Jpg) && void 0 !== mE ? mE : null, aE = oE.trim(), tE = aE.length >= IE.h && aE.length <= IE.g, Em = GE && !LE && !sE, mm = GE && !tE;
      return (0, WE.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, WE.jsxs)("div", {
          ...YE({
            className: eE()("ThumbnailUploadDropzone", {
              ActiveDrag: rE,
              ValidationError: Em
            })
          }),
          children: [(0, WE.jsx)("input", {
            ...kE()
          }), !rE && dE ? (0, WE.jsxs)(WE.Fragment, {
            children: [(0, WE.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, WE.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, WE.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, WE.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, WE.jsx)("img", {
                    src: dE,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, WE.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, WE.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, WE.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, WE.jsx)("img", {
                    src: dE,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, WE.jsxs)("div", {
              children: [(0, WE.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: ZE
              }), (0, WE.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: cE("thumbnail:preview")
              })]
            })]
          }) : (0, WE.jsxs)(WE.Fragment, {
            children: [(0, WE.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, WE.jsx)(CE.d, {
                name: "image"
              })
            }), (0, WE.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: cE("thumbnail:dragImageHere")
            })]
          })]
        }), Em && (0, WE.jsx)("div", {
          className: "ThumbnailUploadError",
          children: cE("thumbnail:imageRequired")
        }), (0, WE.jsx)(lE.e, {
          className: eE()("ThumbnailUploadNameInput", {
            ValidationError: mm
          }),
          placeholderText: cE("thumbnail:thumbnailName"),
          defaultValue: oE,
          onValueChange: EE => {
            JE(EE)
          },
          maxLength: IE.g
        }), mm && (0, WE.jsx)("div", {
          className: "ThumbnailUploadError",
          children: cE("thumbnail:nameRequired", {
            min: IE.h,
            max: IE.g
          })
        }), (0, WE.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, WE.jsx)(bE.c, {
            checked: TE,
            onChange: EE => {
              HE(EE.target.checked)
            }
          }), cE("thumbnail:setAsThumbnailOnceApproved")]
        }), NE && (0, WE.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: cE("thumbnail:heavyCompressionWarning")
        }), sE && (0, WE.jsx)("div", {
          className: "ThumbnailUploadError",
          children: sE
        }), (0, WE.jsx)(pE.o, {
          disabled: hE,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (vE(!0), !zE.current && LE && tE && OE) {
              zE.current = !0, jE(!0), xE(null);
              try {
                await qE(LE.base64Jpg, aE, TE ? XE : null)
              } catch (EE) {
                const mE = function(EE) {
                  var mE;
                  if (EE instanceof SE.d && EE.errorMessageForUser) return {
                    key: EE.errorMessageForUser,
                    params: null !== (mE = EE.errorMessageTranslationParams) && void 0 !== mE ? mE : void 0,
                    reportCode: null
                  };
                  const XE = `thumbnail_upload_${(0,iE.j)(EE)}`;
                  return EE instanceof SE.d && 429 === EE.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: XE
                  } : (0, iE.d)(EE) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: XE
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: XE
                  }
                }(EE);
                null !== mE.reportCode && (0, QE.reportClientError)("uncaught", EE, mE.reportCode), xE(cE(mE.key, mE.params))
              } finally {
                zE.current = !1, jE(!1)
              }
            } else OE || DE()
          },
          children: cE(hE ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const vE = 2e3;

    function nE(EE) {
      let {
        schematicId: mE,
        ownedThumbnailCount: XE,
        onClose: OE,
        onThumbnailReady: pE
      } = EE;
      const {
        t: lE
      } = (0, UE.F)(), {
        userContext: qE
      } = (0, JE.d)(), [cE, LE] = (0, uE.useState)(!1), [ME, AE] = (0, uE.useState)(!1), [PE, oE] = (0, uE.useState)(!1), TE = (0, uE.useRef)(), {
        loading: yE,
        eligibility: QE
      } = (0, hE.d)(), SE = (0, hE.g)();
      (0, uE.useEffect)((() => () => {
        clearTimeout(TE.current)
      }), []);
      const iE = [];
      qE.isLoggedIn() || iE.push(lE("thumbnail:mustBeLoggedInToUpload")), XE >= IE.L && iE.push(lE("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: IE.L
      }));
      const sE = null === QE || void 0 === QE ? void 0 : QE.thumbnailUploadWait;
      if (sE && iE.push(SE("accountAge" === sE.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", sE.until)), !cE && iE.length > 0) return (0, WE.jsxs)(WE.Fragment, {
        children: [(0, WE.jsx)(zE.b, {
          role: "heading",
          "aria-level": 1,
          children: lE("thumbnail:cannotUploadThumbnail")
        }), (0, WE.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: iE.map((EE => (0, WE.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, WE.jsx)(CE.d, {
              name: "triangle-exclamation"
            }), (0, WE.jsx)("span", {
              children: EE
            })]
          }, EE)))
        })]
      });
      if (yE) return (0, WE.jsxs)(WE.Fragment, {
        children: [(0, WE.jsx)(zE.b, {
          role: "heading",
          "aria-level": 1,
          children: lE("thumbnail:uploadThumbnail")
        }), (0, WE.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, WE.jsx)(DE.b, {})
        })]
      });
      return (0, WE.jsxs)(WE.Fragment, {
        children: [(0, WE.jsx)(zE.b, {
          role: "heading",
          "aria-level": 1,
          children: lE("thumbnail:uploadThumbnail")
        }), (0, WE.jsxs)("div", {
          className: eE()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: cE
          }),
          children: [cE && (0, WE.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, WE.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, WE.jsx)(CE.d, {
                name: "check"
              }), (0, WE.jsx)(HE.b, {})]
            }), (0, WE.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: lE("thumbnail:thumbnailUploaded")
            })]
          }), (0, WE.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, WE.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, WE.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: lE("thumbnail:chooseImage", {
                  maxSizeKb: xE
                })
              }), (0, WE.jsx)(GE, {
                schematicId: mE,
                hasReadUploadPolicy: ME,
                onPolicyValidationError: () => {
                  oE(!0)
                },
                onThumbnailReady: async (EE, mE, XE) => {
                  await pE(EE, mE, XE), LE(!0), TE.current = setTimeout(OE, vE)
                }
              })]
            }), (0, WE.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, WE.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: lE("thumbnail:uploadPolicy")
              }), (0, WE.jsx)(jE.d, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, WE.jsxs)("label", {
                className: eE()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: PE && !ME
                }),
                children: [(0, WE.jsx)(bE.c, {
                  checked: ME,
                  onChange: EE => {
                    AE(EE.target.checked)
                  }
                }), lE("thumbnail:agreeToUploadPolicy")]
              }), PE && !ME && (0, WE.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: lE("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var VE = XE(1607);

    function YE(EE) {
      let {
        imageUrl: mE,
        thumbnailName: XE,
        onClose: uE
      } = EE;
      const {
        t: OE
      } = (0, UE.F)();
      return (0, WE.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, WE.jsx)(zE.b, {
          children: OE("thumbnail:deleteThumbnail")
        }), (0, WE.jsxs)(VE.e, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== mE && (0, WE.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: mE,
            alt: XE
          }), (0, WE.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: XE
          })]
        }), (0, WE.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: OE("thumbnail:deleteThumbnailConfirmation")
        }), (0, WE.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, WE.jsxs)(pE.P, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => uE(!0),
            children: [(0, WE.jsx)(CE.d, {
              name: "trash-can"
            }), " ", OE("general:delete")]
          }), (0, WE.jsx)(pE.j, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => uE(!1),
            children: OE("general:cancel")
          })]
        })]
      })
    }
    var kE = XE(170);
    const rE = ["thumbnail:policyFollowGuidelines"],
      ZE = {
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
          policyRows: rE,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: rE,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: rE,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function dE(EE) {
      let {
        rejectedThumbnails: mE,
        isAcknowledging: XE,
        onAcknowledge: uE
      } = EE;
      const {
        t: OE
      } = (0, UE.F)();
      return (0, WE.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, WE.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: OE("thumbnail:rejectedByModerators")
        }), mE.map((EE => (0, WE.jsx)(aE, {
          rejected: EE
        }, EE.thumbnail.id))), (0, WE.jsx)(pE.o, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: uE,
          disabled: XE,
          children: XE ? (0, WE.jsx)(DE.b, {}) : OE("thumbnail:gotIt")
        })]
      })
    }

    function aE(EE) {
      var mE;
      let {
        rejected: {
          thumbnail: XE,
          rejection: uE
        }
      } = EE;
      const {
        t: OE
      } = (0, UE.F)(), pE = null !== (mE = (0, kE.e)(ZE, uE.policyId)) && void 0 !== mE ? mE : ZE["custom-game-bad-thumbnail"], lE = new Date(uE.at).toLocaleDateString();
      return (0, WE.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, WE.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== XE.preview && (0, WE.jsx)("img", {
            src: XE.preview,
            alt: XE.name
          }), null === XE.preview && (0, WE.jsx)(CE.d, {
            name: "image-slash"
          })]
        }), (0, WE.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, WE.jsx)("div", {
            className: "RejectedThumbnailName",
            children: XE.name
          }), (0, WE.jsx)("div", {
            children: null !== uE.gameName ? OE("thumbnail:rejectedGameAndDate", {
              game: uE.gameName,
              date: lE
            }) : lE
          }), null !== uE.reason && (0, WE.jsx)("div", {
            children: OE("creatorModeration:moderatorNote", {
              reason: uE.reason
            })
          }), pE.policyRows.length > 0 && (0, WE.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: pE.policyRows.map((EE => (0, WE.jsxs)("li", {
              children: [(0, WE.jsx)(CE.d, {
                name: "x"
              }), (0, WE.jsx)("span", {
                children: OE(EE)
              })]
            }, EE)))
          }), (0, WE.jsxs)("div", {
            children: [null !== pE.example && null === uE.reason && `${OE(pE.example)} `, OE(pE.fix)]
          })]
        })]
      })
    }
    var tE = XE(1547);

    function Em(EE) {
      return null !== EE.preview ? EE.preview : EE.approved ? `${tE.clientSideServerUrls.s3Url}/${(0,AE.d)(EE.id)}` : null
    }

    function mm(EE) {
      return null !== EE.pendingKey ? {
        pendingKey: EE.pendingKey
      } : {
        thumbnailId: EE.id
      }
    }

    function Xm(EE) {
      var mE, XE;
      let {
        schematicData: lE,
        updateSchematicData: qE,
        publishFormEnabled: IE,
        onClose: cE
      } = EE;
      const {
        t: LE
      } = (0, UE.F)(), {
        userContext: ME,
        isUserContextUpdating: AE
      } = (0, JE.d)(), yE = (0, oE.c)(), [bE, HE] = (0, uE.useState)([]), [hE, jE] = (0, uE.useState)([]), [zE, QE] = (0, uE.useState)(!0), [SE, iE] = (0, uE.useState)(!1), [sE, RE] = (0, uE.useState)(null !== (mE = lE.customThumbnailId) && void 0 !== mE ? mE : null), [BE, fE] = (0, uE.useState)(null), KE = (0, uE.useRef)(null !== (XE = lE.customThumbnailId) && void 0 !== XE ? XE : null), gE = (0, uE.useRef)(0), xE = (0, uE.useRef)(null), NE = (0, uE.useRef)(null), FE = (0, uE.useRef)(null), wE = (0, uE.useRef)(!1);

      function GE(EE, mE) {
        FE.current && (clearTimeout(FE.current), FE.current = null), fE(EE), null !== EE && mE && (FE.current = setTimeout((() => {
          fE(null), FE.current = null
        }), 5e3))
      }(0, uE.useEffect)((() => () => {
        clearTimeout(NE.current), clearTimeout(FE.current)
      }), []);
      const vE = (0, uE.useCallback)((() => {
        QE(!0), PE.b.getOwnedThumbnails(ME).then((EE => {
          const mE = [],
            XE = [];
          for (const uE of EE.thumbnails) uE.rejection ? mE.push({
            thumbnail: uE,
            rejection: uE.rejection
          }) : XE.push(uE);
          mE.sort(((EE, mE) => mE.rejection.at - EE.rejection.at)), XE.sort(((EE, mE) => {
            const XE = EE.approved ? 1 : 0,
              uE = (mE.approved ? 1 : 0) - XE;
            return 0 !== uE ? uE : mE.lastUpdatedAt - EE.lastUpdatedAt
          })), jE(mE), HE(XE)
        })).catch((EE => {
          console.error("Failed to fetch thumbnails:", EE)
        })).finally((() => {
          QE(!1)
        }))
      }), [ME]);
      async function kE(EE, mE, XE) {
        return PE.b.uploadSchematicThumbnail(ME, EE, mE, XE).then((() => {
          GE({
            text: LE("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), vE()
        }))
      }

      function rE() {
        gE.current = Date.now(), NE.current = null;
        const EE = xE.current;
        xE.current = null, GE({
          text: LE("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), PE.b.setSchematicThumbnail(ME, lE.schematicId, EE).then((() => {
          yE.current && (GE({
            text: LE("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), KE.current = EE, qE("customThumbnailId", EE), qE("customThumbnailBlurhash", void 0), qE("customThumbnailVariants", void 0))
        })).catch((EE => {
          yE.current && (GE({
            text: EE.errorMessageForUser ? LE(EE.errorMessageForUser, EE.errorMessageTranslationParams) : LE("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), RE(KE.current))
        }))
      }

      function ZE(EE) {
        RE(EE), xE.current = EE;
        const mE = Date.now() - gE.current;
        mE >= 1e3 ? rE() : (GE({
          text: LE("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), NE.current || (NE.current = setTimeout((() => {
          rE()
        }), 1e3 - mE)))
      }
      return (0, uE.useEffect)((() => {
        !1 === AE && vE()
      }), [AE, vE]), (0, WE.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, WE.jsxs)("div", {
          className: "SectionTitle",
          children: [LE("thumbnail:gameThumbnail"), BE && (0, WE.jsx)("span", {
            className: eE()("ThumbnailActionMsg", `ThumbnailActionMsg--${BE.type}`),
            children: BE.text
          })]
        }), (0, WE.jsxs)(VE.e, {
          level: 2,
          className: "SectionBody",
          children: [hE.length > 0 && (0, WE.jsx)(dE, {
            rejectedThumbnails: hE,
            isAcknowledging: SE,
            onAcknowledge: async function() {
              iE(!0);
              const EE = await Promise.allSettled(hE.map((EE => {
                let {
                  thumbnail: mE
                } = EE;
                return PE.b.deleteSchematicThumbnail(ME, mm(mE))
              })));
              if (!yE.current) return;
              iE(!1);
              const mE = EE.filter((EE => "rejected" === EE.status));
              mE.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", mE), GE({
                text: LE("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), vE()
            }
          }), (0, WE.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, WE.jsxs)(VE.e, {
              level: 3,
              surface: "raised",
              className: eE()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === sE
              }),
              onClick: () => ZE(null),
              children: [(0, WE.jsx)(TE.c, {
                game: {
                  schematicId: lE.schematicId,
                  imageBlurhash: lE.imageBlurhash
                }
              }), (0, WE.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: LE("general:default")
              })]
            }), zE && (0, WE.jsx)(DE.b, {}), bE.map((EE => {
              var mE;
              const XE = Em(EE);
              return (0, WE.jsxs)(VE.e, {
                level: 3,
                surface: "raised",
                className: eE()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: EE.approved && sE === EE.id,
                  ThumbnailGridItemPending: !EE.approved
                }),
                onClick: () => {
                  EE.approved && ZE(EE.id)
                },
                children: [null !== XE && (0, WE.jsx)("img", {
                  src: XE,
                  alt: EE.name
                }), (0, WE.jsx)(pE.P, {
                  className: "ThumbnailDeleteButton",
                  onClick: mE => async function(EE, mE) {
                    EE.stopPropagation();
                    const XE = await OE.NotificationProvider.showCustomPopup({
                        body: EE => (0, WE.jsx)(YE, {
                          imageUrl: Em(mE),
                          thumbnailName: mE.name,
                          onClose: mE => {
                            mE && (wE.current = !0), EE()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: cE
                      }).getResult(),
                      uE = wE.current;
                    wE.current = !1, uE && !0 === XE && (yE.current && GE({
                      text: LE("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), PE.b.deleteSchematicThumbnail(ME, mm(mE)).then((() => {
                      yE.current && (GE({
                        text: LE("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== mE.id && KE.current === mE.id && ZE(null), vE())
                    })).catch((EE => {
                      yE.current && GE({
                        text: EE.errorMessageForUser ? LE(EE.errorMessageForUser, EE.errorMessageTranslationParams) : LE("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(mE, EE),
                  children: (0, WE.jsx)(CE.d, {
                    name: "trash-can"
                  })
                }), EE.approved && (0, WE.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: EE.name
                }), !EE.approved && (0, WE.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, WE.jsx)(CE.d, {
                    name: "hourglass-clock"
                  })
                }), !EE.approved && (0, WE.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [EE.name, (0, WE.jsx)("br", {}), LE("thumbnail:pendingApproval")]
                })]
              }, null !== (mE = EE.id) && void 0 !== mE ? mE : EE.pendingKey)
            })), (0, WE.jsxs)("div", {
              className: eE()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !IE
              }),
              onClick: () => {
                IE && function(EE) {
                  let {
                    schematicId: mE,
                    ownedThumbnailCount: XE,
                    onThumbnailReady: uE,
                    onClose: pE
                  } = EE;
                  OE.NotificationProvider.showCustomPopup({
                    body: EE => (0, WE.jsx)(nE, {
                      schematicId: mE,
                      ownedThumbnailCount: XE,
                      onClose: EE,
                      onThumbnailReady: uE
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: pE,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: lE.schematicId,
                  ownedThumbnailCount: bE.length,
                  onThumbnailReady: kE,
                  onClose: cE
                })
              },
              children: [(0, WE.jsx)(CE.d, {
                name: "plus"
              }), (0, WE.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: LE("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var um = XE(3007),
      Om = XE(8074),
      pm = XE(8077),
      lm = XE(8082);

    function Um(EE) {
      let {
        schematicData: mE,
        setTexturePack: XE,
        initializeTexturePack: OE,
        publishFormEnabled: pE
      } = EE;
      const {
        t: lE
      } = (0, UE.F)(), [DE, qE] = (0, uE.useState)(null), [CE, IE] = (0, uE.useState)(null), [cE, LE] = (0, uE.useState)(!1), ME = (0, oE.c)(), AE = pE && !cE, PE = mE.customTexturePackKey;

      function JE(EE) {
        var mE;
        qE(EE.metaData.id), IE(null !== (mE = EE.metaData.fromFolderName) && void 0 !== mE ? mE : null), (EE.metaData.id !== um.q.CUSTOM || EE.metaData.fromFolderName) && XE(EE)
      }
      return (0, uE.useEffect)((() => {
        PE && (LE(!0), (0, Om.d)(PE).then((EE => {
          var mE;
          ME.current && (EE ? (qE(EE.metaData.id), IE(null !== (mE = EE.metaData.fromFolderName) && void 0 !== mE ? mE : null), OE(EE)) : console.error(`No texture pack at ${PE}`))
        })).catch((EE => {
          console.error("Error fetching texture pack: ", EE)
        })).finally((() => {
          LE(!1)
        })))
      }), [PE, OE, ME]), (0, WE.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, WE.jsx)("div", {
          className: "SectionTitle",
          children: lE("customTexturePack:customTexturePack")
        }), (0, WE.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, WE.jsx)(VE.e, {
            level: 3,
            className: eE()("TexturePack", {
              Selected: null === DE && !cE,
              Disabled: !AE
            }),
            onClick: () => {
              AE && (qE(null), XE(null), IE(null))
            },
            children: (0, WE.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(um.q).map((EE => (0, WE.jsx)(pm.f, {
            id: EE,
            isSelected: EE === DE,
            setSelected: JE,
            disabled: !AE
          }, EE)))]
        }), DE === um.q.CUSTOM && (0, WE.jsx)(lm.e, {
          folderName: CE,
          onTexturePackUpdated: JE,
          disabled: !AE,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Dm = XE(8108),
      qm = XE(452),
      Cm = XE(8001),
      Im = XE(5262);

    function cm(EE) {
      var mE;
      let {
        gameCategory: XE,
        setGameCategory: uE,
        disabled: OE
      } = EE;
      const lE = null !== (mE = (0, qm.Fb)(XE)) && void 0 !== mE ? mE : "other";
      return (0, WE.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, WE.jsx)(Cm.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: OE,
          children: (0, WE.jsx)(Im.e, {
            options: qm.pb.map((EE => ({
              value: EE,
              label: qm.mb[EE]
            }))),
            value: lE,
            onChange: EE => {
              EE.value !== lE && uE(qm.gb[EE.value][0])
            }
          })
        }), (0, WE.jsx)(Cm.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: OE,
          children: (0, WE.jsx)(VE.e, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: qm.gb[lE].map((EE => (0, WE.jsx)(pE.V, {
              active: EE === XE,
              onClick: () => {
                uE(EE)
              },
              children: (0, qm.Bb)(EE)
            }, EE)))
          })
        })]
      })
    }
    var Lm = XE(8013);

    function Mm(EE) {
      let {
        editor: mE,
        onClose: XE
      } = EE;
      const {
        t: uE
      } = (0, UE.F)(), {
        schematicData: OE,
        updateSchematicData: pE,
        publishFormEnabled: DE,
        formEnabled: qE
      } = mE;
      return (0, WE.jsxs)(WE.Fragment, {
        children: [(0, WE.jsxs)(cE.b, {
          icon: "pen-to-square",
          title: uE("worldBuilder:basicsSection"),
          disabled: !qE,
          children: [(0, WE.jsx)(cE.d, {
            label: uE("general:name"),
            caption: uE("worldBuilder:schematicNameTagsHint"),
            children: (0, WE.jsx)(lE.e, {
              className: "SchematicPageName",
              defaultValue: OE.name,
              onValueChange: EE => pE("name", EE),
              placeholderText: uE("worldBuilder:schematicNamePlaceholder"),
              maxLength: IE._
            })
          }), (0, WE.jsx)(cE.d, {
            label: uE("general:description"),
            children: (0, WE.jsx)(lE.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: OE.description,
              onValueChange: EE => pE("description", EE),
              placeholderText: uE("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: IE.Y
            })
          }), (0, WE.jsx)(cm, {
            gameCategory: OE.gameCategory,
            setGameCategory: EE => pE("gameCategory", EE),
            disabled: !DE
          }), !0 === OE.gamePublished && (0, WE.jsx)(Xm, {
            schematicData: OE,
            updateSchematicData: pE,
            publishFormEnabled: DE,
            onClose: function() {
              null === XE || void 0 === XE || XE()
            }
          }), (0, WE.jsx)(Lm.g, {})]
        }), (0, WE.jsx)(cE.g, {
          schematicData: OE,
          updateSchematicData: pE,
          publishFormEnabled: DE,
          formEnabled: qE
        }), !0 === OE.gamePublished && (0, WE.jsx)(cE.b, {
          icon: "palette",
          title: uE("worldBuilder:texturePackSection"),
          disabled: !qE,
          children: (0, WE.jsx)(Um, {
            schematicData: OE,
            setTexturePack: mE.setTexturePack,
            initializeTexturePack: mE.initializeTexturePack,
            publishFormEnabled: DE
          })
        })]
      })
    }

    function em(EE) {
      let {
        editor: mE
      } = EE;
      const {
        t: XE
      } = (0, UE.F)(), {
        schematicData: uE,
        formEnabled: OE,
        hasUnsavedChanges: lE,
        publishSuspendedUntil: IE
      } = mE, cE = (0, hE.h)(), LE = !0 === uE.gamePublished ? IE : null, ME = OE && lE && null === LE;
      return (0, WE.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== LE && (0, WE.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: cE(LE)
        }), OE && lE && null === LE && (0, WE.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, WE.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), XE("worldBuilder:unsavedChanges")]
        }), (0, WE.jsx)(qE.g, {
          tooltipInner: (0, WE.jsx)("div", {
            className: "SaveButtonTooltip",
            children: XE(OE && !lE ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, WE.jsxs)(pE.f, {
            className: "SaveChangesButton",
            onClick: () => mE.saveSchematic(uE.gamePublished),
            disabled: !ME,
            children: [(0, WE.jsxs)("span", {
              className: OE ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, WE.jsx)(CE.d, {
                name: "wrench"
              }), " ", XE("worldBuilder:saveChanges")]
            }), !OE && (0, WE.jsx)(DE.b, {})]
          })
        })]
      })
    }

    function Am(EE) {
      let {
        schematic: mE,
        onSchematicUpdate: XE,
        onClose: OE,
        inSourceWorld: lE,
        presetGameCategory: DE
      } = EE;
      const {
        t: qE
      } = (0, UE.F)();

      function CE() {
        null === OE || void 0 === OE || OE()
      }
      const IE = (0, Dm.d)(mE, {
        onNavigateAway: CE,
        inSourceWorld: lE,
        presetGameCategory: DE
      });
      return (0, uE.useEffect)((() => {
        null === XE || void 0 === XE || XE(IE.schematicData)
      }), [IE.schematicData, XE]), (0, WE.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, WE.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, WE.jsx)(pE.d, {
            onClick: CE,
            children: qE("worldBuilder:back")
          }), (0, WE.jsx)(cE.b, {
            icon: "rocket-launch",
            title: qE("worldBuilder:actionsSection"),
            disabled: !IE.formEnabled,
            children: (0, WE.jsx)(LE.d, {
              editor: IE
            })
          }), (0, WE.jsx)(Mm, {
            editor: IE,
            onClose: CE
          })]
        }), (0, WE.jsx)(em, {
          editor: IE
        })]
      })
    }

    function Pm(EE) {
      let {
        schematic: mE,
        onSchematicUpdate: XE,
        onClose: uE,
        inSourceWorld: pE,
        presetGameCategory: lE
      } = EE;
      OE.NotificationProvider.showCustomPopup({
        body: EE => (0, WE.jsx)(Am, {
          schematic: mE,
          onSchematicUpdate: XE,
          onClose: EE,
          inSourceWorld: pE,
          presetGameCategory: lE
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: uE,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8011: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => eE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1530),
      UE = XE(1897),
      DE = XE(1991),
      qE = XE(1865),
      CE = XE(2001),
      IE = XE(8013),
      cE = XE(1859),
      LE = XE(8029),
      ME = XE(1412);

    function eE(EE) {
      let {
        editor: mE,
        className: XE,
        publishRefusal: OE = null
      } = EE;
      const {
        t: eE
      } = (0, lE.F)(), {
        schematicData: AE,
        formEnabled: PE,
        publishFormEnabled: oE,
        publishSuspendedUntil: JE
      } = mE, TE = !PE || !oE, yE = (0, LE.h)(), [bE, HE] = (0, uE.useState)(!1), hE = () => {
        HE(!1)
      };
      return (0, ME.jsxs)("div", {
        className: pE()("PublishButtonContainer", XE),
        children: [mE.canEditSourceWorld && (0, ME.jsxs)(DE.f, {
          onClick: mE.editSourceWorld,
          disabled: !PE,
          children: [(0, ME.jsx)(UE.d, {
            name: "edit"
          }), " ", eE("worldBuilder:editSourceWorld")]
        }), !AE.gamePublished && (0, ME.jsx)(qE.g, {
          tooltipInner: (0, ME.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== OE && void 0 !== OE ? OE : eE("worldBuilder:publishAsGameDescription")
          }),
          children: (0, ME.jsxs)(DE.o, {
            onClick: () => {
              if (!0 !== AE.isStarterAutoExport) return mE.saveSchematic(!0);
              HE(!0)
            },
            disabled: TE || null !== OE || null !== JE,
            children: [(0, ME.jsx)(UE.d, {
              name: "rocket-launch"
            }), " ", eE("worldBuilder:publishAsGame"), " ", (0, ME.jsx)(UE.d, {
              name: "info-circle"
            })]
          })
        }), !0 === AE.gamePublished && (0, ME.jsxs)(ME.Fragment, {
          children: [(0, ME.jsx)(qE.g, {
            tooltipInner: (0, ME.jsx)("div", {
              className: "PublishButtonTooltip",
              children: eE("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, ME.jsxs)(DE.P, {
              onClick: mE.unpublishSchematic,
              disabled: TE,
              children: [(0, ME.jsx)(UE.d, {
                name: "rocket-launch"
              }), " ", eE("worldBuilder:unpublishAsGame"), " ", (0, ME.jsx)(UE.d, {
                name: "info-circle"
              })]
            })
          }), (0, ME.jsxs)(DE.f, {
            onClick: mE.playGame,
            disabled: TE,
            children: [(0, ME.jsx)(UE.d, {
              name: "joystick"
            }), " ", eE("general:playGame")]
          })]
        }), !PE && (0, ME.jsx)(CE.b, {
          loaderType: "Secondary"
        }), !AE.gamePublished && null !== JE && (0, ME.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: yE(JE)
        }), mE.askingPublishingPolicy && (0, ME.jsx)(IE.e, {
          onAnswer: mE.answerPublishingPolicy
        }), bE && (0, ME.jsx)(cE.i, {
          close: hE,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: hE
          }
        })]
      })
    }
  },
  8074: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      h: () => pE
    });
    var uE = XE(1547),
      OE = XE(2032);
    async function pE(EE, mE) {
      try {
        return await OE.b.getGame(EE, mE, !0)
      } catch (XE) {
        if ((0, OE.c)(XE)) throw XE;
        return console.error("Failed to get game, asking again", XE), await OE.b.getGame(EE, mE, !0)
      }
    }
    async function lE(EE) {
      const mE = await fetch(`${uE.clientSideServerUrls.s3Url}/${EE}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === mE.status || 403 === mE.status) return null;
      if (!mE.ok) throw new Error(`Failed to download the texture pack (${mE.status})`);
      return await mE.json()
    }
  },
  8029: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      g: () => DE,
      h: () => qE
    });
    var uE = XE(86),
      OE = XE(2032),
      pE = XE(1530),
      lE = XE(1441);

    function UE() {
      let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: mE
      } = (0, lE.d)(), [XE, pE] = (0, uE.useState)((() => ({
        loading: EE && mE.isLoggedIn(),
        eligibility: null
      })));
      if ((0, uE.useEffect)((() => {
          if (!EE || !mE.isLoggedIn()) return void pE({
            loading: !1,
            eligibility: null
          });
          let XE = !1;
          return OE.b.getCreatorEligibility(mE).then((EE => {
            XE || pE({
              loading: !1,
              eligibility: EE
            })
          })).catch((EE => {
            console.warn("Failed to load creator eligibility", EE), XE || pE({
              loading: !1,
              eligibility: null
            })
          })), () => {
            XE = !0
          }
        }), [mE, EE]), null === XE.eligibility) return XE;
      const UE = Date.now(),
        {
          thumbnailUploadWait: DE,
          publishSuspendedUntil: qE
        } = XE.eligibility;
      return {
        loading: XE.loading,
        eligibility: {
          thumbnailUploadWait: null !== DE && DE.until > UE ? DE : null,
          publishSuspendedUntil: null !== qE && qE > UE ? qE : null
        }
      }
    }

    function DE() {
      const {
        t: EE,
        selectedLanguage: mE
      } = (0, pE.F)();
      return (XE, uE) => EE(XE, {
        date: (0, pE.e)(mE.code, XE, uE, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function qE() {
      const {
        t: EE,
        selectedLanguage: mE
      } = (0, pE.F)();
      return XE => {
        const uE = "worldBuilder:publishSuspended";
        return EE(uE, {
          date: (0, pE.e)(mE.code, uE, XE, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8108: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => JE
    });
    var uE = XE(86),
      OE = XE(146),
      pE = XE(769),
      lE = XE(739),
      UE = XE(3939),
      DE = XE(2078),
      qE = XE(25),
      CE = XE(2630),
      IE = XE(2032),
      cE = XE(3071),
      LE = XE(1850),
      ME = XE(2219),
      eE = XE(1441),
      AE = XE(2050),
      PE = XE(8029);

    function oE(EE, mE) {
      return {
        schematicId: EE.schematicId,
        name: EE.name,
        description: EE.description,
        gamePublished: mE,
        gameCategory: EE.gameCategory,
        defaultGamemode: EE.defaultGamemode,
        voidDeathHeight: EE.voidDeathHeight,
        disableKeepInventory: EE.disableKeepInventory,
        disableTpRequests: EE.disableTpRequests,
        disableLobbySpawn: EE.disableLobbySpawn,
        disableMobs: EE.disableMobs,
        disableSpawnProtection: EE.disableSpawnProtection,
        disableFallDamage: EE.disableFallDamage,
        worldBorder: EE.worldBorder,
        hideLobbyCode: EE.hideLobbyCode,
        enableSmpMarketplace: EE.enableSmpMarketplace,
        enableSurvivalGuns: EE.enableSurvivalGuns,
        enableSpawnReset: EE.enableSpawnReset,
        enableDayNight: EE.enableDayNight,
        persistWorld: EE.persistWorld,
        persistInventory: EE.persistInventory
      }
    }

    function JE(EE) {
      var mE, XE;
      let {
        onNavigateAway: JE,
        inSourceWorld: TE = !1,
        canManage: yE = !0,
        presetGameCategory: bE = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: HE
      } = (0, eE.d)(), hE = (0, AE.useNavigatePreserveSearch)(), [jE, zE] = (0, uE.useState)({
        ...EE,
        gameCategory: null !== bE && void 0 !== bE ? bE : EE.gameCategory
      }), [QE, SE] = (0, uE.useState)("Enter"), [iE, sE] = (0, uE.useState)(void 0), [RE, BE] = (0, uE.useState)(!1), fE = (0, uE.useRef)(oE(EE, EE.gamePublished)), KE = (0, uE.useRef)(void 0), gE = "Enter" === QE, WE = null !== (mE = null === (XE = (0, PE.d)(yE).eligibility) || void 0 === XE ? void 0 : XE.publishSuspendedUntil) && void 0 !== mE ? mE : null, xE = HE.playerHasRank("developer") || HE.playerHasRank("admin") || "Enter" === QE && !1 !== jE.schematicContainsSpawnBlock, NE = void 0 !== iE && iE !== KE.current || JSON.stringify(oE(jE, jE.gamePublished)) !== JSON.stringify(fE.current);

      function FE(EE, mE) {
        zE((XE => ({
          ...XE,
          [EE]: mE
        })))
      }
      const wE = (0, uE.useCallback)((EE => {
        KE.current = EE, sE(EE)
      }), []);

      function GE() {
        return (0, DE.A)((0, pE.z)(jE.schematicId), jE)
      }

      function vE(EE, mE) {
        SE("Loading");
        const XE = oE(jE, EE),
          uE = iE !== KE.current ? iE : void 0;
        IE.b.updateSchematic(HE, XE, uE, mE).then((mE => {
          let {
            customTexturePackKey: uE
          } = mE;
          SE("Success"), FE("customTexturePackKey", uE), fE.current = XE, KE.current = void 0, sE(void 0), !EE || jE.gamePublished || JE || ME.g.showGamePublished(jE.name, GE()), setTimeout((() => {
            FE("gamePublished", EE), SE("Enter")
          }), 1e3)
        })).catch((EE => {
          if (EE instanceof lE.d && EE.errorMessageForUser === UE.K && void 0 === mE) return SE("Enter"), void BE(!0);
          var XE;
          (console.error("Failed to save schematic:", EE), SE("Error"), EE instanceof lE.d && EE.errorMessageForUser) && LE.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: EE.errorMessageForUser,
            textOpts: {
              subtitle: null !== (XE = EE.errorMessageTranslationParams) && void 0 !== XE ? XE : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            SE("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: jE,
        updateSchematicData: FE,
        setTexturePack: sE,
        initializeTexturePack: wE,
        updateState: QE,
        formEnabled: gE,
        publishFormEnabled: xE,
        hasUnsavedChanges: NE,
        publishSuspendedUntil: WE,
        canEditSourceWorld: !TE,
        saveSchematic: vE,
        unpublishSchematic: function() {
          LE.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((EE => {
            !0 === EE && vE(!1)
          }))
        },
        askingPublishingPolicy: RE,
        answerPublishingPolicy: function(EE) {
          BE(!1), EE && vE(!0, UE.M)
        },
        editSourceWorld: function() {
          SE("Loading"), cE.e.getSourceWorld(jE.schematicId).then((EE => {
            CE.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, qE.l)("other"), hE((0, OE.c)("classic", EE)), null === JE || void 0 === JE || JE()
          })).catch((EE => {
            console.error("Failed to get source world:", EE), SE("Error"), setTimeout((() => {
              SE("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          CE.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), hE(GE()), null === JE || void 0 === JE || JE()
        }
      }
    }
  },
  8017: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => DE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(7071),
      UE = XE(1412);

    function DE(EE) {
      let {
        children: mE,
        className: XE,
        padDefaultFocus: OE = !1,
        onScrolledToEnd: DE
      } = EE;
      const qE = (0, uE.useRef)(null),
        {
          after: CE
        } = (0, lE.g)(qE, "y");
      return (0, uE.useEffect)((() => {
        CE || null === DE || void 0 === DE || DE()
      }), [CE, DE]), (0, UE.jsx)("div", {
        ref: qE,
        className: pE()("ScrollToEndText", XE, {
          ScrollToEndTextMoreBelow: CE
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": OE || void 0,
        children: mE
      })
    }
  },
  8005: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);