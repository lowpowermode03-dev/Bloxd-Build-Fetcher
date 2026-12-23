export const id = 145;
export const ids = [145];
export const modules = {
  38862: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      CreateCustomLobby: () => DV
    });
    var kV = FV(1649),
      iV = (FV(38864), FV(7126)),
      lV = FV(76),
      fV = FV(2351),
      KV = FV(1414),
      yV = FV.n(KV),
      IV = FV(5288),
      dV = FV(1475),
      XV = FV(1572),
      MV = FV(3108),
      LV = FV(1979),
      jV = FV(38867),
      RV = FV(1565),
      eV = FV(138),
      gV = FV(2043),
      YV = FV(21),
      wV = FV(1981),
      oV = FV(472),
      OV = FV(8022),
      tV = FV(146),
      qV = FV(799),
      AV = FV(786),
      TV = FV(8036),
      cV = FV(1897),
      pV = FV(38876),
      aV = FV(38885),
      BV = FV(1683),
      mV = FV(1444);

    function DV(VV) {
      var GV, FV, KV, DV;
      let {
        gameNameWithVariation: CV,
        close: UV,
        initialDefaultGamemode: JV
      } = VV;
      const {
        t: EV
      } = (0, RV.D)(), uV = (0, gV.useNavigatePreserveSearch)(), [rV, ZV] = (0, lV.useState)("Enter"), [WV, vV] = (0, lV.useState)(""), SV = lV.useRef(null), PV = null === (GV = tV.d[CV]) || void 0 === GV ? void 0 : GV.showWorldsInsteadOfCustomLobbies, HV = PV ? 1 : null === (FV = tV.d[CV]) || void 0 === FV ? void 0 : FV.customLobbyCustomSchematicLimit, [nV, xV] = (0, lV.useState)(!PV);
      JV || (JV = "classic_creative" === CV || "classic_creativeFlat" === CV ? "creative" : "classic" === CV ? "peaceful" : "survival");
      const sV = {
        baseOptions: {
          gameNameWithVariation: PV ? "classic" : CV,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === CV ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      PV && (sV.worldOptions = {
        defaultGamemode: JV,
        disableProtectors: !1,
        spawnProtection: !0,
        disableTpRequests: !1,
        disableTribeCreation: !1,
        disableLobbySpawn: !1,
        voidDeathHeight: -1e4,
        worldBorder: null,
        disableFallDamage: !0,
        disableMobs: !1,
        disableReplays: !1,
        worldGenSeed: "",
        enableSmpMarketplace: !1,
        enableSurvivalGuns: !1,
        enableSpawnReset: !1,
        enableDayNight: !0
      });
      const [NV, zV] = (0, lV.useState)(sV), [bV, hV] = (0, lV.useState)(null);

      function QV(VV, GV) {
        zV({
          ...NV,
          baseOptions: {
            ...NV.baseOptions,
            [VV]: GV
          }
        })
      }

      function VG(VV, GV) {
        zV({
          ...NV,
          listedOptions: {
            ...NV.listedOptions,
            [VV]: GV
          }
        })
      }

      function GG(VV, GV) {
        zV({
          ...NV,
          worldOptions: {
            ...NV.worldOptions,
            [VV]: GV
          }
        })
      }

      function FG(VV) {
        zV({
          ...NV,
          mapOptions: {
            ...NV.mapOptions,
            ...VV
          }
        })
      }(0, lV.useEffect)((() => {
        MV.d.getNewStarterName().then((VV => {
          zV((GV => "" !== GV.baseOptions.name ? GV : {
            ...GV,
            baseOptions: {
              ...GV.baseOptions,
              name: VV
            }
          }))
        })).catch((VV => {
          console.error("Error getting new starter name:", VV)
        }))
      }), []), (0, lV.useEffect)((() => {
        "customSchematic" === NV.mapOptions.mapType && null === bV && (0, dV.postJsonWithMetricsCookiesAndJsonResponse)(`${XV.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((VV => {
          hV(VV)
        }))
      }), [NV.mapOptions.mapType, bV]);
      const kG = {
          tpRequests: {
            isEnabled: () => !NV.worldOptions.disableTpRequests,
            Um: VV => {
              GG("disableTpRequests", !VV)
            }
          },
          spawnProtection: {
            isEnabled: () => NV.worldOptions.spawnProtection,
            Um: VV => {
              GG("spawnProtection", VV)
            }
          },
          spawnReset: {
            isEnabled: () => NV.worldOptions.enableSpawnReset,
            Um: VV => {
              GG("enableSpawnReset", VV)
            }
          },
          smpMarketplace: {
            isEnabled: () => NV.worldOptions.enableSmpMarketplace,
            Um: VV => {
              GG("enableSmpMarketplace", VV)
            }
          },
          survivalGuns: {
            isEnabled: () => NV.worldOptions.enableSurvivalGuns,
            Um: VV => {
              GG("enableSurvivalGuns", VV)
            }
          },
          fallDamage: {
            isEnabled: () => !NV.worldOptions.disableFallDamage,
            Um: VV => {
              GG("disableFallDamage", !VV)
            }
          },
          dayNight: {
            isEnabled: () => NV.worldOptions.enableDayNight,
            Um: VV => {
              GG("enableDayNight", VV)
            }
          }
        },
        iG = "Enter" !== rV,
        lG = (0, mV.jsx)(OV.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== rV,
          children: (0, mV.jsx)(fV.c, {
            domRef: SV,
            onValueChange: (VV, GV) => {
              const FV = (0, AV.ib)(VV);
              QV("name", FV), SV.current.value = FV
            },
            maxLength: AV.G,
            defaultValue: NV.baseOptions.name
          })
        });
      return (0, mV.jsxs)("div", {
        className: yV()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === rV,
          AdvancedMode: nV
        }),
        children: [(0, mV.jsx)(BV.d, {
          children: EV(PV ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === rV && (0, mV.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, mV.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, mV.jsx)(cV.e, {
              name: "check"
            }), (0, mV.jsx)(wV.c, {})]
          }), (0, mV.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, mV.jsx)(LV.h, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, YV.j)("worldCreation"), uV((0, eV.b)(CV, NV.baseOptions.name))
              },
              children: EV("homePage:joinLobbyName", {
                lobbyName: NV.baseOptions.name
              })
            })
          })]
        }), (0, mV.jsx)(aV.e, {
          locked: iG,
          children: (0, mV.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!nV && lG, nV && (0, mV.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, mV.jsx)("div", {
                className: "SectionTitle",
                children: EV("customLobby:generalOptions")
              }), (0, mV.jsxs)(kV.e, {
                level: 2,
                className: "SectionBody",
                children: [lG, (0, mV.jsx)(OV.g, {
                  label: "customLobby:visibility",
                  circleInfoText: EV("customLobby:visibilityDescription"),
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)(IV.b, {
                    options: iV.r.map((VV => ({
                      value: VV,
                      label: iV.f[VV]
                    }))),
                    value: NV.baseOptions.visibility,
                    onChange: VV => {
                      QV("visibility", VV.value)
                    }
                  })
                })]
              })]
            }), PV && (0, mV.jsx)(pV.d, {
              value: NV.worldOptions.defaultGamemode,
              onChange: VV => {
                GG("defaultGamemode", VV)
              },
              showAll: nV,
              disabled: iG
            }), (PV || !(0, oV.E)(HV) && HV > 0) && (0, mV.jsx)(pV.f, {
              mapTypes: PV ? iV.C : iV.n,
              value: NV.mapOptions.mapType,
              onChange: VV => {
                const GV = {
                  mapType: VV
                };
                "customSchematic" !== VV && (GV.schematicIdList = []), FG(GV)
              },
              showAll: nV,
              disabled: iG,
              children: "customSchematic" === NV.mapOptions.mapType && (0, mV.jsxs)(mV.Fragment, {
                children: [(0, mV.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [PV && EV("customLobby:selectWorldSchematic"), !PV && EV("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: HV
                  })]
                }), (0, mV.jsx)("div", {
                  className: yV()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== rV
                  }),
                  children: (0, mV.jsx)(jV.d, {
                    loading: null === bV,
                    schematics: null !== bV && void 0 !== bV ? bV : [],
                    onSchematicPicked: function(VV) {
                      const GV = NV.mapOptions.schematicIdList;
                      if (GV.includes(VV.schematicId)) FG({
                        schematicIdList: GV.filter((GV => GV !== VV.schematicId))
                      });
                      else {
                        if (HV && NV.mapOptions.schematicIdList.length >= HV) return;
                        FG({
                          schematicIdList: [...NV.mapOptions.schematicIdList, VV.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: NV.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), nV && (0, mV.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, mV.jsx)("div", {
                className: "SectionTitle",
                children: EV("customLobby:listedOptions")
              }), (0, mV.jsxs)(kV.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, mV.jsx)(OV.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)(fV.c, {
                    onValueChange: (VV, GV) => {
                      VG("description", VV)
                    },
                    maxLength: 100,
                    defaultValue: NV.listedOptions.description
                  })
                }), (0, mV.jsx)(OV.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)(kV.e, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, mV.jsx)("input", {
                      type: "color",
                      value: NV.listedOptions.color,
                      onChange: VV => {
                        VG("color", VV.target.value)
                      }
                    })
                  })
                }), (0, mV.jsx)(OV.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)(fV.c, {
                    onValueChange: (VV, GV) => {
                      VG("emojis", VV)
                    },
                    maxLength: 6,
                    defaultValue: NV.listedOptions.emojis
                  })
                })]
              })]
            }), nV && PV && (0, mV.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, mV.jsx)("div", {
                className: "SectionTitle",
                children: EV("customLobby:advancedOptions")
              }), (0, mV.jsxs)(kV.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, mV.jsx)(OV.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)(fV.c, {
                    onValueChange: (VV, GV) => {
                      GG("worldGenSeed", VV)
                    },
                    maxLength: AV.G
                  })
                }), (0, mV.jsx)(OV.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)(OV.e, {
                    checked: NV.worldOptions.disableProtectors,
                    setChecked: VV => {
                      GG("disableProtectors", VV)
                    }
                  })
                }), (0, mV.jsx)(OV.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)(OV.e, {
                    checked: NV.worldOptions.disableTribeCreation,
                    setChecked: VV => {
                      GG("disableTribeCreation", VV)
                    }
                  })
                }), (0, mV.jsx)(OV.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)("input", {
                    type: "number",
                    max: qV.I,
                    value: null !== (KV = NV.worldOptions.voidDeathHeight) && void 0 !== KV ? KV : "",
                    onChange: VV => {
                      const GV = parseInt(VV.target.value);
                      GG("voidDeathHeight", isNaN(GV) ? null : GV)
                    }
                  })
                }), (0, mV.jsx)(OV.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)(OV.e, {
                    checked: NV.worldOptions.disableLobbySpawn,
                    setChecked: VV => {
                      GG("disableLobbySpawn", VV)
                    }
                  })
                }), (0, mV.jsx)(OV.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)("input", {
                    type: "number",
                    min: qV.O,
                    max: qV.J,
                    value: null !== (DV = NV.worldOptions.worldBorder) && void 0 !== DV ? DV : "",
                    onChange: VV => {
                      const GV = parseInt(VV.target.value);
                      GG("worldBorder", isNaN(GV) ? null : GV)
                    }
                  })
                }), (0, mV.jsx)(OV.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)(OV.e, {
                    checked: NV.worldOptions.disableMobs,
                    setChecked: VV => {
                      GG("disableMobs", VV)
                    }
                  })
                }), (0, mV.jsx)(OV.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== rV,
                  children: (0, mV.jsx)(OV.e, {
                    checked: !0 === NV.worldOptions.disableReplays,
                    setChecked: VV => {
                      GG("disableReplays", VV)
                    }
                  })
                })]
              })]
            }), PV && (0, mV.jsx)(TV.e, {
              callbacks: kG,
              disabled: "Enter" !== rV,
              advancedMode: nV
            })]
          })
        }), (0, mV.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, mV.jsx)(LV.h, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== rV,
            onClick: () => {
              !async function() {
                if ("Enter" === rV) {
                  ZV("Loading"), vV("");
                  try {
                    await MV.d.createCustomLobby(NV), ZV("Success")
                  } catch (VV) {
                    vV(VV.message), console.error(VV.message), ZV("Enter")
                  }
                }
              }()
            },
            children: EV("general:create")
          }), PV && (0, mV.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": iG || void 0,
            children: (0, mV.jsx)(OV.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: iG,
              onLabelClick: () => {
                xV(!nV)
              },
              children: (0, mV.jsx)(OV.e, {
                checked: nV,
                setChecked: xV
              })
            })
          }), WV && (0, mV.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: WV
          })]
        })]
      })
    }
  },
  38885: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(76),
      fV = FV(7080),
      KV = FV(1444);

    function yV(VV) {
      let {
        locked: GV,
        children: FV
      } = VV;
      const kV = (0, lV.useRef)(null),
        yV = (0, fV.g)(kV, "y");
      return (0, KV.jsx)("div", {
        ref: kV,
        className: iV()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: yV.before,
          CreateCustomLobbyBodyMoreBelow: yV.after
        }),
        "data-pad-ignore": GV || void 0,
        children: FV
      })
    }
  },
  38867: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV,
      f: () => jV
    });
    var kV = FV(76),
      iV = FV(1863),
      lV = FV(1565),
      fV = FV(1988),
      KV = FV(6512),
      yV = FV(8007),
      IV = FV(1649),
      dV = FV(1683),
      XV = FV(1444);

    function MV(VV) {
      let {
        loading: GV,
        schematics: FV,
        onSchematicPicked: kV,
        selectedSchematicIdList: iV = [],
        disableAutoExport: yV
      } = VV;
      const {
        t: IV
      } = (0, lV.D)();
      return (0, XV.jsxs)("div", {
        className: "SchematicList",
        children: [GV && (0, XV.jsx)(fV.c, {}), !GV && 0 === FV.length && (0, XV.jsx)("div", {
          className: "NoSchematicsText",
          children: IV("worldBuilder:noSavedSchematic")
        }), !GV && FV.map((VV => (0, XV.jsx)(KV.f, {
          source: {
            type: "schematic",
            schematic: VV
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            kV(VV)
          },
          isSelected: iV.includes(VV.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: VV.isAutoExported && yV,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, VV.schematicId)))]
      })
    }

    function LV(VV) {
      let {
        ownedSchematics: GV,
        currentWorldSchematicId: FV,
        onClose: iV
      } = VV;
      const {
        t: fV
      } = (0, lV.D)(), [KV, LV] = (0, kV.useState)(null);
      return (0, XV.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === KV && (0, XV.jsxs)(XV.Fragment, {
          children: [(0, XV.jsx)(dV.d, {
            role: "heading",
            "aria-level": 1,
            children: fV("worldBuilder:schematicList")
          }), (0, XV.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, XV.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: fV("worldBuilder:clickSchematicForOptions")
            }), (0, XV.jsx)(IV.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, XV.jsx)(MV, {
                loading: !1,
                schematics: GV,
                onSchematicPicked: VV => {
                  LV(VV)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== KV && (0, XV.jsx)(yV.h, {
          schematic: KV,
          inSourceWorld: KV.schematicId === FV,
          onSchematicUpdate: VV => {
            LV(VV)
          },
          onClose: () => {
            LV(null), iV()
          }
        })]
      })
    }

    function jV(VV) {
      let {
        ownedSchematics: GV,
        currentWorldSchematicId: FV,
        onClose: kV
      } = VV;
      iV.NotificationProvider.showCustomPopup({
        body: VV => (0, XV.jsx)(LV, {
          ownedSchematics: GV,
          currentWorldSchematicId: FV,
          onClose: VV
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kV,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7988: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV
    });
    var kV = FV(1414),
      iV = FV.n(kV),
      lV = FV(1897),
      fV = FV(1988),
      KV = FV(5241),
      yV = FV(862),
      IV = FV(5179),
      dV = FV(6555),
      XV = FV(1444);

    function MV(VV) {
      let {
        game: GV
      } = VV;
      const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kV = (0, IV.h)(GV, FV),
        MV = (0, KV.g)(kV),
        LV = void 0 !== MV.blurhash;
      return (0, XV.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
          loaderType: "Secondary"
        }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
          className: iV()("SchematicImage", dV.h, {
            SchematicImageFadeIn: MV.fadeIn && !LV
          }),
          style: (0, dV.g)(MV),
          children: (0, XV.jsx)(dV.d, {
            image: MV
          })
        }), MV.failed && (0, XV.jsx)("div", {
          className: "SchematicImageError",
          children: (0, XV.jsx)(lV.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8111: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => eV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(8070),
      KV = FV(1988),
      yV = FV(1565),
      IV = FV(6152),
      dV = FV(6328),
      XV = FV(1897),
      MV = FV(6159),
      LV = FV(8115),
      jV = FV(8133),
      RV = FV(1444);

    function eV(VV) {
      let {
        folderName: GV,
        onTexturePackUpdated: iV,
        disabled: eV = !1,
        maxFileSizeMb: gV,
        packOwner: YV
      } = VV;
      const {
        t: wV
      } = (0, yV.D)(), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)([]), cV = (0, kV.useRef)(null);
      async function pV(VV) {
        OV(!0), TV([]), cV.current = null;
        try {
          const {
            texturePackJson: GV,
            warnings: kV
          } = await (0, IV.l)(VV);
          if ("customGame" === YV && (0, dV.l)(GV)) return void qV(wV(dV.c));
          if (void 0 !== gV) {
            const VV = JSON.stringify(GV).length / 1048576;
            if (VV > gV) return void qV(wV("customTexturePack:packTooBig", {
              size: VV.toFixed(1),
              max: gV
            }))
          }
          qV(null);
          const lV = kV.map((VV => {
            let {
              translationKey: GV,
              params: FV
            } = VV;
            return (0, LV.f)(wV, GV, FV)
          }));
          TV(lV), iV(GV), cV.current = GV,
            function(VV, GV) {
              const kV = VV.modelOverrides;
              kV && FV.e(297).then((() => FV(39537))).then((FV => {
                let {
                  packDisplayName: iV,
                  refusedPackModels: lV,
                  packModelSummary: fV
                } = FV;
                const KV = iV(VV.metaData),
                  yV = fV(KV, lV(KV, kV, !1));
                yV && GV(yV)
              })).catch((VV => {
                console.error("Checking the texture pack's models failed:", VV)
              }))
            }(GV, (VV => {
              cV.current === GV && TV([...lV, VV])
            }))
        } catch (GV) {
          if (GV instanceof MV.b) {
            const VV = "customTexturePack:invalidPack" !== GV.translationKey || (0, jV.c)() ? GV.translationKey : "customTexturePack:invalidPackZip";
            qV((0, LV.f)(wV, VV, GV.params))
          } else console.error("Couldn't read the texture pack", GV), qV(wV("customTexturePack:errorTitle"))
        } finally {
          OV(!1)
        }
      }
      const {
        getRootProps: aV,
        getInputProps: BV,
        isDragActive: mV,
        open: DV
      } = (0, fV.c)({
        onDrop: pV,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eV
      });
      return (0, RV.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, RV.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [wV("settingsMenu:customTextureWarning"), ".", (0, RV.jsx)("br", {}), wV("settingsMenu:viewDocumentation"), ":", " ", (0, RV.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), tV && (0, RV.jsxs)("div", {
          className: "CustomTextureError",
          children: [wV("general:error"), ": ", tV]
        }), AV.length > 0 && (0, RV.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, RV.jsx)("div", {
            children: wV("customTexturePack:loadedWithSkips")
          }), AV.map((VV => (0, RV.jsx)("div", {
            children: VV
          }, VV)))]
        }), (0, RV.jsxs)("div", {
          ...aV({
            className: lV()("CustomTextureFolderUpload", {
              ActiveDrag: mV,
              Disabled: eV
            })
          }),
          children: [(0, RV.jsx)("input", {
            ...BV({
              webkitdirectory: "true"
            })
          }), oV && (0, RV.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, RV.jsx)(KV.c, {})
          }), !oV && !mV && GV && (0, RV.jsxs)(RV.Fragment, {
            children: [(0, RV.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, RV.jsx)(XV.e, {
                name: "folder-image"
              })
            }), (0, RV.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: GV
            })]
          }), !oV && (mV || !GV) && (0, RV.jsxs)(RV.Fragment, {
            children: [(0, RV.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, RV.jsx)(XV.e, {
                name: "up-from-bracket"
              })
            }), (0, RV.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: wV((0, jV.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !oV && (0, RV.jsx)(jV.b, {
            disabled: eV,
            openFolderPicker: DV,
            onFiles: VV => {
              pV(VV)
            }
          })]
        })]
      })
    }
  },
  8133: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      c: () => IV
    });
    var kV = FV(76),
      iV = FV(1979),
      lV = FV(1565),
      fV = FV(116),
      KV = FV(6088),
      yV = FV(1444);

    function IV() {
      return !(0, fV.isMobile)()
    }

    function dV(VV) {
      let {
        disabled: GV,
        openFolderPicker: FV,
        onFiles: fV
      } = VV;
      const {
        t: dV
      } = (0, lV.D)(), XV = (0, kV.useRef)(null);
      return (0, yV.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, yV.jsx)("input", {
          ref: XV,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(VV) {
            const GV = Array.from(VV.target.files);
            VV.target.value = "", fV(GV)
          }
        }), IV() && (0, yV.jsx)(iV.d, {
          disabled: GV,
          onClick: FV,
          children: dV("general:chooseFolder")
        }), (0, yV.jsx)(iV.d, {
          disabled: GV,
          onClick: () => {
            (0, KV.d)(XV.current)
          },
          children: dV("general:chooseZip")
        })]
      })
    }
  },
  8107: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => RV,
      d: () => eV
    });
    var kV = FV(6152),
      iV = FV(3054),
      lV = FV(76),
      fV = FV(1414),
      KV = FV.n(fV),
      yV = FV(1649),
      IV = FV(1988),
      dV = FV(6143),
      XV = FV(1863),
      MV = FV(8111),
      LV = FV(8140),
      jV = FV(1444);

    function RV() {
      var VV;
      const [, GV] = (0, lV.useReducer)((VV => VV + 1), 0);

      function FV(VV) {
        dV.e.setFromJson(VV, "player");
        const FV = dV.e.saveTexturePack(),
          kV = dV.e.toJson();
        FV.then((VV => {
          VV && (0, LV.d)(kV)
        })), GV()
      }
      async function fV(VV) {
        if (dV.e.getId() !== VV.metaData.id) {
          if (dV.e.getId() === iV.r.CUSTOM && dV.e.getFromFolderName()) {
            const VV = XV.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await VV.getResult()) return
          }
          FV(VV)
        }
      }
      const KV = kV.e,
        yV = [KV, ...Object.values(iV.r).filter((VV => VV !== KV))];
      return (0, jV.jsx)(jV.Fragment, {
        children: (0, jV.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, jV.jsx)("div", {
            className: "TexturePackList",
            children: yV.map((VV => (0, jV.jsx)(eV, {
              id: VV,
              isSelected: VV === dV.e.getId(),
              setSelected: fV
            }, VV)))
          }), dV.e.getId() === iV.r.CUSTOM && (0, jV.jsx)(MV.c, {
            folderName: null !== (VV = dV.e.getFromFolderName()) && void 0 !== VV ? VV : null,
            onTexturePackUpdated: function(VV) {
              FV(VV)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function eV(VV) {
      let {
        id: GV,
        isSelected: FV,
        setSelected: fV,
        disabled: dV = !1
      } = VV;
      const [XV, MV] = (0, lV.useState)(!0), [LV, RV] = (0, lV.useState)(""), [eV, gV] = (0, lV.useState)(""), [YV, wV] = (0, lV.useState)(""), oV = (0, lV.useRef)({});
      return (0, lV.useEffect)((() => {
        (0, kV.j)(GV).then((VV => {
          var GV;
          VV && (oV.current = VV, MV(!1), RV(oV.current.metaData.name), gV(oV.current.metaData.author), wV(null !== (GV = oV.current.metaData.previewImage) && void 0 !== GV ? GV : ""))
        })).catch((VV => {
          console.warn(`Failed to fetch texture pack ${GV}`, VV)
        }))
      }), [GV]), (0, jV.jsxs)(yV.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": dV || void 0,
        className: KV()("TexturePack", {
          Selected: FV,
          Custom: GV === iV.r.CUSTOM,
          Disabled: dV
        }),
        onClick: () => {
          XV || dV || fV(oV.current)
        },
        children: [(0, jV.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: YV ? `url(${YV})` : void 0
          }
        }), XV && (0, jV.jsx)("div", {
          className: "TexturePackName",
          children: (0, jV.jsx)(IV.c, {})
        }), !XV && LV && (0, jV.jsx)("div", {
          className: "TexturePackName",
          children: LV
        }), !XV && eV && (0, jV.jsx)("div", {
          className: "TexturePackAuthor",
          children: eV
        })]
      })
    }
  },
  8115: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      d: () => fV,
      f: () => lV
    });
    var kV = FV(8120);
    const iV = [VV => VV.strict ? "strict" : "nonStrict", VV => VV.program];

    function lV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kV = {};
      for (const iV in FV) kV[iV] = `\0${iV}\0`;
      return VV(GV, kV).replace(/\0(\w+)\0/g, ((VV, GV) => FV[GV]))
    }

    function fV(VV) {
      return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
    }

    function KV(VV) {
      const GV = new Map(VV.map((VV => [yV(VV).join("."), VV])));
      if (0 === GV.size) return [];
      const FV = dV([...GV.values()]);
      return 0 === FV[0].length ? [] : FV
    }

    function yV(VV) {
      return iV.map((GV => GV(VV)))
    }
    const IV = iV.map((VV => new Set(kV.f.map(VV)).size));

    function dV(VV) {
      const GV = iV.map((GV => new Set(VV.map(GV)))),
        FV = GV.reduce(((VV, GV) => VV * GV.size), 1),
        kV = GV.every(((VV, GV) => 1 === VV.size || VV.size === IV[GV]));
      if (FV === VV.length && kV) return [iV.filter(((VV, FV) => 1 === GV[FV].size)).map((GV => GV(VV[0])))];
      let lV = null;
      for (let fV = 0; fV < iV.length; fV++) {
        if (1 === GV[fV].size) continue;
        const FV = XV(VV, iV[fV]).flatMap(dV);
        (null === lV || FV.length < lV.length) && (lV = FV)
      }
      return lV
    }

    function XV(VV, GV) {
      const FV = new Map;
      for (const iV of VV) {
        var kV;
        const VV = GV(iV);
        FV.set(VV, [...null !== (kV = FV.get(VV)) && void 0 !== kV ? kV : [], iV])
      }
      return [...FV.values()]
    }
  },
  38876: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      f: () => XV
    });
    var kV = FV(1649),
      iV = (FV(76), FV(1414)),
      lV = FV.n(iV),
      fV = FV(7126),
      KV = FV(481),
      yV = FV(1565),
      IV = FV(1444);

    function dV(VV) {
      let {
        value: GV,
        onChange: FV,
        showAll: iV,
        disabled: dV = !1
      } = VV;
      const {
        t: XV
      } = (0, yV.D)();
      return (0, IV.jsxs)("div", {
        className: lV()("BloxdForm GamemodeForm", {
          BasicOptions: !iV
        }),
        children: [(0, IV.jsx)("div", {
          className: "SectionTitle",
          children: XV("classic:defaultGamemode")
        }), (0, IV.jsx)(kV.e, {
          level: 2,
          className: "SectionBody",
          children: fV.A.map((VV => iV || (0, fV.x)(VV) ? (0, IV.jsx)("button", {
            type: "button",
            className: lV()("WorldGamemode", {
              Selected: GV === VV
            }),
            disabled: dV,
            onClick: () => {
              FV(VV)
            },
            style: {
              "--background-image": `url(${KV.y[VV]})`
            },
            children: KV.u[VV]
          }, VV) : null))
        })]
      })
    }

    function XV(VV) {
      let {
        mapTypes: GV,
        value: FV,
        onChange: iV,
        showAll: dV,
        disabled: XV = !1,
        children: MV
      } = VV;
      const {
        t: LV
      } = (0, yV.D)();
      return (0, IV.jsxs)("div", {
        className: lV()("BloxdForm MapTypeForm", {
          BasicOptions: !dV
        }),
        children: [(0, IV.jsx)("div", {
          className: "SectionTitle",
          children: LV("customLobby:mapType")
        }), (0, IV.jsx)(kV.e, {
          level: 2,
          className: "SectionBody",
          children: GV.map((VV => dV || (0, fV.y)(VV) ? (0, IV.jsx)("button", {
            type: "button",
            className: lV()("MapType", {
              Selected: FV === VV
            }),
            disabled: XV,
            onClick: () => {
              iV(VV)
            },
            style: {
              "--background-image": `url(${KV.i[VV]})`
            },
            children: KV.g[VV]
          }, VV) : null))
        }), MV]
      })
    }
  },
  8120: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV.l,
      f: () => iV,
      h: () => kV.q
    });
    var kV = FV(8124);
    const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
      strict: VV,
      program: GV
    })))))
  },
  8143: (VV, GV, FV) => {
    function kV(VV, GV) {
      return fV(VV, GV)
    }

    function iV(VV, GV) {
      return fV(lV(VV), lV(GV))
    }

    function lV(VV) {
      var GV, FV, kV, iV, lV;
      return {
        textureOverrides: null !== (GV = VV.textureOverrides) && void 0 !== GV ? GV : {},
        modelOverrides: null !== (FV = VV.modelOverrides) && void 0 !== FV ? FV : {},
        skyBoxes: null !== (kV = VV.skyBoxes) && void 0 !== kV ? kV : {},
        customCss: null !== (iV = VV.customCss) && void 0 !== iV ? iV : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (lV = VV.animations) && void 0 !== lV ? lV : {}
      }
    }

    function fV(VV, GV) {
      if (VV === GV) return !0;
      if ("object" !== typeof VV || "object" !== typeof GV || null === VV || null === GV || Array.isArray(VV) !== Array.isArray(GV)) return !1;
      const FV = VV,
        kV = GV,
        iV = Object.keys(FV);
      return iV.length === Object.keys(kV).length && iV.every((VV => Object.prototype.hasOwnProperty.call(kV, VV) && fV(FV[VV], kV[VV])))
    }
    FV.d(GV, {
      b: () => iV,
      c: () => kV
    })
  },
  8140: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      h: () => KV
    });
    var kV = FV(3054),
      iV = FV(8143);
    let lV = null;

    function fV(VV) {
      lV = {
        pack: VV.metaData.id === kV.d ? null : VV
      }
    }

    function KV(VV) {
      return !(null === lV || !(0, iV.c)(lV.pack, VV)) && (lV = null, !0)
    }
  },
  8082: (VV, GV, FV) => {
    var kV = FV(8090);

    function iV() {}

    function lV() {}
    lV.resetWarningCache = iV, VV.exports = function() {
      function VV(VV, GV, FV, iV, lV, fV) {
        if (fV !== kV) {
          var KV = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw KV.name = "Invariant Violation", KV
        }
      }

      function GV() {
        return VV
      }
      VV.isRequired = VV;
      var FV = {
        array: VV,
        bigint: VV,
        bool: VV,
        func: VV,
        number: VV,
        object: VV,
        string: VV,
        symbol: VV,
        any: VV,
        arrayOf: GV,
        element: VV,
        elementType: VV,
        instanceOf: GV,
        node: VV,
        objectOf: GV,
        oneOf: GV,
        oneOfType: GV,
        shape: GV,
        exact: GV,
        checkPropTypes: lV,
        resetWarningCache: iV
      };
      return FV.PropTypes = FV, FV
    }
  },
  8078: (VV, GV, FV) => {
    VV.exports = FV(8082)()
  },
  8090: VV => {
    VV.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38864: () => {},
  8124: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      h: () => fV,
      l: () => kV,
      o: () => RV,
      p: () => XV,
      q: () => iV,
      t: () => lV,
      u: () => IV,
      v: () => dV,
      y: () => MV
    });
    const kV = 5;

    function iV(VV) {
      return VV === kV
    }

    function lV(VV) {
      return [...VV.features]
    }
    const fV = 262144,
      KV = 256,
      yV = 256;

    function IV(VV) {
      if ("object" !== typeof VV || null === VV || Array.isArray(VV)) return "The pack has no files.";
      const GV = [];
      for (const [FV, kV] of Object.entries(VV)) {
        if ("string" !== typeof kV) return `${FV} isn't text.`;
        GV.push({
          path: FV,
          source: kV
        })
      }
      return GV.sort(((VV, GV) => XV(VV.path, GV.path))),
        function(VV) {
          if (0 === VV.length) return "The pack has no .wgsl files.";
          if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
          const GV = new Set;
          for (const {
              path: FV
            }
            of VV) {
            const VV = LV(FV);
            if (null !== VV) return VV;
            if (GV.has(FV)) return `The pack has two files at ${FV}.`;
            GV.add(FV)
          }
          return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
        }(GV) ?? GV
    }

    function dV(VV) {
      const GV = {};
      for (const FV of VV) GV[FV.path] = FV.source;
      return GV
    }

    function XV(VV, GV) {
      return VV < GV ? -1 : VV > GV ? 1 : 0
    }

    function MV(VV) {
      const GV = new TextEncoder;
      let FV = 0;
      for (const {
          source: kV
        }
        of VV) FV += GV.encode(kV).byteLength;
      return FV
    }

    function LV(VV) {
      if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
      if (VV.length > yV) return `A file path is over ${yV} characters.`;
      if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
      return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
    }
    const jV = /^(.*)\[rot\[([1-4])$/;

    function RV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const kV = new Map;
      GV.forEach(((VV, GV) => {
        let {
          numAnimStates: FV,
          animStartIdx: iV
        } = VV;
        for (let lV = 1; lV < FV; lV++) kV.set(iV + lV - 1, GV)
      }));
      const iV = Object.entries(VV),
        lV = new Map;
      for (const [RV, eV] of iV) {
        const VV = jV.exec(RV);
        "1" === VV?.[2] && lV.set(VV[1], eV + 1)
      }
      const fV = VV => {
          const GV = jV.exec(VV);
          return GV && lV.has(GV[1]) ? {
            root: GV[1],
            rotation: Number(GV[2]) - 1
          } : null
        },
        KV = new Set(iV.map((VV => {
          let [GV] = VV;
          return fV(GV)?.root ?? GV
        }))),
        yV = (VV, FV) => {
          const kV = VV.replace(/_?0$/, "");
          return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
        },
        IV = new Map;
      for (const [jV, RV] of iV) IV.set(RV, yV(fV(jV)?.root ?? jV, RV));
      const dV = iV.reduce(((VV, GV) => {
          let [, FV] = GV;
          return Math.max(VV, FV + 1)
        }), 0),
        XV = Array.from({
          length: dV
        }, ((VV, GV) => ({
          id: GV + 1,
          rotation: 0
        }))),
        MV = new Map,
        LV = new Map;
      for (const [jV, RV] of iV) {
        const VV = fV(jV),
          GV = kV.get(RV);
        if (void 0 !== GV) {
          const FV = IV.get(GV);
          LV.set(jV, {
            name: jV,
            texture: FV,
            kind: "frame"
          }), VV && !LV.has(VV.root) && LV.set(VV.root, {
            name: VV.root,
            texture: FV,
            kind: "frame"
          });
          continue
        }
        const FV = IV.get(RV),
          iV = VV?.root ?? jV;
        if (FV !== iV && LV.set(iV, {
            name: iV,
            texture: FV,
            kind: "frame"
          }), VV) {
          const GV = lV.get(VV.root);
          XV[RV] = {
            id: GV,
            rotation: VV.rotation
          }, MV.set(FV, GV), LV.set(jV, {
            name: jV,
            texture: FV,
            kind: "rotation"
          })
        } else MV.set(FV, RV + 1)
      }
      for (const jV of MV.keys()) LV.delete(jV);
      for (const [jV, RV] of FV) {
        const VV = MV.get(RV);
        void 0 === VV || MV.has(jV) || (MV.set(jV, VV), LV.delete(jV))
      }
      return {
        named: [...MV].sort(((VV, GV) => {
          let [FV] = VV, [kV] = GV;
          return FV < kV ? -1 : FV > kV ? 1 : 0
        })).map((VV => {
          let [GV, FV] = VV;
          return {
            name: GV,
            id: FV
          }
        })),
        aliases: [...LV.values()],
        layers: XV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);