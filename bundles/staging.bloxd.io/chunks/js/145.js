export const id = 145;
export const ids = [145];
export const modules = {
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
  54950: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      runClientGameMessage: () => bk
    });
    var Qk = Gk(3398),
      hk = Gk(757),
      ck = Gk(3433),
      xk = Gk(1724),
      Hk = Gk(38753),
      Jk = Gk(7991),
      dk = Gk(1291),
      Zk = Gk.n(dk),
      jk = Gk(68),
      Mk = Gk(1757),
      nk = Gk(1913),
      ek = Gk(450),
      Xk = Gk(1424),
      Uk = Gk(1807),
      gk = Gk(1500),
      lk = Gk(1533),
      pk = Gk(1322);

    function qk(kk) {
      let {
        onFilePicked: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xk.F)(), [Qk, hk] = (0, jk.useState)(null), {
        getRootProps: ck,
        getInputProps: xk,
        isDragActive: Hk
      } = (0, Jk.d)({
        onDrop: kk => {
          kk.length > 0 && hk(kk[0])
        },
        useFsAccessApi: !1
      }), dk = Qk && Qk.size > 1024 * ek.Ec;
      return (0, pk.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, pk.jsxs)("div", {
          ...ck({
            className: Zk()("SchematicUpload", {
              ActiveDrag: Hk
            })
          }),
          children: [(0, pk.jsx)("input", {
            ...xk({
              accept: ".bloxdschem"
            })
          }), !Hk && Qk ? (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)("div", {
              className: Zk()("SchematicUploadIcon", "Active", {
                TooBig: dk
              }),
              children: (0, pk.jsx)(Uk.c, {
                name: "file-lines"
              })
            }), (0, pk.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: Qk.name
            })]
          }) : (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, pk.jsx)(Uk.c, {
                name: "up-from-bracket"
              })
            }), (0, pk.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Gk("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, pk.jsx)(nk.k, {
          disabled: dk || !Qk,
          className: "SchematicUploadButton",
          onClick: () => {
            !dk && Qk && mk(Qk)
          },
          children: dk ? Gk("worldBuilder:fileTooBig", {
            maxSizeKb: ek.Ec
          }) : Gk("worldBuilder:upload")
        })]
      })
    }

    function Ck(kk) {
      let {
        ownedSchematics: mk,
        onClose: Gk,
        onChosenPreset: Qk,
        onChosenFile: hk
      } = kk;
      const {
        t: ck
      } = (0, Xk.F)();
      return (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsx)(lk.d, {
          role: "heading",
          "aria-level": 1,
          children: ck("worldBuilder:loadSchematic")
        }), (0, pk.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, pk.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: ck("worldBuilder:chooseOneOfYourSchematics")
          }), (0, pk.jsx)(gk.c, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, pk.jsx)(Hk.c, {
              schematics: mk,
              onSchematicPicked: kk => {
                Qk(kk.schematicId), Gk()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, pk.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: ck("worldBuilder:uploadNewSchematic")
          }), (0, pk.jsx)(qk, {
            onFilePicked: async kk => {
              try {
                await hk(kk)
              } catch (mk) {
                console.warn("Schematic upload failed", mk)
              } finally {
                Gk()
              }
            }
          })]
        })]
      })
    }
    var Rk = Gk(7932),
      Pk = Gk(2214),
      Lk = Gk(6769),
      ik = Gk(434);

    function Ik(kk) {
      var mk;
      let {
        ownedSchematics: Gk,
        onClose: Qk,
        onChosenEdit: hk,
        onChosenNew: ck,
        onChosenDownload: xk
      } = kk;
      const {
        t: Jk
      } = (0, Xk.F)(), [dk, Zk] = (0, jk.useState)("choose"), [Mk, ek] = (0, jk.useState)(null), [Uk, qk] = (0, jk.useState)(null);
      return (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsx)(lk.d, {
          role: "heading",
          "aria-level": 1,
          children: Jk("worldBuilder:saveSchematic")
        }), (0, pk.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === dk && (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Jk("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, pk.jsx)(gk.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, pk.jsx)(Hk.c, {
                schematics: Gk,
                onSchematicPicked: kk => {
                  ek(kk.schematicId), qk("existing"), Zk("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, pk.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Jk("general:otherOptions")
            }), (0, pk.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, pk.jsx)(nk.k, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  qk("new"), Zk("save")
                },
                children: Jk("worldBuilder:saveAsNewSchematic")
              }), (0, pk.jsx)(nk.d, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  qk("file"), Zk("save")
                },
                children: Jk("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== dk && (0, pk.jsx)(Tk, {
            type: Uk,
            ownedSchematics: Gk,
            onSubmit: (kk, mk, Gk) => {
              "file" === Uk ? xk(mk, kk) : "new" === Uk ? ck(mk, Gk, kk) : hk(Mk, mk, Gk, kk), Qk()
            },
            onBack: () => {
              Zk("choose")
            },
            prepopName: "existing" === Uk ? null === (mk = Gk.find((kk => kk.schematicId === Mk))) || void 0 === mk ? void 0 : mk.name : null
          })]
        })]
      })
    }

    function Tk(kk) {
      let {
        type: mk,
        prepopName: Gk,
        ownedSchematics: Qk,
        onSubmit: hk,
        onBack: ck
      } = kk;
      const {
        t: xk
      } = (0, Xk.F)(), [Hk, Jk] = (0, jk.useState)(""), [dk, Mk] = (0, jk.useState)(""), [ek, Uk] = (0, jk.useState)(null), [gk, lk] = (0, jk.useState)(!0), qk = kk => {
        var hk;
        kk = null !== (hk = kk) && void 0 !== hk ? hk : Hk;
        const ck = (0, ik.$)(kk, "new" === mk || "existing" === mk && kk !== Gk);
        return ck ? (Uk(xk(ck.translationKey, ck.params)), !1) : "new" === mk && Qk.find((mk => mk.name === kk)) ? (Uk(xk("worldBuilder:schematicAlreadyExists")), !1) : (Uk(null), !0)
      };
      return (0, pk.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, pk.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: xk("general:name")
        }), (0, pk.jsx)(Pk.d, {
          className: Zk()("SaveSchematicName", {
            Error: ek
          }),
          forcedText: Gk,
          onValueChange: kk => {
            Jk(kk), qk(kk)
          },
          placeholderText: xk("worldBuilder:schematicNamePlaceholder"),
          maxLength: ik.U
        }), (0, pk.jsx)("h2", {
          className: Zk()("SaveSchematicError", {
            Hidden: !ek
          }),
          children: ek
        }), (0, pk.jsx)("h2", {
          className: Zk()("SchematicPopupSubtitle", {
            Hidden: "file" === mk
          }),
          children: xk("general:description")
        }), (0, pk.jsx)(Pk.d, {
          className: Zk()("SaveSchematicDescription", {
            Hidden: "file" === mk
          }),
          onValueChange: Mk,
          placeholderText: xk("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: ik.Q,
          useTextarea: !0
        }), (0, pk.jsxs)("div", {
          className: Zk()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === mk
          }),
          children: [(0, pk.jsx)(Lk.d, {
            checked: gk,
            onChange: kk => {
              lk(kk.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, pk.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: xk("existing" === mk ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === mk && (0, pk.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: xk("worldBuilder:lobbyCodeWarning")
        }), (0, pk.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, pk.jsx)(nk.k, {
            className: "SaveSchematicButton",
            onClick: () => {
              qk() && hk(gk, Hk, dk)
            },
            children: xk("file" === mk ? "general:download" : "general:save")
          }), (0, pk.jsx)(nk.S, {
            className: "SaveSchematicButton",
            onClick: ck,
            children: xk("general:cancel")
          })]
        })]
      })
    }
    var vk = Gk(1958),
      Sk = Gk(1480),
      uk = Gk(1362);
    async function Dk(kk) {
      var mk;
      let Gk;
      try {
        const mk = await uk.userContextManager.getCurrentUserContext();
        Gk = await vk.b.makeSocialApiRequest("/social/get-custom-game-live-counts", mk, {
          schematicId: kk
        })
      } catch (ck) {
        return console.warn("Couldn't count a custom game's players before saving over it", ck), !0
      }
      if (!((null === (mk = Gk) || void 0 === mk ? void 0 : mk.players) >= 1)) return !0;
      const Qk = function(kk) {
          let {
            lobbies: mk,
            players: Gk
          } = kk;
          return mk > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : Gk > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(Gk),
        hk = (0, Xk.o)(Sk.e.get().getCurrentLanguageCode(), Qk);
      return !0 === await Mk.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: Qk,
        textOpts: {
          title: {
            lobbies: Gk.lobbies.toLocaleString(hk),
            players: Gk.players.toLocaleString(hk)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var ak = Gk(2579),
      wk = Gk(1439),
      Ek = Gk(2300),
      Yk = Gk(42489);
    let Ok = null;

    function Kk(kk) {
      ak.gameBridge.send("sendChatMessage", {
        ej: `//export ${kk}`,
        channelName: null
      })
    }

    function bk(kk, mk) {
      if ("devDownloadJson" !== kk) ! function(kk, mk) {
        const Gk = wk.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, xk.c)().websocketUrl);
        let Jk = !1;
        const dk = async (kk, mk) => {
          if (Jk) return;
          Jk = !0;
          const {
            gameNameWithVariation: Qk,
            lobbyName: hk
          } = (0, xk.c)(), Hk = {
            gameNameWithVariation: Qk,
            lobbyName: hk
          };
          return await (0, uk.postJsonWithMetricsCookiesAndJsonResponse)(`${Gk}/schematic/${kk}`, ck.l[kk].toBuffer({
            ...Hk,
            ...mk
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === kk) {
          let kk = !1;
          ! function(kk) {
            let {
              ownedSchematics: mk,
              onChosenDownload: Gk,
              onChosenEdit: Qk,
              onChosenNew: hk,
              onClose: ck
            } = kk;
            Mk.NotificationProvider.showCustomPopup({
              body: kk => (0, pk.jsx)(Ik, {
                ownedSchematics: mk,
                onChosenDownload: Gk,
                onChosenEdit: Qk,
                onChosenNew: hk,
                onClose: kk
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: ck,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: mk,
            onChosenDownload: (kk, mk) => {
              dk("download-schematic", {
                name: kk,
                includeLobbyCode: mk
              }).then((mk => {
                let {
                  buffer: {
                    data: Gk
                  }
                } = mk;
                const hk = Qk.Tj.from(Gk);
                (0, Ek.downloadBlob)(new Blob([hk], {
                  type: "application/octet-stream"
                }), `${kk}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (kk) return;
              dk("cancel", {})
            },
            onChosenEdit: (mk, Gk, Qk, hk) => {
              const ck = {
                schematicId: mk,
                name: Gk,
                description: Qk,
                includeLobbyCode: hk
              };
              kk = !0, Dk(mk).then((kk => {
                if (kk) dk("save-to-profile", ck);
                else {
                  dk("cancel", {})
                }
              }))
            },
            onChosenNew: (kk, mk, Gk) => {
              dk("save-to-profile", {
                schematicId: null,
                name: kk,
                description: mk,
                includeLobbyCode: Gk
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === kk) ! function(kk) {
          let {
            ownedSchematics: mk,
            onChosenFile: Gk,
            onChosenPreset: Qk,
            onClose: hk
          } = kk;
          Mk.NotificationProvider.showCustomPopup({
            body: kk => (0, pk.jsx)(Ck, {
              ownedSchematics: mk,
              onChosenFile: Gk,
              onChosenPreset: Qk,
              onClose: kk
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: hk,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: mk,
          onChosenFile: async kk => {
            const mk = Qk.Tj.from(await kk.arrayBuffer()),
              {
                gameNameWithVariation: hk,
                lobbyName: Hk
              } = (0, xk.c)();
            await (0, uk.postBinaryWithMetricsCookiesAndCustomResponse)(`${Gk}/schematic/upload-schematic`, ck.l["upload-schematic"].toBuffer({
              gameNameWithVariation: hk,
              lobbyName: Hk,
              schematic: mk
            }), {
              retries: 1
            }, uk.HttpPayloadType.json)
          },
          onChosenPreset: kk => {
            dk("load-from-profile", {
              schematicId: kk
            })
          },
          onClose: () => {
            dk("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === kk)(0, Hk.e)({
          ownedSchematics: Array.isArray(mk) ? mk : mk.schematics,
          currentWorldSchematicId: Array.isArray(mk) ? null : mk.currentWorldSchematicId,
          onClose: () => {
            dk("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === kk) {
          var Zk;
          const kk = null !== (Zk = mk.schematic) && void 0 !== Zk ? Zk : mk;
          (0, Rk.n)({
            schematic: kk,
            inSourceWorld: kk.schematicId === mk.currentWorldSchematicId,
            presetGameCategory: (0, Yk.k)(),
            onClose: () => {
              dk("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === kk) {
          var jk;
          if (!Array.isArray(mk) || "string" !== typeof mk[0] || "string" !== typeof mk[1]) return;
          const [kk, Gk] = mk;
          if ((null === (jk = Ok) || void 0 === jk ? void 0 : jk.token) === Gk) return void(null !== Ok.answer && Kk(Ok.answer));
          const Qk = {
            token: Gk,
            answer: null
          };
          Ok = Qk, Dk(kk).then((kk => {
            Qk.answer = `${kk?hk.q:hk.m}${Gk}`, Kk(Qk.answer)
          }))
        } else console.error(`Unknown plugin message type ${kk}`)
      }(kk, mk);
      else {
        const kk = JSON.stringify(mk.data, null, 2);
        (0, Ek.downloadBlob)(new Blob([kk], {
          type: "application/json"
        }), mk.filename)
      }
    }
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);