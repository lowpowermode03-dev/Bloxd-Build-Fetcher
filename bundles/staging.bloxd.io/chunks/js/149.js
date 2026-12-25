export const id = 149;
export const ids = [149];
export const modules = {
  38945: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      CreateCustomLobby: () => Ft
    });
    var kt = Bt(1540),
      St = (Bt(38954), Bt(7251)),
      Nt = Bt(69),
      gt = Bt(2241),
      Lt = Bt(1313),
      Yt = Bt.n(Lt),
      Dt = Bt(5453),
      dt = Bt(1375),
      xt = Bt(1465),
      nt = Bt(3063),
      Ut = Bt(1902),
      Mt = Bt(38957),
      it = Bt(1452),
      Wt = Bt(131),
      ft = Bt(1977),
      Kt = Bt(13),
      Zt = Bt(1908),
      Xt = Bt(467),
      Qt = Bt(8228),
      wt = Bt(136),
      ht = Bt(799),
      Ot = Bt(778),
      jt = Bt(8241),
      Pt = Bt(1815),
      ct = Bt(38962),
      bt = Bt(38970),
      mt = Bt(1577),
      yt = Bt(1338);

    function Ft(tt) {
      var rt, Bt, Lt, Ft;
      let {
        gameNameWithVariation: pt,
        close: st,
        initialDefaultGamemode: Ct
      } = tt;
      const {
        t: Vt
      } = (0, it.B)(), Tt = (0, ft.useNavigatePreserveSearch)(), [ut, Jt] = (0, Nt.useState)("Enter"), [At, qt] = (0, Nt.useState)(""), zt = Nt.useRef(null), lt = null === (rt = wt.d[pt]) || void 0 === rt ? void 0 : rt.showWorldsInsteadOfCustomLobbies, ot = lt ? 1 : null === (Bt = wt.d[pt]) || void 0 === Bt ? void 0 : Bt.customLobbyCustomSchematicLimit, [et, Ht] = (0, Nt.useState)(!lt);
      Ct || (Ct = "classic_creative" === pt || "classic_creativeFlat" === pt ? "creative" : "classic" === pt ? "peaceful" : "survival");
      const vt = {
        baseOptions: {
          gameNameWithVariation: lt ? "classic" : pt,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === pt ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      lt && (vt.worldOptions = {
        defaultGamemode: Ct,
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
      const [It, Gt] = (0, Nt.useState)(vt), [Rt, Et] = (0, Nt.useState)(null);

      function tr(tt, rt) {
        Gt({
          ...It,
          baseOptions: {
            ...It.baseOptions,
            [tt]: rt
          }
        })
      }

      function rr(tt, rt) {
        Gt({
          ...It,
          listedOptions: {
            ...It.listedOptions,
            [tt]: rt
          }
        })
      }

      function Br(tt, rt) {
        Gt({
          ...It,
          worldOptions: {
            ...It.worldOptions,
            [tt]: rt
          }
        })
      }

      function kr(tt) {
        Gt({
          ...It,
          mapOptions: {
            ...It.mapOptions,
            ...tt
          }
        })
      }(0, Nt.useEffect)((() => {
        nt.d.getNewStarterName().then((tt => {
          Gt((rt => "" !== rt.baseOptions.name ? rt : {
            ...rt,
            baseOptions: {
              ...rt.baseOptions,
              name: tt
            }
          }))
        })).catch((tt => {
          console.error("Error getting new starter name:", tt)
        }))
      }), []), (0, Nt.useEffect)((() => {
        "customSchematic" === It.mapOptions.mapType && null === Rt && (0, dt.postJsonWithMetricsCookiesAndJsonResponse)(`${xt.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((tt => {
          Et(tt)
        }))
      }), [It.mapOptions.mapType, Rt]);
      const Sr = {
          tpRequests: {
            isEnabled: () => !It.worldOptions.disableTpRequests,
            Wy: tt => {
              Br("disableTpRequests", !tt)
            }
          },
          spawnProtection: {
            isEnabled: () => It.worldOptions.spawnProtection,
            Wy: tt => {
              Br("spawnProtection", tt)
            }
          },
          spawnReset: {
            isEnabled: () => It.worldOptions.enableSpawnReset,
            Wy: tt => {
              Br("enableSpawnReset", tt)
            }
          },
          smpMarketplace: {
            isEnabled: () => It.worldOptions.enableSmpMarketplace,
            Wy: tt => {
              Br("enableSmpMarketplace", tt)
            }
          },
          survivalGuns: {
            isEnabled: () => It.worldOptions.enableSurvivalGuns,
            Wy: tt => {
              Br("enableSurvivalGuns", tt)
            }
          },
          fallDamage: {
            isEnabled: () => !It.worldOptions.disableFallDamage,
            Wy: tt => {
              Br("disableFallDamage", !tt)
            }
          },
          dayNight: {
            isEnabled: () => It.worldOptions.enableDayNight,
            Wy: tt => {
              Br("enableDayNight", tt)
            }
          }
        },
        Nr = "Enter" !== ut,
        gr = (0, yt.jsx)(Qt.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== ut,
          children: (0, yt.jsx)(gt.e, {
            domRef: zt,
            onValueChange: (tt, rt) => {
              const Bt = (0, Ot.nb)(tt);
              tr("name", Bt), zt.current.value = Bt
            },
            maxLength: Ot.H,
            defaultValue: It.baseOptions.name
          })
        });
      return (0, yt.jsxs)("div", {
        className: Yt()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === ut,
          AdvancedMode: et
        }),
        children: [(0, yt.jsx)(mt.e, {
          children: Vt(lt ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === ut && (0, yt.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, yt.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, yt.jsx)(Pt.b, {
              name: "check"
            }), (0, yt.jsx)(Zt.e, {})]
          }), (0, yt.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, yt.jsx)(Ut.l, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Kt.i)("worldCreation"), Tt((0, Wt.c)(pt, It.baseOptions.name))
              },
              children: Vt("homePage:joinLobbyName", {
                lobbyName: It.baseOptions.name
              })
            })
          })]
        }), (0, yt.jsx)(bt.b, {
          locked: Nr,
          children: (0, yt.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!et && gr, et && (0, yt.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, yt.jsx)("div", {
                className: "SectionTitle",
                children: Vt("customLobby:generalOptions")
              }), (0, yt.jsxs)(kt.d, {
                level: 2,
                className: "SectionBody",
                children: [gr, (0, yt.jsx)(Qt.g, {
                  label: "customLobby:visibility",
                  circleInfoText: Vt("customLobby:visibilityDescription"),
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)(Dt.e, {
                    options: St.q.map((tt => ({
                      value: tt,
                      label: St.f[tt]
                    }))),
                    value: It.baseOptions.visibility,
                    onChange: tt => {
                      tr("visibility", tt.value)
                    }
                  })
                })]
              })]
            }), lt && (0, yt.jsx)(ct.e, {
              value: It.worldOptions.defaultGamemode,
              onChange: tt => {
                Br("defaultGamemode", tt)
              },
              showAll: et,
              disabled: Nr
            }), (lt || !(0, Xt.D)(ot) && ot > 0) && (0, yt.jsx)(ct.f, {
              mapTypes: lt ? St.z : St.o,
              value: It.mapOptions.mapType,
              onChange: tt => {
                const rt = {
                  mapType: tt
                };
                "customSchematic" !== tt && (rt.schematicIdList = []), kr(rt)
              },
              showAll: et,
              disabled: Nr,
              children: "customSchematic" === It.mapOptions.mapType && (0, yt.jsxs)(yt.Fragment, {
                children: [(0, yt.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [lt && Vt("customLobby:selectWorldSchematic"), !lt && Vt("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: ot
                  })]
                }), (0, yt.jsx)("div", {
                  className: Yt()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== ut
                  }),
                  children: (0, yt.jsx)(Mt.d, {
                    loading: null === Rt,
                    schematics: null !== Rt && void 0 !== Rt ? Rt : [],
                    onSchematicPicked: function(tt) {
                      const rt = It.mapOptions.schematicIdList;
                      if (rt.includes(tt.schematicId)) kr({
                        schematicIdList: rt.filter((rt => rt !== tt.schematicId))
                      });
                      else {
                        if (ot && It.mapOptions.schematicIdList.length >= ot) return;
                        kr({
                          schematicIdList: [...It.mapOptions.schematicIdList, tt.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: It.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), et && (0, yt.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, yt.jsx)("div", {
                className: "SectionTitle",
                children: Vt("customLobby:listedOptions")
              }), (0, yt.jsxs)(kt.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, yt.jsx)(Qt.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)(gt.e, {
                    onValueChange: (tt, rt) => {
                      rr("description", tt)
                    },
                    maxLength: 100,
                    defaultValue: It.listedOptions.description
                  })
                }), (0, yt.jsx)(Qt.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)(kt.d, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, yt.jsx)("input", {
                      type: "color",
                      value: It.listedOptions.color,
                      onChange: tt => {
                        rr("color", tt.target.value)
                      }
                    })
                  })
                }), (0, yt.jsx)(Qt.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)(gt.e, {
                    onValueChange: (tt, rt) => {
                      rr("emojis", tt)
                    },
                    maxLength: 6,
                    defaultValue: It.listedOptions.emojis
                  })
                })]
              })]
            }), et && lt && (0, yt.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, yt.jsx)("div", {
                className: "SectionTitle",
                children: Vt("customLobby:advancedOptions")
              }), (0, yt.jsxs)(kt.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, yt.jsx)(Qt.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)(gt.e, {
                    onValueChange: (tt, rt) => {
                      Br("worldGenSeed", tt)
                    },
                    maxLength: Ot.H
                  })
                }), (0, yt.jsx)(Qt.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)(Qt.c, {
                    checked: It.worldOptions.disableProtectors,
                    setChecked: tt => {
                      Br("disableProtectors", tt)
                    }
                  })
                }), (0, yt.jsx)(Qt.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)(Qt.c, {
                    checked: It.worldOptions.disableTribeCreation,
                    setChecked: tt => {
                      Br("disableTribeCreation", tt)
                    }
                  })
                }), (0, yt.jsx)(Qt.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)("input", {
                    type: "number",
                    max: ht.F,
                    value: null !== (Lt = It.worldOptions.voidDeathHeight) && void 0 !== Lt ? Lt : "",
                    onChange: tt => {
                      const rt = parseInt(tt.target.value);
                      Br("voidDeathHeight", isNaN(rt) ? null : rt)
                    }
                  })
                }), (0, yt.jsx)(Qt.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)(Qt.c, {
                    checked: It.worldOptions.disableLobbySpawn,
                    setChecked: tt => {
                      Br("disableLobbySpawn", tt)
                    }
                  })
                }), (0, yt.jsx)(Qt.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)("input", {
                    type: "number",
                    min: ht.R,
                    max: ht.J,
                    value: null !== (Ft = It.worldOptions.worldBorder) && void 0 !== Ft ? Ft : "",
                    onChange: tt => {
                      const rt = parseInt(tt.target.value);
                      Br("worldBorder", isNaN(rt) ? null : rt)
                    }
                  })
                }), (0, yt.jsx)(Qt.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)(Qt.c, {
                    checked: It.worldOptions.disableMobs,
                    setChecked: tt => {
                      Br("disableMobs", tt)
                    }
                  })
                }), (0, yt.jsx)(Qt.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== ut,
                  children: (0, yt.jsx)(Qt.c, {
                    checked: !0 === It.worldOptions.disableReplays,
                    setChecked: tt => {
                      Br("disableReplays", tt)
                    }
                  })
                })]
              })]
            }), lt && (0, yt.jsx)(jt.b, {
              callbacks: Sr,
              disabled: "Enter" !== ut,
              advancedMode: et
            })]
          })
        }), (0, yt.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, yt.jsx)(Ut.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== ut,
            onClick: () => {
              !async function() {
                if ("Enter" === ut) {
                  Jt("Loading"), qt("");
                  try {
                    await nt.d.createCustomLobby(It), Jt("Success")
                  } catch (tt) {
                    qt(tt.message), console.error(tt.message), Jt("Enter")
                  }
                }
              }()
            },
            children: Vt("general:create")
          }), lt && (0, yt.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": Nr || void 0,
            children: (0, yt.jsx)(Qt.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: Nr,
              onLabelClick: () => {
                Ht(!et)
              },
              children: (0, yt.jsx)(Qt.c, {
                checked: et,
                setChecked: Ht
              })
            })
          }), At && (0, yt.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: At
          })]
        })]
      })
    }
  },
  38970: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(7197),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        locked: rt,
        children: Bt
      } = tt;
      const kt = (0, Nt.useRef)(null),
        Yt = (0, gt.g)(kt, "y");
      return (0, Lt.jsx)("div", {
        ref: kt,
        className: St()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Yt.before,
          CreateCustomLobbyBodyMoreBelow: Yt.after
        }),
        "data-pad-ignore": rt || void 0,
        children: Bt
      })
    }
  },
  38957: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt,
      f: () => Mt
    });
    var kt = Bt(69),
      St = Bt(1781),
      Nt = Bt(1452),
      gt = Bt(1912),
      Lt = Bt(6609),
      Yt = Bt(8220),
      Dt = Bt(1540),
      dt = Bt(1577),
      xt = Bt(1338);

    function nt(tt) {
      let {
        loading: rt,
        schematics: Bt,
        onSchematicPicked: kt,
        selectedSchematicIdList: St = [],
        disableAutoExport: Yt
      } = tt;
      const {
        t: Dt
      } = (0, Nt.B)();
      return (0, xt.jsxs)("div", {
        className: "SchematicList",
        children: [rt && (0, xt.jsx)(gt.c, {}), !rt && 0 === Bt.length && (0, xt.jsx)("div", {
          className: "NoSchematicsText",
          children: Dt("worldBuilder:noSavedSchematic")
        }), !rt && Bt.map((tt => (0, xt.jsx)(Lt.i, {
          source: {
            type: "schematic",
            schematic: tt
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            kt(tt)
          },
          isSelected: St.includes(tt.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: tt.isAutoExported && Yt,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, tt.schematicId)))]
      })
    }

    function Ut(tt) {
      let {
        ownedSchematics: rt,
        currentWorldSchematicId: Bt,
        onClose: St
      } = tt;
      const {
        t: gt
      } = (0, Nt.B)(), [Lt, Ut] = (0, kt.useState)(null);
      return (0, xt.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Lt && (0, xt.jsxs)(xt.Fragment, {
          children: [(0, xt.jsx)(dt.e, {
            role: "heading",
            "aria-level": 1,
            children: gt("worldBuilder:schematicList")
          }), (0, xt.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, xt.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: gt("worldBuilder:clickSchematicForOptions")
            }), (0, xt.jsx)(Dt.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, xt.jsx)(nt, {
                loading: !1,
                schematics: rt,
                onSchematicPicked: tt => {
                  Ut(tt)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Lt && (0, xt.jsx)(Yt.j, {
          schematic: Lt,
          inSourceWorld: Lt.schematicId === Bt,
          onSchematicUpdate: tt => {
            Ut(tt)
          },
          onClose: () => {
            Ut(null), St()
          }
        })]
      })
    }

    function Mt(tt) {
      let {
        ownedSchematics: rt,
        currentWorldSchematicId: Bt,
        onClose: kt
      } = tt;
      St.NotificationProvider.showCustomPopup({
        body: tt => (0, xt.jsx)(Ut, {
          ownedSchematics: rt,
          currentWorldSchematicId: Bt,
          onClose: tt
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kt,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8199: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1815),
      gt = Bt(1912),
      Lt = Bt(5407),
      Yt = Bt(855),
      Dt = Bt(5314),
      dt = Bt(6635),
      xt = Bt(1338);

    function nt(tt) {
      let {
        game: rt
      } = tt;
      const Bt = (0, Yt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kt = (0, Dt.g)(rt, Bt),
        nt = (0, Lt.c)(kt),
        Ut = void 0 !== nt.blurhash;
      return (0, xt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nt.isLoading && !Ut && (0, xt.jsx)(gt.c, {
          loaderType: "Secondary"
        }), !nt.failed && (null !== nt.src || Ut) && (0, xt.jsx)("div", {
          className: St()("SchematicImage", dt.h, {
            SchematicImageFadeIn: nt.fadeIn && !Ut
          }),
          style: (0, dt.g)(nt),
          children: (0, xt.jsx)(dt.c, {
            image: nt
          })
        }), nt.failed && (0, xt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xt.jsx)(Nt.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8312: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Wt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(8263),
      Lt = Bt(1912),
      Yt = Bt(1452),
      Dt = Bt(6307),
      dt = Bt(6451),
      xt = Bt(1815),
      nt = Bt(6309),
      Ut = Bt(8321),
      Mt = Bt(8336),
      it = Bt(1338);

    function Wt(tt) {
      let {
        folderName: rt,
        onTexturePackUpdated: St,
        disabled: Wt = !1,
        maxFileSizeMb: ft,
        packOwner: Kt
      } = tt;
      const {
        t: Zt
      } = (0, Yt.B)(), [Xt, Qt] = (0, kt.useState)(!1), [wt, ht] = (0, kt.useState)(null), [Ot, jt] = (0, kt.useState)([]), Pt = (0, kt.useRef)(null);
      async function ct(tt) {
        Qt(!0), jt([]), Pt.current = null;
        try {
          const {
            texturePackJson: rt,
            warnings: kt
          } = await (0, Dt.j)(tt);
          if ("customGame" === Kt && (0, dt.o)(rt)) return void ht(Zt(dt.e));
          if (void 0 !== ft) {
            const tt = JSON.stringify(rt).length / 1048576;
            if (tt > ft) return void ht(Zt("customTexturePack:packTooBig", {
              size: tt.toFixed(1),
              max: ft
            }))
          }
          ht(null);
          const Nt = kt.map((tt => {
            let {
              translationKey: rt,
              params: Bt
            } = tt;
            return (0, Ut.l)(Zt, rt, Bt)
          }));
          jt(Nt), St(rt), Pt.current = rt,
            function(tt, rt) {
              const kt = tt.modelOverrides;
              kt && Bt.e(298).then((() => Bt(39605))).then((Bt => {
                let {
                  packDisplayName: St,
                  refusedPackModels: Nt,
                  packModelSummary: gt
                } = Bt;
                const Lt = St(tt.metaData),
                  Yt = gt(Lt, Nt(Lt, kt, !1));
                Yt && rt(Yt)
              })).catch((tt => {
                console.error("Checking the texture pack's models failed:", tt)
              }))
            }(rt, (tt => {
              Pt.current === rt && jt([...Nt, tt])
            }))
        } catch (rt) {
          if (rt instanceof nt.e) {
            const tt = "customTexturePack:invalidPack" !== rt.translationKey || (0, Mt.g)() ? rt.translationKey : "customTexturePack:invalidPackZip";
            ht((0, Ut.l)(Zt, tt, rt.params))
          } else console.error("Couldn't read the texture pack", rt), ht(Zt("customTexturePack:errorTitle"))
        } finally {
          Qt(!1)
        }
      }
      const {
        getRootProps: bt,
        getInputProps: mt,
        isDragActive: yt,
        open: Ft
      } = (0, gt.b)({
        onDrop: ct,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Wt
      });
      return (0, it.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, it.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Zt("settingsMenu:customTextureWarning"), ".", (0, it.jsx)("br", {}), Zt("settingsMenu:viewDocumentation"), ":", " ", (0, it.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), wt && (0, it.jsxs)("div", {
          className: "CustomTextureError",
          children: [Zt("general:error"), ": ", wt]
        }), Ot.length > 0 && (0, it.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, it.jsx)("div", {
            children: Zt("customTexturePack:loadedWithSkips")
          }), Ot.map((tt => (0, it.jsx)("div", {
            children: tt
          }, tt)))]
        }), (0, it.jsxs)("div", {
          ...bt({
            className: Nt()("CustomTextureFolderUpload", {
              ActiveDrag: yt,
              Disabled: Wt
            })
          }),
          children: [(0, it.jsx)("input", {
            ...mt({
              webkitdirectory: "true"
            })
          }), Xt && (0, it.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, it.jsx)(Lt.c, {})
          }), !Xt && !yt && rt && (0, it.jsxs)(it.Fragment, {
            children: [(0, it.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, it.jsx)(xt.b, {
                name: "folder-image"
              })
            }), (0, it.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: rt
            })]
          }), !Xt && (yt || !rt) && (0, it.jsxs)(it.Fragment, {
            children: [(0, it.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, it.jsx)(xt.b, {
                name: "up-from-bracket"
              })
            }), (0, it.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Zt((0, Mt.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Xt && (0, it.jsx)(Mt.c, {
            disabled: Wt,
            openFolderPicker: Ft,
            onFiles: tt => {
              ct(tt)
            }
          })]
        })]
      })
    }
  },
  8336: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      g: () => Dt
    });
    var kt = Bt(69),
      St = Bt(1902),
      Nt = Bt(1452),
      gt = Bt(112),
      Lt = Bt(6236),
      Yt = Bt(1338);

    function Dt() {
      return !(0, gt.isMobile)()
    }

    function dt(tt) {
      let {
        disabled: rt,
        openFolderPicker: Bt,
        onFiles: gt
      } = tt;
      const {
        t: dt
      } = (0, Nt.B)(), xt = (0, kt.useRef)(null);
      return (0, Yt.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Yt.jsx)("input", {
          ref: xt,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(tt) {
            const rt = Array.from(tt.target.files);
            tt.target.value = "", gt(rt)
          }
        }), Dt() && (0, Yt.jsx)(St.g, {
          disabled: rt,
          onClick: Bt,
          children: dt("general:chooseFolder")
        }), (0, Yt.jsx)(St.g, {
          disabled: rt,
          onClick: () => {
            (0, Lt.e)(xt.current)
          },
          children: dt("general:chooseZip")
        })]
      })
    }
  },
  8304: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => it,
      f: () => Wt
    });
    var kt = Bt(6307),
      St = Bt(3013),
      Nt = Bt(69),
      gt = Bt(1313),
      Lt = Bt.n(gt),
      Yt = Bt(1540),
      Dt = Bt(1912),
      dt = Bt(6299),
      xt = Bt(1781),
      nt = Bt(8312),
      Ut = Bt(8341),
      Mt = Bt(1338);

    function it() {
      var tt;
      const [, rt] = (0, Nt.useReducer)((tt => tt + 1), 0);

      function Bt(tt) {
        dt.b.setFromJson(tt, "player");
        const Bt = dt.b.saveTexturePack(),
          kt = dt.b.toJson();
        Bt.then((tt => {
          tt && (0, Ut.c)(kt)
        })), rt()
      }
      async function gt(tt) {
        if (dt.b.getId() !== tt.metaData.id) {
          if (dt.b.getId() === St.t.CUSTOM && dt.b.getFromFolderName()) {
            const tt = xt.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await tt.getResult()) return
          }
          Bt(tt)
        }
      }
      const Lt = kt.b,
        Yt = [Lt, ...Object.values(St.t).filter((tt => tt !== Lt))];
      return (0, Mt.jsx)(Mt.Fragment, {
        children: (0, Mt.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Mt.jsx)("div", {
            className: "TexturePackList",
            children: Yt.map((tt => (0, Mt.jsx)(Wt, {
              id: tt,
              isSelected: tt === dt.b.getId(),
              setSelected: gt
            }, tt)))
          }), dt.b.getId() === St.t.CUSTOM && (0, Mt.jsx)(nt.c, {
            folderName: null !== (tt = dt.b.getFromFolderName()) && void 0 !== tt ? tt : null,
            onTexturePackUpdated: function(tt) {
              Bt(tt)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Wt(tt) {
      let {
        id: rt,
        isSelected: Bt,
        setSelected: gt,
        disabled: dt = !1
      } = tt;
      const [xt, nt] = (0, Nt.useState)(!0), [Ut, it] = (0, Nt.useState)(""), [Wt, ft] = (0, Nt.useState)(""), [Kt, Zt] = (0, Nt.useState)(""), Xt = (0, Nt.useRef)({});
      return (0, Nt.useEffect)((() => {
        (0, kt.g)(rt).then((tt => {
          var rt;
          tt && (Xt.current = tt, nt(!1), it(Xt.current.metaData.name), ft(Xt.current.metaData.author), Zt(null !== (rt = Xt.current.metaData.previewImage) && void 0 !== rt ? rt : ""))
        })).catch((tt => {
          console.warn(`Failed to fetch texture pack ${rt}`, tt)
        }))
      }), [rt]), (0, Mt.jsxs)(Yt.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": dt || void 0,
        className: Lt()("TexturePack", {
          Selected: Bt,
          Custom: rt === St.t.CUSTOM,
          Disabled: dt
        }),
        onClick: () => {
          xt || dt || gt(Xt.current)
        },
        children: [(0, Mt.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Kt ? `url(${Kt})` : void 0
          }
        }), xt && (0, Mt.jsx)("div", {
          className: "TexturePackName",
          children: (0, Mt.jsx)(Dt.c, {})
        }), !xt && Ut && (0, Mt.jsx)("div", {
          className: "TexturePackName",
          children: Ut
        }), !xt && Wt && (0, Mt.jsx)("div", {
          className: "TexturePackAuthor",
          children: Wt
        })]
      })
    }
  },
  8321: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      i: () => gt,
      l: () => Nt
    });
    var kt = Bt(8330);
    const St = [tt => tt.strict ? "strict" : "nonStrict", tt => tt.program];

    function Nt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kt = {};
      for (const St in Bt) kt[St] = `\0${St}\0`;
      return tt(rt, kt).replace(/\0(\w+)\0/g, ((tt, rt) => Bt[rt]))
    }

    function gt(tt) {
      return null === tt.file ? null : tt.line > 0 ? `${tt.file}:${tt.line}` : tt.file
    }

    function Lt(tt) {
      const rt = new Map(tt.map((tt => [Yt(tt).join("."), tt])));
      if (0 === rt.size) return [];
      const Bt = dt([...rt.values()]);
      return 0 === Bt[0].length ? [] : Bt
    }

    function Yt(tt) {
      return St.map((rt => rt(tt)))
    }
    const Dt = St.map((tt => new Set(kt.f.map(tt)).size));

    function dt(tt) {
      const rt = St.map((rt => new Set(tt.map(rt)))),
        Bt = rt.reduce(((tt, rt) => tt * rt.size), 1),
        kt = rt.every(((tt, rt) => 1 === tt.size || tt.size === Dt[rt]));
      if (Bt === tt.length && kt) return [St.filter(((tt, Bt) => 1 === rt[Bt].size)).map((rt => rt(tt[0])))];
      let Nt = null;
      for (let gt = 0; gt < St.length; gt++) {
        if (1 === rt[gt].size) continue;
        const Bt = xt(tt, St[gt]).flatMap(dt);
        (null === Nt || Bt.length < Nt.length) && (Nt = Bt)
      }
      return Nt
    }

    function xt(tt, rt) {
      const Bt = new Map;
      for (const St of tt) {
        var kt;
        const tt = rt(St);
        Bt.set(tt, [...null !== (kt = Bt.get(tt)) && void 0 !== kt ? kt : [], St])
      }
      return [...Bt.values()]
    }
  },
  38962: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      f: () => xt
    });
    var kt = Bt(1540),
      St = (Bt(69), Bt(1313)),
      Nt = Bt.n(St),
      gt = Bt(7251),
      Lt = Bt(471),
      Yt = Bt(1452),
      Dt = Bt(1338);

    function dt(tt) {
      let {
        value: rt,
        onChange: Bt,
        showAll: St,
        disabled: dt = !1
      } = tt;
      const {
        t: xt
      } = (0, Yt.B)();
      return (0, Dt.jsxs)("div", {
        className: Nt()("BloxdForm GamemodeForm", {
          BasicOptions: !St
        }),
        children: [(0, Dt.jsx)("div", {
          className: "SectionTitle",
          children: xt("classic:defaultGamemode")
        }), (0, Dt.jsx)(kt.d, {
          level: 2,
          className: "SectionBody",
          children: gt.x.map((tt => St || (0, gt.t)(tt) ? (0, Dt.jsx)("button", {
            type: "button",
            className: Nt()("WorldGamemode", {
              Selected: rt === tt
            }),
            disabled: dt,
            onClick: () => {
              Bt(tt)
            },
            style: {
              "--background-image": `url(${Lt.w[tt]})`
            },
            children: Lt.v[tt]
          }, tt) : null))
        })]
      })
    }

    function xt(tt) {
      let {
        mapTypes: rt,
        value: Bt,
        onChange: St,
        showAll: dt,
        disabled: xt = !1,
        children: nt
      } = tt;
      const {
        t: Ut
      } = (0, Yt.B)();
      return (0, Dt.jsxs)("div", {
        className: Nt()("BloxdForm MapTypeForm", {
          BasicOptions: !dt
        }),
        children: [(0, Dt.jsx)("div", {
          className: "SectionTitle",
          children: Ut("customLobby:mapType")
        }), (0, Dt.jsx)(kt.d, {
          level: 2,
          className: "SectionBody",
          children: rt.map((tt => dt || (0, gt.u)(tt) ? (0, Dt.jsx)("button", {
            type: "button",
            className: Nt()("MapType", {
              Selected: Bt === tt
            }),
            disabled: xt,
            onClick: () => {
              St(tt)
            },
            style: {
              "--background-image": `url(${Lt.h[tt]})`
            },
            children: Lt.g[tt]
          }, tt) : null))
        }), nt]
      })
    }
  },
  8330: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt.g,
      f: () => St,
      i: () => kt.l
    });
    var kt = Bt(8334);
    const St = [!1, !0].flatMap((tt => ["terrain", "liquid", "model", "sky"].map((rt => ({
      strict: tt,
      program: rt
    })))))
  },
  8344: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return gt(tt, rt)
    }

    function St(tt, rt) {
      return gt(Nt(tt), Nt(rt))
    }

    function Nt(tt) {
      var rt, Bt, kt, St, Nt;
      return {
        textureOverrides: null !== (rt = tt.textureOverrides) && void 0 !== rt ? rt : {},
        modelOverrides: null !== (Bt = tt.modelOverrides) && void 0 !== Bt ? Bt : {},
        skyBoxes: null !== (kt = tt.skyBoxes) && void 0 !== kt ? kt : {},
        customCss: null !== (St = tt.customCss) && void 0 !== St ? St : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Nt = tt.animations) && void 0 !== Nt ? Nt : {}
      }
    }

    function gt(tt, rt) {
      if (tt === rt) return !0;
      if ("object" !== typeof tt || "object" !== typeof rt || null === tt || null === rt || Array.isArray(tt) !== Array.isArray(rt)) return !1;
      const Bt = tt,
        kt = rt,
        St = Object.keys(Bt);
      return St.length === Object.keys(kt).length && St.every((tt => Object.prototype.hasOwnProperty.call(kt, tt) && gt(Bt[tt], kt[tt])))
    }
    Bt.d(rt, {
      b: () => St,
      f: () => kt
    })
  },
  8341: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      d: () => Lt
    });
    var kt = Bt(3013),
      St = Bt(8344);
    let Nt = null;

    function gt(tt) {
      Nt = {
        pack: tt.metaData.id === kt.d ? null : tt
      }
    }

    function Lt(tt) {
      return !(null === Nt || !(0, St.f)(Nt.pack, tt)) && (Nt = null, !0)
    }
  },
  8279: (tt, rt, Bt) => {
    var kt = Bt(8287);

    function St() {}

    function Nt() {}
    Nt.resetWarningCache = St, tt.exports = function() {
      function tt(tt, rt, Bt, St, Nt, gt) {
        if (gt !== kt) {
          var Lt = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Lt.name = "Invariant Violation", Lt
        }
      }

      function rt() {
        return tt
      }
      tt.isRequired = tt;
      var Bt = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: rt,
        element: tt,
        elementType: tt,
        instanceOf: rt,
        node: tt,
        objectOf: rt,
        oneOf: rt,
        oneOfType: rt,
        shape: rt,
        exact: rt,
        checkPropTypes: Nt,
        resetWarningCache: St
      };
      return Bt.PropTypes = Bt, Bt
    }
  },
  8271: (tt, rt, Bt) => {
    tt.exports = Bt(8279)()
  },
  8287: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38954: () => {},
  8334: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      e: () => gt,
      g: () => kt,
      h: () => it,
      k: () => xt,
      l: () => St,
      m: () => Nt,
      o: () => Dt,
      p: () => dt,
      q: () => nt
    });
    const kt = 5;

    function St(tt) {
      return tt === kt
    }

    function Nt(tt) {
      return [...tt.features]
    }
    const gt = 262144,
      Lt = 256,
      Yt = 256;

    function Dt(tt) {
      if ("object" !== typeof tt || null === tt || Array.isArray(tt)) return "The pack has no files.";
      const rt = [];
      for (const [Bt, kt] of Object.entries(tt)) {
        if ("string" !== typeof kt) return `${Bt} isn't text.`;
        rt.push({
          path: Bt,
          source: kt
        })
      }
      return rt.sort(((tt, rt) => xt(tt.path, rt.path))),
        function(tt) {
          if (0 === tt.length) return "The pack has no .wgsl files.";
          if (tt.length > Lt) return `The pack has more than ${Lt} .wgsl files.`;
          const rt = new Set;
          for (const {
              path: Bt
            }
            of tt) {
            const tt = Ut(Bt);
            if (null !== tt) return tt;
            if (rt.has(Bt)) return `The pack has two files at ${Bt}.`;
            rt.add(Bt)
          }
          return nt(tt) > gt ? `The pack's .wgsl files are over ${gt/1024} KB in total.` : null
        }(rt) ?? rt
    }

    function dt(tt) {
      const rt = {};
      for (const Bt of tt) rt[Bt.path] = Bt.source;
      return rt
    }

    function xt(tt, rt) {
      return tt < rt ? -1 : tt > rt ? 1 : 0
    }

    function nt(tt) {
      const rt = new TextEncoder;
      let Bt = 0;
      for (const {
          source: kt
        }
        of tt) Bt += rt.encode(kt).byteLength;
      return Bt
    }

    function Ut(tt) {
      if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
      if (tt.length > Yt) return `A file path is over ${Yt} characters.`;
      if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
      return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
    }
    const Mt = /^(.*)\[rot\[([1-4])$/;

    function it(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const kt = new Map;
      rt.forEach(((tt, rt) => {
        let {
          numAnimStates: Bt,
          animStartIdx: St
        } = tt;
        for (let Nt = 1; Nt < Bt; Nt++) kt.set(St + Nt - 1, rt)
      }));
      const St = Object.entries(tt),
        Nt = new Map;
      for (const [it, Wt] of St) {
        const tt = Mt.exec(it);
        "1" === tt?.[2] && Nt.set(tt[1], Wt + 1)
      }
      const gt = tt => {
          const rt = Mt.exec(tt);
          return rt && Nt.has(rt[1]) ? {
            root: rt[1],
            rotation: Number(rt[2]) - 1
          } : null
        },
        Lt = new Set(St.map((tt => {
          let [rt] = tt;
          return gt(rt)?.root ?? rt
        }))),
        Yt = (tt, Bt) => {
          const kt = tt.replace(/_?0$/, "");
          return (rt[Bt]?.numAnimStates ?? 0) > 1 && !Lt.has(kt) ? kt : tt
        },
        Dt = new Map;
      for (const [Mt, it] of St) Dt.set(it, Yt(gt(Mt)?.root ?? Mt, it));
      const dt = St.reduce(((tt, rt) => {
          let [, Bt] = rt;
          return Math.max(tt, Bt + 1)
        }), 0),
        xt = Array.from({
          length: dt
        }, ((tt, rt) => ({
          id: rt + 1,
          rotation: 0
        }))),
        nt = new Map,
        Ut = new Map;
      for (const [Mt, it] of St) {
        const tt = gt(Mt),
          rt = kt.get(it);
        if (void 0 !== rt) {
          const Bt = Dt.get(rt);
          Ut.set(Mt, {
            name: Mt,
            texture: Bt,
            kind: "frame"
          }), tt && !Ut.has(tt.root) && Ut.set(tt.root, {
            name: tt.root,
            texture: Bt,
            kind: "frame"
          });
          continue
        }
        const Bt = Dt.get(it),
          St = tt?.root ?? Mt;
        if (Bt !== St && Ut.set(St, {
            name: St,
            texture: Bt,
            kind: "frame"
          }), tt) {
          const rt = Nt.get(tt.root);
          xt[it] = {
            id: rt,
            rotation: tt.rotation
          }, nt.set(Bt, rt), Ut.set(Mt, {
            name: Mt,
            texture: Bt,
            kind: "rotation"
          })
        } else nt.set(Bt, it + 1)
      }
      for (const Mt of nt.keys()) Ut.delete(Mt);
      for (const [Mt, it] of Bt) {
        const tt = nt.get(it);
        void 0 === tt || nt.has(Mt) || (nt.set(Mt, tt), Ut.delete(Mt))
      }
      return {
        named: [...nt].sort(((tt, rt) => {
          let [Bt] = tt, [kt] = rt;
          return Bt < kt ? -1 : Bt > kt ? 1 : 0
        })).map((tt => {
          let [rt, Bt] = tt;
          return {
            name: rt,
            id: Bt
          }
        })),
        aliases: [...Ut.values()],
        layers: xt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);