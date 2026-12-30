export const id = 148;
export const ids = [148];
export const modules = {
  8708: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm,
      f: () => hm,
      g: () => am
    });
    var dm = Um(1544),
      xm = (Um(8717), Um(1471)),
      Am = Um(1319),
      Dm = Um.n(Am),
      Bm = Um(1822),
      Pm = (Um(50), Um(7428)),
      Lm = Um(1844),
      Fm = Um(1361);

    function hm(mm) {
      let {
        children: Hm,
        label: Um,
        className: Am,
        circleInfoText: Pm,
        disabled: hm,
        onLabelClick: bm
      } = mm;
      const {
        t: am
      } = (0, xm.I)(), km = (0, Fm.jsxs)(dm.d, {
        level: 2,
        surface: "panel",
        className: Dm()("Label", {
          ClickableLabel: void 0 !== bm
        }),
        "data-click-sound": void 0 === bm || hm ? void 0 : "on",
        onClick: bm,
        children: [am(Um), Pm && (0, Fm.jsx)(Lm.d, {
          name: "circle-info"
        })]
      });
      return (0, Fm.jsxs)("div", {
        className: Dm()("LabeledInput", {
          [Am]: Am,
          DisabledLabelInput: hm
        }),
        children: [Pm && (0, Fm.jsx)(Bm.d, {
          tooltipInner: (0, Fm.jsx)("div", {
            className: "LabeledInputTooltip",
            children: am(Pm)
          }),
          children: km
        }), !Pm && km, Hm]
      })
    }

    function bm(mm) {
      let {
        checked: Hm,
        setChecked: Um,
        disabled: xm = !1,
        ariaLabel: Am
      } = mm;
      return (0, Fm.jsx)(dm.d, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": xm || void 0,
        onClick: mm => {
          xm || Um(!Hm)
        },
        children: (0, Fm.jsx)(Pm.b, {
          checked: Hm,
          onChange: mm => {
            Um(mm.target.checked)
          },
          disabled: xm,
          ariaLabel: Am
        })
      })
    }

    function am(mm) {
      let {
        checked: Hm,
        setChecked: Um,
        disabled: dm
      } = mm;
      return (0, Fm.jsx)("div", {
        className: Dm()("SwitchContainer", {
          SwitchContainerDisabled: dm
        }),
        "data-click-sound": dm ? void 0 : "on",
        onClick: () => {
          dm || Um(!Hm)
        },
        children: (0, Fm.jsx)(Pm.b, {
          checked: Hm,
          onChange: mm => {
            Um(mm.target.checked)
          },
          disabled: !!dm
        })
      })
    }
  },
  8726: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(8729),
      Dm = Um(1471),
      Bm = Um(1544),
      Pm = Um(1361);
    const Lm = [...Am.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Fm(mm) {
      const {
        disabled: Hm,
        hideWrapper: Um
      } = mm, {
        t: dm
      } = (0, Dm.I)(), xm = (mm.advancedMode ? Lm.map((Hm => [Hm, mm.callbacks[Hm]])) : Am.k.map((Hm => [Hm, mm.callbacks[Hm]]))).map((mm => {
        let [Um, dm] = mm;
        return (0, Pm.jsx)(hm, {
          plugin: Um,
          callbacks: dm,
          disabled: Hm
        }, Um)
      }));
      return Um ? (0, Pm.jsx)("div", {
        className: "PluginsGrid",
        children: xm
      }) : (0, Pm.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Pm.jsx)("div", {
          className: "SectionTitle",
          children: dm("worldBuilder:pluginsSection")
        }), (0, Pm.jsx)(Bm.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: xm
        })]
      })
    }

    function hm(mm) {
      let {
        plugin: Hm,
        callbacks: {
          isEnabled: Um,
          Mq: dm
        },
        disabled: Am
      } = mm;
      const {
        t: Lm
      } = (0, Dm.I)(), Fm = Um();
      return (0, Pm.jsxs)(Bm.d, {
        level: 2,
        className: xm()("PluginCard", {
          PluginCardEnabled: Fm,
          PluginCardDisabledForm: Am
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Am || void 0,
        onClick: () => {
          Am || dm(!Fm)
        },
        children: [(0, Pm.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Pm.jsx)("img", {
            src: `/textures/games/classic/customGames/${Hm}.png`,
            alt: Hm
          })
        }), (0, Pm.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Pm.jsx)("div", {
            className: "PluginCardTitle",
            children: Lm(bm[Hm])
          }), (0, Pm.jsx)("div", {
            className: "PluginCardDescription",
            children: Lm(am[Hm])
          })]
        }), (0, Pm.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Lm(Fm ? "general:on" : "general:off")
        })]
      })
    }
    const bm = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      am = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8753: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Lm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1471),
      Dm = Um(1844),
      Bm = Um(1361);

    function Pm(mm) {
      let {
        textKey: Hm,
        allowed: Um
      } = mm;
      const {
        t: dm
      } = (0, Am.I)();
      return (0, Bm.jsxs)("li", {
        className: xm()("PolicyListItem", Um ? "Allowed" : "NotAllowed"),
        children: [(0, Bm.jsx)(Dm.d, {
          name: Um ? "check" : "x"
        }), (0, Bm.jsx)("span", {
          children: dm(Hm)
        })]
      })
    }

    function Lm(mm) {
      let {
        allowed: Hm,
        notAllowed: Um
      } = mm;
      return (0, Bm.jsxs)("ul", {
        className: "PolicyList",
        children: [Hm.map((mm => (0, Bm.jsx)(Pm, {
          textKey: mm,
          allowed: !0
        }, mm))), Um.map((mm => (0, Bm.jsx)(Pm, {
          textKey: mm,
          allowed: !1
        }, mm)))]
      })
    }
  },
  8743: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => lm,
      e: () => Im
    });
    var dm = Um(50),
      xm = Um(3877),
      Am = Um(1471),
      Dm = Um(8708),
      Bm = Um(1844),
      Pm = Um(1820),
      Lm = Um(1946),
      Fm = Um(8749),
      hm = Um(8753),
      bm = Um(1361);
    const am = xm.H.map((mm => `worldBuilder:publishingPolicy_${mm}`)),
      km = Object.keys(xm.I).map((mm => `worldBuilder:publishingPolicy_${mm}`));

    function Rm(mm) {
      let {
        onScrolledToEnd: Hm
      } = mm;
      return (0, bm.jsx)(Fm.b, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: Hm,
        children: (0, bm.jsx)(hm.e, {
          allowed: am,
          notAllowed: km
        })
      })
    }

    function lm(mm) {
      let {
        onAnswer: Hm
      } = mm;
      const [Um, xm] = (0, dm.useState)(!1), [Am, Bm] = (0, dm.useState)(!1), Lm = (0, dm.useCallback)((() => {
        Bm(!0)
      }), []);
      return (0, bm.jsxs)(Pm.k, {
        close: () => {
          Hm(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !Um,
          onClick: () => {
            Hm(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            Hm(!1)
          }
        },
        children: [(0, bm.jsx)(Rm, {
          onScrolledToEnd: Lm
        }), (0, bm.jsx)(Dm.f, {
          className: "PublishingPolicyAgree",
          label: Am ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !Am,
          onLabelClick: () => {
            xm(!Um)
          },
          children: (0, bm.jsx)(Dm.c, {
            checked: Um,
            setChecked: xm,
            disabled: !Am
          })
        })]
      })
    }

    function Im() {
      const {
        t: mm
      } = (0, Am.I)(), [Hm, Um] = (0, dm.useState)(!1);
      return (0, bm.jsxs)(bm.Fragment, {
        children: [(0, bm.jsxs)(Lm.X, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Um(!0)
          },
          children: [(0, bm.jsx)(Bm.d, {
            name: "shield-halved"
          }), " ", mm("worldBuilder:publishingPolicy")]
        }), Hm && (0, bm.jsx)(Pm.k, {
          close: () => {
            Um(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, bm.jsx)(Rm, {})
        })]
      })
    }
  },
  8706: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Rm,
      c: () => lm,
      e: () => Nm
    });
    Um(50);
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(483),
      Dm = Um(8729),
      Bm = Um(793),
      Pm = Um(8708),
      Lm = Um(5958),
      Fm = Um(1844),
      hm = Um(1471),
      bm = Um(8726),
      am = Um(1544),
      km = Um(1361);

    function Rm(mm) {
      let {
        icon: Hm,
        title: Um,
        disabled: dm,
        children: Am
      } = mm;
      return (0, km.jsxs)(am.d, {
        level: 3,
        surface: "control",
        className: xm()("ManageCard", {
          ManageCardDisabled: dm
        }),
        children: [(0, km.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, km.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, km.jsx)(Fm.d, {
              name: Hm
            })
          }), (0, km.jsx)("div", {
            children: (0, km.jsx)("h2", {
              className: "ManageCardTitle",
              children: Um
            })
          })]
        }), (0, km.jsxs)("div", {
          className: "ManageCardBody",
          children: [Am, dm && (0, km.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function lm(mm) {
      let {
        label: Hm,
        caption: Um,
        problem: dm,
        children: xm
      } = mm;
      return (0, km.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== Hm && (0, km.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: Hm
        }), xm, dm && (0, km.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: dm
        }), !dm && Um && (0, km.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Um
        })]
      })
    }

    function Im(mm) {
      let {
        label: Hm,
        caption: Um,
        disabled: dm,
        children: Am
      } = mm;
      return (0, km.jsxs)("div", {
        className: xm()("ManageField", {
          ManageFieldDisabled: dm
        }),
        children: [(0, km.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, km.jsx)("div", {
            className: "ManageFieldLabel",
            children: Hm
          }), (0, km.jsx)("div", {
            className: "ManageFieldCaption",
            children: Um
          })]
        }), (0, km.jsx)("div", {
          className: "ManageFieldControl",
          children: Am
        })]
      })
    }

    function Nm(mm) {
      var Hm, Um;
      let {
        schematicData: dm,
        updateSchematicData: xm,
        publishFormEnabled: Fm,
        formEnabled: am
      } = mm;
      const {
        t: lm
      } = (0, hm.I)(), Nm = !Fm, sm = {
        tpRequests: {
          isEnabled: () => !dm.disableTpRequests,
          Mq: mm => xm("disableTpRequests", !mm)
        },
        spawnProtection: {
          isEnabled: () => !dm.disableSpawnProtection,
          Mq: mm => xm("disableSpawnProtection", !mm)
        },
        spawnReset: {
          isEnabled: () => !!dm.enableSpawnReset,
          Mq: mm => xm("enableSpawnReset", mm)
        },
        smpMarketplace: {
          isEnabled: () => !!dm.enableSmpMarketplace,
          Mq: mm => xm("enableSmpMarketplace", mm)
        },
        survivalGuns: {
          isEnabled: () => !!dm.enableSurvivalGuns,
          Mq: mm => xm("enableSurvivalGuns", mm)
        },
        fallDamage: {
          isEnabled: () => !dm.disableFallDamage,
          Mq: mm => xm("disableFallDamage", !mm)
        },
        dayNight: {
          isEnabled: () => !!dm.enableDayNight,
          Mq: mm => xm("enableDayNight", mm)
        }
      };
      return (0, km.jsxs)(km.Fragment, {
        children: [!1 === dm.schematicContainsSpawnBlock && (0, km.jsx)("div", {
          className: "ManageWarningBanner",
          children: lm("worldBuilder:mustContainSpawnBlock")
        }), (0, km.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, km.jsxs)(Rm, {
            icon: "globe",
            title: lm("worldBuilder:worldRulesSection"),
            disabled: !am,
            children: [(0, km.jsx)(Im, {
              label: lm("classic:defaultGamemode"),
              caption: lm("classic:defaultGamemodeDescription"),
              disabled: Nm,
              children: (0, km.jsx)(Lm.d, {
                controlClassName: "ManageDropdown",
                options: Dm.D.map((mm => ({
                  value: mm,
                  label: Am.A[mm]
                }))),
                value: dm.defaultGamemode,
                onChange: mm => xm("defaultGamemode", mm.value)
              })
            }), (0, km.jsx)(Im, {
              label: lm("classic:voidDeathHeight"),
              caption: lm("classic:voidDeathHeightDescription"),
              disabled: Nm,
              children: (0, km.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, km.jsx)("input", {
                  type: "number",
                  max: Bm.F,
                  value: null !== (Hm = dm.voidDeathHeight) && void 0 !== Hm ? Hm : "",
                  onChange: mm => {
                    const Hm = parseInt(mm.target.value);
                    xm("voidDeathHeight", Hm)
                  }
                }), (0, km.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: lm("worldBuilder:blocksUnit")
                })]
              })
            }), (0, km.jsx)(Im, {
              label: lm("classic:worldBorder"),
              caption: lm("classic:worldBorderDescription"),
              disabled: Nm,
              children: (0, km.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, km.jsx)("input", {
                  type: "number",
                  min: Bm.R,
                  max: Bm.J,
                  placeholder: lm("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Um = dm.worldBorder) && void 0 !== Um ? Um : "",
                  onChange: mm => {
                    const Hm = parseInt(mm.target.value);
                    xm("worldBorder", isNaN(Hm) ? null : Hm)
                  }
                }), (0, km.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: lm("worldBuilder:blocksUnit")
                })]
              })
            }), (0, km.jsx)(Im, {
              label: lm("classic:disableMobs"),
              caption: lm("classic:disableMobsDescription"),
              disabled: Nm,
              children: (0, km.jsx)(Pm.g, {
                checked: dm.disableMobs,
                setChecked: mm => xm("disableMobs", mm),
                disabled: Nm
              })
            })]
          }), (0, km.jsxs)(Rm, {
            icon: "user-group",
            title: lm("worldBuilder:playerAndLobbySection"),
            disabled: !am,
            children: [(0, km.jsx)(Im, {
              label: lm("classic:disableKeepInventory"),
              caption: lm("classic:disableKeepInventoryDescription"),
              disabled: Nm,
              children: (0, km.jsx)(Pm.g, {
                checked: dm.disableKeepInventory,
                setChecked: mm => xm("disableKeepInventory", mm),
                disabled: Nm
              })
            }), (0, km.jsx)(Im, {
              label: lm("classic:persistInventory"),
              caption: lm("classic:persistInventoryDescription"),
              disabled: Nm,
              children: (0, km.jsx)(Lm.d, {
                controlClassName: "ManageDropdown",
                options: Dm.m.map((mm => ({
                  value: mm,
                  label: Am.h[mm]
                }))),
                value: dm.persistInventory,
                onChange: mm => xm("persistInventory", mm.value)
              })
            }), (0, km.jsx)(Im, {
              label: lm("classic:persistWorld"),
              caption: lm("classic:persistWorldDescription"),
              disabled: Nm,
              children: (0, km.jsx)(Pm.g, {
                checked: dm.persistWorld,
                setChecked: mm => xm("persistWorld", mm),
                disabled: Nm
              })
            }), (0, km.jsx)(Im, {
              label: lm("classic:disableLobbySpawn"),
              caption: lm("classic:disableLobbySpawnDescription"),
              disabled: Nm,
              children: (0, km.jsx)(Pm.g, {
                checked: dm.disableLobbySpawn,
                setChecked: mm => xm("disableLobbySpawn", mm),
                disabled: Nm
              })
            }), (0, km.jsx)(Im, {
              label: lm("classic:hideLobbyCode"),
              caption: lm("classic:hideLobbyCodeDescription"),
              disabled: Nm,
              children: (0, km.jsx)(Pm.g, {
                checked: dm.hideLobbyCode,
                setChecked: mm => xm("hideLobbyCode", mm),
                disabled: Nm
              })
            })]
          })]
        }), (0, km.jsx)(Rm, {
          icon: "layer-group",
          title: lm("worldBuilder:pluginsSection"),
          disabled: !am,
          children: (0, km.jsx)(bm.d, {
            callbacks: sm,
            disabled: Nm,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8701: (mm, Hm, Um) => {
    Um.d(Hm, {
      h: () => IH,
      b: () => lH,
      e: () => RH,
      j: () => NH
    });
    var dm = Um(50),
      xm = Um(1814),
      Am = Um(1946),
      Dm = Um(2317),
      Bm = Um(1471),
      Pm = Um(1957),
      Lm = Um(1822),
      Fm = Um(1844),
      hm = Um(780),
      bm = Um(8706),
      am = Um(8737),
      km = Um(1319),
      Rm = Um.n(km),
      lm = Um(2084),
      Im = Um(1988),
      Nm = Um(3135),
      sm = Um(1376),
      pm = Um(8672),
      Mm = Um(8769),
      Km = Um(7428),
      Qm = Um(1953),
      qm = Um(8760),
      cm = Um(8753),
      Xm = Um(1585),
      tm = Um(2483),
      jm = Um(454),
      Zm = Um(2251);
    const Cm = 2048,
      nm = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      om = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class zm extends Error {}
    class Jm extends Error {}
    class um extends Error {}
    var Tm = Um(1361);
    const em = 50,
      Sm = .3;

    function rm(mm, Hm) {
      const Um = document.createElement("canvas"),
        {
          width: dm,
          height: xm
        } = function(mm, Hm) {
          const Um = Math.min(1, Cm / Math.max(mm, Hm));
          return {
            width: Math.max(1, Math.round(mm * Um)),
            height: Math.max(1, Math.round(Hm * Um))
          }
        }(mm.naturalWidth, mm.naturalHeight);
      Um.width = dm, Um.height = xm;
      const Am = Um.getContext("2d");
      if (!Am) throw new Error(`No 2d context for a ${dm}x${xm} canvas`);
      Am.imageSmoothingQuality = "high", Am.drawImage(mm, 0, 0, dm, xm);
      let Dm = .92,
        Bm = Um.toDataURL("image/jpeg", Dm);
      for (; .75 * Bm.length > Hm && Dm > .05;) Dm -= .05, Bm = Um.toDataURL("image/jpeg", Dm);
      if (!Bm.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${dm}x${xm} canvas`);
      return {
        dataUrl: Bm,
        finalQuality: Dm
      }
    }
    async function gm(mm) {
      const Hm = await
      function(mm) {
        return new Promise(((Hm, Um) => {
          const dm = new FileReader;
          dm.onload = () => Hm(dm.result), dm.onerror = () => {
            var mm;
            return Um(null !== (mm = dm.error) && void 0 !== mm ? mm : new Error("Couldn't read the file"))
          }, dm.readAsDataURL(mm)
        }))
      }(mm), Um = await
      function(mm) {
        return new Promise(((Hm, Um) => {
          const dm = new Image;
          dm.onload = () => Hm(dm), dm.onerror = () => Um(new um("Failed to load image")), dm.src = mm
        }))
      }(Hm);
      if (0 === Um.naturalWidth || 0 === Um.naturalHeight) throw new um(`Image has no size (${Um.naturalWidth}x${Um.naturalHeight})`);
      if (Um.naturalHeight > Um.naturalWidth) throw new zm;
      const dm = 1024 * em,
        {
          dataUrl: xm,
          finalQuality: Am
        } = rm(Um, dm);
      if (Math.ceil(.75 * xm.length) > dm) throw new Jm;
      return {
        base64Jpg: xm,
        heavilyCompressed: Am < Sm
      }
    }

    function ym(mm) {
      var Hm;
      let {
        schematicId: Um,
        hasReadUploadPolicy: xm,
        onPolicyValidationError: Pm,
        onThumbnailReady: Lm
      } = mm;
      const {
        t: bm
      } = (0, Bm.I)(), [am, km] = (0, dm.useState)(null), [lm, Im] = (0, dm.useState)(""), [Nm, sm] = (0, dm.useState)(""), [pm, Qm] = (0, dm.useState)(!0), [qm, cm] = (0, dm.useState)(!1), Xm = (0, dm.useRef)(!1), [Cm, em] = (0, dm.useState)(null), [Sm, rm] = (0, dm.useState)(!1), [ym, Em] = (0, dm.useState)(!1), Vm = (0, dm.useRef)(0), Wm = mm => (em(null), rm(!1), km(null), Im(mm), ++Vm.current), {
        getRootProps: Om,
        getInputProps: fm,
        isDragActive: Gm
      } = (0, Mm.b)({
        accept: {
          "image/*": nm
        },
        multiple: !1,
        onDropRejected: mm => {
          mm.some((mm => mm.errors.some((mm => "file-invalid-type" === mm.code)))) && (Wm(""), em(bm("feedback:fileTypeImages")))
        },
        onDrop: async mm => {
          if (0 === mm.length) return;
          const Hm = mm[0],
            Um = Wm(Hm.name);
          try {
            const mm = await gm(Hm);
            if (Um !== Vm.current) return;
            km(mm), rm(mm.heavilyCompressed)
          } catch (dm) {
            if (Um !== Vm.current) return;
            const mm = function(mm, Hm) {
              if (mm instanceof zm) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (mm instanceof Jm) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (mm instanceof um) {
                const mm = Hm.name.toLowerCase();
                return om.has(Hm.type) || nm.some((Hm => mm.endsWith(Hm))) ? {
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
            }(dm, Hm);
            null !== mm.reportCode && (0, tm.reportClientError)("uncaught", dm, mm.reportCode), em(bm(mm.key, mm.params))
          }
        },
        useFsAccessApi: !1
      }), wm = lm.length <= 30 ? lm : `${lm.slice(0,27)}...`, Ym = null !== (Hm = null === am || void 0 === am ? void 0 : am.base64Jpg) && void 0 !== Hm ? Hm : null, im = Nm.trim(), mH = im.length >= hm.g && im.length <= hm.f, HH = ym && !am && !Cm, UH = ym && !mH;
      return (0, Tm.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Tm.jsxs)("div", {
          ...Om({
            className: Rm()("ThumbnailUploadDropzone", {
              ActiveDrag: Gm,
              ValidationError: HH
            })
          }),
          children: [(0, Tm.jsx)("input", {
            ...fm()
          }), !Gm && Ym ? (0, Tm.jsxs)(Tm.Fragment, {
            children: [(0, Tm.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Tm.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Tm.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Tm.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Tm.jsx)("img", {
                    src: Ym,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Tm.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Tm.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Tm.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Tm.jsx)("img", {
                    src: Ym,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Tm.jsxs)("div", {
              children: [(0, Tm.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: wm
              }), (0, Tm.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: bm("thumbnail:preview")
              })]
            })]
          }) : (0, Tm.jsxs)(Tm.Fragment, {
            children: [(0, Tm.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Tm.jsx)(Fm.d, {
                name: "image"
              })
            }), (0, Tm.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: bm("thumbnail:dragImageHere")
            })]
          })]
        }), HH && (0, Tm.jsx)("div", {
          className: "ThumbnailUploadError",
          children: bm("thumbnail:imageRequired")
        }), (0, Tm.jsx)(Dm.b, {
          className: Rm()("ThumbnailUploadNameInput", {
            ValidationError: UH
          }),
          placeholderText: bm("thumbnail:thumbnailName"),
          defaultValue: Nm,
          onValueChange: mm => {
            sm(mm)
          },
          maxLength: hm.f
        }), UH && (0, Tm.jsx)("div", {
          className: "ThumbnailUploadError",
          children: bm("thumbnail:nameRequired", {
            min: hm.g,
            max: hm.f
          })
        }), (0, Tm.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Tm.jsx)(Km.b, {
            checked: pm,
            onChange: mm => {
              Qm(mm.target.checked)
            }
          }), bm("thumbnail:setAsThumbnailOnceApproved")]
        }), Sm && (0, Tm.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: bm("thumbnail:heavyCompressionWarning")
        }), Cm && (0, Tm.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Cm
        }), (0, Tm.jsx)(Am.h, {
          disabled: qm,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (Em(!0), !Xm.current && am && mH && xm) {
              Xm.current = !0, cm(!0), em(null);
              try {
                await Lm(am.base64Jpg, im, pm ? Um : null)
              } catch (mm) {
                const Hm = function(mm) {
                  var Hm;
                  if (mm instanceof jm.b && mm.errorMessageForUser) return {
                    key: mm.errorMessageForUser,
                    params: null !== (Hm = mm.errorMessageTranslationParams) && void 0 !== Hm ? Hm : void 0,
                    reportCode: null
                  };
                  const Um = `thumbnail_upload_${(0,Zm.d)(mm)}`;
                  return mm instanceof jm.b && 429 === mm.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: Um
                  } : (0, Zm.b)(mm) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: Um
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: Um
                  }
                }(mm);
                null !== Hm.reportCode && (0, tm.reportClientError)("uncaught", mm, Hm.reportCode), em(bm(Hm.key, Hm.params))
              } finally {
                Xm.current = !1, cm(!1)
              }
            } else xm || Pm()
          },
          children: bm(qm ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Em = 2e3;

    function Vm(mm) {
      let {
        schematicId: Hm,
        ownedThumbnailCount: Um,
        onClose: xm,
        onThumbnailReady: Am
      } = mm;
      const {
        t: Dm
      } = (0, Bm.I)(), {
        userContext: Lm
      } = (0, sm.e)(), [bm, am] = (0, dm.useState)(!1), [km, lm] = (0, dm.useState)(!1), [Im, Nm] = (0, dm.useState)(!1), pm = (0, dm.useRef)(), {
        loading: Mm,
        eligibility: tm
      } = (0, qm.e)(), jm = (0, qm.i)();
      (0, dm.useEffect)((() => () => {
        clearTimeout(pm.current)
      }), []);
      const Zm = [];
      Lm.isLoggedIn() || Zm.push(Dm("thumbnail:mustBeLoggedInToUpload")), Um >= hm.S && Zm.push(Dm("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: hm.S
      }));
      const Cm = null === tm || void 0 === tm ? void 0 : tm.thumbnailUploadWait;
      if (Cm && Zm.push(jm("accountAge" === Cm.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Cm.until)), !bm && Zm.length > 0) return (0, Tm.jsxs)(Tm.Fragment, {
        children: [(0, Tm.jsx)(Xm.b, {
          role: "heading",
          "aria-level": 1,
          children: Dm("thumbnail:cannotUploadThumbnail")
        }), (0, Tm.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: Zm.map((mm => (0, Tm.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, Tm.jsx)(Fm.d, {
              name: "triangle-exclamation"
            }), (0, Tm.jsx)("span", {
              children: mm
            })]
          }, mm)))
        })]
      });
      if (Mm) return (0, Tm.jsxs)(Tm.Fragment, {
        children: [(0, Tm.jsx)(Xm.b, {
          role: "heading",
          "aria-level": 1,
          children: Dm("thumbnail:uploadThumbnail")
        }), (0, Tm.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, Tm.jsx)(Pm.e, {})
        })]
      });
      return (0, Tm.jsxs)(Tm.Fragment, {
        children: [(0, Tm.jsx)(Xm.b, {
          role: "heading",
          "aria-level": 1,
          children: Dm("thumbnail:uploadThumbnail")
        }), (0, Tm.jsxs)("div", {
          className: Rm()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: bm
          }),
          children: [bm && (0, Tm.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, Tm.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, Tm.jsx)(Fm.d, {
                name: "check"
              }), (0, Tm.jsx)(Qm.b, {})]
            }), (0, Tm.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: Dm("thumbnail:thumbnailUploaded")
            })]
          }), (0, Tm.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, Tm.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, Tm.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: Dm("thumbnail:chooseImage", {
                  maxSizeKb: em
                })
              }), (0, Tm.jsx)(ym, {
                schematicId: Hm,
                hasReadUploadPolicy: km,
                onPolicyValidationError: () => {
                  Nm(!0)
                },
                onThumbnailReady: async (mm, Hm, Um) => {
                  await Am(mm, Hm, Um), am(!0), pm.current = setTimeout(xm, Em)
                }
              })]
            }), (0, Tm.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, Tm.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: Dm("thumbnail:uploadPolicy")
              }), (0, Tm.jsx)(cm.e, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, Tm.jsxs)("label", {
                className: Rm()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: Im && !km
                }),
                children: [(0, Tm.jsx)(Km.b, {
                  checked: km,
                  onChange: mm => {
                    lm(mm.target.checked)
                  }
                }), Dm("thumbnail:agreeToUploadPolicy")]
              }), Im && !km && (0, Tm.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: Dm("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var Wm = Um(1544);

    function Om(mm) {
      let {
        imageUrl: Hm,
        thumbnailName: Um,
        onClose: dm
      } = mm;
      const {
        t: xm
      } = (0, Bm.I)();
      return (0, Tm.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Tm.jsx)(Xm.b, {
          children: xm("thumbnail:deleteThumbnail")
        }), (0, Tm.jsxs)(Wm.d, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== Hm && (0, Tm.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: Hm,
            alt: Um
          }), (0, Tm.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Um
          })]
        }), (0, Tm.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: xm("thumbnail:deleteThumbnailConfirmation")
        }), (0, Tm.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Tm.jsxs)(Am.N, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => dm(!0),
            children: [(0, Tm.jsx)(Fm.d, {
              name: "trash-can"
            }), " ", xm("general:delete")]
          }), (0, Tm.jsx)(Am.e, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => dm(!1),
            children: xm("general:cancel")
          })]
        })]
      })
    }
    var fm = Um(135);
    const Gm = ["thumbnail:policyFollowGuidelines"],
      wm = {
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
          policyRows: Gm,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Gm,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Gm,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Ym(mm) {
      let {
        rejectedThumbnails: Hm,
        isAcknowledging: Um,
        onAcknowledge: dm
      } = mm;
      const {
        t: xm
      } = (0, Bm.I)();
      return (0, Tm.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Tm.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: xm("thumbnail:rejectedByModerators")
        }), Hm.map((mm => (0, Tm.jsx)(im, {
          rejected: mm
        }, mm.thumbnail.id))), (0, Tm.jsx)(Am.h, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: dm,
          disabled: Um,
          children: Um ? (0, Tm.jsx)(Pm.e, {}) : xm("thumbnail:gotIt")
        })]
      })
    }

    function im(mm) {
      var Hm;
      let {
        rejected: {
          thumbnail: Um,
          rejection: dm
        }
      } = mm;
      const {
        t: xm
      } = (0, Bm.I)(), Am = null !== (Hm = (0, fm.c)(wm, dm.policyId)) && void 0 !== Hm ? Hm : wm["custom-game-bad-thumbnail"], Dm = new Date(dm.at).toLocaleDateString();
      return (0, Tm.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Tm.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Um.preview && (0, Tm.jsx)("img", {
            src: Um.preview,
            alt: Um.name
          }), null === Um.preview && (0, Tm.jsx)(Fm.d, {
            name: "image-slash"
          })]
        }), (0, Tm.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Tm.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Um.name
          }), (0, Tm.jsx)("div", {
            children: null !== dm.gameName ? xm("thumbnail:rejectedGameAndDate", {
              game: dm.gameName,
              date: Dm
            }) : Dm
          }), null !== dm.reason && (0, Tm.jsx)("div", {
            children: xm("creatorModeration:moderatorNote", {
              reason: dm.reason
            })
          }), Am.policyRows.length > 0 && (0, Tm.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Am.policyRows.map((mm => (0, Tm.jsxs)("li", {
              children: [(0, Tm.jsx)(Fm.d, {
                name: "x"
              }), (0, Tm.jsx)("span", {
                children: xm(mm)
              })]
            }, mm)))
          }), (0, Tm.jsxs)("div", {
            children: [null !== Am.example && null === dm.reason && `${xm(Am.example)} `, xm(Am.fix)]
          })]
        })]
      })
    }
    var mH = Um(1478);

    function HH(mm) {
      return null !== mm.preview ? mm.preview : mm.approved ? `${mH.clientSideServerUrls.s3Url}/${(0,lm.d)(mm.id)}` : null
    }

    function UH(mm) {
      return null !== mm.pendingKey ? {
        pendingKey: mm.pendingKey
      } : {
        thumbnailId: mm.id
      }
    }

    function dH(mm) {
      var Hm, Um;
      let {
        schematicData: Dm,
        updateSchematicData: Lm,
        publishFormEnabled: hm,
        onClose: bm
      } = mm;
      const {
        t: am
      } = (0, Bm.I)(), {
        userContext: km,
        isUserContextUpdating: lm
      } = (0, sm.e)(), Mm = (0, Nm.b)(), [Km, Qm] = (0, dm.useState)([]), [qm, cm] = (0, dm.useState)([]), [Xm, tm] = (0, dm.useState)(!0), [jm, Zm] = (0, dm.useState)(!1), [Cm, nm] = (0, dm.useState)(null !== (Hm = Dm.customThumbnailId) && void 0 !== Hm ? Hm : null), [om, zm] = (0, dm.useState)(null), Jm = (0, dm.useRef)(null !== (Um = Dm.customThumbnailId) && void 0 !== Um ? Um : null), um = (0, dm.useRef)(0), em = (0, dm.useRef)(null), Sm = (0, dm.useRef)(null), rm = (0, dm.useRef)(null), gm = (0, dm.useRef)(!1);

      function ym(mm, Hm) {
        rm.current && (clearTimeout(rm.current), rm.current = null), zm(mm), null !== mm && Hm && (rm.current = setTimeout((() => {
          zm(null), rm.current = null
        }), 5e3))
      }(0, dm.useEffect)((() => () => {
        clearTimeout(Sm.current), clearTimeout(rm.current)
      }), []);
      const Em = (0, dm.useCallback)((() => {
        tm(!0), Im.d.getOwnedThumbnails(km).then((mm => {
          const Hm = [],
            Um = [];
          for (const dm of mm.thumbnails) dm.rejection ? Hm.push({
            thumbnail: dm,
            rejection: dm.rejection
          }) : Um.push(dm);
          Hm.sort(((mm, Hm) => Hm.rejection.at - mm.rejection.at)), Um.sort(((mm, Hm) => {
            const Um = mm.approved ? 1 : 0,
              dm = (Hm.approved ? 1 : 0) - Um;
            return 0 !== dm ? dm : Hm.lastUpdatedAt - mm.lastUpdatedAt
          })), cm(Hm), Qm(Um)
        })).catch((mm => {
          console.error("Failed to fetch thumbnails:", mm)
        })).finally((() => {
          tm(!1)
        }))
      }), [km]);
      async function fm(mm, Hm, Um) {
        return Im.d.uploadSchematicThumbnail(km, mm, Hm, Um).then((() => {
          ym({
            text: am("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Em()
        }))
      }

      function Gm() {
        um.current = Date.now(), Sm.current = null;
        const mm = em.current;
        em.current = null, ym({
          text: am("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Im.d.setSchematicThumbnail(km, Dm.schematicId, mm).then((() => {
          Mm.current && (ym({
            text: am("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Jm.current = mm, Lm("customThumbnailId", mm), Lm("customThumbnailBlurhash", void 0), Lm("customThumbnailVariants", void 0))
        })).catch((mm => {
          Mm.current && (ym({
            text: mm.errorMessageForUser ? am(mm.errorMessageForUser, mm.errorMessageTranslationParams) : am("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), nm(Jm.current))
        }))
      }

      function wm(mm) {
        nm(mm), em.current = mm;
        const Hm = Date.now() - um.current;
        Hm >= 1e3 ? Gm() : (ym({
          text: am("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Sm.current || (Sm.current = setTimeout((() => {
          Gm()
        }), 1e3 - Hm)))
      }
      return (0, dm.useEffect)((() => {
        !1 === lm && Em()
      }), [lm, Em]), (0, Tm.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Tm.jsxs)("div", {
          className: "SectionTitle",
          children: [am("thumbnail:gameThumbnail"), om && (0, Tm.jsx)("span", {
            className: Rm()("ThumbnailActionMsg", `ThumbnailActionMsg--${om.type}`),
            children: om.text
          })]
        }), (0, Tm.jsxs)(Wm.d, {
          level: 2,
          className: "SectionBody",
          children: [qm.length > 0 && (0, Tm.jsx)(Ym, {
            rejectedThumbnails: qm,
            isAcknowledging: jm,
            onAcknowledge: async function() {
              Zm(!0);
              const mm = await Promise.allSettled(qm.map((mm => {
                let {
                  thumbnail: Hm
                } = mm;
                return Im.d.deleteSchematicThumbnail(km, UH(Hm))
              })));
              if (!Mm.current) return;
              Zm(!1);
              const Hm = mm.filter((mm => "rejected" === mm.status));
              Hm.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", Hm), ym({
                text: am("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Em()
            }
          }), (0, Tm.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Tm.jsxs)(Wm.d, {
              level: 3,
              surface: "raised",
              className: Rm()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Cm
              }),
              "data-click-sound": "on",
              onClick: () => wm(null),
              children: [(0, Tm.jsx)(pm.c, {
                game: {
                  schematicId: Dm.schematicId,
                  imageBlurhash: Dm.imageBlurhash
                }
              }), (0, Tm.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: am("general:default")
              })]
            }), Xm && (0, Tm.jsx)(Pm.e, {}), Km.map((mm => {
              var Hm;
              const Um = HH(mm);
              return (0, Tm.jsxs)(Wm.d, {
                level: 3,
                surface: "raised",
                className: Rm()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: mm.approved && Cm === mm.id,
                  ThumbnailGridItemPending: !mm.approved
                }),
                "data-click-sound": mm.approved ? "on" : void 0,
                onClick: () => {
                  mm.approved && wm(mm.id)
                },
                children: [null !== Um && (0, Tm.jsx)("img", {
                  src: Um,
                  alt: mm.name
                }), (0, Tm.jsx)(Am.N, {
                  className: "ThumbnailDeleteButton",
                  onClick: Hm => async function(mm, Hm) {
                    mm.stopPropagation();
                    const Um = await xm.NotificationProvider.showCustomPopup({
                        body: mm => (0, Tm.jsx)(Om, {
                          imageUrl: HH(Hm),
                          thumbnailName: Hm.name,
                          onClose: Hm => {
                            Hm && (gm.current = !0), mm()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: bm
                      }).getResult(),
                      dm = gm.current;
                    gm.current = !1, dm && !0 === Um && (Mm.current && ym({
                      text: am("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Im.d.deleteSchematicThumbnail(km, UH(Hm)).then((() => {
                      Mm.current && (ym({
                        text: am("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== Hm.id && Jm.current === Hm.id && wm(null), Em())
                    })).catch((mm => {
                      Mm.current && ym({
                        text: mm.errorMessageForUser ? am(mm.errorMessageForUser, mm.errorMessageTranslationParams) : am("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(Hm, mm),
                  children: (0, Tm.jsx)(Fm.d, {
                    name: "trash-can"
                  })
                }), mm.approved && (0, Tm.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: mm.name
                }), !mm.approved && (0, Tm.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Tm.jsx)(Fm.d, {
                    name: "hourglass-clock"
                  })
                }), !mm.approved && (0, Tm.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [mm.name, (0, Tm.jsx)("br", {}), am("thumbnail:pendingApproval")]
                })]
              }, null !== (Hm = mm.id) && void 0 !== Hm ? Hm : mm.pendingKey)
            })), (0, Tm.jsxs)("div", {
              className: Rm()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !hm
              }),
              "data-click-sound": hm ? "on" : void 0,
              onClick: () => {
                hm && function(mm) {
                  let {
                    schematicId: Hm,
                    ownedThumbnailCount: Um,
                    onThumbnailReady: dm,
                    onClose: Am
                  } = mm;
                  xm.NotificationProvider.showCustomPopup({
                    body: mm => (0, Tm.jsx)(Vm, {
                      schematicId: Hm,
                      ownedThumbnailCount: Um,
                      onClose: mm,
                      onThumbnailReady: dm
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Am,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Dm.schematicId,
                  ownedThumbnailCount: Km.length,
                  onThumbnailReady: fm,
                  onClose: bm
                })
              },
              children: [(0, Tm.jsx)(Fm.d, {
                name: "plus"
              }), (0, Tm.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: am("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var xH = Um(3181),
      AH = Um(8799),
      DH = Um(8803),
      BH = Um(8806);

    function PH(mm) {
      let {
        schematicData: Hm,
        setTexturePack: Um,
        initializeTexturePack: xm,
        publishFormEnabled: Am
      } = mm;
      const {
        t: Dm
      } = (0, Bm.I)(), [Pm, Lm] = (0, dm.useState)(null), [Fm, hm] = (0, dm.useState)(null), [bm, am] = (0, dm.useState)(!1), km = (0, Nm.b)(), lm = Am && !bm, Im = Hm.customTexturePackKey;

      function sm(mm) {
        var Hm;
        Lm(mm.metaData.id), hm(null !== (Hm = mm.metaData.fromFolderName) && void 0 !== Hm ? Hm : null), (mm.metaData.id !== xH.n.CUSTOM || mm.metaData.fromFolderName) && Um(mm)
      }
      return (0, dm.useEffect)((() => {
        Im && (am(!0), (0, AH.e)(Im).then((mm => {
          var Hm;
          km.current && (mm ? (Lm(mm.metaData.id), hm(null !== (Hm = mm.metaData.fromFolderName) && void 0 !== Hm ? Hm : null), xm(mm)) : console.error(`No texture pack at ${Im}`))
        })).catch((mm => {
          console.error("Error fetching texture pack: ", mm)
        })).finally((() => {
          am(!1)
        })))
      }), [Im, xm, km]), (0, Tm.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Tm.jsx)("div", {
          className: "SectionTitle",
          children: Dm("customTexturePack:customTexturePack")
        }), (0, Tm.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Tm.jsx)(Wm.d, {
            level: 3,
            className: Rm()("TexturePack", {
              Selected: null === Pm && !bm,
              Disabled: !lm
            }),
            "data-click-sound": lm ? "on" : void 0,
            onClick: () => {
              lm && (Lm(null), Um(null), hm(null))
            },
            children: (0, Tm.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(xH.n).map((mm => (0, Tm.jsx)(DH.d, {
            id: mm,
            isSelected: mm === Pm,
            setSelected: sm,
            disabled: !lm
          }, mm)))]
        }), Pm === xH.n.CUSTOM && (0, Tm.jsx)(BH.e, {
          folderName: Fm,
          onTexturePackUpdated: sm,
          disabled: !lm,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var LH = Um(8837),
      FH = Um(483),
      hH = Um(8708),
      bH = Um(5958);

    function aH(mm) {
      var Hm;
      let {
        gameCategory: Um,
        setGameCategory: dm,
        disabled: xm
      } = mm;
      const Dm = null !== (Hm = (0, FH.zb)(Um)) && void 0 !== Hm ? Hm : "other";
      return (0, Tm.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Tm.jsx)(hH.f, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: xm,
          children: (0, Tm.jsx)(bH.d, {
            options: FH.lb.map((mm => ({
              value: mm,
              label: FH.jb[mm]
            }))),
            value: Dm,
            onChange: mm => {
              mm.value !== Dm && dm(FH.fb[mm.value][0])
            }
          })
        }), (0, Tm.jsx)(hH.f, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: xm,
          children: (0, Tm.jsx)(Wm.d, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: FH.fb[Dm].map((mm => (0, Tm.jsx)(Am.X, {
              active: mm === Um,
              onClick: () => {
                dm(mm)
              },
              children: (0, FH.yb)(mm)
            }, mm)))
          })
        })]
      })
    }
    var kH = Um(8743);

    function RH(mm) {
      let {
        editor: Hm,
        onClose: Um
      } = mm;
      const {
        t: dm
      } = (0, Bm.I)(), {
        schematicData: xm,
        updateSchematicData: Am,
        publishFormEnabled: Pm,
        formEnabled: Lm
      } = Hm;
      return (0, Tm.jsxs)(Tm.Fragment, {
        children: [(0, Tm.jsxs)(bm.b, {
          icon: "pen-to-square",
          title: dm("worldBuilder:basicsSection"),
          disabled: !Lm,
          children: [(0, Tm.jsx)(bm.c, {
            label: dm("general:name"),
            caption: dm("worldBuilder:schematicNameTagsHint"),
            children: (0, Tm.jsx)(Dm.b, {
              className: "SchematicPageName",
              defaultValue: xm.name,
              onValueChange: mm => Am("name", mm),
              placeholderText: dm("worldBuilder:schematicNamePlaceholder"),
              maxLength: hm.eb
            })
          }), (0, Tm.jsx)(bm.c, {
            label: dm("general:description"),
            children: (0, Tm.jsx)(Dm.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: xm.description,
              onValueChange: mm => Am("description", mm),
              placeholderText: dm("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: hm.cb
            })
          }), (0, Tm.jsx)(aH, {
            gameCategory: xm.gameCategory,
            setGameCategory: mm => Am("gameCategory", mm),
            disabled: !Pm
          }), !0 === xm.gamePublished && (0, Tm.jsx)(dH, {
            schematicData: xm,
            updateSchematicData: Am,
            publishFormEnabled: Pm,
            onClose: function() {
              null === Um || void 0 === Um || Um()
            }
          }), (0, Tm.jsx)(kH.e, {})]
        }), (0, Tm.jsx)(bm.e, {
          schematicData: xm,
          updateSchematicData: Am,
          publishFormEnabled: Pm,
          formEnabled: Lm
        }), !0 === xm.gamePublished && (0, Tm.jsx)(bm.b, {
          icon: "palette",
          title: dm("worldBuilder:texturePackSection"),
          disabled: !Lm,
          children: (0, Tm.jsx)(PH, {
            schematicData: xm,
            setTexturePack: Hm.setTexturePack,
            initializeTexturePack: Hm.initializeTexturePack,
            publishFormEnabled: Pm
          })
        })]
      })
    }

    function lH(mm) {
      let {
        editor: Hm
      } = mm;
      const {
        t: Um
      } = (0, Bm.I)(), {
        schematicData: dm,
        formEnabled: xm,
        hasUnsavedChanges: Dm,
        publishSuspendedUntil: hm
      } = Hm, bm = (0, qm.k)(), am = !0 === dm.gamePublished ? hm : null, km = xm && Dm && null === am;
      return (0, Tm.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== am && (0, Tm.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: bm(am)
        }), xm && Dm && null === am && (0, Tm.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Tm.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Um("worldBuilder:unsavedChanges")]
        }), (0, Tm.jsx)(Lm.d, {
          tooltipInner: (0, Tm.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Um(xm && !Dm ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Tm.jsxs)(Am.d, {
            className: "SaveChangesButton",
            onClick: () => Hm.saveSchematic(dm.gamePublished),
            disabled: !km,
            children: [(0, Tm.jsxs)("span", {
              className: xm ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Tm.jsx)(Fm.d, {
                name: "wrench"
              }), " ", Um("worldBuilder:saveChanges")]
            }), !xm && (0, Tm.jsx)(Pm.e, {})]
          })
        })]
      })
    }

    function IH(mm) {
      let {
        schematic: Hm,
        onSchematicUpdate: Um,
        onClose: xm,
        inSourceWorld: Dm,
        presetGameCategory: Pm
      } = mm;
      const {
        t: Lm
      } = (0, Bm.I)();

      function Fm() {
        null === xm || void 0 === xm || xm()
      }
      const hm = (0, LH.b)(Hm, {
        onNavigateAway: Fm,
        inSourceWorld: Dm,
        presetGameCategory: Pm
      });
      return (0, dm.useEffect)((() => {
        null === Um || void 0 === Um || Um(hm.schematicData)
      }), [hm.schematicData, Um]), (0, Tm.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Tm.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Tm.jsx)(Am.b, {
            onClick: Fm,
            children: Lm("worldBuilder:back")
          }), (0, Tm.jsx)(bm.b, {
            icon: "rocket-launch",
            title: Lm("worldBuilder:actionsSection"),
            disabled: !hm.formEnabled,
            children: (0, Tm.jsx)(am.c, {
              editor: hm
            })
          }), (0, Tm.jsx)(RH, {
            editor: hm,
            onClose: Fm
          })]
        }), (0, Tm.jsx)(lH, {
          editor: hm
        })]
      })
    }

    function NH(mm) {
      let {
        schematic: Hm,
        onSchematicUpdate: Um,
        onClose: dm,
        inSourceWorld: Am,
        presetGameCategory: Dm
      } = mm;
      xm.NotificationProvider.showCustomPopup({
        body: mm => (0, Tm.jsx)(IH, {
          schematic: Hm,
          onSchematicUpdate: Um,
          onClose: mm,
          inSourceWorld: Am,
          presetGameCategory: Dm
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: dm,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8737: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1471),
      Bm = Um(1844),
      Pm = Um(1946),
      Lm = Um(1822),
      Fm = Um(1957),
      hm = Um(8743),
      bm = Um(1820),
      am = Um(8760),
      km = Um(1361);

    function Rm(mm) {
      let {
        editor: Hm,
        className: Um,
        publishRefusal: xm = null
      } = mm;
      const {
        t: Rm
      } = (0, Dm.I)(), {
        schematicData: lm,
        formEnabled: Im,
        publishFormEnabled: Nm,
        publishSuspendedUntil: sm
      } = Hm, pm = !Im || !Nm, Mm = (0, am.k)(), [Km, Qm] = (0, dm.useState)(!1), qm = () => {
        Qm(!1)
      };
      return (0, km.jsxs)("div", {
        className: Am()("PublishButtonContainer", Um),
        children: [Hm.canEditSourceWorld && (0, km.jsxs)(Pm.d, {
          onClick: Hm.editSourceWorld,
          disabled: !Im,
          children: [(0, km.jsx)(Bm.d, {
            name: "edit"
          }), " ", Rm("worldBuilder:editSourceWorld")]
        }), !lm.gamePublished && (0, km.jsx)(Lm.d, {
          tooltipInner: (0, km.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== xm && void 0 !== xm ? xm : Rm("worldBuilder:publishAsGameDescription")
          }),
          children: (0, km.jsxs)(Pm.h, {
            onClick: () => {
              if (!0 !== lm.isStarterAutoExport) return Hm.saveSchematic(!0);
              Qm(!0)
            },
            disabled: pm || null !== xm || null !== sm,
            children: [(0, km.jsx)(Bm.d, {
              name: "rocket-launch"
            }), " ", Rm("worldBuilder:publishAsGame"), " ", (0, km.jsx)(Bm.d, {
              name: "info-circle"
            })]
          })
        }), !0 === lm.gamePublished && (0, km.jsxs)(km.Fragment, {
          children: [(0, km.jsx)(Lm.d, {
            tooltipInner: (0, km.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Rm("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, km.jsxs)(Pm.N, {
              onClick: Hm.unpublishSchematic,
              disabled: pm,
              children: [(0, km.jsx)(Bm.d, {
                name: "rocket-launch"
              }), " ", Rm("worldBuilder:unpublishAsGame"), " ", (0, km.jsx)(Bm.d, {
                name: "info-circle"
              })]
            })
          }), (0, km.jsxs)(Pm.d, {
            onClick: Hm.playGame,
            disabled: pm,
            children: [(0, km.jsx)(Bm.d, {
              name: "joystick"
            }), " ", Rm("general:playGame")]
          })]
        }), !Im && (0, km.jsx)(Fm.e, {
          loaderType: "Secondary"
        }), !lm.gamePublished && null !== sm && (0, km.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Mm(sm)
        }), Hm.askingPublishingPolicy && (0, km.jsx)(hm.b, {
          onAnswer: Hm.answerPublishingPolicy
        }), Km && (0, km.jsx)(bm.k, {
          close: qm,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: qm
          }
        })]
      })
    }
  },
  8799: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      h: () => Am
    });
    var dm = Um(1478),
      xm = Um(1988);
    async function Am(mm, Hm) {
      try {
        return await xm.d.getGame(mm, Hm, !0)
      } catch (Um) {
        if ((0, xm.g)(Um)) throw Um;
        return console.error("Failed to get game, asking again", Um), await xm.d.getGame(mm, Hm, !0)
      }
    }
    async function Dm(mm) {
      const Hm = await fetch(`${dm.clientSideServerUrls.s3Url}/${mm}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Hm.status || 403 === Hm.status) return null;
      if (!Hm.ok) throw new Error(`Failed to download the texture pack (${Hm.status})`);
      return await Hm.json()
    }
  },
  8760: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Pm,
      k: () => Lm
    });
    var dm = Um(50),
      xm = Um(1988),
      Am = Um(1471),
      Dm = Um(1376);

    function Bm() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: Hm
      } = (0, Dm.e)(), [Um, Am] = (0, dm.useState)((() => ({
        loading: mm && Hm.isLoggedIn(),
        eligibility: null
      })));
      if ((0, dm.useEffect)((() => {
          if (!mm || !Hm.isLoggedIn()) return void Am({
            loading: !1,
            eligibility: null
          });
          let Um = !1;
          return xm.d.getCreatorEligibility(Hm).then((mm => {
            Um || Am({
              loading: !1,
              eligibility: mm
            })
          })).catch((mm => {
            console.warn("Failed to load creator eligibility", mm), Um || Am({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Um = !0
          }
        }), [Hm, mm]), null === Um.eligibility) return Um;
      const Bm = Date.now(),
        {
          thumbnailUploadWait: Pm,
          publishSuspendedUntil: Lm
        } = Um.eligibility;
      return {
        loading: Um.loading,
        eligibility: {
          thumbnailUploadWait: null !== Pm && Pm.until > Bm ? Pm : null,
          publishSuspendedUntil: null !== Lm && Lm > Bm ? Lm : null
        }
      }
    }

    function Pm() {
      const {
        t: mm,
        selectedLanguage: Hm
      } = (0, Am.I)();
      return (Um, dm) => mm(Um, {
        date: (0, Am.h)(Hm.code, Um, dm, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Lm() {
      const {
        t: mm,
        selectedLanguage: Hm
      } = (0, Am.I)();
      return Um => {
        const dm = "worldBuilder:publishSuspended";
        return mm(dm, {
          date: (0, Am.h)(Hm.code, dm, Um, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8837: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => sm
    });
    var dm = Um(50),
      xm = Um(115),
      Am = Um(144),
      Dm = Um(454),
      Bm = Um(3877),
      Pm = Um(2036),
      Lm = Um(14),
      Fm = Um(2704),
      hm = Um(1988),
      bm = Um(3240),
      am = Um(1814),
      km = Um(2202),
      Rm = Um(1376),
      lm = Um(1997),
      Im = Um(8760);

    function Nm(mm, Hm) {
      return {
        schematicId: mm.schematicId,
        name: mm.name,
        description: mm.description,
        gamePublished: Hm,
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

    function sm(mm) {
      var Hm, Um;
      let {
        onNavigateAway: sm,
        inSourceWorld: pm = !1,
        canManage: Mm = !0,
        presetGameCategory: Km = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Qm
      } = (0, Rm.e)(), qm = (0, lm.useNavigatePreserveSearch)(), [cm, Xm] = (0, dm.useState)({
        ...mm,
        gameCategory: null !== Km && void 0 !== Km ? Km : mm.gameCategory
      }), [tm, jm] = (0, dm.useState)("Enter"), [Zm, Cm] = (0, dm.useState)(void 0), [nm, om] = (0, dm.useState)(!1), zm = (0, dm.useRef)(Nm(mm, mm.gamePublished)), Jm = (0, dm.useRef)(void 0), um = "Enter" === tm, Tm = null !== (Hm = null === (Um = (0, Im.e)(Mm).eligibility) || void 0 === Um ? void 0 : Um.publishSuspendedUntil) && void 0 !== Hm ? Hm : null, em = Qm.playerHasRank("developer") || Qm.playerHasRank("admin") || "Enter" === tm && !1 !== cm.schematicContainsSpawnBlock, Sm = void 0 !== Zm && Zm !== Jm.current || JSON.stringify(Nm(cm, cm.gamePublished)) !== JSON.stringify(zm.current);

      function rm(mm, Hm) {
        Xm((Um => ({
          ...Um,
          [mm]: Hm
        })))
      }
      const gm = (0, dm.useCallback)((mm => {
        Jm.current = mm, Cm(mm)
      }), []);

      function ym() {
        return (0, Pm.z)((0, Am.x)(cm.schematicId), cm)
      }

      function Em(mm, Hm) {
        jm("Loading");
        const Um = Nm(cm, mm),
          dm = Zm !== Jm.current ? Zm : void 0;
        hm.d.updateSchematic(Qm, Um, dm, Hm).then((Hm => {
          let {
            customTexturePackKey: dm
          } = Hm;
          jm("Success"), rm("customTexturePackKey", dm), zm.current = Um, Jm.current = void 0, Cm(void 0), !mm || cm.gamePublished || sm || km.h.showGamePublished(cm.name, ym()), setTimeout((() => {
            rm("gamePublished", mm), jm("Enter")
          }), 1e3)
        })).catch((mm => {
          if (mm instanceof Dm.b && mm.errorMessageForUser === Bm.J && void 0 === Hm) return jm("Enter"), void om(!0);
          var Um;
          (console.error("Failed to save schematic:", mm), jm("Error"), mm instanceof Dm.b && mm.errorMessageForUser) && am.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: mm.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Um = mm.errorMessageTranslationParams) && void 0 !== Um ? Um : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            jm("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: cm,
        updateSchematicData: rm,
        setTexturePack: Cm,
        initializeTexturePack: gm,
        updateState: tm,
        formEnabled: um,
        publishFormEnabled: em,
        hasUnsavedChanges: Sm,
        publishSuspendedUntil: Tm,
        canEditSourceWorld: !pm,
        saveSchematic: Em,
        unpublishSchematic: function() {
          am.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((mm => {
            !0 === mm && Em(!1)
          }))
        },
        askingPublishingPolicy: nm,
        answerPublishingPolicy: function(mm) {
          om(!1), mm && Em(!0, Bm.N)
        },
        editSourceWorld: function() {
          jm("Loading"), bm.c.getSourceWorld(cm.schematicId).then((mm => {
            Fm.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Lm.j)("other"), qm((0, xm.c)("classic", mm)), null === sm || void 0 === sm || sm()
          })).catch((mm => {
            console.error("Failed to get source world:", mm), jm("Error"), setTimeout((() => {
              jm("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Fm.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), qm(ym()), null === sm || void 0 === sm || sm()
        }
      }
    }
  },
  8749: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(2333),
      Bm = Um(1361);

    function Pm(mm) {
      let {
        children: Hm,
        className: Um,
        padDefaultFocus: xm = !1,
        onScrolledToEnd: Pm
      } = mm;
      const Lm = (0, dm.useRef)(null),
        {
          after: Fm
        } = (0, Dm.l)(Lm, "y");
      return (0, dm.useEffect)((() => {
        Fm || null === Pm || void 0 === Pm || Pm()
      }), [Fm, Pm]), (0, Bm.jsx)("div", {
        ref: Lm,
        className: Am()("ScrollToEndText", Um, {
          ScrollToEndTextMoreBelow: Fm
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": xm || void 0,
        children: Hm
      })
    }
  },
  8717: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);