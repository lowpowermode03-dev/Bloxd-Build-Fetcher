export const id = 150;
export const ids = [150];
export const modules = {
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
  55129: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      runClientGameMessage: () => oi
    });
    var ei = Ui(3430),
      Ri = Ui(162),
      Wi = Ui(3465),
      mi = Ui(1771),
      li = Ui(38896),
      Gi = Ui(8324),
      Ii = Ui(1320),
      vi = Ui.n(Ii),
      Si = Ui(80),
      Pi = Ui(1803),
      Di = Ui(1939),
      Zi = Ui(171),
      Xi = Ui(1470),
      Qi = Ui(1845),
      zi = Ui(1557),
      Yi = Ui(1590),
      di = Ui(1366);

    function si(ii) {
      let {
        onFilePicked: ui
      } = ii;
      const {
        t: Ui
      } = (0, Xi.H)(), [ei, Ri] = (0, Si.useState)(null), {
        getRootProps: Wi,
        getInputProps: mi,
        isDragActive: li
      } = (0, Gi.b)({
        onDrop: ii => {
          ii.length > 0 && Ri(ii[0])
        },
        useFsAccessApi: !1
      }), Ii = ei && ei.size > 1024 * Zi.Sc;
      return (0, di.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, di.jsxs)("div", {
          ...Wi({
            className: vi()("SchematicUpload", {
              ActiveDrag: li
            })
          }),
          children: [(0, di.jsx)("input", {
            ...mi({
              accept: ".bloxdschem"
            })
          }), !li && ei ? (0, di.jsxs)(di.Fragment, {
            children: [(0, di.jsx)("div", {
              className: vi()("SchematicUploadIcon", "Active", {
                TooBig: Ii
              }),
              children: (0, di.jsx)(Qi.e, {
                name: "file-lines"
              })
            }), (0, di.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: ei.name
            })]
          }) : (0, di.jsxs)(di.Fragment, {
            children: [(0, di.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, di.jsx)(Qi.e, {
                name: "up-from-bracket"
              })
            }), (0, di.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Ui("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, di.jsx)(Di.j, {
          disabled: Ii || !ei,
          className: "SchematicUploadButton",
          onClick: () => {
            !Ii && ei && ui(ei)
          },
          children: Ii ? Ui("worldBuilder:fileTooBig", {
            maxSizeKb: Zi.Sc
          }) : Ui("worldBuilder:upload")
        })]
      })
    }

    function Oi(ii) {
      let {
        ownedSchematics: ui,
        onClose: Ui,
        onChosenPreset: ei,
        onChosenFile: Ri
      } = ii;
      const {
        t: Wi
      } = (0, Xi.H)();
      return (0, di.jsxs)(di.Fragment, {
        children: [(0, di.jsx)(Yi.c, {
          role: "heading",
          "aria-level": 1,
          children: Wi("worldBuilder:loadSchematic")
        }), (0, di.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, di.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Wi("worldBuilder:chooseOneOfYourSchematics")
          }), (0, di.jsx)(zi.e, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, di.jsx)(li.d, {
              schematics: ui,
              onSchematicPicked: ii => {
                ei(ii.schematicId), Ui()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, di.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Wi("worldBuilder:uploadNewSchematic")
          }), (0, di.jsx)(si, {
            onFilePicked: async ii => {
              try {
                await Ri(ii)
              } catch (ui) {
                console.warn("Schematic upload failed", ui)
              } finally {
                Ui()
              }
            }
          })]
        })]
      })
    }
    var ti = Ui(8273),
      Ti = Ui(2304),
      qi = Ui(7103),
      gi = Ui(764);

    function ri(ii) {
      var ui;
      let {
        ownedSchematics: Ui,
        onClose: ei,
        onChosenEdit: Ri,
        onChosenNew: Wi,
        onChosenDownload: mi
      } = ii;
      const {
        t: Gi
      } = (0, Xi.H)(), [Ii, vi] = (0, Si.useState)("choose"), [Pi, Zi] = (0, Si.useState)(null), [Qi, si] = (0, Si.useState)(null);
      return (0, di.jsxs)(di.Fragment, {
        children: [(0, di.jsx)(Yi.c, {
          role: "heading",
          "aria-level": 1,
          children: Gi("worldBuilder:saveSchematic")
        }), (0, di.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === Ii && (0, di.jsxs)(di.Fragment, {
            children: [(0, di.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Gi("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, di.jsx)(zi.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, di.jsx)(li.d, {
                schematics: Ui,
                onSchematicPicked: ii => {
                  Zi(ii.schematicId), si("existing"), vi("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, di.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Gi("general:otherOptions")
            }), (0, di.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, di.jsx)(Di.j, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  si("new"), vi("save")
                },
                children: Gi("worldBuilder:saveAsNewSchematic")
              }), (0, di.jsx)(Di.e, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  si("file"), vi("save")
                },
                children: Gi("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== Ii && (0, di.jsx)(ki, {
            type: Qi,
            ownedSchematics: Ui,
            onSubmit: (ii, ui, Ui) => {
              "file" === Qi ? mi(ui, ii) : "new" === Qi ? Wi(ui, Ui, ii) : Ri(Pi, ui, Ui, ii), ei()
            },
            onBack: () => {
              vi("choose")
            },
            prepopName: "existing" === Qi ? null === (ui = Ui.find((ii => ii.schematicId === Pi))) || void 0 === ui ? void 0 : ui.name : null
          })]
        })]
      })
    }

    function ki(ii) {
      let {
        type: ui,
        prepopName: Ui,
        ownedSchematics: ei,
        onSubmit: Ri,
        onBack: Wi
      } = ii;
      const {
        t: mi
      } = (0, Xi.H)(), [li, Gi] = (0, Si.useState)(""), [Ii, Pi] = (0, Si.useState)(""), [Zi, Qi] = (0, Si.useState)(null), [zi, Yi] = (0, Si.useState)(!0), si = ii => {
        var Ri;
        ii = null !== (Ri = ii) && void 0 !== Ri ? Ri : li;
        const Wi = (0, gi.pb)(ii, "new" === ui || "existing" === ui && ii !== Ui);
        return Wi ? (Qi(mi(Wi.translationKey, Wi.params)), !1) : "new" === ui && ei.find((ui => ui.name === ii)) ? (Qi(mi("worldBuilder:schematicAlreadyExists")), !1) : (Qi(null), !0)
      };
      return (0, di.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, di.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: mi("general:name")
        }), (0, di.jsx)(Ti.c, {
          className: vi()("SaveSchematicName", {
            Error: Zi
          }),
          forcedText: Ui,
          onValueChange: ii => {
            Gi(ii), si(ii)
          },
          placeholderText: mi("worldBuilder:schematicNamePlaceholder"),
          maxLength: gi.jb
        }), (0, di.jsx)("h2", {
          className: vi()("SaveSchematicError", {
            Hidden: !Zi
          }),
          children: Zi
        }), (0, di.jsx)("h2", {
          className: vi()("SchematicPopupSubtitle", {
            Hidden: "file" === ui
          }),
          children: mi("general:description")
        }), (0, di.jsx)(Ti.c, {
          className: vi()("SaveSchematicDescription", {
            Hidden: "file" === ui
          }),
          onValueChange: Pi,
          placeholderText: mi("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: gi.hb,
          useTextarea: !0
        }), (0, di.jsxs)("div", {
          className: vi()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === ui
          }),
          children: [(0, di.jsx)(qi.d, {
            checked: zi,
            onChange: ii => {
              Yi(ii.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, di.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: mi("existing" === ui ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === ui && (0, di.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: mi("worldBuilder:lobbyCodeWarning")
        }), (0, di.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, di.jsx)(Di.j, {
            className: "SaveSchematicButton",
            onClick: () => {
              si() && Ri(zi, li, Ii)
            },
            children: mi("file" === ui ? "general:download" : "general:save")
          }), (0, di.jsx)(Di.N, {
            className: "SaveSchematicButton",
            onClick: Wi,
            children: mi("general:cancel")
          })]
        })]
      })
    }
    var ji = Ui(1996),
      ni = Ui(1521),
      Vi = Ui(1399);
    async function Hi(ii) {
      var ui;
      let Ui;
      try {
        const ui = await Vi.userContextManager.getCurrentUserContext();
        Ui = await ji.d.makeSocialApiRequest("/social/get-custom-game-live-counts", ui, {
          schematicId: ii
        })
      } catch (Wi) {
        return console.warn("Couldn't count a custom game's players before saving over it", Wi), !0
      }
      if (!((null === (ui = Ui) || void 0 === ui ? void 0 : ui.players) >= 1)) return !0;
      const ei = function(ii) {
          let {
            lobbies: ui,
            players: Ui
          } = ii;
          return ui > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : Ui > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(Ui),
        Ri = (0, Xi.s)(ni.d.get().getCurrentLanguageCode(), ei);
      return !0 === await Pi.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: ei,
        textOpts: {
          title: {
            lobbies: Ui.lobbies.toLocaleString(Ri),
            players: Ui.players.toLocaleString(Ri)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var Ei = Ui(2616),
      fi = Ui(1478),
      Ni = Ui(2365),
      yi = Ui(42471);
    let Ki = null;

    function ci(ii) {
      Ei.gameBridge.send("sendChatMessage", {
        Bv: `//export ${ii}`,
        channelName: null
      })
    }

    function oi(ii, ui) {
      if ("devDownloadJson" !== ii) ! function(ii, ui) {
        const Ui = fi.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, mi.b)().websocketUrl);
        let Gi = !1;
        const Ii = async (ii, ui) => {
          if (Gi) return;
          Gi = !0;
          const {
            gameNameWithVariation: ei,
            lobbyName: Ri
          } = (0, mi.b)(), li = {
            gameNameWithVariation: ei,
            lobbyName: Ri
          };
          return await (0, Vi.postJsonWithMetricsCookiesAndJsonResponse)(`${Ui}/schematic/${ii}`, Wi.k[ii].toBuffer({
            ...li,
            ...ui
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ii) {
          let ii = !1;
          ! function(ii) {
            let {
              ownedSchematics: ui,
              onChosenDownload: Ui,
              onChosenEdit: ei,
              onChosenNew: Ri,
              onClose: Wi
            } = ii;
            Pi.NotificationProvider.showCustomPopup({
              body: ii => (0, di.jsx)(ri, {
                ownedSchematics: ui,
                onChosenDownload: Ui,
                onChosenEdit: ei,
                onChosenNew: Ri,
                onClose: ii
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: Wi,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: ui,
            onChosenDownload: (ii, ui) => {
              Ii("download-schematic", {
                name: ii,
                includeLobbyCode: ui
              }).then((ui => {
                let {
                  buffer: {
                    data: Ui
                  }
                } = ui;
                const Ri = ei.sS.from(Ui);
                (0, Ni.downloadBlob)(new Blob([Ri], {
                  type: "application/octet-stream"
                }), `${ii}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (ii) return;
              Ii("cancel", {})
            },
            onChosenEdit: (ui, Ui, ei, Ri) => {
              const Wi = {
                schematicId: ui,
                name: Ui,
                description: ei,
                includeLobbyCode: Ri
              };
              ii = !0, Hi(ui).then((ii => {
                if (ii) Ii("save-to-profile", Wi);
                else {
                  Ii("cancel", {})
                }
              }))
            },
            onChosenNew: (ii, ui, Ui) => {
              Ii("save-to-profile", {
                schematicId: null,
                name: ii,
                description: ui,
                includeLobbyCode: Ui
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === ii) ! function(ii) {
          let {
            ownedSchematics: ui,
            onChosenFile: Ui,
            onChosenPreset: ei,
            onClose: Ri
          } = ii;
          Pi.NotificationProvider.showCustomPopup({
            body: ii => (0, di.jsx)(Oi, {
              ownedSchematics: ui,
              onChosenFile: Ui,
              onChosenPreset: ei,
              onClose: ii
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: Ri,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: ui,
          onChosenFile: async ii => {
            const ui = ei.sS.from(await ii.arrayBuffer()),
              {
                gameNameWithVariation: Ri,
                lobbyName: li
              } = (0, mi.b)();
            await (0, Vi.postBinaryWithMetricsCookiesAndCustomResponse)(`${Ui}/schematic/upload-schematic`, Wi.k["upload-schematic"].toBuffer({
              gameNameWithVariation: Ri,
              lobbyName: li,
              schematic: ui
            }), {
              retries: 1
            }, Vi.HttpPayloadType.json)
          },
          onChosenPreset: ii => {
            Ii("load-from-profile", {
              schematicId: ii
            })
          },
          onClose: () => {
            Ii("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ii)(0, li.e)({
          ownedSchematics: Array.isArray(ui) ? ui : ui.schematics,
          currentWorldSchematicId: Array.isArray(ui) ? null : ui.currentWorldSchematicId,
          onClose: () => {
            Ii("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ii) {
          var vi;
          const ii = null !== (vi = ui.schematic) && void 0 !== vi ? vi : ui;
          (0, ti.j)({
            schematic: ii,
            inSourceWorld: ii.schematicId === ui.currentWorldSchematicId,
            presetGameCategory: (0, yi.h)(),
            onClose: () => {
              Ii("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === ii) {
          var Si;
          if (!Array.isArray(ui) || "string" !== typeof ui[0] || "string" !== typeof ui[1]) return;
          const [ii, Ui] = ui;
          if ((null === (Si = Ki) || void 0 === Si ? void 0 : Si.token) === Ui) return void(null !== Ki.answer && ci(Ki.answer));
          const ei = {
            token: Ui,
            answer: null
          };
          Ki = ei, Hi(ii).then((ii => {
            ei.answer = `${ii?Ri.p:Ri.l}${Ui}`, ci(ei.answer)
          }))
        } else console.error(`Unknown plugin message type ${ii}`)
      }(ii, ui);
      else {
        const ii = JSON.stringify(ui.data, null, 2);
        (0, Ni.downloadBlob)(new Blob([ii], {
          type: "application/json"
        }), ui.filename)
      }
    }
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
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);