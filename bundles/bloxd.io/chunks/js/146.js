export const id = 146;
export const ids = [146, 150];
export const modules = {
  39687: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm,
      h: () => km
    });
    var dm = Um(50),
      xm = Um(1814),
      Am = Um(1471),
      Dm = Um(1957),
      Bm = Um(7108),
      Pm = Um(8701),
      Lm = Um(1544),
      Fm = Um(1585),
      hm = Um(1361);

    function bm(mm) {
      let {
        loading: Hm,
        schematics: Um,
        onSchematicPicked: dm,
        selectedSchematicIdList: xm = [],
        disableAutoExport: Pm
      } = mm;
      const {
        t: Lm
      } = (0, Am.I)();
      return (0, hm.jsxs)("div", {
        className: "SchematicList",
        children: [Hm && (0, hm.jsx)(Dm.e, {}), !Hm && 0 === Um.length && (0, hm.jsx)("div", {
          className: "NoSchematicsText",
          children: Lm("worldBuilder:noSavedSchematic")
        }), !Hm && Um.map((mm => (0, hm.jsx)(Bm.e, {
          source: {
            type: "schematic",
            schematic: mm
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            dm(mm)
          },
          isSelected: xm.includes(mm.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: mm.isAutoExported && Pm,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, mm.schematicId)))]
      })
    }

    function am(mm) {
      let {
        ownedSchematics: Hm,
        currentWorldSchematicId: Um,
        onClose: xm
      } = mm;
      const {
        t: Dm
      } = (0, Am.I)(), [Bm, am] = (0, dm.useState)(null);
      return (0, hm.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Bm && (0, hm.jsxs)(hm.Fragment, {
          children: [(0, hm.jsx)(Fm.b, {
            role: "heading",
            "aria-level": 1,
            children: Dm("worldBuilder:schematicList")
          }), (0, hm.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, hm.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Dm("worldBuilder:clickSchematicForOptions")
            }), (0, hm.jsx)(Lm.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, hm.jsx)(bm, {
                loading: !1,
                schematics: Hm,
                onSchematicPicked: mm => {
                  am(mm)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Bm && (0, hm.jsx)(Pm.h, {
          schematic: Bm,
          inSourceWorld: Bm.schematicId === Um,
          onSchematicUpdate: mm => {
            am(mm)
          },
          onClose: () => {
            am(null), xm()
          }
        })]
      })
    }

    function km(mm) {
      let {
        ownedSchematics: Hm,
        currentWorldSchematicId: Um,
        onClose: dm
      } = mm;
      xm.NotificationProvider.showCustomPopup({
        body: mm => (0, hm.jsx)(am, {
          ownedSchematics: Hm,
          currentWorldSchematicId: Um,
          onClose: mm
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: dm,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8672: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1844),
      Dm = Um(1957),
      Bm = Um(5891),
      Pm = Um(843),
      Lm = Um(5862),
      Fm = Um(7144),
      hm = Um(1361);

    function bm(mm) {
      let {
        game: Hm,
        defer: Um = !1
      } = mm;
      const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bm = (0, Lm.g)(Hm, dm),
        am = (0, Bm.e)(bm, {
          defer: Um
        }),
        km = void 0 !== am.blurhash;
      return (0, hm.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
          loaderType: "Secondary"
        }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
          className: xm()("SchematicImage", Fm.k, {
            SchematicImageFadeIn: am.fadeIn && !km
          }),
          style: (0, Fm.g)(am),
          children: (0, hm.jsx)(Fm.e, {
            image: am
          })
        }), am.failed && (0, hm.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hm.jsx)(Am.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8806: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => lm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(8769),
      Bm = Um(1957),
      Pm = Um(1471),
      Lm = Um(6750),
      Fm = Um(6910),
      hm = Um(1844),
      bm = Um(6756),
      am = Um(8809),
      km = Um(8822),
      Rm = Um(1361);

    function lm(mm) {
      let {
        folderName: Hm,
        onTexturePackUpdated: xm,
        disabled: lm = !1,
        maxFileSizeMb: Im,
        packOwner: Nm
      } = mm;
      const {
        t: sm
      } = (0, Pm.I)(), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)([]), Xm = (0, dm.useRef)(null);
      async function tm(mm) {
        Mm(!0), cm([]), Xm.current = null;
        try {
          const {
            texturePackJson: Hm,
            warnings: dm
          } = await (0, Lm.p)(mm);
          if ("customGame" === Nm && (0, Fm.k)(Hm)) return void Qm(sm(Fm.b));
          if (void 0 !== Im) {
            const mm = JSON.stringify(Hm).length / 1048576;
            if (mm > Im) return void Qm(sm("customTexturePack:packTooBig", {
              size: mm.toFixed(1),
              max: Im
            }))
          }
          Qm(null);
          const Am = dm.map((mm => {
            let {
              translationKey: Hm,
              params: Um
            } = mm;
            return (0, am.i)(sm, Hm, Um)
          }));
          cm(Am), xm(Hm), Xm.current = Hm,
            function(mm, Hm) {
              const dm = mm.modelOverrides;
              dm && Um.e(301).then((() => Um(40295))).then((Um => {
                let {
                  packDisplayName: xm,
                  refusedPackModels: Am,
                  packModelSummary: Dm
                } = Um;
                const Bm = xm(mm.metaData),
                  Pm = Dm(Bm, Am(Bm, dm, !1));
                Pm && Hm(Pm)
              })).catch((mm => {
                console.error("Checking the texture pack's models failed:", mm)
              }))
            }(Hm, (mm => {
              Xm.current === Hm && cm([...Am, mm])
            }))
        } catch (Hm) {
          if (Hm instanceof bm.b) {
            const mm = "customTexturePack:invalidPack" !== Hm.translationKey || (0, km.g)() ? Hm.translationKey : "customTexturePack:invalidPackZip";
            Qm((0, am.i)(sm, mm, Hm.params))
          } else console.error("Couldn't read the texture pack", Hm), Qm(sm("customTexturePack:errorTitle"))
        } finally {
          Mm(!1)
        }
      }
      const {
        getRootProps: jm,
        getInputProps: Zm,
        isDragActive: Cm,
        open: nm
      } = (0, Dm.b)({
        onDrop: tm,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: lm
      });
      return (0, Rm.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Rm.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [sm("settingsMenu:customTextureWarning"), ".", (0, Rm.jsx)("br", {}), sm("settingsMenu:viewDocumentation"), ":", " ", (0, Rm.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Km && (0, Rm.jsxs)("div", {
          className: "CustomTextureError",
          children: [sm("general:error"), ": ", Km]
        }), qm.length > 0 && (0, Rm.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Rm.jsx)("div", {
            children: sm("customTexturePack:loadedWithSkips")
          }), qm.map((mm => (0, Rm.jsx)("div", {
            children: mm
          }, mm)))]
        }), (0, Rm.jsxs)("div", {
          ...jm({
            className: Am()("CustomTextureFolderUpload", {
              ActiveDrag: Cm,
              Disabled: lm
            })
          }),
          children: [(0, Rm.jsx)("input", {
            ...Zm({
              webkitdirectory: "true"
            })
          }), pm && (0, Rm.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Rm.jsx)(Bm.e, {})
          }), !pm && !Cm && Hm && (0, Rm.jsxs)(Rm.Fragment, {
            children: [(0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Rm.jsx)(hm.d, {
                name: "folder-image"
              })
            }), (0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Hm
            })]
          }), !pm && (Cm || !Hm) && (0, Rm.jsxs)(Rm.Fragment, {
            children: [(0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Rm.jsx)(hm.d, {
                name: "up-from-bracket"
              })
            }), (0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: sm((0, km.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !pm && (0, Rm.jsx)(km.d, {
            disabled: lm,
            openFolderPicker: nm,
            onFiles: mm => {
              tm(mm)
            }
          })]
        })]
      })
    }
  },
  8822: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      g: () => Lm
    });
    var dm = Um(50),
      xm = Um(1946),
      Am = Um(1471),
      Dm = Um(92),
      Bm = Um(6691),
      Pm = Um(1361);

    function Lm() {
      return !(0, Dm.isMobile)()
    }

    function Fm(mm) {
      let {
        disabled: Hm,
        openFolderPicker: Um,
        onFiles: Dm
      } = mm;
      const {
        t: Fm
      } = (0, Am.I)(), hm = (0, dm.useRef)(null);
      return (0, Pm.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Pm.jsx)("input", {
          ref: hm,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(mm) {
            const Hm = Array.from(mm.target.files);
            mm.target.value = "", Dm(Hm)
          }
        }), Lm() && (0, Pm.jsx)(xm.d, {
          disabled: Hm,
          onClick: Um,
          children: Fm("general:chooseFolder")
        }), (0, Pm.jsx)(xm.d, {
          disabled: Hm,
          onClick: () => {
            (0, Bm.g)(hm.current)
          },
          children: Fm("general:chooseZip")
        })]
      })
    }
  },
  8803: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      d: () => lm
    });
    var dm = Um(6750),
      xm = Um(3181),
      Am = Um(50),
      Dm = Um(1319),
      Bm = Um.n(Dm),
      Pm = Um(1544),
      Lm = Um(1957),
      Fm = Um(6745),
      hm = Um(1814),
      bm = Um(8806),
      am = Um(8826),
      km = Um(1361);

    function Rm() {
      var mm;
      const [, Hm] = (0, Am.useReducer)((mm => mm + 1), 0);

      function Um(mm) {
        Fm.e.setFromJson(mm, "player");
        const Um = Fm.e.saveTexturePack(),
          dm = Fm.e.toJson();
        Um.then((mm => {
          mm && (0, am.d)(dm)
        })), Hm()
      }
      async function Dm(mm) {
        if (Fm.e.getId() !== mm.metaData.id) {
          if (Fm.e.getId() === xm.n.CUSTOM && Fm.e.getFromFolderName()) {
            const mm = hm.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await mm.getResult()) return
          }
          Um(mm)
        }
      }
      const Bm = dm.c,
        Pm = [Bm, ...Object.values(xm.n).filter((mm => mm !== Bm))];
      return (0, km.jsx)(km.Fragment, {
        children: (0, km.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, km.jsx)("div", {
            className: "TexturePackList",
            children: Pm.map((mm => (0, km.jsx)(lm, {
              id: mm,
              isSelected: mm === Fm.e.getId(),
              setSelected: Dm
            }, mm)))
          }), Fm.e.getId() === xm.n.CUSTOM && (0, km.jsx)(bm.e, {
            folderName: null !== (mm = Fm.e.getFromFolderName()) && void 0 !== mm ? mm : null,
            onTexturePackUpdated: function(mm) {
              Um(mm)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function lm(mm) {
      let {
        id: Hm,
        isSelected: Um,
        setSelected: Dm,
        disabled: Fm = !1
      } = mm;
      const [hm, bm] = (0, Am.useState)(!0), [am, Rm] = (0, Am.useState)(""), [lm, Im] = (0, Am.useState)(""), [Nm, sm] = (0, Am.useState)(""), pm = (0, Am.useRef)({});
      return (0, Am.useEffect)((() => {
        (0, dm.l)(Hm).then((mm => {
          var Hm;
          mm && (pm.current = mm, bm(!1), Rm(pm.current.metaData.name), Im(pm.current.metaData.author), sm(null !== (Hm = pm.current.metaData.previewImage) && void 0 !== Hm ? Hm : ""))
        })).catch((mm => {
          console.warn(`Failed to fetch texture pack ${Hm}`, mm)
        }))
      }), [Hm]), (0, km.jsxs)(Pm.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Fm || void 0,
        className: Bm()("TexturePack", {
          Selected: Um,
          Custom: Hm === xm.n.CUSTOM,
          Disabled: Fm
        }),
        onClick: () => {
          hm || Fm || Dm(pm.current)
        },
        children: [(0, km.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Nm ? `url(${Nm})` : void 0
          }
        }), hm && (0, km.jsx)("div", {
          className: "TexturePackName",
          children: (0, km.jsx)(Lm.e, {})
        }), !hm && am && (0, km.jsx)("div", {
          className: "TexturePackName",
          children: am
        }), !hm && lm && (0, km.jsx)("div", {
          className: "TexturePackAuthor",
          children: lm
        })]
      })
    }
  },
  8809: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      h: () => Dm,
      i: () => Am
    });
    var dm = Um(8811);
    const xm = [mm => mm.strict ? "strict" : "nonStrict", mm => mm.program];

    function Am(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dm = {};
      for (const xm in Um) dm[xm] = `\0${xm}\0`;
      return mm(Hm, dm).replace(/\0(\w+)\0/g, ((mm, Hm) => Um[Hm]))
    }

    function Dm(mm) {
      return null === mm.file ? null : mm.line > 0 ? `${mm.file}:${mm.line}` : mm.file
    }

    function Bm(mm) {
      const Hm = new Map(mm.map((mm => [Pm(mm).join("."), mm])));
      if (0 === Hm.size) return [];
      const Um = Fm([...Hm.values()]);
      return 0 === Um[0].length ? [] : Um
    }

    function Pm(mm) {
      return xm.map((Hm => Hm(mm)))
    }
    const Lm = xm.map((mm => new Set(dm.g.map(mm)).size));

    function Fm(mm) {
      const Hm = xm.map((Hm => new Set(mm.map(Hm)))),
        Um = Hm.reduce(((mm, Hm) => mm * Hm.size), 1),
        dm = Hm.every(((mm, Hm) => 1 === mm.size || mm.size === Lm[Hm]));
      if (Um === mm.length && dm) return [xm.filter(((mm, Um) => 1 === Hm[Um].size)).map((Hm => Hm(mm[0])))];
      let Am = null;
      for (let Dm = 0; Dm < xm.length; Dm++) {
        if (1 === Hm[Dm].size) continue;
        const Um = hm(mm, xm[Dm]).flatMap(Fm);
        (null === Am || Um.length < Am.length) && (Am = Um)
      }
      return Am
    }

    function hm(mm, Hm) {
      const Um = new Map;
      for (const xm of mm) {
        var dm;
        const mm = Hm(xm);
        Um.set(mm, [...null !== (dm = Um.get(mm)) && void 0 !== dm ? dm : [], xm])
      }
      return [...Um.values()]
    }
  },
  55753: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      runClientGameMessage: () => Sm
    });
    var dm = Um(4191),
      xm = Um(144),
      Am = Um(4221),
      Dm = Um(1762),
      Bm = Um(39687),
      Pm = Um(8769),
      Lm = Um(1319),
      Fm = Um.n(Lm),
      hm = Um(50),
      bm = Um(1814),
      am = Um(1946),
      km = Um(151),
      Rm = Um(1471),
      lm = Um(1844),
      Im = Um(1544),
      Nm = Um(1585),
      sm = Um(1361);

    function pm(mm) {
      let {
        onFilePicked: Hm
      } = mm;
      const {
        t: Um
      } = (0, Rm.I)(), [dm, xm] = (0, hm.useState)(null), {
        getRootProps: Am,
        getInputProps: Dm,
        isDragActive: Bm
      } = (0, Pm.b)({
        onDrop: mm => {
          mm.length > 0 && xm(mm[0])
        },
        useFsAccessApi: !1
      }), Lm = dm && dm.size > 1024 * km.Fc;
      return (0, sm.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, sm.jsxs)("div", {
          ...Am({
            className: Fm()("SchematicUpload", {
              ActiveDrag: Bm
            })
          }),
          children: [(0, sm.jsx)("input", {
            ...Dm({
              accept: ".bloxdschem"
            })
          }), !Bm && dm ? (0, sm.jsxs)(sm.Fragment, {
            children: [(0, sm.jsx)("div", {
              className: Fm()("SchematicUploadIcon", "Active", {
                TooBig: Lm
              }),
              children: (0, sm.jsx)(lm.d, {
                name: "file-lines"
              })
            }), (0, sm.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: dm.name
            })]
          }) : (0, sm.jsxs)(sm.Fragment, {
            children: [(0, sm.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, sm.jsx)(lm.d, {
                name: "up-from-bracket"
              })
            }), (0, sm.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Um("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, sm.jsx)(am.h, {
          disabled: Lm || !dm,
          className: "SchematicUploadButton",
          onClick: () => {
            !Lm && dm && Hm(dm)
          },
          children: Lm ? Um("worldBuilder:fileTooBig", {
            maxSizeKb: km.Fc
          }) : Um("worldBuilder:upload")
        })]
      })
    }

    function Mm(mm) {
      let {
        ownedSchematics: Hm,
        onClose: Um,
        onChosenPreset: dm,
        onChosenFile: xm
      } = mm;
      const {
        t: Am
      } = (0, Rm.I)();
      return (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsx)(Nm.b, {
          role: "heading",
          "aria-level": 1,
          children: Am("worldBuilder:loadSchematic")
        }), (0, sm.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, sm.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Am("worldBuilder:chooseOneOfYourSchematics")
          }), (0, sm.jsx)(Im.d, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, sm.jsx)(Bm.e, {
              schematics: Hm,
              onSchematicPicked: mm => {
                dm(mm.schematicId), Um()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, sm.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Am("worldBuilder:uploadNewSchematic")
          }), (0, sm.jsx)(pm, {
            onFilePicked: async mm => {
              try {
                await xm(mm)
              } catch (Hm) {
                console.warn("Schematic upload failed", Hm)
              } finally {
                Um()
              }
            }
          })]
        })]
      })
    }
    var Km = Um(8701),
      Qm = Um(2317),
      qm = Um(7428),
      cm = Um(780);

    function Xm(mm) {
      var Hm;
      let {
        ownedSchematics: Um,
        onClose: dm,
        onChosenEdit: xm,
        onChosenNew: Am,
        onChosenDownload: Dm
      } = mm;
      const {
        t: Pm
      } = (0, Rm.I)(), [Lm, Fm] = (0, hm.useState)("choose"), [bm, km] = (0, hm.useState)(null), [lm, pm] = (0, hm.useState)(null);
      return (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsx)(Nm.b, {
          role: "heading",
          "aria-level": 1,
          children: Pm("worldBuilder:saveSchematic")
        }), (0, sm.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === Lm && (0, sm.jsxs)(sm.Fragment, {
            children: [(0, sm.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Pm("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, sm.jsx)(Im.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, sm.jsx)(Bm.e, {
                schematics: Um,
                onSchematicPicked: mm => {
                  km(mm.schematicId), pm("existing"), Fm("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, sm.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Pm("general:otherOptions")
            }), (0, sm.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, sm.jsx)(am.h, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  pm("new"), Fm("save")
                },
                children: Pm("worldBuilder:saveAsNewSchematic")
              }), (0, sm.jsx)(am.d, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  pm("file"), Fm("save")
                },
                children: Pm("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== Lm && (0, sm.jsx)(tm, {
            type: lm,
            ownedSchematics: Um,
            onSubmit: (mm, Hm, Um) => {
              "file" === lm ? Dm(Hm, mm) : "new" === lm ? Am(Hm, Um, mm) : xm(bm, Hm, Um, mm), dm()
            },
            onBack: () => {
              Fm("choose")
            },
            prepopName: "existing" === lm ? null === (Hm = Um.find((mm => mm.schematicId === bm))) || void 0 === Hm ? void 0 : Hm.name : null
          })]
        })]
      })
    }

    function tm(mm) {
      let {
        type: Hm,
        prepopName: Um,
        ownedSchematics: dm,
        onSubmit: xm,
        onBack: Am
      } = mm;
      const {
        t: Dm
      } = (0, Rm.I)(), [Bm, Pm] = (0, hm.useState)(""), [Lm, bm] = (0, hm.useState)(""), [km, lm] = (0, hm.useState)(null), [Im, Nm] = (0, hm.useState)(!0), pm = mm => {
        var xm;
        mm = null !== (xm = mm) && void 0 !== xm ? xm : Bm;
        const Am = (0, cm.lb)(mm, "new" === Hm || "existing" === Hm && mm !== Um);
        return Am ? (lm(Dm(Am.translationKey, Am.params)), !1) : "new" === Hm && dm.find((Hm => Hm.name === mm)) ? (lm(Dm("worldBuilder:schematicAlreadyExists")), !1) : (lm(null), !0)
      };
      return (0, sm.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, sm.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: Dm("general:name")
        }), (0, sm.jsx)(Qm.b, {
          className: Fm()("SaveSchematicName", {
            Error: km
          }),
          forcedText: Um,
          onValueChange: mm => {
            Pm(mm), pm(mm)
          },
          placeholderText: Dm("worldBuilder:schematicNamePlaceholder"),
          maxLength: cm.eb
        }), (0, sm.jsx)("h2", {
          className: Fm()("SaveSchematicError", {
            Hidden: !km
          }),
          children: km
        }), (0, sm.jsx)("h2", {
          className: Fm()("SchematicPopupSubtitle", {
            Hidden: "file" === Hm
          }),
          children: Dm("general:description")
        }), (0, sm.jsx)(Qm.b, {
          className: Fm()("SaveSchematicDescription", {
            Hidden: "file" === Hm
          }),
          onValueChange: bm,
          placeholderText: Dm("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: cm.cb,
          useTextarea: !0
        }), (0, sm.jsxs)("div", {
          className: Fm()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === Hm
          }),
          children: [(0, sm.jsx)(qm.b, {
            checked: Im,
            onChange: mm => {
              Nm(mm.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, sm.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: Dm("existing" === Hm ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === Hm && (0, sm.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: Dm("worldBuilder:lobbyCodeWarning")
        }), (0, sm.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, sm.jsx)(am.h, {
            className: "SaveSchematicButton",
            onClick: () => {
              pm() && xm(Im, Bm, Lm)
            },
            children: Dm("file" === Hm ? "general:download" : "general:save")
          }), (0, sm.jsx)(am.N, {
            className: "SaveSchematicButton",
            onClick: Am,
            children: Dm("general:cancel")
          })]
        })]
      })
    }
    var jm = Um(1988),
      Zm = Um(1511),
      Cm = Um(1385);
    async function nm(mm) {
      var Hm;
      let Um;
      try {
        const Hm = await Cm.userContextManager.getCurrentUserContext();
        Um = await jm.d.makeSocialApiRequest("/social/get-custom-game-live-counts", Hm, {
          schematicId: mm
        })
      } catch (Am) {
        return console.warn("Couldn't count a custom game's players before saving over it", Am), !0
      }
      if (!((null === (Hm = Um) || void 0 === Hm ? void 0 : Hm.players) >= 1)) return !0;
      const dm = function(mm) {
          let {
            lobbies: Hm,
            players: Um
          } = mm;
          return Hm > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : Um > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(Um),
        xm = (0, Rm.s)(Zm.f.get().getCurrentLanguageCode(), dm);
      return !0 === await bm.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: dm,
        textOpts: {
          title: {
            lobbies: Um.lobbies.toLocaleString(xm),
            players: Um.players.toLocaleString(xm)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var om = Um(2704),
      zm = Um(1478),
      Jm = Um(2438),
      um = Um(43282);
    let Tm = null;

    function em(mm) {
      om.gameBridge.send("sendChatMessage", {
        BB: `//export ${mm}`,
        channelName: null
      })
    }

    function Sm(mm, Hm) {
      if ("devDownloadJson" !== mm) ! function(mm, Hm) {
        const Um = zm.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Dm.b)().websocketUrl);
        let Pm = !1;
        const Lm = async (mm, Hm) => {
          if (Pm) return;
          Pm = !0;
          const {
            gameNameWithVariation: dm,
            lobbyName: xm
          } = (0, Dm.b)(), Bm = {
            gameNameWithVariation: dm,
            lobbyName: xm
          };
          return await (0, Cm.postJsonWithMetricsCookiesAndJsonResponse)(`${Um}/schematic/${mm}`, Am.l[mm].toBuffer({
            ...Bm,
            ...Hm
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === mm) {
          let mm = !1;
          ! function(mm) {
            let {
              ownedSchematics: Hm,
              onChosenDownload: Um,
              onChosenEdit: dm,
              onChosenNew: xm,
              onClose: Am
            } = mm;
            bm.NotificationProvider.showCustomPopup({
              body: mm => (0, sm.jsx)(Xm, {
                ownedSchematics: Hm,
                onChosenDownload: Um,
                onChosenEdit: dm,
                onChosenNew: xm,
                onClose: mm
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: Am,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: Hm,
            onChosenDownload: (mm, Hm) => {
              Lm("download-schematic", {
                name: mm,
                includeLobbyCode: Hm
              }).then((Hm => {
                let {
                  buffer: {
                    data: Um
                  }
                } = Hm;
                const xm = dm.fh.from(Um);
                (0, Jm.downloadBlob)(new Blob([xm], {
                  type: "application/octet-stream"
                }), `${mm}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (mm) return;
              Lm("cancel", {})
            },
            onChosenEdit: (Hm, Um, dm, xm) => {
              const Am = {
                schematicId: Hm,
                name: Um,
                description: dm,
                includeLobbyCode: xm
              };
              mm = !0, nm(Hm).then((mm => {
                if (mm) Lm("save-to-profile", Am);
                else {
                  Lm("cancel", {})
                }
              }))
            },
            onChosenNew: (mm, Hm, Um) => {
              Lm("save-to-profile", {
                schematicId: null,
                name: mm,
                description: Hm,
                includeLobbyCode: Um
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === mm) ! function(mm) {
          let {
            ownedSchematics: Hm,
            onChosenFile: Um,
            onChosenPreset: dm,
            onClose: xm
          } = mm;
          bm.NotificationProvider.showCustomPopup({
            body: mm => (0, sm.jsx)(Mm, {
              ownedSchematics: Hm,
              onChosenFile: Um,
              onChosenPreset: dm,
              onClose: mm
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: xm,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: Hm,
          onChosenFile: async mm => {
            const Hm = dm.fh.from(await mm.arrayBuffer()),
              {
                gameNameWithVariation: xm,
                lobbyName: Bm
              } = (0, Dm.b)();
            await (0, Cm.postBinaryWithMetricsCookiesAndCustomResponse)(`${Um}/schematic/upload-schematic`, Am.l["upload-schematic"].toBuffer({
              gameNameWithVariation: xm,
              lobbyName: Bm,
              schematic: Hm
            }), {
              retries: 1
            }, Cm.HttpPayloadType.json)
          },
          onChosenPreset: mm => {
            Lm("load-from-profile", {
              schematicId: mm
            })
          },
          onClose: () => {
            Lm("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === mm)(0, Bm.h)({
          ownedSchematics: Array.isArray(Hm) ? Hm : Hm.schematics,
          currentWorldSchematicId: Array.isArray(Hm) ? null : Hm.currentWorldSchematicId,
          onClose: () => {
            Lm("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === mm) {
          var Fm;
          const mm = null !== (Fm = Hm.schematic) && void 0 !== Fm ? Fm : Hm;
          (0, Km.j)({
            schematic: mm,
            inSourceWorld: mm.schematicId === Hm.currentWorldSchematicId,
            presetGameCategory: (0, um.i)(),
            onClose: () => {
              Lm("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === mm) {
          var hm;
          if (!Array.isArray(Hm) || "string" !== typeof Hm[0] || "string" !== typeof Hm[1]) return;
          const [mm, Um] = Hm;
          if ((null === (hm = Tm) || void 0 === hm ? void 0 : hm.token) === Um) return void(null !== Tm.answer && em(Tm.answer));
          const dm = {
            token: Um,
            answer: null
          };
          Tm = dm, nm(mm).then((mm => {
            dm.answer = `${mm?xm.m:xm.j}${Um}`, em(dm.answer)
          }))
        } else console.error(`Unknown plugin message type ${mm}`)
      }(mm, Hm);
      else {
        const mm = JSON.stringify(Hm.data, null, 2);
        (0, Jm.downloadBlob)(new Blob([mm], {
          type: "application/json"
        }), Hm.filename)
      }
    }
  },
  8830: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return Dm(mm, Hm)
    }

    function xm(mm, Hm) {
      return Dm(Am(mm), Am(Hm))
    }

    function Am(mm) {
      var Hm, Um, dm, xm, Am;
      return {
        textureOverrides: null !== (Hm = mm.textureOverrides) && void 0 !== Hm ? Hm : {},
        modelOverrides: null !== (Um = mm.modelOverrides) && void 0 !== Um ? Um : {},
        skyBoxes: null !== (dm = mm.skyBoxes) && void 0 !== dm ? dm : {},
        customCss: null !== (xm = mm.customCss) && void 0 !== xm ? xm : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Am = mm.animations) && void 0 !== Am ? Am : {}
      }
    }

    function Dm(mm, Hm) {
      if (mm === Hm) return !0;
      if ("object" !== typeof mm || "object" !== typeof Hm || null === mm || null === Hm || Array.isArray(mm) !== Array.isArray(Hm)) return !1;
      const Um = mm,
        dm = Hm,
        xm = Object.keys(Um);
      return xm.length === Object.keys(dm).length && xm.every((mm => Object.prototype.hasOwnProperty.call(dm, mm) && Dm(Um[mm], dm[mm])))
    }
    Um.d(Hm, {
      e: () => xm,
      f: () => dm
    })
  },
  8826: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      g: () => Bm
    });
    var dm = Um(3181),
      xm = Um(8830);
    let Am = null;

    function Dm(mm) {
      Am = {
        pack: mm.metaData.id === dm.e ? null : mm
      }
    }

    function Bm(mm) {
      return !(null === Am || !(0, xm.f)(Am.pack, mm)) && (Am = null, !0)
    }
  },
  8729: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Rm,
      C: () => Am,
      D: () => Bm,
      G: () => Lm,
      d: () => Dm,
      e: () => xm,
      i: () => hm,
      k: () => bm,
      m: () => lm,
      q: () => Pm,
      s: () => dm,
      v: () => am,
      x: () => km
    });
    const dm = ["public", "unlisted", "private"],
      xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Am = 20,
      Dm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Bm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Pm = ["default", "customSchematic"],
      Lm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Fm = ["survival", "peaceful", "creative"],
      hm = ["default", "flat", "twoDimensions", "skyGrid"],
      bm = ["dayNight", "fallDamage", "survivalGuns"],
      am = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function km(mm) {
      return Fm.includes(mm)
    }

    function Rm(mm) {
      return hm.includes(mm)
    }
    const lm = ["global", "perLobby", "none"]
  },
  8784: (mm, Hm, Um) => {
    var dm = Um(8787);

    function xm() {}

    function Am() {}
    Am.resetWarningCache = xm, mm.exports = function() {
      function mm(mm, Hm, Um, xm, Am, Dm) {
        if (Dm !== dm) {
          var Bm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Bm.name = "Invariant Violation", Bm
        }
      }

      function Hm() {
        return mm
      }
      mm.isRequired = mm;
      var Um = {
        array: mm,
        bigint: mm,
        bool: mm,
        func: mm,
        number: mm,
        object: mm,
        string: mm,
        symbol: mm,
        any: mm,
        arrayOf: Hm,
        element: mm,
        elementType: mm,
        instanceOf: Hm,
        node: mm,
        objectOf: Hm,
        oneOf: Hm,
        oneOfType: Hm,
        shape: Hm,
        exact: Hm,
        checkPropTypes: Am,
        resetWarningCache: xm
      };
      return Um.PropTypes = Um, Um
    }
  },
  8775: (mm, Hm, Um) => {
    mm.exports = Um(8784)()
  },
  8787: mm => {
    mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);