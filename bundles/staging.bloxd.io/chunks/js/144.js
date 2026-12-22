export const id = 144;
export const ids = [144];
export const modules = {
  38866: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      CreateCustomLobby: () => nF
    });
    var EF = yF(1546),
      VF = (yF(38875), yF(7080)),
      UF = yF(70),
      ZF = yF(2289),
      pF = yF(1302),
      uF = yF.n(pF),
      HF = yF(5245),
      NF = yF(1379),
      rF = yF(1484),
      AF = yF(3086),
      CF = yF(1936),
      JF = yF(38878),
      GF = yF(1469),
      eF = yF(120),
      bF = yF(2001),
      vF = yF(15),
      QF = yF(1938),
      MF = yF(698),
      wF = yF(7924),
      aF = yF(126),
      RF = yF(727),
      qF = yF(419),
      gF = yF(7935),
      fF = yF(1824),
      tF = yF(38884),
      XF = yF(38886),
      kF = yF(1583),
      PF = yF(1343);

    function nF(FF) {
      var LF, yF, pF, nF;
      let {
        gameNameWithVariation: IF,
        close: DF,
        initialDefaultGamemode: WF
      } = FF;
      const {
        t: KF
      } = (0, GF.H)(), cF = (0, bF.useNavigatePreserveSearch)(), [mF, hF] = (0, UF.useState)("Enter"), [zF, BF] = (0, UF.useState)(""), oF = UF.useRef(null), sF = null === (LF = aF.b[IF]) || void 0 === LF ? void 0 : LF.showWorldsInsteadOfCustomLobbies, SF = sF ? 1 : null === (yF = aF.b[IF]) || void 0 === yF ? void 0 : yF.customLobbyCustomSchematicLimit, [lF, OF] = (0, UF.useState)(!sF);
      WF || (WF = "classic_creative" === IF || "classic_creativeFlat" === IF ? "creative" : "classic" === IF ? "peaceful" : "survival");
      const jF = {
        baseOptions: {
          gameNameWithVariation: sF ? "classic" : IF,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === IF ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      sF && (jF.worldOptions = {
        defaultGamemode: WF,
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
      const [YF, xF] = (0, UF.useState)(jF), [TF, iF] = (0, UF.useState)(null);

      function dF(FF, LF) {
        xF({
          ...YF,
          baseOptions: {
            ...YF.baseOptions,
            [FF]: LF
          }
        })
      }

      function FL(FF, LF) {
        xF({
          ...YF,
          listedOptions: {
            ...YF.listedOptions,
            [FF]: LF
          }
        })
      }

      function LL(FF, LF) {
        xF({
          ...YF,
          worldOptions: {
            ...YF.worldOptions,
            [FF]: LF
          }
        })
      }

      function yL(FF) {
        xF({
          ...YF,
          mapOptions: {
            ...YF.mapOptions,
            ...FF
          }
        })
      }(0, UF.useEffect)((() => {
        AF.e.getNewStarterName().then((FF => {
          xF((LF => "" !== LF.baseOptions.name ? LF : {
            ...LF,
            baseOptions: {
              ...LF.baseOptions,
              name: FF
            }
          }))
        })).catch((FF => {
          console.error("Error getting new starter name:", FF)
        }))
      }), []), (0, UF.useEffect)((() => {
        "customSchematic" === YF.mapOptions.mapType && null === TF && (0, NF.postJsonWithMetricsCookiesAndJsonResponse)(`${rF.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((FF => {
          iF(FF)
        }))
      }), [YF.mapOptions.mapType, TF]);
      const EL = {
          tpRequests: {
            isEnabled: () => !YF.worldOptions.disableTpRequests,
            Xk: FF => {
              LL("disableTpRequests", !FF)
            }
          },
          spawnProtection: {
            isEnabled: () => YF.worldOptions.spawnProtection,
            Xk: FF => {
              LL("spawnProtection", FF)
            }
          },
          spawnReset: {
            isEnabled: () => YF.worldOptions.enableSpawnReset,
            Xk: FF => {
              LL("enableSpawnReset", FF)
            }
          },
          smpMarketplace: {
            isEnabled: () => YF.worldOptions.enableSmpMarketplace,
            Xk: FF => {
              LL("enableSmpMarketplace", FF)
            }
          },
          survivalGuns: {
            isEnabled: () => YF.worldOptions.enableSurvivalGuns,
            Xk: FF => {
              LL("enableSurvivalGuns", FF)
            }
          },
          fallDamage: {
            isEnabled: () => !YF.worldOptions.disableFallDamage,
            Xk: FF => {
              LL("disableFallDamage", !FF)
            }
          },
          dayNight: {
            isEnabled: () => YF.worldOptions.enableDayNight,
            Xk: FF => {
              LL("enableDayNight", FF)
            }
          }
        },
        VL = "Enter" !== mF,
        UL = (0, PF.jsx)(wF.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== mF,
          children: (0, PF.jsx)(ZF.e, {
            domRef: oF,
            onValueChange: (FF, LF) => {
              const yF = (0, qF.X)(FF);
              dF("name", yF), oF.current.value = yF
            },
            maxLength: qF.A,
            defaultValue: YF.baseOptions.name
          })
        });
      return (0, PF.jsxs)("div", {
        className: uF()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === mF,
          AdvancedMode: lF
        }),
        children: [(0, PF.jsx)(kF.e, {
          children: KF(sF ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === mF && (0, PF.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, PF.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, PF.jsx)(fF.b, {
              name: "check"
            }), (0, PF.jsx)(QF.b, {})]
          }), (0, PF.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, PF.jsx)(CF.i, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, vF.h)("worldCreation"), cF((0, eF.e)(IF, YF.baseOptions.name))
              },
              children: KF("homePage:joinLobbyName", {
                lobbyName: YF.baseOptions.name
              })
            })
          })]
        }), (0, PF.jsx)(XF.e, {
          locked: VL,
          children: (0, PF.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!lF && UL, lF && (0, PF.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, PF.jsx)("div", {
                className: "SectionTitle",
                children: KF("customLobby:generalOptions")
              }), (0, PF.jsxs)(EF.d, {
                level: 2,
                className: "SectionBody",
                children: [UL, (0, PF.jsx)(wF.g, {
                  label: "customLobby:visibility",
                  circleInfoText: KF("customLobby:visibilityDescription"),
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)(HF.b, {
                    options: VF.p.map((FF => ({
                      value: FF,
                      label: VF.f[FF]
                    }))),
                    value: YF.baseOptions.visibility,
                    onChange: FF => {
                      dF("visibility", FF.value)
                    }
                  })
                })]
              })]
            }), sF && (0, PF.jsx)(tF.b, {
              value: YF.worldOptions.defaultGamemode,
              onChange: FF => {
                LL("defaultGamemode", FF)
              },
              showAll: lF,
              disabled: VL
            }), (sF || !(0, MF.J)(SF) && SF > 0) && (0, PF.jsx)(tF.d, {
              mapTypes: sF ? VF.E : VF.m,
              value: YF.mapOptions.mapType,
              onChange: FF => {
                const LF = {
                  mapType: FF
                };
                "customSchematic" !== FF && (LF.schematicIdList = []), yL(LF)
              },
              showAll: lF,
              disabled: VL,
              children: "customSchematic" === YF.mapOptions.mapType && (0, PF.jsxs)(PF.Fragment, {
                children: [(0, PF.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [sF && KF("customLobby:selectWorldSchematic"), !sF && KF("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: SF
                  })]
                }), (0, PF.jsx)("div", {
                  className: uF()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== mF
                  }),
                  children: (0, PF.jsx)(JF.d, {
                    loading: null === TF,
                    schematics: null !== TF && void 0 !== TF ? TF : [],
                    onSchematicPicked: function(FF) {
                      const LF = YF.mapOptions.schematicIdList;
                      if (LF.includes(FF.schematicId)) yL({
                        schematicIdList: LF.filter((LF => LF !== FF.schematicId))
                      });
                      else {
                        if (SF && YF.mapOptions.schematicIdList.length >= SF) return;
                        yL({
                          schematicIdList: [...YF.mapOptions.schematicIdList, FF.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: YF.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), lF && (0, PF.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, PF.jsx)("div", {
                className: "SectionTitle",
                children: KF("customLobby:listedOptions")
              }), (0, PF.jsxs)(EF.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, PF.jsx)(wF.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)(ZF.e, {
                    onValueChange: (FF, LF) => {
                      FL("description", FF)
                    },
                    maxLength: 100,
                    defaultValue: YF.listedOptions.description
                  })
                }), (0, PF.jsx)(wF.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)(EF.d, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, PF.jsx)("input", {
                      type: "color",
                      value: YF.listedOptions.color,
                      onChange: FF => {
                        FL("color", FF.target.value)
                      }
                    })
                  })
                }), (0, PF.jsx)(wF.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)(ZF.e, {
                    onValueChange: (FF, LF) => {
                      FL("emojis", FF)
                    },
                    maxLength: 6,
                    defaultValue: YF.listedOptions.emojis
                  })
                })]
              })]
            }), lF && sF && (0, PF.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, PF.jsx)("div", {
                className: "SectionTitle",
                children: KF("customLobby:advancedOptions")
              }), (0, PF.jsxs)(EF.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, PF.jsx)(wF.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)(ZF.e, {
                    onValueChange: (FF, LF) => {
                      LL("worldGenSeed", FF)
                    },
                    maxLength: qF.A
                  })
                }), (0, PF.jsx)(wF.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)(wF.e, {
                    checked: YF.worldOptions.disableProtectors,
                    setChecked: FF => {
                      LL("disableProtectors", FF)
                    }
                  })
                }), (0, PF.jsx)(wF.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)(wF.e, {
                    checked: YF.worldOptions.disableTribeCreation,
                    setChecked: FF => {
                      LL("disableTribeCreation", FF)
                    }
                  })
                }), (0, PF.jsx)(wF.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)("input", {
                    type: "number",
                    max: RF.J,
                    value: null !== (pF = YF.worldOptions.voidDeathHeight) && void 0 !== pF ? pF : "",
                    onChange: FF => {
                      const LF = parseInt(FF.target.value);
                      LL("voidDeathHeight", isNaN(LF) ? null : LF)
                    }
                  })
                }), (0, PF.jsx)(wF.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)(wF.e, {
                    checked: YF.worldOptions.disableLobbySpawn,
                    setChecked: FF => {
                      LL("disableLobbySpawn", FF)
                    }
                  })
                }), (0, PF.jsx)(wF.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)("input", {
                    type: "number",
                    min: RF.R,
                    max: RF.N,
                    value: null !== (nF = YF.worldOptions.worldBorder) && void 0 !== nF ? nF : "",
                    onChange: FF => {
                      const LF = parseInt(FF.target.value);
                      LL("worldBorder", isNaN(LF) ? null : LF)
                    }
                  })
                }), (0, PF.jsx)(wF.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)(wF.e, {
                    checked: YF.worldOptions.disableMobs,
                    setChecked: FF => {
                      LL("disableMobs", FF)
                    }
                  })
                }), (0, PF.jsx)(wF.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== mF,
                  children: (0, PF.jsx)(wF.e, {
                    checked: !0 === YF.worldOptions.disableReplays,
                    setChecked: FF => {
                      LL("disableReplays", FF)
                    }
                  })
                })]
              })]
            }), sF && (0, PF.jsx)(gF.e, {
              callbacks: EL,
              disabled: "Enter" !== mF,
              advancedMode: lF
            })]
          })
        }), (0, PF.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, PF.jsx)(CF.i, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== mF,
            onClick: () => {
              !async function() {
                if ("Enter" === mF) {
                  hF("Loading"), BF("");
                  try {
                    await AF.e.createCustomLobby(YF), hF("Success")
                  } catch (FF) {
                    BF(FF.message), console.error(FF.message), hF("Enter")
                  }
                }
              }()
            },
            children: KF("general:create")
          }), sF && (0, PF.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": VL || void 0,
            children: (0, PF.jsx)(wF.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: VL,
              onLabelClick: () => {
                OF(!lF)
              },
              children: (0, PF.jsx)(wF.e, {
                checked: lF,
                setChecked: OF
              })
            })
          }), zF && (0, PF.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: zF
          })]
        })]
      })
    }
  },
  38886: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(7046),
      pF = yF(1343);

    function uF(FF) {
      let {
        locked: LF,
        children: yF
      } = FF;
      const EF = (0, UF.useRef)(null),
        uF = (0, ZF.d)(EF, "y");
      return (0, pF.jsx)("div", {
        ref: EF,
        className: VF()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: uF.before,
          CreateCustomLobbyBodyMoreBelow: uF.after
        }),
        "data-pad-ignore": LF || void 0,
        children: yF
      })
    }
  },
  38878: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => AF,
      g: () => JF
    });
    var EF = yF(70),
      VF = yF(1789),
      UF = yF(1469),
      ZF = yF(1945),
      pF = yF(6469),
      uF = yF(7908),
      HF = yF(1546),
      NF = yF(1583),
      rF = yF(1343);

    function AF(FF) {
      let {
        loading: LF,
        schematics: yF,
        onSchematicPicked: EF,
        selectedSchematicIdList: VF = [],
        disableAutoExport: uF
      } = FF;
      const {
        t: HF
      } = (0, UF.H)();
      return (0, rF.jsxs)("div", {
        className: "SchematicList",
        children: [LF && (0, rF.jsx)(ZF.c, {}), !LF && 0 === yF.length && (0, rF.jsx)("div", {
          className: "NoSchematicsText",
          children: HF("worldBuilder:noSavedSchematic")
        }), !LF && yF.map((FF => (0, rF.jsx)(pF.g, {
          source: {
            type: "schematic",
            schematic: FF
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            EF(FF)
          },
          isSelected: VF.includes(FF.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: FF.isAutoExported && uF,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, FF.schematicId)))]
      })
    }

    function CF(FF) {
      let {
        ownedSchematics: LF,
        currentWorldSchematicId: yF,
        onClose: VF
      } = FF;
      const {
        t: ZF
      } = (0, UF.H)(), [pF, CF] = (0, EF.useState)(null);
      return (0, rF.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === pF && (0, rF.jsxs)(rF.Fragment, {
          children: [(0, rF.jsx)(NF.e, {
            role: "heading",
            "aria-level": 1,
            children: ZF("worldBuilder:schematicList")
          }), (0, rF.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, rF.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: ZF("worldBuilder:clickSchematicForOptions")
            }), (0, rF.jsx)(HF.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, rF.jsx)(AF, {
                loading: !1,
                schematics: LF,
                onSchematicPicked: FF => {
                  CF(FF)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== pF && (0, rF.jsx)(uF.h, {
          schematic: pF,
          inSourceWorld: pF.schematicId === yF,
          onSchematicUpdate: FF => {
            CF(FF)
          },
          onClose: () => {
            CF(null), VF()
          }
        })]
      })
    }

    function JF(FF) {
      let {
        ownedSchematics: LF,
        currentWorldSchematicId: yF,
        onClose: EF
      } = FF;
      VF.NotificationProvider.showCustomPopup({
        body: FF => (0, rF.jsx)(CF, {
          ownedSchematics: LF,
          currentWorldSchematicId: yF,
          onClose: FF
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: EF,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7892: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1824),
      ZF = yF(1945),
      pF = yF(5181),
      uF = yF(784),
      HF = yF(5126),
      NF = yF(6500),
      rF = yF(1343);

    function AF(FF) {
      let {
        game: LF
      } = FF;
      const yF = (0, uF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        EF = (0, HF.e)(LF, yF),
        AF = (0, pF.e)(EF),
        CF = void 0 !== AF.blurhash;
      return (0, rF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AF.isLoading && !CF && (0, rF.jsx)(ZF.c, {
          loaderType: "Secondary"
        }), !AF.failed && (null !== AF.src || CF) && (0, rF.jsx)("div", {
          className: VF()("SchematicImage", NF.g, {
            SchematicImageFadeIn: AF.fadeIn && !CF
          }),
          style: (0, NF.e)(AF),
          children: (0, rF.jsx)(NF.d, {
            image: AF
          })
        }), AF.failed && (0, rF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, rF.jsx)(UF.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7997: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => eF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(7965),
      pF = yF(1945),
      uF = yF(1469),
      HF = yF(6153),
      NF = yF(6296),
      rF = yF(1824),
      AF = yF(6156),
      CF = yF(8006),
      JF = yF(8028),
      GF = yF(1343);

    function eF(FF) {
      let {
        folderName: LF,
        onTexturePackUpdated: VF,
        disabled: eF = !1,
        maxFileSizeMb: bF,
        packOwner: vF
      } = FF;
      const {
        t: QF
      } = (0, uF.H)(), [MF, wF] = (0, EF.useState)(!1), [aF, RF] = (0, EF.useState)(null), [qF, gF] = (0, EF.useState)(null), fF = (0, EF.useRef)(null);
      async function tF(FF) {
        wF(!0);
        try {
          const LF = await (0, HF.q)(FF);
          if ("customGame" === vF && (0, NF.o)(LF)) return void RF(QF(NF.e));
          if (void 0 !== bF) {
            const FF = JSON.stringify(LF).length / 1048576;
            if (FF > bF) return void RF(QF("customTexturePack:packTooBig", {
              size: FF.toFixed(1),
              max: bF
            }))
          }
          RF(null), gF(null), VF(LF), fF.current = LF,
            function(FF, LF) {
              const EF = FF.modelOverrides;
              EF && yF.e(298).then((() => yF(39548))).then((yF => {
                let {
                  packDisplayName: VF,
                  refusedPackModels: UF,
                  packModelSummary: ZF
                } = yF;
                const pF = VF(FF.metaData);
                LF(ZF(pF, UF(pF, EF, !1)))
              })).catch((FF => {
                console.error("Checking the texture pack's models failed:", FF)
              }))
            }(LF, (FF => {
              fF.current === LF && gF(FF)
            }))
        } catch (LF) {
          if (LF instanceof AF.c) {
            const FF = "customTexturePack:invalidPack" !== LF.translationKey || (0, JF.c)() ? LF.translationKey : "customTexturePack:invalidPackZip";
            RF((0, CF.j)(QF, FF, LF.params))
          } else console.error("Couldn't read the texture pack", LF), RF(QF("customTexturePack:errorTitle"))
        } finally {
          wF(!1)
        }
      }
      const {
        getRootProps: XF,
        getInputProps: kF,
        isDragActive: PF,
        open: nF
      } = (0, ZF.d)({
        onDrop: tF,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eF
      });
      return (0, GF.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, GF.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [QF("settingsMenu:customTextureWarning"), ".", (0, GF.jsx)("br", {}), QF("settingsMenu:viewDocumentation"), ":", " ", (0, GF.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), aF && (0, GF.jsxs)("div", {
          className: "CustomTextureError",
          children: [QF("general:error"), ": ", aF]
        }), qF && (0, GF.jsx)("div", {
          className: "CustomTextureError",
          children: qF
        }), (0, GF.jsxs)("div", {
          ...XF({
            className: UF()("CustomTextureFolderUpload", {
              ActiveDrag: PF,
              Disabled: eF
            })
          }),
          children: [(0, GF.jsx)("input", {
            ...kF({
              webkitdirectory: "true"
            })
          }), MF && (0, GF.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, GF.jsx)(pF.c, {})
          }), !MF && !PF && LF && (0, GF.jsxs)(GF.Fragment, {
            children: [(0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, GF.jsx)(rF.b, {
                name: "folder-image"
              })
            }), (0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: LF
            })]
          }), !MF && (PF || !LF) && (0, GF.jsxs)(GF.Fragment, {
            children: [(0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, GF.jsx)(rF.b, {
                name: "up-from-bracket"
              })
            }), (0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: QF((0, JF.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !MF && (0, GF.jsx)(JF.b, {
            disabled: eF,
            openFolderPicker: nF,
            onFiles: FF => {
              tF(FF)
            }
          })]
        })]
      })
    }
  },
  8028: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      c: () => HF
    });
    var EF = yF(70),
      VF = yF(1936),
      UF = yF(1469),
      ZF = yF(104),
      pF = yF(6084),
      uF = yF(1343);

    function HF() {
      return !(0, ZF.isMobile)()
    }

    function NF(FF) {
      let {
        disabled: LF,
        openFolderPicker: yF,
        onFiles: ZF
      } = FF;
      const {
        t: NF
      } = (0, UF.H)(), rF = (0, EF.useRef)(null);
      return (0, uF.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, uF.jsx)("input", {
          ref: rF,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(FF) {
            const LF = Array.from(FF.target.files);
            FF.target.value = "", ZF(LF)
          }
        }), HF() && (0, uF.jsx)(VF.d, {
          disabled: LF,
          onClick: yF,
          children: NF("general:chooseFolder")
        }), (0, uF.jsx)(VF.d, {
          disabled: LF,
          onClick: () => {
            (0, pF.h)(rF.current)
          },
          children: NF("general:chooseZip")
        })]
      })
    }
  },
  7995: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => GF,
      i: () => eF
    });
    var EF = yF(6153),
      VF = yF(3029),
      UF = yF(70),
      ZF = yF(1302),
      pF = yF.n(ZF),
      uF = yF(1546),
      HF = yF(1945),
      NF = yF(6148),
      rF = yF(1789),
      AF = yF(7997),
      CF = yF(8032),
      JF = yF(1343);

    function GF() {
      var FF;
      const [, LF] = (0, UF.useReducer)((FF => FF + 1), 0);

      function yF(FF) {
        NF.d.setFromJson(FF, "player");
        const yF = NF.d.saveTexturePack(),
          EF = NF.d.toJson();
        yF.then((FF => {
          FF && (0, CF.d)(EF)
        })), LF()
      }
      async function ZF(FF) {
        if (NF.d.getId() !== FF.metaData.id) {
          if (NF.d.getId() === VF.n.CUSTOM && NF.d.getFromFolderName()) {
            const FF = rF.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await FF.getResult()) return
          }
          yF(FF)
        }
      }
      const pF = EF.d,
        uF = [pF, ...Object.values(VF.n).filter((FF => FF !== pF))];
      return (0, JF.jsx)(JF.Fragment, {
        children: (0, JF.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, JF.jsx)("div", {
            className: "TexturePackList",
            children: uF.map((FF => (0, JF.jsx)(eF, {
              id: FF,
              isSelected: FF === NF.d.getId(),
              setSelected: ZF
            }, FF)))
          }), NF.d.getId() === VF.n.CUSTOM && (0, JF.jsx)(AF.d, {
            folderName: null !== (FF = NF.d.getFromFolderName()) && void 0 !== FF ? FF : null,
            onTexturePackUpdated: function(FF) {
              yF(FF)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function eF(FF) {
      let {
        id: LF,
        isSelected: yF,
        setSelected: ZF,
        disabled: NF = !1
      } = FF;
      const [rF, AF] = (0, UF.useState)(!0), [CF, GF] = (0, UF.useState)(""), [eF, bF] = (0, UF.useState)(""), [vF, QF] = (0, UF.useState)(""), MF = (0, UF.useRef)({});
      return (0, UF.useEffect)((() => {
        (0, EF.p)(LF).then((FF => {
          var LF;
          FF && (MF.current = FF, AF(!1), GF(MF.current.metaData.name), bF(MF.current.metaData.author), QF(null !== (LF = MF.current.metaData.previewImage) && void 0 !== LF ? LF : ""))
        })).catch((FF => {
          console.warn(`Failed to fetch texture pack ${LF}`, FF)
        }))
      }), [LF]), (0, JF.jsxs)(uF.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": NF || void 0,
        className: pF()("TexturePack", {
          Selected: yF,
          Custom: LF === VF.n.CUSTOM,
          Disabled: NF
        }),
        onClick: () => {
          rF || NF || ZF(MF.current)
        },
        children: [(0, JF.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: vF ? `url(${vF})` : void 0
          }
        }), rF && (0, JF.jsx)("div", {
          className: "TexturePackName",
          children: (0, JF.jsx)(HF.c, {})
        }), !rF && CF && (0, JF.jsx)("div", {
          className: "TexturePackName",
          children: CF
        }), !rF && eF && (0, JF.jsx)("div", {
          className: "TexturePackAuthor",
          children: eF
        })]
      })
    }
  },
  8006: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => ZF,
      j: () => UF
    });
    var EF = yF(8013);
    const VF = [FF => FF.strict ? "strict" : "nonStrict", FF => FF.program];

    function UF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EF = {};
      for (const VF in yF) EF[VF] = `\0${VF}\0`;
      return FF(LF, EF).replace(/\0(\w+)\0/g, ((FF, LF) => yF[LF]))
    }

    function ZF(FF) {
      return null === FF.file ? null : FF.line > 0 ? `${FF.file}:${FF.line}` : FF.file
    }

    function pF(FF) {
      const LF = new Map(FF.map((FF => [uF(FF).join("."), FF])));
      if (0 === LF.size) return [];
      const yF = NF([...LF.values()]);
      return 0 === yF[0].length ? [] : yF
    }

    function uF(FF) {
      return VF.map((LF => LF(FF)))
    }
    const HF = VF.map((FF => new Set(EF.i.map(FF)).size));

    function NF(FF) {
      const LF = VF.map((LF => new Set(FF.map(LF)))),
        yF = LF.reduce(((FF, LF) => FF * LF.size), 1),
        EF = LF.every(((FF, LF) => 1 === FF.size || FF.size === HF[LF]));
      if (yF === FF.length && EF) return [VF.filter(((FF, yF) => 1 === LF[yF].size)).map((LF => LF(FF[0])))];
      let UF = null;
      for (let ZF = 0; ZF < VF.length; ZF++) {
        if (1 === LF[ZF].size) continue;
        const yF = rF(FF, VF[ZF]).flatMap(NF);
        (null === UF || yF.length < UF.length) && (UF = yF)
      }
      return UF
    }

    function rF(FF, LF) {
      const yF = new Map;
      for (const VF of FF) {
        var EF;
        const FF = LF(VF);
        yF.set(FF, [...null !== (EF = yF.get(FF)) && void 0 !== EF ? EF : [], VF])
      }
      return [...yF.values()]
    }
  },
  38884: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      d: () => rF
    });
    var EF = yF(1546),
      VF = (yF(70), yF(1302)),
      UF = yF.n(VF),
      ZF = yF(7080),
      pF = yF(430),
      uF = yF(1469),
      HF = yF(1343);

    function NF(FF) {
      let {
        value: LF,
        onChange: yF,
        showAll: VF,
        disabled: NF = !1
      } = FF;
      const {
        t: rF
      } = (0, uF.H)();
      return (0, HF.jsxs)("div", {
        className: UF()("BloxdForm GamemodeForm", {
          BasicOptions: !VF
        }),
        children: [(0, HF.jsx)("div", {
          className: "SectionTitle",
          children: rF("classic:defaultGamemode")
        }), (0, HF.jsx)(EF.d, {
          level: 2,
          className: "SectionBody",
          children: ZF.D.map((FF => VF || (0, ZF.u)(FF) ? (0, HF.jsx)("button", {
            type: "button",
            className: UF()("WorldGamemode", {
              Selected: LF === FF
            }),
            disabled: NF,
            onClick: () => {
              yF(FF)
            },
            style: {
              "--background-image": `url(${pF.z[FF]})`
            },
            children: pF.w[FF]
          }, FF) : null))
        })]
      })
    }

    function rF(FF) {
      let {
        mapTypes: LF,
        value: yF,
        onChange: VF,
        showAll: NF,
        disabled: rF = !1,
        children: AF
      } = FF;
      const {
        t: CF
      } = (0, uF.H)();
      return (0, HF.jsxs)("div", {
        className: UF()("BloxdForm MapTypeForm", {
          BasicOptions: !NF
        }),
        children: [(0, HF.jsx)("div", {
          className: "SectionTitle",
          children: CF("customLobby:mapType")
        }), (0, HF.jsx)(EF.d, {
          level: 2,
          className: "SectionBody",
          children: LF.map((FF => NF || (0, ZF.x)(FF) ? (0, HF.jsx)("button", {
            type: "button",
            className: UF()("MapType", {
              Selected: yF === FF
            }),
            disabled: rF,
            onClick: () => {
              VF(FF)
            },
            style: {
              "--background-image": `url(${pF.i[FF]})`
            },
            children: pF.g[FF]
          }, FF) : null))
        }), AF]
      })
    }
  },
  8013: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF.j,
      i: () => VF,
      m: () => EF.r
    });
    var EF = yF(8022);
    const VF = [!1, !0].flatMap((FF => ["terrain", "liquid", "model", "sky"].map((LF => ({
      strict: FF,
      program: LF
    })))))
  },
  8041: (FF, LF, yF) => {
    function EF(FF, LF) {
      return ZF(FF, LF)
    }

    function VF(FF, LF) {
      return ZF(UF(FF), UF(LF))
    }

    function UF(FF) {
      var LF, yF, EF, VF, UF;
      return {
        textureOverrides: null !== (LF = FF.textureOverrides) && void 0 !== LF ? LF : {},
        modelOverrides: null !== (yF = FF.modelOverrides) && void 0 !== yF ? yF : {},
        skyBoxes: null !== (EF = FF.skyBoxes) && void 0 !== EF ? EF : {},
        customCss: null !== (VF = FF.customCss) && void 0 !== VF ? VF : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (UF = FF.animations) && void 0 !== UF ? UF : {}
      }
    }

    function ZF(FF, LF) {
      if (FF === LF) return !0;
      if ("object" !== typeof FF || "object" !== typeof LF || null === FF || null === LF || Array.isArray(FF) !== Array.isArray(LF)) return !1;
      const yF = FF,
        EF = LF,
        VF = Object.keys(yF);
      return VF.length === Object.keys(EF).length && VF.every((FF => Object.prototype.hasOwnProperty.call(EF, FF) && ZF(yF[FF], EF[FF])))
    }
    yF.d(LF, {
      b: () => VF,
      d: () => EF
    })
  },
  8032: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      f: () => pF
    });
    var EF = yF(3029),
      VF = yF(8041);
    let UF = null;

    function ZF(FF) {
      UF = {
        pack: FF.metaData.id === EF.e ? null : FF
      }
    }

    function pF(FF) {
      return !(null === UF || !(0, VF.d)(UF.pack, FF)) && (UF = null, !0)
    }
  },
  7977: (FF, LF, yF) => {
    var EF = yF(7985);

    function VF() {}

    function UF() {}
    UF.resetWarningCache = VF, FF.exports = function() {
      function FF(FF, LF, yF, VF, UF, ZF) {
        if (ZF !== EF) {
          var pF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw pF.name = "Invariant Violation", pF
        }
      }

      function LF() {
        return FF
      }
      FF.isRequired = FF;
      var yF = {
        array: FF,
        bigint: FF,
        bool: FF,
        func: FF,
        number: FF,
        object: FF,
        string: FF,
        symbol: FF,
        any: FF,
        arrayOf: LF,
        element: FF,
        elementType: FF,
        instanceOf: LF,
        node: FF,
        objectOf: LF,
        oneOf: LF,
        oneOfType: LF,
        shape: LF,
        exact: LF,
        checkPropTypes: UF,
        resetWarningCache: VF
      };
      return yF.PropTypes = yF, yF
    }
  },
  7971: (FF, LF, yF) => {
    FF.exports = yF(7977)()
  },
  7985: FF => {
    FF.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38875: () => {},
  8022: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => AF,
      e: () => pF,
      f: () => ZF,
      j: () => EF,
      m: () => GF,
      o: () => rF,
      r: () => VF,
      u: () => UF,
      v: () => HF,
      x: () => NF
    });
    const EF = 5;

    function VF(FF) {
      return FF === EF
    }

    function UF(FF) {
      return [...FF.features]
    }
    const ZF = 262144,
      pF = 256,
      uF = 256;

    function HF(FF) {
      if ("object" !== typeof FF || null === FF || Array.isArray(FF)) return "The pack has no files.";
      const LF = [];
      for (const [yF, EF] of Object.entries(FF)) {
        if ("string" !== typeof EF) return `${yF} isn't text.`;
        LF.push({
          path: yF,
          source: EF
        })
      }
      return LF.sort(((FF, LF) => rF(FF.path, LF.path))),
        function(FF) {
          if (0 === FF.length) return "The pack has no .wgsl files.";
          if (FF.length > pF) return `The pack has more than ${pF} .wgsl files.`;
          const LF = new Set;
          for (const {
              path: yF
            }
            of FF) {
            const FF = CF(yF);
            if (null !== FF) return FF;
            if (LF.has(yF)) return `The pack has two files at ${yF}.`;
            LF.add(yF)
          }
          return AF(FF) > ZF ? `The pack's .wgsl files are over ${ZF/1024} KB in total.` : null
        }(LF) ?? LF
    }

    function NF(FF) {
      const LF = {};
      for (const yF of FF) LF[yF.path] = yF.source;
      return LF
    }

    function rF(FF, LF) {
      return FF < LF ? -1 : FF > LF ? 1 : 0
    }

    function AF(FF) {
      const LF = new TextEncoder;
      let yF = 0;
      for (const {
          source: EF
        }
        of FF) yF += LF.encode(EF).byteLength;
      return yF
    }

    function CF(FF) {
      if (!FF.toLowerCase().endsWith(".wgsl")) return `${FF} isn't a .wgsl file.`;
      if (FF.length > uF) return `A file path is over ${uF} characters.`;
      if (FF.includes("\\") || /[\u0000-\u001f]/.test(FF)) return `${FF} isn't a valid file path.`;
      return FF.split("/").some((FF => "" === FF || "." === FF || ".." === FF)) ? `${FF} isn't a valid file path.` : null
    }
    const JF = /^(.*)\[rot\[([1-4])$/;

    function GF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const EF = new Map;
      LF.forEach(((FF, LF) => {
        let {
          numAnimStates: yF,
          animStartIdx: VF
        } = FF;
        for (let UF = 1; UF < yF; UF++) EF.set(VF + UF - 1, LF)
      }));
      const VF = Object.entries(FF),
        UF = new Map;
      for (const [GF, eF] of VF) {
        const FF = JF.exec(GF);
        "1" === FF?.[2] && UF.set(FF[1], eF + 1)
      }
      const ZF = FF => {
          const LF = JF.exec(FF);
          return LF && UF.has(LF[1]) ? {
            root: LF[1],
            rotation: Number(LF[2]) - 1
          } : null
        },
        pF = new Set(VF.map((FF => {
          let [LF] = FF;
          return ZF(LF)?.root ?? LF
        }))),
        uF = (FF, yF) => {
          const EF = FF.replace(/_?0$/, "");
          return (LF[yF]?.numAnimStates ?? 0) > 1 && !pF.has(EF) ? EF : FF
        },
        HF = new Map;
      for (const [JF, GF] of VF) HF.set(GF, uF(ZF(JF)?.root ?? JF, GF));
      const NF = VF.reduce(((FF, LF) => {
          let [, yF] = LF;
          return Math.max(FF, yF + 1)
        }), 0),
        rF = Array.from({
          length: NF
        }, ((FF, LF) => ({
          id: LF + 1,
          rotation: 0
        }))),
        AF = new Map,
        CF = new Map;
      for (const [JF, GF] of VF) {
        const FF = ZF(JF),
          LF = EF.get(GF);
        if (void 0 !== LF) {
          const yF = HF.get(LF);
          CF.set(JF, {
            name: JF,
            texture: yF,
            kind: "frame"
          }), FF && !CF.has(FF.root) && CF.set(FF.root, {
            name: FF.root,
            texture: yF,
            kind: "frame"
          });
          continue
        }
        const yF = HF.get(GF),
          VF = FF?.root ?? JF;
        if (yF !== VF && CF.set(VF, {
            name: VF,
            texture: yF,
            kind: "frame"
          }), FF) {
          const LF = UF.get(FF.root);
          rF[GF] = {
            id: LF,
            rotation: FF.rotation
          }, AF.set(yF, LF), CF.set(JF, {
            name: JF,
            texture: yF,
            kind: "rotation"
          })
        } else AF.set(yF, GF + 1)
      }
      for (const JF of AF.keys()) CF.delete(JF);
      for (const [JF, GF] of yF) {
        const FF = AF.get(GF);
        void 0 === FF || AF.has(JF) || (AF.set(JF, FF), CF.delete(JF))
      }
      return {
        named: [...AF].sort(((FF, LF) => {
          let [yF] = FF, [EF] = LF;
          return yF < EF ? -1 : yF > EF ? 1 : 0
        })).map((FF => {
          let [LF, yF] = FF;
          return {
            name: LF,
            id: yF
          }
        })),
        aliases: [...CF.values()],
        layers: rF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);