export const id = 149;
export const ids = [149];
export const modules = {
  8670: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em,
      c: () => ym,
      d: () => Fm
    });
    var am = Qm(1523),
      Xm = (Qm(8673), Qm(1469)),
      Om = Qm(1349),
      nm = Qm.n(Om),
      gm = Qm(1809),
      Ym = (Qm(54), Qm(7469)),
      cm = Qm(1835),
      Km = Qm(1375);

    function ym(mm) {
      let {
        children: xm,
        label: Qm,
        className: Om,
        circleInfoText: Ym,
        disabled: ym,
        onLabelClick: em
      } = mm;
      const {
        t: Fm
      } = (0, Xm.A)(), bm = (0, Km.jsxs)(am.e, {
        level: 2,
        surface: "panel",
        className: nm()("Label", {
          ClickableLabel: void 0 !== em
        }),
        "data-click-sound": void 0 === em || ym ? void 0 : "on",
        onClick: em,
        children: [Fm(Qm), Ym && (0, Km.jsx)(cm.d, {
          name: "circle-info"
        })]
      });
      return (0, Km.jsxs)("div", {
        className: nm()("LabeledInput", {
          [Om]: Om,
          DisabledLabelInput: ym
        }),
        children: [Ym && (0, Km.jsx)(gm.g, {
          tooltipInner: (0, Km.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Fm(Ym)
          }),
          children: bm
        }), !Ym && bm, xm]
      })
    }

    function em(mm) {
      let {
        checked: xm,
        setChecked: Qm,
        disabled: Xm = !1,
        ariaLabel: Om
      } = mm;
      return (0, Km.jsx)(am.e, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Xm || void 0,
        onClick: mm => {
          Xm || Qm(!xm)
        },
        children: (0, Km.jsx)(Ym.c, {
          checked: xm,
          onChange: mm => {
            Qm(mm.target.checked)
          },
          disabled: Xm,
          ariaLabel: Om
        })
      })
    }

    function Fm(mm) {
      let {
        checked: xm,
        setChecked: Qm,
        disabled: am
      } = mm;
      return (0, Km.jsx)("div", {
        className: nm()("SwitchContainer", {
          SwitchContainerDisabled: am
        }),
        "data-click-sound": am ? void 0 : "on",
        onClick: () => {
          am || Qm(!xm)
        },
        children: (0, Km.jsx)(Ym.c, {
          checked: xm,
          onChange: mm => {
            Qm(mm.target.checked)
          },
          disabled: !!am
        })
      })
    }
  },
  8677: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(8682),
      nm = Qm(1469),
      gm = Qm(1523),
      Ym = Qm(1375);
    const cm = [...Om.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Km(mm) {
      const {
        disabled: xm,
        hideWrapper: Qm
      } = mm, {
        t: am
      } = (0, nm.A)(), Xm = (mm.advancedMode ? cm.map((xm => [xm, mm.callbacks[xm]])) : Om.m.map((xm => [xm, mm.callbacks[xm]]))).map((mm => {
        let [Qm, am] = mm;
        return (0, Ym.jsx)(ym, {
          plugin: Qm,
          callbacks: am,
          disabled: xm
        }, Qm)
      }));
      return Qm ? (0, Ym.jsx)("div", {
        className: "PluginsGrid",
        children: Xm
      }) : (0, Ym.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Ym.jsx)("div", {
          className: "SectionTitle",
          children: am("worldBuilder:pluginsSection")
        }), (0, Ym.jsx)(gm.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Xm
        })]
      })
    }

    function ym(mm) {
      let {
        plugin: xm,
        callbacks: {
          isEnabled: Qm,
          kS: am
        },
        disabled: Om
      } = mm;
      const {
        t: cm
      } = (0, nm.A)(), Km = Qm();
      return (0, Ym.jsxs)(gm.e, {
        level: 2,
        className: Xm()("PluginCard", {
          PluginCardEnabled: Km,
          PluginCardDisabledForm: Om
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Om || void 0,
        onClick: () => {
          Om || am(!Km)
        },
        children: [(0, Ym.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Ym.jsx)("img", {
            src: `/textures/games/classic/customGames/${xm}.png`,
            alt: xm
          })
        }), (0, Ym.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Ym.jsx)("div", {
            className: "PluginCardTitle",
            children: cm(em[xm])
          }), (0, Ym.jsx)("div", {
            className: "PluginCardDescription",
            children: cm(Fm[xm])
          })]
        }), (0, Ym.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: cm(Km ? "general:on" : "general:off")
        })]
      })
    }
    const em = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Fm = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8698: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1469),
      nm = Qm(1835),
      gm = Qm(1375);

    function Ym(mm) {
      let {
        textKey: xm,
        allowed: Qm
      } = mm;
      const {
        t: am
      } = (0, Om.A)();
      return (0, gm.jsxs)("li", {
        className: Xm()("PolicyListItem", Qm ? "Allowed" : "NotAllowed"),
        children: [(0, gm.jsx)(nm.d, {
          name: Qm ? "check" : "x"
        }), (0, gm.jsx)("span", {
          children: am(xm)
        })]
      })
    }

    function cm(mm) {
      let {
        allowed: xm,
        notAllowed: Qm
      } = mm;
      return (0, gm.jsxs)("ul", {
        className: "PolicyList",
        children: [xm.map((mm => (0, gm.jsx)(Ym, {
          textKey: mm,
          allowed: !0
        }, mm))), Qm.map((mm => (0, gm.jsx)(Ym, {
          textKey: mm,
          allowed: !1
        }, mm)))]
      })
    }
  },
  8692: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Dm,
      g: () => um
    });
    var am = Qm(54),
      Xm = Qm(3883),
      Om = Qm(1469),
      nm = Qm(8670),
      gm = Qm(1835),
      Ym = Qm(1807),
      cm = Qm(1934),
      Km = Qm(8695),
      ym = Qm(8698),
      em = Qm(1375);
    const Fm = Xm.H.map((mm => `worldBuilder:publishingPolicy_${mm}`)),
      bm = Object.keys(Xm.K).map((mm => `worldBuilder:publishingPolicy_${mm}`));

    function Vm(mm) {
      let {
        onScrolledToEnd: xm
      } = mm;
      return (0, em.jsx)(Km.e, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: xm,
        children: (0, em.jsx)(ym.e, {
          allowed: Fm,
          notAllowed: bm
        })
      })
    }

    function Dm(mm) {
      let {
        onAnswer: xm
      } = mm;
      const [Qm, Xm] = (0, am.useState)(!1), [Om, gm] = (0, am.useState)(!1), cm = (0, am.useCallback)((() => {
        gm(!0)
      }), []);
      return (0, em.jsxs)(Ym.i, {
        close: () => {
          xm(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !Qm,
          onClick: () => {
            xm(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            xm(!1)
          }
        },
        children: [(0, em.jsx)(Vm, {
          onScrolledToEnd: cm
        }), (0, em.jsx)(nm.c, {
          className: "PublishingPolicyAgree",
          label: Om ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !Om,
          onLabelClick: () => {
            Xm(!Qm)
          },
          children: (0, em.jsx)(nm.b, {
            checked: Qm,
            setChecked: Xm,
            disabled: !Om
          })
        })]
      })
    }

    function um() {
      const {
        t: mm
      } = (0, Om.A)(), [xm, Qm] = (0, am.useState)(!1);
      return (0, em.jsxs)(em.Fragment, {
        children: [(0, em.jsxs)(cm._, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Qm(!0)
          },
          children: [(0, em.jsx)(gm.d, {
            name: "shield-halved"
          }), " ", mm("worldBuilder:publishingPolicy")]
        }), xm && (0, em.jsx)(Ym.i, {
          close: () => {
            Qm(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, em.jsx)(Vm, {})
        })]
      })
    }
  },
  8663: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Vm,
      g: () => Dm,
      j: () => Pm
    });
    Qm(54);
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(454),
      nm = Qm(8682),
      gm = Qm(729),
      Ym = Qm(8670),
      cm = Qm(6111),
      Km = Qm(1835),
      ym = Qm(1469),
      em = Qm(8677),
      Fm = Qm(1523),
      bm = Qm(1375);

    function Vm(mm) {
      let {
        icon: xm,
        title: Qm,
        disabled: am,
        children: Om
      } = mm;
      return (0, bm.jsxs)(Fm.e, {
        level: 3,
        surface: "control",
        className: Xm()("ManageCard", {
          ManageCardDisabled: am
        }),
        children: [(0, bm.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, bm.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, bm.jsx)(Km.d, {
              name: xm
            })
          }), (0, bm.jsx)("div", {
            children: (0, bm.jsx)("h2", {
              className: "ManageCardTitle",
              children: Qm
            })
          })]
        }), (0, bm.jsxs)("div", {
          className: "ManageCardBody",
          children: [Om, am && (0, bm.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Dm(mm) {
      let {
        label: xm,
        caption: Qm,
        problem: am,
        children: Xm
      } = mm;
      return (0, bm.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== xm && (0, bm.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: xm
        }), Xm, am && (0, bm.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: am
        }), !am && Qm && (0, bm.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Qm
        })]
      })
    }

    function um(mm) {
      let {
        label: xm,
        caption: Qm,
        disabled: am,
        children: Om
      } = mm;
      return (0, bm.jsxs)("div", {
        className: Xm()("ManageField", {
          ManageFieldDisabled: am
        }),
        children: [(0, bm.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, bm.jsx)("div", {
            className: "ManageFieldLabel",
            children: xm
          }), (0, bm.jsx)("div", {
            className: "ManageFieldCaption",
            children: Qm
          })]
        }), (0, bm.jsx)("div", {
          className: "ManageFieldControl",
          children: Om
        })]
      })
    }

    function Pm(mm) {
      var xm, Qm;
      let {
        schematicData: am,
        updateSchematicData: Xm,
        publishFormEnabled: Km,
        formEnabled: Fm
      } = mm;
      const {
        t: Dm
      } = (0, ym.A)(), Pm = !Km, tm = {
        tpRequests: {
          isEnabled: () => !am.disableTpRequests,
          kS: mm => Xm("disableTpRequests", !mm)
        },
        spawnProtection: {
          isEnabled: () => !am.disableSpawnProtection,
          kS: mm => Xm("disableSpawnProtection", !mm)
        },
        spawnReset: {
          isEnabled: () => !!am.enableSpawnReset,
          kS: mm => Xm("enableSpawnReset", mm)
        },
        smpMarketplace: {
          isEnabled: () => !!am.enableSmpMarketplace,
          kS: mm => Xm("enableSmpMarketplace", mm)
        },
        survivalGuns: {
          isEnabled: () => !!am.enableSurvivalGuns,
          kS: mm => Xm("enableSurvivalGuns", mm)
        },
        fallDamage: {
          isEnabled: () => !am.disableFallDamage,
          kS: mm => Xm("disableFallDamage", !mm)
        },
        dayNight: {
          isEnabled: () => !!am.enableDayNight,
          kS: mm => Xm("enableDayNight", mm)
        }
      };
      return (0, bm.jsxs)(bm.Fragment, {
        children: [!1 === am.schematicContainsSpawnBlock && (0, bm.jsx)("div", {
          className: "ManageWarningBanner",
          children: Dm("worldBuilder:mustContainSpawnBlock")
        }), (0, bm.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, bm.jsxs)(Vm, {
            icon: "globe",
            title: Dm("worldBuilder:worldRulesSection"),
            disabled: !Fm,
            children: [(0, bm.jsx)(um, {
              label: Dm("classic:defaultGamemode"),
              caption: Dm("classic:defaultGamemodeDescription"),
              disabled: Pm,
              children: (0, bm.jsx)(cm.c, {
                controlClassName: "ManageDropdown",
                options: nm.H.map((mm => ({
                  value: mm,
                  label: Om.B[mm]
                }))),
                value: am.defaultGamemode,
                onChange: mm => Xm("defaultGamemode", mm.value)
              })
            }), (0, bm.jsx)(um, {
              label: Dm("classic:voidDeathHeight"),
              caption: Dm("classic:voidDeathHeightDescription"),
              disabled: Pm,
              children: (0, bm.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, bm.jsx)("input", {
                  type: "number",
                  max: gm.C,
                  value: null !== (xm = am.voidDeathHeight) && void 0 !== xm ? xm : "",
                  onChange: mm => {
                    const xm = parseInt(mm.target.value);
                    Xm("voidDeathHeight", xm)
                  }
                }), (0, bm.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Dm("worldBuilder:blocksUnit")
                })]
              })
            }), (0, bm.jsx)(um, {
              label: Dm("classic:worldBorder"),
              caption: Dm("classic:worldBorderDescription"),
              disabled: Pm,
              children: (0, bm.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, bm.jsx)("input", {
                  type: "number",
                  min: gm.H,
                  max: gm.E,
                  placeholder: Dm("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Qm = am.worldBorder) && void 0 !== Qm ? Qm : "",
                  onChange: mm => {
                    const xm = parseInt(mm.target.value);
                    Xm("worldBorder", isNaN(xm) ? null : xm)
                  }
                }), (0, bm.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Dm("worldBuilder:blocksUnit")
                })]
              })
            }), (0, bm.jsx)(um, {
              label: Dm("classic:disableMobs"),
              caption: Dm("classic:disableMobsDescription"),
              disabled: Pm,
              children: (0, bm.jsx)(Ym.d, {
                checked: am.disableMobs,
                setChecked: mm => Xm("disableMobs", mm),
                disabled: Pm
              })
            })]
          }), (0, bm.jsxs)(Vm, {
            icon: "user-group",
            title: Dm("worldBuilder:playerAndLobbySection"),
            disabled: !Fm,
            children: [(0, bm.jsx)(um, {
              label: Dm("classic:disableKeepInventory"),
              caption: Dm("classic:disableKeepInventoryDescription"),
              disabled: Pm,
              children: (0, bm.jsx)(Ym.d, {
                checked: am.disableKeepInventory,
                setChecked: mm => Xm("disableKeepInventory", mm),
                disabled: Pm
              })
            }), (0, bm.jsx)(um, {
              label: Dm("classic:persistInventory"),
              caption: Dm("classic:persistInventoryDescription"),
              disabled: Pm,
              children: (0, bm.jsx)(cm.c, {
                controlClassName: "ManageDropdown",
                options: nm.q.map((mm => ({
                  value: mm,
                  label: Om.i[mm]
                }))),
                value: am.persistInventory,
                onChange: mm => Xm("persistInventory", mm.value)
              })
            }), (0, bm.jsx)(um, {
              label: Dm("classic:persistWorld"),
              caption: Dm("classic:persistWorldDescription"),
              disabled: Pm,
              children: (0, bm.jsx)(Ym.d, {
                checked: am.persistWorld,
                setChecked: mm => Xm("persistWorld", mm),
                disabled: Pm
              })
            }), (0, bm.jsx)(um, {
              label: Dm("classic:disableLobbySpawn"),
              caption: Dm("classic:disableLobbySpawnDescription"),
              disabled: Pm,
              children: (0, bm.jsx)(Ym.d, {
                checked: am.disableLobbySpawn,
                setChecked: mm => Xm("disableLobbySpawn", mm),
                disabled: Pm
              })
            }), (0, bm.jsx)(um, {
              label: Dm("classic:hideLobbyCode"),
              caption: Dm("classic:hideLobbyCodeDescription"),
              disabled: Pm,
              children: (0, bm.jsx)(Ym.d, {
                checked: am.hideLobbyCode,
                setChecked: mm => Xm("hideLobbyCode", mm),
                disabled: Pm
              })
            })]
          })]
        }), (0, bm.jsx)(Vm, {
          icon: "layer-group",
          title: Dm("worldBuilder:pluginsSection"),
          disabled: !Fm,
          children: (0, bm.jsx)(em.e, {
            callbacks: tm,
            disabled: Pm,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8655: (mm, xm, Qm) => {
    Qm.d(xm, {
      g: () => Dx,
      b: () => Vx,
      c: () => bx,
      k: () => ux
    });
    var am = Qm(54),
      Xm = Qm(1805),
      Om = Qm(1934),
      nm = Qm(2307),
      gm = Qm(1469),
      Ym = Qm(1949),
      cm = Qm(1809),
      Km = Qm(1835),
      ym = Qm(715),
      em = Qm(8663),
      Fm = Qm(8685),
      bm = Qm(1349),
      Vm = Qm.n(bm),
      Dm = Qm(2077),
      um = Qm(1994),
      Pm = Qm(3112),
      tm = Qm(1394),
      Jm = Qm(8632),
      Am = Qm(8710),
      Zm = Qm(7469),
      km = Qm(1940),
      om = Qm(8702),
      Sm = Qm(8698),
      Tm = Qm(1577),
      rm = Qm(2469),
      dm = Qm(433),
      sm = Qm(2238);
    const Gm = 2048,
      fm = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      hm = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class Um extends Error {}
    class Nm extends Error {}
    class wm extends Error {}
    var Im = Qm(1375);
    const Em = 50,
      Bm = .3;

    function pm(mm, xm) {
      const Qm = document.createElement("canvas"),
        {
          width: am,
          height: Xm
        } = function(mm, xm) {
          const Qm = Math.min(1, Gm / Math.max(mm, xm));
          return {
            width: Math.max(1, Math.round(mm * Qm)),
            height: Math.max(1, Math.round(xm * Qm))
          }
        }(mm.naturalWidth, mm.naturalHeight);
      Qm.width = am, Qm.height = Xm;
      const Om = Qm.getContext("2d");
      if (!Om) throw new Error(`No 2d context for a ${am}x${Xm} canvas`);
      Om.imageSmoothingQuality = "high", Om.drawImage(mm, 0, 0, am, Xm);
      let nm = .92,
        gm = Qm.toDataURL("image/jpeg", nm);
      for (; .75 * gm.length > xm && nm > .05;) nm -= .05, gm = Qm.toDataURL("image/jpeg", nm);
      if (!gm.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${am}x${Xm} canvas`);
      return {
        dataUrl: gm,
        finalQuality: nm
      }
    }
    async function lm(mm) {
      const xm = await
      function(mm) {
        return new Promise(((xm, Qm) => {
          const am = new FileReader;
          am.onload = () => xm(am.result), am.onerror = () => {
            var mm;
            return Qm(null !== (mm = am.error) && void 0 !== mm ? mm : new Error("Couldn't read the file"))
          }, am.readAsDataURL(mm)
        }))
      }(mm), Qm = await
      function(mm) {
        return new Promise(((xm, Qm) => {
          const am = new Image;
          am.onload = () => xm(am), am.onerror = () => Qm(new wm("Failed to load image")), am.src = mm
        }))
      }(xm);
      if (0 === Qm.naturalWidth || 0 === Qm.naturalHeight) throw new wm(`Image has no size (${Qm.naturalWidth}x${Qm.naturalHeight})`);
      if (Qm.naturalHeight > Qm.naturalWidth) throw new Um;
      const am = 1024 * Em,
        {
          dataUrl: Xm,
          finalQuality: Om
        } = pm(Qm, am);
      if (Math.ceil(.75 * Xm.length) > am) throw new Nm;
      return {
        base64Jpg: Xm,
        heavilyCompressed: Om < Bm
      }
    }

    function Mm(mm) {
      var xm;
      let {
        schematicId: Qm,
        hasReadUploadPolicy: Xm,
        onPolicyValidationError: Ym,
        onThumbnailReady: cm
      } = mm;
      const {
        t: em
      } = (0, gm.A)(), [Fm, bm] = (0, am.useState)(null), [Dm, um] = (0, am.useState)(""), [Pm, tm] = (0, am.useState)(""), [Jm, km] = (0, am.useState)(!0), [om, Sm] = (0, am.useState)(!1), Tm = (0, am.useRef)(!1), [Gm, Em] = (0, am.useState)(null), [Bm, pm] = (0, am.useState)(!1), [Mm, im] = (0, am.useState)(!1), Wm = (0, am.useRef)(0), jm = mm => (Em(null), pm(!1), bm(null), um(mm), ++Wm.current), {
        getRootProps: qm,
        getInputProps: zm,
        isDragActive: Lm
      } = (0, Am.c)({
        accept: {
          "image/*": fm
        },
        multiple: !1,
        onDropRejected: mm => {
          mm.some((mm => mm.errors.some((mm => "file-invalid-type" === mm.code)))) && (jm(""), Em(em("feedback:fileTypeImages")))
        },
        onDrop: async mm => {
          if (0 === mm.length) return;
          const xm = mm[0],
            Qm = jm(xm.name);
          try {
            const mm = await lm(xm);
            if (Qm !== Wm.current) return;
            bm(mm), pm(mm.heavilyCompressed)
          } catch (am) {
            if (Qm !== Wm.current) return;
            const mm = function(mm, xm) {
              if (mm instanceof Um) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (mm instanceof Nm) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (mm instanceof wm) {
                const mm = xm.name.toLowerCase();
                return hm.has(xm.type) || fm.some((xm => mm.endsWith(xm))) ? {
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
            }(am, xm);
            null !== mm.reportCode && (0, rm.reportClientError)("uncaught", am, mm.reportCode), Em(em(mm.key, mm.params))
          }
        },
        useFsAccessApi: !1
      }), Cm = Dm.length <= 30 ? Dm : `${Dm.slice(0,27)}...`, Rm = null !== (xm = null === Fm || void 0 === Fm ? void 0 : Fm.base64Jpg) && void 0 !== xm ? xm : null, Hm = Pm.trim(), mx = Hm.length >= ym.f && Hm.length <= ym.d, xx = Mm && !Fm && !Gm, Qx = Mm && !mx;
      return (0, Im.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Im.jsxs)("div", {
          ...qm({
            className: Vm()("ThumbnailUploadDropzone", {
              ActiveDrag: Lm,
              ValidationError: xx
            })
          }),
          children: [(0, Im.jsx)("input", {
            ...zm()
          }), !Lm && Rm ? (0, Im.jsxs)(Im.Fragment, {
            children: [(0, Im.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Im.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Im.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Im.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Im.jsx)("img", {
                    src: Rm,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Im.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Im.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Im.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Im.jsx)("img", {
                    src: Rm,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Im.jsxs)("div", {
              children: [(0, Im.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Cm
              }), (0, Im.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: em("thumbnail:preview")
              })]
            })]
          }) : (0, Im.jsxs)(Im.Fragment, {
            children: [(0, Im.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Im.jsx)(Km.d, {
                name: "image"
              })
            }), (0, Im.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: em("thumbnail:dragImageHere")
            })]
          })]
        }), xx && (0, Im.jsx)("div", {
          className: "ThumbnailUploadError",
          children: em("thumbnail:imageRequired")
        }), (0, Im.jsx)(nm.b, {
          className: Vm()("ThumbnailUploadNameInput", {
            ValidationError: Qx
          }),
          placeholderText: em("thumbnail:thumbnailName"),
          defaultValue: Pm,
          onValueChange: mm => {
            tm(mm)
          },
          maxLength: ym.d
        }), Qx && (0, Im.jsx)("div", {
          className: "ThumbnailUploadError",
          children: em("thumbnail:nameRequired", {
            min: ym.f,
            max: ym.d
          })
        }), (0, Im.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Im.jsx)(Zm.c, {
            checked: Jm,
            onChange: mm => {
              km(mm.target.checked)
            }
          }), em("thumbnail:setAsThumbnailOnceApproved")]
        }), Bm && (0, Im.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: em("thumbnail:heavyCompressionWarning")
        }), Gm && (0, Im.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Gm
        }), (0, Im.jsx)(Om.l, {
          disabled: om,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (im(!0), !Tm.current && Fm && mx && Xm) {
              Tm.current = !0, Sm(!0), Em(null);
              try {
                await cm(Fm.base64Jpg, Hm, Jm ? Qm : null)
              } catch (mm) {
                const xm = function(mm) {
                  var xm;
                  if (mm instanceof dm.d && mm.errorMessageForUser) return {
                    key: mm.errorMessageForUser,
                    params: null !== (xm = mm.errorMessageTranslationParams) && void 0 !== xm ? xm : void 0,
                    reportCode: null
                  };
                  const Qm = `thumbnail_upload_${(0,sm.f)(mm)}`;
                  return mm instanceof dm.d && 429 === mm.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: Qm
                  } : (0, sm.b)(mm) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: Qm
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: Qm
                  }
                }(mm);
                null !== xm.reportCode && (0, rm.reportClientError)("uncaught", mm, xm.reportCode), Em(em(xm.key, xm.params))
              } finally {
                Tm.current = !1, Sm(!1)
              }
            } else Xm || Ym()
          },
          children: em(om ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const im = 2e3;

    function Wm(mm) {
      let {
        schematicId: xm,
        ownedThumbnailCount: Qm,
        onClose: Xm,
        onThumbnailReady: Om
      } = mm;
      const {
        t: nm
      } = (0, gm.A)(), {
        userContext: cm
      } = (0, tm.d)(), [em, Fm] = (0, am.useState)(!1), [bm, Dm] = (0, am.useState)(!1), [um, Pm] = (0, am.useState)(!1), Jm = (0, am.useRef)(), {
        loading: Am,
        eligibility: rm
      } = (0, om.d)(), dm = (0, om.f)();
      (0, am.useEffect)((() => () => {
        clearTimeout(Jm.current)
      }), []);
      const sm = [];
      cm.isLoggedIn() || sm.push(nm("thumbnail:mustBeLoggedInToUpload")), Qm >= ym.O && sm.push(nm("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: ym.O
      }));
      const Gm = null === rm || void 0 === rm ? void 0 : rm.thumbnailUploadWait;
      if (Gm && sm.push(dm("accountAge" === Gm.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Gm.until)), !em && sm.length > 0) return (0, Im.jsxs)(Im.Fragment, {
        children: [(0, Im.jsx)(Tm.c, {
          role: "heading",
          "aria-level": 1,
          children: nm("thumbnail:cannotUploadThumbnail")
        }), (0, Im.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: sm.map((mm => (0, Im.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, Im.jsx)(Km.d, {
              name: "triangle-exclamation"
            }), (0, Im.jsx)("span", {
              children: mm
            })]
          }, mm)))
        })]
      });
      if (Am) return (0, Im.jsxs)(Im.Fragment, {
        children: [(0, Im.jsx)(Tm.c, {
          role: "heading",
          "aria-level": 1,
          children: nm("thumbnail:uploadThumbnail")
        }), (0, Im.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, Im.jsx)(Ym.c, {})
        })]
      });
      return (0, Im.jsxs)(Im.Fragment, {
        children: [(0, Im.jsx)(Tm.c, {
          role: "heading",
          "aria-level": 1,
          children: nm("thumbnail:uploadThumbnail")
        }), (0, Im.jsxs)("div", {
          className: Vm()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: em
          }),
          children: [em && (0, Im.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, Im.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, Im.jsx)(Km.d, {
                name: "check"
              }), (0, Im.jsx)(km.d, {})]
            }), (0, Im.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: nm("thumbnail:thumbnailUploaded")
            })]
          }), (0, Im.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, Im.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, Im.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: nm("thumbnail:chooseImage", {
                  maxSizeKb: Em
                })
              }), (0, Im.jsx)(Mm, {
                schematicId: xm,
                hasReadUploadPolicy: bm,
                onPolicyValidationError: () => {
                  Pm(!0)
                },
                onThumbnailReady: async (mm, xm, Qm) => {
                  await Om(mm, xm, Qm), Fm(!0), Jm.current = setTimeout(Xm, im)
                }
              })]
            }), (0, Im.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, Im.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: nm("thumbnail:uploadPolicy")
              }), (0, Im.jsx)(Sm.e, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, Im.jsxs)("label", {
                className: Vm()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: um && !bm
                }),
                children: [(0, Im.jsx)(Zm.c, {
                  checked: bm,
                  onChange: mm => {
                    Dm(mm.target.checked)
                  }
                }), nm("thumbnail:agreeToUploadPolicy")]
              }), um && !bm && (0, Im.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: nm("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var jm = Qm(1523);

    function qm(mm) {
      let {
        imageUrl: xm,
        thumbnailName: Qm,
        onClose: am
      } = mm;
      const {
        t: Xm
      } = (0, gm.A)();
      return (0, Im.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Im.jsx)(Tm.c, {
          children: Xm("thumbnail:deleteThumbnail")
        }), (0, Im.jsxs)(jm.e, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== xm && (0, Im.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: xm,
            alt: Qm
          }), (0, Im.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Qm
          })]
        }), (0, Im.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Xm("thumbnail:deleteThumbnailConfirmation")
        }), (0, Im.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Im.jsxs)(Om.T, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => am(!0),
            children: [(0, Im.jsx)(Km.d, {
              name: "trash-can"
            }), " ", Xm("general:delete")]
          }), (0, Im.jsx)(Om.g, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => am(!1),
            children: Xm("general:cancel")
          })]
        })]
      })
    }
    var zm = Qm(123);
    const Lm = ["thumbnail:policyFollowGuidelines"],
      Cm = {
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
          policyRows: Lm,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Lm,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Lm,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Rm(mm) {
      let {
        rejectedThumbnails: xm,
        isAcknowledging: Qm,
        onAcknowledge: am
      } = mm;
      const {
        t: Xm
      } = (0, gm.A)();
      return (0, Im.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Im.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Xm("thumbnail:rejectedByModerators")
        }), xm.map((mm => (0, Im.jsx)(Hm, {
          rejected: mm
        }, mm.thumbnail.id))), (0, Im.jsx)(Om.l, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: am,
          disabled: Qm,
          children: Qm ? (0, Im.jsx)(Ym.c, {}) : Xm("thumbnail:gotIt")
        })]
      })
    }

    function Hm(mm) {
      var xm;
      let {
        rejected: {
          thumbnail: Qm,
          rejection: am
        }
      } = mm;
      const {
        t: Xm
      } = (0, gm.A)(), Om = null !== (xm = (0, zm.b)(Cm, am.policyId)) && void 0 !== xm ? xm : Cm["custom-game-bad-thumbnail"], nm = new Date(am.at).toLocaleDateString();
      return (0, Im.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Im.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Qm.preview && (0, Im.jsx)("img", {
            src: Qm.preview,
            alt: Qm.name
          }), null === Qm.preview && (0, Im.jsx)(Km.d, {
            name: "image-slash"
          })]
        }), (0, Im.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Im.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Qm.name
          }), (0, Im.jsx)("div", {
            children: null !== am.gameName ? Xm("thumbnail:rejectedGameAndDate", {
              game: am.gameName,
              date: nm
            }) : nm
          }), null !== am.reason && (0, Im.jsx)("div", {
            children: Xm("creatorModeration:moderatorNote", {
              reason: am.reason
            })
          }), Om.policyRows.length > 0 && (0, Im.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Om.policyRows.map((mm => (0, Im.jsxs)("li", {
              children: [(0, Im.jsx)(Km.d, {
                name: "x"
              }), (0, Im.jsx)("span", {
                children: Xm(mm)
              })]
            }, mm)))
          }), (0, Im.jsxs)("div", {
            children: [null !== Om.example && null === am.reason && `${Xm(Om.example)} `, Xm(Om.fix)]
          })]
        })]
      })
    }
    var mx = Qm(1485);

    function xx(mm) {
      return null !== mm.preview ? mm.preview : mm.approved ? `${mx.clientSideServerUrls.s3Url}/${(0,Dm.d)(mm.id)}` : null
    }

    function Qx(mm) {
      return null !== mm.pendingKey ? {
        pendingKey: mm.pendingKey
      } : {
        thumbnailId: mm.id
      }
    }

    function ax(mm) {
      var xm, Qm;
      let {
        schematicData: nm,
        updateSchematicData: cm,
        publishFormEnabled: ym,
        onClose: em
      } = mm;
      const {
        t: Fm
      } = (0, gm.A)(), {
        userContext: bm,
        isUserContextUpdating: Dm
      } = (0, tm.d)(), Am = (0, Pm.d)(), [Zm, km] = (0, am.useState)([]), [om, Sm] = (0, am.useState)([]), [Tm, rm] = (0, am.useState)(!0), [dm, sm] = (0, am.useState)(!1), [Gm, fm] = (0, am.useState)(null !== (xm = nm.customThumbnailId) && void 0 !== xm ? xm : null), [hm, Um] = (0, am.useState)(null), Nm = (0, am.useRef)(null !== (Qm = nm.customThumbnailId) && void 0 !== Qm ? Qm : null), wm = (0, am.useRef)(0), Em = (0, am.useRef)(null), Bm = (0, am.useRef)(null), pm = (0, am.useRef)(null), lm = (0, am.useRef)(!1);

      function Mm(mm, xm) {
        pm.current && (clearTimeout(pm.current), pm.current = null), Um(mm), null !== mm && xm && (pm.current = setTimeout((() => {
          Um(null), pm.current = null
        }), 5e3))
      }(0, am.useEffect)((() => () => {
        clearTimeout(Bm.current), clearTimeout(pm.current)
      }), []);
      const im = (0, am.useCallback)((() => {
        rm(!0), um.b.getOwnedThumbnails(bm).then((mm => {
          const xm = [],
            Qm = [];
          for (const am of mm.thumbnails) am.rejection ? xm.push({
            thumbnail: am,
            rejection: am.rejection
          }) : Qm.push(am);
          xm.sort(((mm, xm) => xm.rejection.at - mm.rejection.at)), Qm.sort(((mm, xm) => {
            const Qm = mm.approved ? 1 : 0,
              am = (xm.approved ? 1 : 0) - Qm;
            return 0 !== am ? am : xm.lastUpdatedAt - mm.lastUpdatedAt
          })), Sm(xm), km(Qm)
        })).catch((mm => {
          console.error("Failed to fetch thumbnails:", mm)
        })).finally((() => {
          rm(!1)
        }))
      }), [bm]);
      async function zm(mm, xm, Qm) {
        return um.b.uploadSchematicThumbnail(bm, mm, xm, Qm).then((() => {
          Mm({
            text: Fm("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), im()
        }))
      }

      function Lm() {
        wm.current = Date.now(), Bm.current = null;
        const mm = Em.current;
        Em.current = null, Mm({
          text: Fm("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), um.b.setSchematicThumbnail(bm, nm.schematicId, mm).then((() => {
          Am.current && (Mm({
            text: Fm("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Nm.current = mm, cm("customThumbnailId", mm), cm("customThumbnailBlurhash", void 0), cm("customThumbnailVariants", void 0))
        })).catch((mm => {
          Am.current && (Mm({
            text: mm.errorMessageForUser ? Fm(mm.errorMessageForUser, mm.errorMessageTranslationParams) : Fm("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), fm(Nm.current))
        }))
      }

      function Cm(mm) {
        fm(mm), Em.current = mm;
        const xm = Date.now() - wm.current;
        xm >= 1e3 ? Lm() : (Mm({
          text: Fm("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Bm.current || (Bm.current = setTimeout((() => {
          Lm()
        }), 1e3 - xm)))
      }
      return (0, am.useEffect)((() => {
        !1 === Dm && im()
      }), [Dm, im]), (0, Im.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Im.jsxs)("div", {
          className: "SectionTitle",
          children: [Fm("thumbnail:gameThumbnail"), hm && (0, Im.jsx)("span", {
            className: Vm()("ThumbnailActionMsg", `ThumbnailActionMsg--${hm.type}`),
            children: hm.text
          })]
        }), (0, Im.jsxs)(jm.e, {
          level: 2,
          className: "SectionBody",
          children: [om.length > 0 && (0, Im.jsx)(Rm, {
            rejectedThumbnails: om,
            isAcknowledging: dm,
            onAcknowledge: async function() {
              sm(!0);
              const mm = await Promise.allSettled(om.map((mm => {
                let {
                  thumbnail: xm
                } = mm;
                return um.b.deleteSchematicThumbnail(bm, Qx(xm))
              })));
              if (!Am.current) return;
              sm(!1);
              const xm = mm.filter((mm => "rejected" === mm.status));
              xm.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", xm), Mm({
                text: Fm("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), im()
            }
          }), (0, Im.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Im.jsxs)(jm.e, {
              level: 3,
              surface: "raised",
              className: Vm()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Gm
              }),
              "data-click-sound": "on",
              onClick: () => Cm(null),
              children: [(0, Im.jsx)(Jm.c, {
                game: {
                  schematicId: nm.schematicId,
                  imageBlurhash: nm.imageBlurhash
                }
              }), (0, Im.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Fm("general:default")
              })]
            }), Tm && (0, Im.jsx)(Ym.c, {}), Zm.map((mm => {
              var xm;
              const Qm = xx(mm);
              return (0, Im.jsxs)(jm.e, {
                level: 3,
                surface: "raised",
                className: Vm()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: mm.approved && Gm === mm.id,
                  ThumbnailGridItemPending: !mm.approved
                }),
                "data-click-sound": mm.approved ? "on" : void 0,
                onClick: () => {
                  mm.approved && Cm(mm.id)
                },
                children: [null !== Qm && (0, Im.jsx)("img", {
                  src: Qm,
                  alt: mm.name
                }), (0, Im.jsx)(Om.T, {
                  className: "ThumbnailDeleteButton",
                  onClick: xm => async function(mm, xm) {
                    mm.stopPropagation();
                    const Qm = await Xm.NotificationProvider.showCustomPopup({
                        body: mm => (0, Im.jsx)(qm, {
                          imageUrl: xx(xm),
                          thumbnailName: xm.name,
                          onClose: xm => {
                            xm && (lm.current = !0), mm()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: em
                      }).getResult(),
                      am = lm.current;
                    lm.current = !1, am && !0 === Qm && (Am.current && Mm({
                      text: Fm("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), um.b.deleteSchematicThumbnail(bm, Qx(xm)).then((() => {
                      Am.current && (Mm({
                        text: Fm("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== xm.id && Nm.current === xm.id && Cm(null), im())
                    })).catch((mm => {
                      Am.current && Mm({
                        text: mm.errorMessageForUser ? Fm(mm.errorMessageForUser, mm.errorMessageTranslationParams) : Fm("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(xm, mm),
                  children: (0, Im.jsx)(Km.d, {
                    name: "trash-can"
                  })
                }), mm.approved && (0, Im.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: mm.name
                }), !mm.approved && (0, Im.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Im.jsx)(Km.d, {
                    name: "hourglass-clock"
                  })
                }), !mm.approved && (0, Im.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [mm.name, (0, Im.jsx)("br", {}), Fm("thumbnail:pendingApproval")]
                })]
              }, null !== (xm = mm.id) && void 0 !== xm ? xm : mm.pendingKey)
            })), (0, Im.jsxs)("div", {
              className: Vm()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !ym
              }),
              "data-click-sound": ym ? "on" : void 0,
              onClick: () => {
                ym && function(mm) {
                  let {
                    schematicId: xm,
                    ownedThumbnailCount: Qm,
                    onThumbnailReady: am,
                    onClose: Om
                  } = mm;
                  Xm.NotificationProvider.showCustomPopup({
                    body: mm => (0, Im.jsx)(Wm, {
                      schematicId: xm,
                      ownedThumbnailCount: Qm,
                      onClose: mm,
                      onThumbnailReady: am
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Om,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: nm.schematicId,
                  ownedThumbnailCount: Zm.length,
                  onThumbnailReady: zm,
                  onClose: em
                })
              },
              children: [(0, Im.jsx)(Km.d, {
                name: "plus"
              }), (0, Im.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Fm("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var Xx = Qm(3154),
      Ox = Qm(8734),
      nx = Qm(8736),
      gx = Qm(8744);

    function Yx(mm) {
      let {
        schematicData: xm,
        setTexturePack: Qm,
        initializeTexturePack: Xm,
        publishFormEnabled: Om
      } = mm;
      const {
        t: nm
      } = (0, gm.A)(), [Ym, cm] = (0, am.useState)(null), [Km, ym] = (0, am.useState)(null), [em, Fm] = (0, am.useState)(!1), bm = (0, Pm.d)(), Dm = Om && !em, um = xm.customTexturePackKey;

      function tm(mm) {
        var xm;
        cm(mm.metaData.id), ym(null !== (xm = mm.metaData.fromFolderName) && void 0 !== xm ? xm : null), (mm.metaData.id !== Xx.r.CUSTOM || mm.metaData.fromFolderName) && Qm(mm)
      }
      return (0, am.useEffect)((() => {
        um && (Fm(!0), (0, Ox.e)(um).then((mm => {
          var xm;
          bm.current && (mm ? (cm(mm.metaData.id), ym(null !== (xm = mm.metaData.fromFolderName) && void 0 !== xm ? xm : null), Xm(mm)) : console.error(`No texture pack at ${um}`))
        })).catch((mm => {
          console.error("Error fetching texture pack: ", mm)
        })).finally((() => {
          Fm(!1)
        })))
      }), [um, Xm, bm]), (0, Im.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Im.jsx)("div", {
          className: "SectionTitle",
          children: nm("customTexturePack:customTexturePack")
        }), (0, Im.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Im.jsx)(jm.e, {
            level: 3,
            className: Vm()("TexturePack", {
              Selected: null === Ym && !em,
              Disabled: !Dm
            }),
            "data-click-sound": Dm ? "on" : void 0,
            onClick: () => {
              Dm && (cm(null), Qm(null), ym(null))
            },
            children: (0, Im.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(Xx.r).map((mm => (0, Im.jsx)(nx.f, {
            id: mm,
            isSelected: mm === Ym,
            setSelected: tm,
            disabled: !Dm
          }, mm)))]
        }), Ym === Xx.r.CUSTOM && (0, Im.jsx)(gx.c, {
          folderName: Km,
          onTexturePackUpdated: tm,
          disabled: !Dm,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var vx = Qm(8789),
      cx = Qm(454),
      Kx = Qm(8670),
      yx = Qm(6111);

    function ex(mm) {
      var xm;
      let {
        gameCategory: Qm,
        setGameCategory: am,
        disabled: Xm
      } = mm;
      const nm = null !== (xm = (0, cx.Cb)(Qm)) && void 0 !== xm ? xm : "other";
      return (0, Im.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Im.jsx)(Kx.c, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Xm,
          children: (0, Im.jsx)(yx.c, {
            options: cx.nb.map((mm => ({
              value: mm,
              label: cx.kb[mm]
            }))),
            value: nm,
            onChange: mm => {
              mm.value !== nm && am(cx.fb[mm.value][0])
            }
          })
        }), (0, Im.jsx)(Kx.c, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Xm,
          children: (0, Im.jsx)(jm.e, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: cx.fb[nm].map((mm => (0, Im.jsx)(Om._, {
              active: mm === Qm,
              onClick: () => {
                am(mm)
              },
              children: (0, cx.yb)(mm)
            }, mm)))
          })
        })]
      })
    }
    var Fx = Qm(8692);

    function bx(mm) {
      let {
        editor: xm,
        onClose: Qm
      } = mm;
      const {
        t: am
      } = (0, gm.A)(), {
        schematicData: Xm,
        updateSchematicData: Om,
        publishFormEnabled: Ym,
        formEnabled: cm
      } = xm;
      return (0, Im.jsxs)(Im.Fragment, {
        children: [(0, Im.jsxs)(em.c, {
          icon: "pen-to-square",
          title: am("worldBuilder:basicsSection"),
          disabled: !cm,
          children: [(0, Im.jsx)(em.g, {
            label: am("general:name"),
            caption: am("worldBuilder:schematicNameTagsHint"),
            children: (0, Im.jsx)(nm.b, {
              className: "SchematicPageName",
              defaultValue: Xm.name,
              onValueChange: mm => Om("name", mm),
              placeholderText: am("worldBuilder:schematicNamePlaceholder"),
              maxLength: ym.Y
            })
          }), (0, Im.jsx)(em.g, {
            label: am("general:description"),
            children: (0, Im.jsx)(nm.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Xm.description,
              onValueChange: mm => Om("description", mm),
              placeholderText: am("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: ym.X
            })
          }), (0, Im.jsx)(ex, {
            gameCategory: Xm.gameCategory,
            setGameCategory: mm => Om("gameCategory", mm),
            disabled: !Ym
          }), !0 === Xm.gamePublished && (0, Im.jsx)(ax, {
            schematicData: Xm,
            updateSchematicData: Om,
            publishFormEnabled: Ym,
            onClose: function() {
              null === Qm || void 0 === Qm || Qm()
            }
          }), (0, Im.jsx)(Fx.g, {})]
        }), (0, Im.jsx)(em.j, {
          schematicData: Xm,
          updateSchematicData: Om,
          publishFormEnabled: Ym,
          formEnabled: cm
        }), !0 === Xm.gamePublished && (0, Im.jsx)(em.c, {
          icon: "palette",
          title: am("worldBuilder:texturePackSection"),
          disabled: !cm,
          children: (0, Im.jsx)(Yx, {
            schematicData: Xm,
            setTexturePack: xm.setTexturePack,
            initializeTexturePack: xm.initializeTexturePack,
            publishFormEnabled: Ym
          })
        })]
      })
    }

    function Vx(mm) {
      let {
        editor: xm
      } = mm;
      const {
        t: Qm
      } = (0, gm.A)(), {
        schematicData: am,
        formEnabled: Xm,
        hasUnsavedChanges: nm,
        publishSuspendedUntil: ym
      } = xm, em = (0, om.g)(), Fm = !0 === am.gamePublished ? ym : null, bm = Xm && nm && null === Fm;
      return (0, Im.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Fm && (0, Im.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: em(Fm)
        }), Xm && nm && null === Fm && (0, Im.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Im.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Qm("worldBuilder:unsavedChanges")]
        }), (0, Im.jsx)(cm.g, {
          tooltipInner: (0, Im.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Qm(Xm && !nm ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Im.jsxs)(Om.f, {
            className: "SaveChangesButton",
            onClick: () => xm.saveSchematic(am.gamePublished),
            disabled: !bm,
            children: [(0, Im.jsxs)("span", {
              className: Xm ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Im.jsx)(Km.d, {
                name: "wrench"
              }), " ", Qm("worldBuilder:saveChanges")]
            }), !Xm && (0, Im.jsx)(Ym.c, {})]
          })
        })]
      })
    }

    function Dx(mm) {
      let {
        schematic: xm,
        onSchematicUpdate: Qm,
        onClose: Xm,
        inSourceWorld: nm,
        presetGameCategory: Ym
      } = mm;
      const {
        t: cm
      } = (0, gm.A)();

      function Km() {
        null === Xm || void 0 === Xm || Xm()
      }
      const ym = (0, vx.c)(xm, {
        onNavigateAway: Km,
        inSourceWorld: nm,
        presetGameCategory: Ym
      });
      return (0, am.useEffect)((() => {
        null === Qm || void 0 === Qm || Qm(ym.schematicData)
      }), [ym.schematicData, Qm]), (0, Im.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Im.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Im.jsx)(Om.e, {
            onClick: Km,
            children: cm("worldBuilder:back")
          }), (0, Im.jsx)(em.c, {
            icon: "rocket-launch",
            title: cm("worldBuilder:actionsSection"),
            disabled: !ym.formEnabled,
            children: (0, Im.jsx)(Fm.d, {
              editor: ym
            })
          }), (0, Im.jsx)(bx, {
            editor: ym,
            onClose: Km
          })]
        }), (0, Im.jsx)(Vx, {
          editor: ym
        })]
      })
    }

    function ux(mm) {
      let {
        schematic: xm,
        onSchematicUpdate: Qm,
        onClose: am,
        inSourceWorld: Om,
        presetGameCategory: nm
      } = mm;
      Xm.NotificationProvider.showCustomPopup({
        body: mm => (0, Im.jsx)(Dx, {
          schematic: xm,
          onSchematicUpdate: Qm,
          onClose: mm,
          inSourceWorld: Om,
          presetGameCategory: nm
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: am,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8685: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Vm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(1835),
      Ym = Qm(1934),
      cm = Qm(1809),
      Km = Qm(1949),
      ym = Qm(8692),
      em = Qm(1807),
      Fm = Qm(8702),
      bm = Qm(1375);

    function Vm(mm) {
      let {
        editor: xm,
        className: Qm,
        publishRefusal: Xm = null
      } = mm;
      const {
        t: Vm
      } = (0, nm.A)(), {
        schematicData: Dm,
        formEnabled: um,
        publishFormEnabled: Pm,
        publishSuspendedUntil: tm
      } = xm, Jm = !um || !Pm, Am = (0, Fm.g)(), [Zm, km] = (0, am.useState)(!1), om = () => {
        km(!1)
      };
      return (0, bm.jsxs)("div", {
        className: Om()("PublishButtonContainer", Qm),
        children: [xm.canEditSourceWorld && (0, bm.jsxs)(Ym.f, {
          onClick: xm.editSourceWorld,
          disabled: !um,
          children: [(0, bm.jsx)(gm.d, {
            name: "edit"
          }), " ", Vm("worldBuilder:editSourceWorld")]
        }), !Dm.gamePublished && (0, bm.jsx)(cm.g, {
          tooltipInner: (0, bm.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Xm && void 0 !== Xm ? Xm : Vm("worldBuilder:publishAsGameDescription")
          }),
          children: (0, bm.jsxs)(Ym.l, {
            onClick: () => {
              if (!0 !== Dm.isStarterAutoExport) return xm.saveSchematic(!0);
              km(!0)
            },
            disabled: Jm || null !== Xm || null !== tm,
            children: [(0, bm.jsx)(gm.d, {
              name: "rocket-launch"
            }), " ", Vm("worldBuilder:publishAsGame"), " ", (0, bm.jsx)(gm.d, {
              name: "info-circle"
            })]
          })
        }), !0 === Dm.gamePublished && (0, bm.jsxs)(bm.Fragment, {
          children: [(0, bm.jsx)(cm.g, {
            tooltipInner: (0, bm.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Vm("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, bm.jsxs)(Ym.T, {
              onClick: xm.unpublishSchematic,
              disabled: Jm,
              children: [(0, bm.jsx)(gm.d, {
                name: "rocket-launch"
              }), " ", Vm("worldBuilder:unpublishAsGame"), " ", (0, bm.jsx)(gm.d, {
                name: "info-circle"
              })]
            })
          }), (0, bm.jsxs)(Ym.f, {
            onClick: xm.playGame,
            disabled: Jm,
            children: [(0, bm.jsx)(gm.d, {
              name: "joystick"
            }), " ", Vm("general:playGame")]
          })]
        }), !um && (0, bm.jsx)(Km.c, {
          loaderType: "Secondary"
        }), !Dm.gamePublished && null !== tm && (0, bm.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Am(tm)
        }), xm.askingPublishingPolicy && (0, bm.jsx)(ym.c, {
          onAnswer: xm.answerPublishingPolicy
        }), Zm && (0, bm.jsx)(em.i, {
          close: om,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: om
          }
        })]
      })
    }
  },
  8734: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      h: () => Om
    });
    var am = Qm(1485),
      Xm = Qm(1994);
    async function Om(mm, xm) {
      try {
        return await Xm.b.getGame(mm, xm, !0)
      } catch (Qm) {
        if ((0, Xm.c)(Qm)) throw Qm;
        return console.error("Failed to get game, asking again", Qm), await Xm.b.getGame(mm, xm, !0)
      }
    }
    async function nm(mm) {
      const xm = await fetch(`${am.clientSideServerUrls.s3Url}/${mm}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === xm.status || 403 === xm.status) return null;
      if (!xm.ok) throw new Error(`Failed to download the texture pack (${xm.status})`);
      return await xm.json()
    }
  },
  8702: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => Ym,
      g: () => cm
    });
    var am = Qm(54),
      Xm = Qm(1994),
      Om = Qm(1469),
      nm = Qm(1394);

    function gm() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: xm
      } = (0, nm.d)(), [Qm, Om] = (0, am.useState)((() => ({
        loading: mm && xm.isLoggedIn(),
        eligibility: null
      })));
      if ((0, am.useEffect)((() => {
          if (!mm || !xm.isLoggedIn()) return void Om({
            loading: !1,
            eligibility: null
          });
          let Qm = !1;
          return Xm.b.getCreatorEligibility(xm).then((mm => {
            Qm || Om({
              loading: !1,
              eligibility: mm
            })
          })).catch((mm => {
            console.warn("Failed to load creator eligibility", mm), Qm || Om({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Qm = !0
          }
        }), [xm, mm]), null === Qm.eligibility) return Qm;
      const gm = Date.now(),
        {
          thumbnailUploadWait: Ym,
          publishSuspendedUntil: cm
        } = Qm.eligibility;
      return {
        loading: Qm.loading,
        eligibility: {
          thumbnailUploadWait: null !== Ym && Ym.until > gm ? Ym : null,
          publishSuspendedUntil: null !== cm && cm > gm ? cm : null
        }
      }
    }

    function Ym() {
      const {
        t: mm,
        selectedLanguage: xm
      } = (0, Om.A)();
      return (Qm, am) => mm(Qm, {
        date: (0, Om.f)(xm.code, Qm, am, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function cm() {
      const {
        t: mm,
        selectedLanguage: xm
      } = (0, Om.A)();
      return Qm => {
        const am = "worldBuilder:publishSuspended";
        return mm(am, {
          date: (0, Om.f)(xm.code, am, Qm, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8789: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => tm
    });
    var am = Qm(54),
      Xm = Qm(104),
      Om = Qm(127),
      nm = Qm(433),
      gm = Qm(3883),
      Ym = Qm(2042),
      cm = Qm(16),
      Km = Qm(2695),
      ym = Qm(1994),
      em = Qm(3216),
      Fm = Qm(1805),
      bm = Qm(2196),
      Vm = Qm(1394),
      Dm = Qm(2007),
      um = Qm(8702);

    function Pm(mm, xm) {
      return {
        schematicId: mm.schematicId,
        name: mm.name,
        description: mm.description,
        gamePublished: xm,
        gameCategory: mm.gameCategory,
        defaultGamemode: mm.defaultGamemode,
        voidDeathHeight: mm.voidDeathHeight,
        disableKeepInventory: mm.disableKeepInventory,
        disableTpRequests: mm.disableTpRequests,
        disableLobbySpawn: mm.disableLobbySpawn,
        disableMobs: mm.disableMobs,
        disableSpawnProtection: mm.disableSpawnProtection,
        disableFallDamage: mm.disableFallDamage,
        worldBorder: mm.worldBorder,
        hideLobbyCode: mm.hideLobbyCode,
        enableSmpMarketplace: mm.enableSmpMarketplace,
        enableSurvivalGuns: mm.enableSurvivalGuns,
        enableSpawnReset: mm.enableSpawnReset,
        enableDayNight: mm.enableDayNight,
        persistWorld: mm.persistWorld,
        persistInventory: mm.persistInventory
      }
    }

    function tm(mm) {
      var xm, Qm;
      let {
        onNavigateAway: tm,
        inSourceWorld: Jm = !1,
        canManage: Am = !0,
        presetGameCategory: Zm = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: km
      } = (0, Vm.d)(), om = (0, Dm.useNavigatePreserveSearch)(), [Sm, Tm] = (0, am.useState)({
        ...mm,
        gameCategory: null !== Zm && void 0 !== Zm ? Zm : mm.gameCategory
      }), [rm, dm] = (0, am.useState)("Enter"), [sm, Gm] = (0, am.useState)(void 0), [fm, hm] = (0, am.useState)(!1), Um = (0, am.useRef)(Pm(mm, mm.gamePublished)), Nm = (0, am.useRef)(void 0), wm = "Enter" === rm, Im = null !== (xm = null === (Qm = (0, um.d)(Am).eligibility) || void 0 === Qm ? void 0 : Qm.publishSuspendedUntil) && void 0 !== xm ? xm : null, Em = km.playerHasRank("developer") || km.playerHasRank("admin") || "Enter" === rm && !1 !== Sm.schematicContainsSpawnBlock, Bm = void 0 !== sm && sm !== Nm.current || JSON.stringify(Pm(Sm, Sm.gamePublished)) !== JSON.stringify(Um.current);

      function pm(mm, xm) {
        Tm((Qm => ({
          ...Qm,
          [mm]: xm
        })))
      }
      const lm = (0, am.useCallback)((mm => {
        Nm.current = mm, Gm(mm)
      }), []);

      function Mm() {
        return (0, Ym.w)((0, Om.u)(Sm.schematicId), Sm)
      }

      function im(mm, xm) {
        dm("Loading");
        const Qm = Pm(Sm, mm),
          am = sm !== Nm.current ? sm : void 0;
        ym.b.updateSchematic(km, Qm, am, xm).then((xm => {
          let {
            customTexturePackKey: am
          } = xm;
          dm("Success"), pm("customTexturePackKey", am), Um.current = Qm, Nm.current = void 0, Gm(void 0), !mm || Sm.gamePublished || tm || bm.i.showGamePublished(Sm.name, Mm()), setTimeout((() => {
            pm("gamePublished", mm), dm("Enter")
          }), 1e3)
        })).catch((mm => {
          if (mm instanceof nm.d && mm.errorMessageForUser === gm.O && void 0 === xm) return dm("Enter"), void hm(!0);
          var Qm;
          (console.error("Failed to save schematic:", mm), dm("Error"), mm instanceof nm.d && mm.errorMessageForUser) && Fm.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: mm.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Qm = mm.errorMessageTranslationParams) && void 0 !== Qm ? Qm : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            dm("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Sm,
        updateSchematicData: pm,
        setTexturePack: Gm,
        initializeTexturePack: lm,
        updateState: rm,
        formEnabled: wm,
        publishFormEnabled: Em,
        hasUnsavedChanges: Bm,
        publishSuspendedUntil: Im,
        canEditSourceWorld: !Jm,
        saveSchematic: im,
        unpublishSchematic: function() {
          Fm.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((mm => {
            !0 === mm && im(!1)
          }))
        },
        askingPublishingPolicy: fm,
        answerPublishingPolicy: function(mm) {
          hm(!1), mm && im(!0, gm.Q)
        },
        editSourceWorld: function() {
          dm("Loading"), em.b.getSourceWorld(Sm.schematicId).then((mm => {
            Km.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, cm.o)("other"), om((0, Xm.d)("classic", mm)), null === tm || void 0 === tm || tm()
          })).catch((mm => {
            console.error("Failed to get source world:", mm), dm("Error"), setTimeout((() => {
              dm("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Km.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), om(Mm()), null === tm || void 0 === tm || tm()
        }
      }
    }
  },
  8695: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(2325),
      gm = Qm(1375);

    function Ym(mm) {
      let {
        children: xm,
        className: Qm,
        padDefaultFocus: Xm = !1,
        onScrolledToEnd: Ym
      } = mm;
      const cm = (0, am.useRef)(null),
        {
          after: Km
        } = (0, nm.i)(cm, "y");
      return (0, am.useEffect)((() => {
        Km || null === Ym || void 0 === Ym || Ym()
      }), [Km, Ym]), (0, gm.jsx)("div", {
        ref: cm,
        className: Om()("ScrollToEndText", Qm, {
          ScrollToEndTextMoreBelow: Km
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": Xm || void 0,
        children: xm
      })
    }
  },
  8673: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);