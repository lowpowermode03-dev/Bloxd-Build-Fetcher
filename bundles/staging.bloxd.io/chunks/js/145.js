export const id = 145;
export const ids = [145];
export const modules = {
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
  55054: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      runClientGameMessage: () => iI
    });
    var AI = eI(3292),
      XI = eI(733),
      aI = eI(3333),
      KI = eI(1713),
      SI = eI(38787),
      fI = eI(7862),
      GI = eI(1309),
      uI = eI.n(GI),
      yI = eI(73),
      TI = eI(1736),
      HI = eI(1853),
      vI = eI(441),
      cI = eI(1438),
      JI = eI(1771),
      BI = eI(1533),
      hI = eI(1559),
      pI = eI(1336);

    function zI(II) {
      let {
        onFilePicked: LI
      } = II;
      const {
        t: eI
      } = (0, cI.C)(), [AI, XI] = (0, yI.useState)(null), {
        getRootProps: aI,
        getInputProps: KI,
        isDragActive: SI
      } = (0, fI.e)({
        onDrop: II => {
          II.length > 0 && XI(II[0])
        },
        useFsAccessApi: !1
      }), GI = AI && AI.size > 1024 * vI.Kc;
      return (0, pI.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, pI.jsxs)("div", {
          ...aI({
            className: uI()("SchematicUpload", {
              ActiveDrag: SI
            })
          }),
          children: [(0, pI.jsx)("input", {
            ...KI({
              accept: ".bloxdschem"
            })
          }), !SI && AI ? (0, pI.jsxs)(pI.Fragment, {
            children: [(0, pI.jsx)("div", {
              className: uI()("SchematicUploadIcon", "Active", {
                TooBig: GI
              }),
              children: (0, pI.jsx)(JI.d, {
                name: "file-lines"
              })
            }), (0, pI.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: AI.name
            })]
          }) : (0, pI.jsxs)(pI.Fragment, {
            children: [(0, pI.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, pI.jsx)(JI.d, {
                name: "up-from-bracket"
              })
            }), (0, pI.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: eI("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, pI.jsx)(HI.k, {
          disabled: GI || !AI,
          className: "SchematicUploadButton",
          onClick: () => {
            !GI && AI && LI(AI)
          },
          children: GI ? eI("worldBuilder:fileTooBig", {
            maxSizeKb: vI.Kc
          }) : eI("worldBuilder:upload")
        })]
      })
    }

    function dI(II) {
      let {
        ownedSchematics: LI,
        onClose: eI,
        onChosenPreset: AI,
        onChosenFile: XI
      } = II;
      const {
        t: aI
      } = (0, cI.C)();
      return (0, pI.jsxs)(pI.Fragment, {
        children: [(0, pI.jsx)(hI.c, {
          role: "heading",
          "aria-level": 1,
          children: aI("worldBuilder:loadSchematic")
        }), (0, pI.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, pI.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: aI("worldBuilder:chooseOneOfYourSchematics")
          }), (0, pI.jsx)(BI.b, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, pI.jsx)(SI.c, {
              schematics: LI,
              onSchematicPicked: II => {
                AI(II.schematicId), eI()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, pI.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: aI("worldBuilder:uploadNewSchematic")
          }), (0, pI.jsx)(zI, {
            onFilePicked: async II => {
              try {
                await XI(II)
              } catch (LI) {
                console.warn("Schematic upload failed", LI)
              } finally {
                eI()
              }
            }
          })]
        })]
      })
    }
    var CI = eI(7815),
      wI = eI(2203),
      mI = eI(6636),
      UI = eI(424);

    function sI(II) {
      var LI;
      let {
        ownedSchematics: eI,
        onClose: AI,
        onChosenEdit: XI,
        onChosenNew: aI,
        onChosenDownload: KI
      } = II;
      const {
        t: fI
      } = (0, cI.C)(), [GI, uI] = (0, yI.useState)("choose"), [TI, vI] = (0, yI.useState)(null), [JI, zI] = (0, yI.useState)(null);
      return (0, pI.jsxs)(pI.Fragment, {
        children: [(0, pI.jsx)(hI.c, {
          role: "heading",
          "aria-level": 1,
          children: fI("worldBuilder:saveSchematic")
        }), (0, pI.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === GI && (0, pI.jsxs)(pI.Fragment, {
            children: [(0, pI.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: fI("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, pI.jsx)(BI.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, pI.jsx)(SI.c, {
                schematics: eI,
                onSchematicPicked: II => {
                  vI(II.schematicId), zI("existing"), uI("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, pI.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: fI("general:otherOptions")
            }), (0, pI.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, pI.jsx)(HI.k, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  zI("new"), uI("save")
                },
                children: fI("worldBuilder:saveAsNewSchematic")
              }), (0, pI.jsx)(HI.f, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  zI("file"), uI("save")
                },
                children: fI("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== GI && (0, pI.jsx)(WI, {
            type: JI,
            ownedSchematics: eI,
            onSubmit: (II, LI, eI) => {
              "file" === JI ? KI(LI, II) : "new" === JI ? aI(LI, eI, II) : XI(TI, LI, eI, II), AI()
            },
            onBack: () => {
              uI("choose")
            },
            prepopName: "existing" === JI ? null === (LI = eI.find((II => II.schematicId === TI))) || void 0 === LI ? void 0 : LI.name : null
          })]
        })]
      })
    }

    function WI(II) {
      let {
        type: LI,
        prepopName: eI,
        ownedSchematics: AI,
        onSubmit: XI,
        onBack: aI
      } = II;
      const {
        t: KI
      } = (0, cI.C)(), [SI, fI] = (0, yI.useState)(""), [GI, TI] = (0, yI.useState)(""), [vI, JI] = (0, yI.useState)(null), [BI, hI] = (0, yI.useState)(!0), zI = II => {
        var XI;
        II = null !== (XI = II) && void 0 !== XI ? XI : SI;
        const aI = (0, UI.ib)(II, "new" === LI || "existing" === LI && II !== eI);
        return aI ? (JI(KI(aI.translationKey, aI.params)), !1) : "new" === LI && AI.find((LI => LI.name === II)) ? (JI(KI("worldBuilder:schematicAlreadyExists")), !1) : (JI(null), !0)
      };
      return (0, pI.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, pI.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: KI("general:name")
        }), (0, pI.jsx)(wI.c, {
          className: uI()("SaveSchematicName", {
            Error: vI
          }),
          forcedText: eI,
          onValueChange: II => {
            fI(II), zI(II)
          },
          placeholderText: KI("worldBuilder:schematicNamePlaceholder"),
          maxLength: UI.ab
        }), (0, pI.jsx)("h2", {
          className: uI()("SaveSchematicError", {
            Hidden: !vI
          }),
          children: vI
        }), (0, pI.jsx)("h2", {
          className: uI()("SchematicPopupSubtitle", {
            Hidden: "file" === LI
          }),
          children: KI("general:description")
        }), (0, pI.jsx)(wI.c, {
          className: uI()("SaveSchematicDescription", {
            Hidden: "file" === LI
          }),
          onValueChange: TI,
          placeholderText: KI("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: UI.Y,
          useTextarea: !0
        }), (0, pI.jsxs)("div", {
          className: uI()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === LI
          }),
          children: [(0, pI.jsx)(mI.e, {
            checked: BI,
            onChange: II => {
              hI(II.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, pI.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: KI("existing" === LI ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === LI && (0, pI.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: KI("worldBuilder:lobbyCodeWarning")
        }), (0, pI.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, pI.jsx)(HI.k, {
            className: "SaveSchematicButton",
            onClick: () => {
              zI() && XI(BI, SI, GI)
            },
            children: KI("file" === LI ? "general:download" : "general:save")
          }), (0, pI.jsx)(HI.N, {
            className: "SaveSchematicButton",
            onClick: aI,
            children: KI("general:cancel")
          })]
        })]
      })
    }
    var FI = eI(1905),
      lI = eI(1493),
      nI = eI(1374);
    async function DI(II) {
      var LI;
      let eI;
      try {
        const LI = await nI.userContextManager.getCurrentUserContext();
        eI = await FI.b.makeSocialApiRequest("/social/get-custom-game-live-counts", LI, {
          schematicId: II
        })
      } catch (aI) {
        return console.warn("Couldn't count a custom game's players before saving over it", aI), !0
      }
      if (!((null === (LI = eI) || void 0 === LI ? void 0 : LI.players) >= 1)) return !0;
      const AI = function(II) {
          let {
            lobbies: LI,
            players: eI
          } = II;
          return LI > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : eI > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(eI),
        XI = (0, cI.o)(lI.i.get().getCurrentLanguageCode(), AI);
      return !0 === await TI.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: AI,
        textOpts: {
          title: {
            lobbies: eI.lobbies.toLocaleString(XI),
            players: eI.players.toLocaleString(XI)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var OI = eI(2532),
      MI = eI(1451),
      NI = eI(2294),
      ZI = eI(42505);
    let jI = null;

    function QI(II) {
      OI.gameBridge.send("sendChatMessage", {
        Xy: `//export ${II}`,
        channelName: null
      })
    }

    function iI(II, LI) {
      if ("devDownloadJson" !== II) ! function(II, LI) {
        const eI = MI.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, KI.d)().websocketUrl);
        let fI = !1;
        const GI = async (II, LI) => {
          if (fI) return;
          fI = !0;
          const {
            gameNameWithVariation: AI,
            lobbyName: XI
          } = (0, KI.d)(), SI = {
            gameNameWithVariation: AI,
            lobbyName: XI
          };
          return await (0, nI.postJsonWithMetricsCookiesAndJsonResponse)(`${eI}/schematic/${II}`, aI.o[II].toBuffer({
            ...SI,
            ...LI
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === II) {
          let II = !1;
          ! function(II) {
            let {
              ownedSchematics: LI,
              onChosenDownload: eI,
              onChosenEdit: AI,
              onChosenNew: XI,
              onClose: aI
            } = II;
            TI.NotificationProvider.showCustomPopup({
              body: II => (0, pI.jsx)(sI, {
                ownedSchematics: LI,
                onChosenDownload: eI,
                onChosenEdit: AI,
                onChosenNew: XI,
                onClose: II
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: aI,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: LI,
            onChosenDownload: (II, LI) => {
              GI("download-schematic", {
                name: II,
                includeLobbyCode: LI
              }).then((LI => {
                let {
                  buffer: {
                    data: eI
                  }
                } = LI;
                const XI = AI.Cy.from(eI);
                (0, NI.downloadBlob)(new Blob([XI], {
                  type: "application/octet-stream"
                }), `${II}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (II) return;
              GI("cancel", {})
            },
            onChosenEdit: (LI, eI, AI, XI) => {
              const aI = {
                schematicId: LI,
                name: eI,
                description: AI,
                includeLobbyCode: XI
              };
              II = !0, DI(LI).then((II => {
                if (II) GI("save-to-profile", aI);
                else {
                  GI("cancel", {})
                }
              }))
            },
            onChosenNew: (II, LI, eI) => {
              GI("save-to-profile", {
                schematicId: null,
                name: II,
                description: LI,
                includeLobbyCode: eI
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === II) ! function(II) {
          let {
            ownedSchematics: LI,
            onChosenFile: eI,
            onChosenPreset: AI,
            onClose: XI
          } = II;
          TI.NotificationProvider.showCustomPopup({
            body: II => (0, pI.jsx)(dI, {
              ownedSchematics: LI,
              onChosenFile: eI,
              onChosenPreset: AI,
              onClose: II
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: XI,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: LI,
          onChosenFile: async II => {
            const LI = AI.Cy.from(await II.arrayBuffer()),
              {
                gameNameWithVariation: XI,
                lobbyName: SI
              } = (0, KI.d)();
            await (0, nI.postBinaryWithMetricsCookiesAndCustomResponse)(`${eI}/schematic/upload-schematic`, aI.o["upload-schematic"].toBuffer({
              gameNameWithVariation: XI,
              lobbyName: SI,
              schematic: LI
            }), {
              retries: 1
            }, nI.HttpPayloadType.json)
          },
          onChosenPreset: II => {
            GI("load-from-profile", {
              schematicId: II
            })
          },
          onClose: () => {
            GI("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === II)(0, SI.g)({
          ownedSchematics: Array.isArray(LI) ? LI : LI.schematics,
          currentWorldSchematicId: Array.isArray(LI) ? null : LI.currentWorldSchematicId,
          onClose: () => {
            GI("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === II) {
          var uI;
          const II = null !== (uI = LI.schematic) && void 0 !== uI ? uI : LI;
          (0, CI.j)({
            schematic: II,
            inSourceWorld: II.schematicId === LI.currentWorldSchematicId,
            presetGameCategory: (0, ZI.l)(),
            onClose: () => {
              GI("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === II) {
          var yI;
          if (!Array.isArray(LI) || "string" !== typeof LI[0] || "string" !== typeof LI[1]) return;
          const [II, eI] = LI;
          if ((null === (yI = jI) || void 0 === yI ? void 0 : yI.token) === eI) return void(null !== jI.answer && QI(jI.answer));
          const AI = {
            token: eI,
            answer: null
          };
          jI = AI, DI(II).then((II => {
            AI.answer = `${II?XI.r:XI.p}${eI}`, QI(AI.answer)
          }))
        } else console.error(`Unknown plugin message type ${II}`)
      }(II, LI);
      else {
        const II = JSON.stringify(LI.data, null, 2);
        (0, NI.downloadBlob)(new Blob([II], {
          type: "application/json"
        }), LI.filename)
      }
    }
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
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);