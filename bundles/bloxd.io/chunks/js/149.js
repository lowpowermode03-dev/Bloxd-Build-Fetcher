export const id = 149;
export const ids = [149];
export const modules = {
  38883: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      CreateCustomLobby: () => Hi
    });
    var ei = Ui(1557),
      Ri = (Ui(38891), Ui(7387)),
      Wi = Ui(80),
      mi = Ui(2304),
      li = Ui(1320),
      Gi = Ui.n(li),
      Ii = Ui(5583),
      vi = Ui(1399),
      Si = Ui(1478),
      Pi = Ui(3097),
      Di = Ui(1939),
      Zi = Ui(38896),
      Xi = Ui(1470),
      Qi = Ui(138),
      zi = Ui(2013),
      Yi = Ui(22),
      di = Ui(1948),
      si = Ui(458),
      Oi = Ui(8286),
      ti = Ui(143),
      Ti = Ui(780),
      qi = Ui(764),
      gi = Ui(8298),
      ri = Ui(1845),
      ki = Ui(38902),
      ji = Ui(38911),
      ni = Ui(1590),
      Vi = Ui(1366);

    function Hi(ii) {
      var ui, Ui, li, Hi;
      let {
        gameNameWithVariation: Ei,
        close: fi,
        initialDefaultGamemode: Ni
      } = ii;
      const {
        t: yi
      } = (0, Xi.H)(), Ki = (0, zi.useNavigatePreserveSearch)(), [ci, oi] = (0, Wi.useState)("Enter"), [Fi, xi] = (0, Wi.useState)(""), ai = Wi.useRef(null), Ai = null === (ui = ti.d[Ei]) || void 0 === ui ? void 0 : ui.showWorldsInsteadOfCustomLobbies, Mi = Ai ? 1 : null === (Ui = ti.d[Ei]) || void 0 === Ui ? void 0 : Ui.customLobbyCustomSchematicLimit, [bi, Ji] = (0, Wi.useState)(!Ai);
      Ni || (Ni = "classic_creative" === Ei || "classic_creativeFlat" === Ei ? "creative" : "classic" === Ei ? "peaceful" : "survival");
      const wi = {
        baseOptions: {
          gameNameWithVariation: Ai ? "classic" : Ei,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Ei ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Ai && (wi.worldOptions = {
        defaultGamemode: Ni,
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
      const [Bi, Li] = (0, Wi.useState)(wi), [Ci, iu] = (0, Wi.useState)(null);

      function uu(ii, ui) {
        Li({
          ...Bi,
          baseOptions: {
            ...Bi.baseOptions,
            [ii]: ui
          }
        })
      }

      function Uu(ii, ui) {
        Li({
          ...Bi,
          listedOptions: {
            ...Bi.listedOptions,
            [ii]: ui
          }
        })
      }

      function eu(ii, ui) {
        Li({
          ...Bi,
          worldOptions: {
            ...Bi.worldOptions,
            [ii]: ui
          }
        })
      }

      function Ru(ii) {
        Li({
          ...Bi,
          mapOptions: {
            ...Bi.mapOptions,
            ...ii
          }
        })
      }(0, Wi.useEffect)((() => {
        Pi.e.getNewStarterName().then((ii => {
          Li((ui => "" !== ui.baseOptions.name ? ui : {
            ...ui,
            baseOptions: {
              ...ui.baseOptions,
              name: ii
            }
          }))
        })).catch((ii => {
          console.error("Error getting new starter name:", ii)
        }))
      }), []), (0, Wi.useEffect)((() => {
        "customSchematic" === Bi.mapOptions.mapType && null === Ci && (0, vi.postJsonWithMetricsCookiesAndJsonResponse)(`${Si.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ii => {
          iu(ii)
        }))
      }), [Bi.mapOptions.mapType, Ci]);
      const Wu = {
          tpRequests: {
            isEnabled: () => !Bi.worldOptions.disableTpRequests,
            GV: ii => {
              eu("disableTpRequests", !ii)
            }
          },
          spawnProtection: {
            isEnabled: () => Bi.worldOptions.spawnProtection,
            GV: ii => {
              eu("spawnProtection", ii)
            }
          },
          spawnReset: {
            isEnabled: () => Bi.worldOptions.enableSpawnReset,
            GV: ii => {
              eu("enableSpawnReset", ii)
            }
          },
          smpMarketplace: {
            isEnabled: () => Bi.worldOptions.enableSmpMarketplace,
            GV: ii => {
              eu("enableSmpMarketplace", ii)
            }
          },
          survivalGuns: {
            isEnabled: () => Bi.worldOptions.enableSurvivalGuns,
            GV: ii => {
              eu("enableSurvivalGuns", ii)
            }
          },
          fallDamage: {
            isEnabled: () => !Bi.worldOptions.disableFallDamage,
            GV: ii => {
              eu("disableFallDamage", !ii)
            }
          },
          dayNight: {
            isEnabled: () => Bi.worldOptions.enableDayNight,
            GV: ii => {
              eu("enableDayNight", ii)
            }
          }
        },
        mu = "Enter" !== ci,
        lu = (0, Vi.jsx)(Oi.f, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== ci,
          children: (0, Vi.jsx)(mi.c, {
            domRef: ai,
            onValueChange: (ii, ui) => {
              const Ui = (0, qi.kb)(ii);
              uu("name", Ui), ai.current.value = Ui
            },
            maxLength: qi.N,
            defaultValue: Bi.baseOptions.name
          })
        });
      return (0, Vi.jsxs)("div", {
        className: Gi()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === ci,
          AdvancedMode: bi
        }),
        children: [(0, Vi.jsx)(ni.c, {
          children: yi(Ai ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === ci && (0, Vi.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Vi.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Vi.jsx)(ri.e, {
              name: "check"
            }), (0, Vi.jsx)(di.c, {})]
          }), (0, Vi.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Vi.jsx)(Di.j, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Yi.h)("worldCreation"), Ki((0, Qi.b)(Ei, Bi.baseOptions.name))
              },
              children: yi("homePage:joinLobbyName", {
                lobbyName: Bi.baseOptions.name
              })
            })
          })]
        }), (0, Vi.jsx)(ji.b, {
          locked: mu,
          children: (0, Vi.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!bi && lu, bi && (0, Vi.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Vi.jsx)("div", {
                className: "SectionTitle",
                children: yi("customLobby:generalOptions")
              }), (0, Vi.jsxs)(ei.e, {
                level: 2,
                className: "SectionBody",
                children: [lu, (0, Vi.jsx)(Oi.f, {
                  label: "customLobby:visibility",
                  circleInfoText: yi("customLobby:visibilityDescription"),
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)(Ii.e, {
                    options: Ri.s.map((ii => ({
                      value: ii,
                      label: Ri.f[ii]
                    }))),
                    value: Bi.baseOptions.visibility,
                    onChange: ii => {
                      uu("visibility", ii.value)
                    }
                  })
                })]
              })]
            }), Ai && (0, Vi.jsx)(ki.e, {
              value: Bi.worldOptions.defaultGamemode,
              onChange: ii => {
                eu("defaultGamemode", ii)
              },
              showAll: bi,
              disabled: mu
            }), (Ai || !(0, si.C)(Mi) && Mi > 0) && (0, Vi.jsx)(ki.f, {
              mapTypes: Ai ? Ri.F : Ri.p,
              value: Bi.mapOptions.mapType,
              onChange: ii => {
                const ui = {
                  mapType: ii
                };
                "customSchematic" !== ii && (ui.schematicIdList = []), Ru(ui)
              },
              showAll: bi,
              disabled: mu,
              children: "customSchematic" === Bi.mapOptions.mapType && (0, Vi.jsxs)(Vi.Fragment, {
                children: [(0, Vi.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Ai && yi("customLobby:selectWorldSchematic"), !Ai && yi("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Mi
                  })]
                }), (0, Vi.jsx)("div", {
                  className: Gi()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== ci
                  }),
                  children: (0, Vi.jsx)(Zi.d, {
                    loading: null === Ci,
                    schematics: null !== Ci && void 0 !== Ci ? Ci : [],
                    onSchematicPicked: function(ii) {
                      const ui = Bi.mapOptions.schematicIdList;
                      if (ui.includes(ii.schematicId)) Ru({
                        schematicIdList: ui.filter((ui => ui !== ii.schematicId))
                      });
                      else {
                        if (Mi && Bi.mapOptions.schematicIdList.length >= Mi) return;
                        Ru({
                          schematicIdList: [...Bi.mapOptions.schematicIdList, ii.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Bi.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), bi && (0, Vi.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Vi.jsx)("div", {
                className: "SectionTitle",
                children: yi("customLobby:listedOptions")
              }), (0, Vi.jsxs)(ei.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, Vi.jsx)(Oi.f, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)(mi.c, {
                    onValueChange: (ii, ui) => {
                      Uu("description", ii)
                    },
                    maxLength: 100,
                    defaultValue: Bi.listedOptions.description
                  })
                }), (0, Vi.jsx)(Oi.f, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)(ei.e, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, Vi.jsx)("input", {
                      type: "color",
                      value: Bi.listedOptions.color,
                      onChange: ii => {
                        Uu("color", ii.target.value)
                      }
                    })
                  })
                }), (0, Vi.jsx)(Oi.f, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)(mi.c, {
                    onValueChange: (ii, ui) => {
                      Uu("emojis", ii)
                    },
                    maxLength: 6,
                    defaultValue: Bi.listedOptions.emojis
                  })
                })]
              })]
            }), bi && Ai && (0, Vi.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Vi.jsx)("div", {
                className: "SectionTitle",
                children: yi("customLobby:advancedOptions")
              }), (0, Vi.jsxs)(ei.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, Vi.jsx)(Oi.f, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)(mi.c, {
                    onValueChange: (ii, ui) => {
                      eu("worldGenSeed", ii)
                    },
                    maxLength: qi.N
                  })
                }), (0, Vi.jsx)(Oi.f, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)(Oi.d, {
                    checked: Bi.worldOptions.disableProtectors,
                    setChecked: ii => {
                      eu("disableProtectors", ii)
                    }
                  })
                }), (0, Vi.jsx)(Oi.f, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)(Oi.d, {
                    checked: Bi.worldOptions.disableTribeCreation,
                    setChecked: ii => {
                      eu("disableTribeCreation", ii)
                    }
                  })
                }), (0, Vi.jsx)(Oi.f, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)("input", {
                    type: "number",
                    max: Ti.M,
                    value: null !== (li = Bi.worldOptions.voidDeathHeight) && void 0 !== li ? li : "",
                    onChange: ii => {
                      const ui = parseInt(ii.target.value);
                      eu("voidDeathHeight", isNaN(ui) ? null : ui)
                    }
                  })
                }), (0, Vi.jsx)(Oi.f, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)(Oi.d, {
                    checked: Bi.worldOptions.disableLobbySpawn,
                    setChecked: ii => {
                      eu("disableLobbySpawn", ii)
                    }
                  })
                }), (0, Vi.jsx)(Oi.f, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)("input", {
                    type: "number",
                    min: Ti.R,
                    max: Ti.N,
                    value: null !== (Hi = Bi.worldOptions.worldBorder) && void 0 !== Hi ? Hi : "",
                    onChange: ii => {
                      const ui = parseInt(ii.target.value);
                      eu("worldBorder", isNaN(ui) ? null : ui)
                    }
                  })
                }), (0, Vi.jsx)(Oi.f, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)(Oi.d, {
                    checked: Bi.worldOptions.disableMobs,
                    setChecked: ii => {
                      eu("disableMobs", ii)
                    }
                  })
                }), (0, Vi.jsx)(Oi.f, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== ci,
                  children: (0, Vi.jsx)(Oi.d, {
                    checked: !0 === Bi.worldOptions.disableReplays,
                    setChecked: ii => {
                      eu("disableReplays", ii)
                    }
                  })
                })]
              })]
            }), Ai && (0, Vi.jsx)(gi.e, {
              callbacks: Wu,
              disabled: "Enter" !== ci,
              advancedMode: bi
            })]
          })
        }), (0, Vi.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Vi.jsx)(Di.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== ci,
            onClick: () => {
              !async function() {
                if ("Enter" === ci) {
                  oi("Loading"), xi("");
                  try {
                    await Pi.e.createCustomLobby(Bi), oi("Success")
                  } catch (ii) {
                    xi(ii.message), console.error(ii.message), oi("Enter")
                  }
                }
              }()
            },
            children: yi("general:create")
          }), Ai && (0, Vi.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": mu || void 0,
            children: (0, Vi.jsx)(Oi.f, {
              label: "customLobby:showAdvancedOptions",
              disabled: mu,
              onLabelClick: () => {
                Ji(!bi)
              },
              children: (0, Vi.jsx)(Oi.d, {
                checked: bi,
                setChecked: Ji
              })
            })
          }), Fi && (0, Vi.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: Fi
          })]
        })]
      })
    }
  },
  38911: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(7335),
      li = Ui(1366);

    function Gi(ii) {
      let {
        locked: ui,
        children: Ui
      } = ii;
      const ei = (0, Wi.useRef)(null),
        Gi = (0, mi.e)(ei, "y");
      return (0, li.jsx)("div", {
        ref: ei,
        className: Ri()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Gi.before,
          CreateCustomLobbyBodyMoreBelow: Gi.after
        }),
        "data-pad-ignore": ui || void 0,
        children: Ui
      })
    }
  },
  38896: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Pi,
      e: () => Zi
    });
    var ei = Ui(80),
      Ri = Ui(1803),
      Wi = Ui(1470),
      mi = Ui(1956),
      li = Ui(6801),
      Gi = Ui(8273),
      Ii = Ui(1557),
      vi = Ui(1590),
      Si = Ui(1366);

    function Pi(ii) {
      let {
        loading: ui,
        schematics: Ui,
        onSchematicPicked: ei,
        selectedSchematicIdList: Ri = [],
        disableAutoExport: Gi
      } = ii;
      const {
        t: Ii
      } = (0, Wi.H)();
      return (0, Si.jsxs)("div", {
        className: "SchematicList",
        children: [ui && (0, Si.jsx)(mi.e, {}), !ui && 0 === Ui.length && (0, Si.jsx)("div", {
          className: "NoSchematicsText",
          children: Ii("worldBuilder:noSavedSchematic")
        }), !ui && Ui.map((ii => (0, Si.jsx)(li.g, {
          source: {
            type: "schematic",
            schematic: ii
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            ei(ii)
          },
          isSelected: Ri.includes(ii.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ii.isAutoExported && Gi,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ii.schematicId)))]
      })
    }

    function Di(ii) {
      let {
        ownedSchematics: ui,
        currentWorldSchematicId: Ui,
        onClose: Ri
      } = ii;
      const {
        t: mi
      } = (0, Wi.H)(), [li, Di] = (0, ei.useState)(null);
      return (0, Si.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === li && (0, Si.jsxs)(Si.Fragment, {
          children: [(0, Si.jsx)(vi.c, {
            role: "heading",
            "aria-level": 1,
            children: mi("worldBuilder:schematicList")
          }), (0, Si.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, Si.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: mi("worldBuilder:clickSchematicForOptions")
            }), (0, Si.jsx)(Ii.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, Si.jsx)(Pi, {
                loading: !1,
                schematics: ui,
                onSchematicPicked: ii => {
                  Di(ii)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== li && (0, Si.jsx)(Gi.h, {
          schematic: li,
          inSourceWorld: li.schematicId === Ui,
          onSchematicUpdate: ii => {
            Di(ii)
          },
          onClose: () => {
            Di(null), Ri()
          }
        })]
      })
    }

    function Zi(ii) {
      let {
        ownedSchematics: ui,
        currentWorldSchematicId: Ui,
        onClose: ei
      } = ii;
      Ri.NotificationProvider.showCustomPopup({
        body: ii => (0, Si.jsx)(Di, {
          ownedSchematics: ui,
          currentWorldSchematicId: Ui,
          onClose: ii
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: ei,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8251: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1845),
      mi = Ui(1956),
      li = Ui(5526),
      Gi = Ui(829),
      Ii = Ui(5444),
      vi = Ui(6831),
      Si = Ui(1366);

    function Pi(ii) {
      let {
        game: ui
      } = ii;
      const Ui = (0, Gi.is99NightsCrazyGamesBundle)() ? "large" : "small",
        ei = (0, Ii.c)(ui, Ui),
        Pi = (0, li.f)(ei),
        Di = void 0 !== Pi.blurhash;
      return (0, Si.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Pi.isLoading && !Di && (0, Si.jsx)(mi.e, {
          loaderType: "Secondary"
        }), !Pi.failed && (null !== Pi.src || Di) && (0, Si.jsx)("div", {
          className: Ri()("SchematicImage", vi.j, {
            SchematicImageFadeIn: Pi.fadeIn && !Di
          }),
          style: (0, vi.g)(Pi),
          children: (0, Si.jsx)(vi.d, {
            image: Pi
          })
        }), Pi.failed && (0, Si.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Si.jsx)(Wi.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8360: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(8324),
      li = Ui(1956),
      Gi = Ui(1470),
      Ii = Ui(6466),
      vi = Ui(6608),
      Si = Ui(1845),
      Pi = Ui(6469),
      Di = Ui(8369),
      Zi = Ui(8386),
      Xi = Ui(1366);

    function Qi(ii) {
      let {
        folderName: ui,
        onTexturePackUpdated: Ri,
        disabled: Qi = !1,
        maxFileSizeMb: zi,
        packOwner: Yi
      } = ii;
      const {
        t: di
      } = (0, Gi.H)(), [si, Oi] = (0, ei.useState)(!1), [ti, Ti] = (0, ei.useState)(null), [qi, gi] = (0, ei.useState)([]), ri = (0, ei.useRef)(null);
      async function ki(ii) {
        Oi(!0), gi([]), ri.current = null;
        try {
          const {
            texturePackJson: ui,
            warnings: ei
          } = await (0, Ii.l)(ii);
          if ("customGame" === Yi && (0, vi.l)(ui)) return void Ti(di(vi.e));
          if (void 0 !== zi) {
            const ii = JSON.stringify(ui).length / 1048576;
            if (ii > zi) return void Ti(di("customTexturePack:packTooBig", {
              size: ii.toFixed(1),
              max: zi
            }))
          }
          Ti(null);
          const Wi = ei.map((ii => {
            let {
              translationKey: ui,
              params: Ui
            } = ii;
            return (0, Di.i)(di, ui, Ui)
          }));
          gi(Wi), Ri(ui), ri.current = ui,
            function(ii, ui) {
              const ei = ii.modelOverrides;
              ei && Ui.e(298).then((() => Ui(39548))).then((Ui => {
                let {
                  packDisplayName: Ri,
                  refusedPackModels: Wi,
                  packModelSummary: mi
                } = Ui;
                const li = Ri(ii.metaData),
                  Gi = mi(li, Wi(li, ei, !1));
                Gi && ui(Gi)
              })).catch((ii => {
                console.error("Checking the texture pack's models failed:", ii)
              }))
            }(ui, (ii => {
              ri.current === ui && gi([...Wi, ii])
            }))
        } catch (ui) {
          if (ui instanceof Pi.e) {
            const ii = "customTexturePack:invalidPack" !== ui.translationKey || (0, Zi.h)() ? ui.translationKey : "customTexturePack:invalidPackZip";
            Ti((0, Di.i)(di, ii, ui.params))
          } else console.error("Couldn't read the texture pack", ui), Ti(di("customTexturePack:errorTitle"))
        } finally {
          Oi(!1)
        }
      }
      const {
        getRootProps: ji,
        getInputProps: ni,
        isDragActive: Vi,
        open: Hi
      } = (0, mi.b)({
        onDrop: ki,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Qi
      });
      return (0, Xi.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Xi.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [di("settingsMenu:customTextureWarning"), ".", (0, Xi.jsx)("br", {}), di("settingsMenu:viewDocumentation"), ":", " ", (0, Xi.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), ti && (0, Xi.jsxs)("div", {
          className: "CustomTextureError",
          children: [di("general:error"), ": ", ti]
        }), qi.length > 0 && (0, Xi.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Xi.jsx)("div", {
            children: di("customTexturePack:loadedWithSkips")
          }), qi.map((ii => (0, Xi.jsx)("div", {
            children: ii
          }, ii)))]
        }), (0, Xi.jsxs)("div", {
          ...ji({
            className: Wi()("CustomTextureFolderUpload", {
              ActiveDrag: Vi,
              Disabled: Qi
            })
          }),
          children: [(0, Xi.jsx)("input", {
            ...ni({
              webkitdirectory: "true"
            })
          }), si && (0, Xi.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Xi.jsx)(li.e, {})
          }), !si && !Vi && ui && (0, Xi.jsxs)(Xi.Fragment, {
            children: [(0, Xi.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Xi.jsx)(Si.e, {
                name: "folder-image"
              })
            }), (0, Xi.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: ui
            })]
          }), !si && (Vi || !ui) && (0, Xi.jsxs)(Xi.Fragment, {
            children: [(0, Xi.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Xi.jsx)(Si.e, {
                name: "up-from-bracket"
              })
            }), (0, Xi.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: di((0, Zi.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !si && (0, Xi.jsx)(Zi.e, {
            disabled: Qi,
            openFolderPicker: Hi,
            onFiles: ii => {
              ki(ii)
            }
          })]
        })]
      })
    }
  },
  8386: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      h: () => Ii
    });
    var ei = Ui(80),
      Ri = Ui(1939),
      Wi = Ui(1470),
      mi = Ui(121),
      li = Ui(6413),
      Gi = Ui(1366);

    function Ii() {
      return !(0, mi.isMobile)()
    }

    function vi(ii) {
      let {
        disabled: ui,
        openFolderPicker: Ui,
        onFiles: mi
      } = ii;
      const {
        t: vi
      } = (0, Wi.H)(), Si = (0, ei.useRef)(null);
      return (0, Gi.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Gi.jsx)("input", {
          ref: Si,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ii) {
            const ui = Array.from(ii.target.files);
            ii.target.value = "", mi(ui)
          }
        }), Ii() && (0, Gi.jsx)(Ri.e, {
          disabled: ui,
          onClick: Ui,
          children: vi("general:chooseFolder")
        }), (0, Gi.jsx)(Ri.e, {
          disabled: ui,
          onClick: () => {
            (0, li.e)(Si.current)
          },
          children: vi("general:chooseZip")
        })]
      })
    }
  },
  8357: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Xi,
      h: () => Qi
    });
    var ei = Ui(6466),
      Ri = Ui(3057),
      Wi = Ui(80),
      mi = Ui(1320),
      li = Ui.n(mi),
      Gi = Ui(1557),
      Ii = Ui(1956),
      vi = Ui(6464),
      Si = Ui(1803),
      Pi = Ui(8360),
      Di = Ui(8391),
      Zi = Ui(1366);

    function Xi() {
      var ii;
      const [, ui] = (0, Wi.useReducer)((ii => ii + 1), 0);

      function Ui(ii) {
        vi.b.setFromJson(ii, "player");
        const Ui = vi.b.saveTexturePack(),
          ei = vi.b.toJson();
        Ui.then((ii => {
          ii && (0, Di.b)(ei)
        })), ui()
      }
      async function mi(ii) {
        if (vi.b.getId() !== ii.metaData.id) {
          if (vi.b.getId() === Ri.m.CUSTOM && vi.b.getFromFolderName()) {
            const ii = Si.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ii.getResult()) return
          }
          Ui(ii)
        }
      }
      const li = ei.b,
        Gi = [li, ...Object.values(Ri.m).filter((ii => ii !== li))];
      return (0, Zi.jsx)(Zi.Fragment, {
        children: (0, Zi.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Zi.jsx)("div", {
            className: "TexturePackList",
            children: Gi.map((ii => (0, Zi.jsx)(Qi, {
              id: ii,
              isSelected: ii === vi.b.getId(),
              setSelected: mi
            }, ii)))
          }), vi.b.getId() === Ri.m.CUSTOM && (0, Zi.jsx)(Pi.c, {
            folderName: null !== (ii = vi.b.getFromFolderName()) && void 0 !== ii ? ii : null,
            onTexturePackUpdated: function(ii) {
              Ui(ii)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Qi(ii) {
      let {
        id: ui,
        isSelected: Ui,
        setSelected: mi,
        disabled: vi = !1
      } = ii;
      const [Si, Pi] = (0, Wi.useState)(!0), [Di, Xi] = (0, Wi.useState)(""), [Qi, zi] = (0, Wi.useState)(""), [Yi, di] = (0, Wi.useState)(""), si = (0, Wi.useRef)({});
      return (0, Wi.useEffect)((() => {
        (0, ei.j)(ui).then((ii => {
          var ui;
          ii && (si.current = ii, Pi(!1), Xi(si.current.metaData.name), zi(si.current.metaData.author), di(null !== (ui = si.current.metaData.previewImage) && void 0 !== ui ? ui : ""))
        })).catch((ii => {
          console.warn(`Failed to fetch texture pack ${ui}`, ii)
        }))
      }), [ui]), (0, Zi.jsxs)(Gi.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": vi || void 0,
        className: li()("TexturePack", {
          Selected: Ui,
          Custom: ui === Ri.m.CUSTOM,
          Disabled: vi
        }),
        onClick: () => {
          Si || vi || mi(si.current)
        },
        children: [(0, Zi.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Yi ? `url(${Yi})` : void 0
          }
        }), Si && (0, Zi.jsx)("div", {
          className: "TexturePackName",
          children: (0, Zi.jsx)(Ii.e, {})
        }), !Si && Di && (0, Zi.jsx)("div", {
          className: "TexturePackName",
          children: Di
        }), !Si && Qi && (0, Zi.jsx)("div", {
          className: "TexturePackAuthor",
          children: Qi
        })]
      })
    }
  },
  8369: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      g: () => mi,
      i: () => Wi
    });
    var ei = Ui(8378);
    const Ri = [ii => ii.strict ? "strict" : "nonStrict", ii => ii.program];

    function Wi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ei = {};
      for (const Ri in Ui) ei[Ri] = `\0${Ri}\0`;
      return ii(ui, ei).replace(/\0(\w+)\0/g, ((ii, ui) => Ui[ui]))
    }

    function mi(ii) {
      return null === ii.file ? null : ii.line > 0 ? `${ii.file}:${ii.line}` : ii.file
    }

    function li(ii) {
      const ui = new Map(ii.map((ii => [Gi(ii).join("."), ii])));
      if (0 === ui.size) return [];
      const Ui = vi([...ui.values()]);
      return 0 === Ui[0].length ? [] : Ui
    }

    function Gi(ii) {
      return Ri.map((ui => ui(ii)))
    }
    const Ii = Ri.map((ii => new Set(ei.e.map(ii)).size));

    function vi(ii) {
      const ui = Ri.map((ui => new Set(ii.map(ui)))),
        Ui = ui.reduce(((ii, ui) => ii * ui.size), 1),
        ei = ui.every(((ii, ui) => 1 === ii.size || ii.size === Ii[ui]));
      if (Ui === ii.length && ei) return [Ri.filter(((ii, Ui) => 1 === ui[Ui].size)).map((ui => ui(ii[0])))];
      let Wi = null;
      for (let mi = 0; mi < Ri.length; mi++) {
        if (1 === ui[mi].size) continue;
        const Ui = Si(ii, Ri[mi]).flatMap(vi);
        (null === Wi || Ui.length < Wi.length) && (Wi = Ui)
      }
      return Wi
    }

    function Si(ii, ui) {
      const Ui = new Map;
      for (const Ri of ii) {
        var ei;
        const ii = ui(Ri);
        Ui.set(ii, [...null !== (ei = Ui.get(ii)) && void 0 !== ei ? ei : [], Ri])
      }
      return [...Ui.values()]
    }
  },
  38902: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      f: () => Si
    });
    var ei = Ui(1557),
      Ri = (Ui(80), Ui(1320)),
      Wi = Ui.n(Ri),
      mi = Ui(7387),
      li = Ui(476),
      Gi = Ui(1470),
      Ii = Ui(1366);

    function vi(ii) {
      let {
        value: ui,
        onChange: Ui,
        showAll: Ri,
        disabled: vi = !1
      } = ii;
      const {
        t: Si
      } = (0, Gi.H)();
      return (0, Ii.jsxs)("div", {
        className: Wi()("BloxdForm GamemodeForm", {
          BasicOptions: !Ri
        }),
        children: [(0, Ii.jsx)("div", {
          className: "SectionTitle",
          children: Si("classic:defaultGamemode")
        }), (0, Ii.jsx)(ei.e, {
          level: 2,
          className: "SectionBody",
          children: mi.D.map((ii => Ri || (0, mi.v)(ii) ? (0, Ii.jsx)("button", {
            type: "button",
            className: Wi()("WorldGamemode", {
              Selected: ui === ii
            }),
            disabled: vi,
            onClick: () => {
              Ui(ii)
            },
            style: {
              "--background-image": `url(${li.I[ii]})`
            },
            children: li.E[ii]
          }, ii) : null))
        })]
      })
    }

    function Si(ii) {
      let {
        mapTypes: ui,
        value: Ui,
        onChange: Ri,
        showAll: vi,
        disabled: Si = !1,
        children: Pi
      } = ii;
      const {
        t: Di
      } = (0, Gi.H)();
      return (0, Ii.jsxs)("div", {
        className: Wi()("BloxdForm MapTypeForm", {
          BasicOptions: !vi
        }),
        children: [(0, Ii.jsx)("div", {
          className: "SectionTitle",
          children: Di("customLobby:mapType")
        }), (0, Ii.jsx)(ei.e, {
          level: 2,
          className: "SectionBody",
          children: ui.map((ii => vi || (0, mi.z)(ii) ? (0, Ii.jsx)("button", {
            type: "button",
            className: Wi()("MapType", {
              Selected: Ui === ii
            }),
            disabled: Si,
            onClick: () => {
              Ri(ii)
            },
            style: {
              "--background-image": `url(${li.n[ii]})`
            },
            children: li.k[ii]
          }, ii) : null))
        }), Pi]
      })
    }
  },
  8378: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei.h,
      e: () => Ri,
      i: () => ei.p
    });
    var ei = Ui(8383);
    const Ri = [!1, !0].flatMap((ii => ["terrain", "liquid", "model", "sky"].map((ui => ({
      strict: ii,
      program: ui
    })))))
  },
  8393: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return mi(ii, ui)
    }

    function Ri(ii, ui) {
      return mi(Wi(ii), Wi(ui))
    }

    function Wi(ii) {
      var ui, Ui, ei, Ri, Wi;
      return {
        textureOverrides: null !== (ui = ii.textureOverrides) && void 0 !== ui ? ui : {},
        modelOverrides: null !== (Ui = ii.modelOverrides) && void 0 !== Ui ? Ui : {},
        skyBoxes: null !== (ei = ii.skyBoxes) && void 0 !== ei ? ei : {},
        customCss: null !== (Ri = ii.customCss) && void 0 !== Ri ? Ri : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Wi = ii.animations) && void 0 !== Wi ? Wi : {}
      }
    }

    function mi(ii, ui) {
      if (ii === ui) return !0;
      if ("object" !== typeof ii || "object" !== typeof ui || null === ii || null === ui || Array.isArray(ii) !== Array.isArray(ui)) return !1;
      const Ui = ii,
        ei = ui,
        Ri = Object.keys(Ui);
      return Ri.length === Object.keys(ei).length && Ri.every((ii => Object.prototype.hasOwnProperty.call(ei, ii) && mi(Ui[ii], ei[ii])))
    }
    Ui.d(ui, {
      d: () => Ri,
      g: () => ei
    })
  },
  8391: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      e: () => li
    });
    var ei = Ui(3057),
      Ri = Ui(8393);
    let Wi = null;

    function mi(ii) {
      Wi = {
        pack: ii.metaData.id === ei.c ? null : ii
      }
    }

    function li(ii) {
      return !(null === Wi || !(0, Ri.g)(Wi.pack, ii)) && (Wi = null, !0)
    }
  },
  8339: (ii, ui, Ui) => {
    var ei = Ui(8345);

    function Ri() {}

    function Wi() {}
    Wi.resetWarningCache = Ri, ii.exports = function() {
      function ii(ii, ui, Ui, Ri, Wi, mi) {
        if (mi !== ei) {
          var li = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw li.name = "Invariant Violation", li
        }
      }

      function ui() {
        return ii
      }
      ii.isRequired = ii;
      var Ui = {
        array: ii,
        bigint: ii,
        bool: ii,
        func: ii,
        number: ii,
        object: ii,
        string: ii,
        symbol: ii,
        any: ii,
        arrayOf: ui,
        element: ii,
        elementType: ii,
        instanceOf: ui,
        node: ii,
        objectOf: ui,
        oneOf: ui,
        oneOfType: ui,
        shape: ui,
        exact: ui,
        checkPropTypes: Wi,
        resetWarningCache: Ri
      };
      return Ui.PropTypes = Ui, Ui
    }
  },
  8330: (ii, ui, Ui) => {
    ii.exports = Ui(8339)()
  },
  8345: ii => {
    ii.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38891: () => {},
  8383: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Pi,
      c: () => li,
      e: () => mi,
      h: () => ei,
      j: () => Xi,
      n: () => Si,
      p: () => Ri,
      s: () => Wi,
      w: () => Ii,
      z: () => vi
    });
    const ei = 5;

    function Ri(ii) {
      return ii === ei
    }

    function Wi(ii) {
      return [...ii.features]
    }
    const mi = 262144,
      li = 256,
      Gi = 256;

    function Ii(ii) {
      if ("object" !== typeof ii || null === ii || Array.isArray(ii)) return "The pack has no files.";
      const ui = [];
      for (const [Ui, ei] of Object.entries(ii)) {
        if ("string" !== typeof ei) return `${Ui} isn't text.`;
        ui.push({
          path: Ui,
          source: ei
        })
      }
      return ui.sort(((ii, ui) => Si(ii.path, ui.path))),
        function(ii) {
          if (0 === ii.length) return "The pack has no .wgsl files.";
          if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
          const ui = new Set;
          for (const {
              path: Ui
            }
            of ii) {
            const ii = Di(Ui);
            if (null !== ii) return ii;
            if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
            ui.add(Ui)
          }
          return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
        }(ui) ?? ui
    }

    function vi(ii) {
      const ui = {};
      for (const Ui of ii) ui[Ui.path] = Ui.source;
      return ui
    }

    function Si(ii, ui) {
      return ii < ui ? -1 : ii > ui ? 1 : 0
    }

    function Pi(ii) {
      const ui = new TextEncoder;
      let Ui = 0;
      for (const {
          source: ei
        }
        of ii) Ui += ui.encode(ei).byteLength;
      return Ui
    }

    function Di(ii) {
      if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
      if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
      if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
      return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
    }
    const Zi = /^(.*)\[rot\[([1-4])$/;

    function Xi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const ei = new Map;
      ui.forEach(((ii, ui) => {
        let {
          numAnimStates: Ui,
          animStartIdx: Ri
        } = ii;
        for (let Wi = 1; Wi < Ui; Wi++) ei.set(Ri + Wi - 1, ui)
      }));
      const Ri = Object.entries(ii),
        Wi = new Map;
      for (const [Xi, Qi] of Ri) {
        const ii = Zi.exec(Xi);
        "1" === ii?.[2] && Wi.set(ii[1], Qi + 1)
      }
      const mi = ii => {
          const ui = Zi.exec(ii);
          return ui && Wi.has(ui[1]) ? {
            root: ui[1],
            rotation: Number(ui[2]) - 1
          } : null
        },
        li = new Set(Ri.map((ii => {
          let [ui] = ii;
          return mi(ui)?.root ?? ui
        }))),
        Gi = (ii, Ui) => {
          const ei = ii.replace(/_?0$/, "");
          return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
        },
        Ii = new Map;
      for (const [Zi, Xi] of Ri) Ii.set(Xi, Gi(mi(Zi)?.root ?? Zi, Xi));
      const vi = Ri.reduce(((ii, ui) => {
          let [, Ui] = ui;
          return Math.max(ii, Ui + 1)
        }), 0),
        Si = Array.from({
          length: vi
        }, ((ii, ui) => ({
          id: ui + 1,
          rotation: 0
        }))),
        Pi = new Map,
        Di = new Map;
      for (const [Zi, Xi] of Ri) {
        const ii = mi(Zi),
          ui = ei.get(Xi);
        if (void 0 !== ui) {
          const Ui = Ii.get(ui);
          Di.set(Zi, {
            name: Zi,
            texture: Ui,
            kind: "frame"
          }), ii && !Di.has(ii.root) && Di.set(ii.root, {
            name: ii.root,
            texture: Ui,
            kind: "frame"
          });
          continue
        }
        const Ui = Ii.get(Xi),
          Ri = ii?.root ?? Zi;
        if (Ui !== Ri && Di.set(Ri, {
            name: Ri,
            texture: Ui,
            kind: "frame"
          }), ii) {
          const ui = Wi.get(ii.root);
          Si[Xi] = {
            id: ui,
            rotation: ii.rotation
          }, Pi.set(Ui, ui), Di.set(Zi, {
            name: Zi,
            texture: Ui,
            kind: "rotation"
          })
        } else Pi.set(Ui, Xi + 1)
      }
      for (const Zi of Pi.keys()) Di.delete(Zi);
      for (const [Zi, Xi] of Ui) {
        const ii = Pi.get(Xi);
        void 0 === ii || Pi.has(Zi) || (Pi.set(Zi, ii), Di.delete(Zi))
      }
      return {
        named: [...Pi].sort(((ii, ui) => {
          let [Ui] = ii, [ei] = ui;
          return Ui < ei ? -1 : Ui > ei ? 1 : 0
        })).map((ii => {
          let [ui, Ui] = ii;
          return {
            name: ui,
            id: Ui
          }
        })),
        aliases: [...Di.values()],
        layers: Si
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);