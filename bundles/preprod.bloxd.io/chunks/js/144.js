export const id = 144;
export const ids = [144, 149];
export const modules = {
  39447: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      CreateCustomLobby: () => dZ
    });
    var aZ = QZ(1581),
      sZ = (QZ(39451), QZ(8518)),
      GZ = QZ(74),
      pZ = QZ(2253),
      yZ = QZ(1360),
      rZ = QZ.n(yZ),
      NZ = QZ(5697),
      gZ = QZ(1428),
      IZ = QZ(1514),
      CZ = QZ(3127),
      KZ = QZ(1909),
      vZ = QZ(39455),
      uZ = QZ(1509),
      qZ = QZ(137),
      zZ = QZ(1970),
      hZ = QZ(20),
      oZ = QZ(1918),
      nZ = QZ(472),
      JZ = QZ(8509),
      cZ = QZ(143),
      bZ = QZ(764),
      AZ = QZ(746),
      WZ = QZ(8516),
      SZ = QZ(1829),
      LZ = QZ(39461),
      eZ = QZ(39468),
      MZ = QZ(1599),
      XZ = QZ(1395);

    function dZ(ZZ) {
      var fZ, QZ, yZ, dZ;
      let {
        gameNameWithVariation: EZ,
        close: tZ,
        initialDefaultGamemode: iZ
      } = ZZ;
      const {
        t: HZ
      } = (0, uZ.J)(), PZ = (0, zZ.useNavigatePreserveSearch)(), [UZ, kZ] = (0, GZ.useState)("Enter"), [VZ, DZ] = (0, GZ.useState)(""), YZ = GZ.useRef(null), OZ = null === (fZ = cZ.e[EZ]) || void 0 === fZ ? void 0 : fZ.showWorldsInsteadOfCustomLobbies, FZ = OZ ? 1 : null === (QZ = cZ.e[EZ]) || void 0 === QZ ? void 0 : QZ.customLobbyCustomSchematicLimit, [TZ, RZ] = (0, GZ.useState)(!OZ);
      iZ || (iZ = "classic_creative" === EZ || "classic_creativeFlat" === EZ ? "creative" : "classic" === EZ ? "peaceful" : "survival");
      const mZ = {
        baseOptions: {
          gameNameWithVariation: OZ ? "classic" : EZ,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === EZ ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      OZ && (mZ.worldOptions = {
        defaultGamemode: iZ,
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
      const [lZ, xZ] = (0, GZ.useState)(mZ), [wZ, jZ] = (0, GZ.useState)(null);

      function BZ(ZZ, fZ) {
        xZ({
          ...lZ,
          baseOptions: {
            ...lZ.baseOptions,
            [ZZ]: fZ
          }
        })
      }

      function Zf(ZZ, fZ) {
        xZ({
          ...lZ,
          listedOptions: {
            ...lZ.listedOptions,
            [ZZ]: fZ
          }
        })
      }

      function ff(ZZ, fZ) {
        xZ({
          ...lZ,
          worldOptions: {
            ...lZ.worldOptions,
            [ZZ]: fZ
          }
        })
      }

      function Qf(ZZ) {
        xZ({
          ...lZ,
          mapOptions: {
            ...lZ.mapOptions,
            ...ZZ
          }
        })
      }(0, GZ.useEffect)((() => {
        CZ.c.getNewStarterName().then((ZZ => {
          xZ((fZ => "" !== fZ.baseOptions.name ? fZ : {
            ...fZ,
            baseOptions: {
              ...fZ.baseOptions,
              name: ZZ
            }
          }))
        })).catch((ZZ => {
          console.error("Error getting new starter name:", ZZ)
        }))
      }), []), (0, GZ.useEffect)((() => {
        "customSchematic" === lZ.mapOptions.mapType && null === wZ && (0, gZ.postJsonWithMetricsCookiesAndJsonResponse)(`${IZ.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ZZ => {
          jZ(ZZ)
        }))
      }), [lZ.mapOptions.mapType, wZ]);
      const af = {
          tpRequests: {
            isEnabled: () => !lZ.worldOptions.disableTpRequests,
            yE: ZZ => {
              ff("disableTpRequests", !ZZ)
            }
          },
          spawnProtection: {
            isEnabled: () => lZ.worldOptions.spawnProtection,
            yE: ZZ => {
              ff("spawnProtection", ZZ)
            }
          },
          spawnReset: {
            isEnabled: () => lZ.worldOptions.enableSpawnReset,
            yE: ZZ => {
              ff("enableSpawnReset", ZZ)
            }
          },
          smpMarketplace: {
            isEnabled: () => lZ.worldOptions.enableSmpMarketplace,
            yE: ZZ => {
              ff("enableSmpMarketplace", ZZ)
            }
          },
          survivalGuns: {
            isEnabled: () => lZ.worldOptions.enableSurvivalGuns,
            yE: ZZ => {
              ff("enableSurvivalGuns", ZZ)
            }
          },
          fallDamage: {
            isEnabled: () => !lZ.worldOptions.disableFallDamage,
            yE: ZZ => {
              ff("disableFallDamage", !ZZ)
            }
          },
          dayNight: {
            isEnabled: () => lZ.worldOptions.enableDayNight,
            yE: ZZ => {
              ff("enableDayNight", ZZ)
            }
          }
        },
        sf = "Enter" !== UZ,
        Gf = (0, XZ.jsx)(JZ.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== UZ,
          children: (0, XZ.jsx)(pZ.e, {
            domRef: YZ,
            onValueChange: (ZZ, fZ) => {
              const QZ = (0, AZ.ib)(ZZ);
              BZ("name", QZ), YZ.current.value = QZ
            },
            maxLength: AZ.K,
            defaultValue: lZ.baseOptions.name
          })
        });
      return (0, XZ.jsxs)("div", {
        className: rZ()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === UZ,
          AdvancedMode: TZ
        }),
        children: [(0, XZ.jsx)(MZ.d, {
          children: HZ(OZ ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === UZ && (0, XZ.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, XZ.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, XZ.jsx)(SZ.d, {
              name: "check"
            }), (0, XZ.jsx)(oZ.c, {})]
          }), (0, XZ.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, XZ.jsx)(KZ.k, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, hZ.m)("worldCreation"), PZ((0, qZ.d)(EZ, lZ.baseOptions.name))
              },
              children: HZ("homePage:joinLobbyName", {
                lobbyName: lZ.baseOptions.name
              })
            })
          })]
        }), (0, XZ.jsx)(eZ.c, {
          locked: sf,
          children: (0, XZ.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!TZ && Gf, TZ && (0, XZ.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, XZ.jsx)("div", {
                className: "SectionTitle",
                children: HZ("customLobby:generalOptions")
              }), (0, XZ.jsxs)(aZ.d, {
                level: 2,
                className: "SectionBody",
                children: [Gf, (0, XZ.jsx)(JZ.g, {
                  label: "customLobby:visibility",
                  circleInfoText: HZ("customLobby:visibilityDescription"),
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)(NZ.c, {
                    options: sZ.n.map((ZZ => ({
                      value: ZZ,
                      label: sZ.e[ZZ]
                    }))),
                    value: lZ.baseOptions.visibility,
                    onChange: ZZ => {
                      BZ("visibility", ZZ.value)
                    }
                  })
                })]
              })]
            }), OZ && (0, XZ.jsx)(LZ.d, {
              value: lZ.worldOptions.defaultGamemode,
              onChange: ZZ => {
                ff("defaultGamemode", ZZ)
              },
              showAll: TZ,
              disabled: sf
            }), (OZ || !(0, nZ.I)(FZ) && FZ > 0) && (0, XZ.jsx)(LZ.g, {
              mapTypes: OZ ? sZ.B : sZ.m,
              value: lZ.mapOptions.mapType,
              onChange: ZZ => {
                const fZ = {
                  mapType: ZZ
                };
                "customSchematic" !== ZZ && (fZ.schematicIdList = []), Qf(fZ)
              },
              showAll: TZ,
              disabled: sf,
              children: "customSchematic" === lZ.mapOptions.mapType && (0, XZ.jsxs)(XZ.Fragment, {
                children: [(0, XZ.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [OZ && HZ("customLobby:selectWorldSchematic"), !OZ && HZ("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: FZ
                  })]
                }), (0, XZ.jsx)("div", {
                  className: rZ()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== UZ
                  }),
                  children: (0, XZ.jsx)(vZ.e, {
                    loading: null === wZ,
                    schematics: null !== wZ && void 0 !== wZ ? wZ : [],
                    onSchematicPicked: function(ZZ) {
                      const fZ = lZ.mapOptions.schematicIdList;
                      if (fZ.includes(ZZ.schematicId)) Qf({
                        schematicIdList: fZ.filter((fZ => fZ !== ZZ.schematicId))
                      });
                      else {
                        if (FZ && lZ.mapOptions.schematicIdList.length >= FZ) return;
                        Qf({
                          schematicIdList: [...lZ.mapOptions.schematicIdList, ZZ.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: lZ.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), TZ && (0, XZ.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, XZ.jsx)("div", {
                className: "SectionTitle",
                children: HZ("customLobby:listedOptions")
              }), (0, XZ.jsxs)(aZ.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, XZ.jsx)(JZ.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)(pZ.e, {
                    onValueChange: (ZZ, fZ) => {
                      Zf("description", ZZ)
                    },
                    maxLength: 100,
                    defaultValue: lZ.listedOptions.description
                  })
                }), (0, XZ.jsx)(JZ.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)(aZ.d, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, XZ.jsx)("input", {
                      type: "color",
                      value: lZ.listedOptions.color,
                      onChange: ZZ => {
                        Zf("color", ZZ.target.value)
                      }
                    })
                  })
                }), (0, XZ.jsx)(JZ.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)(pZ.e, {
                    onValueChange: (ZZ, fZ) => {
                      Zf("emojis", ZZ)
                    },
                    maxLength: 6,
                    defaultValue: lZ.listedOptions.emojis
                  })
                })]
              })]
            }), TZ && OZ && (0, XZ.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, XZ.jsx)("div", {
                className: "SectionTitle",
                children: HZ("customLobby:advancedOptions")
              }), (0, XZ.jsxs)(aZ.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, XZ.jsx)(JZ.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)(pZ.e, {
                    onValueChange: (ZZ, fZ) => {
                      ff("worldGenSeed", ZZ)
                    },
                    maxLength: AZ.K
                  })
                }), (0, XZ.jsx)(JZ.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)(JZ.c, {
                    checked: lZ.worldOptions.disableProtectors,
                    setChecked: ZZ => {
                      ff("disableProtectors", ZZ)
                    }
                  })
                }), (0, XZ.jsx)(JZ.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)(JZ.c, {
                    checked: lZ.worldOptions.disableTribeCreation,
                    setChecked: ZZ => {
                      ff("disableTribeCreation", ZZ)
                    }
                  })
                }), (0, XZ.jsx)(JZ.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)("input", {
                    type: "number",
                    max: bZ.H,
                    value: null !== (yZ = lZ.worldOptions.voidDeathHeight) && void 0 !== yZ ? yZ : "",
                    onChange: ZZ => {
                      const fZ = parseInt(ZZ.target.value);
                      ff("voidDeathHeight", isNaN(fZ) ? null : fZ)
                    }
                  })
                }), (0, XZ.jsx)(JZ.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)(JZ.c, {
                    checked: lZ.worldOptions.disableLobbySpawn,
                    setChecked: ZZ => {
                      ff("disableLobbySpawn", ZZ)
                    }
                  })
                }), (0, XZ.jsx)(JZ.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)("input", {
                    type: "number",
                    min: bZ.O,
                    max: bZ.J,
                    value: null !== (dZ = lZ.worldOptions.worldBorder) && void 0 !== dZ ? dZ : "",
                    onChange: ZZ => {
                      const fZ = parseInt(ZZ.target.value);
                      ff("worldBorder", isNaN(fZ) ? null : fZ)
                    }
                  })
                }), (0, XZ.jsx)(JZ.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)(JZ.c, {
                    checked: lZ.worldOptions.disableMobs,
                    setChecked: ZZ => {
                      ff("disableMobs", ZZ)
                    }
                  })
                }), (0, XZ.jsx)(JZ.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== UZ,
                  children: (0, XZ.jsx)(JZ.c, {
                    checked: !0 === lZ.worldOptions.disableReplays,
                    setChecked: ZZ => {
                      ff("disableReplays", ZZ)
                    }
                  })
                })]
              })]
            }), OZ && (0, XZ.jsx)(WZ.b, {
              callbacks: af,
              disabled: "Enter" !== UZ,
              advancedMode: TZ
            })]
          })
        }), (0, XZ.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, XZ.jsx)(KZ.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== UZ,
            onClick: () => {
              !async function() {
                if ("Enter" === UZ) {
                  kZ("Loading"), DZ("");
                  try {
                    await CZ.c.createCustomLobby(lZ), kZ("Success")
                  } catch (ZZ) {
                    DZ(ZZ.message), console.error(ZZ.message), kZ("Enter")
                  }
                }
              }()
            },
            children: HZ("general:create")
          }), OZ && (0, XZ.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": sf || void 0,
            children: (0, XZ.jsx)(JZ.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: sf,
              onLabelClick: () => {
                RZ(!TZ)
              },
              children: (0, XZ.jsx)(JZ.c, {
                checked: TZ,
                setChecked: RZ
              })
            })
          }), VZ && (0, XZ.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: VZ
          })]
        })]
      })
    }
  },
  39468: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(2269),
      yZ = QZ(1395);

    function rZ(ZZ) {
      let {
        locked: fZ,
        children: QZ
      } = ZZ;
      const aZ = (0, GZ.useRef)(null),
        rZ = (0, pZ.k)(aZ, "y");
      return (0, yZ.jsx)("div", {
        ref: aZ,
        className: sZ()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: rZ.before,
          CreateCustomLobbyBodyMoreBelow: rZ.after
        }),
        "data-pad-ignore": fZ || void 0,
        children: QZ
      })
    }
  },
  39455: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ,
      h: () => vZ
    });
    var aZ = QZ(74),
      sZ = QZ(1782),
      GZ = QZ(1509),
      pZ = QZ(1923),
      yZ = QZ(6908),
      rZ = QZ(8501),
      NZ = QZ(1581),
      gZ = QZ(1599),
      IZ = QZ(1395);

    function CZ(ZZ) {
      let {
        loading: fZ,
        schematics: QZ,
        onSchematicPicked: aZ,
        selectedSchematicIdList: sZ = [],
        disableAutoExport: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, GZ.J)();
      return (0, IZ.jsxs)("div", {
        className: "SchematicList",
        children: [fZ && (0, IZ.jsx)(pZ.d, {}), !fZ && 0 === QZ.length && (0, IZ.jsx)("div", {
          className: "NoSchematicsText",
          children: NZ("worldBuilder:noSavedSchematic")
        }), !fZ && QZ.map((ZZ => (0, IZ.jsx)(yZ.f, {
          source: {
            type: "schematic",
            schematic: ZZ
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            aZ(ZZ)
          },
          isSelected: sZ.includes(ZZ.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ZZ.isAutoExported && rZ,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ZZ.schematicId)))]
      })
    }

    function KZ(ZZ) {
      let {
        ownedSchematics: fZ,
        currentWorldSchematicId: QZ,
        onClose: sZ
      } = ZZ;
      const {
        t: pZ
      } = (0, GZ.J)(), [yZ, KZ] = (0, aZ.useState)(null);
      return (0, IZ.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === yZ && (0, IZ.jsxs)(IZ.Fragment, {
          children: [(0, IZ.jsx)(gZ.d, {
            role: "heading",
            "aria-level": 1,
            children: pZ("worldBuilder:schematicList")
          }), (0, IZ.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, IZ.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: pZ("worldBuilder:clickSchematicForOptions")
            }), (0, IZ.jsx)(NZ.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, IZ.jsx)(CZ, {
                loading: !1,
                schematics: fZ,
                onSchematicPicked: ZZ => {
                  KZ(ZZ)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== yZ && (0, IZ.jsx)(rZ.e, {
          schematic: yZ,
          inSourceWorld: yZ.schematicId === QZ,
          onSchematicUpdate: ZZ => {
            KZ(ZZ)
          },
          onClose: () => {
            KZ(null), sZ()
          }
        })]
      })
    }

    function vZ(ZZ) {
      let {
        ownedSchematics: fZ,
        currentWorldSchematicId: QZ,
        onClose: aZ
      } = ZZ;
      sZ.NotificationProvider.showCustomPopup({
        body: ZZ => (0, IZ.jsx)(KZ, {
          ownedSchematics: fZ,
          currentWorldSchematicId: QZ,
          onClose: ZZ
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: aZ,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8475: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1829),
      pZ = QZ(1923),
      yZ = QZ(5619),
      rZ = QZ(826),
      NZ = QZ(5596),
      gZ = QZ(6945),
      IZ = QZ(1395);

    function CZ(ZZ) {
      let {
        game: fZ
      } = ZZ;
      const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
        aZ = (0, NZ.d)(fZ, QZ),
        CZ = (0, yZ.g)(aZ),
        KZ = void 0 !== CZ.blurhash;
      return (0, IZ.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
          loaderType: "Secondary"
        }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
          className: sZ()("SchematicImage", gZ.i, {
            SchematicImageFadeIn: CZ.fadeIn && !KZ
          }),
          style: (0, gZ.e)(CZ),
          children: (0, IZ.jsx)(gZ.c, {
            image: CZ
          })
        }), CZ.failed && (0, IZ.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IZ.jsx)(GZ.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8587: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(8552),
      yZ = QZ(1923),
      rZ = QZ(1509),
      NZ = QZ(6565),
      gZ = QZ(6719),
      IZ = QZ(1829),
      CZ = QZ(6574),
      KZ = QZ(8596),
      vZ = QZ(8610),
      uZ = QZ(1395);

    function qZ(ZZ) {
      let {
        folderName: fZ,
        onTexturePackUpdated: sZ,
        disabled: qZ = !1,
        maxFileSizeMb: zZ,
        packOwner: hZ
      } = ZZ;
      const {
        t: oZ
      } = (0, rZ.J)(), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)([]), SZ = (0, aZ.useRef)(null);
      async function LZ(ZZ) {
        JZ(!0), WZ([]), SZ.current = null;
        try {
          const {
            texturePackJson: fZ,
            warnings: aZ
          } = await (0, NZ.n)(ZZ);
          if ("customGame" === hZ && (0, gZ.g)(fZ)) return void bZ(oZ(gZ.b));
          if (void 0 !== zZ) {
            const ZZ = JSON.stringify(fZ).length / 1048576;
            if (ZZ > zZ) return void bZ(oZ("customTexturePack:packTooBig", {
              size: ZZ.toFixed(1),
              max: zZ
            }))
          }
          bZ(null);
          const GZ = aZ.map((ZZ => {
            let {
              translationKey: fZ,
              params: QZ
            } = ZZ;
            return (0, KZ.h)(oZ, fZ, QZ)
          }));
          WZ(GZ), sZ(fZ), SZ.current = fZ,
            function(ZZ, fZ) {
              const aZ = ZZ.modelOverrides;
              aZ && QZ.e(299).then((() => QZ(40076))).then((QZ => {
                let {
                  packDisplayName: sZ,
                  refusedPackModels: GZ,
                  packModelSummary: pZ
                } = QZ;
                const yZ = sZ(ZZ.metaData),
                  rZ = pZ(yZ, GZ(yZ, aZ, !1));
                rZ && fZ(rZ)
              })).catch((ZZ => {
                console.error("Checking the texture pack's models failed:", ZZ)
              }))
            }(fZ, (ZZ => {
              SZ.current === fZ && WZ([...GZ, ZZ])
            }))
        } catch (fZ) {
          if (fZ instanceof CZ.e) {
            const ZZ = "customTexturePack:invalidPack" !== fZ.translationKey || (0, vZ.e)() ? fZ.translationKey : "customTexturePack:invalidPackZip";
            bZ((0, KZ.h)(oZ, ZZ, fZ.params))
          } else console.error("Couldn't read the texture pack", fZ), bZ(oZ("customTexturePack:errorTitle"))
        } finally {
          JZ(!1)
        }
      }
      const {
        getRootProps: eZ,
        getInputProps: MZ,
        isDragActive: XZ,
        open: dZ
      } = (0, pZ.c)({
        onDrop: LZ,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: qZ
      });
      return (0, uZ.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, uZ.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [oZ("settingsMenu:customTextureWarning"), ".", (0, uZ.jsx)("br", {}), oZ("settingsMenu:viewDocumentation"), ":", " ", (0, uZ.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), cZ && (0, uZ.jsxs)("div", {
          className: "CustomTextureError",
          children: [oZ("general:error"), ": ", cZ]
        }), AZ.length > 0 && (0, uZ.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, uZ.jsx)("div", {
            children: oZ("customTexturePack:loadedWithSkips")
          }), AZ.map((ZZ => (0, uZ.jsx)("div", {
            children: ZZ
          }, ZZ)))]
        }), (0, uZ.jsxs)("div", {
          ...eZ({
            className: GZ()("CustomTextureFolderUpload", {
              ActiveDrag: XZ,
              Disabled: qZ
            })
          }),
          children: [(0, uZ.jsx)("input", {
            ...MZ({
              webkitdirectory: "true"
            })
          }), nZ && (0, uZ.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, uZ.jsx)(yZ.d, {})
          }), !nZ && !XZ && fZ && (0, uZ.jsxs)(uZ.Fragment, {
            children: [(0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, uZ.jsx)(IZ.d, {
                name: "folder-image"
              })
            }), (0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: fZ
            })]
          }), !nZ && (XZ || !fZ) && (0, uZ.jsxs)(uZ.Fragment, {
            children: [(0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, uZ.jsx)(IZ.d, {
                name: "up-from-bracket"
              })
            }), (0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: oZ((0, vZ.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !nZ && (0, uZ.jsx)(vZ.c, {
            disabled: qZ,
            openFolderPicker: dZ,
            onFiles: ZZ => {
              LZ(ZZ)
            }
          })]
        })]
      })
    }
  },
  8610: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      e: () => NZ
    });
    var aZ = QZ(74),
      sZ = QZ(1909),
      GZ = QZ(1509),
      pZ = QZ(116),
      yZ = QZ(6489),
      rZ = QZ(1395);

    function NZ() {
      return !(0, pZ.isMobile)()
    }

    function gZ(ZZ) {
      let {
        disabled: fZ,
        openFolderPicker: QZ,
        onFiles: pZ
      } = ZZ;
      const {
        t: gZ
      } = (0, GZ.J)(), IZ = (0, aZ.useRef)(null);
      return (0, rZ.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, rZ.jsx)("input", {
          ref: IZ,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ZZ) {
            const fZ = Array.from(ZZ.target.files);
            ZZ.target.value = "", pZ(fZ)
          }
        }), NZ() && (0, rZ.jsx)(sZ.d, {
          disabled: fZ,
          onClick: QZ,
          children: gZ("general:chooseFolder")
        }), (0, rZ.jsx)(sZ.d, {
          disabled: fZ,
          onClick: () => {
            (0, yZ.d)(IZ.current)
          },
          children: gZ("general:chooseZip")
        })]
      })
    }
  },
  8585: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => uZ,
      c: () => qZ
    });
    var aZ = QZ(6565),
      sZ = QZ(3085),
      GZ = QZ(74),
      pZ = QZ(1360),
      yZ = QZ.n(pZ),
      rZ = QZ(1581),
      NZ = QZ(1923),
      gZ = QZ(6557),
      IZ = QZ(1782),
      CZ = QZ(8587),
      KZ = QZ(8618),
      vZ = QZ(1395);

    function uZ() {
      var ZZ;
      const [, fZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0);

      function QZ(ZZ) {
        gZ.e.setFromJson(ZZ, "player");
        const QZ = gZ.e.saveTexturePack(),
          aZ = gZ.e.toJson();
        QZ.then((ZZ => {
          ZZ && (0, KZ.d)(aZ)
        })), fZ()
      }
      async function pZ(ZZ) {
        if (gZ.e.getId() !== ZZ.metaData.id) {
          if (gZ.e.getId() === sZ.r.CUSTOM && gZ.e.getFromFolderName()) {
            const ZZ = IZ.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ZZ.getResult()) return
          }
          QZ(ZZ)
        }
      }
      const yZ = aZ.e,
        rZ = [yZ, ...Object.values(sZ.r).filter((ZZ => ZZ !== yZ))];
      return (0, vZ.jsx)(vZ.Fragment, {
        children: (0, vZ.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, vZ.jsx)("div", {
            className: "TexturePackList",
            children: rZ.map((ZZ => (0, vZ.jsx)(qZ, {
              id: ZZ,
              isSelected: ZZ === gZ.e.getId(),
              setSelected: pZ
            }, ZZ)))
          }), gZ.e.getId() === sZ.r.CUSTOM && (0, vZ.jsx)(CZ.b, {
            folderName: null !== (ZZ = gZ.e.getFromFolderName()) && void 0 !== ZZ ? ZZ : null,
            onTexturePackUpdated: function(ZZ) {
              QZ(ZZ)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function qZ(ZZ) {
      let {
        id: fZ,
        isSelected: QZ,
        setSelected: pZ,
        disabled: gZ = !1
      } = ZZ;
      const [IZ, CZ] = (0, GZ.useState)(!0), [KZ, uZ] = (0, GZ.useState)(""), [qZ, zZ] = (0, GZ.useState)(""), [hZ, oZ] = (0, GZ.useState)(""), nZ = (0, GZ.useRef)({});
      return (0, GZ.useEffect)((() => {
        (0, aZ.k)(fZ).then((ZZ => {
          var fZ;
          ZZ && (nZ.current = ZZ, CZ(!1), uZ(nZ.current.metaData.name), zZ(nZ.current.metaData.author), oZ(null !== (fZ = nZ.current.metaData.previewImage) && void 0 !== fZ ? fZ : ""))
        })).catch((ZZ => {
          console.warn(`Failed to fetch texture pack ${fZ}`, ZZ)
        }))
      }), [fZ]), (0, vZ.jsxs)(rZ.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": gZ || void 0,
        className: yZ()("TexturePack", {
          Selected: QZ,
          Custom: fZ === sZ.r.CUSTOM,
          Disabled: gZ
        }),
        onClick: () => {
          IZ || gZ || pZ(nZ.current)
        },
        children: [(0, vZ.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: hZ ? `url(${hZ})` : void 0
          }
        }), IZ && (0, vZ.jsx)("div", {
          className: "TexturePackName",
          children: (0, vZ.jsx)(NZ.d, {})
        }), !IZ && KZ && (0, vZ.jsx)("div", {
          className: "TexturePackName",
          children: KZ
        }), !IZ && qZ && (0, vZ.jsx)("div", {
          className: "TexturePackAuthor",
          children: qZ
        })]
      })
    }
  },
  8596: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => pZ,
      h: () => GZ
    });
    var aZ = QZ(8598);
    const sZ = [ZZ => ZZ.strict ? "strict" : "nonStrict", ZZ => ZZ.program];

    function GZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const aZ = {};
      for (const sZ in QZ) aZ[sZ] = `\0${sZ}\0`;
      return ZZ(fZ, aZ).replace(/\0(\w+)\0/g, ((ZZ, fZ) => QZ[fZ]))
    }

    function pZ(ZZ) {
      return null === ZZ.file ? null : ZZ.line > 0 ? `${ZZ.file}:${ZZ.line}` : ZZ.file
    }

    function yZ(ZZ) {
      const fZ = new Map(ZZ.map((ZZ => [rZ(ZZ).join("."), ZZ])));
      if (0 === fZ.size) return [];
      const QZ = gZ([...fZ.values()]);
      return 0 === QZ[0].length ? [] : QZ
    }

    function rZ(ZZ) {
      return sZ.map((fZ => fZ(ZZ)))
    }
    const NZ = sZ.map((ZZ => new Set(aZ.h.map(ZZ)).size));

    function gZ(ZZ) {
      const fZ = sZ.map((fZ => new Set(ZZ.map(fZ)))),
        QZ = fZ.reduce(((ZZ, fZ) => ZZ * fZ.size), 1),
        aZ = fZ.every(((ZZ, fZ) => 1 === ZZ.size || ZZ.size === NZ[fZ]));
      if (QZ === ZZ.length && aZ) return [sZ.filter(((ZZ, QZ) => 1 === fZ[QZ].size)).map((fZ => fZ(ZZ[0])))];
      let GZ = null;
      for (let pZ = 0; pZ < sZ.length; pZ++) {
        if (1 === fZ[pZ].size) continue;
        const QZ = IZ(ZZ, sZ[pZ]).flatMap(gZ);
        (null === GZ || QZ.length < GZ.length) && (GZ = QZ)
      }
      return GZ
    }

    function IZ(ZZ, fZ) {
      const QZ = new Map;
      for (const sZ of ZZ) {
        var aZ;
        const ZZ = fZ(sZ);
        QZ.set(ZZ, [...null !== (aZ = QZ.get(ZZ)) && void 0 !== aZ ? aZ : [], sZ])
      }
      return [...QZ.values()]
    }
  },
  39461: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      g: () => IZ
    });
    var aZ = QZ(1581),
      sZ = (QZ(74), QZ(1360)),
      GZ = QZ.n(sZ),
      pZ = QZ(8518),
      yZ = QZ(481),
      rZ = QZ(1509),
      NZ = QZ(1395);

    function gZ(ZZ) {
      let {
        value: fZ,
        onChange: QZ,
        showAll: sZ,
        disabled: gZ = !1
      } = ZZ;
      const {
        t: IZ
      } = (0, rZ.J)();
      return (0, NZ.jsxs)("div", {
        className: GZ()("BloxdForm GamemodeForm", {
          BasicOptions: !sZ
        }),
        children: [(0, NZ.jsx)("div", {
          className: "SectionTitle",
          children: IZ("classic:defaultGamemode")
        }), (0, NZ.jsx)(aZ.d, {
          level: 2,
          className: "SectionBody",
          children: pZ.x.map((ZZ => sZ || (0, pZ.q)(ZZ) ? (0, NZ.jsx)("button", {
            type: "button",
            className: GZ()("WorldGamemode", {
              Selected: fZ === ZZ
            }),
            disabled: gZ,
            onClick: () => {
              QZ(ZZ)
            },
            style: {
              "--background-image": `url(${yZ.B[ZZ]})`
            },
            children: yZ.z[ZZ]
          }, ZZ) : null))
        })]
      })
    }

    function IZ(ZZ) {
      let {
        mapTypes: fZ,
        value: QZ,
        onChange: sZ,
        showAll: gZ,
        disabled: IZ = !1,
        children: CZ
      } = ZZ;
      const {
        t: KZ
      } = (0, rZ.J)();
      return (0, NZ.jsxs)("div", {
        className: GZ()("BloxdForm MapTypeForm", {
          BasicOptions: !gZ
        }),
        children: [(0, NZ.jsx)("div", {
          className: "SectionTitle",
          children: KZ("customLobby:mapType")
        }), (0, NZ.jsx)(aZ.d, {
          level: 2,
          className: "SectionBody",
          children: fZ.map((ZZ => gZ || (0, pZ.s)(ZZ) ? (0, NZ.jsx)("button", {
            type: "button",
            className: GZ()("MapType", {
              Selected: QZ === ZZ
            }),
            disabled: IZ,
            onClick: () => {
              sZ(ZZ)
            },
            style: {
              "--background-image": `url(${yZ.p[ZZ]})`
            },
            children: yZ.m[ZZ]
          }, ZZ) : null))
        }), CZ]
      })
    }
  },
  8598: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ.h,
      h: () => sZ,
      k: () => aZ.q
    });
    var aZ = QZ(8604);
    const sZ = [!1, !0].flatMap((ZZ => ["terrain", "liquid", "model", "sky"].map((fZ => ({
      strict: ZZ,
      program: fZ
    })))))
  },
  8626: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return pZ(ZZ, fZ)
    }

    function sZ(ZZ, fZ) {
      return pZ(GZ(ZZ), GZ(fZ))
    }

    function GZ(ZZ) {
      var fZ, QZ, aZ, sZ, GZ;
      return {
        textureOverrides: null !== (fZ = ZZ.textureOverrides) && void 0 !== fZ ? fZ : {},
        modelOverrides: null !== (QZ = ZZ.modelOverrides) && void 0 !== QZ ? QZ : {},
        skyBoxes: null !== (aZ = ZZ.skyBoxes) && void 0 !== aZ ? aZ : {},
        customCss: null !== (sZ = ZZ.customCss) && void 0 !== sZ ? sZ : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (GZ = ZZ.animations) && void 0 !== GZ ? GZ : {}
      }
    }

    function pZ(ZZ, fZ) {
      if (ZZ === fZ) return !0;
      if ("object" !== typeof ZZ || "object" !== typeof fZ || null === ZZ || null === fZ || Array.isArray(ZZ) !== Array.isArray(fZ)) return !1;
      const QZ = ZZ,
        aZ = fZ,
        sZ = Object.keys(QZ);
      return sZ.length === Object.keys(aZ).length && sZ.every((ZZ => Object.prototype.hasOwnProperty.call(aZ, ZZ) && pZ(QZ[ZZ], aZ[ZZ])))
    }
    QZ.d(fZ, {
      d: () => sZ,
      e: () => aZ
    })
  },
  8618: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => yZ
    });
    var aZ = QZ(3085),
      sZ = QZ(8626);
    let GZ = null;

    function pZ(ZZ) {
      GZ = {
        pack: ZZ.metaData.id === aZ.e ? null : ZZ
      }
    }

    function yZ(ZZ) {
      return !(null === GZ || !(0, sZ.e)(GZ.pack, ZZ)) && (GZ = null, !0)
    }
  },
  8518: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => NZ,
      d: () => pZ,
      e: () => sZ,
      g: () => IZ,
      i: () => CZ,
      j: () => qZ,
      m: () => rZ,
      n: () => aZ,
      p: () => KZ,
      q: () => vZ,
      s: () => uZ,
      w: () => GZ,
      x: () => yZ
    });
    const aZ = ["public", "unlisted", "private"],
      sZ = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      GZ = 20,
      pZ = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rZ = ["default", "customSchematic"],
      NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      gZ = ["survival", "peaceful", "creative"],
      IZ = ["default", "flat", "twoDimensions", "skyGrid"],
      CZ = ["dayNight", "fallDamage", "survivalGuns"],
      KZ = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function vZ(ZZ) {
      return gZ.includes(ZZ)
    }

    function uZ(ZZ) {
      return IZ.includes(ZZ)
    }
    const qZ = ["global", "perLobby", "none"]
  },
  8564: (ZZ, fZ, QZ) => {
    var aZ = QZ(8567);

    function sZ() {}

    function GZ() {}
    GZ.resetWarningCache = sZ, ZZ.exports = function() {
      function ZZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
        if (pZ !== aZ) {
          var yZ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw yZ.name = "Invariant Violation", yZ
        }
      }

      function fZ() {
        return ZZ
      }
      ZZ.isRequired = ZZ;
      var QZ = {
        array: ZZ,
        bigint: ZZ,
        bool: ZZ,
        func: ZZ,
        number: ZZ,
        object: ZZ,
        string: ZZ,
        symbol: ZZ,
        any: ZZ,
        arrayOf: fZ,
        element: ZZ,
        elementType: ZZ,
        instanceOf: fZ,
        node: ZZ,
        objectOf: fZ,
        oneOf: fZ,
        oneOfType: fZ,
        shape: fZ,
        exact: fZ,
        checkPropTypes: GZ,
        resetWarningCache: sZ
      };
      return QZ.PropTypes = QZ, QZ
    }
  },
  8558: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ(8564)()
  },
  8567: ZZ => {
    ZZ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  39451: () => {},
  8604: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => pZ,
      h: () => aZ,
      l: () => uZ,
      m: () => IZ,
      q: () => sZ,
      s: () => GZ,
      v: () => NZ,
      y: () => gZ,
      z: () => CZ
    });
    const aZ = 5;

    function sZ(ZZ) {
      return ZZ === aZ
    }

    function GZ(ZZ) {
      return [...ZZ.features]
    }
    const pZ = 262144,
      yZ = 256,
      rZ = 256;

    function NZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ || Array.isArray(ZZ)) return "The pack has no files.";
      const fZ = [];
      for (const [QZ, aZ] of Object.entries(ZZ)) {
        if ("string" !== typeof aZ) return `${QZ} isn't text.`;
        fZ.push({
          path: QZ,
          source: aZ
        })
      }
      return fZ.sort(((ZZ, fZ) => IZ(ZZ.path, fZ.path))),
        function(ZZ) {
          if (0 === ZZ.length) return "The pack has no .wgsl files.";
          if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
          const fZ = new Set;
          for (const {
              path: QZ
            }
            of ZZ) {
            const ZZ = KZ(QZ);
            if (null !== ZZ) return ZZ;
            if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
            fZ.add(QZ)
          }
          return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
        }(fZ) ?? fZ
    }

    function gZ(ZZ) {
      const fZ = {};
      for (const QZ of ZZ) fZ[QZ.path] = QZ.source;
      return fZ
    }

    function IZ(ZZ, fZ) {
      return ZZ < fZ ? -1 : ZZ > fZ ? 1 : 0
    }

    function CZ(ZZ) {
      const fZ = new TextEncoder;
      let QZ = 0;
      for (const {
          source: aZ
        }
        of ZZ) QZ += fZ.encode(aZ).byteLength;
      return QZ
    }

    function KZ(ZZ) {
      if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
      if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
      if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
      return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
    }
    const vZ = /^(.*)\[rot\[([1-4])$/;

    function uZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const aZ = new Map;
      fZ.forEach(((ZZ, fZ) => {
        let {
          numAnimStates: QZ,
          animStartIdx: sZ
        } = ZZ;
        for (let GZ = 1; GZ < QZ; GZ++) aZ.set(sZ + GZ - 1, fZ)
      }));
      const sZ = Object.entries(ZZ),
        GZ = new Map;
      for (const [uZ, qZ] of sZ) {
        const ZZ = vZ.exec(uZ);
        "1" === ZZ?.[2] && GZ.set(ZZ[1], qZ + 1)
      }
      const pZ = ZZ => {
          const fZ = vZ.exec(ZZ);
          return fZ && GZ.has(fZ[1]) ? {
            root: fZ[1],
            rotation: Number(fZ[2]) - 1
          } : null
        },
        yZ = new Set(sZ.map((ZZ => {
          let [fZ] = ZZ;
          return pZ(fZ)?.root ?? fZ
        }))),
        rZ = (ZZ, QZ) => {
          const aZ = ZZ.replace(/_?0$/, "");
          return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
        },
        NZ = new Map;
      for (const [vZ, uZ] of sZ) NZ.set(uZ, rZ(pZ(vZ)?.root ?? vZ, uZ));
      const gZ = sZ.reduce(((ZZ, fZ) => {
          let [, QZ] = fZ;
          return Math.max(ZZ, QZ + 1)
        }), 0),
        IZ = Array.from({
          length: gZ
        }, ((ZZ, fZ) => ({
          id: fZ + 1,
          rotation: 0
        }))),
        CZ = new Map,
        KZ = new Map;
      for (const [vZ, uZ] of sZ) {
        const ZZ = pZ(vZ),
          fZ = aZ.get(uZ);
        if (void 0 !== fZ) {
          const QZ = NZ.get(fZ);
          KZ.set(vZ, {
            name: vZ,
            texture: QZ,
            kind: "frame"
          }), ZZ && !KZ.has(ZZ.root) && KZ.set(ZZ.root, {
            name: ZZ.root,
            texture: QZ,
            kind: "frame"
          });
          continue
        }
        const QZ = NZ.get(uZ),
          sZ = ZZ?.root ?? vZ;
        if (QZ !== sZ && KZ.set(sZ, {
            name: sZ,
            texture: QZ,
            kind: "frame"
          }), ZZ) {
          const fZ = GZ.get(ZZ.root);
          IZ[uZ] = {
            id: fZ,
            rotation: ZZ.rotation
          }, CZ.set(QZ, fZ), KZ.set(vZ, {
            name: vZ,
            texture: QZ,
            kind: "rotation"
          })
        } else CZ.set(QZ, uZ + 1)
      }
      for (const vZ of CZ.keys()) KZ.delete(vZ);
      for (const [vZ, uZ] of QZ) {
        const ZZ = CZ.get(uZ);
        void 0 === ZZ || CZ.has(vZ) || (CZ.set(vZ, ZZ), KZ.delete(vZ))
      }
      return {
        named: [...CZ].sort(((ZZ, fZ) => {
          let [QZ] = ZZ, [aZ] = fZ;
          return QZ < aZ ? -1 : QZ > aZ ? 1 : 0
        })).map((ZZ => {
          let [fZ, QZ] = ZZ;
          return {
            name: fZ,
            id: QZ
          }
        })),
        aliases: [...KZ.values()],
        layers: IZ
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);