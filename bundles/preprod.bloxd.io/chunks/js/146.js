export const id = 146;
export const ids = [146];
export const modules = {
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
  54809: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      runClientGameMessage: () => ZV
    });
    var kV = FV(3408),
      iV = FV(167),
      lV = FV(3447),
      fV = FV(1837),
      KV = FV(38867),
      yV = FV(8070),
      IV = FV(1414),
      dV = FV.n(IV),
      XV = FV(76),
      MV = FV(1863),
      LV = FV(1979),
      jV = FV(169),
      RV = FV(1565),
      eV = FV(1897),
      gV = FV(1649),
      YV = FV(1683),
      wV = FV(1444);

    function oV(VV) {
      let {
        onFilePicked: GV
      } = VV;
      const {
        t: FV
      } = (0, RV.D)(), [kV, iV] = (0, XV.useState)(null), {
        getRootProps: lV,
        getInputProps: fV,
        isDragActive: KV
      } = (0, yV.c)({
        onDrop: VV => {
          VV.length > 0 && iV(VV[0])
        },
        useFsAccessApi: !1
      }), IV = kV && kV.size > 1024 * jV.zc;
      return (0, wV.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, wV.jsxs)("div", {
          ...lV({
            className: dV()("SchematicUpload", {
              ActiveDrag: KV
            })
          }),
          children: [(0, wV.jsx)("input", {
            ...fV({
              accept: ".bloxdschem"
            })
          }), !KV && kV ? (0, wV.jsxs)(wV.Fragment, {
            children: [(0, wV.jsx)("div", {
              className: dV()("SchematicUploadIcon", "Active", {
                TooBig: IV
              }),
              children: (0, wV.jsx)(eV.e, {
                name: "file-lines"
              })
            }), (0, wV.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: kV.name
            })]
          }) : (0, wV.jsxs)(wV.Fragment, {
            children: [(0, wV.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, wV.jsx)(eV.e, {
                name: "up-from-bracket"
              })
            }), (0, wV.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: FV("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, wV.jsx)(LV.h, {
          disabled: IV || !kV,
          className: "SchematicUploadButton",
          onClick: () => {
            !IV && kV && GV(kV)
          },
          children: IV ? FV("worldBuilder:fileTooBig", {
            maxSizeKb: jV.zc
          }) : FV("worldBuilder:upload")
        })]
      })
    }

    function OV(VV) {
      let {
        ownedSchematics: GV,
        onClose: FV,
        onChosenPreset: kV,
        onChosenFile: iV
      } = VV;
      const {
        t: lV
      } = (0, RV.D)();
      return (0, wV.jsxs)(wV.Fragment, {
        children: [(0, wV.jsx)(YV.d, {
          role: "heading",
          "aria-level": 1,
          children: lV("worldBuilder:loadSchematic")
        }), (0, wV.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, wV.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: lV("worldBuilder:chooseOneOfYourSchematics")
          }), (0, wV.jsx)(gV.e, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, wV.jsx)(KV.d, {
              schematics: GV,
              onSchematicPicked: VV => {
                kV(VV.schematicId), FV()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, wV.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: lV("worldBuilder:uploadNewSchematic")
          }), (0, wV.jsx)(oV, {
            onFilePicked: async VV => {
              try {
                await iV(VV)
              } catch (GV) {
                console.warn("Schematic upload failed", GV)
              } finally {
                FV()
              }
            }
          })]
        })]
      })
    }
    var tV = FV(8007),
      qV = FV(2351),
      AV = FV(6816),
      TV = FV(786);

    function cV(VV) {
      var GV;
      let {
        ownedSchematics: FV,
        onClose: kV,
        onChosenEdit: iV,
        onChosenNew: lV,
        onChosenDownload: fV
      } = VV;
      const {
        t: yV
      } = (0, RV.D)(), [IV, dV] = (0, XV.useState)("choose"), [MV, jV] = (0, XV.useState)(null), [eV, oV] = (0, XV.useState)(null);
      return (0, wV.jsxs)(wV.Fragment, {
        children: [(0, wV.jsx)(YV.d, {
          role: "heading",
          "aria-level": 1,
          children: yV("worldBuilder:saveSchematic")
        }), (0, wV.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === IV && (0, wV.jsxs)(wV.Fragment, {
            children: [(0, wV.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: yV("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, wV.jsx)(gV.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, wV.jsx)(KV.d, {
                schematics: FV,
                onSchematicPicked: VV => {
                  jV(VV.schematicId), oV("existing"), dV("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, wV.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: yV("general:otherOptions")
            }), (0, wV.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, wV.jsx)(LV.h, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  oV("new"), dV("save")
                },
                children: yV("worldBuilder:saveAsNewSchematic")
              }), (0, wV.jsx)(LV.d, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  oV("file"), dV("save")
                },
                children: yV("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== IV && (0, wV.jsx)(pV, {
            type: eV,
            ownedSchematics: FV,
            onSubmit: (VV, GV, FV) => {
              "file" === eV ? fV(GV, VV) : "new" === eV ? lV(GV, FV, VV) : iV(MV, GV, FV, VV), kV()
            },
            onBack: () => {
              dV("choose")
            },
            prepopName: "existing" === eV ? null === (GV = FV.find((VV => VV.schematicId === MV))) || void 0 === GV ? void 0 : GV.name : null
          })]
        })]
      })
    }

    function pV(VV) {
      let {
        type: GV,
        prepopName: FV,
        ownedSchematics: kV,
        onSubmit: iV,
        onBack: lV
      } = VV;
      const {
        t: fV
      } = (0, RV.D)(), [KV, yV] = (0, XV.useState)(""), [IV, MV] = (0, XV.useState)(""), [jV, eV] = (0, XV.useState)(null), [gV, YV] = (0, XV.useState)(!0), oV = VV => {
        var iV;
        VV = null !== (iV = VV) && void 0 !== iV ? iV : KV;
        const lV = (0, TV.nb)(VV, "new" === GV || "existing" === GV && VV !== FV);
        return lV ? (eV(fV(lV.translationKey, lV.params)), !1) : "new" === GV && kV.find((GV => GV.name === VV)) ? (eV(fV("worldBuilder:schematicAlreadyExists")), !1) : (eV(null), !0)
      };
      return (0, wV.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, wV.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: fV("general:name")
        }), (0, wV.jsx)(qV.c, {
          className: dV()("SaveSchematicName", {
            Error: jV
          }),
          forcedText: FV,
          onValueChange: VV => {
            yV(VV), oV(VV)
          },
          placeholderText: fV("worldBuilder:schematicNamePlaceholder"),
          maxLength: TV.eb
        }), (0, wV.jsx)("h2", {
          className: dV()("SaveSchematicError", {
            Hidden: !jV
          }),
          children: jV
        }), (0, wV.jsx)("h2", {
          className: dV()("SchematicPopupSubtitle", {
            Hidden: "file" === GV
          }),
          children: fV("general:description")
        }), (0, wV.jsx)(qV.c, {
          className: dV()("SaveSchematicDescription", {
            Hidden: "file" === GV
          }),
          onValueChange: MV,
          placeholderText: fV("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: TV.db,
          useTextarea: !0
        }), (0, wV.jsxs)("div", {
          className: dV()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === GV
          }),
          children: [(0, wV.jsx)(AV.e, {
            checked: gV,
            onChange: VV => {
              YV(VV.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, wV.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: fV("existing" === GV ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === GV && (0, wV.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: fV("worldBuilder:lobbyCodeWarning")
        }), (0, wV.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, wV.jsx)(LV.h, {
            className: "SaveSchematicButton",
            onClick: () => {
              oV() && iV(gV, KV, IV)
            },
            children: fV("file" === GV ? "general:download" : "general:save")
          }), (0, wV.jsx)(LV.N, {
            className: "SaveSchematicButton",
            onClick: lV,
            children: fV("general:cancel")
          })]
        })]
      })
    }
    var aV = FV(2019),
      BV = FV(1623),
      mV = FV(1475);
    async function DV(VV) {
      var GV;
      let FV;
      try {
        const GV = await mV.userContextManager.getCurrentUserContext();
        FV = await aV.e.makeSocialApiRequest("/social/get-custom-game-live-counts", GV, {
          schematicId: VV
        })
      } catch (lV) {
        return console.warn("Couldn't count a custom game's players before saving over it", lV), !0
      }
      if (!((null === (GV = FV) || void 0 === GV ? void 0 : GV.players) >= 1)) return !0;
      const kV = function(VV) {
          let {
            lobbies: GV,
            players: FV
          } = VV;
          return GV > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : FV > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(FV),
        iV = (0, RV.p)(BV.f.get().getCurrentLanguageCode(), kV);
      return !0 === await MV.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: kV,
        textOpts: {
          title: {
            lobbies: FV.lobbies.toLocaleString(iV),
            players: FV.players.toLocaleString(iV)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var CV = FV(2645),
      UV = FV(1572),
      JV = FV(2423),
      EV = FV(42489);
    let uV = null;

    function rV(VV) {
      CV.gameBridge.send("sendChatMessage", {
        Nd: `//export ${VV}`,
        channelName: null
      })
    }

    function ZV(VV, GV) {
      if ("devDownloadJson" !== VV) ! function(VV, GV) {
        const FV = UV.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, fV.b)().websocketUrl);
        let yV = !1;
        const IV = async (VV, GV) => {
          if (yV) return;
          yV = !0;
          const {
            gameNameWithVariation: kV,
            lobbyName: iV
          } = (0, fV.b)(), KV = {
            gameNameWithVariation: kV,
            lobbyName: iV
          };
          return await (0, mV.postJsonWithMetricsCookiesAndJsonResponse)(`${FV}/schematic/${VV}`, lV.n[VV].toBuffer({
            ...KV,
            ...GV
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === VV) {
          let VV = !1;
          ! function(VV) {
            let {
              ownedSchematics: GV,
              onChosenDownload: FV,
              onChosenEdit: kV,
              onChosenNew: iV,
              onClose: lV
            } = VV;
            MV.NotificationProvider.showCustomPopup({
              body: VV => (0, wV.jsx)(cV, {
                ownedSchematics: GV,
                onChosenDownload: FV,
                onChosenEdit: kV,
                onChosenNew: iV,
                onClose: VV
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: lV,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: GV,
            onChosenDownload: (VV, GV) => {
              IV("download-schematic", {
                name: VV,
                includeLobbyCode: GV
              }).then((GV => {
                let {
                  buffer: {
                    data: FV
                  }
                } = GV;
                const iV = kV.oX.from(FV);
                (0, JV.downloadBlob)(new Blob([iV], {
                  type: "application/octet-stream"
                }), `${VV}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (VV) return;
              IV("cancel", {})
            },
            onChosenEdit: (GV, FV, kV, iV) => {
              const lV = {
                schematicId: GV,
                name: FV,
                description: kV,
                includeLobbyCode: iV
              };
              VV = !0, DV(GV).then((VV => {
                if (VV) IV("save-to-profile", lV);
                else {
                  IV("cancel", {})
                }
              }))
            },
            onChosenNew: (VV, GV, FV) => {
              IV("save-to-profile", {
                schematicId: null,
                name: VV,
                description: GV,
                includeLobbyCode: FV
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === VV) ! function(VV) {
          let {
            ownedSchematics: GV,
            onChosenFile: FV,
            onChosenPreset: kV,
            onClose: iV
          } = VV;
          MV.NotificationProvider.showCustomPopup({
            body: VV => (0, wV.jsx)(OV, {
              ownedSchematics: GV,
              onChosenFile: FV,
              onChosenPreset: kV,
              onClose: VV
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: iV,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: GV,
          onChosenFile: async VV => {
            const GV = kV.oX.from(await VV.arrayBuffer()),
              {
                gameNameWithVariation: iV,
                lobbyName: KV
              } = (0, fV.b)();
            await (0, mV.postBinaryWithMetricsCookiesAndCustomResponse)(`${FV}/schematic/upload-schematic`, lV.n["upload-schematic"].toBuffer({
              gameNameWithVariation: iV,
              lobbyName: KV,
              schematic: GV
            }), {
              retries: 1
            }, mV.HttpPayloadType.json)
          },
          onChosenPreset: VV => {
            IV("load-from-profile", {
              schematicId: VV
            })
          },
          onClose: () => {
            IV("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === VV)(0, KV.f)({
          ownedSchematics: Array.isArray(GV) ? GV : GV.schematics,
          currentWorldSchematicId: Array.isArray(GV) ? null : GV.currentWorldSchematicId,
          onClose: () => {
            IV("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === VV) {
          var dV;
          const VV = null !== (dV = GV.schematic) && void 0 !== dV ? dV : GV;
          (0, tV.j)({
            schematic: VV,
            inSourceWorld: VV.schematicId === GV.currentWorldSchematicId,
            presetGameCategory: (0, EV.i)(),
            onClose: () => {
              IV("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === VV) {
          var XV;
          if (!Array.isArray(GV) || "string" !== typeof GV[0] || "string" !== typeof GV[1]) return;
          const [VV, FV] = GV;
          if ((null === (XV = uV) || void 0 === XV ? void 0 : XV.token) === FV) return void(null !== uV.answer && rV(uV.answer));
          const kV = {
            token: FV,
            answer: null
          };
          uV = kV, DV(VV).then((VV => {
            kV.answer = `${VV?iV.n:iV.k}${FV}`, rV(kV.answer)
          }))
        } else console.error(`Unknown plugin message type ${VV}`)
      }(VV, GV);
      else {
        const VV = JSON.stringify(GV.data, null, 2);
        (0, JV.downloadBlob)(new Blob([VV], {
          type: "application/json"
        }), GV.filename)
      }
    }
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
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);