export const id = 152;
export const ids = [152];
export const modules = {
  8286: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Pi,
      f: () => Si,
      i: () => Di
    });
    var ei = Ui(1557),
      Ri = (Ui(8293), Ui(1470)),
      Wi = Ui(1320),
      mi = Ui.n(Wi),
      li = Ui(1815),
      Gi = (Ui(80), Ui(7103)),
      Ii = Ui(1845),
      vi = Ui(1366);

    function Si(ii) {
      let {
        children: ui,
        label: Ui,
        className: Wi,
        circleInfoText: Gi,
        disabled: Si,
        onLabelClick: Pi
      } = ii;
      const {
        t: Di
      } = (0, Ri.H)(), Zi = (0, vi.jsxs)(ei.e, {
        level: 2,
        surface: "panel",
        className: mi()("Label", {
          ClickableLabel: void 0 !== Pi
        }),
        onClick: Pi,
        children: [Di(Ui), Gi && (0, vi.jsx)(Ii.e, {
          name: "circle-info"
        })]
      });
      return (0, vi.jsxs)("div", {
        className: mi()("LabeledInput", {
          [Wi]: Wi,
          DisabledLabelInput: Si
        }),
        children: [Gi && (0, vi.jsx)(li.i, {
          tooltipInner: (0, vi.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Di(Gi)
          }),
          children: Zi
        }), !Gi && Zi, ui]
      })
    }

    function Pi(ii) {
      let {
        checked: ui,
        setChecked: Ui,
        disabled: Ri = !1,
        ariaLabel: Wi
      } = ii;
      return (0, vi.jsx)(ei.e, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Ri || void 0,
        onClick: ii => {
          Ri || Ui(!ui)
        },
        children: (0, vi.jsx)(Gi.d, {
          checked: ui,
          onChange: ii => {
            Ui(ii.target.checked)
          },
          disabled: Ri,
          ariaLabel: Wi
        })
      })
    }

    function Di(ii) {
      let {
        checked: ui,
        setChecked: Ui,
        disabled: ei
      } = ii;
      return (0, vi.jsx)("div", {
        className: mi()("SwitchContainer", {
          SwitchContainerDisabled: ei
        }),
        onClick: () => {
          ei || Ui(!ui)
        },
        children: (0, vi.jsx)(Gi.d, {
          checked: ui,
          onChange: ii => {
            Ui(ii.target.checked)
          },
          disabled: !!ei
        })
      })
    }
  },
  8298: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(7387),
      mi = Ui(1470),
      li = Ui(1557),
      Gi = Ui(1366);
    const Ii = [...Wi.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function vi(ii) {
      const {
        disabled: ui,
        hideWrapper: Ui
      } = ii, {
        t: ei
      } = (0, mi.H)(), Ri = (ii.advancedMode ? Ii.map((ui => [ui, ii.callbacks[ui]])) : Wi.i.map((ui => [ui, ii.callbacks[ui]]))).map((ii => {
        let [Ui, ei] = ii;
        return (0, Gi.jsx)(Si, {
          plugin: Ui,
          callbacks: ei,
          disabled: ui
        }, Ui)
      }));
      return Ui ? (0, Gi.jsx)("div", {
        className: "PluginsGrid",
        children: Ri
      }) : (0, Gi.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Gi.jsx)("div", {
          className: "SectionTitle",
          children: ei("worldBuilder:pluginsSection")
        }), (0, Gi.jsx)(li.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Ri
        })]
      })
    }

    function Si(ii) {
      let {
        plugin: ui,
        callbacks: {
          isEnabled: Ui,
          GV: ei
        },
        disabled: Wi
      } = ii;
      const {
        t: Ii
      } = (0, mi.H)(), vi = Ui();
      return (0, Gi.jsxs)(li.e, {
        level: 2,
        className: Ri()("PluginCard", {
          PluginCardEnabled: vi,
          PluginCardDisabledForm: Wi
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Wi || void 0,
        onClick: () => {
          Wi || ei(!vi)
        },
        children: [(0, Gi.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Gi.jsx)("img", {
            src: `/textures/games/classic/customGames/${ui}.png`,
            alt: ui
          })
        }), (0, Gi.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Gi.jsx)("div", {
            className: "PluginCardTitle",
            children: Ii(Pi[ui])
          }), (0, Gi.jsx)("div", {
            className: "PluginCardDescription",
            children: Ii(Di[ui])
          })]
        }), (0, Gi.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Ii(vi ? "general:on" : "general:off")
        })]
      })
    }
    const Pi = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Di = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8315: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ii
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1470),
      mi = Ui(1845),
      li = Ui(1366);

    function Gi(ii) {
      let {
        textKey: ui,
        allowed: Ui
      } = ii;
      const {
        t: ei
      } = (0, Wi.H)();
      return (0, li.jsxs)("li", {
        className: Ri()("PolicyListItem", Ui ? "Allowed" : "NotAllowed"),
        children: [(0, li.jsx)(mi.e, {
          name: Ui ? "check" : "x"
        }), (0, li.jsx)("span", {
          children: ei(ui)
        })]
      })
    }

    function Ii(ii) {
      let {
        allowed: ui,
        notAllowed: Ui
      } = ii;
      return (0, li.jsxs)("ul", {
        className: "PolicyList",
        children: [ui.map((ii => (0, li.jsx)(Gi, {
          textKey: ii,
          allowed: !0
        }, ii))), Ui.map((ii => (0, li.jsx)(Gi, {
          textKey: ii,
          allowed: !1
        }, ii)))]
      })
    }
  },
  8309: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Qi,
      f: () => zi
    });
    var ei = Ui(80),
      Ri = Ui(3993),
      Wi = Ui(1470),
      mi = Ui(8286),
      li = Ui(1845),
      Gi = Ui(1807),
      Ii = Ui(1939),
      vi = Ui(8311),
      Si = Ui(8315),
      Pi = Ui(1366);
    const Di = Ri.E.map((ii => `worldBuilder:publishingPolicy_${ii}`)),
      Zi = Object.keys(Ri.H).map((ii => `worldBuilder:publishingPolicy_${ii}`));

    function Xi(ii) {
      let {
        onScrolledToEnd: ui
      } = ii;
      return (0, Pi.jsx)(vi.e, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: ui,
        children: (0, Pi.jsx)(Si.d, {
          allowed: Di,
          notAllowed: Zi
        })
      })
    }

    function Qi(ii) {
      let {
        onAnswer: ui
      } = ii;
      const [Ui, Ri] = (0, ei.useState)(!1), [Wi, li] = (0, ei.useState)(!1), Ii = (0, ei.useCallback)((() => {
        li(!0)
      }), []);
      return (0, Pi.jsxs)(Gi.h, {
        close: () => {
          ui(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !Ui,
          onClick: () => {
            ui(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            ui(!1)
          }
        },
        children: [(0, Pi.jsx)(Xi, {
          onScrolledToEnd: Ii
        }), (0, Pi.jsx)(mi.f, {
          className: "PublishingPolicyAgree",
          label: Wi ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !Wi,
          onLabelClick: () => {
            Ri(!Ui)
          },
          children: (0, Pi.jsx)(mi.d, {
            checked: Ui,
            setChecked: Ri,
            disabled: !Wi
          })
        })]
      })
    }

    function zi() {
      const {
        t: ii
      } = (0, Wi.H)(), [ui, Ui] = (0, ei.useState)(!1);
      return (0, Pi.jsxs)(Pi.Fragment, {
        children: [(0, Pi.jsxs)(Ii.U, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Ui(!0)
          },
          children: [(0, Pi.jsx)(li.e, {
            name: "shield-halved"
          }), " ", ii("worldBuilder:publishingPolicy")]
        }), ui && (0, Pi.jsx)(Gi.h, {
          close: () => {
            Ui(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, Pi.jsx)(Xi, {})
        })]
      })
    }
  },
  8280: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Xi,
      g: () => Qi,
      h: () => Yi
    });
    Ui(80);
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(476),
      mi = Ui(7387),
      li = Ui(780),
      Gi = Ui(8286),
      Ii = Ui(5583),
      vi = Ui(1845),
      Si = Ui(1470),
      Pi = Ui(8298),
      Di = Ui(1557),
      Zi = Ui(1366);

    function Xi(ii) {
      let {
        icon: ui,
        title: Ui,
        disabled: ei,
        children: Wi
      } = ii;
      return (0, Zi.jsxs)(Di.e, {
        level: 3,
        surface: "control",
        className: Ri()("ManageCard", {
          ManageCardDisabled: ei
        }),
        children: [(0, Zi.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Zi.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Zi.jsx)(vi.e, {
              name: ui
            })
          }), (0, Zi.jsx)("div", {
            children: (0, Zi.jsx)("h2", {
              className: "ManageCardTitle",
              children: Ui
            })
          })]
        }), (0, Zi.jsxs)("div", {
          className: "ManageCardBody",
          children: [Wi, ei && (0, Zi.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Qi(ii) {
      let {
        label: ui,
        caption: Ui,
        problem: ei,
        children: Ri
      } = ii;
      return (0, Zi.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== ui && (0, Zi.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: ui
        }), Ri, ei && (0, Zi.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: ei
        }), !ei && Ui && (0, Zi.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Ui
        })]
      })
    }

    function zi(ii) {
      let {
        label: ui,
        caption: Ui,
        disabled: ei,
        children: Wi
      } = ii;
      return (0, Zi.jsxs)("div", {
        className: Ri()("ManageField", {
          ManageFieldDisabled: ei
        }),
        children: [(0, Zi.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Zi.jsx)("div", {
            className: "ManageFieldLabel",
            children: ui
          }), (0, Zi.jsx)("div", {
            className: "ManageFieldCaption",
            children: Ui
          })]
        }), (0, Zi.jsx)("div", {
          className: "ManageFieldControl",
          children: Wi
        })]
      })
    }

    function Yi(ii) {
      var ui, Ui;
      let {
        schematicData: ei,
        updateSchematicData: Ri,
        publishFormEnabled: vi,
        formEnabled: Di
      } = ii;
      const {
        t: Qi
      } = (0, Si.H)(), Yi = !vi, di = {
        tpRequests: {
          isEnabled: () => !ei.disableTpRequests,
          GV: ii => Ri("disableTpRequests", !ii)
        },
        spawnProtection: {
          isEnabled: () => !ei.disableSpawnProtection,
          GV: ii => Ri("disableSpawnProtection", !ii)
        },
        spawnReset: {
          isEnabled: () => !!ei.enableSpawnReset,
          GV: ii => Ri("enableSpawnReset", ii)
        },
        smpMarketplace: {
          isEnabled: () => !!ei.enableSmpMarketplace,
          GV: ii => Ri("enableSmpMarketplace", ii)
        },
        survivalGuns: {
          isEnabled: () => !!ei.enableSurvivalGuns,
          GV: ii => Ri("enableSurvivalGuns", ii)
        },
        fallDamage: {
          isEnabled: () => !ei.disableFallDamage,
          GV: ii => Ri("disableFallDamage", !ii)
        },
        dayNight: {
          isEnabled: () => !!ei.enableDayNight,
          GV: ii => Ri("enableDayNight", ii)
        }
      };
      return (0, Zi.jsxs)(Zi.Fragment, {
        children: [!1 === ei.schematicContainsSpawnBlock && (0, Zi.jsx)("div", {
          className: "ManageWarningBanner",
          children: Qi("worldBuilder:mustContainSpawnBlock")
        }), (0, Zi.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Zi.jsxs)(Xi, {
            icon: "globe",
            title: Qi("worldBuilder:worldRulesSection"),
            disabled: !Di,
            children: [(0, Zi.jsx)(zi, {
              label: Qi("classic:defaultGamemode"),
              caption: Qi("classic:defaultGamemodeDescription"),
              disabled: Yi,
              children: (0, Zi.jsx)(Ii.e, {
                controlClassName: "ManageDropdown",
                options: mi.D.map((ii => ({
                  value: ii,
                  label: Wi.E[ii]
                }))),
                value: ei.defaultGamemode,
                onChange: ii => Ri("defaultGamemode", ii.value)
              })
            }), (0, Zi.jsx)(zi, {
              label: Qi("classic:voidDeathHeight"),
              caption: Qi("classic:voidDeathHeightDescription"),
              disabled: Yi,
              children: (0, Zi.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Zi.jsx)("input", {
                  type: "number",
                  max: li.M,
                  value: null !== (ui = ei.voidDeathHeight) && void 0 !== ui ? ui : "",
                  onChange: ii => {
                    const ui = parseInt(ii.target.value);
                    Ri("voidDeathHeight", ui)
                  }
                }), (0, Zi.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Qi("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Zi.jsx)(zi, {
              label: Qi("classic:worldBorder"),
              caption: Qi("classic:worldBorderDescription"),
              disabled: Yi,
              children: (0, Zi.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Zi.jsx)("input", {
                  type: "number",
                  min: li.R,
                  max: li.N,
                  placeholder: Qi("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Ui = ei.worldBorder) && void 0 !== Ui ? Ui : "",
                  onChange: ii => {
                    const ui = parseInt(ii.target.value);
                    Ri("worldBorder", isNaN(ui) ? null : ui)
                  }
                }), (0, Zi.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Qi("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Zi.jsx)(zi, {
              label: Qi("classic:disableMobs"),
              caption: Qi("classic:disableMobsDescription"),
              disabled: Yi,
              children: (0, Zi.jsx)(Gi.i, {
                checked: ei.disableMobs,
                setChecked: ii => Ri("disableMobs", ii),
                disabled: Yi
              })
            })]
          }), (0, Zi.jsxs)(Xi, {
            icon: "user-group",
            title: Qi("worldBuilder:playerAndLobbySection"),
            disabled: !Di,
            children: [(0, Zi.jsx)(zi, {
              label: Qi("classic:disableKeepInventory"),
              caption: Qi("classic:disableKeepInventoryDescription"),
              disabled: Yi,
              children: (0, Zi.jsx)(Gi.i, {
                checked: ei.disableKeepInventory,
                setChecked: ii => Ri("disableKeepInventory", ii),
                disabled: Yi
              })
            }), (0, Zi.jsx)(zi, {
              label: Qi("classic:persistInventory"),
              caption: Qi("classic:persistInventoryDescription"),
              disabled: Yi,
              children: (0, Zi.jsx)(Ii.e, {
                controlClassName: "ManageDropdown",
                options: mi.m.map((ii => ({
                  value: ii,
                  label: Wi.i[ii]
                }))),
                value: ei.persistInventory,
                onChange: ii => Ri("persistInventory", ii.value)
              })
            }), (0, Zi.jsx)(zi, {
              label: Qi("classic:persistWorld"),
              caption: Qi("classic:persistWorldDescription"),
              disabled: Yi,
              children: (0, Zi.jsx)(Gi.i, {
                checked: ei.persistWorld,
                setChecked: ii => Ri("persistWorld", ii),
                disabled: Yi
              })
            }), (0, Zi.jsx)(zi, {
              label: Qi("classic:disableLobbySpawn"),
              caption: Qi("classic:disableLobbySpawnDescription"),
              disabled: Yi,
              children: (0, Zi.jsx)(Gi.i, {
                checked: ei.disableLobbySpawn,
                setChecked: ii => Ri("disableLobbySpawn", ii),
                disabled: Yi
              })
            }), (0, Zi.jsx)(zi, {
              label: Qi("classic:hideLobbyCode"),
              caption: Qi("classic:hideLobbyCodeDescription"),
              disabled: Yi,
              children: (0, Zi.jsx)(Gi.i, {
                checked: ei.hideLobbyCode,
                setChecked: ii => Ri("hideLobbyCode", ii),
                disabled: Yi
              })
            })]
          })]
        }), (0, Zi.jsx)(Xi, {
          icon: "layer-group",
          title: Qi("worldBuilder:pluginsSection"),
          disabled: !Di,
          children: (0, Zi.jsx)(Pi.e, {
            callbacks: di,
            disabled: Yi,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8273: (ii, ui, Ui) => {
    Ui.d(ui, {
      h: () => Yu,
      c: () => zu,
      d: () => Qu,
      j: () => du
    });
    var ei = Ui(80),
      Ri = Ui(1803),
      Wi = Ui(1939),
      mi = Ui(2304),
      li = Ui(1470),
      Gi = Ui(1956),
      Ii = Ui(1815),
      vi = Ui(1845),
      Si = Ui(764),
      Pi = Ui(8280),
      Di = Ui(8304),
      Zi = Ui(1320),
      Xi = Ui.n(Zi),
      Qi = Ui(2091),
      zi = Ui(1996),
      Yi = Ui(3028),
      di = Ui(1397),
      si = Ui(8251),
      Oi = Ui(8324),
      ti = Ui(7103),
      Ti = Ui(1948),
      qi = Ui(8319),
      gi = Ui(8315),
      ri = Ui(1590),
      ki = Ui(2396),
      ji = Ui(433),
      ni = Ui(2246);
    const Vi = 2048,
      Hi = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      Ei = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class fi extends Error {}
    class Ni extends Error {}
    class yi extends Error {}
    var Ki = Ui(1366);
    const ci = 50,
      oi = .3;

    function Fi(ii, ui) {
      const Ui = document.createElement("canvas"),
        {
          width: ei,
          height: Ri
        } = function(ii, ui) {
          const Ui = Math.min(1, Vi / Math.max(ii, ui));
          return {
            width: Math.max(1, Math.round(ii * Ui)),
            height: Math.max(1, Math.round(ui * Ui))
          }
        }(ii.naturalWidth, ii.naturalHeight);
      Ui.width = ei, Ui.height = Ri;
      const Wi = Ui.getContext("2d");
      if (!Wi) throw new Error(`No 2d context for a ${ei}x${Ri} canvas`);
      Wi.imageSmoothingQuality = "high", Wi.drawImage(ii, 0, 0, ei, Ri);
      let mi = .92,
        li = Ui.toDataURL("image/jpeg", mi);
      for (; .75 * li.length > ui && mi > .05;) mi -= .05, li = Ui.toDataURL("image/jpeg", mi);
      if (!li.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${ei}x${Ri} canvas`);
      return {
        dataUrl: li,
        finalQuality: mi
      }
    }
    async function xi(ii) {
      const ui = await
      function(ii) {
        return new Promise(((ui, Ui) => {
          const ei = new FileReader;
          ei.onload = () => ui(ei.result), ei.onerror = () => {
            var ii;
            return Ui(null !== (ii = ei.error) && void 0 !== ii ? ii : new Error("Couldn't read the file"))
          }, ei.readAsDataURL(ii)
        }))
      }(ii), Ui = await
      function(ii) {
        return new Promise(((ui, Ui) => {
          const ei = new Image;
          ei.onload = () => ui(ei), ei.onerror = () => Ui(new yi("Failed to load image")), ei.src = ii
        }))
      }(ui);
      if (0 === Ui.naturalWidth || 0 === Ui.naturalHeight) throw new yi(`Image has no size (${Ui.naturalWidth}x${Ui.naturalHeight})`);
      if (Ui.naturalHeight > Ui.naturalWidth) throw new fi;
      const ei = 1024 * ci,
        {
          dataUrl: Ri,
          finalQuality: Wi
        } = Fi(Ui, ei);
      if (Math.ceil(.75 * Ri.length) > ei) throw new Ni;
      return {
        base64Jpg: Ri,
        heavilyCompressed: Wi < oi
      }
    }

    function ai(ii) {
      var ui;
      let {
        schematicId: Ui,
        hasReadUploadPolicy: Ri,
        onPolicyValidationError: Gi,
        onThumbnailReady: Ii
      } = ii;
      const {
        t: Pi
      } = (0, li.H)(), [Di, Zi] = (0, ei.useState)(null), [Qi, zi] = (0, ei.useState)(""), [Yi, di] = (0, ei.useState)(""), [si, Ti] = (0, ei.useState)(!0), [qi, gi] = (0, ei.useState)(!1), ri = (0, ei.useRef)(!1), [Vi, ci] = (0, ei.useState)(null), [oi, Fi] = (0, ei.useState)(!1), [ai, Ai] = (0, ei.useState)(!1), Mi = (0, ei.useRef)(0), bi = ii => (ci(null), Fi(!1), Zi(null), zi(ii), ++Mi.current), {
        getRootProps: Ji,
        getInputProps: wi,
        isDragActive: Bi
      } = (0, Oi.b)({
        accept: {
          "image/*": Hi
        },
        multiple: !1,
        onDropRejected: ii => {
          ii.some((ii => ii.errors.some((ii => "file-invalid-type" === ii.code)))) && (bi(""), ci(Pi("feedback:fileTypeImages")))
        },
        onDrop: async ii => {
          if (0 === ii.length) return;
          const ui = ii[0],
            Ui = bi(ui.name);
          try {
            const ii = await xi(ui);
            if (Ui !== Mi.current) return;
            Zi(ii), Fi(ii.heavilyCompressed)
          } catch (ei) {
            if (Ui !== Mi.current) return;
            const ii = function(ii, ui) {
              if (ii instanceof fi) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (ii instanceof Ni) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (ii instanceof yi) {
                const ii = ui.name.toLowerCase();
                return Ei.has(ui.type) || Hi.some((ui => ii.endsWith(ui))) ? {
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
            }(ei, ui);
            null !== ii.reportCode && (0, ki.reportClientError)("uncaught", ei, ii.reportCode), ci(Pi(ii.key, ii.params))
          }
        },
        useFsAccessApi: !1
      }), Li = Qi.length <= 30 ? Qi : `${Qi.slice(0,27)}...`, Ci = null !== (ui = null === Di || void 0 === Di ? void 0 : Di.base64Jpg) && void 0 !== ui ? ui : null, iu = Yi.trim(), uu = iu.length >= Si.l && iu.length <= Si.h, Uu = ai && !Di && !Vi, eu = ai && !uu;
      return (0, Ki.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Ki.jsxs)("div", {
          ...Ji({
            className: Xi()("ThumbnailUploadDropzone", {
              ActiveDrag: Bi,
              ValidationError: Uu
            })
          }),
          children: [(0, Ki.jsx)("input", {
            ...wi()
          }), !Bi && Ci ? (0, Ki.jsxs)(Ki.Fragment, {
            children: [(0, Ki.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Ki.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Ki.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Ki.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Ki.jsx)("img", {
                    src: Ci,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Ki.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Ki.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Ki.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Ki.jsx)("img", {
                    src: Ci,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Ki.jsxs)("div", {
              children: [(0, Ki.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Li
              }), (0, Ki.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: Pi("thumbnail:preview")
              })]
            })]
          }) : (0, Ki.jsxs)(Ki.Fragment, {
            children: [(0, Ki.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Ki.jsx)(vi.e, {
                name: "image"
              })
            }), (0, Ki.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: Pi("thumbnail:dragImageHere")
            })]
          })]
        }), Uu && (0, Ki.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Pi("thumbnail:imageRequired")
        }), (0, Ki.jsx)(mi.c, {
          className: Xi()("ThumbnailUploadNameInput", {
            ValidationError: eu
          }),
          placeholderText: Pi("thumbnail:thumbnailName"),
          defaultValue: Yi,
          onValueChange: ii => {
            di(ii)
          },
          maxLength: Si.h
        }), eu && (0, Ki.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Pi("thumbnail:nameRequired", {
            min: Si.l,
            max: Si.h
          })
        }), (0, Ki.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Ki.jsx)(ti.d, {
            checked: si,
            onChange: ii => {
              Ti(ii.target.checked)
            }
          }), Pi("thumbnail:setAsThumbnailOnceApproved")]
        }), oi && (0, Ki.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: Pi("thumbnail:heavyCompressionWarning")
        }), Vi && (0, Ki.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Vi
        }), (0, Ki.jsx)(Wi.j, {
          disabled: qi,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (Ai(!0), !ri.current && Di && uu && Ri) {
              ri.current = !0, gi(!0), ci(null);
              try {
                await Ii(Di.base64Jpg, iu, si ? Ui : null)
              } catch (ii) {
                const ui = function(ii) {
                  var ui;
                  if (ii instanceof ji.d && ii.errorMessageForUser) return {
                    key: ii.errorMessageForUser,
                    params: null !== (ui = ii.errorMessageTranslationParams) && void 0 !== ui ? ui : void 0,
                    reportCode: null
                  };
                  const Ui = `thumbnail_upload_${(0,ni.f)(ii)}`;
                  return ii instanceof ji.d && 429 === ii.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: Ui
                  } : (0, ni.b)(ii) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: Ui
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: Ui
                  }
                }(ii);
                null !== ui.reportCode && (0, ki.reportClientError)("uncaught", ii, ui.reportCode), ci(Pi(ui.key, ui.params))
              } finally {
                ri.current = !1, gi(!1)
              }
            } else Ri || Gi()
          },
          children: Pi(qi ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Ai = 2e3;

    function Mi(ii) {
      let {
        schematicId: ui,
        ownedThumbnailCount: Ui,
        onClose: Ri,
        onThumbnailReady: Wi
      } = ii;
      const {
        t: mi
      } = (0, li.H)(), {
        userContext: Ii
      } = (0, di.d)(), [Pi, Di] = (0, ei.useState)(!1), [Zi, Qi] = (0, ei.useState)(!1), [zi, Yi] = (0, ei.useState)(!1), si = (0, ei.useRef)(), {
        loading: Oi,
        eligibility: ki
      } = (0, qi.d)(), ji = (0, qi.h)();
      (0, ei.useEffect)((() => () => {
        clearTimeout(si.current)
      }), []);
      const ni = [];
      Ii.isLoggedIn() || ni.push(mi("thumbnail:mustBeLoggedInToUpload")), Ui >= Si.X && ni.push(mi("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Si.X
      }));
      const Vi = null === ki || void 0 === ki ? void 0 : ki.thumbnailUploadWait;
      if (Vi && ni.push(ji("accountAge" === Vi.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Vi.until)), !Pi && ni.length > 0) return (0, Ki.jsxs)(Ki.Fragment, {
        children: [(0, Ki.jsx)(ri.c, {
          role: "heading",
          "aria-level": 1,
          children: mi("thumbnail:cannotUploadThumbnail")
        }), (0, Ki.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: ni.map((ii => (0, Ki.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, Ki.jsx)(vi.e, {
              name: "triangle-exclamation"
            }), (0, Ki.jsx)("span", {
              children: ii
            })]
          }, ii)))
        })]
      });
      if (Oi) return (0, Ki.jsxs)(Ki.Fragment, {
        children: [(0, Ki.jsx)(ri.c, {
          role: "heading",
          "aria-level": 1,
          children: mi("thumbnail:uploadThumbnail")
        }), (0, Ki.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, Ki.jsx)(Gi.e, {})
        })]
      });
      return (0, Ki.jsxs)(Ki.Fragment, {
        children: [(0, Ki.jsx)(ri.c, {
          role: "heading",
          "aria-level": 1,
          children: mi("thumbnail:uploadThumbnail")
        }), (0, Ki.jsxs)("div", {
          className: Xi()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: Pi
          }),
          children: [Pi && (0, Ki.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, Ki.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, Ki.jsx)(vi.e, {
                name: "check"
              }), (0, Ki.jsx)(Ti.c, {})]
            }), (0, Ki.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: mi("thumbnail:thumbnailUploaded")
            })]
          }), (0, Ki.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, Ki.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, Ki.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: mi("thumbnail:chooseImage", {
                  maxSizeKb: ci
                })
              }), (0, Ki.jsx)(ai, {
                schematicId: ui,
                hasReadUploadPolicy: Zi,
                onPolicyValidationError: () => {
                  Yi(!0)
                },
                onThumbnailReady: async (ii, ui, Ui) => {
                  await Wi(ii, ui, Ui), Di(!0), si.current = setTimeout(Ri, Ai)
                }
              })]
            }), (0, Ki.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, Ki.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: mi("thumbnail:uploadPolicy")
              }), (0, Ki.jsx)(gi.d, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, Ki.jsxs)("label", {
                className: Xi()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: zi && !Zi
                }),
                children: [(0, Ki.jsx)(ti.d, {
                  checked: Zi,
                  onChange: ii => {
                    Qi(ii.target.checked)
                  }
                }), mi("thumbnail:agreeToUploadPolicy")]
              }), zi && !Zi && (0, Ki.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: mi("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var bi = Ui(1557);

    function Ji(ii) {
      let {
        imageUrl: ui,
        thumbnailName: Ui,
        onClose: ei
      } = ii;
      const {
        t: Ri
      } = (0, li.H)();
      return (0, Ki.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Ki.jsx)(ri.c, {
          children: Ri("thumbnail:deleteThumbnail")
        }), (0, Ki.jsxs)(bi.e, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== ui && (0, Ki.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: ui,
            alt: Ui
          }), (0, Ki.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Ui
          })]
        }), (0, Ki.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Ri("thumbnail:deleteThumbnailConfirmation")
        }), (0, Ki.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Ki.jsxs)(Wi.N, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => ei(!0),
            children: [(0, Ki.jsx)(vi.e, {
              name: "trash-can"
            }), " ", Ri("general:delete")]
          }), (0, Ki.jsx)(Wi.f, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => ei(!1),
            children: Ri("general:cancel")
          })]
        })]
      })
    }
    var wi = Ui(159);
    const Bi = ["thumbnail:policyFollowGuidelines"],
      Li = {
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
          policyRows: Bi,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Bi,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Bi,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Ci(ii) {
      let {
        rejectedThumbnails: ui,
        isAcknowledging: Ui,
        onAcknowledge: ei
      } = ii;
      const {
        t: Ri
      } = (0, li.H)();
      return (0, Ki.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Ki.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Ri("thumbnail:rejectedByModerators")
        }), ui.map((ii => (0, Ki.jsx)(iu, {
          rejected: ii
        }, ii.thumbnail.id))), (0, Ki.jsx)(Wi.j, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: ei,
          disabled: Ui,
          children: Ui ? (0, Ki.jsx)(Gi.e, {}) : Ri("thumbnail:gotIt")
        })]
      })
    }

    function iu(ii) {
      var ui;
      let {
        rejected: {
          thumbnail: Ui,
          rejection: ei
        }
      } = ii;
      const {
        t: Ri
      } = (0, li.H)(), Wi = null !== (ui = (0, wi.e)(Li, ei.policyId)) && void 0 !== ui ? ui : Li["custom-game-bad-thumbnail"], mi = new Date(ei.at).toLocaleDateString();
      return (0, Ki.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Ki.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Ui.preview && (0, Ki.jsx)("img", {
            src: Ui.preview,
            alt: Ui.name
          }), null === Ui.preview && (0, Ki.jsx)(vi.e, {
            name: "image-slash"
          })]
        }), (0, Ki.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Ki.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Ui.name
          }), (0, Ki.jsx)("div", {
            children: null !== ei.gameName ? Ri("thumbnail:rejectedGameAndDate", {
              game: ei.gameName,
              date: mi
            }) : mi
          }), null !== ei.reason && (0, Ki.jsx)("div", {
            children: Ri("creatorModeration:moderatorNote", {
              reason: ei.reason
            })
          }), Wi.policyRows.length > 0 && (0, Ki.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Wi.policyRows.map((ii => (0, Ki.jsxs)("li", {
              children: [(0, Ki.jsx)(vi.e, {
                name: "x"
              }), (0, Ki.jsx)("span", {
                children: Ri(ii)
              })]
            }, ii)))
          }), (0, Ki.jsxs)("div", {
            children: [null !== Wi.example && null === ei.reason && `${Ri(Wi.example)} `, Ri(Wi.fix)]
          })]
        })]
      })
    }
    var uu = Ui(1478);

    function Uu(ii) {
      return null !== ii.preview ? ii.preview : ii.approved ? `${uu.clientSideServerUrls.s3Url}/${(0,Qi.c)(ii.id)}` : null
    }

    function eu(ii) {
      return null !== ii.pendingKey ? {
        pendingKey: ii.pendingKey
      } : {
        thumbnailId: ii.id
      }
    }

    function Ru(ii) {
      var ui, Ui;
      let {
        schematicData: mi,
        updateSchematicData: Ii,
        publishFormEnabled: Si,
        onClose: Pi
      } = ii;
      const {
        t: Di
      } = (0, li.H)(), {
        userContext: Zi,
        isUserContextUpdating: Qi
      } = (0, di.d)(), Oi = (0, Yi.d)(), [ti, Ti] = (0, ei.useState)([]), [qi, gi] = (0, ei.useState)([]), [ri, ki] = (0, ei.useState)(!0), [ji, ni] = (0, ei.useState)(!1), [Vi, Hi] = (0, ei.useState)(null !== (ui = mi.customThumbnailId) && void 0 !== ui ? ui : null), [Ei, fi] = (0, ei.useState)(null), Ni = (0, ei.useRef)(null !== (Ui = mi.customThumbnailId) && void 0 !== Ui ? Ui : null), yi = (0, ei.useRef)(0), ci = (0, ei.useRef)(null), oi = (0, ei.useRef)(null), Fi = (0, ei.useRef)(null), xi = (0, ei.useRef)(!1);

      function ai(ii, ui) {
        Fi.current && (clearTimeout(Fi.current), Fi.current = null), fi(ii), null !== ii && ui && (Fi.current = setTimeout((() => {
          fi(null), Fi.current = null
        }), 5e3))
      }(0, ei.useEffect)((() => () => {
        clearTimeout(oi.current), clearTimeout(Fi.current)
      }), []);
      const Ai = (0, ei.useCallback)((() => {
        ki(!0), zi.d.getOwnedThumbnails(Zi).then((ii => {
          const ui = [],
            Ui = [];
          for (const ei of ii.thumbnails) ei.rejection ? ui.push({
            thumbnail: ei,
            rejection: ei.rejection
          }) : Ui.push(ei);
          ui.sort(((ii, ui) => ui.rejection.at - ii.rejection.at)), Ui.sort(((ii, ui) => {
            const Ui = ii.approved ? 1 : 0,
              ei = (ui.approved ? 1 : 0) - Ui;
            return 0 !== ei ? ei : ui.lastUpdatedAt - ii.lastUpdatedAt
          })), gi(ui), Ti(Ui)
        })).catch((ii => {
          console.error("Failed to fetch thumbnails:", ii)
        })).finally((() => {
          ki(!1)
        }))
      }), [Zi]);
      async function wi(ii, ui, Ui) {
        return zi.d.uploadSchematicThumbnail(Zi, ii, ui, Ui).then((() => {
          ai({
            text: Di("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Ai()
        }))
      }

      function Bi() {
        yi.current = Date.now(), oi.current = null;
        const ii = ci.current;
        ci.current = null, ai({
          text: Di("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), zi.d.setSchematicThumbnail(Zi, mi.schematicId, ii).then((() => {
          Oi.current && (ai({
            text: Di("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Ni.current = ii, Ii("customThumbnailId", ii), Ii("customThumbnailBlurhash", void 0), Ii("customThumbnailVariants", void 0))
        })).catch((ii => {
          Oi.current && (ai({
            text: ii.errorMessageForUser ? Di(ii.errorMessageForUser, ii.errorMessageTranslationParams) : Di("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Hi(Ni.current))
        }))
      }

      function Li(ii) {
        Hi(ii), ci.current = ii;
        const ui = Date.now() - yi.current;
        ui >= 1e3 ? Bi() : (ai({
          text: Di("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), oi.current || (oi.current = setTimeout((() => {
          Bi()
        }), 1e3 - ui)))
      }
      return (0, ei.useEffect)((() => {
        !1 === Qi && Ai()
      }), [Qi, Ai]), (0, Ki.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Ki.jsxs)("div", {
          className: "SectionTitle",
          children: [Di("thumbnail:gameThumbnail"), Ei && (0, Ki.jsx)("span", {
            className: Xi()("ThumbnailActionMsg", `ThumbnailActionMsg--${Ei.type}`),
            children: Ei.text
          })]
        }), (0, Ki.jsxs)(bi.e, {
          level: 2,
          className: "SectionBody",
          children: [qi.length > 0 && (0, Ki.jsx)(Ci, {
            rejectedThumbnails: qi,
            isAcknowledging: ji,
            onAcknowledge: async function() {
              ni(!0);
              const ii = await Promise.allSettled(qi.map((ii => {
                let {
                  thumbnail: ui
                } = ii;
                return zi.d.deleteSchematicThumbnail(Zi, eu(ui))
              })));
              if (!Oi.current) return;
              ni(!1);
              const ui = ii.filter((ii => "rejected" === ii.status));
              ui.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", ui), ai({
                text: Di("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Ai()
            }
          }), (0, Ki.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Ki.jsxs)(bi.e, {
              level: 3,
              surface: "raised",
              className: Xi()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Vi
              }),
              onClick: () => Li(null),
              children: [(0, Ki.jsx)(si.b, {
                game: {
                  schematicId: mi.schematicId,
                  imageBlurhash: mi.imageBlurhash
                }
              }), (0, Ki.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Di("general:default")
              })]
            }), ri && (0, Ki.jsx)(Gi.e, {}), ti.map((ii => {
              var ui;
              const Ui = Uu(ii);
              return (0, Ki.jsxs)(bi.e, {
                level: 3,
                surface: "raised",
                className: Xi()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ii.approved && Vi === ii.id,
                  ThumbnailGridItemPending: !ii.approved
                }),
                onClick: () => {
                  ii.approved && Li(ii.id)
                },
                children: [null !== Ui && (0, Ki.jsx)("img", {
                  src: Ui,
                  alt: ii.name
                }), (0, Ki.jsx)(Wi.N, {
                  className: "ThumbnailDeleteButton",
                  onClick: ui => async function(ii, ui) {
                    ii.stopPropagation();
                    const Ui = await Ri.NotificationProvider.showCustomPopup({
                        body: ii => (0, Ki.jsx)(Ji, {
                          imageUrl: Uu(ui),
                          thumbnailName: ui.name,
                          onClose: ui => {
                            ui && (xi.current = !0), ii()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: Pi
                      }).getResult(),
                      ei = xi.current;
                    xi.current = !1, ei && !0 === Ui && (Oi.current && ai({
                      text: Di("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), zi.d.deleteSchematicThumbnail(Zi, eu(ui)).then((() => {
                      Oi.current && (ai({
                        text: Di("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== ui.id && Ni.current === ui.id && Li(null), Ai())
                    })).catch((ii => {
                      Oi.current && ai({
                        text: ii.errorMessageForUser ? Di(ii.errorMessageForUser, ii.errorMessageTranslationParams) : Di("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(ui, ii),
                  children: (0, Ki.jsx)(vi.e, {
                    name: "trash-can"
                  })
                }), ii.approved && (0, Ki.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ii.name
                }), !ii.approved && (0, Ki.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Ki.jsx)(vi.e, {
                    name: "hourglass-clock"
                  })
                }), !ii.approved && (0, Ki.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ii.name, (0, Ki.jsx)("br", {}), Di("thumbnail:pendingApproval")]
                })]
              }, null !== (ui = ii.id) && void 0 !== ui ? ui : ii.pendingKey)
            })), (0, Ki.jsxs)("div", {
              className: Xi()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Si
              }),
              onClick: () => {
                Si && function(ii) {
                  let {
                    schematicId: ui,
                    ownedThumbnailCount: Ui,
                    onThumbnailReady: ei,
                    onClose: Wi
                  } = ii;
                  Ri.NotificationProvider.showCustomPopup({
                    body: ii => (0, Ki.jsx)(Mi, {
                      schematicId: ui,
                      ownedThumbnailCount: Ui,
                      onClose: ii,
                      onThumbnailReady: ei
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Wi,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: mi.schematicId,
                  ownedThumbnailCount: ti.length,
                  onThumbnailReady: wi,
                  onClose: Pi
                })
              },
              children: [(0, Ki.jsx)(vi.e, {
                name: "plus"
              }), (0, Ki.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Di("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var Wu = Ui(3057),
      mu = Ui(8353),
      lu = Ui(8357),
      Gu = Ui(8360);

    function Iu(ii) {
      let {
        schematicData: ui,
        setTexturePack: Ui,
        initializeTexturePack: Ri,
        publishFormEnabled: Wi
      } = ii;
      const {
        t: mi
      } = (0, li.H)(), [Gi, Ii] = (0, ei.useState)(null), [vi, Si] = (0, ei.useState)(null), [Pi, Di] = (0, ei.useState)(!1), Zi = (0, Yi.d)(), Qi = Wi && !Pi, zi = ui.customTexturePackKey;

      function di(ii) {
        var ui;
        Ii(ii.metaData.id), Si(null !== (ui = ii.metaData.fromFolderName) && void 0 !== ui ? ui : null), (ii.metaData.id !== Wu.m.CUSTOM || ii.metaData.fromFolderName) && Ui(ii)
      }
      return (0, ei.useEffect)((() => {
        zi && (Di(!0), (0, mu.d)(zi).then((ii => {
          var ui;
          Zi.current && (ii ? (Ii(ii.metaData.id), Si(null !== (ui = ii.metaData.fromFolderName) && void 0 !== ui ? ui : null), Ri(ii)) : console.error(`No texture pack at ${zi}`))
        })).catch((ii => {
          console.error("Error fetching texture pack: ", ii)
        })).finally((() => {
          Di(!1)
        })))
      }), [zi, Ri, Zi]), (0, Ki.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Ki.jsx)("div", {
          className: "SectionTitle",
          children: mi("customTexturePack:customTexturePack")
        }), (0, Ki.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Ki.jsx)(bi.e, {
            level: 3,
            className: Xi()("TexturePack", {
              Selected: null === Gi && !Pi,
              Disabled: !Qi
            }),
            onClick: () => {
              Qi && (Ii(null), Ui(null), Si(null))
            },
            children: (0, Ki.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(Wu.m).map((ii => (0, Ki.jsx)(lu.h, {
            id: ii,
            isSelected: ii === Gi,
            setSelected: di,
            disabled: !Qi
          }, ii)))]
        }), Gi === Wu.m.CUSTOM && (0, Ki.jsx)(Gu.c, {
          folderName: vi,
          onTexturePackUpdated: di,
          disabled: !Qi,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var vu = Ui(8396),
      Su = Ui(476),
      Pu = Ui(8286),
      Du = Ui(5583);

    function Zu(ii) {
      var ui;
      let {
        gameCategory: Ui,
        setGameCategory: ei,
        disabled: Ri
      } = ii;
      const mi = null !== (ui = (0, Su.Gb)(Ui)) && void 0 !== ui ? ui : "other";
      return (0, Ki.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Ki.jsx)(Pu.f, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Ri,
          children: (0, Ki.jsx)(Du.e, {
            options: Su.rb.map((ii => ({
              value: ii,
              label: Su.pb[ii]
            }))),
            value: mi,
            onChange: ii => {
              ii.value !== mi && ei(Su.kb[ii.value][0])
            }
          })
        }), (0, Ki.jsx)(Pu.f, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Ri,
          children: (0, Ki.jsx)(bi.e, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: Su.kb[mi].map((ii => (0, Ki.jsx)(Wi.U, {
              active: ii === Ui,
              onClick: () => {
                ei(ii)
              },
              children: (0, Su.Db)(ii)
            }, ii)))
          })
        })]
      })
    }
    var Xu = Ui(8309);

    function Qu(ii) {
      let {
        editor: ui,
        onClose: Ui
      } = ii;
      const {
        t: ei
      } = (0, li.H)(), {
        schematicData: Ri,
        updateSchematicData: Wi,
        publishFormEnabled: Gi,
        formEnabled: Ii
      } = ui;
      return (0, Ki.jsxs)(Ki.Fragment, {
        children: [(0, Ki.jsxs)(Pi.d, {
          icon: "pen-to-square",
          title: ei("worldBuilder:basicsSection"),
          disabled: !Ii,
          children: [(0, Ki.jsx)(Pi.g, {
            label: ei("general:name"),
            caption: ei("worldBuilder:schematicNameTagsHint"),
            children: (0, Ki.jsx)(mi.c, {
              className: "SchematicPageName",
              defaultValue: Ri.name,
              onValueChange: ii => Wi("name", ii),
              placeholderText: ei("worldBuilder:schematicNamePlaceholder"),
              maxLength: Si.jb
            })
          }), (0, Ki.jsx)(Pi.g, {
            label: ei("general:description"),
            children: (0, Ki.jsx)(mi.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Ri.description,
              onValueChange: ii => Wi("description", ii),
              placeholderText: ei("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Si.hb
            })
          }), (0, Ki.jsx)(Zu, {
            gameCategory: Ri.gameCategory,
            setGameCategory: ii => Wi("gameCategory", ii),
            disabled: !Gi
          }), !0 === Ri.gamePublished && (0, Ki.jsx)(Ru, {
            schematicData: Ri,
            updateSchematicData: Wi,
            publishFormEnabled: Gi,
            onClose: function() {
              null === Ui || void 0 === Ui || Ui()
            }
          }), (0, Ki.jsx)(Xu.f, {})]
        }), (0, Ki.jsx)(Pi.h, {
          schematicData: Ri,
          updateSchematicData: Wi,
          publishFormEnabled: Gi,
          formEnabled: Ii
        }), !0 === Ri.gamePublished && (0, Ki.jsx)(Pi.d, {
          icon: "palette",
          title: ei("worldBuilder:texturePackSection"),
          disabled: !Ii,
          children: (0, Ki.jsx)(Iu, {
            schematicData: Ri,
            setTexturePack: ui.setTexturePack,
            initializeTexturePack: ui.initializeTexturePack,
            publishFormEnabled: Gi
          })
        })]
      })
    }

    function zu(ii) {
      let {
        editor: ui
      } = ii;
      const {
        t: Ui
      } = (0, li.H)(), {
        schematicData: ei,
        formEnabled: Ri,
        hasUnsavedChanges: mi,
        publishSuspendedUntil: Si
      } = ui, Pi = (0, qi.l)(), Di = !0 === ei.gamePublished ? Si : null, Zi = Ri && mi && null === Di;
      return (0, Ki.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Di && (0, Ki.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: Pi(Di)
        }), Ri && mi && null === Di && (0, Ki.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Ki.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Ui("worldBuilder:unsavedChanges")]
        }), (0, Ki.jsx)(Ii.i, {
          tooltipInner: (0, Ki.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Ui(Ri && !mi ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Ki.jsxs)(Wi.e, {
            className: "SaveChangesButton",
            onClick: () => ui.saveSchematic(ei.gamePublished),
            disabled: !Zi,
            children: [(0, Ki.jsxs)("span", {
              className: Ri ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Ki.jsx)(vi.e, {
                name: "wrench"
              }), " ", Ui("worldBuilder:saveChanges")]
            }), !Ri && (0, Ki.jsx)(Gi.e, {})]
          })
        })]
      })
    }

    function Yu(ii) {
      let {
        schematic: ui,
        onSchematicUpdate: Ui,
        onClose: Ri,
        inSourceWorld: mi,
        presetGameCategory: Gi
      } = ii;
      const {
        t: Ii
      } = (0, li.H)();

      function vi() {
        null === Ri || void 0 === Ri || Ri()
      }
      const Si = (0, vu.b)(ui, {
        onNavigateAway: vi,
        inSourceWorld: mi,
        presetGameCategory: Gi
      });
      return (0, ei.useEffect)((() => {
        null === Ui || void 0 === Ui || Ui(Si.schematicData)
      }), [Si.schematicData, Ui]), (0, Ki.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Ki.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Ki.jsx)(Wi.b, {
            onClick: vi,
            children: Ii("worldBuilder:back")
          }), (0, Ki.jsx)(Pi.d, {
            icon: "rocket-launch",
            title: Ii("worldBuilder:actionsSection"),
            disabled: !Si.formEnabled,
            children: (0, Ki.jsx)(Di.c, {
              editor: Si
            })
          }), (0, Ki.jsx)(Qu, {
            editor: Si,
            onClose: vi
          })]
        }), (0, Ki.jsx)(zu, {
          editor: Si
        })]
      })
    }

    function du(ii) {
      let {
        schematic: ui,
        onSchematicUpdate: Ui,
        onClose: ei,
        inSourceWorld: Wi,
        presetGameCategory: mi
      } = ii;
      Ri.NotificationProvider.showCustomPopup({
        body: ii => (0, Ki.jsx)(Yu, {
          schematic: ui,
          onSchematicUpdate: Ui,
          onClose: ii,
          inSourceWorld: Wi,
          presetGameCategory: mi
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: ei,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8304: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Xi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1470),
      li = Ui(1845),
      Gi = Ui(1939),
      Ii = Ui(1815),
      vi = Ui(1956),
      Si = Ui(8309),
      Pi = Ui(1807),
      Di = Ui(8319),
      Zi = Ui(1366);

    function Xi(ii) {
      let {
        editor: ui,
        className: Ui,
        publishRefusal: Ri = null
      } = ii;
      const {
        t: Xi
      } = (0, mi.H)(), {
        schematicData: Qi,
        formEnabled: zi,
        publishFormEnabled: Yi,
        publishSuspendedUntil: di
      } = ui, si = !zi || !Yi, Oi = (0, Di.l)(), [ti, Ti] = (0, ei.useState)(!1), qi = () => {
        Ti(!1)
      };
      return (0, Zi.jsxs)("div", {
        className: Wi()("PublishButtonContainer", Ui),
        children: [ui.canEditSourceWorld && (0, Zi.jsxs)(Gi.e, {
          onClick: ui.editSourceWorld,
          disabled: !zi,
          children: [(0, Zi.jsx)(li.e, {
            name: "edit"
          }), " ", Xi("worldBuilder:editSourceWorld")]
        }), !Qi.gamePublished && (0, Zi.jsx)(Ii.i, {
          tooltipInner: (0, Zi.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Ri && void 0 !== Ri ? Ri : Xi("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Zi.jsxs)(Gi.j, {
            onClick: () => {
              if (!0 !== Qi.isStarterAutoExport) return ui.saveSchematic(!0);
              Ti(!0)
            },
            disabled: si || null !== Ri || null !== di,
            children: [(0, Zi.jsx)(li.e, {
              name: "rocket-launch"
            }), " ", Xi("worldBuilder:publishAsGame"), " ", (0, Zi.jsx)(li.e, {
              name: "info-circle"
            })]
          })
        }), !0 === Qi.gamePublished && (0, Zi.jsxs)(Zi.Fragment, {
          children: [(0, Zi.jsx)(Ii.i, {
            tooltipInner: (0, Zi.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Xi("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Zi.jsxs)(Gi.N, {
              onClick: ui.unpublishSchematic,
              disabled: si,
              children: [(0, Zi.jsx)(li.e, {
                name: "rocket-launch"
              }), " ", Xi("worldBuilder:unpublishAsGame"), " ", (0, Zi.jsx)(li.e, {
                name: "info-circle"
              })]
            })
          }), (0, Zi.jsxs)(Gi.e, {
            onClick: ui.playGame,
            disabled: si,
            children: [(0, Zi.jsx)(li.e, {
              name: "joystick"
            }), " ", Xi("general:playGame")]
          })]
        }), !zi && (0, Zi.jsx)(vi.e, {
          loaderType: "Secondary"
        }), !Qi.gamePublished && null !== di && (0, Zi.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Oi(di)
        }), ui.askingPublishingPolicy && (0, Zi.jsx)(Si.b, {
          onAnswer: ui.answerPublishingPolicy
        }), ti && (0, Zi.jsx)(Pi.h, {
          close: qi,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: qi
          }
        })]
      })
    }
  },
  8353: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      g: () => Wi
    });
    var ei = Ui(1478),
      Ri = Ui(1996);
    async function Wi(ii, ui) {
      try {
        return await Ri.d.getGame(ii, ui, !0)
      } catch (Ui) {
        if ((0, Ri.f)(Ui)) throw Ui;
        return console.error("Failed to get game, asking again", Ui), await Ri.d.getGame(ii, ui, !0)
      }
    }
    async function mi(ii) {
      const ui = await fetch(`${ei.clientSideServerUrls.s3Url}/${ii}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ui.status || 403 === ui.status) return null;
      if (!ui.ok) throw new Error(`Failed to download the texture pack (${ui.status})`);
      return await ui.json()
    }
  },
  8319: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      h: () => Gi,
      l: () => Ii
    });
    var ei = Ui(80),
      Ri = Ui(1996),
      Wi = Ui(1470),
      mi = Ui(1397);

    function li() {
      let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: ui
      } = (0, mi.d)(), [Ui, Wi] = (0, ei.useState)((() => ({
        loading: ii && ui.isLoggedIn(),
        eligibility: null
      })));
      if ((0, ei.useEffect)((() => {
          if (!ii || !ui.isLoggedIn()) return void Wi({
            loading: !1,
            eligibility: null
          });
          let Ui = !1;
          return Ri.d.getCreatorEligibility(ui).then((ii => {
            Ui || Wi({
              loading: !1,
              eligibility: ii
            })
          })).catch((ii => {
            console.warn("Failed to load creator eligibility", ii), Ui || Wi({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Ui = !0
          }
        }), [ui, ii]), null === Ui.eligibility) return Ui;
      const li = Date.now(),
        {
          thumbnailUploadWait: Gi,
          publishSuspendedUntil: Ii
        } = Ui.eligibility;
      return {
        loading: Ui.loading,
        eligibility: {
          thumbnailUploadWait: null !== Gi && Gi.until > li ? Gi : null,
          publishSuspendedUntil: null !== Ii && Ii > li ? Ii : null
        }
      }
    }

    function Gi() {
      const {
        t: ii,
        selectedLanguage: ui
      } = (0, Wi.H)();
      return (Ui, ei) => ii(Ui, {
        date: (0, Wi.g)(ui.code, Ui, ei, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Ii() {
      const {
        t: ii,
        selectedLanguage: ui
      } = (0, Wi.H)();
      return Ui => {
        const ei = "worldBuilder:publishSuspended";
        return ii(ei, {
          date: (0, Wi.g)(ui.code, ei, Ui, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8396: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => di
    });
    var ei = Ui(80),
      Ri = Ui(138),
      Wi = Ui(162),
      mi = Ui(433),
      li = Ui(3993),
      Gi = Ui(2046),
      Ii = Ui(22),
      vi = Ui(2616),
      Si = Ui(1996),
      Pi = Ui(3097),
      Di = Ui(1803),
      Zi = Ui(2209),
      Xi = Ui(1397),
      Qi = Ui(2013),
      zi = Ui(8319);

    function Yi(ii, ui) {
      return {
        schematicId: ii.schematicId,
        name: ii.name,
        description: ii.description,
        gamePublished: ui,
        gameCategory: ii.gameCategory,
        defaultGamemode: ii.defaultGamemode,
        voidDeathHeight: ii.voidDeathHeight,
        disableKeepInventory: ii.disableKeepInventory,
        disableTpRequests: ii.disableTpRequests,
        disableLobbySpawn: ii.disableLobbySpawn,
        disableMobs: ii.disableMobs,
        disableSpawnProtection: ii.disableSpawnProtection,
        disableFallDamage: ii.disableFallDamage,
        worldBorder: ii.worldBorder,
        hideLobbyCode: ii.hideLobbyCode,
        enableSmpMarketplace: ii.enableSmpMarketplace,
        enableSurvivalGuns: ii.enableSurvivalGuns,
        enableSpawnReset: ii.enableSpawnReset,
        enableDayNight: ii.enableDayNight,
        persistWorld: ii.persistWorld,
        persistInventory: ii.persistInventory
      }
    }

    function di(ii) {
      var ui, Ui;
      let {
        onNavigateAway: di,
        inSourceWorld: si = !1,
        canManage: Oi = !0,
        presetGameCategory: ti = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Ti
      } = (0, Xi.d)(), qi = (0, Qi.useNavigatePreserveSearch)(), [gi, ri] = (0, ei.useState)({
        ...ii,
        gameCategory: null !== ti && void 0 !== ti ? ti : ii.gameCategory
      }), [ki, ji] = (0, ei.useState)("Enter"), [ni, Vi] = (0, ei.useState)(void 0), [Hi, Ei] = (0, ei.useState)(!1), fi = (0, ei.useRef)(Yi(ii, ii.gamePublished)), Ni = (0, ei.useRef)(void 0), yi = "Enter" === ki, Ki = null !== (ui = null === (Ui = (0, zi.d)(Oi).eligibility) || void 0 === Ui ? void 0 : Ui.publishSuspendedUntil) && void 0 !== ui ? ui : null, ci = Ti.playerHasRank("developer") || Ti.playerHasRank("admin") || "Enter" === ki && !1 !== gi.schematicContainsSpawnBlock, oi = void 0 !== ni && ni !== Ni.current || JSON.stringify(Yi(gi, gi.gamePublished)) !== JSON.stringify(fi.current);

      function Fi(ii, ui) {
        ri((Ui => ({
          ...Ui,
          [ii]: ui
        })))
      }
      const xi = (0, ei.useCallback)((ii => {
        Ni.current = ii, Vi(ii)
      }), []);

      function ai() {
        return (0, Gi.z)((0, Wi.A)(gi.schematicId), gi)
      }

      function Ai(ii, ui) {
        ji("Loading");
        const Ui = Yi(gi, ii),
          ei = ni !== Ni.current ? ni : void 0;
        Si.d.updateSchematic(Ti, Ui, ei, ui).then((ui => {
          let {
            customTexturePackKey: ei
          } = ui;
          ji("Success"), Fi("customTexturePackKey", ei), fi.current = Ui, Ni.current = void 0, Vi(void 0), !ii || gi.gamePublished || di || Zi.h.showGamePublished(gi.name, ai()), setTimeout((() => {
            Fi("gamePublished", ii), ji("Enter")
          }), 1e3)
        })).catch((ii => {
          if (ii instanceof mi.d && ii.errorMessageForUser === li.L && void 0 === ui) return ji("Enter"), void Ei(!0);
          var Ui;
          (console.error("Failed to save schematic:", ii), ji("Error"), ii instanceof mi.d && ii.errorMessageForUser) && Di.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ii.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Ui = ii.errorMessageTranslationParams) && void 0 !== Ui ? Ui : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            ji("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: gi,
        updateSchematicData: Fi,
        setTexturePack: Vi,
        initializeTexturePack: xi,
        updateState: ki,
        formEnabled: yi,
        publishFormEnabled: ci,
        hasUnsavedChanges: oi,
        publishSuspendedUntil: Ki,
        canEditSourceWorld: !si,
        saveSchematic: Ai,
        unpublishSchematic: function() {
          Di.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ii => {
            !0 === ii && Ai(!1)
          }))
        },
        askingPublishingPolicy: Hi,
        answerPublishingPolicy: function(ii) {
          Ei(!1), ii && Ai(!0, li.N)
        },
        editSourceWorld: function() {
          ji("Loading"), Pi.e.getSourceWorld(gi.schematicId).then((ii => {
            vi.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Ii.h)("other"), qi((0, Ri.b)("classic", ii)), null === di || void 0 === di || di()
          })).catch((ii => {
            console.error("Failed to get source world:", ii), ji("Error"), setTimeout((() => {
              ji("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          vi.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), qi(ai()), null === di || void 0 === di || di()
        }
      }
    }
  },
  8311: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(7335),
      li = Ui(1366);

    function Gi(ii) {
      let {
        children: ui,
        className: Ui,
        padDefaultFocus: Ri = !1,
        onScrolledToEnd: Gi
      } = ii;
      const Ii = (0, ei.useRef)(null),
        {
          after: vi
        } = (0, mi.e)(Ii, "y");
      return (0, ei.useEffect)((() => {
        vi || null === Gi || void 0 === Gi || Gi()
      }), [vi, Gi]), (0, li.jsx)("div", {
        ref: Ii,
        className: Wi()("ScrollToEndText", Ui, {
          ScrollToEndTextMoreBelow: vi
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": Ri || void 0,
        children: ui
      })
    }
  },
  8293: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);