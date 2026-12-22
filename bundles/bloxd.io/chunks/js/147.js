export const id = 147;
export const ids = [147];
export const modules = {
  7823: (II, LI, eI) => {
    eI.d(LI, {
      c: () => TI,
      e: () => yI,
      g: () => HI
    });
    var AI = eI(1533),
      XI = (eI(7831), eI(1438)),
      aI = eI(1309),
      KI = eI.n(aI),
      SI = eI(1745),
      fI = (eI(73), eI(6636)),
      GI = eI(1771),
      uI = eI(1336);

    function yI(II) {
      let {
        children: LI,
        label: eI,
        className: aI,
        circleInfoText: fI,
        disabled: yI,
        onLabelClick: TI
      } = II;
      const {
        t: HI
      } = (0, XI.C)(), vI = (0, uI.jsxs)(AI.b, {
        level: 2,
        surface: "panel",
        className: KI()("Label", {
          ClickableLabel: void 0 !== TI
        }),
        onClick: TI,
        children: [HI(eI), fI && (0, uI.jsx)(GI.d, {
          name: "circle-info"
        })]
      });
      return (0, uI.jsxs)("div", {
        className: KI()("LabeledInput", {
          [aI]: aI,
          DisabledLabelInput: yI
        }),
        children: [fI && (0, uI.jsx)(SI.c, {
          tooltipInner: (0, uI.jsx)("div", {
            className: "LabeledInputTooltip",
            children: HI(fI)
          }),
          children: vI
        }), !fI && vI, LI]
      })
    }

    function TI(II) {
      let {
        checked: LI,
        setChecked: eI,
        disabled: XI = !1,
        ariaLabel: aI
      } = II;
      return (0, uI.jsx)(AI.b, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": XI || void 0,
        onClick: II => {
          XI || eI(!LI)
        },
        children: (0, uI.jsx)(fI.e, {
          checked: LI,
          onChange: II => {
            eI(II.target.checked)
          },
          disabled: XI,
          ariaLabel: aI
        })
      })
    }

    function HI(II) {
      let {
        checked: LI,
        setChecked: eI,
        disabled: AI
      } = II;
      return (0, uI.jsx)("div", {
        className: KI()("SwitchContainer", {
          SwitchContainerDisabled: AI
        }),
        onClick: () => {
          AI || eI(!LI)
        },
        children: (0, uI.jsx)(fI.e, {
          checked: LI,
          onChange: II => {
            eI(II.target.checked)
          },
          disabled: !!AI
        })
      })
    }
  },
  7835: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(6925),
      KI = eI(1438),
      SI = eI(1533),
      fI = eI(1336);
    const GI = [...aI.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function uI(II) {
      const {
        disabled: LI,
        hideWrapper: eI
      } = II, {
        t: AI
      } = (0, KI.C)(), XI = (II.advancedMode ? GI.map((LI => [LI, II.callbacks[LI]])) : aI.i.map((LI => [LI, II.callbacks[LI]]))).map((II => {
        let [eI, AI] = II;
        return (0, fI.jsx)(yI, {
          plugin: eI,
          callbacks: AI,
          disabled: LI
        }, eI)
      }));
      return eI ? (0, fI.jsx)("div", {
        className: "PluginsGrid",
        children: XI
      }) : (0, fI.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, fI.jsx)("div", {
          className: "SectionTitle",
          children: AI("worldBuilder:pluginsSection")
        }), (0, fI.jsx)(SI.b, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: XI
        })]
      })
    }

    function yI(II) {
      let {
        plugin: LI,
        callbacks: {
          isEnabled: eI,
          fW: AI
        },
        disabled: aI
      } = II;
      const {
        t: GI
      } = (0, KI.C)(), uI = eI();
      return (0, fI.jsxs)(SI.b, {
        level: 2,
        className: XI()("PluginCard", {
          PluginCardEnabled: uI,
          PluginCardDisabledForm: aI
        }),
        "data-pad-focusable": !0,
        "aria-disabled": aI || void 0,
        onClick: () => {
          aI || AI(!uI)
        },
        children: [(0, fI.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, fI.jsx)("img", {
            src: `/textures/games/classic/customGames/${LI}.png`,
            alt: LI
          })
        }), (0, fI.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, fI.jsx)("div", {
            className: "PluginCardTitle",
            children: GI(TI[LI])
          }), (0, fI.jsx)("div", {
            className: "PluginCardDescription",
            children: GI(HI[LI])
          })]
        }), (0, fI.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: GI(uI ? "general:on" : "general:off")
        })]
      })
    }
    const TI = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      HI = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7854: (II, LI, eI) => {
    eI.d(LI, {
      e: () => GI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1438),
      KI = eI(1771),
      SI = eI(1336);

    function fI(II) {
      let {
        textKey: LI,
        allowed: eI
      } = II;
      const {
        t: AI
      } = (0, aI.C)();
      return (0, SI.jsxs)("li", {
        className: XI()("PolicyListItem", eI ? "Allowed" : "NotAllowed"),
        children: [(0, SI.jsx)(KI.d, {
          name: eI ? "check" : "x"
        }), (0, SI.jsx)("span", {
          children: AI(LI)
        })]
      })
    }

    function GI(II) {
      let {
        allowed: LI,
        notAllowed: eI
      } = II;
      return (0, SI.jsxs)("ul", {
        className: "PolicyList",
        children: [LI.map((II => (0, SI.jsx)(fI, {
          textKey: II,
          allowed: !0
        }, II))), eI.map((II => (0, SI.jsx)(fI, {
          textKey: II,
          allowed: !1
        }, II)))]
      })
    }
  },
  7847: (II, LI, eI) => {
    eI.d(LI, {
      b: () => JI,
      f: () => BI
    });
    var AI = eI(73),
      XI = eI(3838),
      aI = eI(1438),
      KI = eI(7823),
      SI = eI(1771),
      fI = eI(1743),
      GI = eI(1853),
      uI = eI(7851),
      yI = eI(7854),
      TI = eI(1336);
    const HI = XI.D.map((II => `worldBuilder:publishingPolicy_${II}`)),
      vI = Object.keys(XI.E).map((II => `worldBuilder:publishingPolicy_${II}`));

    function cI(II) {
      let {
        onScrolledToEnd: LI
      } = II;
      return (0, TI.jsx)(uI.c, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: LI,
        children: (0, TI.jsx)(yI.e, {
          allowed: HI,
          notAllowed: vI
        })
      })
    }

    function JI(II) {
      let {
        onAnswer: LI
      } = II;
      const [eI, XI] = (0, AI.useState)(!1), [aI, SI] = (0, AI.useState)(!1), GI = (0, AI.useCallback)((() => {
        SI(!0)
      }), []);
      return (0, TI.jsxs)(fI.j, {
        close: () => {
          LI(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !eI,
          onClick: () => {
            LI(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            LI(!1)
          }
        },
        children: [(0, TI.jsx)(cI, {
          onScrolledToEnd: GI
        }), (0, TI.jsx)(KI.e, {
          className: "PublishingPolicyAgree",
          label: aI ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !aI,
          onLabelClick: () => {
            XI(!eI)
          },
          children: (0, TI.jsx)(KI.c, {
            checked: eI,
            setChecked: XI,
            disabled: !aI
          })
        })]
      })
    }

    function BI() {
      const {
        t: II
      } = (0, aI.C)(), [LI, eI] = (0, AI.useState)(!1);
      return (0, TI.jsxs)(TI.Fragment, {
        children: [(0, TI.jsxs)(GI.W, {
          className: "PublishingPolicyLink",
          onClick: () => {
            eI(!0)
          },
          children: [(0, TI.jsx)(SI.d, {
            name: "shield-halved"
          }), " ", II("worldBuilder:publishingPolicy")]
        }), LI && (0, TI.jsx)(fI.j, {
          close: () => {
            eI(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, TI.jsx)(cI, {})
        })]
      })
    }
  },
  7818: (II, LI, eI) => {
    eI.d(LI, {
      c: () => cI,
      g: () => JI,
      k: () => hI
    });
    eI(73);
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(435),
      KI = eI(6925),
      SI = eI(757),
      fI = eI(7823),
      GI = eI(5136),
      uI = eI(1771),
      yI = eI(1438),
      TI = eI(7835),
      HI = eI(1533),
      vI = eI(1336);

    function cI(II) {
      let {
        icon: LI,
        title: eI,
        disabled: AI,
        children: aI
      } = II;
      return (0, vI.jsxs)(HI.b, {
        level: 3,
        surface: "control",
        className: XI()("ManageCard", {
          ManageCardDisabled: AI
        }),
        children: [(0, vI.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, vI.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, vI.jsx)(uI.d, {
              name: LI
            })
          }), (0, vI.jsx)("div", {
            children: (0, vI.jsx)("h2", {
              className: "ManageCardTitle",
              children: eI
            })
          })]
        }), (0, vI.jsxs)("div", {
          className: "ManageCardBody",
          children: [aI, AI && (0, vI.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function JI(II) {
      let {
        label: LI,
        caption: eI,
        problem: AI,
        children: XI
      } = II;
      return (0, vI.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== LI && (0, vI.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: LI
        }), XI, AI && (0, vI.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: AI
        }), !AI && eI && (0, vI.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: eI
        })]
      })
    }

    function BI(II) {
      let {
        label: LI,
        caption: eI,
        disabled: AI,
        children: aI
      } = II;
      return (0, vI.jsxs)("div", {
        className: XI()("ManageField", {
          ManageFieldDisabled: AI
        }),
        children: [(0, vI.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, vI.jsx)("div", {
            className: "ManageFieldLabel",
            children: LI
          }), (0, vI.jsx)("div", {
            className: "ManageFieldCaption",
            children: eI
          })]
        }), (0, vI.jsx)("div", {
          className: "ManageFieldControl",
          children: aI
        })]
      })
    }

    function hI(II) {
      var LI, eI;
      let {
        schematicData: AI,
        updateSchematicData: XI,
        publishFormEnabled: uI,
        formEnabled: HI
      } = II;
      const {
        t: JI
      } = (0, yI.C)(), hI = !uI, pI = {
        tpRequests: {
          isEnabled: () => !AI.disableTpRequests,
          fW: II => XI("disableTpRequests", !II)
        },
        spawnProtection: {
          isEnabled: () => !AI.disableSpawnProtection,
          fW: II => XI("disableSpawnProtection", !II)
        },
        spawnReset: {
          isEnabled: () => !!AI.enableSpawnReset,
          fW: II => XI("enableSpawnReset", II)
        },
        smpMarketplace: {
          isEnabled: () => !!AI.enableSmpMarketplace,
          fW: II => XI("enableSmpMarketplace", II)
        },
        survivalGuns: {
          isEnabled: () => !!AI.enableSurvivalGuns,
          fW: II => XI("enableSurvivalGuns", II)
        },
        fallDamage: {
          isEnabled: () => !AI.disableFallDamage,
          fW: II => XI("disableFallDamage", !II)
        },
        dayNight: {
          isEnabled: () => !!AI.enableDayNight,
          fW: II => XI("enableDayNight", II)
        }
      };
      return (0, vI.jsxs)(vI.Fragment, {
        children: [!1 === AI.schematicContainsSpawnBlock && (0, vI.jsx)("div", {
          className: "ManageWarningBanner",
          children: JI("worldBuilder:mustContainSpawnBlock")
        }), (0, vI.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, vI.jsxs)(cI, {
            icon: "globe",
            title: JI("worldBuilder:worldRulesSection"),
            disabled: !HI,
            children: [(0, vI.jsx)(BI, {
              label: JI("classic:defaultGamemode"),
              caption: JI("classic:defaultGamemodeDescription"),
              disabled: hI,
              children: (0, vI.jsx)(GI.c, {
                controlClassName: "ManageDropdown",
                options: KI.C.map((II => ({
                  value: II,
                  label: aI.B[II]
                }))),
                value: AI.defaultGamemode,
                onChange: II => XI("defaultGamemode", II.value)
              })
            }), (0, vI.jsx)(BI, {
              label: JI("classic:voidDeathHeight"),
              caption: JI("classic:voidDeathHeightDescription"),
              disabled: hI,
              children: (0, vI.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, vI.jsx)("input", {
                  type: "number",
                  max: SI.J,
                  value: null !== (LI = AI.voidDeathHeight) && void 0 !== LI ? LI : "",
                  onChange: II => {
                    const LI = parseInt(II.target.value);
                    XI("voidDeathHeight", LI)
                  }
                }), (0, vI.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: JI("worldBuilder:blocksUnit")
                })]
              })
            }), (0, vI.jsx)(BI, {
              label: JI("classic:worldBorder"),
              caption: JI("classic:worldBorderDescription"),
              disabled: hI,
              children: (0, vI.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, vI.jsx)("input", {
                  type: "number",
                  min: SI.P,
                  max: SI.K,
                  placeholder: JI("worldBuilder:noWorldBorderLimit"),
                  value: null !== (eI = AI.worldBorder) && void 0 !== eI ? eI : "",
                  onChange: II => {
                    const LI = parseInt(II.target.value);
                    XI("worldBorder", isNaN(LI) ? null : LI)
                  }
                }), (0, vI.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: JI("worldBuilder:blocksUnit")
                })]
              })
            }), (0, vI.jsx)(BI, {
              label: JI("classic:disableMobs"),
              caption: JI("classic:disableMobsDescription"),
              disabled: hI,
              children: (0, vI.jsx)(fI.g, {
                checked: AI.disableMobs,
                setChecked: II => XI("disableMobs", II),
                disabled: hI
              })
            })]
          }), (0, vI.jsxs)(cI, {
            icon: "user-group",
            title: JI("worldBuilder:playerAndLobbySection"),
            disabled: !HI,
            children: [(0, vI.jsx)(BI, {
              label: JI("classic:disableKeepInventory"),
              caption: JI("classic:disableKeepInventoryDescription"),
              disabled: hI,
              children: (0, vI.jsx)(fI.g, {
                checked: AI.disableKeepInventory,
                setChecked: II => XI("disableKeepInventory", II),
                disabled: hI
              })
            }), (0, vI.jsx)(BI, {
              label: JI("classic:persistInventory"),
              caption: JI("classic:persistInventoryDescription"),
              disabled: hI,
              children: (0, vI.jsx)(GI.c, {
                controlClassName: "ManageDropdown",
                options: KI.l.map((II => ({
                  value: II,
                  label: aI.g[II]
                }))),
                value: AI.persistInventory,
                onChange: II => XI("persistInventory", II.value)
              })
            }), (0, vI.jsx)(BI, {
              label: JI("classic:persistWorld"),
              caption: JI("classic:persistWorldDescription"),
              disabled: hI,
              children: (0, vI.jsx)(fI.g, {
                checked: AI.persistWorld,
                setChecked: II => XI("persistWorld", II),
                disabled: hI
              })
            }), (0, vI.jsx)(BI, {
              label: JI("classic:disableLobbySpawn"),
              caption: JI("classic:disableLobbySpawnDescription"),
              disabled: hI,
              children: (0, vI.jsx)(fI.g, {
                checked: AI.disableLobbySpawn,
                setChecked: II => XI("disableLobbySpawn", II),
                disabled: hI
              })
            }), (0, vI.jsx)(BI, {
              label: JI("classic:hideLobbyCode"),
              caption: JI("classic:hideLobbyCodeDescription"),
              disabled: hI,
              children: (0, vI.jsx)(fI.g, {
                checked: AI.hideLobbyCode,
                setChecked: II => XI("hideLobbyCode", II),
                disabled: hI
              })
            })]
          })]
        }), (0, vI.jsx)(cI, {
          icon: "layer-group",
          title: JI("worldBuilder:pluginsSection"),
          disabled: !HI,
          children: (0, vI.jsx)(TI.d, {
            callbacks: pI,
            disabled: hI,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  7815: (II, LI, eI) => {
    eI.d(LI, {
      i: () => JL,
      e: () => cL,
      g: () => vL,
      j: () => BL
    });
    var AI = eI(73),
      XI = eI(1736),
      aI = eI(1853),
      KI = eI(2203),
      SI = eI(1438),
      fI = eI(1864),
      GI = eI(1745),
      uI = eI(1771),
      yI = eI(424),
      TI = eI(7818),
      HI = eI(7842),
      vI = eI(1309),
      cI = eI.n(vI),
      JI = eI(2005),
      BI = eI(1905),
      hI = eI(2940),
      pI = eI(1367),
      zI = eI(7784),
      dI = eI(7862),
      CI = eI(6636),
      wI = eI(1860),
      mI = eI(7859),
      UI = eI(7854),
      sI = eI(1559),
      WI = eI(2337),
      FI = eI(707),
      lI = eI(2151);
    const nI = 2048,
      DI = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      OI = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class MI extends Error {}
    class NI extends Error {}
    class ZI extends Error {}
    var jI = eI(1336);
    const QI = 50,
      iI = .3;

    function VI(II, LI) {
      const eI = document.createElement("canvas"),
        {
          width: AI,
          height: XI
        } = function(II, LI) {
          const eI = Math.min(1, nI / Math.max(II, LI));
          return {
            width: Math.max(1, Math.round(II * eI)),
            height: Math.max(1, Math.round(LI * eI))
          }
        }(II.naturalWidth, II.naturalHeight);
      eI.width = AI, eI.height = XI;
      const aI = eI.getContext("2d");
      if (!aI) throw new Error(`No 2d context for a ${AI}x${XI} canvas`);
      aI.imageSmoothingQuality = "high", aI.drawImage(II, 0, 0, AI, XI);
      let KI = .92,
        SI = eI.toDataURL("image/jpeg", KI);
      for (; .75 * SI.length > LI && KI > .05;) KI -= .05, SI = eI.toDataURL("image/jpeg", KI);
      if (!SI.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${AI}x${XI} canvas`);
      return {
        dataUrl: SI,
        finalQuality: KI
      }
    }
    async function EI(II) {
      const LI = await
      function(II) {
        return new Promise(((LI, eI) => {
          const AI = new FileReader;
          AI.onload = () => LI(AI.result), AI.onerror = () => {
            var II;
            return eI(null !== (II = AI.error) && void 0 !== II ? II : new Error("Couldn't read the file"))
          }, AI.readAsDataURL(II)
        }))
      }(II), eI = await
      function(II) {
        return new Promise(((LI, eI) => {
          const AI = new Image;
          AI.onload = () => LI(AI), AI.onerror = () => eI(new ZI("Failed to load image")), AI.src = II
        }))
      }(LI);
      if (0 === eI.naturalWidth || 0 === eI.naturalHeight) throw new ZI(`Image has no size (${eI.naturalWidth}x${eI.naturalHeight})`);
      if (eI.naturalHeight > eI.naturalWidth) throw new MI;
      const AI = 1024 * QI,
        {
          dataUrl: XI,
          finalQuality: aI
        } = VI(eI, AI);
      if (Math.ceil(.75 * XI.length) > AI) throw new NI;
      return {
        base64Jpg: XI,
        heavilyCompressed: aI < iI
      }
    }

    function xI(II) {
      var LI;
      let {
        schematicId: eI,
        hasReadUploadPolicy: XI,
        onPolicyValidationError: fI,
        onThumbnailReady: GI
      } = II;
      const {
        t: TI
      } = (0, SI.C)(), [HI, vI] = (0, AI.useState)(null), [JI, BI] = (0, AI.useState)(""), [hI, pI] = (0, AI.useState)(""), [zI, wI] = (0, AI.useState)(!0), [mI, UI] = (0, AI.useState)(!1), sI = (0, AI.useRef)(!1), [nI, QI] = (0, AI.useState)(null), [iI, VI] = (0, AI.useState)(!1), [xI, YI] = (0, AI.useState)(!1), rI = (0, AI.useRef)(0), RI = II => (QI(null), VI(!1), vI(null), BI(II), ++rI.current), {
        getRootProps: qI,
        getInputProps: tI,
        isDragActive: gI
      } = (0, dI.e)({
        accept: {
          "image/*": DI
        },
        multiple: !1,
        onDropRejected: II => {
          II.some((II => II.errors.some((II => "file-invalid-type" === II.code)))) && (RI(""), QI(TI("feedback:fileTypeImages")))
        },
        onDrop: async II => {
          if (0 === II.length) return;
          const LI = II[0],
            eI = RI(LI.name);
          try {
            const II = await EI(LI);
            if (eI !== rI.current) return;
            vI(II), VI(II.heavilyCompressed)
          } catch (AI) {
            if (eI !== rI.current) return;
            const II = function(II, LI) {
              if (II instanceof MI) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (II instanceof NI) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (II instanceof ZI) {
                const II = LI.name.toLowerCase();
                return OI.has(LI.type) || DI.some((LI => II.endsWith(LI))) ? {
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
            }(AI, LI);
            null !== II.reportCode && (0, WI.reportClientError)("uncaught", AI, II.reportCode), QI(TI(II.key, II.params))
          }
        },
        useFsAccessApi: !1
      }), PI = JI.length <= 30 ? JI : `${JI.slice(0,27)}...`, bI = null !== (LI = null === HI || void 0 === HI ? void 0 : HI.base64Jpg) && void 0 !== LI ? LI : null, kI = hI.trim(), oI = kI.length >= yI.i && kI.length <= yI.h, IL = xI && !HI && !nI, LL = xI && !oI;
      return (0, jI.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, jI.jsxs)("div", {
          ...qI({
            className: cI()("ThumbnailUploadDropzone", {
              ActiveDrag: gI,
              ValidationError: IL
            })
          }),
          children: [(0, jI.jsx)("input", {
            ...tI()
          }), !gI && bI ? (0, jI.jsxs)(jI.Fragment, {
            children: [(0, jI.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, jI.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, jI.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, jI.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, jI.jsx)("img", {
                    src: bI,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, jI.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, jI.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, jI.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, jI.jsx)("img", {
                    src: bI,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, jI.jsxs)("div", {
              children: [(0, jI.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: PI
              }), (0, jI.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: TI("thumbnail:preview")
              })]
            })]
          }) : (0, jI.jsxs)(jI.Fragment, {
            children: [(0, jI.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, jI.jsx)(uI.d, {
                name: "image"
              })
            }), (0, jI.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: TI("thumbnail:dragImageHere")
            })]
          })]
        }), IL && (0, jI.jsx)("div", {
          className: "ThumbnailUploadError",
          children: TI("thumbnail:imageRequired")
        }), (0, jI.jsx)(KI.c, {
          className: cI()("ThumbnailUploadNameInput", {
            ValidationError: LL
          }),
          placeholderText: TI("thumbnail:thumbnailName"),
          defaultValue: hI,
          onValueChange: II => {
            pI(II)
          },
          maxLength: yI.h
        }), LL && (0, jI.jsx)("div", {
          className: "ThumbnailUploadError",
          children: TI("thumbnail:nameRequired", {
            min: yI.i,
            max: yI.h
          })
        }), (0, jI.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, jI.jsx)(CI.e, {
            checked: zI,
            onChange: II => {
              wI(II.target.checked)
            }
          }), TI("thumbnail:setAsThumbnailOnceApproved")]
        }), iI && (0, jI.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: TI("thumbnail:heavyCompressionWarning")
        }), nI && (0, jI.jsx)("div", {
          className: "ThumbnailUploadError",
          children: nI
        }), (0, jI.jsx)(aI.k, {
          disabled: mI,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (YI(!0), !sI.current && HI && oI && XI) {
              sI.current = !0, UI(!0), QI(null);
              try {
                await GI(HI.base64Jpg, kI, zI ? eI : null)
              } catch (II) {
                const LI = function(II) {
                  var LI;
                  if (II instanceof FI.d && II.errorMessageForUser) return {
                    key: II.errorMessageForUser,
                    params: null !== (LI = II.errorMessageTranslationParams) && void 0 !== LI ? LI : void 0,
                    reportCode: null
                  };
                  const eI = `thumbnail_upload_${(0,lI.k)(II)}`;
                  return II instanceof FI.d && 429 === II.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: eI
                  } : (0, lI.c)(II) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: eI
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: eI
                  }
                }(II);
                null !== LI.reportCode && (0, WI.reportClientError)("uncaught", II, LI.reportCode), QI(TI(LI.key, LI.params))
              } finally {
                sI.current = !1, UI(!1)
              }
            } else XI || fI()
          },
          children: TI(mI ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const YI = 2e3;

    function rI(II) {
      let {
        schematicId: LI,
        ownedThumbnailCount: eI,
        onClose: XI,
        onThumbnailReady: aI
      } = II;
      const {
        t: KI
      } = (0, SI.C)(), {
        userContext: GI
      } = (0, pI.d)(), [TI, HI] = (0, AI.useState)(!1), [vI, JI] = (0, AI.useState)(!1), [BI, hI] = (0, AI.useState)(!1), zI = (0, AI.useRef)(), {
        loading: dI,
        eligibility: WI
      } = (0, mI.b)(), FI = (0, mI.f)();
      (0, AI.useEffect)((() => () => {
        clearTimeout(zI.current)
      }), []);
      const lI = [];
      GI.isLoggedIn() || lI.push(KI("thumbnail:mustBeLoggedInToUpload")), eI >= yI.K && lI.push(KI("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: yI.K
      }));
      const nI = null === WI || void 0 === WI ? void 0 : WI.thumbnailUploadWait;
      if (nI && lI.push(FI("accountAge" === nI.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", nI.until)), !TI && lI.length > 0) return (0, jI.jsxs)(jI.Fragment, {
        children: [(0, jI.jsx)(sI.c, {
          role: "heading",
          "aria-level": 1,
          children: KI("thumbnail:cannotUploadThumbnail")
        }), (0, jI.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: lI.map((II => (0, jI.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, jI.jsx)(uI.d, {
              name: "triangle-exclamation"
            }), (0, jI.jsx)("span", {
              children: II
            })]
          }, II)))
        })]
      });
      if (dI) return (0, jI.jsxs)(jI.Fragment, {
        children: [(0, jI.jsx)(sI.c, {
          role: "heading",
          "aria-level": 1,
          children: KI("thumbnail:uploadThumbnail")
        }), (0, jI.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, jI.jsx)(fI.e, {})
        })]
      });
      return (0, jI.jsxs)(jI.Fragment, {
        children: [(0, jI.jsx)(sI.c, {
          role: "heading",
          "aria-level": 1,
          children: KI("thumbnail:uploadThumbnail")
        }), (0, jI.jsxs)("div", {
          className: cI()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: TI
          }),
          children: [TI && (0, jI.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, jI.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, jI.jsx)(uI.d, {
                name: "check"
              }), (0, jI.jsx)(wI.b, {})]
            }), (0, jI.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: KI("thumbnail:thumbnailUploaded")
            })]
          }), (0, jI.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, jI.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, jI.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: KI("thumbnail:chooseImage", {
                  maxSizeKb: QI
                })
              }), (0, jI.jsx)(xI, {
                schematicId: LI,
                hasReadUploadPolicy: vI,
                onPolicyValidationError: () => {
                  hI(!0)
                },
                onThumbnailReady: async (II, LI, eI) => {
                  await aI(II, LI, eI), HI(!0), zI.current = setTimeout(XI, YI)
                }
              })]
            }), (0, jI.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, jI.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: KI("thumbnail:uploadPolicy")
              }), (0, jI.jsx)(UI.e, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, jI.jsxs)("label", {
                className: cI()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: BI && !vI
                }),
                children: [(0, jI.jsx)(CI.e, {
                  checked: vI,
                  onChange: II => {
                    JI(II.target.checked)
                  }
                }), KI("thumbnail:agreeToUploadPolicy")]
              }), BI && !vI && (0, jI.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: KI("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var RI = eI(1533);

    function qI(II) {
      let {
        imageUrl: LI,
        thumbnailName: eI,
        onClose: AI
      } = II;
      const {
        t: XI
      } = (0, SI.C)();
      return (0, jI.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, jI.jsx)(sI.c, {
          children: XI("thumbnail:deleteThumbnail")
        }), (0, jI.jsxs)(RI.b, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== LI && (0, jI.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: LI,
            alt: eI
          }), (0, jI.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: eI
          })]
        }), (0, jI.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: XI("thumbnail:deleteThumbnailConfirmation")
        }), (0, jI.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, jI.jsxs)(aI.N, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => AI(!0),
            children: [(0, jI.jsx)(uI.d, {
              name: "trash-can"
            }), " ", XI("general:delete")]
          }), (0, jI.jsx)(aI.g, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => AI(!1),
            children: XI("general:cancel")
          })]
        })]
      })
    }
    var tI = eI(162);
    const gI = ["thumbnail:policyFollowGuidelines"],
      PI = {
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
          policyRows: gI,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: gI,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: gI,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function bI(II) {
      let {
        rejectedThumbnails: LI,
        isAcknowledging: eI,
        onAcknowledge: AI
      } = II;
      const {
        t: XI
      } = (0, SI.C)();
      return (0, jI.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, jI.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: XI("thumbnail:rejectedByModerators")
        }), LI.map((II => (0, jI.jsx)(kI, {
          rejected: II
        }, II.thumbnail.id))), (0, jI.jsx)(aI.k, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: AI,
          disabled: eI,
          children: eI ? (0, jI.jsx)(fI.e, {}) : XI("thumbnail:gotIt")
        })]
      })
    }

    function kI(II) {
      var LI;
      let {
        rejected: {
          thumbnail: eI,
          rejection: AI
        }
      } = II;
      const {
        t: XI
      } = (0, SI.C)(), aI = null !== (LI = (0, tI.b)(PI, AI.policyId)) && void 0 !== LI ? LI : PI["custom-game-bad-thumbnail"], KI = new Date(AI.at).toLocaleDateString();
      return (0, jI.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, jI.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== eI.preview && (0, jI.jsx)("img", {
            src: eI.preview,
            alt: eI.name
          }), null === eI.preview && (0, jI.jsx)(uI.d, {
            name: "image-slash"
          })]
        }), (0, jI.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, jI.jsx)("div", {
            className: "RejectedThumbnailName",
            children: eI.name
          }), (0, jI.jsx)("div", {
            children: null !== AI.gameName ? XI("thumbnail:rejectedGameAndDate", {
              game: AI.gameName,
              date: KI
            }) : KI
          }), null !== AI.reason && (0, jI.jsx)("div", {
            children: XI("creatorModeration:moderatorNote", {
              reason: AI.reason
            })
          }), aI.policyRows.length > 0 && (0, jI.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: aI.policyRows.map((II => (0, jI.jsxs)("li", {
              children: [(0, jI.jsx)(uI.d, {
                name: "x"
              }), (0, jI.jsx)("span", {
                children: XI(II)
              })]
            }, II)))
          }), (0, jI.jsxs)("div", {
            children: [null !== aI.example && null === AI.reason && `${XI(aI.example)} `, XI(aI.fix)]
          })]
        })]
      })
    }
    var oI = eI(1451);

    function IL(II) {
      return null !== II.preview ? II.preview : II.approved ? `${oI.clientSideServerUrls.s3Url}/${(0,JI.f)(II.id)}` : null
    }

    function LL(II) {
      return null !== II.pendingKey ? {
        pendingKey: II.pendingKey
      } : {
        thumbnailId: II.id
      }
    }

    function eL(II) {
      var LI, eI;
      let {
        schematicData: KI,
        updateSchematicData: GI,
        publishFormEnabled: yI,
        onClose: TI
      } = II;
      const {
        t: HI
      } = (0, SI.C)(), {
        userContext: vI,
        isUserContextUpdating: JI
      } = (0, pI.d)(), dI = (0, hI.c)(), [CI, wI] = (0, AI.useState)([]), [mI, UI] = (0, AI.useState)([]), [sI, WI] = (0, AI.useState)(!0), [FI, lI] = (0, AI.useState)(!1), [nI, DI] = (0, AI.useState)(null !== (LI = KI.customThumbnailId) && void 0 !== LI ? LI : null), [OI, MI] = (0, AI.useState)(null), NI = (0, AI.useRef)(null !== (eI = KI.customThumbnailId) && void 0 !== eI ? eI : null), ZI = (0, AI.useRef)(0), QI = (0, AI.useRef)(null), iI = (0, AI.useRef)(null), VI = (0, AI.useRef)(null), EI = (0, AI.useRef)(!1);

      function xI(II, LI) {
        VI.current && (clearTimeout(VI.current), VI.current = null), MI(II), null !== II && LI && (VI.current = setTimeout((() => {
          MI(null), VI.current = null
        }), 5e3))
      }(0, AI.useEffect)((() => () => {
        clearTimeout(iI.current), clearTimeout(VI.current)
      }), []);
      const YI = (0, AI.useCallback)((() => {
        WI(!0), BI.b.getOwnedThumbnails(vI).then((II => {
          const LI = [],
            eI = [];
          for (const AI of II.thumbnails) AI.rejection ? LI.push({
            thumbnail: AI,
            rejection: AI.rejection
          }) : eI.push(AI);
          LI.sort(((II, LI) => LI.rejection.at - II.rejection.at)), eI.sort(((II, LI) => {
            const eI = II.approved ? 1 : 0,
              AI = (LI.approved ? 1 : 0) - eI;
            return 0 !== AI ? AI : LI.lastUpdatedAt - II.lastUpdatedAt
          })), UI(LI), wI(eI)
        })).catch((II => {
          console.error("Failed to fetch thumbnails:", II)
        })).finally((() => {
          WI(!1)
        }))
      }), [vI]);
      async function tI(II, LI, eI) {
        return BI.b.uploadSchematicThumbnail(vI, II, LI, eI).then((() => {
          xI({
            text: HI("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), YI()
        }))
      }

      function gI() {
        ZI.current = Date.now(), iI.current = null;
        const II = QI.current;
        QI.current = null, xI({
          text: HI("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), BI.b.setSchematicThumbnail(vI, KI.schematicId, II).then((() => {
          dI.current && (xI({
            text: HI("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), NI.current = II, GI("customThumbnailId", II), GI("customThumbnailBlurhash", void 0), GI("customThumbnailVariants", void 0))
        })).catch((II => {
          dI.current && (xI({
            text: II.errorMessageForUser ? HI(II.errorMessageForUser, II.errorMessageTranslationParams) : HI("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), DI(NI.current))
        }))
      }

      function PI(II) {
        DI(II), QI.current = II;
        const LI = Date.now() - ZI.current;
        LI >= 1e3 ? gI() : (xI({
          text: HI("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), iI.current || (iI.current = setTimeout((() => {
          gI()
        }), 1e3 - LI)))
      }
      return (0, AI.useEffect)((() => {
        !1 === JI && YI()
      }), [JI, YI]), (0, jI.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, jI.jsxs)("div", {
          className: "SectionTitle",
          children: [HI("thumbnail:gameThumbnail"), OI && (0, jI.jsx)("span", {
            className: cI()("ThumbnailActionMsg", `ThumbnailActionMsg--${OI.type}`),
            children: OI.text
          })]
        }), (0, jI.jsxs)(RI.b, {
          level: 2,
          className: "SectionBody",
          children: [mI.length > 0 && (0, jI.jsx)(bI, {
            rejectedThumbnails: mI,
            isAcknowledging: FI,
            onAcknowledge: async function() {
              lI(!0);
              const II = await Promise.allSettled(mI.map((II => {
                let {
                  thumbnail: LI
                } = II;
                return BI.b.deleteSchematicThumbnail(vI, LL(LI))
              })));
              if (!dI.current) return;
              lI(!1);
              const LI = II.filter((II => "rejected" === II.status));
              LI.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", LI), xI({
                text: HI("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), YI()
            }
          }), (0, jI.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, jI.jsxs)(RI.b, {
              level: 3,
              surface: "raised",
              className: cI()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === nI
              }),
              onClick: () => PI(null),
              children: [(0, jI.jsx)(zI.d, {
                game: {
                  schematicId: KI.schematicId,
                  imageBlurhash: KI.imageBlurhash
                }
              }), (0, jI.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: HI("general:default")
              })]
            }), sI && (0, jI.jsx)(fI.e, {}), CI.map((II => {
              var LI;
              const eI = IL(II);
              return (0, jI.jsxs)(RI.b, {
                level: 3,
                surface: "raised",
                className: cI()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: II.approved && nI === II.id,
                  ThumbnailGridItemPending: !II.approved
                }),
                onClick: () => {
                  II.approved && PI(II.id)
                },
                children: [null !== eI && (0, jI.jsx)("img", {
                  src: eI,
                  alt: II.name
                }), (0, jI.jsx)(aI.N, {
                  className: "ThumbnailDeleteButton",
                  onClick: LI => async function(II, LI) {
                    II.stopPropagation();
                    const eI = await XI.NotificationProvider.showCustomPopup({
                        body: II => (0, jI.jsx)(qI, {
                          imageUrl: IL(LI),
                          thumbnailName: LI.name,
                          onClose: LI => {
                            LI && (EI.current = !0), II()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: TI
                      }).getResult(),
                      AI = EI.current;
                    EI.current = !1, AI && !0 === eI && (dI.current && xI({
                      text: HI("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), BI.b.deleteSchematicThumbnail(vI, LL(LI)).then((() => {
                      dI.current && (xI({
                        text: HI("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== LI.id && NI.current === LI.id && PI(null), YI())
                    })).catch((II => {
                      dI.current && xI({
                        text: II.errorMessageForUser ? HI(II.errorMessageForUser, II.errorMessageTranslationParams) : HI("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(LI, II),
                  children: (0, jI.jsx)(uI.d, {
                    name: "trash-can"
                  })
                }), II.approved && (0, jI.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: II.name
                }), !II.approved && (0, jI.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, jI.jsx)(uI.d, {
                    name: "hourglass-clock"
                  })
                }), !II.approved && (0, jI.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [II.name, (0, jI.jsx)("br", {}), HI("thumbnail:pendingApproval")]
                })]
              }, null !== (LI = II.id) && void 0 !== LI ? LI : II.pendingKey)
            })), (0, jI.jsxs)("div", {
              className: cI()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !yI
              }),
              onClick: () => {
                yI && function(II) {
                  let {
                    schematicId: LI,
                    ownedThumbnailCount: eI,
                    onThumbnailReady: AI,
                    onClose: aI
                  } = II;
                  XI.NotificationProvider.showCustomPopup({
                    body: II => (0, jI.jsx)(rI, {
                      schematicId: LI,
                      ownedThumbnailCount: eI,
                      onClose: II,
                      onThumbnailReady: AI
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: aI,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: KI.schematicId,
                  ownedThumbnailCount: CI.length,
                  onThumbnailReady: tI,
                  onClose: TI
                })
              },
              children: [(0, jI.jsx)(uI.d, {
                name: "plus"
              }), (0, jI.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: HI("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var AL = eI(2973),
      XL = eI(7897),
      aL = eI(7903),
      KL = eI(7911);

    function SL(II) {
      let {
        schematicData: LI,
        setTexturePack: eI,
        initializeTexturePack: XI,
        publishFormEnabled: aI
      } = II;
      const {
        t: KI
      } = (0, SI.C)(), [fI, GI] = (0, AI.useState)(null), [uI, yI] = (0, AI.useState)(null), [TI, HI] = (0, AI.useState)(!1), vI = (0, hI.c)(), JI = aI && !TI, BI = LI.customTexturePackKey;

      function pI(II) {
        var LI;
        GI(II.metaData.id), yI(null !== (LI = II.metaData.fromFolderName) && void 0 !== LI ? LI : null), (II.metaData.id !== AL.n.CUSTOM || II.metaData.fromFolderName) && eI(II)
      }
      return (0, AI.useEffect)((() => {
        BI && (HI(!0), (0, XL.e)(BI).then((II => {
          var LI;
          vI.current && (II ? (GI(II.metaData.id), yI(null !== (LI = II.metaData.fromFolderName) && void 0 !== LI ? LI : null), XI(II)) : console.error(`No texture pack at ${BI}`))
        })).catch((II => {
          console.error("Error fetching texture pack: ", II)
        })).finally((() => {
          HI(!1)
        })))
      }), [BI, XI, vI]), (0, jI.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, jI.jsx)("div", {
          className: "SectionTitle",
          children: KI("customTexturePack:customTexturePack")
        }), (0, jI.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, jI.jsx)(RI.b, {
            level: 3,
            className: cI()("TexturePack", {
              Selected: null === fI && !TI,
              Disabled: !JI
            }),
            onClick: () => {
              JI && (GI(null), eI(null), yI(null))
            },
            children: (0, jI.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(AL.n).map((II => (0, jI.jsx)(aL.d, {
            id: II,
            isSelected: II === fI,
            setSelected: pI,
            disabled: !JI
          }, II)))]
        }), fI === AL.n.CUSTOM && (0, jI.jsx)(KL.d, {
          folderName: uI,
          onTexturePackUpdated: pI,
          disabled: !JI,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var fL = eI(7946),
      GL = eI(435),
      uL = eI(7823),
      yL = eI(5136);

    function TL(II) {
      var LI;
      let {
        gameCategory: eI,
        setGameCategory: AI,
        disabled: XI
      } = II;
      const KI = null !== (LI = (0, GL.Ab)(eI)) && void 0 !== LI ? LI : "other";
      return (0, jI.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, jI.jsx)(uL.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: XI,
          children: (0, jI.jsx)(yL.c, {
            options: GL.lb.map((II => ({
              value: II,
              label: GL.ib[II]
            }))),
            value: KI,
            onChange: II => {
              II.value !== KI && AI(GL.cb[II.value][0])
            }
          })
        }), (0, jI.jsx)(uL.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: XI,
          children: (0, jI.jsx)(RI.b, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: GL.cb[KI].map((II => (0, jI.jsx)(aI.W, {
              active: II === eI,
              onClick: () => {
                AI(II)
              },
              children: (0, GL.yb)(II)
            }, II)))
          })
        })]
      })
    }
    var HL = eI(7847);

    function vL(II) {
      let {
        editor: LI,
        onClose: eI
      } = II;
      const {
        t: AI
      } = (0, SI.C)(), {
        schematicData: XI,
        updateSchematicData: aI,
        publishFormEnabled: fI,
        formEnabled: GI
      } = LI;
      return (0, jI.jsxs)(jI.Fragment, {
        children: [(0, jI.jsxs)(TI.c, {
          icon: "pen-to-square",
          title: AI("worldBuilder:basicsSection"),
          disabled: !GI,
          children: [(0, jI.jsx)(TI.g, {
            label: AI("general:name"),
            caption: AI("worldBuilder:schematicNameTagsHint"),
            children: (0, jI.jsx)(KI.c, {
              className: "SchematicPageName",
              defaultValue: XI.name,
              onValueChange: II => aI("name", II),
              placeholderText: AI("worldBuilder:schematicNamePlaceholder"),
              maxLength: yI.ab
            })
          }), (0, jI.jsx)(TI.g, {
            label: AI("general:description"),
            children: (0, jI.jsx)(KI.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: XI.description,
              onValueChange: II => aI("description", II),
              placeholderText: AI("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: yI.Y
            })
          }), (0, jI.jsx)(TL, {
            gameCategory: XI.gameCategory,
            setGameCategory: II => aI("gameCategory", II),
            disabled: !fI
          }), !0 === XI.gamePublished && (0, jI.jsx)(eL, {
            schematicData: XI,
            updateSchematicData: aI,
            publishFormEnabled: fI,
            onClose: function() {
              null === eI || void 0 === eI || eI()
            }
          }), (0, jI.jsx)(HL.f, {})]
        }), (0, jI.jsx)(TI.k, {
          schematicData: XI,
          updateSchematicData: aI,
          publishFormEnabled: fI,
          formEnabled: GI
        }), !0 === XI.gamePublished && (0, jI.jsx)(TI.c, {
          icon: "palette",
          title: AI("worldBuilder:texturePackSection"),
          disabled: !GI,
          children: (0, jI.jsx)(SL, {
            schematicData: XI,
            setTexturePack: LI.setTexturePack,
            initializeTexturePack: LI.initializeTexturePack,
            publishFormEnabled: fI
          })
        })]
      })
    }

    function cL(II) {
      let {
        editor: LI
      } = II;
      const {
        t: eI
      } = (0, SI.C)(), {
        schematicData: AI,
        formEnabled: XI,
        hasUnsavedChanges: KI,
        publishSuspendedUntil: yI
      } = LI, TI = (0, mI.h)(), HI = !0 === AI.gamePublished ? yI : null, vI = XI && KI && null === HI;
      return (0, jI.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== HI && (0, jI.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: TI(HI)
        }), XI && KI && null === HI && (0, jI.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, jI.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), eI("worldBuilder:unsavedChanges")]
        }), (0, jI.jsx)(GI.c, {
          tooltipInner: (0, jI.jsx)("div", {
            className: "SaveButtonTooltip",
            children: eI(XI && !KI ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, jI.jsxs)(aI.f, {
            className: "SaveChangesButton",
            onClick: () => LI.saveSchematic(AI.gamePublished),
            disabled: !vI,
            children: [(0, jI.jsxs)("span", {
              className: XI ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, jI.jsx)(uI.d, {
                name: "wrench"
              }), " ", eI("worldBuilder:saveChanges")]
            }), !XI && (0, jI.jsx)(fI.e, {})]
          })
        })]
      })
    }

    function JL(II) {
      let {
        schematic: LI,
        onSchematicUpdate: eI,
        onClose: XI,
        inSourceWorld: KI,
        presetGameCategory: fI
      } = II;
      const {
        t: GI
      } = (0, SI.C)();

      function uI() {
        null === XI || void 0 === XI || XI()
      }
      const yI = (0, fL.b)(LI, {
        onNavigateAway: uI,
        inSourceWorld: KI,
        presetGameCategory: fI
      });
      return (0, AI.useEffect)((() => {
        null === eI || void 0 === eI || eI(yI.schematicData)
      }), [yI.schematicData, eI]), (0, jI.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, jI.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, jI.jsx)(aI.e, {
            onClick: uI,
            children: GI("worldBuilder:back")
          }), (0, jI.jsx)(TI.c, {
            icon: "rocket-launch",
            title: GI("worldBuilder:actionsSection"),
            disabled: !yI.formEnabled,
            children: (0, jI.jsx)(HI.d, {
              editor: yI
            })
          }), (0, jI.jsx)(vL, {
            editor: yI,
            onClose: uI
          })]
        }), (0, jI.jsx)(cL, {
          editor: yI
        })]
      })
    }

    function BL(II) {
      let {
        schematic: LI,
        onSchematicUpdate: eI,
        onClose: AI,
        inSourceWorld: aI,
        presetGameCategory: KI
      } = II;
      XI.NotificationProvider.showCustomPopup({
        body: II => (0, jI.jsx)(JL, {
          schematic: LI,
          onSchematicUpdate: eI,
          onClose: II,
          inSourceWorld: aI,
          presetGameCategory: KI
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: AI,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7842: (II, LI, eI) => {
    eI.d(LI, {
      d: () => cI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1438),
      SI = eI(1771),
      fI = eI(1853),
      GI = eI(1745),
      uI = eI(1864),
      yI = eI(7847),
      TI = eI(1743),
      HI = eI(7859),
      vI = eI(1336);

    function cI(II) {
      let {
        editor: LI,
        className: eI,
        publishRefusal: XI = null
      } = II;
      const {
        t: cI
      } = (0, KI.C)(), {
        schematicData: JI,
        formEnabled: BI,
        publishFormEnabled: hI,
        publishSuspendedUntil: pI
      } = LI, zI = !BI || !hI, dI = (0, HI.h)(), [CI, wI] = (0, AI.useState)(!1), mI = () => {
        wI(!1)
      };
      return (0, vI.jsxs)("div", {
        className: aI()("PublishButtonContainer", eI),
        children: [LI.canEditSourceWorld && (0, vI.jsxs)(fI.f, {
          onClick: LI.editSourceWorld,
          disabled: !BI,
          children: [(0, vI.jsx)(SI.d, {
            name: "edit"
          }), " ", cI("worldBuilder:editSourceWorld")]
        }), !JI.gamePublished && (0, vI.jsx)(GI.c, {
          tooltipInner: (0, vI.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== XI && void 0 !== XI ? XI : cI("worldBuilder:publishAsGameDescription")
          }),
          children: (0, vI.jsxs)(fI.k, {
            onClick: () => {
              if (!0 !== JI.isStarterAutoExport) return LI.saveSchematic(!0);
              wI(!0)
            },
            disabled: zI || null !== XI || null !== pI,
            children: [(0, vI.jsx)(SI.d, {
              name: "rocket-launch"
            }), " ", cI("worldBuilder:publishAsGame"), " ", (0, vI.jsx)(SI.d, {
              name: "info-circle"
            })]
          })
        }), !0 === JI.gamePublished && (0, vI.jsxs)(vI.Fragment, {
          children: [(0, vI.jsx)(GI.c, {
            tooltipInner: (0, vI.jsx)("div", {
              className: "PublishButtonTooltip",
              children: cI("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, vI.jsxs)(fI.N, {
              onClick: LI.unpublishSchematic,
              disabled: zI,
              children: [(0, vI.jsx)(SI.d, {
                name: "rocket-launch"
              }), " ", cI("worldBuilder:unpublishAsGame"), " ", (0, vI.jsx)(SI.d, {
                name: "info-circle"
              })]
            })
          }), (0, vI.jsxs)(fI.f, {
            onClick: LI.playGame,
            disabled: zI,
            children: [(0, vI.jsx)(SI.d, {
              name: "joystick"
            }), " ", cI("general:playGame")]
          })]
        }), !BI && (0, vI.jsx)(uI.e, {
          loaderType: "Secondary"
        }), !JI.gamePublished && null !== pI && (0, vI.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: dI(pI)
        }), LI.askingPublishingPolicy && (0, vI.jsx)(yI.b, {
          onAnswer: LI.answerPublishingPolicy
        }), CI && (0, vI.jsx)(TI.j, {
          close: mI,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: mI
          }
        })]
      })
    }
  },
  7897: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      h: () => aI
    });
    var AI = eI(1451),
      XI = eI(1905);
    async function aI(II, LI) {
      try {
        return await XI.b.getGame(II, LI, !0)
      } catch (eI) {
        if ((0, XI.c)(eI)) throw eI;
        return console.error("Failed to get game, asking again", eI), await XI.b.getGame(II, LI, !0)
      }
    }
    async function KI(II) {
      const LI = await fetch(`${AI.clientSideServerUrls.s3Url}/${II}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === LI.status || 403 === LI.status) return null;
      if (!LI.ok) throw new Error(`Failed to download the texture pack (${LI.status})`);
      return await LI.json()
    }
  },
  7859: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      f: () => fI,
      h: () => GI
    });
    var AI = eI(73),
      XI = eI(1905),
      aI = eI(1438),
      KI = eI(1367);

    function SI() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: LI
      } = (0, KI.d)(), [eI, aI] = (0, AI.useState)((() => ({
        loading: II && LI.isLoggedIn(),
        eligibility: null
      })));
      if ((0, AI.useEffect)((() => {
          if (!II || !LI.isLoggedIn()) return void aI({
            loading: !1,
            eligibility: null
          });
          let eI = !1;
          return XI.b.getCreatorEligibility(LI).then((II => {
            eI || aI({
              loading: !1,
              eligibility: II
            })
          })).catch((II => {
            console.warn("Failed to load creator eligibility", II), eI || aI({
              loading: !1,
              eligibility: null
            })
          })), () => {
            eI = !0
          }
        }), [LI, II]), null === eI.eligibility) return eI;
      const SI = Date.now(),
        {
          thumbnailUploadWait: fI,
          publishSuspendedUntil: GI
        } = eI.eligibility;
      return {
        loading: eI.loading,
        eligibility: {
          thumbnailUploadWait: null !== fI && fI.until > SI ? fI : null,
          publishSuspendedUntil: null !== GI && GI > SI ? GI : null
        }
      }
    }

    function fI() {
      const {
        t: II,
        selectedLanguage: LI
      } = (0, aI.C)();
      return (eI, AI) => II(eI, {
        date: (0, aI.c)(LI.code, eI, AI, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function GI() {
      const {
        t: II,
        selectedLanguage: LI
      } = (0, aI.C)();
      return eI => {
        const AI = "worldBuilder:publishSuspended";
        return II(AI, {
          date: (0, aI.c)(LI.code, AI, eI, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  7946: (II, LI, eI) => {
    eI.d(LI, {
      b: () => pI
    });
    var AI = eI(73),
      XI = eI(139),
      aI = eI(733),
      KI = eI(707),
      SI = eI(3838),
      fI = eI(1957),
      GI = eI(26),
      uI = eI(2532),
      yI = eI(1905),
      TI = eI(3015),
      HI = eI(1736),
      vI = eI(2120),
      cI = eI(1367),
      JI = eI(1921),
      BI = eI(7859);

    function hI(II, LI) {
      return {
        schematicId: II.schematicId,
        name: II.name,
        description: II.description,
        gamePublished: LI,
        gameCategory: II.gameCategory,
        defaultGamemode: II.defaultGamemode,
        voidDeathHeight: II.voidDeathHeight,
        disableKeepInventory: II.disableKeepInventory,
        disableTpRequests: II.disableTpRequests,
        disableLobbySpawn: II.disableLobbySpawn,
        disableMobs: II.disableMobs,
        disableSpawnProtection: II.disableSpawnProtection,
        disableFallDamage: II.disableFallDamage,
        worldBorder: II.worldBorder,
        hideLobbyCode: II.hideLobbyCode,
        enableSmpMarketplace: II.enableSmpMarketplace,
        enableSurvivalGuns: II.enableSurvivalGuns,
        enableSpawnReset: II.enableSpawnReset,
        enableDayNight: II.enableDayNight,
        persistWorld: II.persistWorld,
        persistInventory: II.persistInventory
      }
    }

    function pI(II) {
      var LI, eI;
      let {
        onNavigateAway: pI,
        inSourceWorld: zI = !1,
        canManage: dI = !0,
        presetGameCategory: CI = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: wI
      } = (0, cI.d)(), mI = (0, JI.useNavigatePreserveSearch)(), [UI, sI] = (0, AI.useState)({
        ...II,
        gameCategory: null !== CI && void 0 !== CI ? CI : II.gameCategory
      }), [WI, FI] = (0, AI.useState)("Enter"), [lI, nI] = (0, AI.useState)(void 0), [DI, OI] = (0, AI.useState)(!1), MI = (0, AI.useRef)(hI(II, II.gamePublished)), NI = (0, AI.useRef)(void 0), ZI = "Enter" === WI, jI = null !== (LI = null === (eI = (0, BI.b)(dI).eligibility) || void 0 === eI ? void 0 : eI.publishSuspendedUntil) && void 0 !== LI ? LI : null, QI = wI.playerHasRank("developer") || wI.playerHasRank("admin") || "Enter" === WI && !1 !== UI.schematicContainsSpawnBlock, iI = void 0 !== lI && lI !== NI.current || JSON.stringify(hI(UI, UI.gamePublished)) !== JSON.stringify(MI.current);

      function VI(II, LI) {
        sI((eI => ({
          ...eI,
          [II]: LI
        })))
      }
      const EI = (0, AI.useCallback)((II => {
        NI.current = II, nI(II)
      }), []);

      function xI() {
        return (0, fI.u)((0, aI.D)(UI.schematicId), UI)
      }

      function YI(II, LI) {
        FI("Loading");
        const eI = hI(UI, II),
          AI = lI !== NI.current ? lI : void 0;
        yI.b.updateSchematic(wI, eI, AI, LI).then((LI => {
          let {
            customTexturePackKey: AI
          } = LI;
          FI("Success"), VI("customTexturePackKey", AI), MI.current = eI, NI.current = void 0, nI(void 0), !II || UI.gamePublished || pI || vI.i.showGamePublished(UI.name, xI()), setTimeout((() => {
            VI("gamePublished", II), FI("Enter")
          }), 1e3)
        })).catch((II => {
          if (II instanceof KI.d && II.errorMessageForUser === SI.H && void 0 === LI) return FI("Enter"), void OI(!0);
          var eI;
          (console.error("Failed to save schematic:", II), FI("Error"), II instanceof KI.d && II.errorMessageForUser) && HI.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: II.errorMessageForUser,
            textOpts: {
              subtitle: null !== (eI = II.errorMessageTranslationParams) && void 0 !== eI ? eI : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            FI("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: UI,
        updateSchematicData: VI,
        setTexturePack: nI,
        initializeTexturePack: EI,
        updateState: WI,
        formEnabled: ZI,
        publishFormEnabled: QI,
        hasUnsavedChanges: iI,
        publishSuspendedUntil: jI,
        canEditSourceWorld: !zI,
        saveSchematic: YI,
        unpublishSchematic: function() {
          HI.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((II => {
            !0 === II && YI(!1)
          }))
        },
        askingPublishingPolicy: DI,
        answerPublishingPolicy: function(II) {
          OI(!1), II && YI(!0, SI.J)
        },
        editSourceWorld: function() {
          FI("Loading"), TI.e.getSourceWorld(UI.schematicId).then((II => {
            uI.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, GI.m)("other"), mI((0, XI.d)("classic", II)), null === pI || void 0 === pI || pI()
          })).catch((II => {
            console.error("Failed to get source world:", II), FI("Error"), setTimeout((() => {
              FI("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          uI.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), mI(xI()), null === pI || void 0 === pI || pI()
        }
      }
    }
  },
  7851: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(6877),
      SI = eI(1336);

    function fI(II) {
      let {
        children: LI,
        className: eI,
        padDefaultFocus: XI = !1,
        onScrolledToEnd: fI
      } = II;
      const GI = (0, AI.useRef)(null),
        {
          after: uI
        } = (0, KI.g)(GI, "y");
      return (0, AI.useEffect)((() => {
        uI || null === fI || void 0 === fI || fI()
      }), [uI, fI]), (0, SI.jsx)("div", {
        ref: GI,
        className: aI()("ScrollToEndText", eI, {
          ScrollToEndTextMoreBelow: uI
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": XI || void 0,
        children: LI
      })
    }
  },
  7831: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);