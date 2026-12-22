export const id = 144;
export const ids = [144];
export const modules = {
  38782: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      CreateCustomLobby: () => DI
    });
    var AI = eI(1533),
      XI = (eI(38784), eI(6925)),
      aI = eI(73),
      KI = eI(2203),
      SI = eI(1309),
      fI = eI.n(SI),
      GI = eI(5136),
      uI = eI(1374),
      yI = eI(1451),
      TI = eI(3015),
      HI = eI(1853),
      vI = eI(38787),
      cI = eI(1438),
      JI = eI(139),
      BI = eI(1921),
      hI = eI(26),
      pI = eI(1860),
      zI = eI(725),
      dI = eI(7823),
      CI = eI(146),
      wI = eI(757),
      mI = eI(424),
      UI = eI(7835),
      sI = eI(1771),
      WI = eI(38790),
      FI = eI(38799),
      lI = eI(1559),
      nI = eI(1336);

    function DI(II) {
      var LI, eI, SI, DI;
      let {
        gameNameWithVariation: OI,
        close: MI,
        initialDefaultGamemode: NI
      } = II;
      const {
        t: ZI
      } = (0, cI.C)(), jI = (0, BI.useNavigatePreserveSearch)(), [QI, iI] = (0, aI.useState)("Enter"), [VI, EI] = (0, aI.useState)(""), xI = aI.useRef(null), YI = null === (LI = CI.d[OI]) || void 0 === LI ? void 0 : LI.showWorldsInsteadOfCustomLobbies, rI = YI ? 1 : null === (eI = CI.d[OI]) || void 0 === eI ? void 0 : eI.customLobbyCustomSchematicLimit, [RI, qI] = (0, aI.useState)(!YI);
      NI || (NI = "classic_creative" === OI || "classic_creativeFlat" === OI ? "creative" : "classic" === OI ? "peaceful" : "survival");
      const tI = {
        baseOptions: {
          gameNameWithVariation: YI ? "classic" : OI,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === OI ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      YI && (tI.worldOptions = {
        defaultGamemode: NI,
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
      const [gI, PI] = (0, aI.useState)(tI), [bI, kI] = (0, aI.useState)(null);

      function oI(II, LI) {
        PI({
          ...gI,
          baseOptions: {
            ...gI.baseOptions,
            [II]: LI
          }
        })
      }

      function IL(II, LI) {
        PI({
          ...gI,
          listedOptions: {
            ...gI.listedOptions,
            [II]: LI
          }
        })
      }

      function LL(II, LI) {
        PI({
          ...gI,
          worldOptions: {
            ...gI.worldOptions,
            [II]: LI
          }
        })
      }

      function eL(II) {
        PI({
          ...gI,
          mapOptions: {
            ...gI.mapOptions,
            ...II
          }
        })
      }(0, aI.useEffect)((() => {
        TI.e.getNewStarterName().then((II => {
          PI((LI => "" !== LI.baseOptions.name ? LI : {
            ...LI,
            baseOptions: {
              ...LI.baseOptions,
              name: II
            }
          }))
        })).catch((II => {
          console.error("Error getting new starter name:", II)
        }))
      }), []), (0, aI.useEffect)((() => {
        "customSchematic" === gI.mapOptions.mapType && null === bI && (0, uI.postJsonWithMetricsCookiesAndJsonResponse)(`${yI.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((II => {
          kI(II)
        }))
      }), [gI.mapOptions.mapType, bI]);
      const AL = {
          tpRequests: {
            isEnabled: () => !gI.worldOptions.disableTpRequests,
            fW: II => {
              LL("disableTpRequests", !II)
            }
          },
          spawnProtection: {
            isEnabled: () => gI.worldOptions.spawnProtection,
            fW: II => {
              LL("spawnProtection", II)
            }
          },
          spawnReset: {
            isEnabled: () => gI.worldOptions.enableSpawnReset,
            fW: II => {
              LL("enableSpawnReset", II)
            }
          },
          smpMarketplace: {
            isEnabled: () => gI.worldOptions.enableSmpMarketplace,
            fW: II => {
              LL("enableSmpMarketplace", II)
            }
          },
          survivalGuns: {
            isEnabled: () => gI.worldOptions.enableSurvivalGuns,
            fW: II => {
              LL("enableSurvivalGuns", II)
            }
          },
          fallDamage: {
            isEnabled: () => !gI.worldOptions.disableFallDamage,
            fW: II => {
              LL("disableFallDamage", !II)
            }
          },
          dayNight: {
            isEnabled: () => gI.worldOptions.enableDayNight,
            fW: II => {
              LL("enableDayNight", II)
            }
          }
        },
        XL = "Enter" !== QI,
        aL = (0, nI.jsx)(dI.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== QI,
          children: (0, nI.jsx)(KI.c, {
            domRef: xI,
            onValueChange: (II, LI) => {
              const eI = (0, mI.cb)(II);
              oI("name", eI), xI.current.value = eI
            },
            maxLength: mI.z,
            defaultValue: gI.baseOptions.name
          })
        });
      return (0, nI.jsxs)("div", {
        className: fI()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === QI,
          AdvancedMode: RI
        }),
        children: [(0, nI.jsx)(lI.c, {
          children: ZI(YI ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === QI && (0, nI.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, nI.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, nI.jsx)(sI.d, {
              name: "check"
            }), (0, nI.jsx)(pI.b, {})]
          }), (0, nI.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, nI.jsx)(HI.k, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, hI.m)("worldCreation"), jI((0, JI.d)(OI, gI.baseOptions.name))
              },
              children: ZI("homePage:joinLobbyName", {
                lobbyName: gI.baseOptions.name
              })
            })
          })]
        }), (0, nI.jsx)(FI.c, {
          locked: XL,
          children: (0, nI.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!RI && aL, RI && (0, nI.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, nI.jsx)("div", {
                className: "SectionTitle",
                children: ZI("customLobby:generalOptions")
              }), (0, nI.jsxs)(AI.b, {
                level: 2,
                className: "SectionBody",
                children: [aL, (0, nI.jsx)(dI.e, {
                  label: "customLobby:visibility",
                  circleInfoText: ZI("customLobby:visibilityDescription"),
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)(GI.c, {
                    options: XI.p.map((II => ({
                      value: II,
                      label: XI.d[II]
                    }))),
                    value: gI.baseOptions.visibility,
                    onChange: II => {
                      oI("visibility", II.value)
                    }
                  })
                })]
              })]
            }), YI && (0, nI.jsx)(WI.e, {
              value: gI.worldOptions.defaultGamemode,
              onChange: II => {
                LL("defaultGamemode", II)
              },
              showAll: RI,
              disabled: XL
            }), (YI || !(0, zI.G)(rI) && rI > 0) && (0, nI.jsx)(WI.g, {
              mapTypes: YI ? XI.D : XI.o,
              value: gI.mapOptions.mapType,
              onChange: II => {
                const LI = {
                  mapType: II
                };
                "customSchematic" !== II && (LI.schematicIdList = []), eL(LI)
              },
              showAll: RI,
              disabled: XL,
              children: "customSchematic" === gI.mapOptions.mapType && (0, nI.jsxs)(nI.Fragment, {
                children: [(0, nI.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [YI && ZI("customLobby:selectWorldSchematic"), !YI && ZI("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: rI
                  })]
                }), (0, nI.jsx)("div", {
                  className: fI()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== QI
                  }),
                  children: (0, nI.jsx)(vI.c, {
                    loading: null === bI,
                    schematics: null !== bI && void 0 !== bI ? bI : [],
                    onSchematicPicked: function(II) {
                      const LI = gI.mapOptions.schematicIdList;
                      if (LI.includes(II.schematicId)) eL({
                        schematicIdList: LI.filter((LI => LI !== II.schematicId))
                      });
                      else {
                        if (rI && gI.mapOptions.schematicIdList.length >= rI) return;
                        eL({
                          schematicIdList: [...gI.mapOptions.schematicIdList, II.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: gI.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), RI && (0, nI.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, nI.jsx)("div", {
                className: "SectionTitle",
                children: ZI("customLobby:listedOptions")
              }), (0, nI.jsxs)(AI.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, nI.jsx)(dI.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)(KI.c, {
                    onValueChange: (II, LI) => {
                      IL("description", II)
                    },
                    maxLength: 100,
                    defaultValue: gI.listedOptions.description
                  })
                }), (0, nI.jsx)(dI.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)(AI.b, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, nI.jsx)("input", {
                      type: "color",
                      value: gI.listedOptions.color,
                      onChange: II => {
                        IL("color", II.target.value)
                      }
                    })
                  })
                }), (0, nI.jsx)(dI.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)(KI.c, {
                    onValueChange: (II, LI) => {
                      IL("emojis", II)
                    },
                    maxLength: 6,
                    defaultValue: gI.listedOptions.emojis
                  })
                })]
              })]
            }), RI && YI && (0, nI.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, nI.jsx)("div", {
                className: "SectionTitle",
                children: ZI("customLobby:advancedOptions")
              }), (0, nI.jsxs)(AI.b, {
                level: 2,
                className: "SectionBody",
                children: [(0, nI.jsx)(dI.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)(KI.c, {
                    onValueChange: (II, LI) => {
                      LL("worldGenSeed", II)
                    },
                    maxLength: mI.z
                  })
                }), (0, nI.jsx)(dI.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)(dI.c, {
                    checked: gI.worldOptions.disableProtectors,
                    setChecked: II => {
                      LL("disableProtectors", II)
                    }
                  })
                }), (0, nI.jsx)(dI.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)(dI.c, {
                    checked: gI.worldOptions.disableTribeCreation,
                    setChecked: II => {
                      LL("disableTribeCreation", II)
                    }
                  })
                }), (0, nI.jsx)(dI.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)("input", {
                    type: "number",
                    max: wI.J,
                    value: null !== (SI = gI.worldOptions.voidDeathHeight) && void 0 !== SI ? SI : "",
                    onChange: II => {
                      const LI = parseInt(II.target.value);
                      LL("voidDeathHeight", isNaN(LI) ? null : LI)
                    }
                  })
                }), (0, nI.jsx)(dI.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)(dI.c, {
                    checked: gI.worldOptions.disableLobbySpawn,
                    setChecked: II => {
                      LL("disableLobbySpawn", II)
                    }
                  })
                }), (0, nI.jsx)(dI.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)("input", {
                    type: "number",
                    min: wI.P,
                    max: wI.K,
                    value: null !== (DI = gI.worldOptions.worldBorder) && void 0 !== DI ? DI : "",
                    onChange: II => {
                      const LI = parseInt(II.target.value);
                      LL("worldBorder", isNaN(LI) ? null : LI)
                    }
                  })
                }), (0, nI.jsx)(dI.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)(dI.c, {
                    checked: gI.worldOptions.disableMobs,
                    setChecked: II => {
                      LL("disableMobs", II)
                    }
                  })
                }), (0, nI.jsx)(dI.e, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== QI,
                  children: (0, nI.jsx)(dI.c, {
                    checked: !0 === gI.worldOptions.disableReplays,
                    setChecked: II => {
                      LL("disableReplays", II)
                    }
                  })
                })]
              })]
            }), YI && (0, nI.jsx)(UI.d, {
              callbacks: AL,
              disabled: "Enter" !== QI,
              advancedMode: RI
            })]
          })
        }), (0, nI.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, nI.jsx)(HI.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== QI,
            onClick: () => {
              !async function() {
                if ("Enter" === QI) {
                  iI("Loading"), EI("");
                  try {
                    await TI.e.createCustomLobby(gI), iI("Success")
                  } catch (II) {
                    EI(II.message), console.error(II.message), iI("Enter")
                  }
                }
              }()
            },
            children: ZI("general:create")
          }), YI && (0, nI.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": XL || void 0,
            children: (0, nI.jsx)(dI.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: XL,
              onLabelClick: () => {
                qI(!RI)
              },
              children: (0, nI.jsx)(dI.c, {
                checked: RI,
                setChecked: qI
              })
            })
          }), VI && (0, nI.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: VI
          })]
        })]
      })
    }
  },
  38799: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(6877),
      SI = eI(1336);

    function fI(II) {
      let {
        locked: LI,
        children: eI
      } = II;
      const AI = (0, aI.useRef)(null),
        fI = (0, KI.g)(AI, "y");
      return (0, SI.jsx)("div", {
        ref: AI,
        className: XI()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: fI.before,
          CreateCustomLobbyBodyMoreBelow: fI.after
        }),
        "data-pad-ignore": LI || void 0,
        children: eI
      })
    }
  },
  38787: (II, LI, eI) => {
    eI.d(LI, {
      c: () => TI,
      g: () => vI
    });
    var AI = eI(73),
      XI = eI(1736),
      aI = eI(1438),
      KI = eI(1864),
      SI = eI(6332),
      fI = eI(7815),
      GI = eI(1533),
      uI = eI(1559),
      yI = eI(1336);

    function TI(II) {
      let {
        loading: LI,
        schematics: eI,
        onSchematicPicked: AI,
        selectedSchematicIdList: XI = [],
        disableAutoExport: fI
      } = II;
      const {
        t: GI
      } = (0, aI.C)();
      return (0, yI.jsxs)("div", {
        className: "SchematicList",
        children: [LI && (0, yI.jsx)(KI.e, {}), !LI && 0 === eI.length && (0, yI.jsx)("div", {
          className: "NoSchematicsText",
          children: GI("worldBuilder:noSavedSchematic")
        }), !LI && eI.map((II => (0, yI.jsx)(SI.e, {
          source: {
            type: "schematic",
            schematic: II
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            AI(II)
          },
          isSelected: XI.includes(II.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: II.isAutoExported && fI,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, II.schematicId)))]
      })
    }

    function HI(II) {
      let {
        ownedSchematics: LI,
        currentWorldSchematicId: eI,
        onClose: XI
      } = II;
      const {
        t: KI
      } = (0, aI.C)(), [SI, HI] = (0, AI.useState)(null);
      return (0, yI.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === SI && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(uI.c, {
            role: "heading",
            "aria-level": 1,
            children: KI("worldBuilder:schematicList")
          }), (0, yI.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, yI.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: KI("worldBuilder:clickSchematicForOptions")
            }), (0, yI.jsx)(GI.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, yI.jsx)(TI, {
                loading: !1,
                schematics: LI,
                onSchematicPicked: II => {
                  HI(II)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== SI && (0, yI.jsx)(fI.i, {
          schematic: SI,
          inSourceWorld: SI.schematicId === eI,
          onSchematicUpdate: II => {
            HI(II)
          },
          onClose: () => {
            HI(null), XI()
          }
        })]
      })
    }

    function vI(II) {
      let {
        ownedSchematics: LI,
        currentWorldSchematicId: eI,
        onClose: AI
      } = II;
      XI.NotificationProvider.showCustomPopup({
        body: II => (0, yI.jsx)(HI, {
          ownedSchematics: LI,
          currentWorldSchematicId: eI,
          onClose: II
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: AI,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7784: (II, LI, eI) => {
    eI.d(LI, {
      d: () => TI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(1771),
      KI = eI(1864),
      SI = eI(5083),
      fI = eI(813),
      GI = eI(5043),
      uI = eI(6367),
      yI = eI(1336);

    function TI(II) {
      let {
        game: LI
      } = II;
      const eI = (0, fI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AI = (0, GI.e)(LI, eI),
        TI = (0, SI.c)(AI),
        HI = void 0 !== TI.blurhash;
      return (0, yI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [TI.isLoading && !HI && (0, yI.jsx)(KI.e, {
          loaderType: "Secondary"
        }), !TI.failed && (null !== TI.src || HI) && (0, yI.jsx)("div", {
          className: XI()("SchematicImage", uI.j, {
            SchematicImageFadeIn: TI.fadeIn && !HI
          }),
          style: (0, uI.h)(TI),
          children: (0, yI.jsx)(uI.d, {
            image: TI
          })
        }), TI.failed && (0, yI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, yI.jsx)(aI.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7911: (II, LI, eI) => {
    eI.d(LI, {
      d: () => JI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(7862),
      SI = eI(1864),
      fI = eI(1438),
      GI = eI(5989),
      uI = eI(6135),
      yI = eI(1771),
      TI = eI(5993),
      HI = eI(7917),
      vI = eI(7936),
      cI = eI(1336);

    function JI(II) {
      let {
        folderName: LI,
        onTexturePackUpdated: XI,
        disabled: JI = !1,
        maxFileSizeMb: BI,
        packOwner: hI
      } = II;
      const {
        t: pI
      } = (0, fI.C)(), [zI, dI] = (0, AI.useState)(!1), [CI, wI] = (0, AI.useState)(null), [mI, UI] = (0, AI.useState)(null), sI = (0, AI.useRef)(null);
      async function WI(II) {
        dI(!0);
        try {
          const LI = await (0, GI.j)(II);
          if ("customGame" === hI && (0, uI.i)(LI)) return void wI(pI(uI.c));
          if (void 0 !== BI) {
            const II = JSON.stringify(LI).length / 1048576;
            if (II > BI) return void wI(pI("customTexturePack:packTooBig", {
              size: II.toFixed(1),
              max: BI
            }))
          }
          wI(null), UI(null), XI(LI), sI.current = LI,
            function(II, LI) {
              const AI = II.modelOverrides;
              AI && eI.e(298).then((() => eI(39426))).then((eI => {
                let {
                  packDisplayName: XI,
                  refusedPackModels: aI,
                  packModelSummary: KI
                } = eI;
                const SI = XI(II.metaData);
                LI(KI(SI, aI(SI, AI, !1)))
              })).catch((II => {
                console.error("Checking the texture pack's models failed:", II)
              }))
            }(LI, (II => {
              sI.current === LI && UI(II)
            }))
        } catch (LI) {
          if (LI instanceof TI.d) {
            const II = "customTexturePack:invalidPack" !== LI.translationKey || (0, vI.h)() ? LI.translationKey : "customTexturePack:invalidPackZip";
            wI((0, HI.h)(pI, II, LI.params))
          } else console.error("Couldn't read the texture pack", LI), wI(pI("customTexturePack:errorTitle"))
        } finally {
          dI(!1)
        }
      }
      const {
        getRootProps: FI,
        getInputProps: lI,
        isDragActive: nI,
        open: DI
      } = (0, KI.e)({
        onDrop: WI,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: JI
      });
      return (0, cI.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, cI.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [pI("settingsMenu:customTextureWarning"), ".", (0, cI.jsx)("br", {}), pI("settingsMenu:viewDocumentation"), ":", " ", (0, cI.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), CI && (0, cI.jsxs)("div", {
          className: "CustomTextureError",
          children: [pI("general:error"), ": ", CI]
        }), mI && (0, cI.jsx)("div", {
          className: "CustomTextureError",
          children: mI
        }), (0, cI.jsxs)("div", {
          ...FI({
            className: aI()("CustomTextureFolderUpload", {
              ActiveDrag: nI,
              Disabled: JI
            })
          }),
          children: [(0, cI.jsx)("input", {
            ...lI({
              webkitdirectory: "true"
            })
          }), zI && (0, cI.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, cI.jsx)(SI.e, {})
          }), !zI && !nI && LI && (0, cI.jsxs)(cI.Fragment, {
            children: [(0, cI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, cI.jsx)(yI.d, {
                name: "folder-image"
              })
            }), (0, cI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: LI
            })]
          }), !zI && (nI || !LI) && (0, cI.jsxs)(cI.Fragment, {
            children: [(0, cI.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, cI.jsx)(yI.d, {
                name: "up-from-bracket"
              })
            }), (0, cI.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: pI((0, vI.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !zI && (0, cI.jsx)(vI.e, {
            disabled: JI,
            openFolderPicker: DI,
            onFiles: II => {
              WI(II)
            }
          })]
        })]
      })
    }
  },
  7936: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      h: () => GI
    });
    var AI = eI(73),
      XI = eI(1853),
      aI = eI(1438),
      KI = eI(121),
      SI = eI(5923),
      fI = eI(1336);

    function GI() {
      return !(0, KI.isMobile)()
    }

    function uI(II) {
      let {
        disabled: LI,
        openFolderPicker: eI,
        onFiles: KI
      } = II;
      const {
        t: uI
      } = (0, aI.C)(), yI = (0, AI.useRef)(null);
      return (0, fI.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, fI.jsx)("input", {
          ref: yI,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(II) {
            const LI = Array.from(II.target.files);
            II.target.value = "", KI(LI)
          }
        }), GI() && (0, fI.jsx)(XI.f, {
          disabled: LI,
          onClick: eI,
          children: uI("general:chooseFolder")
        }), (0, fI.jsx)(XI.f, {
          disabled: LI,
          onClick: () => {
            (0, SI.c)(yI.current)
          },
          children: uI("general:chooseZip")
        })]
      })
    }
  },
  7903: (II, LI, eI) => {
    eI.d(LI, {
      b: () => cI,
      d: () => JI
    });
    var AI = eI(5989),
      XI = eI(2973),
      aI = eI(73),
      KI = eI(1309),
      SI = eI.n(KI),
      fI = eI(1533),
      GI = eI(1864),
      uI = eI(5982),
      yI = eI(1736),
      TI = eI(7911),
      HI = eI(7940),
      vI = eI(1336);

    function cI() {
      var II;
      const [, LI] = (0, aI.useReducer)((II => II + 1), 0);

      function eI(II) {
        uI.b.setFromJson(II, "player");
        const eI = uI.b.saveTexturePack(),
          AI = uI.b.toJson();
        eI.then((II => {
          II && (0, HI.d)(AI)
        })), LI()
      }
      async function KI(II) {
        if (uI.b.getId() !== II.metaData.id) {
          if (uI.b.getId() === XI.n.CUSTOM && uI.b.getFromFolderName()) {
            const II = yI.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await II.getResult()) return
          }
          eI(II)
        }
      }
      const SI = AI.b,
        fI = [SI, ...Object.values(XI.n).filter((II => II !== SI))];
      return (0, vI.jsx)(vI.Fragment, {
        children: (0, vI.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, vI.jsx)("div", {
            className: "TexturePackList",
            children: fI.map((II => (0, vI.jsx)(JI, {
              id: II,
              isSelected: II === uI.b.getId(),
              setSelected: KI
            }, II)))
          }), uI.b.getId() === XI.n.CUSTOM && (0, vI.jsx)(TI.d, {
            folderName: null !== (II = uI.b.getFromFolderName()) && void 0 !== II ? II : null,
            onTexturePackUpdated: function(II) {
              eI(II)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function JI(II) {
      let {
        id: LI,
        isSelected: eI,
        setSelected: KI,
        disabled: uI = !1
      } = II;
      const [yI, TI] = (0, aI.useState)(!0), [HI, cI] = (0, aI.useState)(""), [JI, BI] = (0, aI.useState)(""), [hI, pI] = (0, aI.useState)(""), zI = (0, aI.useRef)({});
      return (0, aI.useEffect)((() => {
        (0, AI.f)(LI).then((II => {
          var LI;
          II && (zI.current = II, TI(!1), cI(zI.current.metaData.name), BI(zI.current.metaData.author), pI(null !== (LI = zI.current.metaData.previewImage) && void 0 !== LI ? LI : ""))
        })).catch((II => {
          console.warn(`Failed to fetch texture pack ${LI}`, II)
        }))
      }), [LI]), (0, vI.jsxs)(fI.b, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": uI || void 0,
        className: SI()("TexturePack", {
          Selected: eI,
          Custom: LI === XI.n.CUSTOM,
          Disabled: uI
        }),
        onClick: () => {
          yI || uI || KI(zI.current)
        },
        children: [(0, vI.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: hI ? `url(${hI})` : void 0
          }
        }), yI && (0, vI.jsx)("div", {
          className: "TexturePackName",
          children: (0, vI.jsx)(GI.e, {})
        }), !yI && HI && (0, vI.jsx)("div", {
          className: "TexturePackName",
          children: HI
        }), !yI && JI && (0, vI.jsx)("div", {
          className: "TexturePackAuthor",
          children: JI
        })]
      })
    }
  },
  7917: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      e: () => KI,
      h: () => aI
    });
    var AI = eI(7926);
    const XI = [II => II.strict ? "strict" : "nonStrict", II => II.program];

    function aI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const AI = {};
      for (const XI in eI) AI[XI] = `\0${XI}\0`;
      return II(LI, AI).replace(/\0(\w+)\0/g, ((II, LI) => eI[LI]))
    }

    function KI(II) {
      return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
    }

    function SI(II) {
      const LI = new Map(II.map((II => [fI(II).join("."), II])));
      if (0 === LI.size) return [];
      const eI = uI([...LI.values()]);
      return 0 === eI[0].length ? [] : eI
    }

    function fI(II) {
      return XI.map((LI => LI(II)))
    }
    const GI = XI.map((II => new Set(AI.f.map(II)).size));

    function uI(II) {
      const LI = XI.map((LI => new Set(II.map(LI)))),
        eI = LI.reduce(((II, LI) => II * LI.size), 1),
        AI = LI.every(((II, LI) => 1 === II.size || II.size === GI[LI]));
      if (eI === II.length && AI) return [XI.filter(((II, eI) => 1 === LI[eI].size)).map((LI => LI(II[0])))];
      let aI = null;
      for (let KI = 0; KI < XI.length; KI++) {
        if (1 === LI[KI].size) continue;
        const eI = yI(II, XI[KI]).flatMap(uI);
        (null === aI || eI.length < aI.length) && (aI = eI)
      }
      return aI
    }

    function yI(II, LI) {
      const eI = new Map;
      for (const XI of II) {
        var AI;
        const II = LI(XI);
        eI.set(II, [...null !== (AI = eI.get(II)) && void 0 !== AI ? AI : [], XI])
      }
      return [...eI.values()]
    }
  },
  38790: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      g: () => yI
    });
    var AI = eI(1533),
      XI = (eI(73), eI(1309)),
      aI = eI.n(XI),
      KI = eI(6925),
      SI = eI(435),
      fI = eI(1438),
      GI = eI(1336);

    function uI(II) {
      let {
        value: LI,
        onChange: eI,
        showAll: XI,
        disabled: uI = !1
      } = II;
      const {
        t: yI
      } = (0, fI.C)();
      return (0, GI.jsxs)("div", {
        className: aI()("BloxdForm GamemodeForm", {
          BasicOptions: !XI
        }),
        children: [(0, GI.jsx)("div", {
          className: "SectionTitle",
          children: yI("classic:defaultGamemode")
        }), (0, GI.jsx)(AI.b, {
          level: 2,
          className: "SectionBody",
          children: KI.C.map((II => XI || (0, KI.u)(II) ? (0, GI.jsx)("button", {
            type: "button",
            className: aI()("WorldGamemode", {
              Selected: LI === II
            }),
            disabled: uI,
            onClick: () => {
              eI(II)
            },
            style: {
              "--background-image": `url(${SI.D[II]})`
            },
            children: SI.B[II]
          }, II) : null))
        })]
      })
    }

    function yI(II) {
      let {
        mapTypes: LI,
        value: eI,
        onChange: XI,
        showAll: uI,
        disabled: yI = !1,
        children: TI
      } = II;
      const {
        t: HI
      } = (0, fI.C)();
      return (0, GI.jsxs)("div", {
        className: aI()("BloxdForm MapTypeForm", {
          BasicOptions: !uI
        }),
        children: [(0, GI.jsx)("div", {
          className: "SectionTitle",
          children: HI("customLobby:mapType")
        }), (0, GI.jsx)(AI.b, {
          level: 2,
          className: "SectionBody",
          children: LI.map((II => uI || (0, KI.y)(II) ? (0, GI.jsx)("button", {
            type: "button",
            className: aI()("MapType", {
              Selected: eI === II
            }),
            disabled: yI,
            onClick: () => {
              XI(II)
            },
            style: {
              "--background-image": `url(${SI.n[II]})`
            },
            children: SI.k[II]
          }, II) : null))
        }), TI]
      })
    }
  },
  7926: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI.g,
      f: () => XI,
      i: () => AI.k
    });
    var AI = eI(7931);
    const XI = [!1, !0].flatMap((II => ["terrain", "liquid", "model", "sky"].map((LI => ({
      strict: II,
      program: LI
    })))))
  },
  7944: (II, LI, eI) => {
    function AI(II, LI) {
      return KI(II, LI)
    }

    function XI(II, LI) {
      return KI(aI(II), aI(LI))
    }

    function aI(II) {
      var LI, eI, AI, XI, aI;
      return {
        textureOverrides: null !== (LI = II.textureOverrides) && void 0 !== LI ? LI : {},
        modelOverrides: null !== (eI = II.modelOverrides) && void 0 !== eI ? eI : {},
        skyBoxes: null !== (AI = II.skyBoxes) && void 0 !== AI ? AI : {},
        customCss: null !== (XI = II.customCss) && void 0 !== XI ? XI : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (aI = II.animations) && void 0 !== aI ? aI : {}
      }
    }

    function KI(II, LI) {
      if (II === LI) return !0;
      if ("object" !== typeof II || "object" !== typeof LI || null === II || null === LI || Array.isArray(II) !== Array.isArray(LI)) return !1;
      const eI = II,
        AI = LI,
        XI = Object.keys(eI);
      return XI.length === Object.keys(AI).length && XI.every((II => Object.prototype.hasOwnProperty.call(AI, II) && KI(eI[II], AI[II])))
    }
    eI.d(LI, {
      c: () => XI,
      f: () => AI
    })
  },
  7940: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      e: () => SI
    });
    var AI = eI(2973),
      XI = eI(7944);
    let aI = null;

    function KI(II) {
      aI = {
        pack: II.metaData.id === AI.d ? null : II
      }
    }

    function SI(II) {
      return !(null === aI || !(0, XI.f)(aI.pack, II)) && (aI = null, !0)
    }
  },
  7876: (II, LI, eI) => {
    var AI = eI(7884);

    function XI() {}

    function aI() {}
    aI.resetWarningCache = XI, II.exports = function() {
      function II(II, LI, eI, XI, aI, KI) {
        if (KI !== AI) {
          var SI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw SI.name = "Invariant Violation", SI
        }
      }

      function LI() {
        return II
      }
      II.isRequired = II;
      var eI = {
        array: II,
        bigint: II,
        bool: II,
        func: II,
        number: II,
        object: II,
        string: II,
        symbol: II,
        any: II,
        arrayOf: LI,
        element: II,
        elementType: II,
        instanceOf: LI,
        node: II,
        objectOf: LI,
        oneOf: LI,
        oneOfType: LI,
        shape: LI,
        exact: LI,
        checkPropTypes: aI,
        resetWarningCache: XI
      };
      return eI.PropTypes = eI, eI
    }
  },
  7870: (II, LI, eI) => {
    II.exports = eI(7876)()
  },
  7884: II => {
    II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38784: () => {},
  7931: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      f: () => KI,
      g: () => AI,
      h: () => cI,
      i: () => yI,
      k: () => XI,
      l: () => aI,
      m: () => GI,
      p: () => uI,
      r: () => TI
    });
    const AI = 5;

    function XI(II) {
      return II === AI
    }

    function aI(II) {
      return [...II.features]
    }
    const KI = 262144,
      SI = 256,
      fI = 256;

    function GI(II) {
      if ("object" !== typeof II || null === II || Array.isArray(II)) return "The pack has no files.";
      const LI = [];
      for (const [eI, AI] of Object.entries(II)) {
        if ("string" !== typeof AI) return `${eI} isn't text.`;
        LI.push({
          path: eI,
          source: AI
        })
      }
      return LI.sort(((II, LI) => yI(II.path, LI.path))),
        function(II) {
          if (0 === II.length) return "The pack has no .wgsl files.";
          if (II.length > SI) return `The pack has more than ${SI} .wgsl files.`;
          const LI = new Set;
          for (const {
              path: eI
            }
            of II) {
            const II = HI(eI);
            if (null !== II) return II;
            if (LI.has(eI)) return `The pack has two files at ${eI}.`;
            LI.add(eI)
          }
          return TI(II) > KI ? `The pack's .wgsl files are over ${KI/1024} KB in total.` : null
        }(LI) ?? LI
    }

    function uI(II) {
      const LI = {};
      for (const eI of II) LI[eI.path] = eI.source;
      return LI
    }

    function yI(II, LI) {
      return II < LI ? -1 : II > LI ? 1 : 0
    }

    function TI(II) {
      const LI = new TextEncoder;
      let eI = 0;
      for (const {
          source: AI
        }
        of II) eI += LI.encode(AI).byteLength;
      return eI
    }

    function HI(II) {
      if (!II.toLowerCase().endsWith(".wgsl")) return `${II} isn't a .wgsl file.`;
      if (II.length > fI) return `A file path is over ${fI} characters.`;
      if (II.includes("\\") || /[\u0000-\u001f]/.test(II)) return `${II} isn't a valid file path.`;
      return II.split("/").some((II => "" === II || "." === II || ".." === II)) ? `${II} isn't a valid file path.` : null
    }
    const vI = /^(.*)\[rot\[([1-4])$/;

    function cI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const AI = new Map;
      LI.forEach(((II, LI) => {
        let {
          numAnimStates: eI,
          animStartIdx: XI
        } = II;
        for (let aI = 1; aI < eI; aI++) AI.set(XI + aI - 1, LI)
      }));
      const XI = Object.entries(II),
        aI = new Map;
      for (const [cI, JI] of XI) {
        const II = vI.exec(cI);
        "1" === II?.[2] && aI.set(II[1], JI + 1)
      }
      const KI = II => {
          const LI = vI.exec(II);
          return LI && aI.has(LI[1]) ? {
            root: LI[1],
            rotation: Number(LI[2]) - 1
          } : null
        },
        SI = new Set(XI.map((II => {
          let [LI] = II;
          return KI(LI)?.root ?? LI
        }))),
        fI = (II, eI) => {
          const AI = II.replace(/_?0$/, "");
          return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
        },
        GI = new Map;
      for (const [vI, cI] of XI) GI.set(cI, fI(KI(vI)?.root ?? vI, cI));
      const uI = XI.reduce(((II, LI) => {
          let [, eI] = LI;
          return Math.max(II, eI + 1)
        }), 0),
        yI = Array.from({
          length: uI
        }, ((II, LI) => ({
          id: LI + 1,
          rotation: 0
        }))),
        TI = new Map,
        HI = new Map;
      for (const [vI, cI] of XI) {
        const II = KI(vI),
          LI = AI.get(cI);
        if (void 0 !== LI) {
          const eI = GI.get(LI);
          HI.set(vI, {
            name: vI,
            texture: eI,
            kind: "frame"
          }), II && !HI.has(II.root) && HI.set(II.root, {
            name: II.root,
            texture: eI,
            kind: "frame"
          });
          continue
        }
        const eI = GI.get(cI),
          XI = II?.root ?? vI;
        if (eI !== XI && HI.set(XI, {
            name: XI,
            texture: eI,
            kind: "frame"
          }), II) {
          const LI = aI.get(II.root);
          yI[cI] = {
            id: LI,
            rotation: II.rotation
          }, TI.set(eI, LI), HI.set(vI, {
            name: vI,
            texture: eI,
            kind: "rotation"
          })
        } else TI.set(eI, cI + 1)
      }
      for (const vI of TI.keys()) HI.delete(vI);
      for (const [vI, cI] of eI) {
        const II = TI.get(cI);
        void 0 === II || TI.has(vI) || (TI.set(vI, II), HI.delete(vI))
      }
      return {
        named: [...TI].sort(((II, LI) => {
          let [eI] = II, [AI] = LI;
          return eI < AI ? -1 : eI > AI ? 1 : 0
        })).map((II => {
          let [LI, eI] = II;
          return {
            name: LI,
            id: eI
          }
        })),
        aliases: [...HI.values()],
        layers: yI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);