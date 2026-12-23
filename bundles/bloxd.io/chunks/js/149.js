export const id = 149;
export const ids = [149];
export const modules = {
  8022: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => MV,
      g: () => XV,
      k: () => LV
    });
    var kV = FV(1649),
      iV = (FV(8027), FV(1565)),
      lV = FV(1414),
      fV = FV.n(lV),
      KV = FV(1878),
      yV = (FV(76), FV(6816)),
      IV = FV(1897),
      dV = FV(1444);

    function XV(VV) {
      let {
        children: GV,
        label: FV,
        className: lV,
        circleInfoText: yV,
        disabled: XV,
        onLabelClick: MV
      } = VV;
      const {
        t: LV
      } = (0, iV.D)(), jV = (0, dV.jsxs)(kV.e, {
        level: 2,
        surface: "panel",
        className: fV()("Label", {
          ClickableLabel: void 0 !== MV
        }),
        onClick: MV,
        children: [LV(FV), yV && (0, dV.jsx)(IV.e, {
          name: "circle-info"
        })]
      });
      return (0, dV.jsxs)("div", {
        className: fV()("LabeledInput", {
          [lV]: lV,
          DisabledLabelInput: XV
        }),
        children: [yV && (0, dV.jsx)(KV.i, {
          tooltipInner: (0, dV.jsx)("div", {
            className: "LabeledInputTooltip",
            children: LV(yV)
          }),
          children: jV
        }), !yV && jV, GV]
      })
    }

    function MV(VV) {
      let {
        checked: GV,
        setChecked: FV,
        disabled: iV = !1,
        ariaLabel: lV
      } = VV;
      return (0, dV.jsx)(kV.e, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": iV || void 0,
        onClick: VV => {
          iV || FV(!GV)
        },
        children: (0, dV.jsx)(yV.e, {
          checked: GV,
          onChange: VV => {
            FV(VV.target.checked)
          },
          disabled: iV,
          ariaLabel: lV
        })
      })
    }

    function LV(VV) {
      let {
        checked: GV,
        setChecked: FV,
        disabled: kV
      } = VV;
      return (0, dV.jsx)("div", {
        className: fV()("SwitchContainer", {
          SwitchContainerDisabled: kV
        }),
        onClick: () => {
          kV || FV(!GV)
        },
        children: (0, dV.jsx)(yV.e, {
          checked: GV,
          onChange: VV => {
            FV(VV.target.checked)
          },
          disabled: !!kV
        })
      })
    }
  },
  8036: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => dV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(7126),
      fV = FV(1565),
      KV = FV(1649),
      yV = FV(1444);
    const IV = [...lV.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function dV(VV) {
      const {
        disabled: GV,
        hideWrapper: FV
      } = VV, {
        t: kV
      } = (0, fV.D)(), iV = (VV.advancedMode ? IV.map((GV => [GV, VV.callbacks[GV]])) : lV.k.map((GV => [GV, VV.callbacks[GV]]))).map((VV => {
        let [FV, kV] = VV;
        return (0, yV.jsx)(XV, {
          plugin: FV,
          callbacks: kV,
          disabled: GV
        }, FV)
      }));
      return FV ? (0, yV.jsx)("div", {
        className: "PluginsGrid",
        children: iV
      }) : (0, yV.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, yV.jsx)("div", {
          className: "SectionTitle",
          children: kV("worldBuilder:pluginsSection")
        }), (0, yV.jsx)(KV.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: iV
        })]
      })
    }

    function XV(VV) {
      let {
        plugin: GV,
        callbacks: {
          isEnabled: FV,
          Um: kV
        },
        disabled: lV
      } = VV;
      const {
        t: IV
      } = (0, fV.D)(), dV = FV();
      return (0, yV.jsxs)(KV.e, {
        level: 2,
        className: iV()("PluginCard", {
          PluginCardEnabled: dV,
          PluginCardDisabledForm: lV
        }),
        "data-pad-focusable": !0,
        "aria-disabled": lV || void 0,
        onClick: () => {
          lV || kV(!dV)
        },
        children: [(0, yV.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, yV.jsx)("img", {
            src: `/textures/games/classic/customGames/${GV}.png`,
            alt: GV
          })
        }), (0, yV.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, yV.jsx)("div", {
            className: "PluginCardTitle",
            children: IV(MV[GV])
          }), (0, yV.jsx)("div", {
            className: "PluginCardDescription",
            children: IV(LV[GV])
          })]
        }), (0, yV.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: IV(dV ? "general:on" : "general:off")
        })]
      })
    }
    const MV = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      LV = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8060: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1565),
      fV = FV(1897),
      KV = FV(1444);

    function yV(VV) {
      let {
        textKey: GV,
        allowed: FV
      } = VV;
      const {
        t: kV
      } = (0, lV.D)();
      return (0, KV.jsxs)("li", {
        className: iV()("PolicyListItem", FV ? "Allowed" : "NotAllowed"),
        children: [(0, KV.jsx)(fV.e, {
          name: FV ? "check" : "x"
        }), (0, KV.jsx)("span", {
          children: kV(GV)
        })]
      })
    }

    function IV(VV) {
      let {
        allowed: GV,
        notAllowed: FV
      } = VV;
      return (0, KV.jsxs)("ul", {
        className: "PolicyList",
        children: [GV.map((VV => (0, KV.jsx)(yV, {
          textKey: VV,
          allowed: !0
        }, VV))), FV.map((VV => (0, KV.jsx)(yV, {
          textKey: VV,
          allowed: !1
        }, VV)))]
      })
    }
  },
  8045: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => eV,
      f: () => gV
    });
    var kV = FV(76),
      iV = FV(3983),
      lV = FV(1565),
      fV = FV(8022),
      KV = FV(1897),
      yV = FV(1870),
      IV = FV(1979),
      dV = FV(8051),
      XV = FV(8060),
      MV = FV(1444);
    const LV = iV.F.map((VV => `worldBuilder:publishingPolicy_${VV}`)),
      jV = Object.keys(iV.G).map((VV => `worldBuilder:publishingPolicy_${VV}`));

    function RV(VV) {
      let {
        onScrolledToEnd: GV
      } = VV;
      return (0, MV.jsx)(dV.b, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: GV,
        children: (0, MV.jsx)(XV.c, {
          allowed: LV,
          notAllowed: jV
        })
      })
    }

    function eV(VV) {
      let {
        onAnswer: GV
      } = VV;
      const [FV, iV] = (0, kV.useState)(!1), [lV, KV] = (0, kV.useState)(!1), IV = (0, kV.useCallback)((() => {
        KV(!0)
      }), []);
      return (0, MV.jsxs)(yV.i, {
        close: () => {
          GV(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !FV,
          onClick: () => {
            GV(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            GV(!1)
          }
        },
        children: [(0, MV.jsx)(RV, {
          onScrolledToEnd: IV
        }), (0, MV.jsx)(fV.g, {
          className: "PublishingPolicyAgree",
          label: lV ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !lV,
          onLabelClick: () => {
            iV(!FV)
          },
          children: (0, MV.jsx)(fV.e, {
            checked: FV,
            setChecked: iV,
            disabled: !lV
          })
        })]
      })
    }

    function gV() {
      const {
        t: VV
      } = (0, lV.D)(), [GV, FV] = (0, kV.useState)(!1);
      return (0, MV.jsxs)(MV.Fragment, {
        children: [(0, MV.jsxs)(IV.W, {
          className: "PublishingPolicyLink",
          onClick: () => {
            FV(!0)
          },
          children: [(0, MV.jsx)(KV.e, {
            name: "shield-halved"
          }), " ", VV("worldBuilder:publishingPolicy")]
        }), GV && (0, MV.jsx)(yV.i, {
          close: () => {
            FV(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, MV.jsx)(RV, {})
        })]
      })
    }
  },
  8014: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => RV,
      c: () => eV,
      g: () => YV
    });
    FV(76);
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(481),
      fV = FV(7126),
      KV = FV(799),
      yV = FV(8022),
      IV = FV(5288),
      dV = FV(1897),
      XV = FV(1565),
      MV = FV(8036),
      LV = FV(1649),
      jV = FV(1444);

    function RV(VV) {
      let {
        icon: GV,
        title: FV,
        disabled: kV,
        children: lV
      } = VV;
      return (0, jV.jsxs)(LV.e, {
        level: 3,
        surface: "control",
        className: iV()("ManageCard", {
          ManageCardDisabled: kV
        }),
        children: [(0, jV.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, jV.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, jV.jsx)(dV.e, {
              name: GV
            })
          }), (0, jV.jsx)("div", {
            children: (0, jV.jsx)("h2", {
              className: "ManageCardTitle",
              children: FV
            })
          })]
        }), (0, jV.jsxs)("div", {
          className: "ManageCardBody",
          children: [lV, kV && (0, jV.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function eV(VV) {
      let {
        label: GV,
        caption: FV,
        problem: kV,
        children: iV
      } = VV;
      return (0, jV.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== GV && (0, jV.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: GV
        }), iV, kV && (0, jV.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: kV
        }), !kV && FV && (0, jV.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: FV
        })]
      })
    }

    function gV(VV) {
      let {
        label: GV,
        caption: FV,
        disabled: kV,
        children: lV
      } = VV;
      return (0, jV.jsxs)("div", {
        className: iV()("ManageField", {
          ManageFieldDisabled: kV
        }),
        children: [(0, jV.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, jV.jsx)("div", {
            className: "ManageFieldLabel",
            children: GV
          }), (0, jV.jsx)("div", {
            className: "ManageFieldCaption",
            children: FV
          })]
        }), (0, jV.jsx)("div", {
          className: "ManageFieldControl",
          children: lV
        })]
      })
    }

    function YV(VV) {
      var GV, FV;
      let {
        schematicData: kV,
        updateSchematicData: iV,
        publishFormEnabled: dV,
        formEnabled: LV
      } = VV;
      const {
        t: eV
      } = (0, XV.D)(), YV = !dV, wV = {
        tpRequests: {
          isEnabled: () => !kV.disableTpRequests,
          Um: VV => iV("disableTpRequests", !VV)
        },
        spawnProtection: {
          isEnabled: () => !kV.disableSpawnProtection,
          Um: VV => iV("disableSpawnProtection", !VV)
        },
        spawnReset: {
          isEnabled: () => !!kV.enableSpawnReset,
          Um: VV => iV("enableSpawnReset", VV)
        },
        smpMarketplace: {
          isEnabled: () => !!kV.enableSmpMarketplace,
          Um: VV => iV("enableSmpMarketplace", VV)
        },
        survivalGuns: {
          isEnabled: () => !!kV.enableSurvivalGuns,
          Um: VV => iV("enableSurvivalGuns", VV)
        },
        fallDamage: {
          isEnabled: () => !kV.disableFallDamage,
          Um: VV => iV("disableFallDamage", !VV)
        },
        dayNight: {
          isEnabled: () => !!kV.enableDayNight,
          Um: VV => iV("enableDayNight", VV)
        }
      };
      return (0, jV.jsxs)(jV.Fragment, {
        children: [!1 === kV.schematicContainsSpawnBlock && (0, jV.jsx)("div", {
          className: "ManageWarningBanner",
          children: eV("worldBuilder:mustContainSpawnBlock")
        }), (0, jV.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, jV.jsxs)(RV, {
            icon: "globe",
            title: eV("worldBuilder:worldRulesSection"),
            disabled: !LV,
            children: [(0, jV.jsx)(gV, {
              label: eV("classic:defaultGamemode"),
              caption: eV("classic:defaultGamemodeDescription"),
              disabled: YV,
              children: (0, jV.jsx)(IV.b, {
                controlClassName: "ManageDropdown",
                options: fV.A.map((VV => ({
                  value: VV,
                  label: lV.u[VV]
                }))),
                value: kV.defaultGamemode,
                onChange: VV => iV("defaultGamemode", VV.value)
              })
            }), (0, jV.jsx)(gV, {
              label: eV("classic:voidDeathHeight"),
              caption: eV("classic:voidDeathHeightDescription"),
              disabled: YV,
              children: (0, jV.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, jV.jsx)("input", {
                  type: "number",
                  max: KV.I,
                  value: null !== (GV = kV.voidDeathHeight) && void 0 !== GV ? GV : "",
                  onChange: VV => {
                    const GV = parseInt(VV.target.value);
                    iV("voidDeathHeight", GV)
                  }
                }), (0, jV.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: eV("worldBuilder:blocksUnit")
                })]
              })
            }), (0, jV.jsx)(gV, {
              label: eV("classic:worldBorder"),
              caption: eV("classic:worldBorderDescription"),
              disabled: YV,
              children: (0, jV.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, jV.jsx)("input", {
                  type: "number",
                  min: KV.O,
                  max: KV.J,
                  placeholder: eV("worldBuilder:noWorldBorderLimit"),
                  value: null !== (FV = kV.worldBorder) && void 0 !== FV ? FV : "",
                  onChange: VV => {
                    const GV = parseInt(VV.target.value);
                    iV("worldBorder", isNaN(GV) ? null : GV)
                  }
                }), (0, jV.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: eV("worldBuilder:blocksUnit")
                })]
              })
            }), (0, jV.jsx)(gV, {
              label: eV("classic:disableMobs"),
              caption: eV("classic:disableMobsDescription"),
              disabled: YV,
              children: (0, jV.jsx)(yV.k, {
                checked: kV.disableMobs,
                setChecked: VV => iV("disableMobs", VV),
                disabled: YV
              })
            })]
          }), (0, jV.jsxs)(RV, {
            icon: "user-group",
            title: eV("worldBuilder:playerAndLobbySection"),
            disabled: !LV,
            children: [(0, jV.jsx)(gV, {
              label: eV("classic:disableKeepInventory"),
              caption: eV("classic:disableKeepInventoryDescription"),
              disabled: YV,
              children: (0, jV.jsx)(yV.k, {
                checked: kV.disableKeepInventory,
                setChecked: VV => iV("disableKeepInventory", VV),
                disabled: YV
              })
            }), (0, jV.jsx)(gV, {
              label: eV("classic:persistInventory"),
              caption: eV("classic:persistInventoryDescription"),
              disabled: YV,
              children: (0, jV.jsx)(IV.b, {
                controlClassName: "ManageDropdown",
                options: fV.m.map((VV => ({
                  value: VV,
                  label: lV.f[VV]
                }))),
                value: kV.persistInventory,
                onChange: VV => iV("persistInventory", VV.value)
              })
            }), (0, jV.jsx)(gV, {
              label: eV("classic:persistWorld"),
              caption: eV("classic:persistWorldDescription"),
              disabled: YV,
              children: (0, jV.jsx)(yV.k, {
                checked: kV.persistWorld,
                setChecked: VV => iV("persistWorld", VV),
                disabled: YV
              })
            }), (0, jV.jsx)(gV, {
              label: eV("classic:disableLobbySpawn"),
              caption: eV("classic:disableLobbySpawnDescription"),
              disabled: YV,
              children: (0, jV.jsx)(yV.k, {
                checked: kV.disableLobbySpawn,
                setChecked: VV => iV("disableLobbySpawn", VV),
                disabled: YV
              })
            }), (0, jV.jsx)(gV, {
              label: eV("classic:hideLobbyCode"),
              caption: eV("classic:hideLobbyCodeDescription"),
              disabled: YV,
              children: (0, jV.jsx)(yV.k, {
                checked: kV.hideLobbyCode,
                setChecked: VV => iV("hideLobbyCode", VV),
                disabled: YV
              })
            })]
          })]
        }), (0, jV.jsx)(RV, {
          icon: "layer-group",
          title: eV("worldBuilder:pluginsSection"),
          disabled: !LV,
          children: (0, jV.jsx)(MV.e, {
            callbacks: wV,
            disabled: YV,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8007: (VV, GV, FV) => {
    FV.d(GV, {
      h: () => eG,
      c: () => RG,
      d: () => jG,
      j: () => gG
    });
    var kV = FV(76),
      iV = FV(1863),
      lV = FV(1979),
      fV = FV(2351),
      KV = FV(1565),
      yV = FV(1988),
      IV = FV(1878),
      dV = FV(1897),
      XV = FV(786),
      MV = FV(8014),
      LV = FV(8038),
      jV = FV(1414),
      RV = FV.n(jV),
      eV = FV(2119),
      gV = FV(2019),
      YV = FV(3024),
      wV = FV(1472),
      oV = FV(7988),
      OV = FV(8070),
      tV = FV(6816),
      qV = FV(1981),
      AV = FV(8068),
      TV = FV(8060),
      cV = FV(1683),
      pV = FV(2461),
      aV = FV(453),
      BV = FV(2279);
    const mV = 2048,
      DV = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      CV = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class UV extends Error {}
    class JV extends Error {}
    class EV extends Error {}
    var uV = FV(1444);
    const rV = 50,
      ZV = .3;

    function WV(VV, GV) {
      const FV = document.createElement("canvas"),
        {
          width: kV,
          height: iV
        } = function(VV, GV) {
          const FV = Math.min(1, mV / Math.max(VV, GV));
          return {
            width: Math.max(1, Math.round(VV * FV)),
            height: Math.max(1, Math.round(GV * FV))
          }
        }(VV.naturalWidth, VV.naturalHeight);
      FV.width = kV, FV.height = iV;
      const lV = FV.getContext("2d");
      if (!lV) throw new Error(`No 2d context for a ${kV}x${iV} canvas`);
      lV.imageSmoothingQuality = "high", lV.drawImage(VV, 0, 0, kV, iV);
      let fV = .92,
        KV = FV.toDataURL("image/jpeg", fV);
      for (; .75 * KV.length > GV && fV > .05;) fV -= .05, KV = FV.toDataURL("image/jpeg", fV);
      if (!KV.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${kV}x${iV} canvas`);
      return {
        dataUrl: KV,
        finalQuality: fV
      }
    }
    async function vV(VV) {
      const GV = await
      function(VV) {
        return new Promise(((GV, FV) => {
          const kV = new FileReader;
          kV.onload = () => GV(kV.result), kV.onerror = () => {
            var VV;
            return FV(null !== (VV = kV.error) && void 0 !== VV ? VV : new Error("Couldn't read the file"))
          }, kV.readAsDataURL(VV)
        }))
      }(VV), FV = await
      function(VV) {
        return new Promise(((GV, FV) => {
          const kV = new Image;
          kV.onload = () => GV(kV), kV.onerror = () => FV(new EV("Failed to load image")), kV.src = VV
        }))
      }(GV);
      if (0 === FV.naturalWidth || 0 === FV.naturalHeight) throw new EV(`Image has no size (${FV.naturalWidth}x${FV.naturalHeight})`);
      if (FV.naturalHeight > FV.naturalWidth) throw new UV;
      const kV = 1024 * rV,
        {
          dataUrl: iV,
          finalQuality: lV
        } = WV(FV, kV);
      if (Math.ceil(.75 * iV.length) > kV) throw new JV;
      return {
        base64Jpg: iV,
        heavilyCompressed: lV < ZV
      }
    }

    function SV(VV) {
      var GV;
      let {
        schematicId: FV,
        hasReadUploadPolicy: iV,
        onPolicyValidationError: yV,
        onThumbnailReady: IV
      } = VV;
      const {
        t: MV
      } = (0, KV.D)(), [LV, jV] = (0, kV.useState)(null), [eV, gV] = (0, kV.useState)(""), [YV, wV] = (0, kV.useState)(""), [oV, qV] = (0, kV.useState)(!0), [AV, TV] = (0, kV.useState)(!1), cV = (0, kV.useRef)(!1), [mV, rV] = (0, kV.useState)(null), [ZV, WV] = (0, kV.useState)(!1), [SV, PV] = (0, kV.useState)(!1), HV = (0, kV.useRef)(0), nV = VV => (rV(null), WV(!1), jV(null), gV(VV), ++HV.current), {
        getRootProps: xV,
        getInputProps: sV,
        isDragActive: NV
      } = (0, OV.c)({
        accept: {
          "image/*": DV
        },
        multiple: !1,
        onDropRejected: VV => {
          VV.some((VV => VV.errors.some((VV => "file-invalid-type" === VV.code)))) && (nV(""), rV(MV("feedback:fileTypeImages")))
        },
        onDrop: async VV => {
          if (0 === VV.length) return;
          const GV = VV[0],
            FV = nV(GV.name);
          try {
            const VV = await vV(GV);
            if (FV !== HV.current) return;
            jV(VV), WV(VV.heavilyCompressed)
          } catch (kV) {
            if (FV !== HV.current) return;
            const VV = function(VV, GV) {
              if (VV instanceof UV) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (VV instanceof JV) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (VV instanceof EV) {
                const VV = GV.name.toLowerCase();
                return CV.has(GV.type) || DV.some((GV => VV.endsWith(GV))) ? {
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
            }(kV, GV);
            null !== VV.reportCode && (0, pV.reportClientError)("uncaught", kV, VV.reportCode), rV(MV(VV.key, VV.params))
          }
        },
        useFsAccessApi: !1
      }), zV = eV.length <= 30 ? eV : `${eV.slice(0,27)}...`, bV = null !== (GV = null === LV || void 0 === LV ? void 0 : LV.base64Jpg) && void 0 !== GV ? GV : null, hV = YV.trim(), QV = hV.length >= XV.i && hV.length <= XV.e, VG = SV && !LV && !mV, GG = SV && !QV;
      return (0, uV.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, uV.jsxs)("div", {
          ...xV({
            className: RV()("ThumbnailUploadDropzone", {
              ActiveDrag: NV,
              ValidationError: VG
            })
          }),
          children: [(0, uV.jsx)("input", {
            ...sV()
          }), !NV && bV ? (0, uV.jsxs)(uV.Fragment, {
            children: [(0, uV.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, uV.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, uV.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, uV.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, uV.jsx)("img", {
                    src: bV,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, uV.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, uV.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, uV.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, uV.jsx)("img", {
                    src: bV,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, uV.jsxs)("div", {
              children: [(0, uV.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: zV
              }), (0, uV.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: MV("thumbnail:preview")
              })]
            })]
          }) : (0, uV.jsxs)(uV.Fragment, {
            children: [(0, uV.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, uV.jsx)(dV.e, {
                name: "image"
              })
            }), (0, uV.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: MV("thumbnail:dragImageHere")
            })]
          })]
        }), VG && (0, uV.jsx)("div", {
          className: "ThumbnailUploadError",
          children: MV("thumbnail:imageRequired")
        }), (0, uV.jsx)(fV.c, {
          className: RV()("ThumbnailUploadNameInput", {
            ValidationError: GG
          }),
          placeholderText: MV("thumbnail:thumbnailName"),
          defaultValue: YV,
          onValueChange: VV => {
            wV(VV)
          },
          maxLength: XV.e
        }), GG && (0, uV.jsx)("div", {
          className: "ThumbnailUploadError",
          children: MV("thumbnail:nameRequired", {
            min: XV.i,
            max: XV.e
          })
        }), (0, uV.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, uV.jsx)(tV.e, {
            checked: oV,
            onChange: VV => {
              qV(VV.target.checked)
            }
          }), MV("thumbnail:setAsThumbnailOnceApproved")]
        }), ZV && (0, uV.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: MV("thumbnail:heavyCompressionWarning")
        }), mV && (0, uV.jsx)("div", {
          className: "ThumbnailUploadError",
          children: mV
        }), (0, uV.jsx)(lV.h, {
          disabled: AV,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (PV(!0), !cV.current && LV && QV && iV) {
              cV.current = !0, TV(!0), rV(null);
              try {
                await IV(LV.base64Jpg, hV, oV ? FV : null)
              } catch (VV) {
                const GV = function(VV) {
                  var GV;
                  if (VV instanceof aV.e && VV.errorMessageForUser) return {
                    key: VV.errorMessageForUser,
                    params: null !== (GV = VV.errorMessageTranslationParams) && void 0 !== GV ? GV : void 0,
                    reportCode: null
                  };
                  const FV = `thumbnail_upload_${(0,BV.k)(VV)}`;
                  return VV instanceof aV.e && 429 === VV.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: FV
                  } : (0, BV.d)(VV) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: FV
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: FV
                  }
                }(VV);
                null !== GV.reportCode && (0, pV.reportClientError)("uncaught", VV, GV.reportCode), rV(MV(GV.key, GV.params))
              } finally {
                cV.current = !1, TV(!1)
              }
            } else iV || yV()
          },
          children: MV(AV ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const PV = 2e3;

    function HV(VV) {
      let {
        schematicId: GV,
        ownedThumbnailCount: FV,
        onClose: iV,
        onThumbnailReady: lV
      } = VV;
      const {
        t: fV
      } = (0, KV.D)(), {
        userContext: IV
      } = (0, wV.e)(), [MV, LV] = (0, kV.useState)(!1), [jV, eV] = (0, kV.useState)(!1), [gV, YV] = (0, kV.useState)(!1), oV = (0, kV.useRef)(), {
        loading: OV,
        eligibility: pV
      } = (0, AV.d)(), aV = (0, AV.g)();
      (0, kV.useEffect)((() => () => {
        clearTimeout(oV.current)
      }), []);
      const BV = [];
      IV.isLoggedIn() || BV.push(fV("thumbnail:mustBeLoggedInToUpload")), FV >= XV.U && BV.push(fV("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: XV.U
      }));
      const mV = null === pV || void 0 === pV ? void 0 : pV.thumbnailUploadWait;
      if (mV && BV.push(aV("accountAge" === mV.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", mV.until)), !MV && BV.length > 0) return (0, uV.jsxs)(uV.Fragment, {
        children: [(0, uV.jsx)(cV.d, {
          role: "heading",
          "aria-level": 1,
          children: fV("thumbnail:cannotUploadThumbnail")
        }), (0, uV.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: BV.map((VV => (0, uV.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, uV.jsx)(dV.e, {
              name: "triangle-exclamation"
            }), (0, uV.jsx)("span", {
              children: VV
            })]
          }, VV)))
        })]
      });
      if (OV) return (0, uV.jsxs)(uV.Fragment, {
        children: [(0, uV.jsx)(cV.d, {
          role: "heading",
          "aria-level": 1,
          children: fV("thumbnail:uploadThumbnail")
        }), (0, uV.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, uV.jsx)(yV.c, {})
        })]
      });
      return (0, uV.jsxs)(uV.Fragment, {
        children: [(0, uV.jsx)(cV.d, {
          role: "heading",
          "aria-level": 1,
          children: fV("thumbnail:uploadThumbnail")
        }), (0, uV.jsxs)("div", {
          className: RV()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: MV
          }),
          children: [MV && (0, uV.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, uV.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, uV.jsx)(dV.e, {
                name: "check"
              }), (0, uV.jsx)(qV.c, {})]
            }), (0, uV.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: fV("thumbnail:thumbnailUploaded")
            })]
          }), (0, uV.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, uV.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, uV.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: fV("thumbnail:chooseImage", {
                  maxSizeKb: rV
                })
              }), (0, uV.jsx)(SV, {
                schematicId: GV,
                hasReadUploadPolicy: jV,
                onPolicyValidationError: () => {
                  YV(!0)
                },
                onThumbnailReady: async (VV, GV, FV) => {
                  await lV(VV, GV, FV), LV(!0), oV.current = setTimeout(iV, PV)
                }
              })]
            }), (0, uV.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, uV.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: fV("thumbnail:uploadPolicy")
              }), (0, uV.jsx)(TV.c, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, uV.jsxs)("label", {
                className: RV()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: gV && !jV
                }),
                children: [(0, uV.jsx)(tV.e, {
                  checked: jV,
                  onChange: VV => {
                    eV(VV.target.checked)
                  }
                }), fV("thumbnail:agreeToUploadPolicy")]
              }), gV && !jV && (0, uV.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: fV("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var nV = FV(1649);

    function xV(VV) {
      let {
        imageUrl: GV,
        thumbnailName: FV,
        onClose: kV
      } = VV;
      const {
        t: iV
      } = (0, KV.D)();
      return (0, uV.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, uV.jsx)(cV.d, {
          children: iV("thumbnail:deleteThumbnail")
        }), (0, uV.jsxs)(nV.e, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== GV && (0, uV.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: GV,
            alt: FV
          }), (0, uV.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: FV
          })]
        }), (0, uV.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: iV("thumbnail:deleteThumbnailConfirmation")
        }), (0, uV.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, uV.jsxs)(lV.N, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => kV(!0),
            children: [(0, uV.jsx)(dV.e, {
              name: "trash-can"
            }), " ", iV("general:delete")]
          }), (0, uV.jsx)(lV.e, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => kV(!1),
            children: iV("general:cancel")
          })]
        })]
      })
    }
    var sV = FV(162);
    const NV = ["thumbnail:policyFollowGuidelines"],
      zV = {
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
          policyRows: NV,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: NV,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: NV,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function bV(VV) {
      let {
        rejectedThumbnails: GV,
        isAcknowledging: FV,
        onAcknowledge: kV
      } = VV;
      const {
        t: iV
      } = (0, KV.D)();
      return (0, uV.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, uV.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: iV("thumbnail:rejectedByModerators")
        }), GV.map((VV => (0, uV.jsx)(hV, {
          rejected: VV
        }, VV.thumbnail.id))), (0, uV.jsx)(lV.h, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: kV,
          disabled: FV,
          children: FV ? (0, uV.jsx)(yV.c, {}) : iV("thumbnail:gotIt")
        })]
      })
    }

    function hV(VV) {
      var GV;
      let {
        rejected: {
          thumbnail: FV,
          rejection: kV
        }
      } = VV;
      const {
        t: iV
      } = (0, KV.D)(), lV = null !== (GV = (0, sV.d)(zV, kV.policyId)) && void 0 !== GV ? GV : zV["custom-game-bad-thumbnail"], fV = new Date(kV.at).toLocaleDateString();
      return (0, uV.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, uV.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== FV.preview && (0, uV.jsx)("img", {
            src: FV.preview,
            alt: FV.name
          }), null === FV.preview && (0, uV.jsx)(dV.e, {
            name: "image-slash"
          })]
        }), (0, uV.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, uV.jsx)("div", {
            className: "RejectedThumbnailName",
            children: FV.name
          }), (0, uV.jsx)("div", {
            children: null !== kV.gameName ? iV("thumbnail:rejectedGameAndDate", {
              game: kV.gameName,
              date: fV
            }) : fV
          }), null !== kV.reason && (0, uV.jsx)("div", {
            children: iV("creatorModeration:moderatorNote", {
              reason: kV.reason
            })
          }), lV.policyRows.length > 0 && (0, uV.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: lV.policyRows.map((VV => (0, uV.jsxs)("li", {
              children: [(0, uV.jsx)(dV.e, {
                name: "x"
              }), (0, uV.jsx)("span", {
                children: iV(VV)
              })]
            }, VV)))
          }), (0, uV.jsxs)("div", {
            children: [null !== lV.example && null === kV.reason && `${iV(lV.example)} `, iV(lV.fix)]
          })]
        })]
      })
    }
    var QV = FV(1572);

    function VG(VV) {
      return null !== VV.preview ? VV.preview : VV.approved ? `${QV.clientSideServerUrls.s3Url}/${(0,eV.e)(VV.id)}` : null
    }

    function GG(VV) {
      return null !== VV.pendingKey ? {
        pendingKey: VV.pendingKey
      } : {
        thumbnailId: VV.id
      }
    }

    function FG(VV) {
      var GV, FV;
      let {
        schematicData: fV,
        updateSchematicData: IV,
        publishFormEnabled: XV,
        onClose: MV
      } = VV;
      const {
        t: LV
      } = (0, KV.D)(), {
        userContext: jV,
        isUserContextUpdating: eV
      } = (0, wV.e)(), OV = (0, YV.d)(), [tV, qV] = (0, kV.useState)([]), [AV, TV] = (0, kV.useState)([]), [cV, pV] = (0, kV.useState)(!0), [aV, BV] = (0, kV.useState)(!1), [mV, DV] = (0, kV.useState)(null !== (GV = fV.customThumbnailId) && void 0 !== GV ? GV : null), [CV, UV] = (0, kV.useState)(null), JV = (0, kV.useRef)(null !== (FV = fV.customThumbnailId) && void 0 !== FV ? FV : null), EV = (0, kV.useRef)(0), rV = (0, kV.useRef)(null), ZV = (0, kV.useRef)(null), WV = (0, kV.useRef)(null), vV = (0, kV.useRef)(!1);

      function SV(VV, GV) {
        WV.current && (clearTimeout(WV.current), WV.current = null), UV(VV), null !== VV && GV && (WV.current = setTimeout((() => {
          UV(null), WV.current = null
        }), 5e3))
      }(0, kV.useEffect)((() => () => {
        clearTimeout(ZV.current), clearTimeout(WV.current)
      }), []);
      const PV = (0, kV.useCallback)((() => {
        pV(!0), gV.e.getOwnedThumbnails(jV).then((VV => {
          const GV = [],
            FV = [];
          for (const kV of VV.thumbnails) kV.rejection ? GV.push({
            thumbnail: kV,
            rejection: kV.rejection
          }) : FV.push(kV);
          GV.sort(((VV, GV) => GV.rejection.at - VV.rejection.at)), FV.sort(((VV, GV) => {
            const FV = VV.approved ? 1 : 0,
              kV = (GV.approved ? 1 : 0) - FV;
            return 0 !== kV ? kV : GV.lastUpdatedAt - VV.lastUpdatedAt
          })), TV(GV), qV(FV)
        })).catch((VV => {
          console.error("Failed to fetch thumbnails:", VV)
        })).finally((() => {
          pV(!1)
        }))
      }), [jV]);
      async function sV(VV, GV, FV) {
        return gV.e.uploadSchematicThumbnail(jV, VV, GV, FV).then((() => {
          SV({
            text: LV("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), PV()
        }))
      }

      function NV() {
        EV.current = Date.now(), ZV.current = null;
        const VV = rV.current;
        rV.current = null, SV({
          text: LV("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), gV.e.setSchematicThumbnail(jV, fV.schematicId, VV).then((() => {
          OV.current && (SV({
            text: LV("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), JV.current = VV, IV("customThumbnailId", VV), IV("customThumbnailBlurhash", void 0), IV("customThumbnailVariants", void 0))
        })).catch((VV => {
          OV.current && (SV({
            text: VV.errorMessageForUser ? LV(VV.errorMessageForUser, VV.errorMessageTranslationParams) : LV("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), DV(JV.current))
        }))
      }

      function zV(VV) {
        DV(VV), rV.current = VV;
        const GV = Date.now() - EV.current;
        GV >= 1e3 ? NV() : (SV({
          text: LV("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), ZV.current || (ZV.current = setTimeout((() => {
          NV()
        }), 1e3 - GV)))
      }
      return (0, kV.useEffect)((() => {
        !1 === eV && PV()
      }), [eV, PV]), (0, uV.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, uV.jsxs)("div", {
          className: "SectionTitle",
          children: [LV("thumbnail:gameThumbnail"), CV && (0, uV.jsx)("span", {
            className: RV()("ThumbnailActionMsg", `ThumbnailActionMsg--${CV.type}`),
            children: CV.text
          })]
        }), (0, uV.jsxs)(nV.e, {
          level: 2,
          className: "SectionBody",
          children: [AV.length > 0 && (0, uV.jsx)(bV, {
            rejectedThumbnails: AV,
            isAcknowledging: aV,
            onAcknowledge: async function() {
              BV(!0);
              const VV = await Promise.allSettled(AV.map((VV => {
                let {
                  thumbnail: GV
                } = VV;
                return gV.e.deleteSchematicThumbnail(jV, GG(GV))
              })));
              if (!OV.current) return;
              BV(!1);
              const GV = VV.filter((VV => "rejected" === VV.status));
              GV.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", GV), SV({
                text: LV("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), PV()
            }
          }), (0, uV.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, uV.jsxs)(nV.e, {
              level: 3,
              surface: "raised",
              className: RV()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === mV
              }),
              onClick: () => zV(null),
              children: [(0, uV.jsx)(oV.d, {
                game: {
                  schematicId: fV.schematicId,
                  imageBlurhash: fV.imageBlurhash
                }
              }), (0, uV.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: LV("general:default")
              })]
            }), cV && (0, uV.jsx)(yV.c, {}), tV.map((VV => {
              var GV;
              const FV = VG(VV);
              return (0, uV.jsxs)(nV.e, {
                level: 3,
                surface: "raised",
                className: RV()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: VV.approved && mV === VV.id,
                  ThumbnailGridItemPending: !VV.approved
                }),
                onClick: () => {
                  VV.approved && zV(VV.id)
                },
                children: [null !== FV && (0, uV.jsx)("img", {
                  src: FV,
                  alt: VV.name
                }), (0, uV.jsx)(lV.N, {
                  className: "ThumbnailDeleteButton",
                  onClick: GV => async function(VV, GV) {
                    VV.stopPropagation();
                    const FV = await iV.NotificationProvider.showCustomPopup({
                        body: VV => (0, uV.jsx)(xV, {
                          imageUrl: VG(GV),
                          thumbnailName: GV.name,
                          onClose: GV => {
                            GV && (vV.current = !0), VV()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: MV
                      }).getResult(),
                      kV = vV.current;
                    vV.current = !1, kV && !0 === FV && (OV.current && SV({
                      text: LV("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), gV.e.deleteSchematicThumbnail(jV, GG(GV)).then((() => {
                      OV.current && (SV({
                        text: LV("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== GV.id && JV.current === GV.id && zV(null), PV())
                    })).catch((VV => {
                      OV.current && SV({
                        text: VV.errorMessageForUser ? LV(VV.errorMessageForUser, VV.errorMessageTranslationParams) : LV("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(GV, VV),
                  children: (0, uV.jsx)(dV.e, {
                    name: "trash-can"
                  })
                }), VV.approved && (0, uV.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: VV.name
                }), !VV.approved && (0, uV.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, uV.jsx)(dV.e, {
                    name: "hourglass-clock"
                  })
                }), !VV.approved && (0, uV.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [VV.name, (0, uV.jsx)("br", {}), LV("thumbnail:pendingApproval")]
                })]
              }, null !== (GV = VV.id) && void 0 !== GV ? GV : VV.pendingKey)
            })), (0, uV.jsxs)("div", {
              className: RV()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !XV
              }),
              onClick: () => {
                XV && function(VV) {
                  let {
                    schematicId: GV,
                    ownedThumbnailCount: FV,
                    onThumbnailReady: kV,
                    onClose: lV
                  } = VV;
                  iV.NotificationProvider.showCustomPopup({
                    body: VV => (0, uV.jsx)(HV, {
                      schematicId: GV,
                      ownedThumbnailCount: FV,
                      onClose: VV,
                      onThumbnailReady: kV
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: lV,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: fV.schematicId,
                  ownedThumbnailCount: tV.length,
                  onThumbnailReady: sV,
                  onClose: MV
                })
              },
              children: [(0, uV.jsx)(dV.e, {
                name: "plus"
              }), (0, uV.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: LV("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var kG = FV(3054),
      iG = FV(8101),
      lG = FV(8107),
      fG = FV(8111);

    function KG(VV) {
      let {
        schematicData: GV,
        setTexturePack: FV,
        initializeTexturePack: iV,
        publishFormEnabled: lV
      } = VV;
      const {
        t: fV
      } = (0, KV.D)(), [yV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(null), [MV, LV] = (0, kV.useState)(!1), jV = (0, YV.d)(), eV = lV && !MV, gV = GV.customTexturePackKey;

      function wV(VV) {
        var GV;
        IV(VV.metaData.id), XV(null !== (GV = VV.metaData.fromFolderName) && void 0 !== GV ? GV : null), (VV.metaData.id !== kG.r.CUSTOM || VV.metaData.fromFolderName) && FV(VV)
      }
      return (0, kV.useEffect)((() => {
        gV && (LV(!0), (0, iG.b)(gV).then((VV => {
          var GV;
          jV.current && (VV ? (IV(VV.metaData.id), XV(null !== (GV = VV.metaData.fromFolderName) && void 0 !== GV ? GV : null), iV(VV)) : console.error(`No texture pack at ${gV}`))
        })).catch((VV => {
          console.error("Error fetching texture pack: ", VV)
        })).finally((() => {
          LV(!1)
        })))
      }), [gV, iV, jV]), (0, uV.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, uV.jsx)("div", {
          className: "SectionTitle",
          children: fV("customTexturePack:customTexturePack")
        }), (0, uV.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, uV.jsx)(nV.e, {
            level: 3,
            className: RV()("TexturePack", {
              Selected: null === yV && !MV,
              Disabled: !eV
            }),
            onClick: () => {
              eV && (IV(null), FV(null), XV(null))
            },
            children: (0, uV.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(kG.r).map((VV => (0, uV.jsx)(lG.d, {
            id: VV,
            isSelected: VV === yV,
            setSelected: wV,
            disabled: !eV
          }, VV)))]
        }), yV === kG.r.CUSTOM && (0, uV.jsx)(fG.c, {
          folderName: dV,
          onTexturePackUpdated: wV,
          disabled: !eV,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var yG = FV(8145),
      IG = FV(481),
      dG = FV(8022),
      XG = FV(5288);

    function MG(VV) {
      var GV;
      let {
        gameCategory: FV,
        setGameCategory: kV,
        disabled: iV
      } = VV;
      const fV = null !== (GV = (0, IG.Db)(FV)) && void 0 !== GV ? GV : "other";
      return (0, uV.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, uV.jsx)(dG.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: iV,
          children: (0, uV.jsx)(XG.b, {
            options: IG.lb.map((VV => ({
              value: VV,
              label: IG.jb[VV]
            }))),
            value: fV,
            onChange: VV => {
              VV.value !== fV && kV(IG.bb[VV.value][0])
            }
          })
        }), (0, uV.jsx)(dG.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: iV,
          children: (0, uV.jsx)(nV.e, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: IG.bb[fV].map((VV => (0, uV.jsx)(lV.W, {
              active: VV === FV,
              onClick: () => {
                kV(VV)
              },
              children: (0, IG.zb)(VV)
            }, VV)))
          })
        })]
      })
    }
    var LG = FV(8045);

    function jG(VV) {
      let {
        editor: GV,
        onClose: FV
      } = VV;
      const {
        t: kV
      } = (0, KV.D)(), {
        schematicData: iV,
        updateSchematicData: lV,
        publishFormEnabled: yV,
        formEnabled: IV
      } = GV;
      return (0, uV.jsxs)(uV.Fragment, {
        children: [(0, uV.jsxs)(MV.b, {
          icon: "pen-to-square",
          title: kV("worldBuilder:basicsSection"),
          disabled: !IV,
          children: [(0, uV.jsx)(MV.c, {
            label: kV("general:name"),
            caption: kV("worldBuilder:schematicNameTagsHint"),
            children: (0, uV.jsx)(fV.c, {
              className: "SchematicPageName",
              defaultValue: iV.name,
              onValueChange: VV => lV("name", VV),
              placeholderText: kV("worldBuilder:schematicNamePlaceholder"),
              maxLength: XV.eb
            })
          }), (0, uV.jsx)(MV.c, {
            label: kV("general:description"),
            children: (0, uV.jsx)(fV.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: iV.description,
              onValueChange: VV => lV("description", VV),
              placeholderText: kV("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: XV.db
            })
          }), (0, uV.jsx)(MG, {
            gameCategory: iV.gameCategory,
            setGameCategory: VV => lV("gameCategory", VV),
            disabled: !yV
          }), !0 === iV.gamePublished && (0, uV.jsx)(FG, {
            schematicData: iV,
            updateSchematicData: lV,
            publishFormEnabled: yV,
            onClose: function() {
              null === FV || void 0 === FV || FV()
            }
          }), (0, uV.jsx)(LG.f, {})]
        }), (0, uV.jsx)(MV.g, {
          schematicData: iV,
          updateSchematicData: lV,
          publishFormEnabled: yV,
          formEnabled: IV
        }), !0 === iV.gamePublished && (0, uV.jsx)(MV.b, {
          icon: "palette",
          title: kV("worldBuilder:texturePackSection"),
          disabled: !IV,
          children: (0, uV.jsx)(KG, {
            schematicData: iV,
            setTexturePack: GV.setTexturePack,
            initializeTexturePack: GV.initializeTexturePack,
            publishFormEnabled: yV
          })
        })]
      })
    }

    function RG(VV) {
      let {
        editor: GV
      } = VV;
      const {
        t: FV
      } = (0, KV.D)(), {
        schematicData: kV,
        formEnabled: iV,
        hasUnsavedChanges: fV,
        publishSuspendedUntil: XV
      } = GV, MV = (0, AV.i)(), LV = !0 === kV.gamePublished ? XV : null, jV = iV && fV && null === LV;
      return (0, uV.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== LV && (0, uV.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: MV(LV)
        }), iV && fV && null === LV && (0, uV.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, uV.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), FV("worldBuilder:unsavedChanges")]
        }), (0, uV.jsx)(IV.i, {
          tooltipInner: (0, uV.jsx)("div", {
            className: "SaveButtonTooltip",
            children: FV(iV && !fV ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, uV.jsxs)(lV.d, {
            className: "SaveChangesButton",
            onClick: () => GV.saveSchematic(kV.gamePublished),
            disabled: !jV,
            children: [(0, uV.jsxs)("span", {
              className: iV ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, uV.jsx)(dV.e, {
                name: "wrench"
              }), " ", FV("worldBuilder:saveChanges")]
            }), !iV && (0, uV.jsx)(yV.c, {})]
          })
        })]
      })
    }

    function eG(VV) {
      let {
        schematic: GV,
        onSchematicUpdate: FV,
        onClose: iV,
        inSourceWorld: fV,
        presetGameCategory: yV
      } = VV;
      const {
        t: IV
      } = (0, KV.D)();

      function dV() {
        null === iV || void 0 === iV || iV()
      }
      const XV = (0, yG.b)(GV, {
        onNavigateAway: dV,
        inSourceWorld: fV,
        presetGameCategory: yV
      });
      return (0, kV.useEffect)((() => {
        null === FV || void 0 === FV || FV(XV.schematicData)
      }), [XV.schematicData, FV]), (0, uV.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, uV.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, uV.jsx)(lV.c, {
            onClick: dV,
            children: IV("worldBuilder:back")
          }), (0, uV.jsx)(MV.b, {
            icon: "rocket-launch",
            title: IV("worldBuilder:actionsSection"),
            disabled: !XV.formEnabled,
            children: (0, uV.jsx)(LV.d, {
              editor: XV
            })
          }), (0, uV.jsx)(jG, {
            editor: XV,
            onClose: dV
          })]
        }), (0, uV.jsx)(RG, {
          editor: XV
        })]
      })
    }

    function gG(VV) {
      let {
        schematic: GV,
        onSchematicUpdate: FV,
        onClose: kV,
        inSourceWorld: lV,
        presetGameCategory: fV
      } = VV;
      iV.NotificationProvider.showCustomPopup({
        body: VV => (0, uV.jsx)(eG, {
          schematic: GV,
          onSchematicUpdate: FV,
          onClose: VV,
          inSourceWorld: lV,
          presetGameCategory: fV
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kV,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8038: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => RV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(1565),
      KV = FV(1897),
      yV = FV(1979),
      IV = FV(1878),
      dV = FV(1988),
      XV = FV(8045),
      MV = FV(1870),
      LV = FV(8068),
      jV = FV(1444);

    function RV(VV) {
      let {
        editor: GV,
        className: FV,
        publishRefusal: iV = null
      } = VV;
      const {
        t: RV
      } = (0, fV.D)(), {
        schematicData: eV,
        formEnabled: gV,
        publishFormEnabled: YV,
        publishSuspendedUntil: wV
      } = GV, oV = !gV || !YV, OV = (0, LV.i)(), [tV, qV] = (0, kV.useState)(!1), AV = () => {
        qV(!1)
      };
      return (0, jV.jsxs)("div", {
        className: lV()("PublishButtonContainer", FV),
        children: [GV.canEditSourceWorld && (0, jV.jsxs)(yV.d, {
          onClick: GV.editSourceWorld,
          disabled: !gV,
          children: [(0, jV.jsx)(KV.e, {
            name: "edit"
          }), " ", RV("worldBuilder:editSourceWorld")]
        }), !eV.gamePublished && (0, jV.jsx)(IV.i, {
          tooltipInner: (0, jV.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== iV && void 0 !== iV ? iV : RV("worldBuilder:publishAsGameDescription")
          }),
          children: (0, jV.jsxs)(yV.h, {
            onClick: () => {
              if (!0 !== eV.isStarterAutoExport) return GV.saveSchematic(!0);
              qV(!0)
            },
            disabled: oV || null !== iV || null !== wV,
            children: [(0, jV.jsx)(KV.e, {
              name: "rocket-launch"
            }), " ", RV("worldBuilder:publishAsGame"), " ", (0, jV.jsx)(KV.e, {
              name: "info-circle"
            })]
          })
        }), !0 === eV.gamePublished && (0, jV.jsxs)(jV.Fragment, {
          children: [(0, jV.jsx)(IV.i, {
            tooltipInner: (0, jV.jsx)("div", {
              className: "PublishButtonTooltip",
              children: RV("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, jV.jsxs)(yV.N, {
              onClick: GV.unpublishSchematic,
              disabled: oV,
              children: [(0, jV.jsx)(KV.e, {
                name: "rocket-launch"
              }), " ", RV("worldBuilder:unpublishAsGame"), " ", (0, jV.jsx)(KV.e, {
                name: "info-circle"
              })]
            })
          }), (0, jV.jsxs)(yV.d, {
            onClick: GV.playGame,
            disabled: oV,
            children: [(0, jV.jsx)(KV.e, {
              name: "joystick"
            }), " ", RV("general:playGame")]
          })]
        }), !gV && (0, jV.jsx)(dV.c, {
          loaderType: "Secondary"
        }), !eV.gamePublished && null !== wV && (0, jV.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: OV(wV)
        }), GV.askingPublishingPolicy && (0, jV.jsx)(XV.c, {
          onAnswer: GV.answerPublishingPolicy
        }), tV && (0, jV.jsx)(MV.i, {
          close: AV,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: AV
          }
        })]
      })
    }
  },
  8101: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      c: () => lV
    });
    var kV = FV(1572),
      iV = FV(2019);
    async function lV(VV, GV) {
      try {
        return await iV.e.getGame(VV, GV, !0)
      } catch (FV) {
        if ((0, iV.f)(FV)) throw FV;
        return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
      }
    }
    async function fV(VV) {
      const GV = await fetch(`${kV.clientSideServerUrls.s3Url}/${VV}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === GV.status || 403 === GV.status) return null;
      if (!GV.ok) throw new Error(`Failed to download the texture pack (${GV.status})`);
      return await GV.json()
    }
  },
  8068: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      g: () => yV,
      i: () => IV
    });
    var kV = FV(76),
      iV = FV(2019),
      lV = FV(1565),
      fV = FV(1472);

    function KV() {
      let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: GV
      } = (0, fV.e)(), [FV, lV] = (0, kV.useState)((() => ({
        loading: VV && GV.isLoggedIn(),
        eligibility: null
      })));
      if ((0, kV.useEffect)((() => {
          if (!VV || !GV.isLoggedIn()) return void lV({
            loading: !1,
            eligibility: null
          });
          let FV = !1;
          return iV.e.getCreatorEligibility(GV).then((VV => {
            FV || lV({
              loading: !1,
              eligibility: VV
            })
          })).catch((VV => {
            console.warn("Failed to load creator eligibility", VV), FV || lV({
              loading: !1,
              eligibility: null
            })
          })), () => {
            FV = !0
          }
        }), [GV, VV]), null === FV.eligibility) return FV;
      const KV = Date.now(),
        {
          thumbnailUploadWait: yV,
          publishSuspendedUntil: IV
        } = FV.eligibility;
      return {
        loading: FV.loading,
        eligibility: {
          thumbnailUploadWait: null !== yV && yV.until > KV ? yV : null,
          publishSuspendedUntil: null !== IV && IV > KV ? IV : null
        }
      }
    }

    function yV() {
      const {
        t: VV,
        selectedLanguage: GV
      } = (0, lV.D)();
      return (FV, kV) => VV(FV, {
        date: (0, lV.i)(GV.code, FV, kV, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function IV() {
      const {
        t: VV,
        selectedLanguage: GV
      } = (0, lV.D)();
      return FV => {
        const kV = "worldBuilder:publishSuspended";
        return VV(kV, {
          date: (0, lV.i)(GV.code, kV, FV, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8145: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => wV
    });
    var kV = FV(76),
      iV = FV(138),
      lV = FV(167),
      fV = FV(453),
      KV = FV(3983),
      yV = FV(2076),
      IV = FV(21),
      dV = FV(2645),
      XV = FV(2019),
      MV = FV(3108),
      LV = FV(1863),
      jV = FV(2235),
      RV = FV(1472),
      eV = FV(2043),
      gV = FV(8068);

    function YV(VV, GV) {
      return {
        schematicId: VV.schematicId,
        name: VV.name,
        description: VV.description,
        gamePublished: GV,
        gameCategory: VV.gameCategory,
        defaultGamemode: VV.defaultGamemode,
        voidDeathHeight: VV.voidDeathHeight,
        disableKeepInventory: VV.disableKeepInventory,
        disableTpRequests: VV.disableTpRequests,
        disableLobbySpawn: VV.disableLobbySpawn,
        disableMobs: VV.disableMobs,
        disableSpawnProtection: VV.disableSpawnProtection,
        disableFallDamage: VV.disableFallDamage,
        worldBorder: VV.worldBorder,
        hideLobbyCode: VV.hideLobbyCode,
        enableSmpMarketplace: VV.enableSmpMarketplace,
        enableSurvivalGuns: VV.enableSurvivalGuns,
        enableSpawnReset: VV.enableSpawnReset,
        enableDayNight: VV.enableDayNight,
        persistWorld: VV.persistWorld,
        persistInventory: VV.persistInventory
      }
    }

    function wV(VV) {
      var GV, FV;
      let {
        onNavigateAway: wV,
        inSourceWorld: oV = !1,
        canManage: OV = !0,
        presetGameCategory: tV = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: qV
      } = (0, RV.e)(), AV = (0, eV.useNavigatePreserveSearch)(), [TV, cV] = (0, kV.useState)({
        ...VV,
        gameCategory: null !== tV && void 0 !== tV ? tV : VV.gameCategory
      }), [pV, aV] = (0, kV.useState)("Enter"), [BV, mV] = (0, kV.useState)(void 0), [DV, CV] = (0, kV.useState)(!1), UV = (0, kV.useRef)(YV(VV, VV.gamePublished)), JV = (0, kV.useRef)(void 0), EV = "Enter" === pV, uV = null !== (GV = null === (FV = (0, gV.d)(OV).eligibility) || void 0 === FV ? void 0 : FV.publishSuspendedUntil) && void 0 !== GV ? GV : null, rV = qV.playerHasRank("developer") || qV.playerHasRank("admin") || "Enter" === pV && !1 !== TV.schematicContainsSpawnBlock, ZV = void 0 !== BV && BV !== JV.current || JSON.stringify(YV(TV, TV.gamePublished)) !== JSON.stringify(UV.current);

      function WV(VV, GV) {
        cV((FV => ({
          ...FV,
          [VV]: GV
        })))
      }
      const vV = (0, kV.useCallback)((VV => {
        JV.current = VV, mV(VV)
      }), []);

      function SV() {
        return (0, yV.x)((0, lV.C)(TV.schematicId), TV)
      }

      function PV(VV, GV) {
        aV("Loading");
        const FV = YV(TV, VV),
          kV = BV !== JV.current ? BV : void 0;
        XV.e.updateSchematic(qV, FV, kV, GV).then((GV => {
          let {
            customTexturePackKey: kV
          } = GV;
          aV("Success"), WV("customTexturePackKey", kV), UV.current = FV, JV.current = void 0, mV(void 0), !VV || TV.gamePublished || wV || jV.i.showGamePublished(TV.name, SV()), setTimeout((() => {
            WV("gamePublished", VV), aV("Enter")
          }), 1e3)
        })).catch((VV => {
          if (VV instanceof fV.e && VV.errorMessageForUser === KV.K && void 0 === GV) return aV("Enter"), void CV(!0);
          var FV;
          (console.error("Failed to save schematic:", VV), aV("Error"), VV instanceof fV.e && VV.errorMessageForUser) && LV.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: VV.errorMessageForUser,
            textOpts: {
              subtitle: null !== (FV = VV.errorMessageTranslationParams) && void 0 !== FV ? FV : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            aV("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: TV,
        updateSchematicData: WV,
        setTexturePack: mV,
        initializeTexturePack: vV,
        updateState: pV,
        formEnabled: EV,
        publishFormEnabled: rV,
        hasUnsavedChanges: ZV,
        publishSuspendedUntil: uV,
        canEditSourceWorld: !oV,
        saveSchematic: PV,
        unpublishSchematic: function() {
          LV.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((VV => {
            !0 === VV && PV(!1)
          }))
        },
        askingPublishingPolicy: DV,
        answerPublishingPolicy: function(VV) {
          CV(!1), VV && PV(!0, KV.M)
        },
        editSourceWorld: function() {
          aV("Loading"), MV.d.getSourceWorld(TV.schematicId).then((VV => {
            dV.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, IV.j)("other"), AV((0, iV.b)("classic", VV)), null === wV || void 0 === wV || wV()
          })).catch((VV => {
            console.error("Failed to get source world:", VV), aV("Error"), setTimeout((() => {
              aV("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          dV.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), AV(SV()), null === wV || void 0 === wV || wV()
        }
      }
    }
  },
  8051: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => yV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(7080),
      KV = FV(1444);

    function yV(VV) {
      let {
        children: GV,
        className: FV,
        padDefaultFocus: iV = !1,
        onScrolledToEnd: yV
      } = VV;
      const IV = (0, kV.useRef)(null),
        {
          after: dV
        } = (0, fV.g)(IV, "y");
      return (0, kV.useEffect)((() => {
        dV || null === yV || void 0 === yV || yV()
      }), [dV, yV]), (0, KV.jsx)("div", {
        ref: IV,
        className: lV()("ScrollToEndText", FV, {
          ScrollToEndTextMoreBelow: dV
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": iV || void 0,
        children: GV
      })
    }
  },
  8027: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);