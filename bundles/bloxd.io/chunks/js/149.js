export const id = 149;
export const ids = [149];
export const modules = {
  8842: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => nC,
      g: () => pC,
      j: () => MC
    });
    var IC = zC(1644),
      wC = (zC(8850), zC(1598)),
      cC = zC(1420),
      gC = zC.n(cC),
      yC = zC(1889),
      kC = (zC(81), zC(7639)),
      GC = zC(1918),
      vC = zC(1449);

    function pC(CC) {
      let {
        children: FC,
        label: zC,
        className: cC,
        circleInfoText: kC,
        disabled: pC,
        onLabelClick: nC
      } = CC;
      const {
        t: MC
      } = (0, wC.D)(), NC = (0, vC.jsxs)(IC.d, {
        level: 2,
        surface: "panel",
        className: gC()("Label", {
          ClickableLabel: void 0 !== nC
        }),
        "data-click-sound": void 0 === nC || pC ? void 0 : "on",
        onClick: nC,
        children: [MC(zC), kC && (0, vC.jsx)(GC.d, {
          name: "circle-info"
        })]
      });
      return (0, vC.jsxs)("div", {
        className: gC()("LabeledInput", {
          [cC]: cC,
          DisabledLabelInput: pC
        }),
        children: [kC && (0, vC.jsx)(yC.g, {
          tooltipInner: (0, vC.jsx)("div", {
            className: "LabeledInputTooltip",
            children: MC(kC)
          }),
          children: NC
        }), !kC && NC, FC]
      })
    }

    function nC(CC) {
      let {
        checked: FC,
        setChecked: zC,
        disabled: wC = !1,
        ariaLabel: cC
      } = CC;
      return (0, vC.jsx)(IC.d, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": wC || void 0,
        onClick: CC => {
          wC || zC(!FC)
        },
        children: (0, vC.jsx)(kC.c, {
          checked: FC,
          onChange: CC => {
            zC(CC.target.checked)
          },
          disabled: wC,
          ariaLabel: cC
        })
      })
    }

    function MC(CC) {
      let {
        checked: FC,
        setChecked: zC,
        disabled: IC
      } = CC;
      return (0, vC.jsx)("div", {
        className: gC()("SwitchContainer", {
          SwitchContainerDisabled: IC
        }),
        "data-click-sound": IC ? void 0 : "on",
        onClick: () => {
          IC || zC(!FC)
        },
        children: (0, vC.jsx)(kC.c, {
          checked: FC,
          onChange: CC => {
            zC(CC.target.checked)
          },
          disabled: !!IC
        })
      })
    }
  },
  8857: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => vC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(8861),
      gC = zC(1598),
      yC = zC(1644),
      kC = zC(1449);
    const GC = [...cC.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function vC(CC) {
      const {
        disabled: FC,
        hideWrapper: zC
      } = CC, {
        t: IC
      } = (0, gC.D)(), wC = (CC.advancedMode ? GC.map((FC => [FC, CC.callbacks[FC]])) : cC.h.map((FC => [FC, CC.callbacks[FC]]))).map((CC => {
        let [zC, IC] = CC;
        return (0, kC.jsx)(pC, {
          plugin: zC,
          callbacks: IC,
          disabled: FC
        }, zC)
      }));
      return zC ? (0, kC.jsx)("div", {
        className: "PluginsGrid",
        children: wC
      }) : (0, kC.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, kC.jsx)("div", {
          className: "SectionTitle",
          children: IC("worldBuilder:pluginsSection")
        }), (0, kC.jsx)(yC.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: wC
        })]
      })
    }

    function pC(CC) {
      let {
        plugin: FC,
        callbacks: {
          isEnabled: zC,
          gR: IC
        },
        disabled: cC
      } = CC;
      const {
        t: GC
      } = (0, gC.D)(), vC = zC();
      return (0, kC.jsxs)(yC.d, {
        level: 2,
        className: wC()("PluginCard", {
          PluginCardEnabled: vC,
          PluginCardDisabledForm: cC
        }),
        "data-pad-focusable": !0,
        "aria-disabled": cC || void 0,
        onClick: () => {
          cC || IC(!vC)
        },
        children: [(0, kC.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, kC.jsx)("img", {
            src: `/textures/games/classic/customGames/${FC}.png`,
            alt: FC
          })
        }), (0, kC.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, kC.jsx)("div", {
            className: "PluginCardTitle",
            children: GC(nC[FC])
          }), (0, kC.jsx)("div", {
            className: "PluginCardDescription",
            children: GC(MC[FC])
          })]
        }), (0, kC.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: GC(vC ? "general:on" : "general:off")
        })]
      })
    }
    const nC = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      MC = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8884: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => GC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1598),
      gC = zC(1918),
      yC = zC(1449);

    function kC(CC) {
      let {
        textKey: FC,
        allowed: zC
      } = CC;
      const {
        t: IC
      } = (0, cC.D)();
      return (0, yC.jsxs)("li", {
        className: wC()("PolicyListItem", zC ? "Allowed" : "NotAllowed"),
        children: [(0, yC.jsx)(gC.d, {
          name: zC ? "check" : "x"
        }), (0, yC.jsx)("span", {
          children: IC(FC)
        })]
      })
    }

    function GC(CC) {
      let {
        allowed: FC,
        notAllowed: zC
      } = CC;
      return (0, yC.jsxs)("ul", {
        className: "PolicyList",
        children: [FC.map((CC => (0, yC.jsx)(kC, {
          textKey: CC,
          allowed: !0
        }, CC))), zC.map((CC => (0, yC.jsx)(kC, {
          textKey: CC,
          allowed: !1
        }, CC)))]
      })
    }
  },
  8870: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => tC,
      f: () => JC
    });
    var IC = zC(81),
      wC = zC(3929),
      cC = zC(1598),
      gC = zC(8842),
      yC = zC(1918),
      kC = zC(1880),
      GC = zC(1992),
      vC = zC(8875),
      pC = zC(8884),
      nC = zC(1449);
    const MC = wC.E.map((CC => `worldBuilder:publishingPolicy_${CC}`)),
      NC = Object.keys(wC.G).map((CC => `worldBuilder:publishingPolicy_${CC}`));

    function iC(CC) {
      let {
        onScrolledToEnd: FC
      } = CC;
      return (0, nC.jsx)(vC.c, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: FC,
        children: (0, nC.jsx)(pC.d, {
          allowed: MC,
          notAllowed: NC
        })
      })
    }

    function tC(CC) {
      let {
        onAnswer: FC
      } = CC;
      const [zC, wC] = (0, IC.useState)(!1), [cC, yC] = (0, IC.useState)(!1), GC = (0, IC.useCallback)((() => {
        yC(!0)
      }), []);
      return (0, nC.jsxs)(kC.f, {
        close: () => {
          FC(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !zC,
          onClick: () => {
            FC(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            FC(!1)
          }
        },
        children: [(0, nC.jsx)(iC, {
          onScrolledToEnd: GC
        }), (0, nC.jsx)(gC.g, {
          className: "PublishingPolicyAgree",
          label: cC ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !cC,
          onLabelClick: () => {
            wC(!zC)
          },
          children: (0, nC.jsx)(gC.e, {
            checked: zC,
            setChecked: wC,
            disabled: !cC
          })
        })]
      })
    }

    function JC() {
      const {
        t: CC
      } = (0, cC.D)(), [FC, zC] = (0, IC.useState)(!1);
      return (0, nC.jsxs)(nC.Fragment, {
        children: [(0, nC.jsxs)(GC.bb, {
          className: "PublishingPolicyLink",
          onClick: () => {
            zC(!0)
          },
          children: [(0, nC.jsx)(yC.d, {
            name: "shield-halved"
          }), " ", CC("worldBuilder:publishingPolicy")]
        }), FC && (0, nC.jsx)(kC.f, {
          close: () => {
            zC(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, nC.jsx)(iC, {})
        })]
      })
    }
  },
  8835: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => iC,
      e: () => tC,
      f: () => fC
    });
    zC(81);
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(481),
      gC = zC(8861),
      yC = zC(830),
      kC = zC(8842),
      GC = zC(6171),
      vC = zC(1918),
      pC = zC(1598),
      nC = zC(8857),
      MC = zC(1644),
      NC = zC(1449);

    function iC(CC) {
      let {
        icon: FC,
        title: zC,
        disabled: IC,
        children: cC
      } = CC;
      return (0, NC.jsxs)(MC.d, {
        level: 3,
        surface: "control",
        className: wC()("ManageCard", {
          ManageCardDisabled: IC
        }),
        children: [(0, NC.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, NC.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, NC.jsx)(vC.d, {
              name: FC
            })
          }), (0, NC.jsx)("div", {
            children: (0, NC.jsx)("h2", {
              className: "ManageCardTitle",
              children: zC
            })
          })]
        }), (0, NC.jsxs)("div", {
          className: "ManageCardBody",
          children: [cC, IC && (0, NC.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function tC(CC) {
      let {
        label: FC,
        caption: zC,
        problem: IC,
        children: wC
      } = CC;
      return (0, NC.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== FC && (0, NC.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: FC
        }), wC, IC && (0, NC.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: IC
        }), !IC && zC && (0, NC.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: zC
        })]
      })
    }

    function JC(CC) {
      let {
        label: FC,
        caption: zC,
        disabled: IC,
        children: cC
      } = CC;
      return (0, NC.jsxs)("div", {
        className: wC()("ManageField", {
          ManageFieldDisabled: IC
        }),
        children: [(0, NC.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, NC.jsx)("div", {
            className: "ManageFieldLabel",
            children: FC
          }), (0, NC.jsx)("div", {
            className: "ManageFieldCaption",
            children: zC
          })]
        }), (0, NC.jsx)("div", {
          className: "ManageFieldControl",
          children: cC
        })]
      })
    }

    function fC(CC) {
      var FC, zC;
      let {
        schematicData: IC,
        updateSchematicData: wC,
        publishFormEnabled: vC,
        formEnabled: MC
      } = CC;
      const {
        t: tC
      } = (0, pC.D)(), fC = !vC, UC = {
        tpRequests: {
          isEnabled: () => !IC.disableTpRequests,
          gR: CC => wC("disableTpRequests", !CC)
        },
        spawnProtection: {
          isEnabled: () => !IC.disableSpawnProtection,
          gR: CC => wC("disableSpawnProtection", !CC)
        },
        spawnReset: {
          isEnabled: () => !!IC.enableSpawnReset,
          gR: CC => wC("enableSpawnReset", CC)
        },
        smpMarketplace: {
          isEnabled: () => !!IC.enableSmpMarketplace,
          gR: CC => wC("enableSmpMarketplace", CC)
        },
        survivalGuns: {
          isEnabled: () => !!IC.enableSurvivalGuns,
          gR: CC => wC("enableSurvivalGuns", CC)
        },
        fallDamage: {
          isEnabled: () => !IC.disableFallDamage,
          gR: CC => wC("disableFallDamage", !CC)
        },
        dayNight: {
          isEnabled: () => !!IC.enableDayNight,
          gR: CC => wC("enableDayNight", CC)
        }
      };
      return (0, NC.jsxs)(NC.Fragment, {
        children: [!1 === IC.schematicContainsSpawnBlock && (0, NC.jsx)("div", {
          className: "ManageWarningBanner",
          children: tC("worldBuilder:mustContainSpawnBlock")
        }), (0, NC.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, NC.jsxs)(iC, {
            icon: "globe",
            title: tC("worldBuilder:worldRulesSection"),
            disabled: !MC,
            children: [(0, NC.jsx)(JC, {
              label: tC("classic:defaultGamemode"),
              caption: tC("classic:defaultGamemodeDescription"),
              disabled: fC,
              children: (0, NC.jsx)(GC.d, {
                controlClassName: "ManageDropdown",
                options: gC.t.map((CC => ({
                  value: CC,
                  label: cC.z[CC]
                }))),
                value: IC.defaultGamemode,
                onChange: CC => wC("defaultGamemode", CC.value)
              })
            }), (0, NC.jsx)(JC, {
              label: tC("classic:voidDeathHeight"),
              caption: tC("classic:voidDeathHeightDescription"),
              disabled: fC,
              children: (0, NC.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, NC.jsx)("input", {
                  type: "number",
                  max: yC.A,
                  value: null !== (FC = IC.voidDeathHeight) && void 0 !== FC ? FC : "",
                  onChange: CC => {
                    const FC = parseInt(CC.target.value);
                    wC("voidDeathHeight", FC)
                  }
                }), (0, NC.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: tC("worldBuilder:blocksUnit")
                })]
              })
            }), (0, NC.jsx)(JC, {
              label: tC("classic:worldBorder"),
              caption: tC("classic:worldBorderDescription"),
              disabled: fC,
              children: (0, NC.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, NC.jsx)("input", {
                  type: "number",
                  min: yC.H,
                  max: yC.B,
                  placeholder: tC("worldBuilder:noWorldBorderLimit"),
                  value: null !== (zC = IC.worldBorder) && void 0 !== zC ? zC : "",
                  onChange: CC => {
                    const FC = parseInt(CC.target.value);
                    wC("worldBorder", isNaN(FC) ? null : FC)
                  }
                }), (0, NC.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: tC("worldBuilder:blocksUnit")
                })]
              })
            }), (0, NC.jsx)(JC, {
              label: tC("classic:disableMobs"),
              caption: tC("classic:disableMobsDescription"),
              disabled: fC,
              children: (0, NC.jsx)(kC.j, {
                checked: IC.disableMobs,
                setChecked: CC => wC("disableMobs", CC),
                disabled: fC
              })
            })]
          }), (0, NC.jsxs)(iC, {
            icon: "user-group",
            title: tC("worldBuilder:playerAndLobbySection"),
            disabled: !MC,
            children: [(0, NC.jsx)(JC, {
              label: tC("classic:disableKeepInventory"),
              caption: tC("classic:disableKeepInventoryDescription"),
              disabled: fC,
              children: (0, NC.jsx)(kC.j, {
                checked: IC.disableKeepInventory,
                setChecked: CC => wC("disableKeepInventory", CC),
                disabled: fC
              })
            }), (0, NC.jsx)(JC, {
              label: tC("classic:persistInventory"),
              caption: tC("classic:persistInventoryDescription"),
              disabled: fC,
              children: (0, NC.jsx)(GC.d, {
                controlClassName: "ManageDropdown",
                options: gC.i.map((CC => ({
                  value: CC,
                  label: cC.j[CC]
                }))),
                value: IC.persistInventory,
                onChange: CC => wC("persistInventory", CC.value)
              })
            }), (0, NC.jsx)(JC, {
              label: tC("classic:persistWorld"),
              caption: tC("classic:persistWorldDescription"),
              disabled: fC,
              children: (0, NC.jsx)(kC.j, {
                checked: IC.persistWorld,
                setChecked: CC => wC("persistWorld", CC),
                disabled: fC
              })
            }), (0, NC.jsx)(JC, {
              label: tC("classic:disableLobbySpawn"),
              caption: tC("classic:disableLobbySpawnDescription"),
              disabled: fC,
              children: (0, NC.jsx)(kC.j, {
                checked: IC.disableLobbySpawn,
                setChecked: CC => wC("disableLobbySpawn", CC),
                disabled: fC
              })
            }), (0, NC.jsx)(JC, {
              label: tC("classic:hideLobbyCode"),
              caption: tC("classic:hideLobbyCodeDescription"),
              disabled: fC,
              children: (0, NC.jsx)(kC.j, {
                checked: IC.hideLobbyCode,
                setChecked: CC => wC("hideLobbyCode", CC),
                disabled: fC
              })
            })]
          })]
        }), (0, NC.jsx)(iC, {
          icon: "layer-group",
          title: tC("worldBuilder:pluginsSection"),
          disabled: !MC,
          children: (0, NC.jsx)(nC.d, {
            callbacks: UC,
            disabled: fC,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8828: (CC, FC, zC) => {
    zC.d(FC, {
      h: () => WF,
      e: () => PF,
      g: () => SF,
      j: () => VF
    });
    var IC = zC(81),
      wC = zC(1874),
      cC = zC(1992),
      gC = zC(2346),
      yC = zC(1598),
      kC = zC(2009),
      GC = zC(1889),
      vC = zC(1918),
      pC = zC(810),
      nC = zC(8835),
      MC = zC(8864),
      NC = zC(1420),
      iC = zC.n(NC),
      tC = zC(2148),
      JC = zC(2052),
      fC = zC(3209),
      UC = zC(1473),
      SC = zC(8811),
      PC = zC(8895),
      WC = zC(7639),
      VC = zC(2e3),
      aC = zC(8888),
      HC = zC(8884),
      RC = zC(1692),
      OC = zC(2511),
      bC = zC(453),
      xC = zC(2285);
    const ZC = 2048,
      EC = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      QC = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class DC extends Error {}
    class uC extends Error {}
    class qC extends Error {}

    function dC(CC, FC) {
      const zC = Math.min(1, ZC / Math.max(CC, FC));
      return {
        width: Math.max(1, Math.round(CC * zC)),
        height: Math.max(1, Math.round(FC * zC))
      }
    }

    function hC(CC, FC) {
      if (CC instanceof DC) return {
        key: "thumbnail:portraitImagesNotAllowed",
        reportCode: null
      };
      if (CC instanceof uC) return {
        key: "thumbnail:couldNotCompressImage",
        reportCode: null
      };
      if (CC instanceof qC) {
        const CC = FC.name.toLowerCase();
        return QC.has(FC.type) || EC.some((FC => CC.endsWith(FC))) ? {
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

    function TC(CC) {
      var FC;
      if (CC instanceof bC.b && CC.errorMessageForUser) return {
        key: CC.errorMessageForUser,
        params: null !== (FC = CC.errorMessageTranslationParams) && void 0 !== FC ? FC : void 0,
        reportCode: null
      };
      const zC = `thumbnail_upload_${(0,xC.i)(CC)}`;
      return CC instanceof bC.b && 429 === CC.httpCode ? {
        key: "homePage:changeNameTooFast",
        reportCode: zC
      } : (0, xC.e)(CC) ? {
        key: "homePage:onboardingNameNoAccount",
        reportCode: zC
      } : {
        key: "thumbnail:failedToUploadImage",
        reportCode: zC
      }
    }
    var BC = zC(1449);
    const XC = 50,
      mC = .3;

    function LC(CC) {
      return new Promise(((FC, zC) => {
        const IC = new FileReader;
        IC.onload = () => FC(IC.result), IC.onerror = () => {
          var CC;
          return zC(null !== (CC = IC.error) && void 0 !== CC ? CC : new Error("Couldn't read the file"))
        }, IC.readAsDataURL(CC)
      }))
    }

    function lC(CC, FC) {
      const zC = document.createElement("canvas"),
        {
          width: IC,
          height: wC
        } = dC(CC.naturalWidth, CC.naturalHeight);
      zC.width = IC, zC.height = wC;
      const cC = zC.getContext("2d");
      if (!cC) throw new Error(`No 2d context for a ${IC}x${wC} canvas`);
      cC.imageSmoothingQuality = "high", cC.drawImage(CC, 0, 0, IC, wC);
      let gC = .92,
        yC = zC.toDataURL("image/jpeg", gC);
      for (; .75 * yC.length > FC && gC > .05;) gC -= .05, yC = zC.toDataURL("image/jpeg", gC);
      if (!yC.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${IC}x${wC} canvas`);
      return {
        dataUrl: yC,
        finalQuality: gC
      }
    }

    function eC(CC) {
      return new Promise(((FC, zC) => {
        const IC = new Image;
        IC.onload = () => FC(IC), IC.onerror = () => zC(new qC("Failed to load image")), IC.src = CC
      }))
    }
    async function sC(CC) {
      const FC = await LC(CC),
        zC = await eC(FC);
      if (0 === zC.naturalWidth || 0 === zC.naturalHeight) throw new qC(`Image has no size (${zC.naturalWidth}x${zC.naturalHeight})`);
      if (zC.naturalHeight > zC.naturalWidth) throw new DC;
      const IC = 1024 * XC,
        {
          dataUrl: wC,
          finalQuality: cC
        } = lC(zC, IC);
      if (Math.ceil(.75 * wC.length) > IC) throw new uC;
      return {
        base64Jpg: wC,
        heavilyCompressed: cC < mC
      }
    }

    function jC(CC) {
      var FC;
      let {
        schematicId: zC,
        hasReadUploadPolicy: wC,
        onPolicyValidationError: kC,
        onThumbnailReady: GC
      } = CC;
      const {
        t: nC
      } = (0, yC.D)(), [MC, NC] = (0, IC.useState)(null), [tC, JC] = (0, IC.useState)(""), [fC, UC] = (0, IC.useState)(""), [SC, VC] = (0, IC.useState)(!0), [aC, HC] = (0, IC.useState)(!1), RC = (0, IC.useRef)(!1), [bC, xC] = (0, IC.useState)(null), [ZC, QC] = (0, IC.useState)(!1), [DC, uC] = (0, IC.useState)(!1), qC = (0, IC.useRef)(0), dC = CC => (xC(null), QC(!1), NC(null), JC(CC), ++qC.current), {
        getRootProps: XC,
        getInputProps: mC,
        isDragActive: LC
      } = (0, PC.e)({
        accept: {
          "image/*": EC
        },
        multiple: !1,
        onDropRejected: CC => {
          CC.some((CC => CC.errors.some((CC => "file-invalid-type" === CC.code)))) && (dC(""), xC(nC("feedback:fileTypeImages")))
        },
        onDrop: async CC => {
          if (0 === CC.length) return;
          const FC = CC[0],
            zC = dC(FC.name);
          try {
            const CC = await sC(FC);
            if (zC !== qC.current) return;
            NC(CC), QC(CC.heavilyCompressed)
          } catch (IC) {
            if (zC !== qC.current) return;
            const CC = hC(IC, FC);
            null !== CC.reportCode && (0, OC.reportClientError)("uncaught", IC, CC.reportCode), xC(nC(CC.key, CC.params))
          }
        },
        useFsAccessApi: !1
      }), lC = tC.length <= 30 ? tC : `${tC.slice(0,27)}...`, eC = null !== (FC = null === MC || void 0 === MC ? void 0 : MC.base64Jpg) && void 0 !== FC ? FC : null, jC = fC.trim(), KC = jC.length >= pC.j && jC.length <= pC.i, YC = DC && !MC && !bC, rC = DC && !KC;
      return (0, BC.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, BC.jsxs)("div", {
          ...XC({
            className: iC()("ThumbnailUploadDropzone", {
              ActiveDrag: LC,
              ValidationError: YC
            })
          }),
          children: [(0, BC.jsx)("input", {
            ...mC()
          }), !LC && eC ? (0, BC.jsxs)(BC.Fragment, {
            children: [(0, BC.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, BC.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, BC.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, BC.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, BC.jsx)("img", {
                    src: eC,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, BC.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, BC.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, BC.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, BC.jsx)("img", {
                    src: eC,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, BC.jsxs)("div", {
              children: [(0, BC.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: lC
              }), (0, BC.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: nC("thumbnail:preview")
              })]
            })]
          }) : (0, BC.jsxs)(BC.Fragment, {
            children: [(0, BC.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, BC.jsx)(vC.d, {
                name: "image"
              })
            }), (0, BC.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: nC("thumbnail:dragImageHere")
            })]
          })]
        }), YC && (0, BC.jsx)("div", {
          className: "ThumbnailUploadError",
          children: nC("thumbnail:imageRequired")
        }), (0, BC.jsx)(gC.e, {
          className: iC()("ThumbnailUploadNameInput", {
            ValidationError: rC
          }),
          placeholderText: nC("thumbnail:thumbnailName"),
          defaultValue: fC,
          onValueChange: CC => {
            UC(CC)
          },
          maxLength: pC.i
        }), rC && (0, BC.jsx)("div", {
          className: "ThumbnailUploadError",
          children: nC("thumbnail:nameRequired", {
            min: pC.j,
            max: pC.i
          })
        }), (0, BC.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, BC.jsx)(WC.c, {
            checked: SC,
            onChange: CC => {
              VC(CC.target.checked)
            }
          }), nC("thumbnail:setAsThumbnailOnceApproved")]
        }), ZC && (0, BC.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: nC("thumbnail:heavyCompressionWarning")
        }), bC && (0, BC.jsx)("div", {
          className: "ThumbnailUploadError",
          children: bC
        }), (0, BC.jsx)(cC.q, {
          disabled: aC,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (uC(!0), !RC.current && MC && KC && wC) {
              RC.current = !0, HC(!0), xC(null);
              try {
                await GC(MC.base64Jpg, jC, SC ? zC : null)
              } catch (CC) {
                const FC = TC(CC);
                null !== FC.reportCode && (0, OC.reportClientError)("uncaught", CC, FC.reportCode), xC(nC(FC.key, FC.params))
              } finally {
                RC.current = !1, HC(!1)
              }
            } else wC || kC()
          },
          children: nC(aC ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const KC = 2e3;

    function YC(CC) {
      let {
        schematicId: FC,
        ownedThumbnailCount: zC,
        onClose: wC,
        onThumbnailReady: cC
      } = CC;
      const {
        t: gC
      } = (0, yC.D)(), {
        userContext: GC
      } = (0, UC.d)(), [nC, MC] = (0, IC.useState)(!1), [NC, tC] = (0, IC.useState)(!1), [JC, fC] = (0, IC.useState)(!1), SC = (0, IC.useRef)(), {
        loading: PC,
        eligibility: OC
      } = (0, aC.d)(), bC = (0, aC.e)();
      (0, IC.useEffect)((() => () => {
        clearTimeout(SC.current)
      }), []);
      const xC = [];
      GC.isLoggedIn() || xC.push(gC("thumbnail:mustBeLoggedInToUpload")), zC >= pC.P && xC.push(gC("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: pC.P
      }));
      const ZC = null === OC || void 0 === OC ? void 0 : OC.thumbnailUploadWait;
      if (ZC && xC.push(bC("accountAge" === ZC.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", ZC.until)), !nC && xC.length > 0) return (0, BC.jsxs)(BC.Fragment, {
        children: [(0, BC.jsx)(RC.c, {
          role: "heading",
          "aria-level": 1,
          children: gC("thumbnail:cannotUploadThumbnail")
        }), (0, BC.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: xC.map((CC => (0, BC.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, BC.jsx)(vC.d, {
              name: "triangle-exclamation"
            }), (0, BC.jsx)("span", {
              children: CC
            })]
          }, CC)))
        })]
      });
      if (PC) return (0, BC.jsxs)(BC.Fragment, {
        children: [(0, BC.jsx)(RC.c, {
          role: "heading",
          "aria-level": 1,
          children: gC("thumbnail:uploadThumbnail")
        }), (0, BC.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, BC.jsx)(kC.b, {})
        })]
      });
      return (0, BC.jsxs)(BC.Fragment, {
        children: [(0, BC.jsx)(RC.c, {
          role: "heading",
          "aria-level": 1,
          children: gC("thumbnail:uploadThumbnail")
        }), (0, BC.jsxs)("div", {
          className: iC()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: nC
          }),
          children: [nC && (0, BC.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, BC.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, BC.jsx)(vC.d, {
                name: "check"
              }), (0, BC.jsx)(VC.e, {})]
            }), (0, BC.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: gC("thumbnail:thumbnailUploaded")
            })]
          }), (0, BC.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, BC.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, BC.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: gC("thumbnail:chooseImage", {
                  maxSizeKb: XC
                })
              }), (0, BC.jsx)(jC, {
                schematicId: FC,
                hasReadUploadPolicy: NC,
                onPolicyValidationError: () => {
                  fC(!0)
                },
                onThumbnailReady: async (CC, FC, zC) => {
                  await cC(CC, FC, zC), MC(!0), SC.current = setTimeout(wC, KC)
                }
              })]
            }), (0, BC.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, BC.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: gC("thumbnail:uploadPolicy")
              }), (0, BC.jsx)(HC.d, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, BC.jsxs)("label", {
                className: iC()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: JC && !NC
                }),
                children: [(0, BC.jsx)(WC.c, {
                  checked: NC,
                  onChange: CC => {
                    tC(CC.target.checked)
                  }
                }), gC("thumbnail:agreeToUploadPolicy")]
              }), JC && !NC && (0, BC.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: gC("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }

    function rC(CC) {
      let {
        schematicId: FC,
        ownedThumbnailCount: zC,
        onThumbnailReady: IC,
        onClose: cC
      } = CC;
      wC.NotificationProvider.showCustomPopup({
        body: CC => (0, BC.jsx)(YC, {
          schematicId: FC,
          ownedThumbnailCount: zC,
          onClose: CC,
          onThumbnailReady: IC
        }),
        middleScreenPopupClassName: "SchematicThumbnailPopup",
        onClose: cC,
        unlockPointerKey: "schematicThumbnailUploaderPopup"
      })
    }
    var AC = zC(1644);

    function oC(CC) {
      let {
        imageUrl: FC,
        thumbnailName: zC,
        onClose: IC
      } = CC;
      const {
        t: wC
      } = (0, yC.D)();
      return (0, BC.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, BC.jsx)(RC.c, {
          children: wC("thumbnail:deleteThumbnail")
        }), (0, BC.jsxs)(AC.d, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== FC && (0, BC.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: FC,
            alt: zC
          }), (0, BC.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: zC
          })]
        }), (0, BC.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: wC("thumbnail:deleteThumbnailConfirmation")
        }), (0, BC.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, BC.jsxs)(cC.V, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => IC(!0),
            children: [(0, BC.jsx)(vC.d, {
              name: "trash-can"
            }), " ", wC("general:delete")]
          }), (0, BC.jsx)(cC.k, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => IC(!1),
            children: wC("general:cancel")
          })]
        })]
      })
    }
    var CF = zC(156);
    const FF = ["thumbnail:policyFollowGuidelines"],
      zF = {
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
          policyRows: FF,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: FF,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: FF,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function IF(CC) {
      let {
        rejectedThumbnails: FC,
        isAcknowledging: zC,
        onAcknowledge: IC
      } = CC;
      const {
        t: wC
      } = (0, yC.D)();
      return (0, BC.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, BC.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: wC("thumbnail:rejectedByModerators")
        }), FC.map((CC => (0, BC.jsx)(wF, {
          rejected: CC
        }, CC.thumbnail.id))), (0, BC.jsx)(cC.q, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: IC,
          disabled: zC,
          children: zC ? (0, BC.jsx)(kC.b, {}) : wC("thumbnail:gotIt")
        })]
      })
    }

    function wF(CC) {
      var FC;
      let {
        rejected: {
          thumbnail: zC,
          rejection: IC
        }
      } = CC;
      const {
        t: wC
      } = (0, yC.D)(), cC = null !== (FC = (0, CF.b)(zF, IC.policyId)) && void 0 !== FC ? FC : zF["custom-game-bad-thumbnail"], gC = new Date(IC.at).toLocaleDateString();
      return (0, BC.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, BC.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== zC.preview && (0, BC.jsx)("img", {
            src: zC.preview,
            alt: zC.name
          }), null === zC.preview && (0, BC.jsx)(vC.d, {
            name: "image-slash"
          })]
        }), (0, BC.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, BC.jsx)("div", {
            className: "RejectedThumbnailName",
            children: zC.name
          }), (0, BC.jsx)("div", {
            children: null !== IC.gameName ? wC("thumbnail:rejectedGameAndDate", {
              game: IC.gameName,
              date: gC
            }) : gC
          }), null !== IC.reason && (0, BC.jsx)("div", {
            children: wC("creatorModeration:moderatorNote", {
              reason: IC.reason
            })
          }), cC.policyRows.length > 0 && (0, BC.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: cC.policyRows.map((CC => (0, BC.jsxs)("li", {
              children: [(0, BC.jsx)(vC.d, {
                name: "x"
              }), (0, BC.jsx)("span", {
                children: wC(CC)
              })]
            }, CC)))
          }), (0, BC.jsxs)("div", {
            children: [null !== cC.example && null === IC.reason && `${wC(cC.example)} `, wC(cC.fix)]
          })]
        })]
      })
    }
    var cF = zC(1558);

    function gF(CC) {
      return null !== CC.preview ? CC.preview : CC.approved ? `${cF.clientSideServerUrls.s3Url}/${(0,tC.e)(CC.id)}` : null
    }

    function yF(CC) {
      return null !== CC.pendingKey ? {
        pendingKey: CC.pendingKey
      } : {
        thumbnailId: CC.id
      }
    }

    function kF(CC) {
      var FC, zC;
      let {
        schematicData: gC,
        updateSchematicData: GC,
        publishFormEnabled: pC,
        onClose: nC
      } = CC;
      const {
        t: MC
      } = (0, yC.D)(), {
        userContext: NC,
        isUserContextUpdating: tC
      } = (0, UC.d)(), PC = (0, fC.c)(), [WC, VC] = (0, IC.useState)([]), [aC, HC] = (0, IC.useState)([]), [RC, OC] = (0, IC.useState)(!0), [bC, xC] = (0, IC.useState)(!1), [ZC, EC] = (0, IC.useState)(null !== (FC = gC.customThumbnailId) && void 0 !== FC ? FC : null), [QC, DC] = (0, IC.useState)(null), uC = (0, IC.useRef)(null !== (zC = gC.customThumbnailId) && void 0 !== zC ? zC : null), qC = (0, IC.useRef)(0), dC = (0, IC.useRef)(null), hC = (0, IC.useRef)(null), TC = (0, IC.useRef)(null), XC = (0, IC.useRef)(!1);

      function mC(CC, FC) {
        TC.current && (clearTimeout(TC.current), TC.current = null), DC(CC), null !== CC && FC && (TC.current = setTimeout((() => {
          DC(null), TC.current = null
        }), 5e3))
      }(0, IC.useEffect)((() => () => {
        clearTimeout(hC.current), clearTimeout(TC.current)
      }), []);
      const LC = (0, IC.useCallback)((() => {
        OC(!0), JC.d.getOwnedThumbnails(NC).then((CC => {
          const FC = [],
            zC = [];
          for (const IC of CC.thumbnails) IC.rejection ? FC.push({
            thumbnail: IC,
            rejection: IC.rejection
          }) : zC.push(IC);
          FC.sort(((CC, FC) => FC.rejection.at - CC.rejection.at)), zC.sort(((CC, FC) => {
            const zC = CC.approved ? 1 : 0,
              IC = (FC.approved ? 1 : 0) - zC;
            return 0 !== IC ? IC : FC.lastUpdatedAt - CC.lastUpdatedAt
          })), HC(FC), VC(zC)
        })).catch((CC => {
          console.error("Failed to fetch thumbnails:", CC)
        })).finally((() => {
          OC(!1)
        }))
      }), [NC]);
      async function lC(CC, FC, zC) {
        return JC.d.uploadSchematicThumbnail(NC, CC, FC, zC).then((() => {
          mC({
            text: MC("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), LC()
        }))
      }

      function eC() {
        qC.current = Date.now(), hC.current = null;
        const CC = dC.current;
        dC.current = null, mC({
          text: MC("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), JC.d.setSchematicThumbnail(NC, gC.schematicId, CC).then((() => {
          PC.current && (mC({
            text: MC("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), uC.current = CC, GC("customThumbnailId", CC), GC("customThumbnailBlurhash", void 0), GC("customThumbnailVariants", void 0))
        })).catch((CC => {
          PC.current && (mC({
            text: CC.errorMessageForUser ? MC(CC.errorMessageForUser, CC.errorMessageTranslationParams) : MC("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), EC(uC.current))
        }))
      }
      async function sC(CC, FC) {
        CC.stopPropagation();
        const zC = await wC.NotificationProvider.showCustomPopup({
            body: CC => (0, BC.jsx)(oC, {
              imageUrl: gF(FC),
              thumbnailName: FC.name,
              onClose: FC => {
                FC && (XC.current = !0), CC()
              }
            }),
            middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
            onClose: nC
          }).getResult(),
          IC = XC.current;
        XC.current = !1, IC && !0 === zC && (PC.current && mC({
          text: MC("thumbnail:deletingThumbnail"),
          type: "info"
        }, !1), JC.d.deleteSchematicThumbnail(NC, yF(FC)).then((() => {
          PC.current && (mC({
            text: MC("thumbnail:thumbnailDeleted"),
            type: "success"
          }, !0), null !== FC.id && uC.current === FC.id && jC(null), LC())
        })).catch((CC => {
          PC.current && mC({
            text: CC.errorMessageForUser ? MC(CC.errorMessageForUser, CC.errorMessageTranslationParams) : MC("thumbnail:failedToDeleteThumbnail"),
            type: "error"
          }, !0)
        })))
      }

      function jC(CC) {
        EC(CC), dC.current = CC;
        const FC = Date.now() - qC.current;
        FC >= 1e3 ? eC() : (mC({
          text: MC("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), hC.current || (hC.current = setTimeout((() => {
          eC()
        }), 1e3 - FC)))
      }
      return (0, IC.useEffect)((() => {
        !1 === tC && LC()
      }), [tC, LC]), (0, BC.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, BC.jsxs)("div", {
          className: "SectionTitle",
          children: [MC("thumbnail:gameThumbnail"), QC && (0, BC.jsx)("span", {
            className: iC()("ThumbnailActionMsg", `ThumbnailActionMsg--${QC.type}`),
            children: QC.text
          })]
        }), (0, BC.jsxs)(AC.d, {
          level: 2,
          className: "SectionBody",
          children: [aC.length > 0 && (0, BC.jsx)(IF, {
            rejectedThumbnails: aC,
            isAcknowledging: bC,
            onAcknowledge: async function() {
              xC(!0);
              const CC = await Promise.allSettled(aC.map((CC => {
                let {
                  thumbnail: FC
                } = CC;
                return JC.d.deleteSchematicThumbnail(NC, yF(FC))
              })));
              if (!PC.current) return;
              xC(!1);
              const FC = CC.filter((CC => "rejected" === CC.status));
              FC.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", FC), mC({
                text: MC("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), LC()
            }
          }), (0, BC.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, BC.jsxs)(AC.d, {
              level: 3,
              surface: "raised",
              className: iC()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === ZC
              }),
              "data-click-sound": "on",
              onClick: () => jC(null),
              children: [(0, BC.jsx)(SC.c, {
                game: {
                  schematicId: gC.schematicId,
                  imageBlurhash: gC.imageBlurhash
                }
              }), (0, BC.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: MC("general:default")
              })]
            }), RC && (0, BC.jsx)(kC.b, {}), WC.map((CC => {
              var FC;
              const zC = gF(CC);
              return (0, BC.jsxs)(AC.d, {
                level: 3,
                surface: "raised",
                className: iC()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: CC.approved && ZC === CC.id,
                  ThumbnailGridItemPending: !CC.approved
                }),
                "data-click-sound": CC.approved ? "on" : void 0,
                onClick: () => {
                  CC.approved && jC(CC.id)
                },
                children: [null !== zC && (0, BC.jsx)("img", {
                  src: zC,
                  alt: CC.name
                }), (0, BC.jsx)(cC.V, {
                  className: "ThumbnailDeleteButton",
                  onClick: FC => sC(FC, CC),
                  children: (0, BC.jsx)(vC.d, {
                    name: "trash-can"
                  })
                }), CC.approved && (0, BC.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: CC.name
                }), !CC.approved && (0, BC.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, BC.jsx)(vC.d, {
                    name: "hourglass-clock"
                  })
                }), !CC.approved && (0, BC.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [CC.name, (0, BC.jsx)("br", {}), MC("thumbnail:pendingApproval")]
                })]
              }, null !== (FC = CC.id) && void 0 !== FC ? FC : CC.pendingKey)
            })), (0, BC.jsxs)("div", {
              className: iC()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !pC
              }),
              "data-click-sound": pC ? "on" : void 0,
              onClick: () => {
                pC && rC({
                  schematicId: gC.schematicId,
                  ownedThumbnailCount: WC.length,
                  onThumbnailReady: lC,
                  onClose: nC
                })
              },
              children: [(0, BC.jsx)(vC.d, {
                name: "plus"
              }), (0, BC.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: MC("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var GF = zC(3244),
      vF = zC(8921),
      pF = zC(8928),
      nF = zC(8933);

    function MF(CC) {
      let {
        schematicData: FC,
        setTexturePack: zC,
        initializeTexturePack: wC,
        publishFormEnabled: cC
      } = CC;
      const {
        t: gC
      } = (0, yC.D)(), [kC, GC] = (0, IC.useState)(null), [vC, pC] = (0, IC.useState)(null), [nC, MC] = (0, IC.useState)(!1), NC = (0, fC.c)(), tC = cC && !nC, JC = FC.customTexturePackKey;

      function UC(CC) {
        var FC;
        GC(CC.metaData.id), pC(null !== (FC = CC.metaData.fromFolderName) && void 0 !== FC ? FC : null), (CC.metaData.id !== GF.l.CUSTOM || CC.metaData.fromFolderName) && zC(CC)
      }
      return (0, IC.useEffect)((() => {
        JC && (MC(!0), (0, vF.e)(JC).then((CC => {
          var FC;
          NC.current && (CC ? (GC(CC.metaData.id), pC(null !== (FC = CC.metaData.fromFolderName) && void 0 !== FC ? FC : null), wC(CC)) : console.error(`No texture pack at ${JC}`))
        })).catch((CC => {
          console.error("Error fetching texture pack: ", CC)
        })).finally((() => {
          MC(!1)
        })))
      }), [JC, wC, NC]), (0, BC.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, BC.jsx)("div", {
          className: "SectionTitle",
          children: gC("customTexturePack:customTexturePack")
        }), (0, BC.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, BC.jsx)(AC.d, {
            level: 3,
            className: iC()("TexturePack", {
              Selected: null === kC && !nC,
              Disabled: !tC
            }),
            "data-click-sound": tC ? "on" : void 0,
            onClick: () => {
              tC && (GC(null), zC(null), pC(null))
            },
            children: (0, BC.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(GF.l).map((CC => (0, BC.jsx)(pF.f, {
            id: CC,
            isSelected: CC === kC,
            setSelected: UC,
            disabled: !tC
          }, CC)))]
        }), kC === GF.l.CUSTOM && (0, BC.jsx)(nF.d, {
          folderName: vC,
          onTexturePackUpdated: UC,
          disabled: !tC,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var NF = zC(8971),
      iF = zC(481),
      tF = zC(8842),
      JF = zC(6171);

    function fF(CC) {
      var FC;
      let {
        gameCategory: zC,
        setGameCategory: IC,
        disabled: wC
      } = CC;
      const gC = null !== (FC = (0, iF.rb)(zC)) && void 0 !== FC ? FC : "other";
      return (0, BC.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, BC.jsx)(tF.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: wC,
          children: (0, BC.jsx)(JF.d, {
            options: iF.kb.map((CC => ({
              value: CC,
              label: iF.ib[CC]
            }))),
            value: gC,
            onChange: CC => {
              CC.value !== gC && IC(iF.cb[CC.value][0])
            }
          })
        }), (0, BC.jsx)(tF.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: wC,
          children: (0, BC.jsx)(AC.d, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: iF.cb[gC].map((CC => (0, BC.jsx)(cC.bb, {
              active: CC === zC,
              onClick: () => {
                IC(CC)
              },
              children: (0, iF.qb)(CC)
            }, CC)))
          })
        })]
      })
    }
    var UF = zC(8870);

    function SF(CC) {
      let {
        editor: FC,
        onClose: zC
      } = CC;
      const {
        t: IC
      } = (0, yC.D)(), {
        schematicData: wC,
        updateSchematicData: cC,
        publishFormEnabled: kC,
        formEnabled: GC
      } = FC;
      return (0, BC.jsxs)(BC.Fragment, {
        children: [(0, BC.jsxs)(nC.c, {
          icon: "pen-to-square",
          title: IC("worldBuilder:basicsSection"),
          disabled: !GC,
          children: [(0, BC.jsx)(nC.e, {
            label: IC("general:name"),
            caption: IC("worldBuilder:schematicNameTagsHint"),
            children: (0, BC.jsx)(gC.e, {
              className: "SchematicPageName",
              defaultValue: wC.name,
              onValueChange: CC => cC("name", CC),
              placeholderText: IC("worldBuilder:schematicNamePlaceholder"),
              maxLength: pC.eb
            })
          }), (0, BC.jsx)(nC.e, {
            label: IC("general:description"),
            children: (0, BC.jsx)(gC.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: wC.description,
              onValueChange: CC => cC("description", CC),
              placeholderText: IC("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: pC.ab
            })
          }), (0, BC.jsx)(fF, {
            gameCategory: wC.gameCategory,
            setGameCategory: CC => cC("gameCategory", CC),
            disabled: !kC
          }), !0 === wC.gamePublished && (0, BC.jsx)(kF, {
            schematicData: wC,
            updateSchematicData: cC,
            publishFormEnabled: kC,
            onClose: function() {
              null === zC || void 0 === zC || zC()
            }
          }), (0, BC.jsx)(UF.f, {})]
        }), (0, BC.jsx)(nC.f, {
          schematicData: wC,
          updateSchematicData: cC,
          publishFormEnabled: kC,
          formEnabled: GC
        }), !0 === wC.gamePublished && (0, BC.jsx)(nC.c, {
          icon: "palette",
          title: IC("worldBuilder:texturePackSection"),
          disabled: !GC,
          children: (0, BC.jsx)(MF, {
            schematicData: wC,
            setTexturePack: FC.setTexturePack,
            initializeTexturePack: FC.initializeTexturePack,
            publishFormEnabled: kC
          })
        })]
      })
    }

    function PF(CC) {
      let {
        editor: FC
      } = CC;
      const {
        t: zC
      } = (0, yC.D)(), {
        schematicData: IC,
        formEnabled: wC,
        hasUnsavedChanges: gC,
        publishSuspendedUntil: pC
      } = FC, nC = (0, aC.g)(), MC = !0 === IC.gamePublished ? pC : null, NC = wC && gC && null === MC;
      return (0, BC.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== MC && (0, BC.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: nC(MC)
        }), wC && gC && null === MC && (0, BC.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, BC.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), zC("worldBuilder:unsavedChanges")]
        }), (0, BC.jsx)(GC.g, {
          tooltipInner: (0, BC.jsx)("div", {
            className: "SaveButtonTooltip",
            children: zC(wC && !gC ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, BC.jsxs)(cC.h, {
            className: "SaveChangesButton",
            onClick: () => FC.saveSchematic(IC.gamePublished),
            disabled: !NC,
            children: [(0, BC.jsxs)("span", {
              className: wC ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, BC.jsx)(vC.d, {
                name: "wrench"
              }), " ", zC("worldBuilder:saveChanges")]
            }), !wC && (0, BC.jsx)(kC.b, {})]
          })
        })]
      })
    }

    function WF(CC) {
      let {
        schematic: FC,
        onSchematicUpdate: zC,
        onClose: wC,
        inSourceWorld: gC,
        presetGameCategory: kC
      } = CC;
      const {
        t: GC
      } = (0, yC.D)();

      function vC() {
        null === wC || void 0 === wC || wC()
      }
      const pC = (0, NF.d)(FC, {
        onNavigateAway: vC,
        inSourceWorld: gC,
        presetGameCategory: kC
      });
      return (0, IC.useEffect)((() => {
        null === zC || void 0 === zC || zC(pC.schematicData)
      }), [pC.schematicData, zC]), (0, BC.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, BC.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, BC.jsx)(cC.d, {
            onClick: vC,
            children: GC("worldBuilder:back")
          }), (0, BC.jsx)(nC.c, {
            icon: "rocket-launch",
            title: GC("worldBuilder:actionsSection"),
            disabled: !pC.formEnabled,
            children: (0, BC.jsx)(MC.e, {
              editor: pC
            })
          }), (0, BC.jsx)(SF, {
            editor: pC,
            onClose: vC
          })]
        }), (0, BC.jsx)(PF, {
          editor: pC
        })]
      })
    }

    function VF(CC) {
      let {
        schematic: FC,
        onSchematicUpdate: zC,
        onClose: IC,
        inSourceWorld: cC,
        presetGameCategory: gC
      } = CC;
      wC.NotificationProvider.showCustomPopup({
        body: CC => (0, BC.jsx)(WF, {
          schematic: FC,
          onSchematicUpdate: zC,
          onClose: CC,
          inSourceWorld: cC,
          presetGameCategory: gC
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: IC,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8864: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => iC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1598),
      yC = zC(1918),
      kC = zC(1992),
      GC = zC(1889),
      vC = zC(2009),
      pC = zC(8870),
      nC = zC(1880),
      MC = zC(8888),
      NC = zC(1449);

    function iC(CC) {
      let {
        editor: FC,
        className: zC,
        publishRefusal: wC = null
      } = CC;
      const {
        t: iC
      } = (0, gC.D)(), {
        schematicData: tC,
        formEnabled: JC,
        publishFormEnabled: fC,
        publishSuspendedUntil: UC
      } = FC, SC = !JC || !fC, PC = (0, MC.g)(), [WC, VC] = (0, IC.useState)(!1), aC = () => {
        VC(!1)
      };
      return (0, NC.jsxs)("div", {
        className: cC()("PublishButtonContainer", zC),
        children: [FC.canEditSourceWorld && (0, NC.jsxs)(kC.h, {
          onClick: FC.editSourceWorld,
          disabled: !JC,
          children: [(0, NC.jsx)(yC.d, {
            name: "edit"
          }), " ", iC("worldBuilder:editSourceWorld")]
        }), !tC.gamePublished && (0, NC.jsx)(GC.g, {
          tooltipInner: (0, NC.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== wC && void 0 !== wC ? wC : iC("worldBuilder:publishAsGameDescription")
          }),
          children: (0, NC.jsxs)(kC.q, {
            onClick: () => {
              if (!0 !== tC.isStarterAutoExport) return FC.saveSchematic(!0);
              VC(!0)
            },
            disabled: SC || null !== wC || null !== UC,
            children: [(0, NC.jsx)(yC.d, {
              name: "rocket-launch"
            }), " ", iC("worldBuilder:publishAsGame"), " ", (0, NC.jsx)(yC.d, {
              name: "info-circle"
            })]
          })
        }), !0 === tC.gamePublished && (0, NC.jsxs)(NC.Fragment, {
          children: [(0, NC.jsx)(GC.g, {
            tooltipInner: (0, NC.jsx)("div", {
              className: "PublishButtonTooltip",
              children: iC("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, NC.jsxs)(kC.V, {
              onClick: FC.unpublishSchematic,
              disabled: SC,
              children: [(0, NC.jsx)(yC.d, {
                name: "rocket-launch"
              }), " ", iC("worldBuilder:unpublishAsGame"), " ", (0, NC.jsx)(yC.d, {
                name: "info-circle"
              })]
            })
          }), (0, NC.jsxs)(kC.h, {
            onClick: FC.playGame,
            disabled: SC,
            children: [(0, NC.jsx)(yC.d, {
              name: "joystick"
            }), " ", iC("general:playGame")]
          })]
        }), !JC && (0, NC.jsx)(vC.b, {
          loaderType: "Secondary"
        }), !tC.gamePublished && null !== UC && (0, NC.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: PC(UC)
        }), FC.askingPublishingPolicy && (0, NC.jsx)(pC.b, {
          onAnswer: FC.answerPublishingPolicy
        }), WC && (0, NC.jsx)(nC.f, {
          close: aC,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: aC
          }
        })]
      })
    }
  },
  8921: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      i: () => cC
    });
    var IC = zC(1558),
      wC = zC(2052);
    async function cC(CC, FC) {
      try {
        return await wC.d.getGame(CC, FC, !0)
      } catch (zC) {
        if ((0, wC.e)(zC)) throw zC;
        return console.error("Failed to get game, asking again", zC), await wC.d.getGame(CC, FC, !0)
      }
    }
    async function gC(CC) {
      const FC = await fetch(`${IC.clientSideServerUrls.s3Url}/${CC}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === FC.status || 403 === FC.status) return null;
      if (!FC.ok) throw new Error(`Failed to download the texture pack (${FC.status})`);
      return await FC.json()
    }
  },
  8888: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      e: () => kC,
      g: () => GC
    });
    var IC = zC(81),
      wC = zC(2052),
      cC = zC(1598),
      gC = zC(1473);

    function yC() {
      let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: FC
      } = (0, gC.d)(), [zC, cC] = (0, IC.useState)((() => ({
        loading: CC && FC.isLoggedIn(),
        eligibility: null
      })));
      if ((0, IC.useEffect)((() => {
          if (!CC || !FC.isLoggedIn()) return void cC({
            loading: !1,
            eligibility: null
          });
          let zC = !1;
          return wC.d.getCreatorEligibility(FC).then((CC => {
            zC || cC({
              loading: !1,
              eligibility: CC
            })
          })).catch((CC => {
            console.warn("Failed to load creator eligibility", CC), zC || cC({
              loading: !1,
              eligibility: null
            })
          })), () => {
            zC = !0
          }
        }), [FC, CC]), null === zC.eligibility) return zC;
      const yC = Date.now(),
        {
          thumbnailUploadWait: kC,
          publishSuspendedUntil: GC
        } = zC.eligibility;
      return {
        loading: zC.loading,
        eligibility: {
          thumbnailUploadWait: null !== kC && kC.until > yC ? kC : null,
          publishSuspendedUntil: null !== GC && GC > yC ? GC : null
        }
      }
    }

    function kC() {
      const {
        t: CC,
        selectedLanguage: FC
      } = (0, cC.D)();
      return (zC, IC) => CC(zC, {
        date: (0, cC.i)(FC.code, zC, IC, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function GC() {
      const {
        t: CC,
        selectedLanguage: FC
      } = (0, cC.D)();
      return zC => {
        const IC = "worldBuilder:publishSuspended";
        return CC(IC, {
          date: (0, cC.i)(FC.code, IC, zC, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8971: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => UC
    });
    var IC = zC(81),
      wC = zC(134),
      cC = zC(162),
      gC = zC(453),
      yC = zC(3929),
      kC = zC(2107),
      GC = zC(29),
      vC = zC(2744),
      pC = zC(2052),
      nC = zC(3307),
      MC = zC(1874),
      NC = zC(2251),
      iC = zC(1473),
      tC = zC(2068),
      JC = zC(8888);

    function fC(CC, FC) {
      return {
        schematicId: CC.schematicId,
        name: CC.name,
        description: CC.description,
        gamePublished: FC,
        gameCategory: CC.gameCategory,
        defaultGamemode: CC.defaultGamemode,
        voidDeathHeight: CC.voidDeathHeight,
        disableKeepInventory: CC.disableKeepInventory,
        disableTpRequests: CC.disableTpRequests,
        disableLobbySpawn: CC.disableLobbySpawn,
        disableMobs: CC.disableMobs,
        disableSpawnProtection: CC.disableSpawnProtection,
        disableFallDamage: CC.disableFallDamage,
        worldBorder: CC.worldBorder,
        hideLobbyCode: CC.hideLobbyCode,
        enableSmpMarketplace: CC.enableSmpMarketplace,
        enableSurvivalGuns: CC.enableSurvivalGuns,
        enableSpawnReset: CC.enableSpawnReset,
        enableDayNight: CC.enableDayNight,
        persistWorld: CC.persistWorld,
        persistInventory: CC.persistInventory
      }
    }

    function UC(CC) {
      var FC, zC;
      let {
        onNavigateAway: UC,
        inSourceWorld: SC = !1,
        canManage: PC = !0,
        presetGameCategory: WC = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: VC
      } = (0, iC.d)(), aC = (0, tC.useNavigatePreserveSearch)(), [HC, RC] = (0, IC.useState)({
        ...CC,
        gameCategory: null !== WC && void 0 !== WC ? WC : CC.gameCategory
      }), [OC, bC] = (0, IC.useState)("Enter"), [xC, ZC] = (0, IC.useState)(void 0), [EC, QC] = (0, IC.useState)(!1), DC = (0, IC.useRef)(fC(CC, CC.gamePublished)), uC = (0, IC.useRef)(void 0), qC = "Enter" === OC, dC = null !== (FC = null === (zC = (0, JC.d)(PC).eligibility) || void 0 === zC ? void 0 : zC.publishSuspendedUntil) && void 0 !== FC ? FC : null, hC = VC.playerHasRank("developer") || VC.playerHasRank("admin") || "Enter" === OC && !1 !== HC.schematicContainsSpawnBlock, TC = void 0 !== xC && xC !== uC.current || JSON.stringify(fC(HC, HC.gamePublished)) !== JSON.stringify(DC.current);

      function BC(CC, FC) {
        RC((zC => ({
          ...zC,
          [CC]: FC
        })))
      }
      const XC = (0, IC.useCallback)((CC => {
        uC.current = CC, ZC(CC)
      }), []);

      function mC() {
        return (0, kC.w)((0, cC.A)(HC.schematicId), HC)
      }

      function LC(CC, FC) {
        bC("Loading");
        const zC = fC(HC, CC),
          IC = xC !== uC.current ? xC : void 0;
        pC.d.updateSchematic(VC, zC, IC, FC).then((FC => {
          let {
            customTexturePackKey: IC
          } = FC;
          bC("Success"), BC("customTexturePackKey", IC), DC.current = zC, uC.current = void 0, ZC(void 0), !CC || HC.gamePublished || UC || NC.f.showGamePublished(HC.name, mC()), setTimeout((() => {
            BC("gamePublished", CC), bC("Enter")
          }), 1e3)
        })).catch((CC => {
          if (CC instanceof gC.b && CC.errorMessageForUser === yC.H && void 0 === FC) return bC("Enter"), void QC(!0);
          var zC;
          (console.error("Failed to save schematic:", CC), bC("Error"), CC instanceof gC.b && CC.errorMessageForUser) && MC.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: CC.errorMessageForUser,
            textOpts: {
              subtitle: null !== (zC = CC.errorMessageTranslationParams) && void 0 !== zC ? zC : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            bC("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: HC,
        updateSchematicData: BC,
        setTexturePack: ZC,
        initializeTexturePack: XC,
        updateState: OC,
        formEnabled: qC,
        publishFormEnabled: hC,
        hasUnsavedChanges: TC,
        publishSuspendedUntil: dC,
        canEditSourceWorld: !SC,
        saveSchematic: LC,
        unpublishSchematic: function() {
          MC.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((CC => {
            !0 === CC && LC(!1)
          }))
        },
        askingPublishingPolicy: EC,
        answerPublishingPolicy: function(CC) {
          QC(!1), CC && LC(!0, yC.K)
        },
        editSourceWorld: function() {
          bC("Loading"), nC.b.getSourceWorld(HC.schematicId).then((CC => {
            vC.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, GC.m)("other"), aC((0, wC.c)("classic", CC)), null === UC || void 0 === UC || UC()
          })).catch((CC => {
            console.error("Failed to get source world:", CC), bC("Error"), setTimeout((() => {
              bC("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          vC.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), aC(mC()), null === UC || void 0 === UC || UC()
        }
      }
    }
  },
  8875: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(2365),
      yC = zC(1449);

    function kC(CC) {
      let {
        children: FC,
        className: zC,
        padDefaultFocus: wC = !1,
        onScrolledToEnd: kC
      } = CC;
      const GC = (0, IC.useRef)(null),
        {
          after: vC
        } = (0, gC.j)(GC, "y");
      return (0, IC.useEffect)((() => {
        vC || null === kC || void 0 === kC || kC()
      }), [vC, kC]), (0, yC.jsx)("div", {
        ref: GC,
        className: cC()("ScrollToEndText", zC, {
          ScrollToEndTextMoreBelow: vC
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": wC || void 0,
        children: FC
      })
    }
  },
  8850: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);