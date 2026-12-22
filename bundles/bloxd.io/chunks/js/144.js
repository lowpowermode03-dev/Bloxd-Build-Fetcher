export const id = 144;
export const ids = [144];
export const modules = {
  38742: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      CreateCustomLobby: () => Dk
    });
    var Qk = Gk(1500),
      hk = (Gk(38751), Gk(7066)),
      ck = Gk(68),
      xk = Gk(2214),
      Hk = Gk(1291),
      Jk = Gk.n(Hk),
      dk = Gk(5296),
      Zk = Gk(1362),
      jk = Gk(1439),
      Mk = Gk(3070),
      nk = Gk(1913),
      ek = Gk(38753),
      Xk = Gk(1424),
      Uk = Gk(128),
      gk = Gk(1976),
      lk = Gk(19),
      pk = Gk(1919),
      qk = Gk(745),
      Ck = Gk(7941),
      Rk = Gk(131),
      Pk = Gk(767),
      Lk = Gk(434),
      ik = Gk(7949),
      Ik = Gk(1807),
      Tk = Gk(38760),
      vk = Gk(38766),
      Sk = Gk(1533),
      uk = Gk(1322);

    function Dk(kk) {
      var mk, Gk, Hk, Dk;
      let {
        gameNameWithVariation: ak,
        close: wk,
        initialDefaultGamemode: Ek
      } = kk;
      const {
        t: Yk
      } = (0, Xk.F)(), Ok = (0, gk.useNavigatePreserveSearch)(), [Kk, bk] = (0, ck.useState)("Enter"), [tk, Bk] = (0, ck.useState)(""), Nk = ck.useRef(null), Wk = null === (mk = Rk.e[ak]) || void 0 === mk ? void 0 : mk.showWorldsInsteadOfCustomLobbies, Vk = Wk ? 1 : null === (Gk = Rk.e[ak]) || void 0 === Gk ? void 0 : Gk.customLobbyCustomSchematicLimit, [zk, Ak] = (0, ck.useState)(!Wk);
      Ek || (Ek = "classic_creative" === ak || "classic_creativeFlat" === ak ? "creative" : "classic" === ak ? "peaceful" : "survival");
      const yk = {
        baseOptions: {
          gameNameWithVariation: Wk ? "classic" : ak,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === ak ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Wk && (yk.worldOptions = {
        defaultGamemode: Ek,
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
      const [Fk, fk] = (0, ck.useState)(yk), [rk, sk] = (0, ck.useState)(null);

      function km(kk, mk) {
        fk({
          ...Fk,
          baseOptions: {
            ...Fk.baseOptions,
            [kk]: mk
          }
        })
      }

      function mm(kk, mk) {
        fk({
          ...Fk,
          listedOptions: {
            ...Fk.listedOptions,
            [kk]: mk
          }
        })
      }

      function Gm(kk, mk) {
        fk({
          ...Fk,
          worldOptions: {
            ...Fk.worldOptions,
            [kk]: mk
          }
        })
      }

      function Qm(kk) {
        fk({
          ...Fk,
          mapOptions: {
            ...Fk.mapOptions,
            ...kk
          }
        })
      }(0, ck.useEffect)((() => {
        Mk.b.getNewStarterName().then((kk => {
          fk((mk => "" !== mk.baseOptions.name ? mk : {
            ...mk,
            baseOptions: {
              ...mk.baseOptions,
              name: kk
            }
          }))
        })).catch((kk => {
          console.error("Error getting new starter name:", kk)
        }))
      }), []), (0, ck.useEffect)((() => {
        "customSchematic" === Fk.mapOptions.mapType && null === rk && (0, Zk.postJsonWithMetricsCookiesAndJsonResponse)(`${jk.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((kk => {
          sk(kk)
        }))
      }), [Fk.mapOptions.mapType, rk]);
      const hm = {
          tpRequests: {
            isEnabled: () => !Fk.worldOptions.disableTpRequests,
            pT: kk => {
              Gm("disableTpRequests", !kk)
            }
          },
          spawnProtection: {
            isEnabled: () => Fk.worldOptions.spawnProtection,
            pT: kk => {
              Gm("spawnProtection", kk)
            }
          },
          spawnReset: {
            isEnabled: () => Fk.worldOptions.enableSpawnReset,
            pT: kk => {
              Gm("enableSpawnReset", kk)
            }
          },
          smpMarketplace: {
            isEnabled: () => Fk.worldOptions.enableSmpMarketplace,
            pT: kk => {
              Gm("enableSmpMarketplace", kk)
            }
          },
          survivalGuns: {
            isEnabled: () => Fk.worldOptions.enableSurvivalGuns,
            pT: kk => {
              Gm("enableSurvivalGuns", kk)
            }
          },
          fallDamage: {
            isEnabled: () => !Fk.worldOptions.disableFallDamage,
            pT: kk => {
              Gm("disableFallDamage", !kk)
            }
          },
          dayNight: {
            isEnabled: () => Fk.worldOptions.enableDayNight,
            pT: kk => {
              Gm("enableDayNight", kk)
            }
          }
        },
        cm = "Enter" !== Kk,
        xm = (0, uk.jsx)(Ck.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Kk,
          children: (0, uk.jsx)(xk.d, {
            domRef: Nk,
            onValueChange: (kk, mk) => {
              const Gk = (0, Lk.W)(kk);
              km("name", Gk), Nk.current.value = Gk
            },
            maxLength: Lk.w,
            defaultValue: Fk.baseOptions.name
          })
        });
      return (0, uk.jsxs)("div", {
        className: Jk()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Kk,
          AdvancedMode: zk
        }),
        children: [(0, uk.jsx)(Sk.d, {
          children: Yk(Wk ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === Kk && (0, uk.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, uk.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, uk.jsx)(Ik.c, {
              name: "check"
            }), (0, uk.jsx)(pk.c, {})]
          }), (0, uk.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, uk.jsx)(nk.k, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, lk.l)("worldCreation"), Ok((0, Uk.b)(ak, Fk.baseOptions.name))
              },
              children: Yk("homePage:joinLobbyName", {
                lobbyName: Fk.baseOptions.name
              })
            })
          })]
        }), (0, uk.jsx)(vk.b, {
          locked: cm,
          children: (0, uk.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!zk && xm, zk && (0, uk.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, uk.jsx)("div", {
                className: "SectionTitle",
                children: Yk("customLobby:generalOptions")
              }), (0, uk.jsxs)(Qk.c, {
                level: 2,
                className: "SectionBody",
                children: [xm, (0, uk.jsx)(Ck.g, {
                  label: "customLobby:visibility",
                  circleInfoText: Yk("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)(dk.b, {
                    options: hk.m.map((kk => ({
                      value: kk,
                      label: hk.f[kk]
                    }))),
                    value: Fk.baseOptions.visibility,
                    onChange: kk => {
                      km("visibility", kk.value)
                    }
                  })
                })]
              })]
            }), Wk && (0, uk.jsx)(Tk.e, {
              value: Fk.worldOptions.defaultGamemode,
              onChange: kk => {
                Gm("defaultGamemode", kk)
              },
              showAll: zk,
              disabled: cm
            }), (Wk || !(0, qk.F)(Vk) && Vk > 0) && (0, uk.jsx)(Tk.g, {
              mapTypes: Wk ? hk.z : hk.k,
              value: Fk.mapOptions.mapType,
              onChange: kk => {
                const mk = {
                  mapType: kk
                };
                "customSchematic" !== kk && (mk.schematicIdList = []), Qm(mk)
              },
              showAll: zk,
              disabled: cm,
              children: "customSchematic" === Fk.mapOptions.mapType && (0, uk.jsxs)(uk.Fragment, {
                children: [(0, uk.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Wk && Yk("customLobby:selectWorldSchematic"), !Wk && Yk("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Vk
                  })]
                }), (0, uk.jsx)("div", {
                  className: Jk()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Kk
                  }),
                  children: (0, uk.jsx)(ek.c, {
                    loading: null === rk,
                    schematics: null !== rk && void 0 !== rk ? rk : [],
                    onSchematicPicked: function(kk) {
                      const mk = Fk.mapOptions.schematicIdList;
                      if (mk.includes(kk.schematicId)) Qm({
                        schematicIdList: mk.filter((mk => mk !== kk.schematicId))
                      });
                      else {
                        if (Vk && Fk.mapOptions.schematicIdList.length >= Vk) return;
                        Qm({
                          schematicIdList: [...Fk.mapOptions.schematicIdList, kk.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Fk.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), zk && (0, uk.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, uk.jsx)("div", {
                className: "SectionTitle",
                children: Yk("customLobby:listedOptions")
              }), (0, uk.jsxs)(Qk.c, {
                level: 2,
                className: "SectionBody",
                children: [(0, uk.jsx)(Ck.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)(xk.d, {
                    onValueChange: (kk, mk) => {
                      mm("description", kk)
                    },
                    maxLength: 100,
                    defaultValue: Fk.listedOptions.description
                  })
                }), (0, uk.jsx)(Ck.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)(Qk.c, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, uk.jsx)("input", {
                      type: "color",
                      value: Fk.listedOptions.color,
                      onChange: kk => {
                        mm("color", kk.target.value)
                      }
                    })
                  })
                }), (0, uk.jsx)(Ck.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)(xk.d, {
                    onValueChange: (kk, mk) => {
                      mm("emojis", kk)
                    },
                    maxLength: 6,
                    defaultValue: Fk.listedOptions.emojis
                  })
                })]
              })]
            }), zk && Wk && (0, uk.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, uk.jsx)("div", {
                className: "SectionTitle",
                children: Yk("customLobby:advancedOptions")
              }), (0, uk.jsxs)(Qk.c, {
                level: 2,
                className: "SectionBody",
                children: [(0, uk.jsx)(Ck.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)(xk.d, {
                    onValueChange: (kk, mk) => {
                      Gm("worldGenSeed", kk)
                    },
                    maxLength: Lk.w
                  })
                }), (0, uk.jsx)(Ck.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)(Ck.c, {
                    checked: Fk.worldOptions.disableProtectors,
                    setChecked: kk => {
                      Gm("disableProtectors", kk)
                    }
                  })
                }), (0, uk.jsx)(Ck.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)(Ck.c, {
                    checked: Fk.worldOptions.disableTribeCreation,
                    setChecked: kk => {
                      Gm("disableTribeCreation", kk)
                    }
                  })
                }), (0, uk.jsx)(Ck.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)("input", {
                    type: "number",
                    max: Pk.K,
                    value: null !== (Hk = Fk.worldOptions.voidDeathHeight) && void 0 !== Hk ? Hk : "",
                    onChange: kk => {
                      const mk = parseInt(kk.target.value);
                      Gm("voidDeathHeight", isNaN(mk) ? null : mk)
                    }
                  })
                }), (0, uk.jsx)(Ck.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)(Ck.c, {
                    checked: Fk.worldOptions.disableLobbySpawn,
                    setChecked: kk => {
                      Gm("disableLobbySpawn", kk)
                    }
                  })
                }), (0, uk.jsx)(Ck.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)("input", {
                    type: "number",
                    min: Pk.U,
                    max: Pk.M,
                    value: null !== (Dk = Fk.worldOptions.worldBorder) && void 0 !== Dk ? Dk : "",
                    onChange: kk => {
                      const mk = parseInt(kk.target.value);
                      Gm("worldBorder", isNaN(mk) ? null : mk)
                    }
                  })
                }), (0, uk.jsx)(Ck.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)(Ck.c, {
                    checked: Fk.worldOptions.disableMobs,
                    setChecked: kk => {
                      Gm("disableMobs", kk)
                    }
                  })
                }), (0, uk.jsx)(Ck.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== Kk,
                  children: (0, uk.jsx)(Ck.c, {
                    checked: !0 === Fk.worldOptions.disableReplays,
                    setChecked: kk => {
                      Gm("disableReplays", kk)
                    }
                  })
                })]
              })]
            }), Wk && (0, uk.jsx)(ik.e, {
              callbacks: hm,
              disabled: "Enter" !== Kk,
              advancedMode: zk
            })]
          })
        }), (0, uk.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, uk.jsx)(nk.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Kk,
            onClick: () => {
              !async function() {
                if ("Enter" === Kk) {
                  bk("Loading"), Bk("");
                  try {
                    await Mk.b.createCustomLobby(Fk), bk("Success")
                  } catch (kk) {
                    Bk(kk.message), console.error(kk.message), bk("Enter")
                  }
                }
              }()
            },
            children: Yk("general:create")
          }), Wk && (0, uk.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": cm || void 0,
            children: (0, uk.jsx)(Ck.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: cm,
              onLabelClick: () => {
                Ak(!zk)
              },
              children: (0, uk.jsx)(Ck.c, {
                checked: zk,
                setChecked: Ak
              })
            })
          }), tk && (0, uk.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: tk
          })]
        })]
      })
    }
  },
  38766: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(7014),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        locked: mk,
        children: Gk
      } = kk;
      const Qk = (0, ck.useRef)(null),
        Jk = (0, xk.d)(Qk, "y");
      return (0, Hk.jsx)("div", {
        ref: Qk,
        className: hk()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Jk.before,
          CreateCustomLobbyBodyMoreBelow: Jk.after
        }),
        "data-pad-ignore": mk || void 0,
        children: Gk
      })
    }
  },
  38753: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Mk,
      e: () => ek
    });
    var Qk = Gk(68),
      hk = Gk(1757),
      ck = Gk(1424),
      xk = Gk(1922),
      Hk = Gk(6471),
      Jk = Gk(7932),
      dk = Gk(1500),
      Zk = Gk(1533),
      jk = Gk(1322);

    function Mk(kk) {
      let {
        loading: mk,
        schematics: Gk,
        onSchematicPicked: Qk,
        selectedSchematicIdList: hk = [],
        disableAutoExport: Jk
      } = kk;
      const {
        t: dk
      } = (0, ck.F)();
      return (0, jk.jsxs)("div", {
        className: "SchematicList",
        children: [mk && (0, jk.jsx)(xk.b, {}), !mk && 0 === Gk.length && (0, jk.jsx)("div", {
          className: "NoSchematicsText",
          children: dk("worldBuilder:noSavedSchematic")
        }), !mk && Gk.map((kk => (0, jk.jsx)(Hk.c, {
          source: {
            type: "schematic",
            schematic: kk
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Qk(kk)
          },
          isSelected: hk.includes(kk.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: kk.isAutoExported && Jk,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, kk.schematicId)))]
      })
    }

    function nk(kk) {
      let {
        ownedSchematics: mk,
        currentWorldSchematicId: Gk,
        onClose: hk
      } = kk;
      const {
        t: xk
      } = (0, ck.F)(), [Hk, nk] = (0, Qk.useState)(null);
      return (0, jk.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Hk && (0, jk.jsxs)(jk.Fragment, {
          children: [(0, jk.jsx)(Zk.d, {
            role: "heading",
            "aria-level": 1,
            children: xk("worldBuilder:schematicList")
          }), (0, jk.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, jk.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: xk("worldBuilder:clickSchematicForOptions")
            }), (0, jk.jsx)(dk.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, jk.jsx)(Mk, {
                loading: !1,
                schematics: mk,
                onSchematicPicked: kk => {
                  nk(kk)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Hk && (0, jk.jsx)(Jk.j, {
          schematic: Hk,
          inSourceWorld: Hk.schematicId === Gk,
          onSchematicUpdate: kk => {
            nk(kk)
          },
          onClose: () => {
            nk(null), hk()
          }
        })]
      })
    }

    function ek(kk) {
      let {
        ownedSchematics: mk,
        currentWorldSchematicId: Gk,
        onClose: Qk
      } = kk;
      hk.NotificationProvider.showCustomPopup({
        body: kk => (0, jk.jsx)(nk, {
          ownedSchematics: mk,
          currentWorldSchematicId: Gk,
          onClose: kk
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Qk,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7909: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1807),
      xk = Gk(1922),
      Hk = Gk(5240),
      Jk = Gk(822),
      dk = Gk(5189),
      Zk = Gk(6507),
      jk = Gk(1322);

    function Mk(kk) {
      let {
        game: mk
      } = kk;
      const Gk = (0, Jk.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Qk = (0, dk.c)(mk, Gk),
        Mk = (0, Hk.e)(Qk),
        nk = void 0 !== Mk.blurhash;
      return (0, jk.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Mk.isLoading && !nk && (0, jk.jsx)(xk.b, {
          loaderType: "Secondary"
        }), !Mk.failed && (null !== Mk.src || nk) && (0, jk.jsx)("div", {
          className: hk()("SchematicImage", Zk.f, {
            SchematicImageFadeIn: Mk.fadeIn && !nk
          }),
          style: (0, Zk.d)(Mk),
          children: (0, jk.jsx)(Zk.b, {
            image: Mk
          })
        }), Mk.failed && (0, jk.jsx)("div", {
          className: "SchematicImageError",
          children: (0, jk.jsx)(ck.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8039: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Uk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(7991),
      Hk = Gk(1922),
      Jk = Gk(1424),
      dk = Gk(6147),
      Zk = Gk(6296),
      jk = Gk(1807),
      Mk = Gk(6154),
      nk = Gk(8048),
      ek = Gk(8064),
      Xk = Gk(1322);

    function Uk(kk) {
      let {
        folderName: mk,
        onTexturePackUpdated: hk,
        disabled: Uk = !1,
        maxFileSizeMb: gk,
        packOwner: lk
      } = kk;
      const {
        t: pk
      } = (0, Jk.F)(), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(null), Ik = (0, Qk.useRef)(null);
      async function Tk(kk) {
        Ck(!0);
        try {
          const mk = await (0, dk.o)(kk);
          if ("customGame" === lk && (0, Zk.h)(mk)) return void Pk(pk(Zk.b));
          if (void 0 !== gk) {
            const kk = JSON.stringify(mk).length / 1048576;
            if (kk > gk) return void Pk(pk("customTexturePack:packTooBig", {
              size: kk.toFixed(1),
              max: gk
            }))
          }
          Pk(null), ik(null), hk(mk), Ik.current = mk,
            function(kk, mk) {
              const Qk = kk.modelOverrides;
              Qk && Gk.e(298).then((() => Gk(39384))).then((Gk => {
                let {
                  packDisplayName: hk,
                  refusedPackModels: ck,
                  packModelSummary: xk
                } = Gk;
                const Hk = hk(kk.metaData);
                mk(xk(Hk, ck(Hk, Qk, !1)))
              })).catch((kk => {
                console.error("Checking the texture pack's models failed:", kk)
              }))
            }(mk, (kk => {
              Ik.current === mk && ik(kk)
            }))
        } catch (mk) {
          if (mk instanceof Mk.d) {
            const kk = "customTexturePack:invalidPack" !== mk.translationKey || (0, ek.d)() ? mk.translationKey : "customTexturePack:invalidPackZip";
            Pk((0, nk.i)(pk, kk, mk.params))
          } else console.error("Couldn't read the texture pack", mk), Pk(pk("customTexturePack:errorTitle"))
        } finally {
          Ck(!1)
        }
      }
      const {
        getRootProps: vk,
        getInputProps: Sk,
        isDragActive: uk,
        open: Dk
      } = (0, xk.d)({
        onDrop: Tk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Uk
      });
      return (0, Xk.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Xk.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [pk("settingsMenu:customTextureWarning"), ".", (0, Xk.jsx)("br", {}), pk("settingsMenu:viewDocumentation"), ":", " ", (0, Xk.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Rk && (0, Xk.jsxs)("div", {
          className: "CustomTextureError",
          children: [pk("general:error"), ": ", Rk]
        }), Lk && (0, Xk.jsx)("div", {
          className: "CustomTextureError",
          children: Lk
        }), (0, Xk.jsxs)("div", {
          ...vk({
            className: ck()("CustomTextureFolderUpload", {
              ActiveDrag: uk,
              Disabled: Uk
            })
          }),
          children: [(0, Xk.jsx)("input", {
            ...Sk({
              webkitdirectory: "true"
            })
          }), qk && (0, Xk.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Xk.jsx)(Hk.b, {})
          }), !qk && !uk && mk && (0, Xk.jsxs)(Xk.Fragment, {
            children: [(0, Xk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Xk.jsx)(jk.c, {
                name: "folder-image"
              })
            }), (0, Xk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: mk
            })]
          }), !qk && (uk || !mk) && (0, Xk.jsxs)(Xk.Fragment, {
            children: [(0, Xk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Xk.jsx)(jk.c, {
                name: "up-from-bracket"
              })
            }), (0, Xk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: pk((0, ek.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !qk && (0, Xk.jsx)(ek.b, {
            disabled: Uk,
            openFolderPicker: Dk,
            onFiles: kk => {
              Tk(kk)
            }
          })]
        })]
      })
    }
  },
  8064: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      d: () => dk
    });
    var Qk = Gk(68),
      hk = Gk(1913),
      ck = Gk(1424),
      xk = Gk(110),
      Hk = Gk(6081),
      Jk = Gk(1322);

    function dk() {
      return !(0, xk.isMobile)()
    }

    function Zk(kk) {
      let {
        disabled: mk,
        openFolderPicker: Gk,
        onFiles: xk
      } = kk;
      const {
        t: Zk
      } = (0, ck.F)(), jk = (0, Qk.useRef)(null);
      return (0, Jk.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Jk.jsx)("input", {
          ref: jk,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(kk) {
            const mk = Array.from(kk.target.files);
            kk.target.value = "", xk(mk)
          }
        }), dk() && (0, Jk.jsx)(hk.d, {
          disabled: mk,
          onClick: Gk,
          children: Zk("general:chooseFolder")
        }), (0, Jk.jsx)(hk.d, {
          disabled: mk,
          onClick: () => {
            (0, Hk.f)(jk.current)
          },
          children: Zk("general:chooseZip")
        })]
      })
    }
  },
  8032: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Xk,
      g: () => Uk
    });
    var Qk = Gk(6147),
      hk = Gk(3021),
      ck = Gk(68),
      xk = Gk(1291),
      Hk = Gk.n(xk),
      Jk = Gk(1500),
      dk = Gk(1922),
      Zk = Gk(6143),
      jk = Gk(1757),
      Mk = Gk(8039),
      nk = Gk(8072),
      ek = Gk(1322);

    function Xk() {
      var kk;
      const [, mk] = (0, ck.useReducer)((kk => kk + 1), 0);

      function Gk(kk) {
        Zk.b.setFromJson(kk, "player");
        const Gk = Zk.b.saveTexturePack(),
          Qk = Zk.b.toJson();
        Gk.then((kk => {
          kk && (0, nk.d)(Qk)
        })), mk()
      }
      async function xk(kk) {
        if (Zk.b.getId() !== kk.metaData.id) {
          if (Zk.b.getId() === hk.o.CUSTOM && Zk.b.getFromFolderName()) {
            const kk = jk.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await kk.getResult()) return
          }
          Gk(kk)
        }
      }
      const Hk = Qk.e,
        Jk = [Hk, ...Object.values(hk.o).filter((kk => kk !== Hk))];
      return (0, ek.jsx)(ek.Fragment, {
        children: (0, ek.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, ek.jsx)("div", {
            className: "TexturePackList",
            children: Jk.map((kk => (0, ek.jsx)(Uk, {
              id: kk,
              isSelected: kk === Zk.b.getId(),
              setSelected: xk
            }, kk)))
          }), Zk.b.getId() === hk.o.CUSTOM && (0, ek.jsx)(Mk.d, {
            folderName: null !== (kk = Zk.b.getFromFolderName()) && void 0 !== kk ? kk : null,
            onTexturePackUpdated: function(kk) {
              Gk(kk)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Uk(kk) {
      let {
        id: mk,
        isSelected: Gk,
        setSelected: xk,
        disabled: Zk = !1
      } = kk;
      const [jk, Mk] = (0, ck.useState)(!0), [nk, Xk] = (0, ck.useState)(""), [Uk, gk] = (0, ck.useState)(""), [lk, pk] = (0, ck.useState)(""), qk = (0, ck.useRef)({});
      return (0, ck.useEffect)((() => {
        (0, Qk.l)(mk).then((kk => {
          var mk;
          kk && (qk.current = kk, Mk(!1), Xk(qk.current.metaData.name), gk(qk.current.metaData.author), pk(null !== (mk = qk.current.metaData.previewImage) && void 0 !== mk ? mk : ""))
        })).catch((kk => {
          console.warn(`Failed to fetch texture pack ${mk}`, kk)
        }))
      }), [mk]), (0, ek.jsxs)(Jk.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Zk || void 0,
        className: Hk()("TexturePack", {
          Selected: Gk,
          Custom: mk === hk.o.CUSTOM,
          Disabled: Zk
        }),
        onClick: () => {
          jk || Zk || xk(qk.current)
        },
        children: [(0, ek.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: lk ? `url(${lk})` : void 0
          }
        }), jk && (0, ek.jsx)("div", {
          className: "TexturePackName",
          children: (0, ek.jsx)(dk.b, {})
        }), !jk && nk && (0, ek.jsx)("div", {
          className: "TexturePackName",
          children: nk
        }), !jk && Uk && (0, ek.jsx)("div", {
          className: "TexturePackAuthor",
          children: Uk
        })]
      })
    }
  },
  8048: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      e: () => xk,
      i: () => ck
    });
    var Qk = Gk(8050);
    const hk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];

    function ck(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Qk = {};
      for (const hk in Gk) Qk[hk] = `\0${hk}\0`;
      return kk(mk, Qk).replace(/\0(\w+)\0/g, ((kk, mk) => Gk[mk]))
    }

    function xk(kk) {
      return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
    }

    function Hk(kk) {
      const mk = new Map(kk.map((kk => [Jk(kk).join("."), kk])));
      if (0 === mk.size) return [];
      const Gk = Zk([...mk.values()]);
      return 0 === Gk[0].length ? [] : Gk
    }

    function Jk(kk) {
      return hk.map((mk => mk(kk)))
    }
    const dk = hk.map((kk => new Set(Qk.f.map(kk)).size));

    function Zk(kk) {
      const mk = hk.map((mk => new Set(kk.map(mk)))),
        Gk = mk.reduce(((kk, mk) => kk * mk.size), 1),
        Qk = mk.every(((kk, mk) => 1 === kk.size || kk.size === dk[mk]));
      if (Gk === kk.length && Qk) return [hk.filter(((kk, Gk) => 1 === mk[Gk].size)).map((mk => mk(kk[0])))];
      let ck = null;
      for (let xk = 0; xk < hk.length; xk++) {
        if (1 === mk[xk].size) continue;
        const Gk = jk(kk, hk[xk]).flatMap(Zk);
        (null === ck || Gk.length < ck.length) && (ck = Gk)
      }
      return ck
    }

    function jk(kk, mk) {
      const Gk = new Map;
      for (const hk of kk) {
        var Qk;
        const kk = mk(hk);
        Gk.set(kk, [...null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : [], hk])
      }
      return [...Gk.values()]
    }
  },
  38760: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk,
      g: () => jk
    });
    var Qk = Gk(1500),
      hk = (Gk(68), Gk(1291)),
      ck = Gk.n(hk),
      xk = Gk(7066),
      Hk = Gk(439),
      Jk = Gk(1424),
      dk = Gk(1322);

    function Zk(kk) {
      let {
        value: mk,
        onChange: Gk,
        showAll: hk,
        disabled: Zk = !1
      } = kk;
      const {
        t: jk
      } = (0, Jk.F)();
      return (0, dk.jsxs)("div", {
        className: ck()("BloxdForm GamemodeForm", {
          BasicOptions: !hk
        }),
        children: [(0, dk.jsx)("div", {
          className: "SectionTitle",
          children: jk("classic:defaultGamemode")
        }), (0, dk.jsx)(Qk.c, {
          level: 2,
          className: "SectionBody",
          children: xk.y.map((kk => hk || (0, xk.o)(kk) ? (0, dk.jsx)("button", {
            type: "button",
            className: ck()("WorldGamemode", {
              Selected: mk === kk
            }),
            disabled: Zk,
            onClick: () => {
              Gk(kk)
            },
            style: {
              "--background-image": `url(${Hk.z[kk]})`
            },
            children: Hk.y[kk]
          }, kk) : null))
        })]
      })
    }

    function jk(kk) {
      let {
        mapTypes: mk,
        value: Gk,
        onChange: hk,
        showAll: Zk,
        disabled: jk = !1,
        children: Mk
      } = kk;
      const {
        t: nk
      } = (0, Jk.F)();
      return (0, dk.jsxs)("div", {
        className: ck()("BloxdForm MapTypeForm", {
          BasicOptions: !Zk
        }),
        children: [(0, dk.jsx)("div", {
          className: "SectionTitle",
          children: nk("customLobby:mapType")
        }), (0, dk.jsx)(Qk.c, {
          level: 2,
          className: "SectionBody",
          children: mk.map((kk => Zk || (0, xk.q)(kk) ? (0, dk.jsx)("button", {
            type: "button",
            className: ck()("MapType", {
              Selected: Gk === kk
            }),
            disabled: jk,
            onClick: () => {
              hk(kk)
            },
            style: {
              "--background-image": `url(${Hk.o[kk]})`
            },
            children: Hk.k[kk]
          }, kk) : null))
        }), Mk]
      })
    }
  },
  8050: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk.h,
      f: () => hk,
      i: () => Qk.o
    });
    var Qk = Gk(8058);
    const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
      strict: kk,
      program: mk
    })))))
  },
  8079: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return xk(kk, mk)
    }

    function hk(kk, mk) {
      return xk(ck(kk), ck(mk))
    }

    function ck(kk) {
      var mk, Gk, Qk, hk, ck;
      return {
        textureOverrides: null !== (mk = kk.textureOverrides) && void 0 !== mk ? mk : {},
        modelOverrides: null !== (Gk = kk.modelOverrides) && void 0 !== Gk ? Gk : {},
        skyBoxes: null !== (Qk = kk.skyBoxes) && void 0 !== Qk ? Qk : {},
        customCss: null !== (hk = kk.customCss) && void 0 !== hk ? hk : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ck = kk.animations) && void 0 !== ck ? ck : {}
      }
    }

    function xk(kk, mk) {
      if (kk === mk) return !0;
      if ("object" !== typeof kk || "object" !== typeof mk || null === kk || null === mk || Array.isArray(kk) !== Array.isArray(mk)) return !1;
      const Gk = kk,
        Qk = mk,
        hk = Object.keys(Gk);
      return hk.length === Object.keys(Qk).length && hk.every((kk => Object.prototype.hasOwnProperty.call(Qk, kk) && xk(Gk[kk], Qk[kk])))
    }
    Gk.d(mk, {
      e: () => hk,
      f: () => Qk
    })
  },
  8072: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => Hk
    });
    var Qk = Gk(3021),
      hk = Gk(8079);
    let ck = null;

    function xk(kk) {
      ck = {
        pack: kk.metaData.id === Qk.c ? null : kk
      }
    }

    function Hk(kk) {
      return !(null === ck || !(0, hk.f)(ck.pack, kk)) && (ck = null, !0)
    }
  },
  8002: (kk, mk, Gk) => {
    var Qk = Gk(8008);

    function hk() {}

    function ck() {}
    ck.resetWarningCache = hk, kk.exports = function() {
      function kk(kk, mk, Gk, hk, ck, xk) {
        if (xk !== Qk) {
          var Hk = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Hk.name = "Invariant Violation", Hk
        }
      }

      function mk() {
        return kk
      }
      kk.isRequired = kk;
      var Gk = {
        array: kk,
        bigint: kk,
        bool: kk,
        func: kk,
        number: kk,
        object: kk,
        string: kk,
        symbol: kk,
        any: kk,
        arrayOf: mk,
        element: kk,
        elementType: kk,
        instanceOf: mk,
        node: kk,
        objectOf: mk,
        oneOf: mk,
        oneOfType: mk,
        shape: mk,
        exact: mk,
        checkPropTypes: ck,
        resetWarningCache: hk
      };
      return Gk.PropTypes = Gk, Gk
    }
  },
  7997: (kk, mk, Gk) => {
    kk.exports = Gk(8002)()
  },
  8008: kk => {
    kk.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38751: () => {},
  8058: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      f: () => xk,
      h: () => Qk,
      i: () => Xk,
      m: () => jk,
      o: () => hk,
      s: () => ck,
      v: () => dk,
      x: () => Zk,
      z: () => Mk
    });
    const Qk = 5;

    function hk(kk) {
      return kk === Qk
    }

    function ck(kk) {
      return [...kk.features]
    }
    const xk = 262144,
      Hk = 256,
      Jk = 256;

    function dk(kk) {
      if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
      const mk = [];
      for (const [Gk, Qk] of Object.entries(kk)) {
        if ("string" !== typeof Qk) return `${Gk} isn't text.`;
        mk.push({
          path: Gk,
          source: Qk
        })
      }
      return mk.sort(((kk, mk) => jk(kk.path, mk.path))),
        function(kk) {
          if (0 === kk.length) return "The pack has no .wgsl files.";
          if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
          const mk = new Set;
          for (const {
              path: Gk
            }
            of kk) {
            const kk = nk(Gk);
            if (null !== kk) return kk;
            if (mk.has(Gk)) return `The pack has two files at ${Gk}.`;
            mk.add(Gk)
          }
          return Mk(kk) > xk ? `The pack's .wgsl files are over ${xk/1024} KB in total.` : null
        }(mk) ?? mk
    }

    function Zk(kk) {
      const mk = {};
      for (const Gk of kk) mk[Gk.path] = Gk.source;
      return mk
    }

    function jk(kk, mk) {
      return kk < mk ? -1 : kk > mk ? 1 : 0
    }

    function Mk(kk) {
      const mk = new TextEncoder;
      let Gk = 0;
      for (const {
          source: Qk
        }
        of kk) Gk += mk.encode(Qk).byteLength;
      return Gk
    }

    function nk(kk) {
      if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
      if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
      if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
      return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
    }
    const ek = /^(.*)\[rot\[([1-4])$/;

    function Xk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const Qk = new Map;
      mk.forEach(((kk, mk) => {
        let {
          numAnimStates: Gk,
          animStartIdx: hk
        } = kk;
        for (let ck = 1; ck < Gk; ck++) Qk.set(hk + ck - 1, mk)
      }));
      const hk = Object.entries(kk),
        ck = new Map;
      for (const [Xk, Uk] of hk) {
        const kk = ek.exec(Xk);
        "1" === kk?.[2] && ck.set(kk[1], Uk + 1)
      }
      const xk = kk => {
          const mk = ek.exec(kk);
          return mk && ck.has(mk[1]) ? {
            root: mk[1],
            rotation: Number(mk[2]) - 1
          } : null
        },
        Hk = new Set(hk.map((kk => {
          let [mk] = kk;
          return xk(mk)?.root ?? mk
        }))),
        Jk = (kk, Gk) => {
          const Qk = kk.replace(/_?0$/, "");
          return (mk[Gk]?.numAnimStates ?? 0) > 1 && !Hk.has(Qk) ? Qk : kk
        },
        dk = new Map;
      for (const [ek, Xk] of hk) dk.set(Xk, Jk(xk(ek)?.root ?? ek, Xk));
      const Zk = hk.reduce(((kk, mk) => {
          let [, Gk] = mk;
          return Math.max(kk, Gk + 1)
        }), 0),
        jk = Array.from({
          length: Zk
        }, ((kk, mk) => ({
          id: mk + 1,
          rotation: 0
        }))),
        Mk = new Map,
        nk = new Map;
      for (const [ek, Xk] of hk) {
        const kk = xk(ek),
          mk = Qk.get(Xk);
        if (void 0 !== mk) {
          const Gk = dk.get(mk);
          nk.set(ek, {
            name: ek,
            texture: Gk,
            kind: "frame"
          }), kk && !nk.has(kk.root) && nk.set(kk.root, {
            name: kk.root,
            texture: Gk,
            kind: "frame"
          });
          continue
        }
        const Gk = dk.get(Xk),
          hk = kk?.root ?? ek;
        if (Gk !== hk && nk.set(hk, {
            name: hk,
            texture: Gk,
            kind: "frame"
          }), kk) {
          const mk = ck.get(kk.root);
          jk[Xk] = {
            id: mk,
            rotation: kk.rotation
          }, Mk.set(Gk, mk), nk.set(ek, {
            name: ek,
            texture: Gk,
            kind: "rotation"
          })
        } else Mk.set(Gk, Xk + 1)
      }
      for (const ek of Mk.keys()) nk.delete(ek);
      for (const [ek, Xk] of Gk) {
        const kk = Mk.get(Xk);
        void 0 === kk || Mk.has(ek) || (Mk.set(ek, kk), nk.delete(ek))
      }
      return {
        named: [...Mk].sort(((kk, mk) => {
          let [Gk] = kk, [Qk] = mk;
          return Gk < Qk ? -1 : Gk > Qk ? 1 : 0
        })).map((kk => {
          let [mk, Gk] = kk;
          return {
            name: mk,
            id: Gk
          }
        })),
        aliases: [...nk.values()],
        layers: jk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);