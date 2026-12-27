export const id = 268;
export const ids = [268];
export const modules = {
  42820: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => eZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(6058),
      yZ = QZ(23),
      rZ = QZ(3205),
      NZ = QZ(5837),
      gZ = QZ(2694),
      IZ = QZ(20),
      CZ = QZ(2593),
      KZ = QZ(42828),
      vZ = QZ(4072),
      uZ = QZ(5987),
      qZ = QZ(5350),
      zZ = QZ(5339),
      hZ = QZ(5333),
      oZ = QZ(7009),
      nZ = QZ(42830),
      JZ = QZ(3174),
      cZ = QZ(2696),
      bZ = QZ(42852);
    const AZ = 15e3,
      WZ = 6e4;
    QZ(42855);
    var SZ = QZ(1395);

    function LZ(ZZ) {
      for (let QZ = ZZ.length - 1; QZ >= 0; QZ--) {
        const aZ = "string" === typeof(fZ = ZZ[QZ]) ? fZ : "str" in fZ && "string" === typeof fZ.str ? fZ.str : "";
        if ("" !== aZ.trim()) return aZ
      }
      var fZ;
      return ""
    }

    function eZ(ZZ) {
      let {
        messages: fZ,
        reportedPlayers: QZ,
        linesLimited: sZ = !1
      } = ZZ;
      const GZ = function(ZZ, fZ) {
        const [QZ, sZ] = (0, aZ.useState)(null), [GZ, pZ] = (0, aZ.useState)(0);
        (0, aZ.useEffect)((() => {
          if (fZ) return (0, bZ.l)((() => {
            sZ(performance.now())
          }))
        }), [fZ]);
        const yZ = performance.now(),
          rZ = null !== QZ && yZ - QZ < WZ,
          NZ = Math.min(rZ ? 6 : 3, ZZ.length);
        let gZ = 0;
        for (; gZ < NZ && yZ - ZZ[gZ].receivedAt < AZ;) gZ++;
        const IZ = gZ > 0 ? ZZ[gZ - 1].receivedAt + AZ : 1 / 0,
          CZ = Math.min(IZ, rZ ? QZ + WZ : 1 / 0);
        return (0, aZ.useEffect)((() => {
          if (!fZ || CZ === 1 / 0) return;
          const ZZ = setTimeout((() => {
            pZ((ZZ => ZZ + 1))
          }), Math.max(0, Math.ceil(CZ - performance.now())));
          return () => {
            clearTimeout(ZZ)
          }
        }), [fZ, CZ, GZ]), fZ ? gZ : void 0
      }(fZ, sZ);
      return (0, SZ.jsx)(SZ.Fragment, {
        children: fZ.map(((ZZ, fZ) => (0, SZ.jsx)(MZ, {
          message: ZZ,
          reportedPlayers: QZ,
          hidden: void 0 !== GZ && fZ >= GZ
        }, ZZ.clientChatMsgId)))
      })
    }
    const MZ = (0, aZ.memo)((function(ZZ) {
      var fZ;
      let {
        message: QZ,
        reportedPlayers: sZ,
        hidden: bZ
      } = ZZ;
      const AZ = (0, aZ.useRef)(null),
        [WZ] = (0, aZ.useState)(JZ.l),
        eZ = (0, aZ.useRef)(!1);
      eZ.current ||= bZ;
      const {
        author: MZ
      } = QZ, XZ = null === MZ || void 0 === MZ ? void 0 : MZ.id, dZ = null !== (fZ = null === MZ || void 0 === MZ ? void 0 : MZ.name) && void 0 !== fZ ? fZ : void 0, EZ = (0, gZ.b)(dZ), tZ = null !== MZ && void 0 !== MZ && MZ.profileEffect ? vZ.g[MZ.profileEffect] : void 0, iZ = null !== MZ && !MZ.local, {
        worldCodeLineId: HZ
      } = QZ, PZ = (0, cZ.f)("hiddenPlayerNames", (ZZ => (0, uZ.i)(iZ, dZ, ZZ))), UZ = null === QZ.serverChatMsgId || null === MZ ? null : {
        text: LZ(QZ.content),
        hiddenFromReplay: QZ.hiddenFromReplay,
        serverChatMsgId: QZ.serverChatMsgId,
        authorId: MZ.id
      }, kZ = (0, NZ.l)(iZ && null !== dZ && void 0 !== dZ ? dZ : null), VZ = (0, hZ.g)(AZ);
      (0, aZ.useEffect)((() => () => {
        hZ.e.closeIfOwner(AZ)
      }), []);
      const DZ = null !== MZ && null !== HZ,
        YZ = [];
      iZ && null !== UZ && !sZ.includes(XZ) && YZ.push({
        icon: "flag",
        text: DZ ? "general:reportPlayer" : "general:report",
        onClick: () => {
          yZ.l.jI("OpenReportMenu", {
            playerEId: XZ,
            playerName: dZ,
            hg: UZ,
            serverChatMsgId: UZ.serverChatMsgId
          })
        }
      }), null !== HZ && YZ.push({
        icon: "flag",
        text: DZ ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          yZ.l.jI("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            hg: {
              text: (0, pZ.f)(QZ.content),
              hiddenFromReplay: QZ.hiddenFromReplay
            },
            serverChatMsgId: HZ
          })
        }
      });
      const OZ = iZ && void 0 !== dZ ? (0, oZ.e)(kZ, dZ, UZ) : [];
      return (0, SZ.jsxs)("div", {
        ref: AZ,
        className: GZ()("MessageWrapper", {
          ChatMsgSelectWrapper: XZ,
          Still: WZ || eZ.current,
          HiddenLine: bZ
        }),
        "data-replay-hidden": QZ.hiddenFromReplay ? "" : void 0,
        onContextMenu: PZ ? ZZ => {
          (0, qZ.e)(AZ, ZZ, {
            ...(0, uZ.h)(XZ, dZ),
            showLocation: !1,
            status: null,
            extraActions: YZ,
            moderationActions: (0, nZ.e)(dZ),
            friendRequestSource: "chat"
          }, IZ.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: PZ ? ZZ => {
          (0, zZ.c)(ZZ, (() => (0, uZ.h)(XZ, dZ).playerSocialPreview))
        } : void 0,
        children: [tZ && (0, SZ.jsx)(tZ, {
          className: "ChatMessageBackground",
          simple: !0
        }), (iZ || null !== HZ) && !VZ && (0, SZ.jsx)(KZ.e, {
          className: "ChatFloatingActions",
          triggerElementRef: AZ,
          options: [...YZ.map((ZZ => {
            let {
              icon: fZ,
              text: QZ,
              onClick: aZ
            } = ZZ;
            return {
              icon: fZ,
              text: QZ,
              onPointerDown: aZ
            }
          })), ...OZ, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: ZZ => {
              (0, rZ.l)(dZ, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: PZ && "blocked" !== kZ
          }]
        }), (0, SZ.jsx)(CZ.c, {
          text: QZ.content,
          friendBadgeFor: EZ ? dZ : void 0
        }, QZ.clientChatMsgId)]
      }, QZ.clientChatMsgId)
    }))
  },
  43019: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      CodeEditor: () => ys
    });
    var aZ = QZ(74),
      sZ = QZ(5822),
      GZ = QZ(23),
      pZ = QZ(1900),
      yZ = QZ(2637),
      rZ = QZ(43028),
      NZ = QZ(43049),
      gZ = QZ(2696),
      IZ = QZ(3493),
      CZ = QZ(1428),
      KZ = QZ(1581),
      vZ = QZ(7453),
      uZ = QZ(4573),
      qZ = QZ(1909),
      zZ = QZ(116),
      hZ = QZ(2611),
      oZ = QZ(1923),
      nZ = QZ(1360),
      JZ = QZ.n(nZ),
      cZ = QZ(1509),
      bZ = QZ(746),
      AZ = QZ(764),
      WZ = QZ(4571),
      SZ = QZ(43066),
      LZ = QZ(164),
      eZ = QZ(42202),
      MZ = QZ(167),
      XZ = QZ(1829),
      dZ = QZ(1791),
      EZ = QZ(1782),
      tZ = QZ(4500),
      iZ = QZ(1395);

    function HZ(ZZ) {
      let {
        peers: fZ
      } = ZZ;
      const [QZ, sZ] = (0, aZ.useState)(null), GZ = (0, gZ.i)("players"), pZ = (0, aZ.useRef)(fZ);
      fZ.length > 0 && (pZ.current = fZ);
      const yZ = pZ.current;
      return 0 === yZ.length ? null : (0, iZ.jsx)("div", {
        className: "CodeEditorPresence",
        children: yZ.map((ZZ => {
          var fZ, aZ;
          const pZ = null !== (fZ = null === (aZ = GZ.byId[ZZ.playerId]) || void 0 === aZ ? void 0 : aZ.cosmetics) && void 0 !== fZ ? fZ : {};
          return (0, iZ.jsxs)("div", {
            className: JZ()("PresenceIcon", {
              Viewer: !ZZ.isEditor
            }),
            style: {
              backgroundColor: ZZ.colour
            },
            onMouseEnter: () => {
              sZ(ZZ.playerId)
            },
            onMouseLeave: () => {
              sZ(null)
            },
            children: [(0, iZ.jsx)(tZ.d, {
              cosmetics: pZ
            }), QZ === ZZ.playerId && (0, iZ.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: ZZ.colour
              },
              children: ZZ.playerName
            })]
          }, ZZ.playerId)
        }))
      })
    }
    var PZ = QZ(1144),
      UZ = QZ(43052),
      kZ = QZ(42828),
      VZ = QZ(43070);

    function DZ(ZZ) {
      const fZ = ZZ.split("/"),
        QZ = [];
      for (let aZ = 1; aZ < fZ.length; aZ++) QZ.push(fZ.slice(0, aZ).join("/"));
      return QZ
    }

    function YZ(ZZ) {
      return ZZ.slice(ZZ.lastIndexOf("/") + 1)
    }
    var OZ = QZ(43060);
    const FZ = (0, aZ.memo)((function(ZZ) {
      var fZ;
      let {
        files: QZ,
        activePath: sZ,
        canEdit: GZ,
        directoryLinked: pZ,
        pluginNames: yZ,
        activePluginName: rZ,
        activePluginFile: NZ,
        onSelect: gZ,
        onSelectPlugin: IZ,
        onCreate: CZ,
        onRename: KZ,
        onRenameFolder: vZ,
        onDelete: uZ,
        onToggleDirectorySync: zZ,
        schematics: hZ,
        onManageSchematic: oZ
      } = ZZ;
      const {
        t: nZ
      } = (0, cZ.J)(), JZ = null !== (fZ = (0, SZ.c)(QZ)) && void 0 !== fZ ? fZ : AZ.f, bZ = Object.keys(QZ), [LZ, MZ] = (0, aZ.useState)((() => new Set)), dZ = function(ZZ, fZ, QZ) {
        const aZ = {
          folders: new Map,
          files: []
        };
        for (const pZ of ZZ) {
          if (pZ === fZ) continue;
          let ZZ = aZ;
          for (const fZ of DZ(pZ)) {
            let QZ = ZZ.folders.get(fZ);
            QZ || (QZ = {
              folders: new Map,
              files: []
            }, ZZ.folders.set(fZ, QZ)), ZZ = QZ
          }
          ZZ.files.push(pZ)
        }
        const sZ = [];
        ZZ.includes(fZ) && sZ.push({
          kind: "file",
          path: fZ,
          name: YZ(fZ),
          depth: 0
        });
        const GZ = (ZZ, fZ) => {
          const aZ = [...ZZ.folders.entries()].sort(((ZZ, fZ) => {
            let [QZ] = ZZ, [aZ] = fZ;
            return QZ.localeCompare(aZ)
          }));
          for (const [pZ, yZ] of aZ) {
            const ZZ = QZ.has(pZ);
            sZ.push({
              kind: "folder",
              path: pZ,
              name: YZ(pZ),
              depth: fZ,
              collapsed: ZZ
            }), ZZ || GZ(yZ, fZ + 1)
          }
          ZZ.files.sort(((ZZ, fZ) => ZZ.localeCompare(fZ)));
          for (const QZ of ZZ.files) sZ.push({
            kind: "file",
            path: QZ,
            name: YZ(QZ),
            depth: fZ
          })
        };
        return GZ(aZ, 0), sZ
      }(bZ, JZ, LZ);
      (0, aZ.useEffect)((() => {
        MZ((ZZ => {
          const fZ = new Set(ZZ);
          let QZ = !1;
          for (const aZ of DZ(sZ)) QZ = fZ.delete(aZ) || QZ;
          return QZ ? fZ : ZZ
        }))
      }), [sZ]);
      const tZ = bZ.length >= eZ.J,
        HZ = (ZZ, fZ) => {
          if (ZZ.length > WZ.v) return `Path must be at most ${WZ.v} characters`;
          if (!(0, WZ.r)(ZZ)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === ZZ) return "index.d.ts cannot be the world-code entry";
          const aZ = !!fZ && (0, SZ.e)(fZ, ZZ);
          if (fZ && (0, SZ.h)(fZ) && !aZ) return `Cannot rename ${fZ} (only swapping ${AZ.f} and ${AZ.h} is allowed)`;
          if (ZZ in QZ) return "A file with that path already exists";
          if ((0, SZ.h)(ZZ) && !aZ) {
            if ((ZZ === AZ.f ? AZ.h : AZ.f) in QZ) return `World code cannot have both ${AZ.f} and ${AZ.h}`
          }
          return null
        },
        PZ = ZZ => {
          EZ.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === ZZ ? void 0 : `${ZZ}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${OZ.d}`,
            validate: ZZ => HZ(ZZ)
          }).getResult().then((ZZ => {
            "notificationTornDown" !== ZZ && null !== ZZ && "submit" === ZZ.type && CZ(ZZ.value)
          }))
        },
        kZ = ZZ => {
          EZ.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: ZZ,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${OZ.d}`,
            validate: fZ => fZ === ZZ ? "That is already the file's path" : HZ(fZ, ZZ)
          }).getResult().then((fZ => {
            "notificationTornDown" !== fZ && null !== fZ && "submit" === fZ.type && KZ(ZZ, fZ.value)
          }))
        },
        FZ = ZZ => {
          const fZ = ZZ => ZZ.replace(/\/+$/, "");
          EZ.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: ZZ,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${OZ.d}`,
            validate: QZ => {
              const aZ = fZ(QZ);
              if (aZ === ZZ) return "That is already the folder's path";
              for (const [fZ, sZ] of(0, SZ.k)(bZ, ZZ, aZ)) {
                const ZZ = HZ(sZ, fZ);
                if (null !== ZZ) return ZZ
              }
              return null
            }
          }).getResult().then((QZ => {
            "notificationTornDown" !== QZ && null !== QZ && "submit" === QZ.type && vZ(ZZ, fZ(QZ.value))
          }))
        },
        TZ = ZZ => {
          EZ.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: ZZ
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: OZ.d
          }).getResult().then((fZ => {
            !0 === fZ && uZ(ZZ)
          }))
        };
      return (0, iZ.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, iZ.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, iZ.jsx)("span", {
            children: "Files"
          }), GZ && !tZ && (0, iZ.jsx)(qZ.o, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              PZ()
            },
            children: (0, iZ.jsx)(XZ.d, {
              name: "plus"
            })
          })]
        }), (0, iZ.jsxs)("div", {
          className: "FileTreeList",
          children: [dZ.map((ZZ => {
            const fZ = ZZ.path;
            if ("folder" === ZZ.kind) return (0, iZ.jsx)(mZ, {
              path: fZ,
              name: ZZ.name,
              depth: ZZ.depth,
              collapsed: ZZ.collapsed,
              onToggle: () => {
                var ZZ;
                ZZ = fZ, MZ((fZ => {
                  const QZ = new Set(fZ);
                  return QZ.delete(ZZ) || QZ.add(ZZ), QZ
                }))
              },
              canCreate: GZ && !tZ,
              canRename: GZ,
              onCreate: PZ,
              onRename: FZ
            }, `folder:${fZ}`);
            const aZ = (0, SZ.h)(fZ),
              pZ = AZ.f in QZ && AZ.h in QZ,
              yZ = !aZ || pZ,
              NZ = null === rZ && fZ === sZ;
            return (0, iZ.jsx)(xZ, {
              path: fZ,
              label: ZZ.name,
              depth: ZZ.depth,
              isActive: NZ,
              canRename: GZ,
              onSelect: gZ,
              onRename: kZ,
              onDelete: TZ,
              canDelete: yZ && GZ
            }, fZ)
          })), (0, iZ.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, iZ.jsxs)("span", {
              children: ["Schematics (", Object.keys(hZ).length, "/", VZ.e, ")"]
            }), GZ && (0, iZ.jsx)(qZ.o, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(hZ).length >= VZ.e,
              onClick: () => {
                oZ("")
              },
              children: (0, iZ.jsx)(XZ.d, {
                name: "plus"
              })
            })]
          }), Object.keys(hZ).sort().map((ZZ => (0, iZ.jsx)(xZ, {
            path: ZZ,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: oZ
          }, ZZ))), yZ.length > 0 && (0, iZ.jsxs)(iZ.Fragment, {
            children: [(0, iZ.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, iZ.jsx)("span", {
                children: "Plugins"
              })
            }), yZ.map((ZZ => {
              var fZ;
              const QZ = UZ.e[ZZ],
                aZ = Object.keys(null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.files) && void 0 !== fZ ? fZ : {
                  "index.ts": ""
                }).sort(((ZZ, fZ) => "index.ts" === ZZ ? -1 : "index.ts" === fZ ? 1 : ZZ.localeCompare(fZ)));
              return (0, iZ.jsxs)("div", {
                children: [(0, iZ.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, SZ.t)(ZZ)
                }), aZ.map((fZ => (0, iZ.jsx)(xZ, {
                  path: fZ,
                  nested: !0,
                  isActive: rZ === ZZ && NZ === fZ,
                  canRename: !1,
                  onSelect: () => {
                    IZ(ZZ, fZ)
                  },
                  canDelete: !1
                }, fZ)))]
              }, ZZ)
            }))]
          })]
        }), (0, iZ.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, iZ.jsx)(qZ.d, {
            className: "FileTreeFooterButton",
            onClick: zZ,
            children: nZ(pZ ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function TZ(ZZ) {
      return ZZ > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": ZZ
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function RZ(ZZ) {
      let {
        depth: fZ
      } = ZZ;
      return (0, iZ.jsx)(iZ.Fragment, {
        children: Array.from({
          length: fZ
        }, ((ZZ, fZ) => (0, iZ.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": fZ
          }
        }, fZ)))
      })
    }

    function mZ(ZZ) {
      let {
        path: fZ,
        name: QZ,
        depth: aZ,
        collapsed: sZ,
        onToggle: GZ,
        canCreate: pZ,
        canRename: yZ,
        onCreate: rZ,
        onRename: NZ
      } = ZZ;
      const gZ = [];
      pZ && gZ.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          rZ(fZ)
        }
      }), yZ && gZ.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          NZ(fZ)
        }
      });
      const IZ = TZ(aZ);
      return (0, iZ.jsxs)("div", {
        className: JZ()("FileTreeItem FileTreeFolder", IZ.className),
        style: IZ.style,
        children: [(0, iZ.jsx)(RZ, {
          depth: aZ
        }), (0, iZ.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !sZ,
          onClick: GZ,
          children: [(0, iZ.jsx)(XZ.d, {
            className: "FileTreeFolderCaret",
            name: sZ ? "caret-right" : "caret-down"
          }), (0, iZ.jsx)(XZ.d, {
            className: "FileTreeFolderIcon",
            name: sZ ? "folder" : "folder-open"
          }), QZ]
        }), (0, iZ.jsx)(lZ, {
          path: fZ,
          actions: gZ
        })]
      })
    }

    function lZ(ZZ) {
      let {
        path: fZ,
        actions: QZ
      } = ZZ;
      const sZ = (0, aZ.useRef)(null);
      return 0 === QZ.length ? null : (0, iZ.jsxs)("div", {
        ref: sZ,
        className: "FileTreeItemActions",
        children: [(0, iZ.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${fZ}`,
          children: (0, iZ.jsx)(XZ.d, {
            name: "ellipsis"
          })
        }), (0, iZ.jsx)(kZ.e, {
          triggerElementRef: sZ,
          options: QZ
        })]
      })
    }

    function xZ(ZZ) {
      let {
        path: fZ,
        label: QZ = fZ,
        depth: aZ = 0,
        isActive: sZ,
        canRename: GZ,
        onSelect: pZ,
        onRename: yZ,
        onDelete: rZ,
        canDelete: NZ,
        nested: gZ
      } = ZZ;
      const IZ = [];
      GZ && yZ && IZ.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          yZ(fZ)
        }
      }), NZ && rZ && IZ.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          rZ(fZ)
        }
      });
      const CZ = TZ(aZ);
      return (0, iZ.jsxs)("div", {
        className: JZ()("FileTreeItem", CZ.className, {
          Active: sZ,
          Nested: gZ
        }),
        style: CZ.style,
        children: [(0, iZ.jsx)(RZ, {
          depth: aZ
        }), (0, iZ.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: QZ === fZ ? void 0 : fZ,
          onClick: () => {
            pZ(fZ)
          },
          children: QZ
        }), (0, iZ.jsx)(lZ, {
          path: fZ,
          actions: IZ
        })]
      })
    }
    async function wZ(ZZ) {
      const fZ = (0, SZ.c)(ZZ);
      if (!fZ || "" === ZZ[fZ].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: aZ
      } = await Promise.all([QZ.e(363), QZ.e(364)]).then((() => QZ(55499)));
      return (0, UZ.b)(aZ(ZZ))
    }
    var jZ = QZ(43072),
      BZ = QZ(472),
      Zf = QZ(1599);

    function ff(ZZ, fZ) {
      const QZ = Object.keys(ZZ),
        aZ = Object.keys(fZ);
      if (QZ.length !== aZ.length) return !1;
      for (const sZ of QZ)
        if (!(sZ in fZ) || ZZ[sZ] !== fZ[sZ]) return !1;
      return !0
    }

    function Qf(ZZ, fZ) {
      const QZ = [],
        aZ = [],
        sZ = [];
      for (const GZ of Object.keys(fZ)) GZ in ZZ ? ZZ[GZ] !== fZ[GZ] && sZ.push(GZ) : QZ.push(GZ);
      for (const GZ of Object.keys(ZZ)) GZ in fZ || aZ.push(GZ);
      return QZ.sort(), aZ.sort(), sZ.sort(), {
        creates: QZ,
        deletes: aZ,
        updates: sZ
      }
    }

    function af(ZZ, fZ) {
      var QZ;
      const aZ = {
          ...ZZ
        },
        sZ = (0, SZ.c)(fZ),
        GZ = (0, SZ.c)(aZ);
      if (AZ.f in aZ && AZ.h in aZ) {
        const ZZ = null !== sZ && void 0 !== sZ ? sZ : AZ.h,
          QZ = ZZ === AZ.f ? AZ.h : AZ.f;
        var pZ;
        if (!(ZZ in aZ)) aZ[ZZ] = null !== (pZ = fZ[ZZ]) && void 0 !== pZ ? pZ : "";
        return delete aZ[QZ], aZ
      }
      var yZ;
      return sZ && !(sZ in aZ) ? (GZ || (aZ[sZ] = null !== (yZ = fZ[sZ]) && void 0 !== yZ ? yZ : ""), aZ) : (GZ || sZ || (aZ[AZ.f] = null !== (QZ = aZ[AZ.f]) && void 0 !== QZ ? QZ : "", delete aZ[AZ.h]), aZ)
    }

    function sf(ZZ, fZ) {
      const QZ = (0, SZ.c)(fZ),
        aZ = AZ.f in fZ && AZ.h in fZ;
      return ZZ.filter((ZZ => !(0, SZ.h)(ZZ) || (!!aZ || QZ !== ZZ)))
    }
    async function Gf(ZZ, fZ, aZ) {
      const sZ = ZZ.getLobbyFiles(),
        GZ = (0, eZ.q)(aZ, (0, SZ.l)(sZ, fZ)),
        pZ = await ZZ.ensureJoined(fZ),
        rZ = (0, WZ.y)(pZ.docKey);
      if (pZ.doc === GZ) return;
      for (let QZ = 0; QZ < 100; QZ++) {
        const QZ = ZZ.getCollabSnapshot();
        if (QZ && (0, WZ.y)(QZ.docKey) === rZ && ZZ.getActivePath() === fZ) {
          if (ZZ.replaceActiveDoc(rZ, GZ)) return;
          await (0, BZ.N)(40)
        } else await (0, BZ.N)(40)
      }
      const {
        ChangeSet: NZ
      } = await QZ.e(360).then((() => QZ(55100))), gZ = ZZ.getCollabSnapshot(), KZ = gZ && (0, WZ.y)(gZ.docKey) === rZ ? gZ : pZ;
      await async function(ZZ, fZ, QZ, aZ) {
        const sZ = ZZ.of({
            from: 0,
            to: QZ.length,
            insert: aZ
          }, QZ.length),
          GZ = JSON.stringify([{
            clientID: fZ.clientID,
            changes: sZ.toJSON()
          }]),
          pZ = (0, WZ.y)(fZ.docKey);
        GZ.length <= WZ.g ? yZ.gameBridge.send("sendCodeCollab", {
          kf: WZ.c.Push,
          Vf: pZ,
          Df: fZ.version,
          Ff: GZ
        }) : await (0, CZ.postJsonWithMetricsCookiesAndJsonResponse)(`${fZ.httpConfig.gsUrl}/code/collab-push`, IZ.j["collab-push"].toBuffer({
          gameNameWithVariation: fZ.httpConfig.gameNameWithVariation,
          lobbyName: fZ.httpConfig.lobbyName,
          docKey: pZ,
          version: fZ.version,
          updates: GZ
        }), {
          retries: 0
        })
      }(NZ, KZ, KZ.doc, GZ)
    }
    class pf {
      constructor(ZZ) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = ZZ
      }
      async writeLobbyFiles(ZZ) {
        const fZ = {
            ...this.bridge.getLobbyFiles()
          },
          QZ = {
            ...fZ
          };
        for (const {
            path: GZ,
            text: pZ
          }
          of ZZ) QZ[GZ] = pZ;
        if (!ZZ.every((ZZ => {
            let {
              path: fZ,
              text: aZ
            } = ZZ;
            return (0, eZ.q)(aZ, (0, SZ.l)(QZ, fZ)) === aZ
          }))) return !1;
        const aZ = [];
        try {
          for (const {
              path: fZ,
              text: QZ
            }
            of ZZ) aZ.push(fZ), fZ in this.bridge.getLobbyFiles() || (this.bridge.createFile(fZ, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(fZ, !0)), await Gf(this.bridge, fZ, QZ)
        } catch (sZ) {
          for (const ZZ of aZ) ZZ in fZ ? await Gf(this.bridge, ZZ, fZ[ZZ]).catch((fZ => {
            console.error("World Code AI: couldn't put back", ZZ, fZ)
          })) : this.bridge.deleteFile(ZZ);
          throw sZ
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const ZZ = await (0, jZ.l)(this.bridge.getStorageKey());
        return !!ZZ && (this.handle = ZZ, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(ZZ), !0)
      }
      async unlinkFolder() {
        const ZZ = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, jZ.b)(ZZ), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const ZZ = this.bridge.getStorageKey(),
          fZ = await (0, jZ.j)(ZZ);
        return !!fZ && (!!await (0, jZ.e)(fZ, "readwrite") && (this.handle = fZ, this.linked = !0, await (0, jZ.u)(ZZ, fZ), await this.scaffoldLocalTypes(fZ), !0))
      }
      scaffoldLocalTypes(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const aZ = (await wZ(fZ)).map((ZZ => UZ.e[ZZ])),
              sZ = aZ.map((ZZ => {
                var fZ;
                return `${ZZ.name}:${Object.keys(null!==(fZ=null===ZZ||void 0===ZZ?void 0:ZZ.files)&&void 0!==fZ?fZ:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === sZ) return;
            const {
              ensureLocalBloxdTypes: GZ
            } = await Promise.all([QZ.e(119), QZ.e(361), QZ.e(368)]).then((() => QZ(55502)));
            await GZ(ZZ, aZ), this.scaffoldedPluginNamesKey = sZ
          } catch (aZ) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", aZ)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(ZZ) {
        this.handle && await this.scaffoldLocalTypes(this.handle, ZZ), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(ZZ)
      }
      async onDocTextChanged(ZZ, fZ) {
        if (!this.handle) return;
        const QZ = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [ZZ]: fZ
        })];
        this.running && (this.pendingDocText.set(ZZ, fZ), QZ.push(this.flushDocTextToDisk())), await Promise.all(QZ)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const ZZ = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const fZ = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [QZ, aZ] of fZ) this.lastSynced[QZ] !== aZ && (await (0, jZ.B)(ZZ, QZ, aZ), this.lastSynced = {
              ...this.lastSynced,
              [QZ]: aZ
            })
          }
        } catch (fZ) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", fZ), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
        } finally {
          this.flushingDocText = !1, this.applying = !1, this.settleAfterApplying()
        }
      }
      settleAfterApplying() {
        this.flushDocTextToDisk(), this.recheckDiskFiles()
      }
      async recheckDiskFiles() {
        if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
          this.recheckingDisk = !0;
          try {
            await this.onDiskFilesChanged(await (0, jZ.o)(this.handle))
          } catch (ZZ) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", ZZ)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, jZ.e)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const fZ = this.bridge.getLobbyFiles(),
              QZ = await (0, jZ.o)(this.handle);
            for (const ZZ of Object.keys(fZ).filter(VZ.c)) {
              if (QZ[ZZ] === jZ.h) return void this.bridge.setMessage(`Move ${ZZ} outside the linked folder before syncing its placeholder.`, "warning");
              QZ[ZZ] = VZ.m
            }
            if (ff(QZ, fZ)) {
              for (const ZZ of Object.keys(fZ).filter(VZ.c)) await (0, jZ.B)(this.handle, ZZ, VZ.m);
              return this.lastSynced = {
                ...QZ
              }, void this.beginWatch()
            }
            const aZ = await this.promptReconcile(function(ZZ) {
              return null !== (0, SZ.c)(ZZ)
            }(QZ));
            if ("unlink" === aZ) return void await this.unlinkFolder();
            if ("dismissed" === aZ) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === aZ) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(QZ);
                for (const ZZ of Object.keys(fZ).filter(VZ.c)) await (0, jZ.B)(this.handle, ZZ, VZ.m);
                this.lastSynced = {
                  ...await (0, jZ.o)(this.handle)
                }
              } else await (0, jZ.C)(this.handle, fZ), this.lastSynced = {
                ...fZ
              }
            } catch (ZZ) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", ZZ), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(ZZ) {
        return await new Promise((fZ => {
          const QZ = [{
              choice: "local",
              Button: qZ.d,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: qZ.d,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: qZ.d,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            aZ = (0, iZ.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, iZ.jsx)(Zf.d, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, iZ.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: ZZ ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, iZ.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: QZ.filter((fZ => "local" !== fZ.choice || ZZ)).map((ZZ => {
                  let {
                    choice: QZ,
                    Button: aZ,
                    labelKey: GZ,
                    descriptionKey: pZ
                  } = ZZ;
                  return (0, iZ.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, iZ.jsx)(aZ, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (ZZ => {
                          sZ.tearDownNotification(), fZ(ZZ)
                        })(QZ)
                      },
                      children: this.bridge.t(`codeEditor:${GZ}`)
                    }), (0, iZ.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${pZ}`)
                    })]
                  }, QZ)
                }))
              })]
            }),
            sZ = EZ.NotificationProvider.showCustomPopup({
              body: aZ,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: OZ.d
            });
          sZ.getResult().then((ZZ => {
            "notificationTornDown" === ZZ && fZ("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, jZ.y)(this.handle, (ZZ => {
          this.onDiskFilesChanged(ZZ)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (ZZ) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", ZZ)
        }
      }
      async onDiskFilesChanged(ZZ) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const fZ = this.bridge.getLobbyFiles();
        let QZ = af(ZZ, this.lastSynced);
        for (const GZ in fZ)
          if ((0, VZ.c)(GZ) && QZ[GZ] === jZ.h) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const aZ = Object.keys(QZ).filter((ZZ => (0, VZ.c)(ZZ) && !(ZZ in fZ)));
        aZ.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const GZ of Object.keys(fZ).filter(VZ.c))(GZ in QZ || aZ.length > 0 || !(GZ in this.lastSynced)) && (QZ[GZ] = VZ.m);
        if (!ff(QZ, ZZ)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(ZZ, QZ), QZ = af(await (0, jZ.o)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!ff(QZ, this.lastSynced)) {
          this.applying = !0;
          try {
            const ZZ = Qf(this.lastSynced, QZ);
            if (await this.pushDiskDeltaToLobby(QZ, fZ), null !== this.lastLobbySeen)
              for (const QZ of [...ZZ.creates, ...ZZ.updates, ...ZZ.deletes])(0, VZ.c)(QZ) || (QZ in fZ ? this.lastLobbySeen[QZ] = fZ[QZ] : delete this.lastLobbySeen[QZ]);
            this.lastSynced = {
              ...QZ
            }
          } catch (sZ) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", sZ), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(ZZ, fZ) {
        if (this.handle) {
          for (const QZ of Object.keys(ZZ)) QZ in fZ || await (0, jZ.p)(this.handle, QZ);
          for (const [QZ, aZ] of Object.entries(fZ)) ZZ[QZ] !== aZ && await (0, jZ.B)(this.handle, QZ, aZ)
        }
      }
      async applyRemoteTreeToDisk(ZZ) {
        if (!this.handle) return;
        const fZ = this.lastLobbySeen;
        if (null === fZ) return void(this.lastLobbySeen = {
          ...ZZ
        });
        const QZ = Object.keys(ZZ).filter((QZ => fZ[QZ] !== ZZ[QZ])),
          aZ = Object.keys(fZ).filter((fZ => !(fZ in ZZ)));
        if (0 !== QZ.length || 0 !== aZ.length) {
          this.applying = !0;
          try {
            for (const fZ of [...aZ, ...QZ]) try {
              if (fZ in ZZ) await (0, jZ.B)(this.handle, fZ, ZZ[fZ]), this.lastSynced = {
                ...this.lastSynced,
                [fZ]: ZZ[fZ]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [fZ]: ZZ[fZ]
              };
              else {
                await (0, jZ.p)(this.handle, fZ);
                const ZZ = {
                  ...this.lastSynced
                };
                delete ZZ[fZ], this.lastSynced = ZZ;
                const QZ = {
                  ...this.lastLobbySeen
                };
                delete QZ[fZ], this.lastLobbySeen = QZ
              }
            } catch (sZ) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", sZ), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(ZZ, fZ) {
        const QZ = function(ZZ, fZ) {
          const QZ = (0, SZ.c)(ZZ),
            aZ = (0, SZ.c)(fZ);
          return QZ && aZ && QZ !== aZ ? {
            from: QZ,
            to: aZ
          } : null
        }(ZZ, fZ);
        return !!QZ && (this.bridge.renameFile(QZ.from, QZ.to), await this.bridge.waitForLobbyPath(QZ.to, !0), !0)
      }
      async applyLocalTreeToLobby(ZZ) {
        var fZ;
        const QZ = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), ZZ);
        const aZ = this.bridge.getLobbyFiles(),
          sZ = Qf(aZ, ZZ),
          GZ = sf(sZ.deletes, aZ);
        for (const NZ of sZ.creates)(0, VZ.c)(NZ) || (this.bridge.createFile(NZ, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(NZ, !0));
        for (const NZ of GZ)(0, VZ.c)(NZ) || (this.bridge.deleteFile(NZ), await this.bridge.waitForLobbyPath(NZ, !1));
        if (!(0, SZ.c)(this.bridge.getLobbyFiles()) && !(0, SZ.c)(ZZ)) {
          if (this.bridge.createFile(AZ.f, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(AZ.f, !0), !this.handle) return;
          await (0, jZ.B)(this.handle, AZ.f, ""), ZZ = {
            ...ZZ,
            [AZ.f]: ""
          }
        }
        const pZ = this.bridge.getLobbyFiles();
        for (const NZ of Object.keys(ZZ))(0, VZ.c)(NZ) || pZ[NZ] !== ZZ[NZ] && await Gf(this.bridge, NZ, ZZ[NZ]);
        const yZ = this.bridge.getLobbyFiles(),
          rZ = QZ in yZ ? QZ : null !== (fZ = (0, SZ.c)(yZ)) && void 0 !== fZ ? fZ : AZ.f;
        await this.bridge.ensureJoined(rZ)
      }
      async pushDiskDeltaToLobby(ZZ, fZ) {
        const QZ = this.bridge.getActivePath(),
          aZ = await this.renameLobbyEntryIfSwitched(fZ, ZZ) ? this.bridge.getLobbyFiles() : fZ,
          sZ = Qf(this.lastSynced, ZZ),
          GZ = sf(sZ.deletes, aZ).filter((ZZ => ZZ in aZ));
        for (const pZ of sZ.creates)(0, VZ.c)(pZ) || (pZ in this.bridge.getLobbyFiles() || (this.bridge.createFile(pZ, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(pZ, !0)), await Gf(this.bridge, pZ, ZZ[pZ]));
        for (const pZ of GZ)(0, VZ.c)(pZ) ? await this.bridge.deleteSchematic(pZ) : (this.bridge.deleteFile(pZ), await this.bridge.waitForLobbyPath(pZ, !1));
        for (const pZ of sZ.updates)(0, VZ.c)(pZ) || await Gf(this.bridge, pZ, ZZ[pZ]);
        QZ in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== QZ && await this.bridge.ensureJoined(QZ)
      }
    }
    var yf = QZ(1514);

    function rf() {
      const {
        websocketUrl: ZZ,
        gameNameWithVariation: fZ,
        lobbyName: QZ
      } = yZ.gameBridge.latest("connectedGame");
      return {
        gsUrl: yf.clientSideServerUrls.getHttpUrlFromWebSocketUrl(ZZ),
        gameNameWithVariation: fZ,
        lobbyName: QZ
      }
    }
    async function Nf(ZZ) {
      const {
        gsUrl: fZ,
        gameNameWithVariation: QZ,
        lobbyName: aZ
      } = rf();
      return await (0, CZ.postBinaryWithMetricsCookiesAndCustomResponse)(`${fZ}/code/schematics`, IZ.Ab.schematics.toBuffer({
        gameNameWithVariation: QZ,
        lobbyName: aZ,
        request: JSON.stringify(ZZ)
      }), {
        retries: 0
      }, CZ.HttpPayloadType.json)
    }
    var gf = QZ(459),
      If = QZ(2253),
      Cf = QZ(39455);

    function Kf(ZZ) {
      let {
        path: fZ,
        revision: QZ
      } = ZZ;
      const [sZ, GZ] = (0, aZ.useState)(""), [pZ, yZ] = (0, aZ.useState)(!1), [rZ, NZ] = (0, aZ.useState)(0);
      return (0, aZ.useEffect)((() => {
        let ZZ = !1;
        return GZ(""), yZ(!1), Nf({
          action: "preview",
          path: fZ
        }).then((fZ => {
          ZZ || GZ(`data:image/webp;base64,${fZ.previewBase64}`)
        })).catch((fZ => {
          console.error("Could not load schematic preview", fZ), ZZ || yZ(!0)
        })), () => {
          ZZ = !0
        }
      }), [fZ, QZ, rZ]), (0, iZ.jsxs)("div", {
        className: "SchematicPreview",
        children: [sZ && (0, iZ.jsx)("img", {
          src: sZ,
          alt: `Preview of ${fZ}`
        }), !sZ && !pZ && (0, iZ.jsx)(oZ.d, {
          loaderType: "Secondary"
        }), pZ && (0, iZ.jsxs)(iZ.Fragment, {
          children: [(0, iZ.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, iZ.jsx)(qZ.d, {
            onClick: () => {
              NZ(rZ + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var vf = QZ(6489);

    function uf(ZZ) {
      var fZ;
      let {
        initialPath: QZ,
        onChanged: sZ,
        onClose: GZ
      } = ZZ;
      const pZ = "" === QZ,
        [yZ, rZ] = (0, aZ.useState)(null),
        [NZ, gZ] = (0, aZ.useState)(QZ),
        [IZ, KZ] = (0, aZ.useState)(!1),
        [vZ, uZ] = (0, aZ.useState)(!1),
        [zZ, hZ] = (0, aZ.useState)(null),
        [oZ, nZ] = (0, aZ.useState)(!1),
        [JZ, cZ] = (0, aZ.useState)(""),
        bZ = (0, aZ.useRef)(null),
        AZ = (0, aZ.useRef)(!1),
        WZ = (0, aZ.useRef)(!0);
      (0, aZ.useEffect)((() => (WZ.current = !0, Nf({
        action: "state"
      }).then((ZZ => {
        WZ.current && rZ(ZZ)
      })).catch((ZZ => {
        console.error("Could not load schematic assets", ZZ), WZ.current && cZ("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        WZ.current = !1
      })), []);
      const SZ = null === yZ || void 0 === yZ ? void 0 : yZ.assets[QZ],
        LZ = Object.keys(null !== (fZ = null === yZ || void 0 === yZ ? void 0 : yZ.assets) && void 0 !== fZ ? fZ : {}).length,
        eZ = NZ.trim(),
        MZ = eZ ? (0, VZ.c)(eZ) ? null !== yZ && void 0 !== yZ && yZ.assets[eZ] && (pZ || eZ !== QZ) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        XZ = !!eZ && !MZ && (pZ ? LZ < VZ.e : eZ !== QZ),
        dZ = oZ || !yZ;
      async function EZ(ZZ) {
        if (!AZ.current && WZ.current) {
          AZ.current = !0, nZ(!0), cZ("");
          try {
            const fZ = await Nf({
              ...ZZ,
              expectedRevision: yZ.revision
            });
            sZ(fZ), WZ.current && GZ()
          } catch (QZ) {
            var fZ;
            if (console.error("Schematic asset operation failed", QZ), WZ.current) cZ(QZ instanceof gf.e ? null !== (fZ = QZ.errorMessageForUser) && void 0 !== fZ ? fZ : QZ.message : String(QZ));
            try {
              const ZZ = await Nf({
                action: "state"
              });
              sZ(ZZ), WZ.current && rZ(ZZ)
            } catch (aZ) {
              console.error("Could not refresh schematic assets", aZ)
            }
          } finally {
            AZ.current = !1, WZ.current && nZ(!1)
          }
        }
      }
      return (0, iZ.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, iZ.jsx)(Zf.d, {
          children: pZ ? "New schematic" : IZ ? "Rename schematic" : "Schematic"
        }), JZ && (0, iZ.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: JZ
        }), !yZ && !JZ && (0, iZ.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, iZ.jsxs)("fieldset", {
          disabled: dZ,
          children: [pZ || IZ ? (0, iZ.jsxs)("label", {
            className: "SchematicField",
            children: [(0, iZ.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, iZ.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, iZ.jsx)(If.e, {
                className: "InputGenericPopupInput",
                defaultValue: QZ,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: gZ
              }, IZ ? "rename" : "create")
            })]
          }) : (0, iZ.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: QZ
          }), (pZ || IZ) && MZ && (0, iZ.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: MZ
          }), pZ ? (0, iZ.jsxs)(iZ.Fragment, {
            children: [LZ >= VZ.e && (0, iZ.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", VZ.e, " maximum)."]
            }), vZ ? (0, iZ.jsxs)(iZ.Fragment, {
              children: [(0, iZ.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, iZ.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": dZ || !XZ,
                children: (0, iZ.jsx)(Cf.e, {
                  loading: null === zZ,
                  schematics: null !== zZ && void 0 !== zZ ? zZ : [],
                  disableAutoExport: !0,
                  onSchematicPicked: ZZ => {
                    !dZ && XZ && EZ({
                      action: "profile",
                      path: eZ,
                      schematicId: ZZ.schematicId
                    })
                  }
                })
              }), (0, iZ.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, iZ.jsx)(qZ.d, {
                  className: "InputGenericPopupButton",
                  disabled: dZ,
                  onClick: () => {
                    uZ(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, iZ.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, iZ.jsx)(qZ.d, {
                className: "InputGenericPopupButton",
                disabled: dZ || !XZ,
                onClick: () => {
                  (0, vf.d)(bZ.current)
                },
                children: "Upload Schematic"
              }), (0, iZ.jsx)(qZ.d, {
                className: "InputGenericPopupButton",
                disabled: dZ || !XZ,
                onClick: () => {
                  !async function() {
                    if (uZ(!0), cZ(""), !zZ) try {
                      const ZZ = await (0, CZ.postJsonWithMetricsCookiesAndJsonResponse)(`${yf.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      WZ.current && hZ(ZZ)
                    } catch (ZZ) {
                      console.error("Could not load profile schematics", ZZ), WZ.current && (uZ(!1), cZ("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, iZ.jsx)("input", {
              ref: bZ,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: ZZ => {
                var fZ;
                const QZ = null === (fZ = ZZ.target.files) || void 0 === fZ ? void 0 : fZ[0];
                if (ZZ.target.value = "", !QZ) return;
                if (QZ.size > VZ.i) return void cZ("The schematic file is too large.");
                const aZ = eZ;
                nZ(!0);
                const sZ = new FileReader;
                sZ.onload = () => {
                  EZ({
                    action: "upload",
                    path: aZ,
                    base64: String(sZ.result).split(",")[1]
                  })
                }, sZ.onerror = () => {
                  console.error("Could not read schematic file", sZ.error), WZ.current && (nZ(!1), cZ("Could not read the selected file."))
                }, sZ.readAsDataURL(QZ)
              }
            })]
          }) : SZ ? (0, iZ.jsxs)(iZ.Fragment, {
            children: [!IZ && (0, iZ.jsx)(Kf, {
              path: QZ,
              revision: yZ.revision
            }), !IZ && (0, iZ.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(SZ.byteSize / 1024), " KB \xb7 ", SZ.dimensions.join(" \xd7 "), " blocks"]
            }), (0, iZ.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: IZ ? (0, iZ.jsxs)(iZ.Fragment, {
                children: [(0, iZ.jsx)(qZ.d, {
                  className: "InputGenericPopupButton",
                  disabled: dZ || !XZ,
                  onClick: () => {
                    EZ({
                      action: "rename",
                      path: QZ,
                      newPath: eZ
                    })
                  },
                  children: "Rename"
                }), (0, iZ.jsx)(qZ.d, {
                  className: "InputGenericPopupButton",
                  disabled: dZ,
                  onClick: () => {
                    KZ(!1), gZ(QZ)
                  },
                  children: "Cancel"
                })]
              }) : (0, iZ.jsxs)(iZ.Fragment, {
                children: [(0, iZ.jsx)(qZ.d, {
                  className: "InputGenericPopupButton",
                  disabled: dZ,
                  onClick: () => {
                    KZ(!0)
                  },
                  children: "Rename"
                }), (0, iZ.jsx)(qZ.M, {
                  className: "InputGenericPopupButton",
                  disabled: dZ,
                  onClick: () => {
                    EZ({
                      action: "remove",
                      path: QZ
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : yZ && (0, iZ.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function qf(ZZ) {
      if ("string" !== typeof ZZ) return null;
      try {
        const fZ = JSON.parse(ZZ);
        return (0, SZ.i)(null === fZ || void 0 === fZ ? void 0 : fZ.worldCodeEngine) && "boolean" === typeof fZ.engineLocked && function(ZZ) {
          if (null === ZZ) return !0;
          const fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.location;
          return "string" === typeof(null === ZZ || void 0 === ZZ ? void 0 : ZZ.reason) && (null === fZ || "string" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.path) && Number.isInteger(fZ.line))
        }(fZ.fallback) ? fZ : (console.error("[CodeCollab] Malformed engine settings", ZZ), null)
      } catch (fZ) {
        return console.error("[CodeCollab] Failed to parse engine settings", fZ), null
      }
    }

    function zf(ZZ) {
      let {
        length: fZ,
        worldCodeOtherFilesLength: QZ
      } = ZZ;
      const {
        t: aZ,
        selectedLanguage: sZ
      } = (0, cZ.J)(), GZ = void 0 !== QZ, pZ = GZ ? (rZ = QZ, (yZ = fZ) >= (0, eZ.G)(rZ) ? "full" : yZ + rZ >= 48e4 ? "counter" : "none") : function(ZZ) {
        return ZZ >= eZ.f ? "full" : ZZ >= 3e4 ? "counter" : "none"
      }(fZ);
      var yZ, rZ;
      const NZ = "full" === pZ ? GZ ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        gZ = (0, cZ.r)(sZ.code, NZ),
        IZ = (GZ ? eZ.L : eZ.f).toLocaleString(gZ),
        CZ = GZ ? fZ + QZ : fZ;
      return (0, iZ.jsxs)(iZ.Fragment, {
        children: ["counter" === pZ && (0, iZ.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: aZ(NZ, {
            length: CZ.toLocaleString(gZ),
            max: IZ
          })
        }), (0, iZ.jsx)("div", {
          className: "full" === pZ ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === pZ && aZ(NZ, {
            max: IZ
          })
        })]
      })
    }

    function hf(ZZ) {
      let {
        fallback: fZ,
        onGoToLine: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, cZ.J)(), {
        location: sZ
      } = fZ;
      return (0, iZ.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [aZ("codeEditorEngine:notice", {
          reason: fZ.reason
        }), sZ && (0, iZ.jsxs)(iZ.Fragment, {
          children: [" ", (0, iZ.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              QZ(sZ.path, sZ.line)
            },
            children: aZ("codeEditorEngine:goToLine", {
              line: String(sZ.line)
            })
          })]
        })]
      })
    }
    var of = QZ(43030), nf = QZ(8509), Jf = QZ(43081), bf = QZ(7242), Af = QZ(43085), Wf = QZ(43088), Sf = QZ(43101), Lf = QZ(43107), ef = QZ(92), Mf = QZ(1167), Xf = QZ(43112);
    const df = ["chat", "console", "worldView", "docs", "ai"],
      Ef = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      tf = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      Hf = ["left", "right", "top", "bottom"];

    function Pf(ZZ) {
      return {
        ids: [ZZ],
        active: ZZ
      }
    }
    const Uf = {
      left: [Pf("chat")],
      right: [Pf("worldView"), Pf("docs"), Pf("ai")],
      top: [],
      bottom: [Pf("console")]
    };

    function kf(ZZ) {
      return "left" === ZZ || "right" === ZZ
    }

    function Vf(ZZ, fZ) {
      return Hf.find((QZ => ZZ[QZ].some((ZZ => ZZ.ids.includes(fZ)))))
    }

    function Df(ZZ, fZ) {
      return ZZ[Vf(ZZ, fZ)].find((ZZ => ZZ.ids.includes(fZ)))
    }

    function Yf(ZZ, fZ) {
      return Object.fromEntries(Hf.map((QZ => [QZ, ZZ[QZ].map(fZ).filter((ZZ => ZZ.ids.length > 0))])))
    }

    function Of(ZZ, fZ) {
      const QZ = ZZ.ids.indexOf(fZ);
      if (-1 === QZ) return ZZ;
      const aZ = ZZ.ids.filter((ZZ => ZZ !== fZ));
      return {
        ids: aZ,
        active: ZZ.active === fZ ? aZ[Math.min(QZ, aZ.length - 1)] : ZZ.active
      }
    }

    function Ff(ZZ, fZ, QZ) {
      if ("join" in QZ) return QZ.join === fZ ? ZZ : Yf(ZZ, (ZZ => {
        const aZ = Of(ZZ, fZ);
        return aZ.ids.includes(QZ.join) ? {
          ids: [...aZ.ids, fZ],
          active: fZ
        } : aZ
      }));
      const aZ = Yf(ZZ, (ZZ => Of(ZZ, fZ)));
      return aZ[QZ.dock].push(Pf(fZ)), aZ
    }

    function Tf(ZZ, fZ) {
      return Df(ZZ, fZ).active === fZ ? ZZ : Yf(ZZ, (ZZ => ZZ.ids.includes(fZ) ? {
        ...ZZ,
        active: fZ
      } : ZZ))
    }

    function Rf(ZZ, fZ) {
      return Yf(ZZ, (ZZ => {
        const QZ = ZZ.ids.filter((ZZ => fZ.includes(ZZ)));
        return {
          ids: QZ,
          active: QZ.includes(ZZ.active) ? ZZ.active : QZ[0]
        }
      }))
    }

    function mf(ZZ, fZ) {
      return Hf.every((QZ => ZZ[QZ].length === fZ[QZ].length && ZZ[QZ].every(((ZZ, aZ) => {
        const sZ = fZ[QZ][aZ];
        return ZZ.active === sZ.active && ZZ.ids.length === sZ.ids.length && ZZ.ids.every(((ZZ, fZ) => sZ.ids[fZ] === ZZ))
      }))))
    }
    const lf = new Sf.c("codeEditorPanelDocks", Uf, (function(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ) return null;
      const fZ = new Set,
        QZ = Object.fromEntries(Hf.map((QZ => {
          const aZ = ZZ[QZ],
            sZ = (Array.isArray(aZ) ? aZ : []).flatMap((ZZ => {
              if ("object" !== typeof ZZ || null === ZZ) return [];
              const {
                ids: QZ,
                active: aZ
              } = ZZ, sZ = (Array.isArray(QZ) ? QZ : []).filter((ZZ => !(!df.includes(ZZ) || fZ.has(ZZ)) && (fZ.add(ZZ), !0)));
              return 0 === sZ.length ? [] : [{
                ids: sZ,
                active: sZ.includes(aZ) ? aZ : sZ[0]
              }]
            }));
          return [QZ, sZ]
        })));
      for (const aZ of df) fZ.has(aZ) || QZ[Vf(Uf, aZ)].push(Pf(aZ));
      return QZ
    }));

    function xf(ZZ) {
      lf.set(Tf(lf.get(), ZZ))
    }

    function wf(ZZ) {
      let {
        ids: fZ,
        front: QZ,
        closers: aZ,
        activate: sZ,
        onPress: GZ,
        consumeClick: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, cZ.J)();
      return (0, iZ.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: fZ.map((ZZ => {
          const fZ = yZ(Ef[ZZ]),
            rZ = aZ[ZZ],
            NZ = "worldView" === ZZ && ZZ !== QZ;
          return (0, iZ.jsxs)("div", {
            className: JZ()("PanelTab", {
              Front: ZZ === QZ,
              Closable: !!rZ,
              Paused: NZ
            }),
            children: [(0, iZ.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": ZZ === QZ,
              "data-pad-tab": !0,
              "data-pad-selected": ZZ === QZ ? "true" : "false",
              "data-pad-key": `panelTab-${ZZ}`,
              onPointerDown: GZ && (fZ => {
                GZ(ZZ, fZ)
              }),
              onClick: () => {
                pZ() || sZ(ZZ)
              },
              children: [GZ && (0, iZ.jsx)(XZ.d, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, iZ.jsx)(XZ.d, {
                name: NZ ? "pause" : tf[ZZ]
              }), (0, iZ.jsx)("span", {
                className: "PanelTabTitle",
                children: NZ ? yZ("codeEditorPanels:worldPaused") : fZ
              })]
            }), rZ && (0, iZ.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": yZ("codeEditorPanels:closeTab", {
                panel: fZ
              }),
              onClick: rZ,
              children: (0, iZ.jsx)(XZ.d, {
                name: "xmark"
              })
            })]
          }, ZZ)
        }))
      })
    }
    const jf = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      Bf = ["ai", "docs"];

    function ZQ(ZZ) {
      return ZZ.includes("console") ? "max(10rem, 45%)" : ZZ.some((ZZ => Bf.includes(ZZ))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function fQ(ZZ) {
      let {
        id: fZ,
        host: QZ,
        front: sZ
      } = ZZ;
      const GZ = (0, aZ.useRef)(null);
      return (0, aZ.useLayoutEffect)((() => {
        const ZZ = GZ.current;
        return ZZ.appendChild(QZ), () => {
          ZZ.removeChild(QZ)
        }
      }), [QZ]), (0, iZ.jsx)("div", {
        ref: GZ,
        className: JZ()("CodeEditorPanelSlot", {
          Behind: !sZ
        }),
        "data-panel-id": fZ
      })
    }

    function QQ(ZZ) {
      let {
        dock: fZ,
        groups: QZ,
        groupKey: aZ,
        size: sZ,
        hostFor: GZ,
        closers: pZ,
        worldExpanded: yZ,
        movable: rZ,
        onPress: NZ,
        consumeClick: gZ,
        activate: IZ,
        hint: CZ
      } = ZZ;
      const vZ = kf(fZ),
        uZ = QZ.some((ZZ => "worldView" === ZZ.active)),
        qZ = uZ && yZ,
        zZ = ZZ => QZ.some((fZ => fZ.ids.includes(ZZ)));
      return (0, iZ.jsx)(Xf.e, {
        side: fZ,
        defaultSize: sZ,
        covers: qZ ? "always" : zZ("worldView") || zZ("ai") ? "narrow" : void 0,
        className: JZ()({
          HoldsWorld: zZ("worldView")
        }),
        children: (0, iZ.jsx)("div", {
          className: JZ()("CodeEditorDock", vZ ? "Vertical" : "Horizontal", {
            WorldInFront: uZ,
            WorldExpanded: qZ,
            Movable: rZ
          }),
          "data-dock": fZ,
          children: QZ.map(((ZZ, fZ) => {
            const sZ = fZ === QZ.length - 1,
              yZ = ZZ.active,
              uZ = ZZ.ids.length > 1,
              qZ = "worldView" === yZ && !uZ && vZ ? void 0 : 100 / QZ.length + "%";
            return (0, iZ.jsx)(Xf.e, {
              side: sZ ? void 0 : vZ ? "top" : "left",
              defaultSize: sZ ? void 0 : qZ,
              onClose: uZ ? void 0 : pZ[yZ],
              className: JZ()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === yZ,
                Tabbed: uZ
              }),
              children: (0, iZ.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": yZ,
                children: [uZ && (0, iZ.jsx)(wf, {
                  ids: ZZ.ids,
                  front: yZ,
                  closers: pZ,
                  activate: IZ,
                  onPress: rZ ? NZ : void 0,
                  consumeClick: gZ
                }), (0, iZ.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: ZZ.ids.map((ZZ => (0, iZ.jsx)(fQ, {
                    id: ZZ,
                    host: GZ(ZZ),
                    front: ZZ === yZ
                  }, ZZ)))
                }), (null === CZ || void 0 === CZ ? void 0 : CZ.front) === yZ && (0, iZ.jsx)(KZ.d, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: CZ.content
                })]
              })
            }, aZ(ZZ))
          }))
        })
      })
    }
    const aQ = 40,
      sQ = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function GQ(ZZ) {
      return [ZZ.left + ZZ.width / 2, ZZ.top + ZZ.height / 2]
    }

    function pQ(ZZ) {
      const [fZ, QZ] = GQ(ZZ);
      return {
        left: fZ - 70,
        top: QZ - 70,
        width: 140,
        height: 140
      }
    }

    function yQ(ZZ, fZ) {
      const {
        left: QZ,
        top: aZ,
        width: sZ,
        height: GZ
      } = ZZ;
      return fZ ? {
        left: QZ,
        top: aZ + GZ / 2,
        width: sZ,
        height: GZ / 2
      } : {
        left: QZ + sZ / 2,
        top: aZ,
        width: sZ / 2,
        height: GZ
      }
    }

    function rQ(ZZ, fZ) {
      let {
        main: QZ,
        centre: aZ
      } = fZ;
      if (kf(ZZ)) {
        const fZ = .3 * aZ.width;
        return {
          left: "left" === ZZ ? aZ.left : aZ.left + aZ.width - fZ,
          top: QZ.top,
          width: fZ,
          height: QZ.height
        }
      }
      const sZ = .3 * aZ.height;
      return {
        left: aZ.left,
        top: "top" === ZZ ? aZ.top : aZ.top + aZ.height - sZ,
        width: aZ.width,
        height: sZ
      }
    }

    function NQ(ZZ, fZ, QZ, aZ) {
      return kf(ZZ) ? QZ.codeWidth + aZ - fZ.width < 280 : QZ.code.height + aZ - fZ.height < 160
    }

    function gQ(ZZ, fZ, QZ) {
      const [aZ, sZ] = GQ(fZ), GZ = ZZ.filter((ZZ => "worldView" !== ZZ));
      let pZ = null,
        yZ = 1 / 0;
      for (const rZ of GZ.length > 0 ? GZ : ZZ) {
        const ZZ = QZ.groups[rZ];
        if (ZZ) {
          const [fZ, QZ] = GQ(ZZ), GZ = Math.hypot(fZ - aZ, QZ - sZ);
          GZ < yZ && (pZ = rZ, yZ = GZ)
        }
      }
      return pZ
    }

    function IQ(ZZ, fZ, QZ, aZ) {
      const sZ = Rf(ZZ, fZ),
        GZ = Hf.flatMap((ZZ => sZ[ZZ].filter((ZZ => !ZZ.ids.includes(QZ))).map((ZZ => ZZ.active)))),
        pZ = ZZ => sZ[ZZ].filter((ZZ => ZZ.ids.some((ZZ => ZZ !== QZ)))).length + 1,
        yZ = Vf(ZZ, QZ),
        rZ = 1 === sZ[yZ].length && 1 === sZ[yZ][0].ids.length && !!aZ.docks[yZ],
        NZ = ZZ => rZ && kf(ZZ) === kf(yZ) ? kf(ZZ) ? aZ.docks[yZ].width : aZ.docks[yZ].height : 0,
        gZ = sZ[yZ].some((ZZ => 1 === ZZ.ids.length && ZZ.ids[0] === QZ)),
        IZ = ZZ => {
          const fZ = aZ.docks[ZZ];
          if (!fZ || ZZ === yZ && gZ) return !1;
          const GZ = ((ZZ, fZ) => {
            const GZ = sZ[ZZ].findIndex((ZZ => ZZ.ids.includes("worldView"))),
              pZ = sZ[ZZ][GZ],
              yZ = null === pZ || void 0 === pZ ? void 0 : pZ.ids.filter((ZZ => ZZ !== QZ));
            return kf(ZZ) && "worldView" !== QZ && "worldView" === (null === yZ || void 0 === yZ ? void 0 : yZ.join()) ? 1 === pZ.ids.length && GZ < sZ[ZZ].length - 1 ? aZ.groups.worldView.height : Math.min(9 * fZ.width / 16, fZ.height / 2) : 0
          })(ZZ, fZ);
          return ((kf(ZZ) ? fZ.height : fZ.width) - GZ) / (pZ(ZZ) - (GZ > 0 ? 1 : 0)) < 160
        },
        CZ = [],
        KZ = (GZ, pZ) => {
          var yZ;
          pZ ? CZ.push({
            ...GZ,
            place: {
              join: pZ
            },
            preview: aZ.groups[pZ],
            keepsCodeRoom: !0
          }) : (yZ = GZ.place, mf(Rf(Ff(ZZ, QZ, yZ), fZ), sZ) || CZ.push({
            ...GZ,
            keepsCodeRoom: !1
          }))
        },
        [vZ, uZ] = GQ(aZ.main),
        [qZ, zZ] = GQ(aZ.code),
        hZ = {
          left: [aZ.main.left + 10 + 20, uZ],
          right: [aZ.main.left + aZ.main.width - 10 - 20, uZ],
          top: [vZ, aZ.main.top + 10 + 20],
          bottom: [vZ, aZ.main.top + aZ.main.height - 10 - 20]
        };
      for (const oZ of Hf) {
        const ZZ = {
            dock: oZ
          },
          fZ = aZ.docks[oZ],
          QZ = pZ(oZ) > 1 && fZ ? yQ(fZ, kf(oZ)) : rQ(oZ, aZ),
          yZ = (0 === sZ[oZ].length ? NQ(oZ, QZ, aZ, NZ(oZ)) : IZ(oZ)) ? gQ(GZ, QZ, aZ) : null,
          [rZ, gZ] = sQ[oZ];
        KZ({
          key: `edge-${oZ}`,
          kind: "edge",
          arrow: oZ,
          x: hZ[oZ][0],
          y: hZ[oZ][1],
          place: ZZ,
          preview: QZ
        }, yZ), KZ({
          key: `compass-${oZ}`,
          kind: "compass",
          arrow: oZ,
          x: qZ + 44 * rZ,
          y: zZ + 44 * gZ,
          place: ZZ,
          preview: QZ
        }, yZ)
      }
      for (const oZ of GZ) {
        const ZZ = aZ.groups[oZ];
        if (ZZ) {
          const [fZ, QZ] = GQ(ZZ);
          CZ.push({
            key: `tab-${oZ}`,
            kind: "tab",
            arrow: null,
            x: fZ,
            y: QZ,
            place: {
              join: oZ
            },
            preview: ZZ,
            keepsCodeRoom: !1
          })
        }
      }
      return CZ
    }

    function CQ(ZZ, fZ, QZ) {
      var aZ, sZ;
      return null !== (aZ = null !== (sZ = ZZ.find((ZZ => Math.abs(fZ - ZZ.x) <= 20 && Math.abs(QZ - ZZ.y) <= 20))) && void 0 !== sZ ? sZ : ZZ.find((ZZ => "tab" === ZZ.kind && (ZZ => {
        let {
          left: aZ,
          top: sZ,
          width: GZ,
          height: pZ
        } = ZZ;
        return fZ >= aZ && fZ <= aZ + GZ && QZ >= sZ && QZ <= sZ + pZ
      })(ZZ.preview)))) && void 0 !== aZ ? aZ : null
    }
    const KQ = {
      left: {
        name: "arrow-left"
      },
      right: {
        name: "arrow-left",
        flip: "horizontal"
      },
      top: {
        name: "arrow-up"
      },
      bottom: {
        name: "arrow-up",
        flip: "vertical"
      }
    };

    function vQ(ZZ) {
      let {
        drag: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)(), {
        main: aZ,
        guides: sZ,
        target: GZ
      } = fZ, pZ = ZZ => ({
        left: ZZ.left - aZ.left,
        top: ZZ.top - aZ.top,
        width: ZZ.width,
        height: ZZ.height
      }), yZ = sZ.some((ZZ => "compass" === ZZ.kind)), rZ = fZ.x - aZ.left > aZ.width - 200;
      return (0, iZ.jsxs)("div", {
        className: "PanelDockGuides",
        children: [GZ && (0, iZ.jsx)("div", {
          className: "PanelDockPreview",
          style: pZ(GZ.preview)
        }), yZ && (0, iZ.jsx)(KZ.d, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: pZ(pQ(fZ.code))
        }), sZ.map((ZZ => {
          const fZ = ZZ.arrow && KQ[ZZ.arrow];
          return (0, iZ.jsxs)("div", {
            className: JZ()("PanelDockGuide", `PanelDockGuide-${ZZ.kind}`, {
              Targeted: ZZ === GZ
            }),
            style: pZ({
              left: ZZ.x - 20,
              top: ZZ.y - 20,
              width: aQ,
              height: aQ
            }),
            children: [fZ && (0, iZ.jsx)(XZ.d, {
              name: fZ.name,
              flip: fZ.flip
            }), !fZ && (0, iZ.jsx)(XZ.d, {
              name: "layer-group"
            })]
          }, ZZ.key)
        })), (0, iZ.jsxs)(KZ.d, {
          level: 2,
          className: JZ()("PanelDockDragLabel", {
            Left: rZ
          }),
          style: {
            left: fZ.x - aZ.left,
            top: fZ.y - aZ.top
          },
          children: [QZ(Ef[fZ.id]), GZ && "join" in GZ.place && (0, iZ.jsx)("div", {
            className: "PanelDockDragNote",
            children: QZ(GZ.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: QZ(Ef[GZ.place.join])
            })
          })]
        })]
      })
    }
    var uQ = QZ(61),
      qQ = QZ(2126),
      zQ = QZ(7364);

    function hQ(ZZ, fZ) {
      (0, aZ.useEffect)((() => {
        if (!ZZ) return;
        const QZ = ZZ => {
          if ("Escape" === ZZ.key) {
            if (!(0, qQ.v)(fZ)) return;
            ZZ.stopPropagation(), ZZ.preventDefault(), fZ()
          } else QZ = ZZ.code, Object.entries(hZ.s).some((ZZ => {
            let [fZ, aZ] = ZZ;
            const sZ = uQ.e[fZ];
            return sZ.includes("ui") && !sZ.includes("core") && aZ.includes(QZ)
          })) && !(0, zQ.k)(ZZ.target) && ZZ.preventDefault();
          var QZ
        };
        window.addEventListener("keydown", QZ, !0);
        const aZ = (0, qQ.m)(fZ);
        return () => {
          window.removeEventListener("keydown", QZ, !0), aZ()
        }
      }), [ZZ, fZ])
    }

    function oQ(ZZ) {
      const {
        left: fZ,
        top: QZ,
        width: aZ,
        height: sZ
      } = ZZ.getBoundingClientRect();
      return {
        left: fZ,
        top: QZ,
        width: aZ,
        height: sZ
      }
    }

    function nQ(ZZ) {
      var fZ, QZ;
      const aZ = oQ(ZZ.querySelector(".CodeEditorCentreRow")),
        sZ = {
          main: oQ(ZZ),
          centre: oQ(ZZ.querySelector(".CodeEditorCentre")),
          code: aZ,
          codeWidth: aZ.width - (null !== (fZ = null === (QZ = ZZ.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === QZ ? void 0 : QZ.getBoundingClientRect().width) && void 0 !== fZ ? fZ : 0),
          docks: {},
          groups: {}
        };
      for (const GZ of ZZ.querySelectorAll("[data-dock]")) sZ.docks[GZ.dataset.dock] = oQ(GZ);
      for (const GZ of ZZ.querySelectorAll("[data-group-front]")) sZ.groups[GZ.dataset.groupFront] = oQ(GZ);
      return sZ
    }

    function JQ(ZZ, fZ, QZ) {
      const [sZ, GZ] = (0, aZ.useState)(null), pZ = (0, aZ.useRef)({
        layout: ZZ,
        shown: fZ,
        onDrop: QZ
      });
      pZ.current = {
        layout: ZZ,
        shown: fZ,
        onDrop: QZ
      };
      const yZ = (0, aZ.useRef)(null),
        rZ = (0, aZ.useRef)(!1);
      hQ(null !== sZ, (0, aZ.useCallback)((() => {
        var ZZ;
        null === (ZZ = yZ.current) || void 0 === ZZ || ZZ.call(yZ)
      }), []));
      const NZ = (0, aZ.useCallback)(((ZZ, fZ) => {
        if (0 !== fZ.button || yZ.current) return;
        fZ.preventDefault();
        const QZ = fZ.currentTarget,
          aZ = QZ.closest(".CodeEditorMainArea"),
          {
            pointerId: sZ,
            clientX: NZ,
            clientY: gZ
          } = fZ;
        let IZ = null;
        rZ.current = !1;
        const CZ = fZ => {
            if (fZ.pointerId === sZ) {
              if (!IZ) {
                if (Math.hypot(fZ.clientX - NZ, fZ.clientY - gZ) < 6) return;
                const {
                  layout: QZ,
                  shown: sZ
                } = pZ.current, GZ = nQ(aZ);
                IZ = {
                  id: ZZ,
                  x: 0,
                  y: 0,
                  main: GZ.main,
                  code: GZ.code,
                  guides: IQ(QZ, sZ, ZZ, GZ),
                  target: null
                }, rZ.current = !0
              }
              fZ.preventDefault(), IZ = {
                ...IZ,
                x: fZ.clientX,
                y: fZ.clientY,
                target: CQ(IZ.guides, fZ.clientX, fZ.clientY)
              }, GZ(IZ)
            }
          },
          KZ = fZ => {
            if (fZ.pointerId !== sZ) return;
            const QZ = IZ && CQ(IZ.guides, fZ.clientX, fZ.clientY);
            qZ(), uZ(), QZ && pZ.current.onDrop(ZZ, QZ.place, QZ.keepsCodeRoom)
          },
          vZ = ZZ => {
            ZZ.pointerId === sZ && zZ()
          },
          uZ = () => {
            setTimeout((() => {
              rZ.current = !1
            }))
          },
          qZ = () => {
            yZ.current = null, window.removeEventListener("pointermove", CZ), window.removeEventListener("pointerup", KZ), window.removeEventListener("lostpointercapture", vZ), QZ.isConnected && QZ.hasPointerCapture(sZ) && QZ.releasePointerCapture(sZ), GZ(null)
          },
          zZ = () => {
            qZ(), rZ.current && window.addEventListener("pointerup", uZ, {
              once: !0
            })
          };
        yZ.current = zZ, QZ.setPointerCapture(sZ), window.addEventListener("pointermove", CZ), window.addEventListener("pointerup", KZ), window.addEventListener("lostpointercapture", vZ)
      }), []);
      return {
        drag: sZ,
        press: NZ,
        consumeClick: (0, aZ.useCallback)((() => rZ.current), [])
      }
    }

    function cQ() {
      const ZZ = (0, Mf.o)(Xf.f),
        [fZ, QZ] = (0, Sf.r)(lf),
        aZ = ZZ ? Uf : fZ,
        sZ = mf(aZ, Uf) ? null : () => {
          QZ(Uf)
        };
      return {
        narrow: ZZ,
        layout: aZ,
        setLayout: QZ,
        reset: sZ
      }
    }

    function bQ(ZZ) {
      const {
        layout: fZ
      } = cQ();
      return function(ZZ, fZ) {
        const QZ = Rf(ZZ, fZ);
        return Hf.flatMap((ZZ => QZ[ZZ].map((ZZ => ZZ.active))))
      }(fZ, ZZ)
    }

    function AQ(ZZ) {
      let {
        panels: fZ,
        worldExpanded: QZ,
        children: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, cZ.J)(), {
        narrow: pZ,
        layout: yZ,
        setLayout: rZ
      } = cQ(), NZ = !pZ && !QZ, gZ = df.filter((ZZ => !1 !== fZ[ZZ])), IZ = ZZ => fZ[ZZ], [CZ] = (0, aZ.useState)((() => new Map)), KZ = (0, aZ.useRef)(yZ), vZ = (0, aZ.useRef)(null);
      mf(KZ.current, yZ) || (vZ.current ??= function(ZZ) {
        const fZ = [],
          QZ = document.activeElement;
        let aZ = null;
        for (const sZ of ZZ) {
          for (const ZZ of sZ.querySelectorAll("*")) 0 === ZZ.scrollTop && 0 === ZZ.scrollLeft || fZ.push([ZZ, ZZ.scrollTop, ZZ.scrollLeft]);
          QZ instanceof HTMLElement && sZ.contains(QZ) && (aZ = () => QZ)
        }
        return () => {
          var ZZ, QZ;
          for (const [aZ, sZ, GZ] of fZ) aZ.scrollTop = sZ, aZ.scrollLeft = GZ;
          null === (ZZ = aZ) || void 0 === ZZ || null === (QZ = ZZ()) || void 0 === QZ || QZ.focus({
            preventScroll: !0
          })
        }
      }(CZ.values())), (0, aZ.useLayoutEffect)((() => {
        var ZZ;
        KZ.current = yZ, null === (ZZ = vZ.current) || void 0 === ZZ || ZZ.call(vZ), vZ.current = null
      }), [yZ]);
      const [uZ, qZ] = (0, aZ.useState)(null);
      (0, aZ.useEffect)((() => {
        if (!uZ) return;
        const ZZ = setTimeout((() => {
          qZ(null)
        }), 5e3);
        return () => {
          clearTimeout(ZZ)
        }
      }), [uZ]);
      const zZ = (0, aZ.useCallback)(((ZZ, fZ) => {
          qZ({
            front: ZZ,
            content: GZ("codeEditorPanels:joinedForCode", {
              panel: GZ(Ef[ZZ]),
              group: GZ(Ef[fZ])
            })
          })
        }), [GZ]),
        hZ = (0, aZ.useCallback)(((ZZ, fZ, QZ) => {
          rZ(Ff(lf.get(), ZZ, fZ)), QZ && "join" in fZ && zZ(ZZ, fZ.join)
        }), [rZ, zZ]),
        {
          drag: oZ,
          press: nZ,
          consumeClick: bZ
        } = JQ(yZ, gZ, hZ),
        AZ = (0, aZ.useRef)(null);
      AZ.current = (ZZ, fZ) => {
        const QZ = fZ.target;
        NZ && QZ.closest("[data-panel-drag]") && !QZ.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && nZ(ZZ, fZ)
      };
      const WZ = ZZ => {
          let fZ = CZ.get(ZZ);
          return fZ || (fZ = document.createElement("div"), fZ.className = "CodeEditorPanelHost", fZ.addEventListener("pointerdown", (fZ => {
            AZ.current(ZZ, fZ)
          })), CZ.set(ZZ, fZ)), fZ
        },
        SZ = (ZZ, fZ) => {
          const QZ = function(ZZ, fZ, QZ, aZ) {
            const sZ = Vf(ZZ, QZ),
              GZ = Rf(ZZ, fZ)[sZ],
              pZ = aZ.groups[QZ];
            if (!GZ.some((ZZ => 1 === ZZ.ids.length && ZZ.ids[0] === QZ)) || !pZ) return null;
            const yZ = kf(sZ);
            return (GZ.length > 1 ? (yZ ? pZ.height : pZ.width) < 160 : yZ ? aZ.codeWidth < 280 : aZ.code.height < 160) ? gQ(Object.keys(aZ.groups).filter((ZZ => ZZ !== QZ)), pZ, aZ) : null
          }(fZ, gZ, ZZ, nQ(WZ(ZZ).closest(".CodeEditorMainArea")));
          return QZ ? (zZ(ZZ, QZ), Ff(fZ, ZZ, {
            join: QZ
          })) : fZ
        },
        LZ = (0, aZ.useRef)(null),
        eZ = gZ.join();
      (0, aZ.useLayoutEffect)((() => {
        const ZZ = LZ.current;
        LZ.current = gZ;
        const fZ = gZ.filter((fZ => ZZ && !ZZ.includes(fZ)));
        if (pZ || 0 === fZ.length) return;
        const QZ = lf.get(),
          aZ = fZ.reduce(Tf, QZ),
          sZ = 1 === fZ.length ? SZ(fZ[0], aZ) : aZ;
        mf(sZ, QZ) || rZ(sZ)
      }), [eZ, pZ]);
      const MZ = Object.fromEntries(gZ.map((ZZ => [ZZ, IZ(ZZ).close]))),
        XZ = Rf(yZ, gZ),
        dZ = ZZ => Df(yZ, ZZ.ids[0]).ids[0],
        EZ = function(ZZ) {
          const fZ = fZ => ZZ[fZ].flatMap((ZZ => ZZ.ids)),
            QZ = ZZ => {
              const QZ = fZ(ZZ);
              return QZ.length > 0 ? jf.find((ZZ => {
                let [fZ] = ZZ;
                return QZ.includes(fZ)
              }))[1] : "0px"
            },
            aZ = fZ("left").some((ZZ => "chat" !== ZZ));
          return {
            left: QZ("left"),
            right: aZ ? `min(${QZ("right")}, calc(70% - ${QZ("left")}))` : QZ("right"),
            top: ZQ(fZ("top")),
            bottom: ZQ(fZ("bottom"))
          }
        }(XZ),
        tZ = ZZ => XZ[ZZ].length > 0 && (0, iZ.jsx)(QQ, {
          dock: ZZ,
          groups: XZ[ZZ],
          groupKey: dZ,
          size: EZ[ZZ],
          hostFor: WZ,
          closers: MZ,
          worldExpanded: QZ,
          movable: NZ,
          onPress: nZ,
          consumeClick: bZ,
          activate: xf,
          hint: uZ
        });
      return (0, iZ.jsxs)(iZ.Fragment, {
        children: [tZ("left"), (0, iZ.jsxs)("div", {
          className: JZ()("CodeEditorCentre", {
            HoldsWorld: [...XZ.top, ...XZ.bottom].some((ZZ => ZZ.ids.includes("worldView")))
          }),
          children: [tZ("top"), (0, iZ.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: sZ
          }), tZ("bottom")]
        }), tZ("right"), oZ && (0, iZ.jsx)(vQ, {
          drag: oZ
        }), gZ.map((ZZ => (0, ef.createPortal)(IZ(ZZ).content, WZ(ZZ), ZZ)))]
      })
    }

    function WQ(ZZ) {
      let {
        label: fZ,
        hint: QZ
      } = ZZ;
      return (0, iZ.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, iZ.jsx)("span", {
          children: fZ
        }), (0, iZ.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: QZ
        })]
      })
    }

    function SQ(ZZ) {
      let {
        label: fZ,
        hint: QZ,
        checked: aZ,
        onChange: sZ
      } = ZZ;
      return (0, iZ.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, iZ.jsx)(WQ, {
          label: fZ,
          hint: QZ
        }), (0, iZ.jsx)(bf.c, {
          checked: aZ,
          onChange: ZZ => {
            sZ(ZZ.target.checked)
          }
        })]
      })
    }

    function LQ(ZZ) {
      let {
        setting: fZ,
        label: QZ,
        hint: aZ
      } = ZZ;
      const [sZ, GZ] = (0, Sf.r)(fZ);
      return (0, iZ.jsx)(SQ, {
        label: QZ,
        hint: aZ,
        checked: sZ,
        onChange: GZ
      })
    }

    function eQ() {
      const {
        t: ZZ
      } = (0, cZ.J)(), fZ = (0, Jf.e)(), QZ = (0, Jf.g)();
      return fZ ? (0, iZ.jsx)(iZ.Fragment, {
        children: ["logs", "errors"].map((aZ => {
          var sZ;
          const GZ = of.p[aZ],
            pZ = fZ.state.rules.find((ZZ => ZZ.key === GZ));
          return pZ ? (0, iZ.jsx)(SQ, {
            label: ZZ("logs" === aZ ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: ZZ("codeEditorConsole:inChatHint"),
            checked: null !== (sZ = QZ.get(GZ)) && void 0 !== sZ ? sZ : !0 === pZ.value,
            onChange: ZZ => {
              QZ.hold(GZ, ZZ, fZ.send({
                type: "setRule",
                key: GZ,
                value: ZZ
              }, `rule:${GZ}`))
            }
          }, GZ) : null
        }))
      }) : null
    }

    function MQ() {
      const {
        t: ZZ
      } = (0, cZ.J)(), {
        reset: fZ
      } = cQ();
      return fZ ? (0, iZ.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, iZ.jsx)(WQ, {
          label: ZZ("codeEditorPanels:panelLayout"),
          hint: ZZ("codeEditorPanels:panelLayoutHint")
        }), (0, iZ.jsx)(qZ.g, {
          className: "CodeEditorButton",
          onClick: fZ,
          children: ZZ("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function XQ(ZZ) {
      let {
        engine: fZ,
        onSetEngine: QZ,
        aiHints: aZ,
        isWorldCode: sZ,
        variation: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, cZ.J)(), [yZ] = (0, Sf.r)(Sf.f), {
        answer: rZ,
        hasPlayer: NZ
      } = (0, Wf.h)(Af.g);
      return (0, iZ.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, iZ.jsx)(Zf.d, {
          children: pZ("codeEditor:moreOptions")
        }), fZ && (0, iZ.jsx)(SQ, {
          label: pZ("codeEditorEngine:toggle"),
          hint: pZ("codeEditorEngine:toggleHint"),
          checked: "ses" === fZ,
          onChange: ZZ => {
            QZ(ZZ ? "ses" : "quickjs")
          }
        }), aZ && (0, iZ.jsx)(SQ, {
          label: pZ("codeEditorAiHints:toggle"),
          hint: pZ("codeEditorAiHints:toggleHint"),
          checked: aZ.shown,
          onChange: aZ.setShown
        }), aZ && NZ && (0, iZ.jsx)(SQ, {
          label: pZ("aiHelperSafetyCheck:toggle"),
          hint: pZ("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === rZ,
          onChange: Lf.e
        }), aZ && Sf.f.canChange && (0, iZ.jsx)(SQ, {
          label: pZ("codeEditorAiKeySafetyCheck:toggle"),
          hint: pZ("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: yZ,
          onChange: Lf.c
        }), (0, iZ.jsx)(LQ, {
          setting: Sf.j,
          label: pZ("codeEditorConsole:errorNotes"),
          hint: pZ("codeEditorConsole:errorNotesHint")
        }), (0, iZ.jsx)(LQ, {
          setting: Sf.m,
          label: pZ("codeEditorConsole:logNotes"),
          hint: pZ("codeEditorConsole:logNotesHint")
        }), sZ && (0, iZ.jsx)(LQ, {
          setting: Sf.q,
          label: pZ("codeEditorWhatRan:toggle"),
          hint: pZ("codeEditorWhatRan:toggleHint")
        }), (0, iZ.jsx)(eQ, {}), (0, iZ.jsx)(MQ, {}), GZ && (0, iZ.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, iZ.jsx)(nf.g, {
            label: "codeEditor:variationLabel",
            children: (0, iZ.jsx)(If.e, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: GZ.name,
              onValueChange: GZ.setName,
              onEnter: GZ.reload
            })
          }), (0, iZ.jsx)(qZ.y, {
            className: "CodeEditorButton",
            onClick: GZ.reload,
            children: pZ("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var dQ = QZ(1794),
      EQ = QZ(39594),
      tQ = QZ(39598);

    function iQ(ZZ) {
      let {
        close: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)(), aZ = [{
        name: QZ("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: QZ("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: QZ("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, iZ.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, iZ.jsx)(Zf.d, {
          children: QZ("codeEditor:tutorialsTitle")
        }), (0, iZ.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: aZ.map((ZZ => (0, iZ.jsx)(qZ.d, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              fZ(), (0, tQ.L)(ZZ.tutorial)
            },
            children: ZZ.name
          }, ZZ.tutorial)))
        })]
      })
    }
    var HQ = QZ(34);

    function PQ() {
      const {
        t: ZZ
      } = (0, cZ.J)();
      return (0, iZ.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, iZ.jsx)("p", {
          children: ZZ("winterGameJam:enter")
        }), (0, iZ.jsx)("p", {
          children: ZZ("winterGameJam:prize")
        })]
      })
    }
    const UQ = "winterGameJamPopupShown",
      kQ = ["welcome", "docsOverview", "aiHelperOverview"];

    function VQ(ZZ) {
      let {
        onExport: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)(), sZ = (0, aZ.useRef)(null), GZ = (0, aZ.useRef)(fZ);
      GZ.current = fZ;
      const pZ = () => {
        HQ.j.setItem(UQ, !0), sZ.current = function(ZZ) {
          let {
            onPublish: fZ
          } = ZZ;
          return EZ.NotificationProvider.showCustomPopup({
            body: ZZ => (0, iZ.jsx)(dZ.i, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, iZ.jsx)(PQ, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  ZZ(), fZ()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: OZ.d
          })
        }({
          onPublish: () => {
            GZ.current("Holiday")
          }
        })
      };
      return (0, aZ.useEffect)((() => {
        const ZZ = () => {
          !0 === HQ.j.getItem(UQ) || kQ.some((ZZ => null !== (0, tQ.p)(ZZ))) || EZ.NotificationProvider.hasPopup() || pZ()
        };
        let fZ = setTimeout(ZZ, 0);
        const QZ = () => {
            clearTimeout(fZ), fZ = setTimeout(ZZ, 0)
          },
          aZ = (0, tQ.O)(QZ),
          GZ = EZ.NotificationProvider.subscribePopupChanges(QZ);
        return () => {
          var ZZ;
          clearTimeout(fZ), aZ(), GZ(), null === (ZZ = sZ.current) || void 0 === ZZ || ZZ.tearDownNotification()
        }
      }), []), (0, iZ.jsxs)(qZ.d, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: QZ("winterGameJam:button"),
        onClick: pZ,
        children: [(0, iZ.jsx)(XZ.d, {
          name: "snowflake"
        }), (0, iZ.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: QZ("winterGameJam:button")
        })]
      })
    }
    var DQ = QZ(774),
      YQ = QZ(2593),
      OQ = QZ(42820),
      FQ = QZ(6049);
    const TQ = (0, aZ.forwardRef)((function(ZZ, fZ) {
      let {
        value: QZ,
        onChange: aZ,
        onSubmit: sZ,
        placeholder: GZ,
        maxLength: pZ,
        rows: yZ = 2,
        allowNewLines: rZ = !1,
        onKeyDown: NZ,
        before: gZ
      } = ZZ;
      const {
        t: IZ
      } = (0, cZ.J)(), CZ = "" !== QZ.trim(), KZ = () => {
        CZ && sZ()
      };
      return (0, iZ.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [gZ, (0, iZ.jsx)("textarea", {
          ref: fZ,
          className: "PanelPromptInput",
          value: QZ,
          maxLength: pZ,
          rows: yZ,
          placeholder: GZ,
          spellCheck: !1,
          autoComplete: "off",
          onChange: ZZ => {
            aZ(rZ ? ZZ.target.value : ZZ.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: ZZ => {
            ZZ.nativeEvent.isComposing || 229 === ZZ.nativeEvent.keyCode ? ZZ.stopPropagation() : "Escape" !== ZZ.key && (ZZ.stopPropagation(), null === NZ || void 0 === NZ || NZ(ZZ), ZZ.defaultPrevented || "Enter" !== ZZ.key || rZ && ZZ.shiftKey || (ZZ.preventDefault(), KZ()))
          }
        }), (0, iZ.jsx)(qZ.d, {
          className: "PanelPromptSend",
          disabled: !CZ,
          onClick: KZ,
          ariaLabel: IZ("codeEditorPanels:send"),
          children: (0, iZ.jsx)(XZ.d, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function RQ(ZZ) {
      let {
        inputRef: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, cZ.J)(), {
        messages: sZ,
        reportedPlayers: GZ,
        channel: pZ
      } = (0, FQ.j)(), [yZ, rZ] = (0, aZ.useState)(""), NZ = (0, aZ.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, iZ.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, iZ.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, iZ.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: QZ("codeEditorChat:title")
          })
        }), 0 === sZ.length ? (0, iZ.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: QZ("codeEditorChat:empty")
        }) : (0, iZ.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, iZ.jsx)(OQ.d, {
            messages: sZ,
            reportedPlayers: GZ
          })
        }), (0, iZ.jsx)(TQ, {
          ref: fZ,
          value: yZ,
          onChange: rZ,
          onSubmit: () => {
            (0, FQ.i)(yZ), rZ(""), NZ.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: MZ.Jc,
          rows: 1,
          placeholder: pZ ? QZ("touchOnly" === (0, DQ.c)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: pZ.channelName
          }) : QZ("codeEditorChat:placeholder"),
          before: pZ && (0, iZ.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: pZ.elementBgColor
            },
            onClick: () => {
              FQ.c.selectNextChannel(), fZ.current.focus()
            },
            children: (0, iZ.jsx)(YQ.c, {
              text: pZ.elementContent
            })
          }),
          onKeyDown: ZZ => {
            const fZ = yZ === NZ.current.text;
            if ("ArrowUp" !== ZZ.key && "ArrowDown" !== ZZ.key || !fZ && "" !== yZ) "Tab" === ZZ.key && !ZZ.shiftKey && pZ && (ZZ.preventDefault(), FQ.c.selectNextChannel());
            else {
              ZZ.preventDefault();
              const QZ = fZ ? NZ.current.stepsBack : 0;
              NZ.current = (0, FQ.h)(QZ + ("ArrowUp" === ZZ.key ? 1 : -1)), rZ(NZ.current.text)
            }
          }
        })]
      })
    }
    var mQ = QZ(20),
      lQ = QZ(2602),
      xQ = QZ(1614);
    class wQ {
      constructor(ZZ, fZ, QZ) {
        this.measure = ZZ, this.apply = fZ, this.now = QZ, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.last) || void 0 === fZ ? void 0 : fZ.rect) && void 0 !== ZZ ? ZZ : null
      }
      sync() {
        const ZZ = function(ZZ) {
          const fZ = Math.round(ZZ.left),
            QZ = Math.round(ZZ.top);
          return {
            left: fZ,
            top: QZ,
            width: Math.round(ZZ.right) - fZ,
            height: Math.round(ZZ.bottom) - QZ
          }
        }(this.measure());
        if (ZZ.width <= 0 || ZZ.height <= 0) return;
        const fZ = this.now(),
          QZ = this.last;
        let aZ = {
          width: ZZ.width,
          height: ZZ.height
        };
        null === QZ || ZZ.width === QZ.rect.width && ZZ.height === QZ.rect.height || (this.resizing = fZ - this.resizedAt < 100, this.resizedAt = fZ);
        const sZ = null !== QZ && this.resizing && fZ - this.resizedAt < 100 && (ZZ.width !== QZ.bufferSize.width || ZZ.height !== QZ.bufferSize.height);
        sZ && (this.stretchedAt ??= fZ), sZ && fZ - this.stretchedAt < 250 ? aZ = QZ.bufferSize : this.stretchedAt = null;
        const GZ = {
          rect: ZZ,
          bufferSize: aZ
        };
        var pZ, yZ;
        null !== QZ && (yZ = GZ, (pZ = QZ).rect.left === yZ.rect.left && pZ.rect.top === yZ.rect.top && pZ.rect.width === yZ.rect.width && pZ.rect.height === yZ.rect.height && pZ.bufferSize.width === yZ.bufferSize.width && pZ.bufferSize.height === yZ.bufferSize.height) || (this.last = GZ, this.apply(GZ))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function jQ(ZZ) {
      const {
        style: fZ
      } = document.documentElement;
      for (const [QZ, aZ] of [
          ["--worldViewLeft", null === ZZ || void 0 === ZZ ? void 0 : ZZ.left],
          ["--worldViewTop", null === ZZ || void 0 === ZZ ? void 0 : ZZ.top],
          ["--worldViewWidth", null === ZZ || void 0 === ZZ ? void 0 : ZZ.width],
          ["--worldViewHeight", null === ZZ || void 0 === ZZ ? void 0 : ZZ.height]
        ]) void 0 === aZ ? fZ.removeProperty(QZ) : fZ.setProperty(QZ, `${aZ}px`)
    }
    var BQ = QZ(1608);

    function Za(ZZ) {
      return (0, BQ.p)().some((fZ => fZ !== ZZ))
    }

    function fa(ZZ, fZ) {
      return ZZ.map((ZZ => fZ ? String(ZZ) : ZZ.toFixed(1))).join(", ")
    }

    function Qa(ZZ) {
      let {
        freeCamera: fZ,
        picking: QZ,
        hovered: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, cZ.J)(), pZ = (0, aZ.useRef)(null), rZ = (0, aZ.useRef)(null);
      return (0, aZ.useEffect)((() => {
        const ZZ = (ZZ, fZ) => {
            ZZ.textContent !== fZ && (ZZ.textContent = fZ)
          },
          QZ = () => {
            const QZ = fZ ? yZ.gameBridge.lookup("freeCameraPos", null) : null;
            ZZ(pZ.current, fa(null !== QZ && void 0 !== QZ ? QZ : yZ.gameBridge.lookup("localPos", null), !1));
            const aZ = yZ.gameBridge.lookup("targetedBlockPos", null);
            ZZ(rZ.current, aZ ? fa(aZ, !0) : "-")
          };
        return QZ(), (0, xQ.mb)(QZ)
      }), [fZ]), (0, iZ.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, iZ.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: GZ(fZ ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, iZ.jsx)("span", {
          ref: pZ
        }), (0, iZ.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: GZ("codeEditorWorld:lookingAt")
        }), (0, iZ.jsx)("span", {
          ref: rZ,
          hidden: QZ
        }), QZ && (0, iZ.jsxs)(iZ.Fragment, {
          children: [(0, iZ.jsx)("span", {
            children: sZ ? fa(sZ.pos, !0) : "-"
          }), sZ && (0, iZ.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: sZ.name
          })]
        })]
      })
    }
    var aa = QZ(43118),
      sa = QZ(1935);

    function Ga(ZZ) {
      const fZ = ZZ.currentTarget.getBoundingClientRect();
      return {
        x: (ZZ.clientX - fZ.left) / fZ.width,
        y: (ZZ.clientY - fZ.top) / fZ.height
      }
    }

    function pa(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(!1), [sZ, GZ] = (0, aZ.useState)(null), pZ = (0, aZ.useRef)(null);
      (0, aZ.useEffect)((() => {
        if (!fZ) return;
        let ZZ = null,
          QZ = null,
          aZ = 1 / 0;
        const sZ = (0, xQ.fb)((fZ => {
          aZ += fZ;
          const sZ = pZ.current;
          if (sZ === QZ && aZ < 100) return;
          QZ = sZ, aZ = 0;
          const rZ = sZ && yZ.gameBridge.lookup("blockAtViewPoint", sZ);
          var NZ, gZ;
          (NZ = rZ) === (gZ = ZZ) || null !== NZ && null !== gZ && NZ.name === gZ.name && (0, aa.g)(NZ.pos, gZ.pos) && (0, aa.g)(NZ.normal, gZ.normal) || (ZZ = rZ, GZ(rZ), yZ.gameBridge.send("setBlockHighlight", rZ))
        }));
        return () => {
          sZ(), null !== ZZ && yZ.gameBridge.send("setBlockHighlight", null), GZ(null)
        }
      }), [fZ]);
      const rZ = (0, aZ.useCallback)((() => {
        QZ(!1)
      }), []);
      hQ(fZ, rZ);
      const NZ = aZ => {
          if (!fZ) return;
          const sZ = yZ.gameBridge.lookup("blockAtViewPoint", Ga(aZ));
          null !== sZ && (QZ(!1), ZZ(sZ.pos))
        },
        gZ = fZ ? (0, sa.f)(NZ, "pointerup") : null,
        IZ = {
          onPointerDown: ZZ => {
            null === gZ || void 0 === gZ || gZ.onPointerDown(ZZ)
          },
          onPointerMove: ZZ => {
            pZ.current = Ga(ZZ)
          },
          onPointerLeave: () => {
            pZ.current = null
          },
          onPointerUp: null === gZ || void 0 === gZ ? void 0 : gZ.onPointerUp,
          onClick: ZZ => {
            "pointerType" in ZZ.nativeEvent && "touch" === ZZ.nativeEvent.pointerType || NZ(ZZ)
          }
        };
      return {
        picking: fZ,
        setPicking: QZ,
        hovered: sZ,
        slotHandlers: IZ
      }
    }

    function ya(ZZ) {
      yZ.gameBridge.send("setFreeCameraMovesFly", ZZ)
    }

    function ra(ZZ) {
      let {
        shown: fZ,
        inView: QZ,
        setShown: sZ,
        canInsertCode: yZ,
        unlock: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, cZ.J)(), {
        isTouchScreen: IZ
      } = (0, mQ.p)(["isTouchScreen"]), CZ = (0, aZ.useRef)(null), KZ = (0, aZ.useCallback)((() => {
        var ZZ;
        null === (ZZ = CZ.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === ZZ || ZZ.focus()
      }), []), {
        control: vZ,
        take: zZ,
        release: hZ,
        blocked: oZ
      } = function(ZZ, fZ) {
        const [QZ, sZ] = (0, aZ.useState)("none"), GZ = (0, aZ.useRef)("none"), [yZ, rZ] = (0, aZ.useState)(!1), NZ = ZZ => {
          GZ.current = ZZ, sZ(ZZ)
        }, gZ = (0, aZ.useCallback)((() => {
          const QZ = GZ.current;
          "none" !== QZ && (NZ("none"), (0, BQ.u)(fZ.request), "mouse" === QZ && ZZ())
        }), [ZZ, fZ]), IZ = (0, aZ.useCallback)((ZZ => {
          Za(fZ.request) ? rZ(!0) : (NZ("mouse" === ZZ && "touchOnly" !== (0, DQ.c)() ? "mouse" : "touch"), (0, BQ.r)(fZ.request))
        }), [fZ]);
        return (0, pZ.i)("pointerLockUpdate", (ZZ => {
          ZZ && "touch" === GZ.current && "touchOnly" !== (0, DQ.c)() ? NZ("mouse") : ZZ || "mouse" !== GZ.current || gZ()
        })), (0, aZ.useEffect)((() => {
          if (!yZ) return;
          const ZZ = () => {
            Za(fZ.request) || rZ(!1)
          };
          return ZZ(), (0, BQ.l)(ZZ)
        }), [yZ, fZ]), hQ("none" !== QZ, gZ), (0, aZ.useEffect)((() => {
          if ("none" === QZ) return;
          const ZZ = ZZ => {
            (0, zQ.k)(ZZ.target) && gZ()
          };
          return document.addEventListener("focusin", ZZ), () => {
            document.removeEventListener("focusin", ZZ)
          }
        }), [QZ, gZ]), (0, aZ.useEffect)((() => (document.addEventListener("pointerlockerror", gZ), () => {
          document.removeEventListener("pointerlockerror", gZ)
        })), [gZ]), (0, aZ.useEffect)((() => () => {
          "none" !== GZ.current && fZ.wanted() && (0, BQ.u)(fZ.request)
        }), [fZ]), {
          control: QZ,
          take: IZ,
          release: gZ,
          blocked: yZ
        }
      }(KZ, rZ), nZ = (0, Mf.o)(Xf.f);
      (0, aZ.useEffect)((() => {
        "touch" !== vZ || "shown" !== fZ || nZ ? "none" === vZ && "expanded" === fZ && sZ("shown") : sZ("expanded")
      }), [vZ, nZ]),
      function(ZZ, fZ, QZ) {
        const sZ = (0, aZ.useRef)(fZ);
        sZ.current = fZ;
        const GZ = (0, aZ.useRef)(null);
        (0, aZ.useLayoutEffect)((() => {
          if (!QZ) return;
          const fZ = new wQ((() => ZZ.current.getBoundingClientRect()), (ZZ => {
            var fZ;
            "none" !== sZ.current && jQ(null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.rect) && void 0 !== fZ ? fZ : null), (0, xQ.ub)().setGameView(ZZ)
          }), (() => performance.now()));
          GZ.current = fZ, fZ.sync();
          const aZ = (0, xQ.db)((() => {
            fZ.sync()
          }));
          return () => {
            aZ(), mQ.e.set({
              worldPanelHud: null
            }), fZ.stop(), GZ.current = null
          }
        }), [ZZ, QZ]), (0, aZ.useLayoutEffect)((() => {
          const ZZ = GZ.current;
          ZZ && (ZZ.sync(), jQ("none" === fZ ? null : ZZ.rect), mQ.e.set({
            worldPanelHud: fZ
          }))
        }), [fZ, QZ])
      }(CZ, "touch" === vZ ? "touchControls" : "none", QZ), (0, aZ.useEffect)((() => {
        QZ || hZ()
      }), [QZ, hZ]);
      const {
        picking: bZ,
        setPicking: AZ,
        hovered: WZ,
        slotHandlers: {
          onPointerDown: SZ,
          ...LZ
        }
      } = pa((ZZ => {
        GZ.l.jI("CodeEditorInsertText", {
          text: `[${ZZ.join(", ")}]`,
          focus: !IZ
        }), (0, Xf.f)() && sZ("hidden")
      })), eZ = function() {
        const {
          allowed: ZZ,
          movesFly: fZ
        } = (0, gZ.i)("freeCamera"), QZ = (0, aZ.useRef)(fZ), sZ = (0, aZ.useRef)(fZ);
        return sZ.current !== fZ && (sZ.current = fZ, QZ.current = fZ), (0, aZ.useEffect)((() => () => {
          QZ.current && ya(!1)
        }), []), {
          allowed: ZZ,
          on: fZ,
          toggle: () => {
            QZ.current = !fZ, ya(!fZ)
          }
        }
      }(), MZ = (0, uZ.i)("hideCoordinates"), dZ = (0, gZ.i)("localPlayerAlive"), EZ = !dZ || oZ;
      (0, aZ.useEffect)((() => {
        dZ || hZ()
      }), [dZ, hZ]), (0, aZ.useEffect)((() => {
        !EZ && yZ && QZ || AZ(!1)
      }), [EZ, yZ, QZ, AZ]);
      const tZ = eZ.on ? qZ.k : qZ.d,
        HZ = bZ ? qZ.k : qZ.d;
      return (0, iZ.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, iZ.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, iZ.jsx)("span", {
            className: "WorldPanelTitle",
            children: NZ("codeEditorWorld:title")
          }), "touch" === vZ && !nZ && (0, iZ.jsx)(qZ.d, {
            className: "WorldPanelButton",
            onClick: hZ,
            children: NZ("codeEditorWorld:backToCode")
          }), !EZ && eZ.allowed && !IZ && (0, iZ.jsx)(dQ.h, {
            tooltipInner: NZ("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, iZ.jsx)(tZ, {
              className: "WorldPanelButton",
              ariaPressed: eZ.on,
              ariaLabel: NZ("codeEditorWorld:freeCamera"),
              onClick: eZ.toggle,
              children: (0, iZ.jsx)(XZ.d, {
                name: "video"
              })
            })
          }), !EZ && yZ && (0, iZ.jsx)(dQ.h, {
            tooltipInner: NZ("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, iZ.jsxs)(HZ, {
              className: "WorldPanelButton",
              ariaPressed: bZ,
              onClick: () => {
                hZ(), AZ(!bZ)
              },
              children: [(0, iZ.jsx)(XZ.d, {
                name: "crosshairs"
              }), NZ("codeEditorWorld:pick")]
            })
          })]
        }), !MZ && (0, iZ.jsx)(Qa, {
          freeCamera: eZ.on,
          picking: bZ,
          hovered: WZ
        }), (0, iZ.jsxs)("div", {
          ref: CZ,
          className: JZ()("WorldPanelSlot", {
            TouchControl: "touch" === vZ,
            Picking: bZ
          }),
          onPointerDown: ZZ => {
            0 !== ZZ.button || EZ || bZ || zZ(ZZ.pointerType), SZ(ZZ)
          },
          ...LZ,
          children: [!EZ && !bZ && (0, iZ.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !EZ && "touch" !== vZ && (0, iZ.jsxs)("div", {
            className: "WorldPanelHint",
            children: [bZ && NZ(IZ ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !bZ && "none" === vZ && !eZ.on && NZ(IZ ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !bZ && "none" === vZ && eZ.on && NZ("codeEditorWorld:clickToFly"), "mouse" === vZ && (0, iZ.jsxs)(iZ.Fragment, {
              children: [(0, iZ.jsx)(lQ.b, {
                noaAction: "OpenLobbyLeaderboard"
              }), NZ("codeEditorWorld:backToCode")]
            })]
          }), EZ && (0, iZ.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, iZ.jsx)("span", {
              children: NZ(dZ ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, iZ.jsx)(qZ.d, {
              onClick: qQ.g,
              children: NZ("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var Na = QZ(5467),
      ga = QZ(5196),
      Ia = QZ(43122),
      Ca = QZ(43131);

    function Ka(ZZ) {
      return "notStarted" === ZZ.verdict || "failed" === ZZ.verdict || "notRun" === ZZ.verdict
    }

    function va(ZZ, fZ) {
      return "pending" === fZ.verdict ? ZZ("codeEditorConsole:blockRunPending", {
        n: fZ.id
      }) : "failed" === fZ.verdict ? ZZ("codeEditorConsole:blockRunFailed", {
        n: fZ.id
      }) : "notRun" === fZ.verdict ? void 0 === fZ.reason ? ZZ("codeEditorConsole:blockRunNotRun", {
        n: fZ.id
      }) : ZZ("codeEditorConsole:blockRunNotRunBecause", {
        n: fZ.id,
        reason: fZ.reason
      }) : ZZ("codeEditorConsole:blockRunRan", {
        n: fZ.id
      })
    }

    function ua(ZZ, fZ) {
      return "pending" === fZ.verdict ? ZZ("codeEditorConsole:runPending", {
        n: fZ.id
      }) : Ka(fZ) ? ZZ("failed" === fZ.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: fZ.id
      }) : "unchanged" === fZ.verdict ? ZZ("codeEditorConsole:runUnchanged", {
        n: fZ.id
      }) : fZ.callbacks.length > 0 ? ZZ("codeEditorConsole:runRunning", {
        n: fZ.id,
        callbacks: fZ.callbacks.join(", ")
      }) : ZZ("codeEditorConsole:runRunningNoCallbacks", {
        n: fZ.id
      })
    }
    const qa = (0, aZ.memo)((function(ZZ) {
      let {
        entry: fZ,
        goToLine: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, cZ.J)(), [GZ, pZ] = (0, aZ.useState)(!1), yZ = (0, of.n)(fZ.kind), {
        location: rZ
      } = fZ;
      return (0, iZ.jsxs)("div", {
        className: JZ()("ConsoleRow", {
          ConsoleRowError: yZ,
          ConsoleRowNotice: "notice" === fZ.kind,
          ConsoleRowResult: "result" === fZ.kind
        }),
        children: [(0, iZ.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== fZ.callback && (0, iZ.jsx)("span", {
            className: "ConsoleRowCallback",
            children: fZ.callback
          }), (0, iZ.jsx)("span", {
            className: "ConsoleRowText",
            children: yZ ? (0, Ia.b)(fZ.text, void 0, void 0 === fZ.callback).text : fZ.text
          }), fZ.count > 1 && (0, iZ.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": sZ("codeEditorConsole:repeats", {
              count: fZ.count
            }),
            children: ["\xd7", fZ.count]
          }), rZ && (0, iZ.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": fZ.codeBlock ? sZ("codeEditorConsole:goToBlockLine", {
              line: rZ.line
            }) : sZ("codeEditorConsole:goToLine", {
              path: rZ.path,
              line: rZ.line
            }),
            onClick: () => {
              QZ(rZ)
            },
            children: fZ.codeBlock ? sZ("codeEditorConsole:blockLine", {
              line: rZ.line
            }) : `${rZ.path}:${rZ.line}`
          }), yZ && (0, iZ.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": GZ,
            onClick: () => {
              pZ(!GZ)
            },
            children: sZ(GZ ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), GZ && (0, iZ.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: fZ.text
        })]
      })
    }));

    function za(ZZ) {
      var fZ;
      let {
        state: QZ,
        filter: sZ,
        codeBlock: GZ,
        goToLine: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, cZ.J)(), rZ = (0, aZ.useRef)(null), NZ = (0, aZ.useRef)(!0), gZ = (0, aZ.useRef)(0);
      (0, aZ.useLayoutEffect)((() => {
        const ZZ = rZ.current;
        NZ.current && (ZZ.scrollTop = ZZ.scrollHeight)
      }), [QZ.entries, QZ.runs, sZ]), (0, aZ.useEffect)((() => {
        const ZZ = rZ.current,
          fZ = new ResizeObserver((() => {
            NZ.current && (ZZ.scrollTop = ZZ.scrollHeight)
          }));
        return fZ.observe(ZZ), () => {
          fZ.disconnect()
        }
      }), []);
      const IZ = new Map;
      for (const aZ of QZ.entries) {
        if (!(0, Ca.b)(aZ, sZ)) continue;
        const ZZ = IZ.get(aZ.runId);
        ZZ ? ZZ.push(aZ) : IZ.set(aZ.runId, [aZ])
      }
      const CZ = ZZ => (0, iZ.jsx)(qa, {
        entry: ZZ,
        goToLine: pZ
      }, ZZ.id);
      return (0, iZ.jsx)("div", {
        className: "ConsoleListView",
        children: (0, iZ.jsxs)("div", {
          ref: rZ,
          className: "ConsoleList",
          onScroll: ZZ => {
            const fZ = ZZ.currentTarget,
              QZ = fZ.scrollTop < gZ.current;
            gZ.current = fZ.scrollTop, NZ.current = fZ.scrollHeight - fZ.scrollTop - fZ.clientHeight < 8 || NZ.current && !QZ
          },
          children: [(null !== (fZ = IZ.get(0)) && void 0 !== fZ ? fZ : []).map(CZ), QZ.runs.map((ZZ => {
            var fZ;
            return (0, iZ.jsxs)(aZ.Fragment, {
              children: [(0, iZ.jsx)("div", {
                className: JZ()("ConsoleRunDivider", {
                  ConsoleRunFailed: Ka(ZZ)
                }),
                children: GZ ? va(yZ, ZZ) : ua(yZ, ZZ)
              }), (null !== (fZ = IZ.get(ZZ.id)) && void 0 !== fZ ? fZ : []).map(CZ)]
            }, ZZ.id)
          }))]
        })
      })
    }

    function ha(ZZ) {
      let {
        store: fZ,
        codeBlock: QZ,
        run: sZ,
        goToLine: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, cZ.J)(), yZ = (0, ga.c)(fZ), [rZ, NZ] = (0, aZ.useState)("all"), gZ = 0 === yZ.entries.length && 0 === yZ.runs.length;
      return (0, iZ.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, iZ.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, iZ.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: pZ("codeEditorConsole:title")
          }), sZ && (0, iZ.jsx)(dQ.h, {
            tooltipInner: pZ(QZ ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, iZ.jsxs)(qZ.k, {
              className: "CodeEditorConsoleButton",
              onClick: sZ,
              children: [(0, iZ.jsx)(XZ.d, {
                name: "play"
              }), pZ("codeEditorConsole:run")]
            })
          }), (0, iZ.jsx)(dQ.h, {
            tooltipInner: pZ("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, iZ.jsx)(qZ.d, {
              className: "CodeEditorConsoleButton",
              ariaLabel: pZ("codeEditorConsole:clear"),
              onClick: () => {
                fZ.clear()
              },
              children: (0, iZ.jsx)(XZ.d, {
                name: "trash-can"
              })
            })
          })]
        }), (0, iZ.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, iZ.jsx)(Na.d, {
            options: [{
              value: "all",
              label: pZ("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: pZ("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: pZ("codeEditorConsole:filterLogs")
            }],
            value: rZ,
            onChange: NZ,
            ariaLabel: pZ("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), gZ && (0, iZ.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: pZ(sZ ? QZ ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !gZ && (0, iZ.jsx)(za, {
          state: yZ,
          filter: rZ,
          codeBlock: QZ,
          goToLine: GZ
        })]
      })
    }
    var oa = QZ(43138);

    function na(ZZ) {
      let {
        store: fZ,
        codeBlock: QZ,
        run: sZ,
        goToLine: GZ
      } = ZZ;
      const [pZ, yZ] = (0, Sf.r)(Sf.g), rZ = null !== fZ && pZ, NZ = (0, aZ.useCallback)((() => {
        yZ(!0), xf("console")
      }), [yZ]), gZ = (0, aZ.useCallback)((() => {
        yZ(!1)
      }), [yZ]), IZ = (0, aZ.useCallback)((() => {
        pZ ? gZ() : NZ()
      }), [pZ, gZ, NZ]);
      (0, aZ.useEffect)((() => {
        if (null !== fZ) return function(ZZ, fZ, QZ) {
          var aZ, sZ;
          if (!fZ) {
            let ZZ = 0;
            return oa.g.subscribeErrors((fZ => {
              let {
                mine: aZ,
                runId: sZ
              } = fZ;
              aZ && sZ !== ZZ && !(0, Xf.f)() && (ZZ = sZ, QZ())
            }))
          }
          let GZ = null !== (aZ = null === (sZ = ZZ.getState().runs.at(-1)) || void 0 === sZ ? void 0 : sZ.id) && void 0 !== aZ ? aZ : 0;
          return ZZ.subscribe((() => {
            const fZ = ZZ.getState().runs.at(-1);
            "failed" !== (null === fZ || void 0 === fZ ? void 0 : fZ.verdict) || fZ.id === GZ || (0, Xf.f)() || (GZ = fZ.id, QZ())
          }))
        }(fZ, QZ, NZ)
      }), [fZ, QZ, NZ]);
      const CZ = (0, aZ.useCallback)((ZZ => {
        let {
          path: fZ,
          line: QZ,
          column: aZ
        } = ZZ;
        GZ(fZ, QZ, void 0 === aZ ? void 0 : aZ - 1)
      }), [GZ]);
      return {
        shown: rZ,
        toggle: IZ,
        close: gZ,
        render: () => fZ && (0, iZ.jsx)(ha, {
          store: fZ,
          codeBlock: QZ,
          run: sZ,
          goToLine: CZ
        })
      }
    }
    var Ja = QZ(6058),
      ca = QZ(42790),
      ba = QZ(43156),
      Aa = QZ(43143),
      Wa = QZ(43152);

    function Sa(ZZ) {
      return ZZ.join(",")
    }
    const La = {
      entries: [],
      runs: [],
      activity: null
    };
    class ea {
      constructor() {
        this.state = La, this.nextRunId = 1, this.merger = new Aa.e, this.listeners = new Set, this.getState = () => this.state, this.subscribe = ZZ => (this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const ZZ = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((fZ => fZ === ZZ || (0, Ca.e)(fZ)))
          })
        }
      }
      startRun(ZZ) {
        this.merger.forgetRepeats();
        const fZ = {
            id: this.nextRunId++,
            startedAt: ZZ,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          QZ = [...this.state.runs, fZ],
          aZ = QZ.length > 50 ? QZ[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === aZ ? QZ : QZ.slice(1),
          entries: null === aZ ? this.state.entries : this.state.entries.filter((ZZ => ZZ.runId > aZ))
        }), fZ
      }
      settle(ZZ, fZ) {
        const QZ = this.state.runs.find((fZ => {
          let {
            id: QZ
          } = fZ;
          return QZ === ZZ
        }));
        QZ && (0, Ca.e)(QZ) && this.setState({
          ...this.state,
          runs: this.state.runs.map((ZZ => ZZ === QZ ? {
            ...ZZ,
            ...fZ
          } : ZZ))
        })
      }
      addLine(ZZ, fZ, QZ) {
        var aZ, sZ, GZ;
        const pZ = null === (aZ = fZ.codeBlock) || void 0 === aZ ? void 0 : aZ.line,
          yZ = void 0 === pZ ? fZ : {
            ...fZ,
            location: {
              path: ba.d,
              line: pZ
            }
          },
          rZ = null !== (sZ = null === (GZ = this.state.runs.at(-1)) || void 0 === GZ ? void 0 : GZ.id) && void 0 !== sZ ? sZ : 0,
          {
            entries: NZ,
            runs: gZ
          } = this.merger.add(this.state.entries, this.state.runs, yZ, ZZ, rZ, QZ);
        this.setState({
          ...this.state,
          entries: NZ,
          runs: gZ
        })
      }
      setState(ZZ) {
        this.state = ZZ;
        for (const fZ of this.listeners) fZ()
      }
    }
    const Ma = new class {
      constructor(ZZ) {
        this.deps = ZZ, this.blocks = new Map, this.leaveArmed = !1, ZZ.source.subscribeChat((ZZ => {
          this.addLine(ZZ)
        })), ZZ.source.subscribeRuns((ZZ => {
          this.settleRun(ZZ)
        }))
      }
      forBlock(ZZ) {
        return this.blockAt(ZZ)
      }
      startRun(ZZ) {
        const fZ = this.blockAt(ZZ),
          QZ = fZ.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          fZ.settle(QZ.id, {
            verdict: "notRun"
          })
        }), oa.d), QZ.id
      }
      blockAt(ZZ) {
        this.armLeave();
        const fZ = Sa(ZZ);
        let QZ = this.blocks.get(fZ);
        return QZ || (QZ = new ea, this.blocks.set(fZ, QZ)), QZ
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(ZZ) {
        var fZ;
        null === (fZ = this.blocks.get(Sa(ZZ.pos))) || void 0 === fZ || fZ.settle(ZZ.runId, {
          verdict: ZZ.verdict,
          ..."notRun" === ZZ.verdict && null !== ZZ.reason ? {
            reason: ZZ.reason
          } : {}
        })
      }
      addLine(ZZ) {
        let {
          content: fZ,
          worldCodeOutput: QZ
        } = ZZ;
        var aZ;
        null !== QZ && void 0 !== QZ && QZ.codeBlock && (null === (aZ = this.blocks.get(Sa(QZ.codeBlock.pos))) || void 0 === aZ || aZ.addLine((0, Ja.f)(fZ), QZ, this.deps.now()))
      }
    }({
      source: new Wa.b,
      onNextLeave: ca.d,
      now: Date.now,
      setTimeout: (ZZ, fZ) => {
        window.setTimeout(ZZ, fZ)
      }
    });

    function Xa(ZZ) {
      let {
        JC: fZ,
        setWorld: QZ,
        toggleWorld: aZ,
        aiShown: sZ,
        closeAi: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, cZ.J)(), yZ = sZ ? "ai" : "hidden" !== fZ ? "world" : "code", rZ = [{
        value: "code",
        label: pZ("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: pZ("codeEditorWorld:title")
      }];
      sZ && rZ.push({
        value: "ai",
        label: pZ("codeEditorWorld:aiPane")
      });
      return (0, iZ.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, iZ.jsx)(Na.d, {
          options: rZ,
          value: yZ,
          onChange: ZZ => {
            "world" !== ZZ ? (sZ && GZ(), QZ("hidden")) : "hidden" === fZ ? aZ() : GZ()
          },
          ariaLabel: pZ("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var da = QZ(1590),
      Ea = QZ(2960);

    function ta(ZZ) {
      let {
        forceOpen: fZ,
        children: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, cZ.J)(), [GZ, pZ] = (0, aZ.useState)(!1), yZ = GZ || fZ, rZ = (0, aZ.useRef)(null), NZ = (0, aZ.useRef)(null), gZ = (0, aZ.useCallback)((() => {
        pZ(!1)
      }), []);
      return (0, Ea.e)(rZ, gZ), hQ(GZ, gZ), (0, da.p)("popup", NZ, gZ, yZ), (0, iZ.jsxs)("div", {
        ref: rZ,
        className: "CodeEditorWindowsMenu",
        children: [(0, iZ.jsx)(dQ.h, {
          tooltipInner: sZ("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: yZ,
          children: (0, iZ.jsxs)(qZ.y, {
            className: "CodeEditorButton",
            ariaExpanded: yZ,
            onClick: () => {
              pZ(!GZ)
            },
            children: [sZ("codeEditorPanels:windows"), (0, iZ.jsx)(XZ.d, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), yZ && (0, iZ.jsx)(KZ.d, {
          level: 3,
          surface: "raised",
          ref: NZ,
          className: "CodeEditorWindowsList",
          children: QZ
        })]
      })
    }
    const ia = (0, aZ.forwardRef)((function(ZZ, fZ) {
      let {
        id: QZ,
        shown: aZ,
        toggle: sZ,
        className: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, cZ.J)();
      return (0, iZ.jsxs)("label", {
        ref: fZ,
        className: JZ()("CodeEditorWindowEntry", GZ),
        "data-pad-focusable": !0,
        children: [(0, iZ.jsx)(XZ.d, {
          name: tf[QZ]
        }), (0, iZ.jsx)("span", {
          className: "CodeEditorWindowName",
          children: pZ(Ef[QZ])
        }), (0, iZ.jsx)(bf.c, {
          checked: aZ,
          onChange: sZ
        })]
      })
    }));
    var Ha = QZ(39699),
      Pa = QZ(6903),
      Ua = QZ(1364),
      ka = QZ(1381),
      Va = QZ(39620),
      Da = QZ(39617);
    const Ya = {
        request: BQ.c,
        wanted: () => (0, ka.h)(Ua.f.stack())
      },
      Oa = {
        request: BQ.e,
        wanted: () => null !== Ua.f.topDialog()
      };
    var Fa = QZ(1888);

    function Ta() {
      return (0, Fa.k)({
        byPlayer: !0
      }), !0
    }

    function Ra(ZZ, fZ) {
      const QZ = (0, aZ.useRef)(fZ);
      QZ.current = fZ, (0, aZ.useEffect)((() => {
        if (!ZZ) return;
        const fZ = ZZ => {
          (0, zQ.k)(ZZ.target) && !(0, zQ.c)(ZZ) && (0, hZ.q)(ZZ.code) && (ZZ.stopPropagation(), ZZ.preventDefault(), function(ZZ) {
            const fZ = QZ => {
              QZ.code === ZZ && ("keyup" === QZ.type ? (window.removeEventListener("keydown", fZ, !0), window.removeEventListener("keyup", fZ, !0)) : QZ.repeat && QZ.stopPropagation())
            };
            window.addEventListener("keydown", fZ, !0), window.addEventListener("keyup", fZ, !0)
          }(ZZ.code), QZ.current())
        };
        window.addEventListener("keydown", fZ, !0);
        const aZ = (0, qQ.c)(Ta);
        return () => {
          window.removeEventListener("keydown", fZ, !0), aZ()
        }
      }), [ZZ])
    }
    var ma = QZ(43158),
      la = QZ(1937),
      xa = QZ(4565);
    const wa = (0, aZ.lazy)((() => Promise.all([QZ.e(363), QZ.e(360), QZ.e(362), QZ.e(359), QZ.e(119), QZ.e(361), QZ.e(140), QZ.e(168), QZ.e(358)]).then((() => QZ(55093))))),
      ja = (0, aZ.lazy)((() => Promise.all([QZ.e(114), QZ.e(116), QZ.e(117), QZ.e(115), QZ.e(365)]).then((() => QZ(55267))))),
      Ba = (0, aZ.lazy)((() => Promise.all([QZ.e(363), QZ.e(362), QZ.e(119), QZ.e(116), QZ.e(117), QZ.e(115), QZ.e(361), QZ.e(140), QZ.e(128)]).then((() => QZ(55274)))));

    function Zs(ZZ) {
      return yZ.gameBridge.query("worldCodeAiChunk", ZZ)
    }

    function fs() {
      return yZ.gameBridge.query("worldCodeAiGameState", null)
    }

    function Qs(ZZ) {
      const {
        gsUrl: fZ,
        gameNameWithVariation: QZ,
        lobbyName: aZ
      } = rf();
      return (0, CZ.postJsonWithMetricsCookiesAndJsonResponse)(`${fZ}/code/get-lobby-code`, IZ.Ab["get-lobby-code"].toBuffer({
        gameNameWithVariation: QZ,
        lobbyName: aZ,
        path: ZZ
      }), {
        retries: 1
      })
    }

    function as(ZZ) {
      void 0 !== ZZ && (0, la.reportAnalyticsClick)({
        id: "code_editor.open",
        value: ZZ
      })
    }
    let ss = !1;
    const Gs = [],
      ps = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      ys = (0, aZ.memo)((function(ZZ) {
        var fZ, QZ, nZ, tZ;
        let {
          show: kZ,
          onOpen: DZ,
          onClose: YZ,
          isLobbyCode: TZ
        } = ZZ;
        const RZ = (0, aZ.useRef)(""),
          [mZ, lZ] = (0, aZ.useState)(null),
          xZ = (0, aZ.useRef)(TZ),
          [Zf, ff] = (0, aZ.useState)({
            message: null,
            type: null
          }),
          [Qf, af] = (0, aZ.useState)(""),
          sf = Zf.message ? Zf : {
            message: Qf,
            type: "warning"
          },
          [Gf, yf] = (0, aZ.useState)(!0),
          [gf, If] = (0, Sf.r)(Sf.k),
          [Cf, Kf] = (0, Sf.r)(Sf.e),
          [vf, of] = (0, aZ.useState)(!1),
          [nf, Jf] = (0, aZ.useState)(!1),
          bf = (0, aZ.useRef)(null),
          Af = (0, aZ.useRef)(!1);
        (0, aZ.useEffect)((() => {
          var ZZ;
          nf && Af.current && (Af.current = !1, null === (ZZ = bf.current) || void 0 === ZZ || ZZ.focus())
        }), [nf]);
        const Wf = (0, Ha.e)(),
          Lf = (0, aZ.useRef)(null),
          ef = (0, aZ.useRef)(null);
        (0, aZ.useEffect)((() => {
          kZ && (Lf.current = null)
        }), [kZ]);
        const {
          worldPanelHud: Mf
        } = (0, mQ.p)(["worldPanelHud"]), Ef = (0, Ua.n)(ka.x), tf = (0, Ua.n)(ka.e), Hf = (0, Ua.n)(ka.l), Pf = (0, Ua.n)(xa.o), Uf = (0, Ua.n)(xa.l), kf = ZZ => {
          !kZ || "report" === ZZ && TZ || (TZ || (Lf.current = ZZ), uQ.current = !0)
        };
        (0, pZ.i)("OpenReportMenu", (() => {
          kf("report")
        })), (0, pZ.i)("OpenStoreFromCodeEditor", (() => {
          kf("store")
        })), (0, aZ.useEffect)((() => {
          const ZZ = Lf.current;
          null === ZZ || "report" === ZZ && ("makeReport" === Ef || "makeDiscordReport" === Ef) || "store" === ZZ && tf || (Lf.current = null, Hf ? GZ.l.jI("EditCodeBlock", {
            pos: mZ,
            canChangePos: xZ.current
          }) : (0, tQ.D)())
        }), [Ef, tf, Hf, mZ]);
        const Vf = (0, aZ.useRef)(!1);
        (0, aZ.useEffect)((() => {
          TZ && (Pf ? kZ ? Vf.current && (Vf.current = !1, ef.current = sa.current, GZ.l.jI("EditLobbyCode", {
            pos: mZ
          })) : Vf.current = !0 : Vf.current && (Vf.current = !1, (0, tQ.D)()))
        }), [Pf, kZ, TZ, mZ]), (0, aZ.useEffect)((() => {
          if (kZ) return () => {
            ef.current = null
          }
        }), [kZ]);
        const [Df, Yf] = function() {
          const [ZZ, fZ] = (0, aZ.useState)(ss);
          return (0, pZ.i)("CodeEditorAiHelperShown", (ZZ => {
            fZ(ZZ)
          })), [ZZ, (0, aZ.useCallback)((ZZ => {
            ss = ZZ, GZ.l.jI("CodeEditorAiHelperShown", ZZ)
          }), [])]
        }(), [Of, Ff] = (0, aZ.useState)(null), [Tf, Rf] = (0, aZ.useState)([]), [mf, lf] = (0, aZ.useState)(0), [wf, jf] = (0, aZ.useState)(0), [Bf, ZQ] = (0, aZ.useState)(""), fQ = (0, aZ.useRef)(null), [QQ, aQ] = (0, aZ.useState)(TZ ? ma.i : null), sQ = TZ || null !== mZ, GQ = (0, uZ.i)("canEditCode"), pQ = (0, uZ.i)("canUseDevCreativeItems"), yQ = (0, EQ.g)("welcome"), rQ = (0, EQ.g)("docsOverview"), NQ = rQ ? "docsOverview" : "welcome", gQ = null !== rQ && void 0 !== rQ ? rQ : yQ, IQ = !!GQ && ("docsButton" === gQ || "hideDocsButton" === gQ), CQ = (0, EQ.g)("aiHelperOverview"), KQ = CQ ? "aiHelperOverview" : "welcome", vQ = null !== CQ && void 0 !== CQ ? CQ : yQ, uQ = (0, aZ.useRef)(!1), zQ = (0, aZ.useRef)(!1), hQ = (0, aZ.useRef)(null), [oQ, nQ] = (0, aZ.useState)(""), [JQ, cQ] = (0, aZ.useState)(!1), [WQ, SQ] = (0, aZ.useState)(null), LQ = (0, gZ.i)("connectedGame"), eQ = TZ && GQ && "classic" === LQ.gameNameWithVariation && !(0, bZ.F)(LQ.lobbyName), [MQ, HQ] = (0, aZ.useState)(null), [PQ, UQ] = (0, aZ.useState)({
          [AZ.f]: ""
        }), [kQ, DQ] = (0, aZ.useState)(void 0), YQ = `${LQ.gameNameWithVariation}/${LQ.lobbyName}`;
        (0, aZ.useEffect)((() => {
          DQ(void 0)
        }), [YQ]);
        const [OQ, FQ] = (0, aZ.useState)({
          assets: {},
          revision: 0
        }), TQ = (0, aZ.useRef)(OQ), lQ = (0, aZ.useCallback)((ZZ => {
          var fZ;
          ZZ.revision < TQ.current.revision || (TQ.current = ZZ, FQ(ZZ), af(ZZ.startupError ? `Schematics could not load: ${ZZ.startupError}` : ""), null === (fZ = za.current) || void 0 === fZ || fZ.onLobbyFilesChanged({
            ...ga.current,
            ...(0, VZ.j)(ZZ.assets)
          }))
        }), []), [xQ, wQ] = (0, aZ.useState)(AZ.f), [jQ, BQ] = (0, aZ.useState)(null), [Za, fa] = (0, aZ.useState)(null), Qa = (0, aZ.useRef)(!1), aa = (0, aZ.useRef)(null), sa = (0, aZ.useRef)(xQ);
        sa.current = xQ;
        const Ga = (0, aZ.useRef)(jQ);
        Ga.current = jQ;
        const pa = jQ ? null : WQ,
          ya = pa && !pa.engineLocked ? pa.worldCodeEngine : null,
          Na = (0, aZ.useRef)(Za);
        Na.current = Za;
        const ga = (0, aZ.useRef)(PQ);
        ga.current = PQ;
        const Ia = (0, aZ.useRef)(null),
          Ca = (0, aZ.useRef)(null),
          [Ka, va] = (0, aZ.useState)(!1),
          ua = (0, jZ.i)(),
          qa = (0, aZ.useRef)([]),
          za = (0, aZ.useRef)(null),
          ha = (0, aZ.useRef)(null),
          Ja = (0, aZ.useRef)(null);

        function ca(ZZ) {
          ff(ZZ), clearTimeout(hQ.current), hQ.current = setTimeout((() => {
            ff({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const Aa = (0, aZ.useCallback)((function() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Qa.current && aa.current && (yZ.gameBridge.send("sendCodeCollab", {
              kf: WZ.c.Leave,
              Vf: (0, WZ.y)(aa.current),
              Mg: !!ZZ || null
            }), Qa.current = !1, aa.current = null), HQ(null)
          }), []),
          Wa = (0, aZ.useCallback)((ZZ => {
            const fZ = {
              kind: "lobby",
              path: ZZ
            };
            aa.current = fZ, wQ(ZZ), RZ.current = "", yZ.gameBridge.send("sendCodeCollab", {
              kf: WZ.c.Join,
              Vf: (0, WZ.y)(fZ)
            }), Qa.current = !0
          }), []),
          Sa = (0, aZ.useCallback)((ZZ => {
            var fZ;
            const QZ = null === (fZ = ha.current) || void 0 === fZ ? void 0 : fZ.collabState;
            return QZ && "lobby" === QZ.docKey.kind && QZ.docKey.path === ZZ && sa.current === ZZ ? Promise.resolve({
              doc: QZ.doc,
              version: QZ.version,
              clientID: QZ.clientID,
              docKey: QZ.docKey,
              httpConfig: QZ.httpConfig
            }) : new Promise(((fZ, QZ) => {
              const aZ = setTimeout((() => {
                  qa.current = qa.current.filter((ZZ => ZZ !== sZ)), QZ(new Error(`Timed out joining ${ZZ}`))
                }), 15e3),
                sZ = QZ => {
                  "lobby" === QZ.docKey.kind && QZ.docKey.path === ZZ && (clearTimeout(aZ), qa.current = qa.current.filter((ZZ => ZZ !== sZ)), fZ(QZ))
                };
              qa.current.push(sZ), sa.current !== ZZ ? (Aa(!0), Wa(ZZ)) : Qa.current || Wa(ZZ)
            }))
          }), [Wa, Aa]),
          La = (0, aZ.useCallback)((async function(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const aZ = Date.now();
            let sZ = ZZ in ga.current;
            for (; sZ !== fZ;) {
              if (Date.now() - aZ > QZ) throw new Error(`Timed out waiting for lobby path ${ZZ} present=${fZ}`);
              await (0, BZ.N)(50), sZ = ZZ in ga.current
            }
          }), []),
          ea = (0, aZ.useCallback)((ZZ => {
            const fZ = ga.current,
              QZ = AZ.f in fZ && AZ.h in fZ;
            if (!(0, SZ.h)(ZZ) || QZ) {
              if (sa.current === ZZ) {
                var aZ;
                const sZ = QZ && (0, SZ.h)(ZZ) ? ZZ === AZ.f ? AZ.h : AZ.f : null !== (aZ = (0, SZ.c)(fZ)) && void 0 !== aZ ? aZ : AZ.f;
                Ca.current = {
                  fromPath: ZZ,
                  toPath: sZ
                }, wQ(sZ)
              }
              yZ.gameBridge.send("sendCodeCollab", {
                kf: WZ.c.DeleteFile,
                Vf: (0, WZ.y)({
                  kind: "lobby",
                  path: sa.current
                }),
                Xg: ZZ
              })
            }
          }), []),
          da = (0, aZ.useCallback)((ZZ => {
            ef.current = null, BQ(null), fa(null), !TZ || ZZ === sa.current && Qa.current || (Aa(!0), Wa(ZZ))
          }), [TZ, Aa, Wa]),
          Ea = (0, aZ.useCallback)(((ZZ, fZ) => {
            const QZ = UZ.e[ZZ],
              aZ = QZ && fZ in QZ.files ? fZ : "index.ts";
            if (ZZ !== Ga.current || aZ !== Na.current) {
              var sZ;
              if (ZZ !== Ga.current) null === (sZ = za.current) || void 0 === sZ || sZ.stopContinuousSync(), Aa(!0);
              BQ(ZZ), fa(aZ)
            }
          }), [Aa]),
          Fa = (0, aZ.useCallback)((ZZ => {
            var fZ;
            const QZ = sa.current,
              aZ = ga.current[QZ],
              sZ = Qa.current && !Ga.current && QZ in ZZ && void 0 !== aZ ? {
                ...ZZ,
                [QZ]: aZ
              } : ZZ;
            UQ(sZ);
            const GZ = Ia.current;
            if (GZ && GZ in ZZ) Ia.current = null, GZ !== sa.current && da(GZ);
            else if (!(sa.current in ZZ) && Qa.current && !Ga.current) {
              var pZ;
              da(null !== (pZ = (0, SZ.c)(ZZ)) && void 0 !== pZ ? pZ : AZ.f)
            }
            null === (fZ = za.current) || void 0 === fZ || fZ.onLobbyFilesChanged({
              ...sZ,
              ...(0, VZ.j)(TQ.current.assets)
            })
          }), [da]),
          la = (0, aZ.useCallback)((() => Qs(sa.current).then((async ZZ => {
            if (!Qa.current || !ZZ.files) return null;
            Fa(ZZ.files);
            const fZ = await Nf({
              action: "state"
            });
            return lQ(fZ), {
              ...ZZ.files,
              ...(0, VZ.j)(fZ.assets)
            }
          })).catch((ZZ => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", ZZ), ca({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [Fa, lQ]),
          ys = () => {
            YZ()
          },
          rs = kZ && Uf;
        Ra(rs, ys), (0, aZ.useEffect)((() => {
          if (af(""), !kZ || !TZ) return;
          let ZZ = !1;
          return TQ.current = {
            assets: {},
            revision: 0
          }, FQ(TQ.current), Nf({
            action: "state"
          }).then((fZ => {
            ZZ || lQ(fZ)
          })).catch((fZ => {
            console.error("Could not load project schematics", fZ), ZZ || af("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            ZZ = !0
          }
        }), [kZ, TZ, lQ]);
        const Ns = (0, aZ.useCallback)((function() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            aa.current && ("lobby" === aa.current.kind && oa.g.startRun(), yZ.gameBridge.send("sendCodeCollab", {
              kf: WZ.c.Submit,
              Vf: (0, WZ.y)(aa.current),
              ...ZZ ? {
                Ff: "keepOpen"
              } : {}
            }))
          }), []),
          gs = function() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === yQ && ((0, tQ.g)("exportButton"), uQ.current = !0), (0, rZ.i)(ZZ), zQ.current = !0, ys()
          },
          Is = (0, aZ.useCallback)((() => {
            if (!aa.current || "lobby" !== aa.current.kind) return;
            const ZZ = oQ.trim();
            (0, LZ.w)(ZZ) ? (yZ.gameBridge.send("sendCodeCollab", {
              kf: WZ.c.ReloadAsVariation,
              Vf: (0, WZ.y)(aa.current),
              Ff: ZZ
            }), cQ(!1)) : ca({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [oQ]),
          Cs = (0, aZ.useCallback)((ZZ => {
            yZ.gameBridge.send("sendCodeCollab", {
              kf: WZ.c.SetEngine,
              Vf: (0, WZ.y)({
                kind: "lobby",
                path: sa.current
              }),
              Ff: ZZ
            })
          }), []),
          Ks = (0, aZ.useCallback)((ZZ => {
            if (!Ga.current && GQ && (xZ.current || TZ)) {
              if (TZ) {
                var fZ;
                const QZ = (0, SZ.l)(ga.current, sa.current),
                  aZ = (0, eZ.q)(ZZ, QZ);
                return RZ.current = aZ, UQ((ZZ => ({
                  ...ZZ,
                  [sa.current]: aZ
                }))), void(null === (fZ = za.current) || void 0 === fZ || fZ.onDocTextChanged(sa.current, aZ))
              }
              RZ.current = ZZ, ZQ(ZZ)
            }
          }), [GQ, TZ]);
        (0, pZ.i)("EditLobbyCode", (ZZ => {
          var fZ;
          let {
            pos: QZ,
            source: aZ
          } = ZZ;
          zZ.featureFlags.canSeePlayerWrittenText && TZ && (Aa(), lZ(QZ), RZ.current = "", UQ({
            [AZ.f]: ""
          }), SQ(null), wQ(AZ.f), BQ(null), fa(null), Ia.current = null, Ca.current = null, null === (fZ = za.current) || void 0 === fZ || fZ.stopContinuousSync(), (0, xa.o)(Ua.f.stack()) || DZ(), as(aZ), Wa(AZ.f))
        })), (0, pZ.i)("EditCodeBlock", (ZZ => {
          let {
            pos: fZ,
            canChangePos: QZ,
            source: aZ
          } = ZZ;
          if (zZ.featureFlags.canSeePlayerWrittenText && !TZ)
            if (Aa(), null !== fZ && (fZ = [...fZ]), lZ(fZ), xZ.current = QZ, null !== fZ) {
              var sZ;
              RZ.current = "", ZQ(""), DZ(), "codeEditor" === (null === (sZ = Ua.f.topDialog()) || void 0 === sZ ? void 0 : sZ.menu) && as(aZ);
              const ZZ = {
                  kind: "codeBlock",
                  pos: fZ
                },
                GZ = (0, WZ.y)(ZZ);
              fQ.current !== GZ && (fQ.current = GZ, Rf([]), jf(mf)), aQ((0, ma.e)(GZ, [fZ[0], fZ[1], fZ[2]], !!QZ)), aa.current = ZZ, yZ.gameBridge.send("sendCodeCollab", {
                kf: WZ.c.Join,
                Vf: (0, WZ.y)(ZZ)
              }), Qa.current = !0
            } else kZ && YZ()
        })), (0, pZ.i)("codeCollabRejoin", (ZZ => {
          const fZ = aa.current ? (0, WZ.y)(aa.current) : null;
          fZ && ZZ.docKey === fZ && (RZ.current = ZZ.doc, TZ || ZQ(ZZ.doc), HQ((fZ => fZ ? {
            ...fZ,
            doc: ZZ.doc,
            version: ZZ.version,
            clientID: (0, PZ.d)()
          } : fZ)))
        })), (0, pZ.i)("codeCollab", (ZZ => {
          var fZ;
          const QZ = aa.current ? (0, WZ.y)(aa.current) : null;
          if (ZZ.type === WZ.f.LobbyFilesChanged && TZ) {
            if ("string" !== typeof ZZ.files) return void la();
            try {
              Fa(JSON.parse(ZZ.files))
            } catch (rZ) {
              console.error("[CodeCollab] Failed to parse lobby files", rZ), la()
            }
            return
          }
          if (ZZ.type === WZ.f.EngineSettings && TZ) return void SQ(qf(ZZ.engineSettings));
          const aZ = ZZ.type === WZ.f.Joined ? (0, WZ.k)(ZZ.docKey) : null,
            sZ = TZ && "lobby" === (null === (fZ = aa.current) || void 0 === fZ ? void 0 : fZ.kind) && (0, SZ.h)(aa.current.path) && "lobby" === (null === aZ || void 0 === aZ ? void 0 : aZ.kind) && (0, SZ.h)(aZ.path);
          if (!QZ || ZZ.docKey === QZ || sZ)
            if (ZZ.type !== WZ.f.ForceClose) {
              if (kZ)
                if (ZZ.type === WZ.f.Joined) {
                  var pZ;
                  const NZ = JSON.parse(ZZ.peers),
                    gZ = ZZ.existingCursors ? JSON.parse(ZZ.existingCursors) : [],
                    KZ = (0, PZ.d)(),
                    vZ = rf(),
                    {
                      gsUrl: uZ,
                      gameNameWithVariation: qZ,
                      lobbyName: zZ
                    } = vZ,
                    hZ = null !== (pZ = (0, WZ.k)(ZZ.docKey)) && void 0 !== pZ ? pZ : aa.current;
                  hZ && (aa.current = hZ, "lobby" === hZ.kind && (wQ(hZ.path), sa.current = hZ.path));
                  const oZ = hZ || (TZ ? {
                    kind: "lobby",
                    path: sa.current
                  } : {
                    kind: "codeBlock",
                    pos: mZ
                  });

                  function nZ(fZ) {
                    var QZ, aZ;
                    if (fZ.schematicId && DQ(fZ.schematicId), !Qa.current) return;
                    const sZ = null !== (QZ = fZ.code) && void 0 !== QZ ? QZ : "",
                      GZ = null !== (aZ = fZ.collabVersion) && void 0 !== aZ ? aZ : 0;
                    RZ.current = sZ, TZ || ZQ(sZ), TZ && fZ.files ? UQ(fZ.files) : TZ && UQ((ZZ => ({
                      ...ZZ,
                      [sa.current]: sZ
                    })));
                    const pZ = {
                      doc: sZ,
                      version: GZ,
                      clientID: KZ,
                      docKey: oZ,
                      peers: NZ,
                      editorCount: ZZ.editorCount,
                      existingCursors: gZ,
                      httpConfig: vZ
                    };
                    if (HQ(pZ), "lobby" === oZ.kind) {
                      var yZ;
                      const ZZ = {
                        doc: sZ,
                        version: GZ,
                        clientID: KZ,
                        docKey: oZ,
                        httpConfig: vZ
                      };
                      for (const fZ of [...qa.current]) fZ(ZZ);
                      null === (yZ = za.current) || void 0 === yZ || yZ.startWhenReady()
                    }
                    fZ.canSeeCode ? (clearTimeout(hQ.current), ff({
                      message: null,
                      type: null
                    })) : function(ZZ) {
                      clearTimeout(hQ.current), ff(ZZ)
                    }(ps);
                    const rZ = ef.current;
                    ef.current = null, TZ && rZ && fZ.files && rZ in fZ.files && rZ !== sa.current && da(rZ)
                  }
                  TZ ? Qs(sa.current).then(nZ).catch((ZZ => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", ZZ), Aa()
                  })) : (0, CZ.postJsonWithMetricsCookiesAndJsonResponse)(`${uZ}/code/get-code-block`, IZ.Ab["get-code-block"].toBuffer({
                    gameNameWithVariation: qZ,
                    lobbyName: zZ,
                    pos: mZ
                  }), {
                    retries: 1
                  }).then(nZ).catch((ZZ => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", ZZ), Aa()
                  }))
                } else if (ZZ.type === WZ.f.Presence) {
                if (!QZ) return;
                const JZ = JSON.parse(ZZ.peers);
                HQ((fZ => fZ ? {
                  ...fZ,
                  peers: JZ,
                  editorCount: ZZ.editorCount
                } : fZ))
              }
            } else {
              var yZ;
              if (!QZ) return;
              kZ && TZ && "keptOpen" === ZZ.updates && GZ.l.jI("CodeEditorKeepEdits");
              const cZ = aa.current;
              Qa.current = !1, aa.current = null, HQ(null);
              if (!TZ || "close" === ZZ.updates) return (0, Pa.l)(), void(kZ && YZ());
              if (!kZ) return;
              const bZ = ga.current,
                LZ = Ca.current;
              Ca.current = null;
              const eZ = "lobby" === (null === cZ || void 0 === cZ ? void 0 : cZ.kind) && cZ.path === (null === LZ || void 0 === LZ ? void 0 : LZ.fromPath),
                MZ = LZ && (eZ || LZ.toPath in bZ || (0, SZ.h)(LZ.toPath)) ? LZ.toPath : sa.current in bZ ? sa.current : null !== (yZ = (0, SZ.c)(bZ)) && void 0 !== yZ ? yZ : AZ.f;
              Wa(MZ)
            }
        })), (0, pZ.i)("WorldLinkedSchematic", (ZZ => {
          DQ(ZZ)
        })), (0, pZ.i)("refetchCode", (() => {
          zZ.featureFlags.canSeePlayerWrittenText && kZ && Qa.current && (GQ || (Aa(), TZ ? GZ.l.jI("EditLobbyCode", {
            pos: mZ
          }) : GZ.l.jI("EditCodeBlock", {
            pos: mZ,
            canChangePos: xZ.current
          })))
        }));
        const vs = (0, aZ.useCallback)((() => {
            kZ && (of(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [kZ]),
          us = (0, aZ.useCallback)((() => {
            of(!1)
          }), []);
        (0, aZ.useEffect)((() => {
          kZ && GQ && ("docsButton" === gQ && vf ? (0, tQ.g)("docsButton") : gQ && tQ.k.includes(gQ) && !vf && (of(!0), Yf(!1)))
        }), [kZ, GQ, gQ, vf, Yf]);
        const qs = (0, aZ.useCallback)((() => {
          Yf(!1)
        }), [Yf]);
        (0, aZ.useEffect)((() => {
          kZ && GQ && sQ && ("aiHelperButton" === vQ && Df ? (0, tQ.g)("aiHelperButton") : vQ && tQ.c.includes(vQ) && !Df && (Yf(!0), of(!1)))
        }), [kZ, GQ, sQ, vQ, Df, Yf]), (0, aZ.useEffect)((() => {
          if (!rs || !GQ) return;
          const ZZ = TZ ? "worldCode" : "codeBlock";
          return (0, tQ.G)(ZZ, !0), () => {
            (0, tQ.G)(ZZ, !1)
          }
        }), [rs, GQ, TZ]), (0, aZ.useEffect)((() => {
          if (kZ) return () => {
            uQ.current ? uQ.current = !1 : (0, tQ.D)()
          }
        }), [kZ]), (0, aZ.useEffect)((() => {
          (0, tQ.J)("exportButton", !!pQ)
        }), [pQ]);
        const {
          t: zs
        } = (0, cZ.J)(), hs = !Df && mf > wf, os = hs ? qZ.M : qZ.y, ns = (0, aZ.useCallback)(((ZZ, fZ, QZ) => {
          GZ.l.jI("CodeEditorGoToLine", {
            path: ZZ,
            line: fZ,
            column: QZ
          }), TZ && da(ZZ)
        }), [TZ, da]), cs = (0, aZ.useMemo)((() => TZ ? oa.g : mZ && Ma.forBlock(mZ)), [TZ, mZ]), bs = (0, aZ.useCallback)((() => {
          const ZZ = aa.current;
          "codeBlock" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) ? GZ.l.jI("codeCollabRun", {
            docKey: (0, WZ.y)(ZZ),
            runId: Ma.startRun(ZZ.pos)
          }): Ns(!0)
        }), [Ns]), As = !!GQ && (TZ || !!xZ.current), Ws = na({
          store: cs,
          codeBlock: !TZ,
          run: As ? bs : null,
          goToLine: ns
        }), Ss = (0, aZ.useCallback)((ZZ => {
          Ja.current = ZZ
        }), []), Ls = function(ZZ, fZ) {
          const [QZ, sZ] = (0, aZ.useState)(null);
          return (0, aZ.useEffect)((() => {
            if (!fZ) return void sZ(null);
            let QZ = !1;
            return wZ(ZZ).then((ZZ => {
              QZ || sZ(ZZ)
            }), (ZZ => {
              console.error("[CodeEditor] could not collect the imported plugins", ZZ), QZ || sZ(null)
            })), () => {
              QZ = !0
            }
          }), [ZZ, fZ]), QZ
        }(PQ, kZ);
        (0, aZ.useEffect)((() => {
          Ls && jQ && !Ls.includes(jQ) && (BQ(null), fa(null), TZ && !Qa.current && Wa(sa.current))
        }), [jQ, Ls, TZ, Wa]), ha.current = {
          collabState: MQ,
          ensureJoinedPath: Sa,
          waitForLobbyPath: La,
          pullLobbyFiles: la,
          t: zs,
          canEditCode: !!GQ
        }, za.current || (za.current = new pf({
          getLobbyFiles: () => ({
            ...ga.current,
            ...(0, VZ.j)(TQ.current.assets)
          }),
          deleteSchematic: async ZZ => {
            const fZ = await Nf({
              action: "remove",
              path: ZZ,
              expectedRevision: TQ.current.revision
            });
            lQ(fZ)
          },
          getActivePath: () => sa.current,
          getCollabSnapshot: () => {
            var ZZ;
            if (Ga.current) return null;
            const fZ = null === (ZZ = ha.current) || void 0 === ZZ ? void 0 : ZZ.collabState;
            return fZ ? {
              doc: fZ.doc,
              version: fZ.version,
              clientID: fZ.clientID,
              docKey: fZ.docKey,
              httpConfig: fZ.httpConfig
            } : null
          },
          replaceActiveDoc: (ZZ, fZ) => {
            var QZ, aZ;
            return null !== (QZ = null === (aZ = Ja.current) || void 0 === aZ ? void 0 : aZ.call(Ja, ZZ, fZ)) && void 0 !== QZ && QZ
          },
          ensureJoined: ZZ => ha.current.ensureJoinedPath(ZZ),
          createFile: (ZZ, fZ) => {
            !1 !== (null === fZ || void 0 === fZ ? void 0 : fZ.focus) && (Ia.current = ZZ), yZ.gameBridge.send("sendCodeCollab", {
              kf: WZ.c.CreateFile,
              Vf: (0, WZ.y)({
                kind: "lobby",
                path: sa.current
              }),
              Xg: ZZ
            })
          },
          renameFile: (ZZ, fZ) => {
            const QZ = (0, WZ.y)({
              kind: "lobby",
              path: sa.current
            });
            sa.current === ZZ && (Ca.current = {
              fromPath: ZZ,
              toPath: fZ
            }, wQ(fZ)), yZ.gameBridge.send("sendCodeCollab", {
              kf: WZ.c.RenameFile,
              Vf: QZ,
              Xg: ZZ,
              dg: fZ
            })
          },
          deleteFile: ZZ => {
            ea(ZZ)
          },
          waitForLobbyPath: (ZZ, fZ, QZ) => ha.current.waitForLobbyPath(ZZ, fZ, QZ),
          pullLobbyFiles: () => ha.current.pullLobbyFiles(),
          setMessage: (ZZ, fZ) => {
            ca({
              message: ZZ,
              type: fZ
            })
          },
          onUnlinked: () => {
            va(!1)
          },
          t: ZZ => ha.current.t(ZZ),
          canEditCode: () => ha.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: ZZ,
              lobbyName: fZ
            } = yZ.gameBridge.latest("connectedGame");
            return (0, jZ.d)(ZZ, fZ)
          }
        }));
        const es = (0, aZ.useCallback)((async ZZ => {
            const fZ = za.current;
            if (!fZ) return !1;
            try {
              return await fZ.writeLobbyFiles(ZZ)
            } catch (QZ) {
              return console.error("World Code AI: couldn't write the change", QZ), !1
            }
          }), []),
          Ms = (0, aZ.useCallback)((async ZZ => {
            var fZ, QZ;
            const aZ = null === (fZ = ZZ.find((ZZ => ZZ.path === ba.d))) || void 0 === fZ ? void 0 : fZ.text,
              sZ = aa.current;
            return void 0 !== aZ && "codeBlock" === (null === sZ || void 0 === sZ ? void 0 : sZ.kind) && (!(null === (QZ = Ja.current) || void 0 === QZ || !QZ.call(Ja, (0, WZ.y)(sZ), aZ)) && (RZ.current = aZ, ZQ(aZ), !0))
          }), []),
          Xs = (0, aZ.useCallback)((async () => {
            try {
              var ZZ, fZ;
              const QZ = await Qs(AZ.f);
              return !1 === QZ.canSeeCode ? null : null !== (ZZ = QZ.files) && void 0 !== ZZ ? ZZ : {
                [AZ.f]: null !== (fZ = QZ.code) && void 0 !== fZ ? fZ : ""
              }
            } catch (QZ) {
              return console.error("World Code AI: couldn't read World Code for a code block", QZ), null
            }
          }), []),
          ds = (0, aZ.useMemo)((() => ({
            [ba.d]: Bf
          })), [Bf]),
          Es = (0, aZ.useCallback)(((ZZ, fZ) => {
            GZ.l.jI("CodeEditorGoToLine", {
              path: ba.d,
              line: fZ
            })
          }), []);
        (0, aZ.useEffect)((() => {
          Df && kZ && jf(mf)
        }), [Df, kZ, mf]);
        const ts = (0, aZ.useCallback)((() => {
            var ZZ, fZ;
            Ns();
            const QZ = (0, zZ.isTouchscreen)() ? "open World Code again" : `press ${null!==(ZZ=null===(fZ=hZ.s.OpenCodeEditor)||void 0===fZ?void 0:fZ[0])&&void 0!==ZZ?ZZ:"F8"}`,
              aZ = TZ ? `\ud83e\udd16 Try out your change, then ${QZ} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            GZ.l.jI("chat", {
              content: [{
                str: aZ,
                style: {
                  color: MZ.t.cyanUiText
                }
              }]
            })
          }), [Ns, TZ]),
          Hs = (0, aZ.useCallback)((ZZ => {
            const fZ = mZ,
              QZ = xZ.current;
            TZ || !fZ || yZ.gameBridge.lookup("codeBlockClickable", fZ) ? (0, Pa.o)(ZZ, {
              submit: () => {
                Ns(), GZ.l.jI("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: MZ.t.cyanUiText
                    }
                  }]
                }), !TZ && fZ && setTimeout((() => {
                  yZ.gameBridge.send("clickCodeBlock", fZ)
                }), 1e3)
              },
              reopen: () => {
                (0, qQ.o)() || (TZ ? GZ.l.jI("EditLobbyCode", {
                  pos: fZ
                }) : GZ.l.jI("EditCodeBlock", {
                  pos: fZ,
                  canChangePos: QZ
                }))
              }
            }) : ts()
          }), [Ns, TZ, mZ, ts]),
          Ps = (0, aZ.useCallback)((() => {
            Yf(!1)
          }), [Yf]),
          Us = (0, aZ.useRef)(ys);
        Us.current = ys;
        const ks = (0, aZ.useCallback)((function(ZZ) {
            let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            GZ.l.jI("WorldCodeAiDraft", {
              text: ZZ,
              send: fZ
            }), GZ.l.jI("EditLobbyCode", {
              pos: mZ
            })
          }), [mZ]),
          Vs = (0, aZ.useCallback)((ZZ => {
            ZZ.codeBlock && !TZ && Us.current(), ZZ.codeBlock ? GZ.l.jI("EditCodeBlock", {
              pos: [...ZZ.pos],
              canChangePos: ZZ.canChangePos
            }) : GZ.l.jI("EditLobbyCode", {
              pos: mZ
            })
          }), [mZ, TZ]);
        (0, pZ.i)("WorldCodeAiDraft", (ZZ => {
          TZ && (Ff(ZZ), Yf(!0))
        }));
        const Ds = !!GQ && !!gQ && tQ.k.includes(gQ),
          Ys = !!GQ && !!vQ && tQ.c.includes(vQ);
        (0, aZ.useEffect)((() => {
          kZ && Df && sQ && !Ds && of(!1)
        }), [kZ, Df, sQ, Ds]);
        const Os = (0, aZ.useCallback)((() => {
            Yf(!1), of(!1)
          }), [Yf]),
          {
            JC: Fs,
            setWorld: Ts,
            toggleWorld: Rs
          } = function(ZZ) {
            let {
              showAi: fZ,
              showDocs: QZ,
              showChat: sZ,
              showConsole: GZ,
              hideOtherRightPanels: pZ
            } = ZZ;
            const [yZ, rZ] = (0, aZ.useState)("hidden"), NZ = (0, aZ.useRef)(null), gZ = (0, aZ.useCallback)((() => {
              NZ.current = null, rZ((ZZ => "hidden" === ZZ ? ZZ : (0, Xf.f)() ? "hidden" : "shown"))
            }), []);
            (0, aZ.useEffect)((() => {
              (fZ || QZ) && gZ()
            }), [fZ, QZ, gZ]), (0, aZ.useEffect)((() => {
              sZ && gZ()
            }), [sZ, gZ]), (0, aZ.useEffect)((() => {
              GZ && gZ()
            }), [GZ, gZ]);
            const IZ = "hidden" !== yZ && (0, Xf.f)();
            (0, aZ.useLayoutEffect)((() => {
              if (IZ) {
                const ZZ = document.activeElement;
                ZZ instanceof HTMLElement && ZZ.closest(".cm-content") && (NZ.current = ZZ, ZZ.blur())
              } else {
                var ZZ;
                null === (ZZ = NZ.current) || void 0 === ZZ || ZZ.focus(), NZ.current = null
              }
            }), [IZ]);
            const CZ = (0, aZ.useCallback)((() => {
              "hidden" === yZ ? (rZ("shown"), (0, Xf.f)() && pZ()) : rZ("hidden")
            }), [yZ, pZ]);
            return {
              JC: yZ,
              setWorld: rZ,
              toggleWorld: CZ
            }
          }({
            showAi: Df,
            showDocs: vf,
            showChat: nf,
            showConsole: Ws.shown,
            hideOtherRightPanels: Os
          }),
          ms = (0, aZ.useCallback)((() => {
            Ts("hidden")
          }), [Ts]),
          ls = (0, aZ.useCallback)((() => {
            Jf(!1)
          }), []),
          xs = Df && null !== QQ && sQ,
          ws = (0, aZ.useCallback)((() => {
            Ff(null)
          }), []),
          [Bs, ZG] = (0, aZ.useState)(null);
        (0, pZ.i)("WorldCodeAiSelection", (ZZ => {
          kZ && (ZG(ZZ), Yf(!0), of(!1))
        }));
        const fG = (0, aZ.useCallback)((() => {
          ZG(null)
        }), []);
        (0, aZ.useEffect)((() => oa.g.subscribeErrors((ZZ => {
          let {
            text: fZ
          } = ZZ;
          (TZ || null !== fQ.current) && (Rf((ZZ => [...ZZ, fZ].slice(-10))), lf((ZZ => ZZ + 1)), (0, Pa.h)(fZ))
        }))), [TZ]), (0, aZ.useEffect)((() => {
          if (!kZ || !TZ || !ua) return;
          let ZZ = !1;
          return (async (fZ, QZ) => {
            const aZ = await (null === (fZ = za.current) || void 0 === fZ ? void 0 : fZ.tryRestoreHandle());
            !ZZ && aZ && (va(!0), null === (QZ = za.current) || void 0 === QZ || QZ.startWhenReady())
          })(), () => {
            ZZ = !0
          }
        }), [kZ, TZ, ua]), (0, aZ.useEffect)((() => {
          var ZZ;
          kZ || (null === (ZZ = za.current) || void 0 === ZZ || ZZ.stopContinuousSync(), Aa(!1), zQ.current && (zQ.current = !1, (0, NZ.e)()))
        }), [kZ, Aa]);
        const QG = (0, aZ.useCallback)((async () => {
            if (ua && za.current) try {
              if (!await za.current.linkFolder()) return;
              va(!0), await za.current.startWhenReady()
            } catch (ZZ) {
              console.error("[WorldCodeDirectorySync] Link failed", ZZ), ca({
                message: zs("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [ua, zs]),
          aG = (0, aZ.useCallback)((async () => {
            za.current && await za.current.unlinkFolder()
          }), []),
          sG = (0, aZ.useCallback)((() => {
            ua ? Ka ? aG() : QG() : EZ.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: OZ.d
            })
          }), [ua, Ka, QG, aG]),
          GG = {
            chat: nf && Wf,
            console: Ws.shown,
            worldView: "hidden" !== Fs,
            docs: vf,
            ai: xs
          },
          pG = bQ(df.filter((ZZ => GG[ZZ]))),
          yG = ZZ => pG.includes(ZZ),
          rG = yG("worldView") && !(TZ && null !== Ef),
          NG = ZZ => GG[ZZ] && !yG(ZZ),
          gG = (ZZ, fZ) => () => {
            NG(ZZ) ? xf(ZZ) : fZ()
          },
          IG = Ds && NG("docs") ? "docs" : Ys && NG("ai") && "ai";
        (0, aZ.useEffect)((() => {
          IG && xf(IG)
        }), [IG]);
        const CG = (0, iZ.jsx)(ra, {
            shown: Fs,
            inView: rG,
            setShown: Ts,
            canInsertCode: !!GQ && !jQ,
            unlock: TZ ? Ya : Oa
          }),
          KG = (0, iZ.jsx)(aZ.Suspense, {
            fallback: (0, iZ.jsx)("div", {
              className: "DocsPanel",
              children: (0, iZ.jsx)(oZ.d, {})
            }),
            children: (0, iZ.jsx)(ja, {
              popOutDocs: vs,
              hideDocs: us,
              tutorialEnabled: !!GQ
            })
          }),
          vG = xs && (0, iZ.jsx)(aZ.Suspense, {
            fallback: (0, iZ.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, iZ.jsx)(oZ.d, {})
            }),
            children: (0, iZ.jsx)(Ba, {
              target: QQ,
              chatKey: `${LQ.gameNameWithVariation}/${LQ.lobbyName}/aiHelper`,
              historyKey: `${LQ.gameNameWithVariation}/${LQ.lobbyName}/${QQ.key}`,
              schematicId: kQ,
              files: QQ.codeBlock ? ds : PQ,
              activePath: QQ.codeBlock ? ba.d : xQ,
              canEdit: !!GQ && (QQ.codeBlock ? !!xZ.current : !jQ),
              isLoaded: null !== MQ,
              errors: Tf,
              errorCount: mf,
              applyFiles: QQ.codeBlock ? Ms : es,
              submit: ts,
              testRun: Hs,
              close: Ps,
              goToLine: QQ.codeBlock ? Es : ns,
              openWorldCode: QQ.codeBlock ? ks : void 0,
              readWorldCode: QQ.codeBlock ? Xs : void 0,
              viewChunk: Zs,
              viewGameState: fs,
              openTarget: GQ ? Vs : void 0,
              draft: Of,
              onDraftUsed: ws,
              selection: Bs,
              onSelectionUsed: fG
            }, QQ.key)
          }),
          uG = TZ && "hidden" !== Fs,
          qG = {
            CodeEditorLight: gf,
            WorldShown: rG,
            WorldTouchControl: "touchControls" === Mf
          },
          zG = (0, iZ.jsxs)(iZ.Fragment, {
            children: [(0, iZ.jsx)(dQ.h, {
              tooltipInner: zs(pQ ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: pQ ? void 0 : 0,
              hideTooltip: "exportButton" === yQ,
              children: (0, iZ.jsx)(EQ.f, {
                tutorial: "welcome",
                step: "exportButton",
                text: zs("codeEditor:tutorialExport"),
                enabled: !!GQ,
                children: (0, iZ.jsx)(qZ.k, {
                  className: "CodeEditorButton",
                  disabled: !pQ,
                  onClick: () => {
                    gs()
                  },
                  padDestructive: !0,
                  children: zs("codeEditor:exportWorld")
                })
              })
            }), pQ && Date.now() < Date.UTC(2027, 0, 1) && (0, iZ.jsx)(VQ, {
              onExport: gs
            }), (0, iZ.jsx)(Xa, {
              JC: Fs,
              setWorld: Ts,
              toggleWorld: Rs,
              aiShown: xs,
              closeAi: Ps
            })]
          }),
          hG = GQ && (0, iZ.jsx)(dQ.h, {
            tooltipInner: zs("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === yQ,
            children: (0, iZ.jsx)(EQ.f, {
              tutorial: "welcome",
              step: "helpButton",
              text: zs("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, iZ.jsx)(qZ.d, {
                className: "CodeEditorHelpButton",
                ariaLabel: zs("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, tQ.g)("helpButton"), EZ.NotificationProvider.showCustomPopup({
                    body: ZZ => (0, iZ.jsx)(iQ, {
                      close: ZZ
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: OZ.d
                  })
                },
                children: (0, iZ.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, iZ.jsx)(XZ.d, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          oG = (0, iZ.jsxs)(iZ.Fragment, {
            children: [(0, iZ.jsx)(EQ.b, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: zs("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!GQ && !TZ
            }), (0, iZ.jsx)(EQ.b, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, iZ.jsxs)(iZ.Fragment, {
                children: [(0, iZ.jsx)("p", {
                  children: zs("codeEditor:tutorialWorldCodeWelcome")
                }), (0, iZ.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, iZ.jsx)("li", {
                    children: zs("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, iZ.jsx)("li", {
                    children: zs("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, iZ.jsx)("li", {
                    children: zs("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!GQ && TZ
            }), (0, iZ.jsx)(HZ, {
              peers: null !== (fZ = null === MQ || void 0 === MQ ? void 0 : MQ.peers) && void 0 !== fZ ? fZ : []
            }), (0, iZ.jsxs)("div", {
              className: JZ()("CodeEditorMainArea", {
                WorldCovers: rG && "expanded" === Fs,
                WorldCoversWhenNarrow: rG && "shown" === Fs
              }),
              children: [(0, iZ.jsxs)(AQ, {
                panels: {
                  chat: GG.chat && {
                    content: (0, iZ.jsx)(RQ, {
                      inputRef: bf
                    }),
                    close: ls
                  },
                  console: GG.console && {
                    content: Ws.render(),
                    close: Ws.close
                  },
                  worldView: GG.worldView && {
                    content: CG,
                    close: ms
                  },
                  docs: GG.docs && {
                    content: KG,
                    close: Ds ? void 0 : us
                  },
                  ai: GG.ai && {
                    content: vG,
                    close: Ys ? void 0 : Ps
                  }
                },
                worldExpanded: "expanded" === Fs,
                children: [TZ && (0, iZ.jsx)(FZ, {
                  schematics: OQ.assets,
                  onManageSchematic: ZZ => {
                    GQ && EZ.NotificationProvider.showCustomPopup({
                      body: fZ => (0, iZ.jsx)(uf, {
                        initialPath: ZZ,
                        onChanged: lQ,
                        onClose: fZ
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: OZ.d
                    })
                  },
                  files: PQ,
                  activePath: xQ,
                  canEdit: !!GQ,
                  directoryLinked: Ka,
                  pluginNames: null !== Ls && void 0 !== Ls ? Ls : Gs,
                  activePluginName: jQ,
                  activePluginFile: Za,
                  onSelect: da,
                  onSelectPlugin: Ea,
                  onToggleDirectorySync: sG,
                  onCreate: ZZ => {
                    Ia.current = ZZ, yZ.gameBridge.send("sendCodeCollab", {
                      kf: WZ.c.CreateFile,
                      Vf: (0, WZ.y)({
                        kind: "lobby",
                        path: sa.current
                      }),
                      Xg: ZZ
                    })
                  },
                  onRename: (ZZ, fZ) => {
                    sa.current === ZZ && (Ca.current = {
                      fromPath: ZZ,
                      toPath: fZ
                    }, wQ(fZ)), yZ.gameBridge.send("sendCodeCollab", {
                      kf: WZ.c.RenameFile,
                      Vf: (0, WZ.y)({
                        kind: "lobby",
                        path: sa.current
                      }),
                      Xg: ZZ,
                      dg: fZ
                    })
                  },
                  onRenameFolder: (ZZ, fZ) => {
                    const [QZ] = (0, SZ.k)([sa.current], ZZ, fZ);
                    QZ && (Ca.current = {
                      fromPath: QZ[0],
                      toPath: QZ[1]
                    }, wQ(QZ[1])), yZ.gameBridge.send("sendCodeCollab", {
                      kf: WZ.c.RenameFolder,
                      Vf: (0, WZ.y)({
                        kind: "lobby",
                        path: sa.current
                      }),
                      Xg: ZZ,
                      dg: fZ
                    })
                  },
                  onDelete: ea
                }), (0, iZ.jsx)(aZ.Suspense, {
                  fallback: (0, iZ.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, iZ.jsx)(oZ.d, {})
                  }),
                  children: (0, iZ.jsx)(wa, {
                    isLobbyCode: TZ,
                    code: MQ ? MQ.doc : RZ.current,
                    files: TZ ? PQ : void 0,
                    activePath: TZ ? xQ : void 0,
                    pluginName: jQ,
                    pluginFile: Za,
                    pluginSource: jQ && Za ? null === (QZ = UZ.e[jQ]) || void 0 === QZ ? void 0 : QZ.files[Za] : void 0,
                    onChange: Ks,
                    canEditCode: GQ,
                    setTemporaryMessage: ca,
                    onEscape: Ta,
                    showTooltips: Gf,
                    lightMode: gf,
                    collabState: MQ,
                    setActiveDocReplacer: Ss,
                    showAiHints: sQ && Cf,
                    canAiChangeCode: As,
                    consoleStore: cs,
                    onRemoteDocChange: ZZ => {
                      var fZ;
                      (RZ.current = ZZ, TZ) ? (UQ((fZ => ({
                        ...fZ,
                        [sa.current]: ZZ
                      }))), null === (fZ = za.current) || void 0 === fZ || fZ.onDocTextChanged(sa.current, ZZ)) : ZQ(ZZ)
                    }
                  })
                })]
              }), (0, iZ.jsx)("div", {
                className: JZ()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !sf.message,
                  CodeEditorMessageSuccess: "success" === sf.type
                }),
                children: sf.message && (0, iZ.jsx)(KZ.d, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: sf.message
                })
              })]
            }), !TZ && GQ && xZ.current && (0, iZ.jsx)(zf, {
              length: Bf.length
            }), TZ && GQ && !jQ && (0, iZ.jsx)(zf, {
              length: null !== (nZ = null === (tZ = PQ[xQ]) || void 0 === tZ ? void 0 : tZ.length) && void 0 !== nZ ? nZ : 0,
              worldCodeOtherFilesLength: (0, SZ.l)(PQ, xQ)
            }), (null === pa || void 0 === pa ? void 0 : pa.fallback) && (0, iZ.jsx)(hf, {
              fallback: pa.fallback,
              onGoToLine: ns
            }), (0, iZ.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, iZ.jsx)(dQ.h, {
                tooltipInner: zs(gf ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, iZ.jsx)(qZ.d, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: zs(gf ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    If(!gf)
                  },
                  children: (0, iZ.jsx)(XZ.d, {
                    name: gf ? "moon" : "sun-bright"
                  })
                })
              }), (0, iZ.jsx)(dQ.h, {
                tooltipInner: zs(uG ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, iZ.jsx)(qZ.k, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Ns(uG), uG && xf("worldView")
                  },
                  padDefaultFocus: !0,
                  children: zs("codeEditor:submitCode")
                })
              }), (0, iZ.jsxs)(ta, {
                forceOpen: IQ,
                children: [(0, iZ.jsx)(EQ.f, {
                  tutorial: NQ,
                  step: vf ? "hideDocsButton" : "docsButton",
                  text: zs(vf ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!GQ,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: vf && "welcome" === NQ ? us : void 0,
                  children: (0, iZ.jsx)(ia, {
                    id: "docs",
                    shown: yG("docs"),
                    toggle: gG("docs", (() => {
                      (0, tQ.g)(vf ? "hideDocsButton" : "docsButton"), of(!vf), Yf(!1)
                    }))
                  })
                }), Wf && (0, iZ.jsx)(ia, {
                  id: "chat",
                  shown: yG("chat"),
                  toggle: gG("chat", (() => {
                    Af.current = !nf, Jf(!nf)
                  }))
                }), cs && (0, iZ.jsx)(ia, {
                  id: "console",
                  shown: yG("console"),
                  toggle: gG("console", Ws.toggle)
                }), (0, iZ.jsx)(ia, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: rG,
                  toggle: gG("worldView", Rs)
                })]
              }), sQ && (0, iZ.jsx)(EQ.f, {
                tutorial: KQ,
                step: Df ? "hideAiHelperButton" : "aiHelperButton",
                text: zs(Df ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === KQ ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!GQ,
                placement: "top",
                waitForClick: !0,
                onPrevious: Df && "welcome" === KQ ? qs : void 0,
                children: (0, iZ.jsx)(os, {
                  className: "CodeEditorButton",
                  onClick: gG("ai", (() => {
                    (0, tQ.g)(Df ? "hideAiHelperButton" : "aiHelperButton"), Yf(!Df), of(!1)
                  })),
                  children: Df && !NG("ai") ? "Hide AI Helper" : hs ? "Fix error with AI" : "AI Helper"
                })
              }), (0, iZ.jsx)(dQ.h, {
                tooltipInner: zs("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, iZ.jsx)(qZ.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    GZ.l.jI("FormatCode")
                  },
                  children: zs("codeEditor:formatCode")
                })
              }), (0, iZ.jsx)(dQ.h, {
                tooltipInner: zs("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, iZ.jsx)(qZ.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    (0, sZ.h)(RZ.current).then((() => {
                      ca({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      ca({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: zs("codeEditor:copyCode")
                })
              }), (0, iZ.jsx)(dQ.h, {
                tooltipInner: zs(Gf ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, iZ.jsx)(qZ.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    yf(!Gf)
                  },
                  children: zs(Gf ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !TZ && (0, iZ.jsx)(dQ.h, {
                tooltipInner: zs("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === yQ,
                children: (0, iZ.jsx)(EQ.f, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: zs("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!GQ,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, iZ.jsx)(qZ.y, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === yQ && ((0, tQ.g)("worldCodeButton"), uQ.current = !0), GZ.l.jI("EditLobbyCode", {
                        pos: mZ
                      })
                    },
                    children: zs("codeEditor:worldCode")
                  })
                })
              }), (TZ || ya || sQ) && (0, iZ.jsx)(dQ.h, {
                tooltipInner: zs("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, iZ.jsx)(qZ.d, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    cQ(!0)
                  },
                  children: (0, iZ.jsx)(XZ.d, {
                    name: "ellipsis"
                  })
                })
              })]
            }), JQ && (0, iZ.jsx)(dZ.b, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                cQ(!1)
              },
              body: (0, iZ.jsx)(XQ, {
                engine: ya,
                onSetEngine: Cs,
                aiHints: sQ ? {
                  shown: Cf,
                  setShown: Kf
                } : null,
                isWorldCode: TZ,
                variation: eQ ? {
                  name: oQ,
                  setName: nQ,
                  reload: Is
                } : null
              })
            })]
          });
        return TZ ? kZ && (0, iZ.jsxs)(Va.e, {
          className: JZ()("CodeEditorBg", qG),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, iZ.jsx)(Da.e, {
            children: (0, iZ.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [zG, hG]
            })
          }), oG]
        }) : (0, iZ.jsxs)(vZ.e, {
          className: JZ()("CodeEditorBg", qG),
          close: ys,
          escDoesExit: !1,
          show: kZ,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, iZ.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, iZ.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, iZ.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: zG
            }), (0, iZ.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [hG, (0, iZ.jsx)(dQ.h, {
                tooltipInner: zs("codeEditor:closeTooltip"),
                children: (0, iZ.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    ys()
                  },
                  children: (0, iZ.jsx)(qZ.h, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), oG]
        })
      }))
  },
  43112: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      f: () => gZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1909),
      yZ = QZ(1395);
    const rZ = 200,
      NZ = 160;

    function gZ() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function IZ(ZZ) {
      let {
        side: fZ,
        defaultSize: QZ,
        covers: sZ,
        onClose: gZ,
        className: IZ,
        children: CZ
      } = ZZ;
      const KZ = (0, aZ.useRef)(null),
        [vZ, uZ] = (0, aZ.useState)(null),
        [qZ, zZ] = (0, aZ.useState)(QZ);
      qZ !== QZ && (zZ(QZ), uZ(null));
      const hZ = (0, aZ.useRef)(null),
        oZ = "top" === fZ || "bottom" === fZ,
        nZ = ZZ => oZ ? ZZ.clientY : ZZ.clientX,
        JZ = () => {
          hZ.current = null
        };
      return (0, yZ.jsxs)("div", {
        ref: KZ,
        className: GZ()("ResizableSidePanel", fZ && `ResizableSidePanel-${fZ}`, IZ, {
          Covers: "always" === sZ,
          CoversWhenNarrow: "narrow" === sZ,
          Dragged: null !== vZ
        }),
        style: {
          [oZ ? "height" : "width"]: null !== vZ && void 0 !== vZ ? vZ : QZ
        },
        children: [CZ, fZ && (0, yZ.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": oZ ? "horizontal" : "vertical",
          onPointerDown: ZZ => {
            if (0 !== ZZ.button) return;
            ZZ.preventDefault();
            const fZ = KZ.current,
              QZ = Array.from(fZ.parentElement.children).reduce(((ZZ, QZ) => {
                const aZ = getComputedStyle(QZ);
                if (QZ === fZ || "0" === aZ.flexGrow) return ZZ;
                const sZ = oZ ? aZ.minHeight : aZ.minWidth,
                  GZ = parseFloat(sZ);
                "auto" === sZ || sZ.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${sZ} isn't a length, so it may be squeezed`);
                const pZ = Math.max(NZ, GZ || 0);
                return ZZ + Math.max(0, (ZZ => oZ ? ZZ.clientHeight : ZZ.clientWidth)(QZ) - pZ)
              }), 0),
              aZ = oZ ? fZ.offsetHeight : fZ.offsetWidth,
              sZ = Math.min(rZ, aZ),
              GZ = Math.max(sZ, aZ + QZ);
            hZ.current = {
              start: nZ(ZZ),
              startSize: aZ,
              minSize: sZ,
              maxSize: GZ
            }, ZZ.currentTarget.setPointerCapture(ZZ.pointerId)
          },
          onPointerMove: ZZ => {
            const QZ = hZ.current;
            if (!QZ) return;
            const aZ = "right" === fZ || "bottom" === fZ ? QZ.start - nZ(ZZ) : nZ(ZZ) - QZ.start;
            uZ(Math.min(QZ.maxSize, Math.max(QZ.minSize, QZ.startSize + aZ)))
          },
          onPointerUp: JZ,
          onPointerCancel: JZ,
          onLostPointerCapture: JZ
        }), gZ && (0, yZ.jsx)(pZ.h, {
          className: "ResizableSidePanelClose",
          onClick: gZ
        })]
      })
    }
  },
  43122: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    var aZ = QZ(43030);

    function sZ(ZZ, fZ) {
      var QZ;
      const aZ = GZ(ZZ, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        sZ = null === (QZ = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(aZ)) || void 0 === QZ ? void 0 : QZ[1],
        pZ = sZ && void 0 !== fZ ? function(ZZ, fZ) {
          const QZ = fZ.replace(/[$.]/g, "\\$&"),
            aZ = new RegExp(`(^|[^\\w$.])${QZ}\\s*\\(`),
            sZ = ZZ.split("\n").flatMap(((ZZ, fZ) => aZ.test(ZZ) ? [fZ + 1] : []));
          return 1 === sZ.length ? sZ[0] : void 0
        }(fZ, sZ) : void 0;
      return pZ ? {
        text: GZ(ZZ, !1),
        line: pZ
      } : {
        text: aZ
      }
    }

    function GZ(ZZ, fZ) {
      const QZ = ZZ.replace(aZ.j, ""),
        [sZ, ...GZ] = QZ.split("\n"),
        {
          when: pZ,
          rest: yZ
        } = function(ZZ) {
          const fZ = /^Error in world code init:\s*/.exec(ZZ);
          if (fZ) return {
            when: "when your world started",
            rest: ZZ.slice(fZ[0].length)
          };
          const QZ = /^World code (?:error|could not start):\s*/.exec(ZZ);
          if (QZ) return {
            when: "",
            rest: ZZ.slice(QZ[0].length)
          };
          const aZ = /^World code (\w+):\s*/.exec(ZZ);
          return aZ ? {
            when: `in ${aZ[1]}`,
            rest: ZZ.slice(aZ[0].length)
          } : {
            when: "",
            rest: ZZ
          }
        }(sZ.trim()),
        rZ = pZ && fZ ? ` ${pZ}` : "",
        NZ = /(?:ApiError:\s*)?(\w+) didn't work/.exec(yZ);
      if (NZ) {
        var gZ, IZ, CZ, KZ, vZ;
        const ZZ = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (gZ = null === (IZ = GZ[0]) || void 0 === IZ ? void 0 : IZ.trim()) && void 0 !== gZ ? gZ : ""),
          fZ = null === (CZ = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (KZ = null === (vZ = GZ[1]) || void 0 === vZ ? void 0 : vZ.trim()) && void 0 !== KZ ? KZ : "")) || void 0 === CZ ? void 0 : CZ[1],
          QZ = fZ ? function(ZZ) {
            const fZ = ZZ.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(fZ) || !/^[a-z]/i.test(fZ) ? fZ : `${/^[aeiou]/i.test(fZ)?"an":"a"} ${fZ}`
          }(fZ) : void 0;
        return QZ && null !== ZZ && void 0 !== ZZ && ZZ[3] ? `api.${NZ[1]} needs ${QZ}, but it got ${ZZ[3]}${rZ}.` : ZZ ? `api.${NZ[1]} couldn't use its ${uZ=Number(ZZ[1]),1===uZ?"first":2===uZ?"second":3===uZ?"third":4===uZ?"fourth":`#${uZ}`} argument${rZ}.${QZ?` It needs ${QZ}.`:""}` : `api.${NZ[1]} didn't work${rZ}.`
      }
      var uZ;
      const qZ = /TypeError:\s*(?:(.+?) is )?not a function/.exec(yZ);
      if (qZ) return qZ[1] ? `${qZ[1]} isn't a function${rZ}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${rZ}. Check each name it calls is spelt exactly right.`;
      const zZ = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(yZ);
      if (zZ) return `${zZ[1]} isn't defined${rZ}. Check the spelling, or create it before using it.`;
      const hZ = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(yZ);
      if (hZ) {
        var oZ;
        const ZZ = null !== (oZ = hZ[1]) && void 0 !== oZ ? oZ : hZ[3];
        return `Your code tried to read${ZZ?` .${ZZ}`:" something"} from ${hZ[2]}${rZ}: a value it expected wasn't there.`
      }
      const nZ = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(yZ);
      if (nZ) {
        var JZ;
        const ZZ = null !== (JZ = nZ[1]) && void 0 !== JZ ? JZ : nZ[3];
        return `Your code tried to set ${ZZ?`.${ZZ}`:"something"} on ${nZ[2]}${rZ}: a value it expected wasn't there.`
      }
      const cZ = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(yZ);
      if (cZ) {
        const [, ZZ, fZ, QZ] = cZ, {
          thing: aZ,
          kind: sZ
        } = function(ZZ, fZ) {
          return "string" === ZZ ? {
            thing: `the text "${fZ}"`,
            kind: "text"
          } : "boolean" === ZZ ? {
            thing: `the value ${fZ}`,
            kind: "true or false"
          } : {
            thing: `the number ${fZ}`,
            kind: "a number"
          }
        }(fZ, QZ);
        return `Your code tried to give ${aZ} a .${ZZ}${rZ}, but ${sZ} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(yZ) ? `A function kept calling itself and never stopped${rZ}.` : `Your code hit an error${rZ}: ${yZ.replace(/^\w*Error:\s*/,"")}`
    }
  },
  43085: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      e: () => yZ,
      g: () => pZ
    });
    var aZ = QZ(43088),
      sZ = QZ(43092),
      GZ = QZ(1395);
    const pZ = new aZ.d("aiHelperMistralSafetyCheck"),
      yZ = new sZ.d((() => {
        pZ.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: ZZ
          } = await QZ.e(193).then((() => QZ(10757)));
          return (0, GZ.jsx)(ZZ, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            pZ.set(!1)
          }
        }
      });
    async function rZ() {
      return null !== await pZ.refresh() ? pZ.get() : null === pZ.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await yZ.ask(), pZ.get())
    }
  },
  43092: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(43060);
    class sZ {
      constructor(ZZ, fZ) {
        this.accept = ZZ, this.popup = fZ, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var ZZ, fZ;
          const [{
            NotificationProvider: GZ
          }, pZ] = await Promise.all([Promise.resolve().then((() => QZ(1782))), this.popup.notice()]), yZ = GZ.showPromptPopup({
            title: this.popup.title,
            subtitle: pZ,
            confirmText: this.popup.confirmText,
            cancelText: null !== (ZZ = null === (fZ = this.popup.optOut) || void 0 === fZ ? void 0 : fZ.cancelText) && void 0 !== ZZ ? ZZ : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: aZ.d
          });
          this.closePopup = yZ.tearDownNotification;
          const rZ = await yZ.getResult();
          if (!0 === rZ) this.accept();
          else if (!1 === rZ) {
            var sZ;
            null === (sZ = this.popup.optOut) || void 0 === sZ || sZ.decline()
          }
          return !0 === rZ
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  43158: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ,
      i: () => aZ
    });
    const aZ = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function sZ(ZZ, fZ, QZ) {
      return {
        key: ZZ,
        label: `Code block at ${fZ.join(", ")}`,
        codeBlock: !0,
        pos: fZ,
        canChangePos: QZ
      }
    }
  },
  43156: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      h: () => GZ,
      i: () => pZ,
      l: () => sZ
    });
    const aZ = "code block",
      sZ = "World Code/";

    function GZ(ZZ) {
      return ZZ.trim().toLowerCase().startsWith(sZ.toLowerCase())
    }

    function pZ(ZZ) {
      return ZZ.trim().slice(sZ.length).replace(/^\.?\//, "")
    }
  },
  43088: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      h: () => gZ
    });
    var aZ = QZ(74),
      sZ = QZ(23),
      GZ = QZ(34);
    let pZ = null;
    async function yZ() {
      var ZZ, fZ;
      return pZ ??= Promise.resolve().then((() => QZ(1428))).then((ZZ => ZZ.userContextManager)), null !== (ZZ = null === (fZ = (await pZ).peekCurrentUserContextOwner()) || void 0 === fZ ? void 0 : fZ.whamm) && void 0 !== ZZ ? ZZ : null
    }
    class rZ {
      constructor(ZZ) {
        this.storageKey = ZZ, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = ZZ => (this.listen(), this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        })
      }
      get() {
        var ZZ, fZ;
        return null === this.player ? null : null !== (ZZ = null !== (fZ = this.unsaved.get(this.player)) && void 0 !== fZ ? fZ : this.readAnswers()[this.player]) && void 0 !== ZZ ? ZZ : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const ZZ = this.accountChanges,
          fZ = await yZ().catch((ZZ => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, ZZ), null)));
        return null !== fZ && fZ !== this.player && ZZ === this.accountChanges && (this.player = fZ, this.notify()), this.get()
      }
      set(ZZ) {
        null !== this.player ? (GZ.j.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: ZZ
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, ZZ), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const ZZ = GZ.j.getItem(this.storageKey);
        return null !== ZZ && "object" === typeof ZZ ? ZZ : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), sZ.l.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const ZZ of this.listeners) ZZ()
      }
    }

    function NZ(ZZ) {
      return {
        answer: ZZ.get(),
        hasPlayer: null !== ZZ.getPlayer()
      }
    }

    function gZ(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)((() => NZ(ZZ)));
      return (0, aZ.useEffect)((() => {
        const fZ = ZZ.subscribe((() => {
          QZ(NZ(ZZ))
        }));
        return ZZ.refresh(), fZ
      }), [ZZ]), fZ
    }
  },
  43101: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      e: () => NZ,
      f: () => gZ,
      g: () => vZ,
      j: () => IZ,
      k: () => rZ,
      m: () => CZ,
      q: () => KZ,
      r: () => uZ
    });
    var aZ = QZ(74),
      sZ = QZ(34),
      GZ = QZ(116);
    class pZ {
      constructor(ZZ, fZ, QZ) {
        let aZ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = ZZ, this.defaultValue = fZ, this.parse = QZ, this.canChange = aZ, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var ZZ;
          null === this.value && (this.value = null !== (ZZ = this.parse(sZ.j.getItem(this.storageKey))) && void 0 !== ZZ ? ZZ : this.defaultValue);
          return this.value
        }, this.set = ZZ => {
          this.value = ZZ, sZ.j.setItem(this.storageKey, ZZ);
          for (const fZ of this.listeners) fZ(ZZ)
        }
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
    }

    function yZ(ZZ) {
      return "boolean" === typeof ZZ ? ZZ : null
    }
    const rZ = new pZ("codeEditorLightMode", !1, yZ),
      NZ = new pZ("codeEditorAiHints", !0, yZ),
      gZ = new pZ("codeEditorAiKeySafetyCheck", !0, yZ, GZ.featureFlags.isOwnTopLevelSite),
      IZ = new pZ("codeEditorErrorNotes", !0, yZ),
      CZ = new pZ("codeEditorLogNotes", !1, yZ),
      KZ = new pZ("codeEditorWhatRan", !1, yZ),
      vZ = new pZ("codeEditorConsoleShown", !0, yZ);

    function uZ(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(ZZ.get);
      return (0, aZ.useEffect)((() => {
        const fZ = ZZ.subscribe(QZ);
        return QZ(ZZ.get()), fZ
      }), [ZZ]), [fZ, ZZ.set]
    }
  },
  43060: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ
    });
    const aZ = "CodeEditorPopup"
  },
  43107: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => NZ,
      e: () => rZ
    });
    var aZ = QZ(1782),
      sZ = QZ(43085),
      GZ = QZ(43101),
      pZ = QZ(43060);

    function yZ(ZZ, fZ, QZ) {
      ZZ ? QZ(!0) : aZ.NotificationProvider.showPromptPopup({
        title: fZ,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: pZ.d
      }).getResult().then((ZZ => {
        !0 === ZZ && QZ(!1)
      }))
    }

    function rZ(ZZ) {
      yZ(ZZ, "aiHelperSafetyCheck:offWarning", (ZZ => {
        sZ.g.set(ZZ)
      }))
    }

    function NZ(ZZ) {
      yZ(ZZ, "codeEditorAiKeySafetyCheck:offWarning", GZ.f.set)
    }
  },
  43131: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      e: () => GZ,
      g: () => pZ
    });
    var aZ = QZ(43030);

    function sZ(ZZ, fZ) {
      return "errors" === fZ ? (0, aZ.n)(ZZ.kind) : "logs" !== fZ || ("log" === ZZ.kind || "result" === ZZ.kind)
    }

    function GZ(ZZ) {
      return "pending" === ZZ.verdict
    }

    function pZ(ZZ) {
      return ZZ.findLast((ZZ => !GZ(ZZ)))
    }
  },
  43143: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ
    });
    var aZ = QZ(43030);

    function sZ(ZZ) {
      var fZ;
      let {
        kind: QZ,
        text: aZ,
        callback: sZ,
        codeBlock: GZ,
        location: pZ
      } = ZZ;
      return JSON.stringify([QZ, null !== sZ && void 0 !== sZ ? sZ : null, null !== GZ && void 0 !== GZ ? GZ : null, pZ ? [pZ.path, pZ.line, null !== (fZ = pZ.column) && void 0 !== fZ ? fZ : null] : null, aZ])
    }
    class GZ {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(ZZ, fZ, QZ, GZ, pZ, yZ) {
        var rZ, NZ;
        const gZ = function(ZZ, fZ) {
            return "log" === ZZ ? fZ.replace(/^Log: /, "") : "error" === ZZ ? fZ.replace(aZ.j, "") : fZ
          }(QZ.kind, GZ),
          IZ = null !== (rZ = QZ.repeats) && void 0 !== rZ ? rZ : 1,
          CZ = null === (NZ = QZ.codeBlock) || void 0 === NZ ? void 0 : NZ.pos,
          KZ = sZ({
            kind: QZ.kind,
            text: gZ,
            callback: QZ.callback,
            codeBlock: CZ,
            location: QZ.location
          }),
          vZ = this.outputRunEntryIds.get(KZ),
          uZ = void 0 === vZ ? -1 : ZZ.findIndex((ZZ => ZZ.id === vZ));
        if (-1 !== uZ) {
          const QZ = {
            ...ZZ[uZ],
            count: ZZ[uZ].count + IZ,
            lastAt: yZ
          };
          return {
            entries: [...ZZ.slice(0, uZ), QZ, ...ZZ.slice(uZ + 1)],
            runs: fZ
          }
        }
        const qZ = {
          id: this.nextEntryId++,
          kind: QZ.kind,
          text: gZ,
          ...void 0 !== QZ.callback ? {
            callback: QZ.callback
          } : {},
          ...CZ ? {
            codeBlock: CZ
          } : {},
          ...QZ.location ? {
            location: QZ.location
          } : {},
          count: IZ,
          lastAt: yZ,
          runId: pZ
        };
        if (this.outputRunEntryIds.set(KZ, qZ.id), ZZ.length < 500) return {
          entries: [...ZZ, qZ],
          runs: fZ
        };
        const zZ = [...ZZ, qZ],
          hZ = zZ.findIndex((ZZ => {
            let {
              kind: fZ
            } = ZZ;
            return !(0, aZ.n)(fZ)
          })),
          oZ = -1 === hZ ? 0 : hZ,
          nZ = zZ[oZ],
          JZ = [...zZ.slice(0, oZ), ...zZ.slice(oZ + 1)],
          cZ = sZ(nZ);
        return this.outputRunEntryIds.get(cZ) === nZ.id && this.outputRunEntryIds.delete(cZ), {
          entries: JZ,
          runs: fZ.filter((ZZ => ZZ.id >= JZ[0].runId))
        }
      }
    }
  },
  43138: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => NZ,
      g: () => gZ
    });
    var aZ = QZ(43030),
      sZ = QZ(6058),
      GZ = QZ(42790),
      pZ = QZ(43143),
      yZ = QZ(43131),
      rZ = QZ(43152);
    const NZ = 2e4;
    const gZ = new class {
      constructor(ZZ) {
        this.deps = ZZ, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new pZ.e, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = ZZ => (this.listeners.add(ZZ), this.listen(), () => {
          this.listeners.delete(ZZ), this.stopIfUnheard()
        }), this.subscribeErrors = ZZ => (this.errorListeners.add(ZZ), this.listen(), () => {
          this.errorListeners.delete(ZZ), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), NZ)
      }
      clear() {
        var ZZ, fZ;
        this.entryMerger.forgetRepeats();
        const QZ = null !== (ZZ = null === (fZ = (0, yZ.g)(this.state.runs)) || void 0 === fZ ? void 0 : fZ.id) && void 0 !== ZZ ? ZZ : 0,
          aZ = this.state.runs.filter((ZZ => ZZ.id >= QZ));
        this.setState({
          ...this.state,
          entries: [],
          runs: aZ
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((ZZ => {
          this.addLine(ZZ)
        })), this.deps.source.subscribeActivity((ZZ => {
          this.addActivity(ZZ)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const ZZ of this.stopListening) ZZ();
          this.stopListening = []
        }
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.reset()
        })))
      }
      reset() {
        this.nextRunId = 1, this.entryMerger.forgetRepeats(), this.outputLoad = null, this.lateRunId = null, this.setState({
          entries: [],
          runs: [],
          activity: null
        })
      }
      withoutEmptyRuns(ZZ) {
        const fZ = (0, yZ.g)(this.state.runs),
          QZ = new Set(this.state.entries.map((ZZ => ZZ.runId)));
        return ZZ.filter((ZZ => (0, yZ.e)(ZZ) || ZZ === fZ || QZ.has(ZZ.id)))
      }
      addRun(ZZ, fZ) {
        this.armLeave();
        const QZ = "pending" === ZZ,
          aZ = this.withoutEmptyRuns(this.state.runs),
          sZ = aZ.findIndex(yZ.e),
          GZ = QZ || -1 === sZ ? aZ.length : sZ,
          pZ = GZ === aZ.length ? this.nextRunId : aZ[GZ].id;
        this.nextRunId++;
        const rZ = {
            id: pZ,
            startedAt: this.deps.now(),
            verdict: ZZ,
            callbacks: [],
            mine: fZ
          },
          NZ = aZ.slice(GZ).map((ZZ => ({
            ...ZZ,
            id: ZZ.id + 1
          }))),
          gZ = [...aZ.slice(0, GZ), rZ, ...NZ];
        return QZ ? this.setState({
          ...this.state,
          runs: gZ
        }) : this.beginOutputRun(gZ, ZZ), pZ
      }
      beginOutputRun(ZZ, fZ) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: ZZ,
          activity: "notStarted" === fZ ? this.state.activity : null
        })
      }
      updateRun(ZZ, fZ) {
        const QZ = this.state.runs.map((QZ => QZ.id === ZZ ? {
          ...QZ,
          ...fZ
        } : QZ));
        this.setState({
          ...this.state,
          runs: QZ
        })
      }
      answerRun(ZZ) {
        var fZ, QZ, aZ;
        const sZ = this.state.runs.at(-1),
          GZ = (null === sZ || void 0 === sZ ? void 0 : sZ.id) === this.lateRunId && "unchanged" === sZ.verdict && this.deps.now() - sZ.startedAt < 6e4,
          pZ = null !== (fZ = this.state.runs.findLast(yZ.e)) && void 0 !== fZ ? fZ : GZ ? sZ : void 0;
        if (!pZ) return null;
        this.lateRunId = null;
        const rZ = null !== (QZ = null === (aZ = (0, yZ.g)(this.state.runs)) || void 0 === aZ ? void 0 : aZ.callbacks) && void 0 !== QZ ? QZ : [];
        return this.beginOutputRun(this.state.runs.map((fZ => fZ === pZ ? {
          ...fZ,
          verdict: ZZ,
          callbacks: []
        } : (0, yZ.e)(fZ) ? {
          ...fZ,
          verdict: "unchanged",
          callbacks: rZ
        } : fZ)), ZZ), pZ.id
      }
      settleUnansweredRuns() {
        var ZZ, fZ;
        const QZ = this.deps.now(),
          aZ = this.state.runs.filter((ZZ => (0, yZ.e)(ZZ) && QZ - ZZ.startedAt >= NZ));
        if (0 === aZ.length) {
          const ZZ = this.state.runs.find(yZ.e);
          return void(ZZ && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), ZZ.startedAt + NZ - QZ))
        }
        const sZ = null !== (ZZ = null === (fZ = (0, yZ.g)(this.state.runs)) || void 0 === fZ ? void 0 : fZ.callbacks) && void 0 !== ZZ ? ZZ : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = aZ[aZ.length - 1].id;
        const GZ = this.state.runs.map((ZZ => aZ.includes(ZZ) ? {
          ...ZZ,
          verdict: "unchanged",
          callbacks: sZ
        } : ZZ));
        this.setState({
          ...this.state,
          runs: GZ
        })
      }
      followLoad(ZZ, fZ) {
        var QZ;
        const aZ = this.outputLoad;
        if (null !== aZ && ZZ <= aZ.load && (null !== aZ.runId || !fZ)) return this.outputLoad = {
          ...aZ,
          started: aZ.started || fZ
        }, this.outputLoad;
        const sZ = null === aZ && !fZ && !this.state.runs.some(yZ.e) ? null : null !== (QZ = this.answerRun("running")) && void 0 !== QZ ? QZ : this.addRun("running", !1);
        return this.outputLoad = {
          load: ZZ,
          runId: sZ,
          started: fZ
        }, this.outputLoad
      }
      addLine(ZZ) {
        var fZ;
        let {
          content: QZ,
          worldCodeOutput: GZ
        } = ZZ;
        if (!GZ) return;
        this.armLeave();
        const pZ = void 0 === GZ.load ? null : this.followLoad(GZ.load, "started" === GZ.kind);
        if ("started" === GZ.kind) {
          var rZ;
          if (pZ && null !== pZ.runId) this.updateRun(pZ.runId, {
            verdict: "running",
            callbacks: null !== (rZ = GZ.callbacks) && void 0 !== rZ ? rZ : [],
            mine: !0 === GZ.submittedByYou
          });
          return
        }
        const NZ = "notStarted" === GZ.kind || "error" === GZ.kind && GZ.callback === aZ.i;
        pZ && null !== pZ.runId && NZ && !pZ.started ? this.updateRun(pZ.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== GZ.kind || null !== (null === pZ || void 0 === pZ ? void 0 : pZ.runId) && (pZ || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const gZ = (0, sZ.f)(QZ),
          IZ = (0, yZ.g)(this.state.runs),
          CZ = null !== (fZ = null === IZ || void 0 === IZ ? void 0 : IZ.id) && void 0 !== fZ ? fZ : 0,
          KZ = (0, aZ.n)(GZ.kind),
          {
            entries: vZ,
            runs: uZ
          } = this.entryMerger.add(this.state.entries, this.state.runs, GZ, gZ, CZ, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: vZ,
            runs: uZ
          }), KZ) {
          var qZ;
          const ZZ = {
            text: gZ,
            runId: CZ,
            mine: null !== (qZ = null === IZ || void 0 === IZ ? void 0 : IZ.mine) && void 0 !== qZ && qZ
          };
          for (const fZ of this.errorListeners) fZ(ZZ)
        }
      }
      addActivity(ZZ) {
        let {
          load: fZ,
          windowMs: QZ,
          callbacks: aZ
        } = ZZ;
        if (this.armLeave(), this.followLoad(fZ, !1).load !== fZ) return;
        const sZ = this.deps.now(),
          GZ = {
            windowMs: QZ,
            callbacks: aZ.map((ZZ => {
              let {
                callback: fZ,
                runs: QZ,
                recentRuns: aZ,
                errors: GZ,
                ms: pZ,
                lastRanMsAgo: yZ
              } = ZZ;
              return {
                callback: fZ,
                runs: QZ,
                recentRuns: aZ,
                errors: GZ,
                ms: pZ,
                lastRanAt: null === yZ ? null : sZ - yZ
              }
            })).sort(((ZZ, fZ) => ZZ.callback.localeCompare(fZ.callback)))
          };
        this.setState({
          ...this.state,
          activity: GZ
        })
      }
      setState(ZZ) {
        this.state = ZZ;
        for (const fZ of this.listeners) fZ()
      }
    }({
      source: new rZ.b,
      onNextLeave: GZ.d,
      now: Date.now,
      setTimeout: (ZZ, fZ) => {
        window.setTimeout(ZZ, fZ)
      }
    })
  },
  43152: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    var aZ = QZ(23);
    class sZ {
      subscribeChat(ZZ) {
        return (0, aZ.p)("chat", ZZ)
      }
      subscribeActivity(ZZ) {
        return (0, aZ.p)("worldCodeCallbackActivity", ZZ)
      }
      subscribeRuns(ZZ) {
        return (0, aZ.p)("codeBlockRun", ZZ)
      }
    }
  },
  43072: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => AZ,
      B: () => WZ,
      C: () => dZ,
      b: () => vZ,
      d: () => rZ,
      e: () => uZ,
      g: () => LZ,
      h: () => yZ,
      i: () => gZ,
      j: () => KZ,
      l: () => qZ,
      o: () => nZ,
      p: () => eZ,
      t: () => SZ,
      u: () => CZ,
      y: () => EZ
    });
    var aZ = QZ(4571),
      sZ = QZ(43070);
    const GZ = "bloxd-world-code-directory-sync",
      pZ = "handles",
      yZ = "[INVALID SCHEMATIC PLACEHOLDER]";

    function rZ(ZZ, fZ) {
      return `${ZZ}::${fZ}`
    }
    const NZ = new Set(["node_modules", ".git"]);

    function gZ() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function IZ() {
      return new Promise(((ZZ, fZ) => {
        const QZ = indexedDB.open(GZ, 1);
        QZ.onupgradeneeded = () => {
          const ZZ = QZ.result;
          ZZ.objectStoreNames.contains(pZ) || ZZ.createObjectStore(pZ)
        }, QZ.onsuccess = () => {
          ZZ(QZ.result)
        }, QZ.onerror = () => {
          var ZZ;
          fZ(null !== (ZZ = QZ.error) && void 0 !== ZZ ? ZZ : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function CZ(ZZ, fZ) {
      const QZ = await IZ();
      try {
        await new Promise(((aZ, sZ) => {
          const GZ = QZ.transaction(pZ, "readwrite");
          GZ.objectStore(pZ).put(fZ, ZZ), GZ.oncomplete = () => {
            aZ()
          }, GZ.onerror = () => {
            var ZZ;
            sZ(null !== (ZZ = GZ.error) && void 0 !== ZZ ? ZZ : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        QZ.close()
      }
    }
    async function KZ(ZZ) {
      const fZ = await IZ();
      try {
        return await new Promise(((QZ, aZ) => {
          const sZ = fZ.transaction(pZ, "readonly").objectStore(pZ).get(ZZ);
          sZ.onsuccess = () => {
            var ZZ;
            QZ(null !== (ZZ = sZ.result) && void 0 !== ZZ ? ZZ : null)
          }, sZ.onerror = () => {
            var ZZ;
            aZ(null !== (ZZ = sZ.error) && void 0 !== ZZ ? ZZ : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        fZ.close()
      }
    }
    async function vZ(ZZ) {
      const fZ = await IZ();
      try {
        await new Promise(((QZ, aZ) => {
          const sZ = fZ.transaction(pZ, "readwrite");
          sZ.objectStore(pZ).delete(ZZ), sZ.oncomplete = () => {
            QZ()
          }, sZ.onerror = () => {
            var ZZ;
            aZ(null !== (ZZ = sZ.error) && void 0 !== ZZ ? ZZ : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        fZ.close()
      }
    }
    async function uZ(ZZ) {
      const fZ = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await ZZ.queryPermission(fZ) || "granted" === await ZZ.requestPermission(fZ)
    }
    async function qZ(ZZ) {
      if (!gZ()) return null;
      try {
        const fZ = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await CZ(ZZ, fZ), fZ
      } catch (fZ) {
        if (function(ZZ) {
            return ZZ instanceof DOMException && "AbortError" === ZZ.name
          }(fZ)) return null;
        throw fZ
      }
    }

    function zZ(ZZ) {
      return ZZ.startsWith(".") || NZ.has(ZZ)
    }

    function hZ(ZZ) {
      if (!ZZ) return !0;
      const fZ = ZZ.split("/");
      for (const QZ of fZ)
        if ("" === QZ || "." === QZ || ".." === QZ) return !1;
      return !0
    }
    async function oZ(ZZ, fZ, QZ) {
      for await (const [GZ, pZ] of ZZ.entries()) {
        if ("directory" === pZ.kind) {
          if (zZ(GZ)) continue;
          const ZZ = fZ ? `${fZ}/${GZ}` : GZ;
          if (!hZ(ZZ)) continue;
          await oZ(pZ, ZZ, QZ);
          continue
        }
        const ZZ = fZ ? `${fZ}/${GZ}` : GZ;
        if (!(0, aZ.r)(ZZ) && !(0, sZ.c)(ZZ)) continue;
        const yZ = await pZ.getFile();
        QZ[ZZ] = (0, sZ.c)(ZZ) ? await MZ(yZ) : await yZ.text()
      }
    }
    async function nZ(ZZ) {
      const fZ = {};
      return await oZ(ZZ, "", fZ), fZ
    }

    function JZ(ZZ) {
      return !(!ZZ || ZZ !== ZZ.trim() || ZZ.startsWith("/") || ZZ.includes("\\") || ZZ.includes("\0")) && hZ(ZZ)
    }
    async function cZ(ZZ, fZ, QZ) {
      const aZ = fZ.split("/"),
        sZ = aZ[aZ.length - 1];
      let GZ = ZZ;
      for (let pZ = 0; pZ < aZ.length - 1; pZ++) GZ = await GZ.getDirectoryHandle(aZ[pZ], {
        create: QZ
      });
      return {
        dir: GZ,
        fileName: sZ
      }
    }
    async function bZ(ZZ, fZ, QZ) {
      if (!JZ(fZ)) throw new Error(`Refusing to write unsafe path: ${fZ}`);
      const {
        dir: aZ,
        fileName: sZ
      } = await cZ(ZZ, fZ, !0), GZ = await aZ.getFileHandle(sZ, {
        create: !0
      }), pZ = await GZ.createWritable();
      await pZ.write(QZ), await pZ.close()
    }
    async function AZ(ZZ, fZ, QZ) {
      const aZ = await async function(ZZ, fZ) {
        if (!JZ(fZ)) return null;
        try {
          const {
            dir: QZ,
            fileName: aZ
          } = await cZ(ZZ, fZ, !1), sZ = await QZ.getFileHandle(aZ), GZ = await sZ.getFile();
          return await GZ.text()
        } catch (QZ) {
          if (QZ instanceof DOMException && ("NotFoundError" === QZ.name || "NotAllowedError" === QZ.name)) return null;
          throw QZ
        }
      }(ZZ, fZ);
      aZ !== QZ && await bZ(ZZ, fZ, QZ)
    }
    async function WZ(ZZ, fZ, QZ) {
      if (!(0, aZ.r)(fZ) && !(0, sZ.c)(fZ)) throw new Error(`Refusing to write non-allowlisted path: ${fZ}`);
      if ((0, sZ.c)(fZ)) {
        if (await XZ(ZZ, fZ) === yZ) throw new Error(`Move the binary schematic ${fZ} outside the linked folder before syncing its placeholder`)
      }
      await bZ(ZZ, fZ, QZ)
    }
    async function SZ(ZZ, fZ) {
      if (!JZ(fZ)) throw new Error(`Refusing to remove unsafe path: ${fZ}`);
      try {
        const {
          dir: QZ,
          fileName: aZ
        } = await cZ(ZZ, fZ, !1);
        await QZ.removeEntry(aZ)
      } catch (QZ) {
        if (QZ instanceof DOMException && ("NotFoundError" === QZ.name || "NotAllowedError" === QZ.name)) return;
        throw QZ
      }
    }
    async function LZ(ZZ, fZ) {
      if (!JZ(fZ)) return null;
      try {
        const QZ = fZ.split("/");
        let aZ = ZZ;
        for (const ZZ of QZ) aZ = await aZ.getDirectoryHandle(ZZ);
        return aZ
      } catch (QZ) {
        if (QZ instanceof DOMException && ("NotFoundError" === QZ.name || "NotAllowedError" === QZ.name)) return null;
        throw QZ
      }
    }
    async function eZ(ZZ, fZ) {
      if ((0, aZ.r)(fZ) || (0, sZ.c)(fZ)) {
        if ((0, sZ.c)(fZ)) {
          if (await XZ(ZZ, fZ) === yZ) throw new Error(`Refusing to remove a binary schematic: ${fZ}`)
        }
        await SZ(ZZ, fZ)
      }
    }
    async function MZ(ZZ) {
      if (ZZ.size > 64) return yZ;
      const fZ = await ZZ.text();
      return Array.from(fZ).some((ZZ => {
        const fZ = ZZ.charCodeAt(0);
        return fZ < 9 || fZ > 13 && fZ < 32 || 65533 === fZ
      })) ? yZ : fZ
    }
    async function XZ(ZZ, fZ) {
      try {
        const {
          dir: QZ,
          fileName: aZ
        } = await cZ(ZZ, fZ, !1);
        return await MZ(await (await QZ.getFileHandle(aZ)).getFile())
      } catch (QZ) {
        if (QZ instanceof DOMException && "NotFoundError" === QZ.name) return null;
        throw QZ
      }
    }
    async function dZ(ZZ, fZ) {
      const QZ = await nZ(ZZ);
      for (const aZ of Object.keys(QZ)) aZ in fZ || (0, sZ.c)(aZ) || await eZ(ZZ, aZ);
      for (const [GZ, pZ] of Object.entries(fZ))((0, aZ.r)(GZ) || (0, sZ.c)(GZ)) && await WZ(ZZ, GZ, pZ)
    }

    function EZ(ZZ, fZ) {
      var QZ, aZ;
      let sZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const GZ = null !== (QZ = sZ.debounceMs) && void 0 !== QZ ? QZ : 300,
        pZ = null !== (aZ = sZ.pollMs) && void 0 !== aZ ? aZ : 1e3;
      let yZ = !1,
        rZ = null,
        NZ = null,
        gZ = null;
      const IZ = () => {
          yZ || (rZ && clearTimeout(rZ), rZ = setTimeout((() => {
            rZ = null, CZ()
          }), GZ))
        },
        CZ = async () => {
          if (!yZ) try {
            if (!await uZ(ZZ, "readwrite")) return;
            const QZ = await nZ(ZZ);
            yZ || fZ(QZ)
          } catch (QZ) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", QZ)
          }
        };
      CZ();
      const KZ = window.FileSystemObserver;
      if (KZ) try {
        gZ = new KZ((() => {
          IZ()
        })), gZ.observe(ZZ, {
          recursive: !0
        })
      } catch (vZ) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", vZ), gZ = null
      }
      return gZ || (NZ = setInterval((() => {
        IZ()
      }), pZ)), () => {
        yZ = !0, rZ && clearTimeout(rZ), NZ && clearInterval(NZ), gZ && gZ.disconnect()
      }
    }
  },
  42828: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => hZ
    });
    var aZ = QZ(1581),
      sZ = QZ(74),
      GZ = QZ(92),
      pZ = QZ(1509),
      yZ = QZ(1360),
      rZ = QZ.n(yZ),
      NZ = QZ(2333),
      gZ = QZ(1829),
      IZ = QZ(1590),
      CZ = QZ(1937),
      KZ = QZ(2237),
      vZ = QZ(1935),
      uZ = QZ(1902),
      qZ = QZ(1395);
    const zZ = 14;

    function hZ(ZZ) {
      let {
        className: fZ,
        triggerElementRef: QZ,
        options: yZ
      } = ZZ;
      const {
        t: hZ
      } = (0, pZ.J)(), [oZ, nZ] = (0, sZ.useState)(!1), [JZ, cZ] = (0, sZ.useState)({
        x: 0,
        y: 0
      }), bZ = (0, sZ.useRef)(null);
      (0, sZ.useEffect)((() => {
        let ZZ = null;
        const fZ = fZ => {
            ZZ = {
              x: fZ.clientX,
              y: fZ.clientY
            }
          },
          aZ = fZ => {
            if (null === ZZ || !(0, vZ.b)(ZZ, fZ)) return;
            ZZ = null;
            const QZ = zZ * (0, NZ.getRemInPx)();
            cZ({
              x: Math.min(fZ.clientX, window.innerWidth - QZ - 5),
              y: fZ.clientY
            }), nZ((ZZ => !ZZ))
          },
          sZ = ZZ => {
            var fZ;
            null !== (fZ = bZ.current) && void 0 !== fZ && fZ.contains(ZZ.relatedTarget) || nZ(!1)
          },
          GZ = QZ.current;
        return GZ.addEventListener("pointerdown", fZ), GZ.addEventListener("pointerup", aZ), GZ.addEventListener("mouseleave", sZ), () => {
          GZ.removeEventListener("pointerdown", fZ), GZ.removeEventListener("pointerup", aZ), GZ.removeEventListener("mouseleave", sZ)
        }
      }), [QZ]), (0, sZ.useEffect)((() => {
        if (oZ) return (0, KZ.d)("pointerdown", (ZZ => {
          !bZ.current || bZ.current.contains(ZZ.target) || QZ.current.contains(ZZ.target) || nZ(!1)
        }))
      }), [oZ, QZ]), (0, sZ.useLayoutEffect)((() => {
        if (!oZ || !bZ.current) return;
        const ZZ = bZ.current.getBoundingClientRect().height,
          fZ = Math.max(5, window.innerHeight - ZZ - 5);
        JZ.y > fZ && cZ({
          x: JZ.x,
          y: fZ
        })
      }), [oZ, JZ]), (0, IZ.p)("popup", bZ, (() => {
        nZ(!1)
      }), oZ);
      const AZ = yZ.filter((ZZ => !1 !== ZZ.show));
      return oZ && 0 !== AZ.length ? (0, GZ.createPortal)((0, qZ.jsx)(aZ.d, {
        level: 3,
        surface: "raised",
        ref: bZ,
        className: rZ()("FloatingActions", {
          [fZ]: fZ
        }),
        style: {
          width: `${zZ}rem`,
          top: JZ.y,
          left: JZ.x
        },
        children: AZ.map((ZZ => {
          let {
            icon: fZ,
            text: QZ,
            onPointerDown: aZ,
            analyticsClick: sZ
          } = ZZ;
          return (0, qZ.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: ZZ => {
              void 0 !== sZ && (0, CZ.reportAnalyticsClick)(sZ), aZ(ZZ), nZ(!1), ZZ.stopPropagation()
            },
            children: [(0, qZ.jsx)(gZ.d, {
              name: fZ
            }), (0, qZ.jsx)("div", {
              children: hZ(QZ)
            })]
          }, QZ)
        }))
      }), (0, uZ.b)()) : null
    }
  },
  42830: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ
    });
    var aZ = QZ(2671),
      sZ = QZ(4594),
      GZ = QZ(42838),
      pZ = QZ(42843);
    const yZ = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function rZ(ZZ, fZ) {
      return async () => function(ZZ, fZ, QZ) {
        return null === fZ ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : fZ.ok ? {
          message: {
            key: yZ[ZZ.type]
          },
          next: QZ
        } : {
          message: {
            fromServer: fZ.message
          },
          next: null
        }
      }(ZZ, await (0, GZ.h)(ZZ), fZ())
    }

    function NZ(ZZ) {
      return {
        kind: "act",
        icon: "gavel",
        text: "lobbyManageEntry:ban",
        destructive: !0,
        confirm: "lobbyManageEntry:banConfirm",
        analyticsClick: {
          id: "lobby_manage.ban",
          value: "profile_card"
        },
        run: rZ({
          type: "ban",
          name: ZZ
        }, (() => function(ZZ) {
          return {
            kind: "act",
            icon: "user-unlock",
            text: "lobbyManageEntry:unban",
            destructive: !1,
            confirm: null,
            analyticsClick: {
              id: "lobby_manage.unban",
              value: "profile_card"
            },
            run: rZ({
              type: "unban",
              name: ZZ
            }, (() => null))
          }
        }(ZZ)))
      }
    }

    function gZ(ZZ, fZ) {
      if (null === ZZ) return [];
      const QZ = [],
        aZ = function(ZZ, fZ) {
          var QZ, aZ;
          return null !== (QZ = null !== (aZ = ZZ.here.find((ZZ => ZZ.name === fZ))) && void 0 !== aZ ? aZ : ZZ.away.find((ZZ => ZZ.name === fZ))) && void 0 !== QZ ? QZ : null
        }(ZZ, fZ);
      var GZ, yZ;
      null !== aZ && void 0 !== aZ && aZ.can.kick && QZ.push((GZ = fZ, yZ = aZ.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: rZ({
          type: "kick",
          name: GZ
        }, (() => yZ ? NZ(GZ) : null))
      })), null !== aZ && void 0 !== aZ && aZ.can.ban && QZ.push(NZ(fZ));
      const gZ = null !== aZ && (0, pZ.k)(aZ).length > 0;
      let IZ = "lobbyManageEntry:manageLobby";
      return gZ && (IZ = "none" === aZ.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), QZ.push({
        kind: "leave",
        icon: "users-gear",
        text: IZ,
        destructive: !1,
        onClick: () => {
          (0, sZ.h)({
            page: "players",
            focusName: fZ,
            source: gZ ? "profile_card_role" : "profile_card"
          })
        }
      }), QZ
    }

    function IZ(ZZ) {
      var fZ;
      return gZ(null !== (fZ = aZ.c.get("lobbyManage")) && void 0 !== fZ ? fZ : null, ZZ)
    }
  },
  42838: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ,
      h: () => rZ
    });
    var aZ = QZ(1937),
      sZ = QZ(2671),
      GZ = QZ(2637);
    const pZ = 1e4;
    let yZ = 0;

    function rZ(ZZ) {
      const fZ = ++yZ;
      return new Promise((QZ => {
        const yZ = fZ => {
            rZ(), clearTimeout(NZ), !1 === (null === fZ || void 0 === fZ ? void 0 : fZ.ok) && (0, aZ.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ZZ.type
            }), QZ(fZ)
          },
          rZ = sZ.c.subscribe("lobbyManage", (ZZ => {
            const QZ = function(ZZ, fZ) {
              var QZ;
              return null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.results.find((ZZ => ZZ.requestId === fZ))) && void 0 !== QZ ? QZ : null
            }(ZZ, fZ);
            null !== QZ && yZ(QZ)
          })),
          NZ = setTimeout((() => {
            yZ(null)
          }), pZ);
        GZ.gameBridge.send("lobbyManage", {
          ...ZZ,
          requestId: fZ
        })
      }))
    }
    const NZ = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class gZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rZ;
        this.onChange = ZZ, this.sendAction = fZ, this.pending = new Map, this.statuses = new Map
      }
      send(ZZ, fZ, QZ) {
        var aZ;
        return this.statuses.delete(fZ), this.pending.set(fZ, (null !== (aZ = this.pending.get(fZ)) && void 0 !== aZ ? aZ : 0) + 1), this.sendAction(ZZ).then((ZZ => {
          var aZ;
          const sZ = null !== ZZ && void 0 !== ZZ ? ZZ : {
              requestId: -1,
              ok: !1,
              message: NZ
            },
            GZ = (null !== (aZ = this.pending.get(fZ)) && void 0 !== aZ ? aZ : 1) - 1;
          GZ > 0 ? this.pending.set(fZ, GZ) : this.pending.delete(fZ);
          const pZ = !sZ.ok || sZ.message.length > 0 ? sZ.message : null === QZ ? null : [QZ];
          return null !== pZ && this.statuses.set(fZ, {
            ok: sZ.ok,
            text: pZ,
            until: Date.now() + 4e3
          }), this.onChange(), sZ
        }))
      }
      show(ZZ, fZ) {
        this.statuses.set(ZZ, {
          ...fZ,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ZZ) {
        for (const [fZ, QZ] of this.statuses) QZ.until <= ZZ && this.statuses.delete(fZ)
      }
      nextDeadline() {
        let ZZ = null;
        for (const QZ of this.statuses.values()) {
          var fZ;
          ZZ = Math.min(null !== (fZ = ZZ) && void 0 !== fZ ? fZ : 1 / 0, QZ.until)
        }
        return ZZ
      }
      statusOf(ZZ, fZ) {
        const QZ = this.statuses.get(ZZ);
        return !QZ || QZ.until <= fZ ? null : {
          ok: QZ.ok,
          text: QZ.text
        }
      }
      isPending(ZZ) {
        return this.pending.has(ZZ)
      }
    }
  },
  42843: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      e: () => IZ,
      h: () => gZ,
      k: () => NZ,
      m: () => pZ,
      o: () => aZ,
      q: () => GZ
    });
    const aZ = 2;

    function sZ(ZZ, fZ, QZ) {
      const aZ = ZZ.filter((ZZ => ZZ.name !== fZ)),
        sZ = aZ.filter((ZZ => "none" === ZZ.role)).sort(((ZZ, fZ) => fZ.at - ZZ.at)),
        GZ = aZ.filter((ZZ => "none" !== ZZ.role)).sort(((ZZ, fZ) => QZ.indexOf(ZZ.role) - QZ.indexOf(fZ.role) || fZ.at - ZZ.at));
      return [...ZZ.some((ZZ => ZZ.name === fZ)) && null !== fZ ? [fZ] : [], ...[...sZ, ...GZ].map((ZZ => ZZ.name))]
    }

    function GZ(ZZ, fZ) {
      const QZ = ZZ.banned.map((ZZ => ZZ.name)),
        aZ = new Set(QZ);
      return {
        here: sZ(ZZ.here, fZ, ZZ.roles.map((ZZ => ZZ.role))),
        away: ZZ.away.filter((ZZ => !aZ.has(ZZ.name))).map((ZZ => ZZ.name)),
        banned: QZ
      }
    }

    function pZ(ZZ, fZ, QZ) {
      const aZ = new Set([...ZZ.here, ...ZZ.away, ...ZZ.banned]),
        sZ = GZ(fZ, QZ),
        pZ = fZ => {
          const QZ = sZ[fZ].filter((ZZ => !aZ.has(ZZ)));
          for (const ZZ of QZ) aZ.add(ZZ);
          return [...ZZ[fZ], ...QZ]
        };
      return {
        here: pZ("here"),
        away: pZ("away"),
        banned: pZ("banned")
      }
    }

    function yZ(ZZ, fZ) {
      const QZ = ZZ.here.find((ZZ => ZZ.name === fZ));
      if (QZ) return {
        section: "here",
        player: QZ
      };
      const aZ = ZZ.banned.find((ZZ => ZZ.name === fZ));
      if (aZ) return {
        section: "banned",
        bannedAt: aZ.at
      };
      const sZ = ZZ.away.find((ZZ => ZZ.name === fZ));
      return sZ ? {
        section: "away",
        player: sZ
      } : {
        section: "gone"
      }
    }
    const rZ = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function NZ(ZZ) {
      const fZ = ZZ.can.roles.filter((fZ => "none" !== fZ || "none" !== ZZ.role));
      return fZ.some((fZ => fZ !== ZZ.role)) ? fZ : []
    }

    function gZ(ZZ, fZ) {
      if ("banned" === ZZ.section) return {
        ...rZ,
        unban: !0
      };
      if ("gone" === ZZ.section) return rZ;
      const {
        player: QZ
      } = ZZ, aZ = "here" === ZZ.section, sZ = NZ(QZ), GZ = aZ && fZ && null !== QZ.gamemode && QZ.can.gamemode;
      return {
        gamemode: GZ,
        roles: sZ,
        fixedRole: 0 !== sZ.length || "none" === QZ.role && !GZ ? null : QZ.role,
        kick: aZ && QZ.can.kick,
        ban: QZ.can.ban,
        unban: !1
      }
    }

    function IZ(ZZ, fZ) {
      return ZZ.here.filter((ZZ => ZZ.name !== fZ && "none" === ZZ.role && ZZ.can.kick)).length
    }
  },
  43081: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      g: () => yZ
    });
    var aZ = QZ(74),
      sZ = QZ(4573),
      GZ = QZ(42838);

    function pZ() {
      const ZZ = (0, sZ.i)("lobbyManage"),
        [fZ, QZ] = (0, aZ.useReducer)((ZZ => ZZ + 1), 0),
        [pZ] = (0, aZ.useState)((() => new GZ.e(QZ)));
      return (0, aZ.useEffect)((() => {
        const ZZ = pZ.nextDeadline();
        if (null === ZZ) return;
        const fZ = setTimeout((() => {
          pZ.expire(Date.now()), QZ()
        }), Math.max(0, ZZ - Date.now()));
        return () => {
          clearTimeout(fZ)
        }
      })), (0, aZ.useMemo)((() => null === ZZ ? null : {
        state: ZZ,
        send: (ZZ, fZ, aZ) => {
          const sZ = pZ.send(ZZ, fZ, null !== aZ && void 0 !== aZ ? aZ : null);
          return QZ(), sZ
        },
        statusOf: ZZ => pZ.statusOf(ZZ, Date.now()),
        showStatus: (ZZ, fZ) => {
          pZ.show(ZZ, fZ)
        },
        isPending: ZZ => pZ.isPending(ZZ)
      }), [ZZ, fZ, pZ])
    }

    function yZ() {
      const [ZZ, fZ] = (0, aZ.useState)(new Map);
      return {
        get: fZ => ZZ.get(fZ),
        hold: (0, aZ.useCallback)(((ZZ, QZ, aZ) => {
          fZ((fZ => new Map(fZ).set(ZZ, QZ))), aZ.then((() => {
            fZ((fZ => {
              const QZ = new Map(fZ);
              return QZ.delete(ZZ), QZ
            }))
          }))
        }), [])
      }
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
  39594: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => AZ,
      d: () => cZ,
      f: () => bZ,
      g: () => vZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(92),
      yZ = QZ(1801),
      rZ = QZ(1909),
      NZ = QZ(1794),
      gZ = QZ(1590),
      IZ = QZ(1509),
      CZ = QZ(39598),
      KZ = QZ(1395);

    function vZ(ZZ) {
      const [fZ, QZ] = (0, GZ.useState)((() => (0, CZ.p)(ZZ)));
      return (0, GZ.useEffect)((() => (QZ((0, CZ.p)(ZZ)), (0, CZ.O)((() => {
        QZ((0, CZ.p)(ZZ))
      })))), [ZZ]), fZ
    }

    function uZ(ZZ, fZ) {
      "function" === typeof ZZ ? ZZ(fZ) : ZZ && (ZZ.current = fZ)
    }

    function qZ(ZZ) {
      let {
        tutorial: fZ,
        step: QZ,
        enabled: aZ = !0
      } = ZZ;
      const sZ = vZ(fZ);
      return aZ && sZ === QZ
    }

    function zZ(ZZ, fZ) {
      const QZ = (0, CZ.s)(ZZ),
        aZ = QZ.indexOf(fZ);
      return !QZ.slice(aZ + 1).some((fZ => (0, CZ.C)(ZZ, fZ)))
    }

    function hZ(ZZ, fZ, QZ, aZ) {
      let {
        tutorial: sZ,
        step: GZ,
        waitForClick: pZ = !1,
        onPrevious: yZ
      } = ZZ;
      const rZ = fZ && (0, CZ.z)(sZ, GZ),
        NZ = fZ && !zZ(sZ, GZ),
        IZ = pZ ? aZ : QZ;
      let KZ = null;
      rZ ? KZ = () => {
        null === yZ || void 0 === yZ || yZ(), (0, CZ.v)(sZ, GZ)
      } : NZ && (KZ = () => {
        (0, CZ.o)(sZ)
      }), (0, gZ.p)("popup", null !== IZ && void 0 !== IZ ? IZ : QZ, KZ, fZ && null !== IZ, null, rZ ? void 0 : "controller:menusSkipTutorial")
    }

    function oZ(ZZ) {
      let {
        tutorial: fZ,
        step: QZ,
        text: aZ,
        waitForClick: sZ = !1,
        onPrevious: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, IZ.J)(), yZ = zZ(fZ, QZ);
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, KZ.jsx)("div", {
          className: "TutorialStepText",
          children: aZ
        }), (0, KZ.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, CZ.z)(fZ, QZ) && (0, KZ.jsx)(rZ.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === GZ || void 0 === GZ || GZ(), (0, CZ.v)(fZ, QZ)
            },
            children: pZ("tutorial:back")
          }), !sZ && (0, KZ.jsx)(rZ.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, CZ.g)(QZ)
            },
            padDefaultFocus: !0,
            children: pZ(yZ ? "tutorial:done" : "tutorial:next")
          }), !yZ && (0, KZ.jsx)(rZ.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, CZ.o)(fZ)
            },
            children: pZ("tutorial:skip")
          })]
        })]
      })
    }
    const nZ = 6;

    function JZ(ZZ) {
      let {
        rect: fZ,
        margin: QZ
      } = ZZ;
      const aZ = Math.max(0, fZ.top - QZ),
        sZ = fZ.bottom + QZ,
        GZ = Math.max(0, fZ.left - QZ),
        pZ = fZ.right + QZ;
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: aZ
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sZ,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aZ,
            left: 0,
            width: GZ,
            height: sZ - aZ
          }
        }), (0, KZ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aZ,
            left: pZ,
            right: 0,
            height: sZ - aZ
          }
        })]
      })
    }

    function cZ(ZZ) {
      let {
        target: fZ,
        placement: QZ,
        boxRef: aZ,
        className: rZ,
        spotlight: gZ = !0,
        spotlightMargin: IZ = nZ,
        children: CZ
      } = ZZ;
      const {
        getArrowProps: vZ,
        getTooltipProps: uZ,
        setTooltipRef: qZ,
        setTriggerRef: zZ,
        update: hZ
      } = (0, yZ.b)({
        placement: QZ,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, IZ]
      });
      (0, GZ.useLayoutEffect)((() => {
        zZ(fZ)
      }), [fZ, zZ]);
      const oZ = function(ZZ, fZ) {
        const [QZ, aZ] = (0, GZ.useState)(null);
        return (0, GZ.useEffect)((() => {
          if (!fZ || !ZZ) return void aZ(null);
          let QZ = 0,
            sZ = null;
          const GZ = () => {
            const fZ = ZZ.getBoundingClientRect();
            sZ && fZ.left === sZ.left && fZ.top === sZ.top && fZ.width === sZ.width && fZ.height === sZ.height || (sZ = fZ, aZ(fZ)), QZ = requestAnimationFrame(GZ)
          };
          return GZ(), () => {
            cancelAnimationFrame(QZ)
          }
        }), [ZZ, fZ]), QZ
      }(fZ, gZ);
      (0, GZ.useEffect)((() => {
        null === hZ || void 0 === hZ || hZ()
      }), [oZ, hZ]), (0, GZ.useEffect)((() => {
        if (gZ || !fZ || !hZ) return;
        const ZZ = new ResizeObserver((() => {
          hZ()
        }));
        return ZZ.observe(fZ), fZ.parentElement && ZZ.observe(fZ.parentElement), () => {
          ZZ.disconnect()
        }
      }), [fZ, gZ, hZ]), (0, GZ.useEffect)((() => {
        gZ && (null === fZ || void 0 === fZ || fZ.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [fZ, gZ]);
      const cZ = (0, GZ.useCallback)((ZZ => {
        qZ(ZZ), aZ && (aZ.current = ZZ)
      }), [qZ, aZ]);
      return (0, pZ.createPortal)((0, KZ.jsxs)(KZ.Fragment, {
        children: [oZ && (0, KZ.jsx)(JZ, {
          rect: oZ,
          margin: IZ
        }), (0, KZ.jsxs)("div", {
          ref: cZ,
          ...uZ({
            className: sZ()("tooltip-container SmallTextLight TutorialStep", rZ)
          }),
          children: [CZ, (0, KZ.jsx)("div", {
            ...vZ({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, NZ.n)())
    }
    const bZ = (0, GZ.forwardRef)((function(ZZ, fZ) {
      let {
        placement: QZ = "right",
        children: aZ,
        ...sZ
      } = ZZ;
      const pZ = qZ(sZ),
        yZ = (0, GZ.useRef)(null),
        rZ = (0, GZ.useRef)(null);
      hZ(sZ, pZ, yZ, rZ);
      const [NZ, gZ] = (0, GZ.useState)(null), IZ = aZ.ref, CZ = (0, GZ.useCallback)((ZZ => {
        rZ.current = ZZ, gZ(ZZ), uZ(fZ, ZZ), uZ(IZ, ZZ)
      }), [fZ, IZ]);
      return (0, KZ.jsxs)(KZ.Fragment, {
        children: [(0, GZ.cloneElement)(aZ, {
          ref: CZ
        }), pZ && (0, KZ.jsx)(cZ, {
          target: NZ,
          placement: QZ,
          boxRef: yZ,
          children: (0, KZ.jsx)(oZ, {
            ...sZ
          })
        })]
      })
    }));

    function AZ(ZZ) {
      const fZ = qZ(ZZ),
        QZ = (0, GZ.useRef)(null);
      return hZ(ZZ, fZ, QZ, null), fZ ? (0, pZ.createPortal)((0, KZ.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, KZ.jsx)("div", {
          ref: QZ,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, KZ.jsx)(oZ, {
            ...ZZ
          })
        })
      }), (0, NZ.n)()) : null
    }
  },
  43049: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(2680),
      sZ = QZ(2671),
      GZ = QZ(2637);

    function pZ() {
      var ZZ, fZ;
      const QZ = null === (ZZ = sZ.c.get("shopInfo")) || void 0 === ZZ || null === (fZ = ZZ[aZ.l]) || void 0 === fZ ? void 0 : fZ.items[aZ.m];
      !QZ || QZ.hidden ? GZ.gameBridge.send("sendChatMessage", {
        hg: "//export",
        channelName: null
      }) : GZ.gameBridge.send("buyShopItem", {
        categoryKey: aZ.l,
        itemKey: aZ.m,
        userInput: ""
      })
    }
  },
  39598: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      C: () => WZ,
      D: () => iZ,
      G: () => HZ,
      J: () => PZ,
      L: () => tZ,
      O: () => UZ,
      c: () => rZ,
      g: () => eZ,
      k: () => yZ,
      o: () => EZ,
      p: () => SZ,
      s: () => cZ,
      v: () => dZ,
      z: () => XZ
    });
    var aZ = QZ(34);
    const sZ = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      GZ = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      pZ = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      yZ = GZ.filter((ZZ => "docsButton" !== ZZ)),
      rZ = pZ.filter((ZZ => "aiHelperButton" !== ZZ)),
      NZ = "codeEditorTutorials",
      gZ = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      IZ = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let CZ = null,
      KZ = null;
    const vZ = new Set,
      uZ = new Set;
    let qZ = null;
    const zZ = new Set,
      hZ = new Set;

    function oZ() {
      hZ.forEach((ZZ => {
        ZZ()
      }))
    }

    function nZ() {
      if (!CZ) {
        const ZZ = aZ.j.getItem(NZ);
        CZ = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ZZ && null !== ZZ ? ZZ : {}
        }
      }
      return CZ
    }

    function JZ(ZZ) {
      const fZ = nZ();
      fZ[ZZ] || (CZ = {
        ...fZ,
        [ZZ]: !0
      }, aZ.j.setItem(NZ, CZ))
    }

    function cZ(ZZ) {
      return "docsOverview" === ZZ ? GZ : "aiHelperOverview" === ZZ ? pZ : KZ ? sZ[KZ] : []
    }

    function bZ(ZZ) {
      return ("worldCodeButton" !== ZZ || !nZ().worldCodeIntroShown) && !zZ.has(ZZ)
    }

    function AZ(ZZ) {
      var fZ;
      return (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ ? qZ.stepsDone : vZ
    }

    function WZ(ZZ, fZ) {
      if (! function(ZZ) {
          return qZ ? qZ.name === ZZ : "welcome" === ZZ
        }(ZZ) || !bZ(fZ) || AZ(ZZ).has(fZ)) return !1;
      if (qZ) return !0;
      const QZ = gZ[fZ];
      return QZ ? !nZ()[QZ] || uZ.has(fZ) : !nZ()[IZ[ZZ]]
    }

    function SZ(ZZ) {
      var fZ;
      return null !== (fZ = cZ(ZZ).find((fZ => WZ(ZZ, fZ)))) && void 0 !== fZ ? fZ : null
    }

    function LZ(ZZ) {
      var fZ;
      JZ(IZ[ZZ]), (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ && (qZ = null)
    }

    function eZ(ZZ) {
      const fZ = (qZ ? [qZ.name] : ["welcome", "docsOverview"]).find((fZ => SZ(fZ) === ZZ));
      if (!fZ) return;
      AZ(fZ).add(ZZ);
      const QZ = gZ[ZZ];
      QZ && (JZ(QZ), qZ || uZ.add(ZZ)), null === SZ(fZ) && LZ(fZ), oZ()
    }

    function MZ(ZZ, fZ) {
      const QZ = cZ(ZZ),
        aZ = AZ(ZZ);
      for (let sZ = QZ.indexOf(fZ) - 1; sZ >= 0; sZ--)
        if (aZ.has(QZ[sZ]) && bZ(QZ[sZ])) return QZ[sZ];
      return null
    }

    function XZ(ZZ, fZ) {
      return null !== MZ(ZZ, fZ)
    }

    function dZ(ZZ, fZ) {
      const QZ = MZ(ZZ, fZ);
      QZ && (AZ(ZZ).delete(QZ), oZ())
    }

    function EZ(ZZ) {
      LZ(ZZ), "welcome" === ZZ && cZ("welcome").forEach((ZZ => {
        const fZ = gZ[ZZ];
        fZ && JZ(fZ)
      })), oZ()
    }

    function tZ(ZZ) {
      qZ = {
        name: ZZ,
        stepsDone: new Set
      }, oZ()
    }

    function iZ() {
      (qZ || 0 !== vZ.size || 0 !== uZ.size) && (qZ = null, vZ.clear(), uZ.clear(), oZ())
    }

    function HZ(ZZ, fZ) {
      const QZ = fZ ? ZZ : KZ === ZZ ? null : KZ;
      QZ !== KZ && (KZ = QZ, oZ())
    }

    function PZ(ZZ, fZ) {
      zZ.has(ZZ) === fZ && (fZ ? zZ.delete(ZZ) : zZ.add(ZZ), oZ())
    }

    function UZ(ZZ) {
      return hZ.add(ZZ), () => {
        hZ.delete(ZZ)
      }
    }
  },
  42202: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => gZ,
      E: () => IZ,
      G: () => oZ,
      J: () => zZ,
      L: () => hZ,
      P: () => JZ,
      b: () => sZ,
      f: () => vZ,
      j: () => pZ,
      m: () => uZ,
      q: () => nZ,
      r: () => CZ,
      t: () => cZ,
      w: () => GZ
    });
    var aZ = QZ(2586);
    const sZ = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function GZ(ZZ) {
      return (0, aZ.o)(ZZ.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function pZ(ZZ, fZ) {
      const {
        numLines: QZ,
        charsPerLine: aZ
      } = sZ[fZ];
      return bZ(ZZ, QZ, aZ, !1)
    }
    const yZ = 7 / 8,
      rZ = .25,
      NZ = 8;

    function gZ(ZZ, fZ) {
      return {
        width: Math.min(ZZ, NZ) - 2 * rZ,
        height: Math.min(fZ, NZ) - 2 * rZ
      }
    }

    function IZ(ZZ, fZ, QZ) {
      const aZ = gZ(ZZ, fZ),
        {
          numLines: GZ,
          charsPerLine: pZ
        } = sZ[QZ];
      return {
        numLines: Math.max(1, Math.floor(GZ / yZ * aZ.height)),
        charsPerLine: Math.max(1, Math.floor(pZ * aZ.width))
      }
    }

    function CZ(ZZ, fZ, QZ, aZ) {
      const {
        numLines: sZ,
        charsPerLine: GZ
      } = IZ(QZ, aZ, fZ);
      return bZ(ZZ, sZ, GZ, !1)
    }
    const KZ = Math.max(...sZ.map(((ZZ, fZ) => {
        const {
          numLines: QZ,
          charsPerLine: aZ
        } = IZ(NZ, NZ, fZ);
        return QZ * (3 * aZ + 1)
      }))),
      vZ = (Math.max(17e3, KZ + 1e3), 32e3);

    function uZ(ZZ) {
      return ZZ.slice(0, vZ)
    }
    const qZ = 512e3,
      zZ = 64,
      hZ = qZ;

    function oZ(ZZ) {
      const fZ = Math.max(0, hZ - ZZ);
      return Math.min(qZ, fZ)
    }

    function nZ(ZZ, fZ) {
      return ZZ.slice(0, oZ(fZ))
    }
    const JZ = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      sg: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function cZ(ZZ, fZ) {
      const {
        numLines: QZ,
        charsPerLine: aZ
      } = JZ[fZ];
      return bZ(ZZ, QZ, aZ, !1)
    }

    function bZ(ZZ, fZ, QZ, aZ, sZ) {
      (sZ || aZ) && (ZZ = ZZ.slice(0, null !== sZ && void 0 !== sZ ? sZ : fZ * QZ));
      const GZ = ZZ.split("\n");
      if (GZ.length > fZ && GZ.splice(fZ, GZ.length - fZ), !aZ)
        for (let pZ = 0; pZ < GZ.length; pZ++) {
          const ZZ = GZ[pZ];
          ZZ.length > QZ && (GZ[pZ] = ZZ.substring(0, QZ), GZ.length < fZ && GZ.splice(pZ + 1, 0, ZZ.substring(QZ)))
        }
      return GZ.join("\n")
    }
  },
  43118: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return null === ZZ || null === fZ ? ZZ === fZ : ZZ[0] === fZ[0] && ZZ[1] === fZ[1] && ZZ[2] === fZ[2]
    }

    function sZ(ZZ) {
      return [ZZ[0] + .5, ZZ[1] + .5, ZZ[2] + .5]
    }
    QZ.d(fZ, {
      c: () => sZ,
      g: () => aZ
    })
  },
  43052: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      e: () => yZ
    });
    const aZ = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      sZ = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      GZ = {
        files: {
          "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\nexport function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void) {\n\tconst block = api.getBlock(x, y, z)\n\tif (block !== "Unloaded") {\n\t\tonLoaded()\n\t\treturn\n\t}\n\n\tsetTimeout(() => {\n\t\tforceLoadChunk(x, y, z, onLoaded)\n\t}, 100)\n}\n',
          "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk"\nexport { randomInt, shuffleArray, getRandomItem } from "./random"\n',
          "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\nexport function randomInt(min: number, max: number, includeMax: boolean = false): number {\n\treturn Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min\n}\n\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\nexport function shuffleArray<T>(array: T[]): T[] {\n\tfor (let i = 0; i < array.length; i++) {\n\t\tconst j = randomInt(i, array.length)\n\t\t;[array[i], array[j]] = [array[j], array[i]]\n\t}\n\treturn array\n}\n\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\nexport function getRandomItem<T extends readonly any[]>(array: T): T[number]\nexport function getRandomItem<T>(array: readonly T[] | T[]): T | undefined {\n\treturn array[randomInt(0, array.length)]\n}\n",
          "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number = 1\nlet nextIntervalId: number = 1\ntype Callback = {\n\tcallback: () => void\n\tcallAt: number\n\tinterval?: number\n\tplayerId?: PlayerId\n}\nconst timeouts: Record<TimeoutId, Callback> = {}\nconst intervals: Record<IntervalId, Callback> = {}\n\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\nexport function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId {\n\tconst id = nextTimeoutId++\n\ttimeouts[id] = { callback, callAt: api.now() + delay, playerId }\n\treturn id as TimeoutId\n}\n\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\nexport function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId {\n\tconst id = nextIntervalId++\n\tintervals[id] = { callback, callAt: api.now() + interval, interval, playerId }\n\treturn id as IntervalId\n}\n\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\nexport function clearTimeout(id: TimeoutId) {\n\tdelete timeouts[id]\n}\n\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\nexport function clearInterval(id: IntervalId) {\n\tdelete intervals[id]\n}\n\nexport function handleTimers() {\n\tconst now = api.now()\n\tfor (const timeoutId in timeouts) {\n\t\tconst callback = timeouts[timeoutId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (!callback.playerId || api.checkValid(callback.playerId)) {\n\t\t\t\ttry {\n\t\t\t\t\tcallback.callback()\n\t\t\t\t} catch (e) {\n\t\t\t\t\tapi.log(`Error in timeout callback ${timeoutId}: ${e}`)\n\t\t\t\t}\n\t\t\t}\n\t\t\tdelete timeouts[timeoutId]\n\t\t}\n\t}\n\tfor (const intervalId in intervals) {\n\t\tconst callback = intervals[intervalId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (callback.playerId && !api.checkValid(callback.playerId)) {\n\t\t\t\tdelete intervals[intervalId]\n\t\t\t\tcontinue\n\t\t\t}\n\n\t\t\ttry {\n\t\t\t\tcallback.callback()\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error in interval callback ${intervalId}: ${e}`)\n\t\t\t}\n\t\t\tcallback.callAt += callback.interval\n\t\t}\n\t}\n}\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearInterval: () => clearInterval,\n  clearTimeout: () => clearTimeout,\n  forceLoadChunk: () => forceLoadChunk,\n  getRandomItem: () => getRandomItem,\n  randomInt: () => randomInt,\n  setInterval: () => setInterval,\n  setTimeout: () => setTimeout,\n  shuffleArray: () => shuffleArray\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:timers.ts\nvar nextTimeoutId = 1;\nvar nextIntervalId = 1;\nvar timeouts = {};\nvar intervals = {};\nfunction setTimeout(callback, delay, playerId) {\n  const id = nextTimeoutId++;\n  timeouts[id] = { callback, callAt: api.now() + delay, playerId };\n  return id;\n}\nfunction setInterval(callback, interval, playerId) {\n  const id = nextIntervalId++;\n  intervals[id] = { callback, callAt: api.now() + interval, interval, playerId };\n  return id;\n}\nfunction clearTimeout(id) {\n  delete timeouts[id];\n}\nfunction clearInterval(id) {\n  delete intervals[id];\n}\nfunction handleTimers() {\n  const now = api.now();\n  for (const timeoutId in timeouts) {\n    const callback = timeouts[timeoutId];\n    if (callback.callAt <= now) {\n      if (!callback.playerId || api.checkValid(callback.playerId)) {\n        try {\n          callback.callback();\n        } catch (e) {\n          api.log(`Error in timeout callback ${timeoutId}: ${e}`);\n        }\n      }\n      delete timeouts[timeoutId];\n    }\n  }\n  for (const intervalId in intervals) {\n    const callback = intervals[intervalId];\n    if (callback.callAt <= now) {\n      if (callback.playerId && !api.checkValid(callback.playerId)) {\n        delete intervals[intervalId];\n        continue;\n      }\n      try {\n        callback.callback();\n      } catch (e) {\n        api.log(`Error in interval callback ${intervalId}: ${e}`);\n      }\n      callback.callAt += callback.interval;\n    }\n  }\n}\n\n// world-code-plugin:chunk.ts\nfunction forceLoadChunk(x, y, z, onLoaded) {\n  const block = api.getBlock(x, y, z);\n  if (block !== "Unloaded") {\n    onLoaded();\n    return;\n  }\n  setTimeout(() => {\n    forceLoadChunk(x, y, z, onLoaded);\n  }, 100);\n}\n\n// world-code-plugin:random.ts\nfunction randomInt(min, max, includeMax = false) {\n  return Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min;\n}\nfunction shuffleArray(array) {\n  for (let i = 0; i < array.length; i++) {\n    const j = randomInt(i, array.length);\n    [array[i], array[j]] = [array[j], array[i]];\n  }\n  return array;\n}\nfunction getRandomItem(array) {\n  return array[randomInt(0, array.length)];\n}\n\n// world-code-plugin:index.ts\ntick = () => {\n  handleTimers();\n};\n',
        types: 'import { PlayerId } from \'@bloxd\';\n\ndeclare const __brand: unique symbol;\ntype Branded<T, B> = T & {\n    [__brand]: B;\n};\ntype TimeoutId = Branded<number, "TimeoutId">;\ntype IntervalId = Branded<number, "IntervalId">;\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\ndeclare function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId;\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\ndeclare function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId;\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\ndeclare function clearTimeout(id: TimeoutId): void;\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\ndeclare function clearInterval(id: IntervalId): void;\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\ndeclare function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void): void;\n\n/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\ndeclare function randomInt(min: number, max: number, includeMax?: boolean): number;\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\ndeclare function shuffleArray<T>(array: T[]): T[];\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\ndeclare function getRandomItem<T extends readonly any[]>(array: T): T[number];\n\nexport { clearInterval, clearTimeout, forceLoadChunk, getRandomItem, randomInt, setInterval, setTimeout, shuffleArray };\nexport type { IntervalId, TimeoutId };\n'
      },
      pZ = {
        files: {
          "MapVoter.ts": 'import { PlayerId } from "@bloxd"\nimport { BaseMapInfo, BaseTeamInfo } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { shuffleArray, getRandomItem, setTimeout } from "@plugins/helpers"\n\nconst MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__"\nconst MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_"\n\nconst MAP_OPTION_COUNT = 4\n\nexport class MapVoter<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tprivate possibleMapOptions: MapInfo[] = []\n\tprivate mapVotes: Record<PlayerId, MapInfo["name"]> = {}\n\tprivate mapVotingActive: boolean = false\n\n\tconstructor(\n\t\treadonly maps: readonly MapInfo[],\n\t\treadonly players: Record<PlayerId, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {}\n\n\tcreateMapVoting(): void {\n\t\tif (this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = true\n\t\tapi.configureShopCategory(MAP_VOTING_CATEGORY, {\n\t\t\tcustomTitle: "Map Voting",\n\t\t\tsortPriority: 0.5,\n\t\t})\n\n\t\t// Delete previous map options\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\n\t\tconst possibleOptions = this.maps.slice()\n\t\tshuffleArray(possibleOptions)\n\t\tthis.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT)\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\timage: map.icon,\n\t\t\t\tcustomTitle: map.name,\n\t\t\t\tcanBuy: true,\n\t\t\t\tbuyButtonText: "Votes: 0",\n\t\t\t})\n\t\t}\n\n\t\tsetTimeout(() => {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t}\n\t\t}, 100)\n\t}\n\n\tonMapVote(playerId: PlayerId, categoryKey: string, shopItemKey: string) {\n\t\tif (categoryKey !== MAP_VOTING_CATEGORY) {\n\t\t\treturn\n\t\t}\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tif (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n\t\t\treturn\n\t\t}\n\t\tconst mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "")\n\t\tif (\n\t\t\t!this.possibleMapOptions.some((map) => {\n\t\t\t\treturn map.name === mapName\n\t\t\t})\n\t\t) {\n\t\t\treturn\n\t\t}\n\t\tconst hadVotedBefore = !!this.mapVotes[playerId]\n\t\tthis.mapVotes[playerId] = mapName\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tthis.updateMapCountsForEveryone()\n\t\tif (!hadVotedBefore) {\n\t\t\tapi.openShop(playerId, true)\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tsetTimeout(\n\t\t\t() => {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t},\n\t\t\t100,\n\t\t\tplayerId,\n\t\t)\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tdelete this.mapVotes[playerId]\n\t\tthis.updateMapCountsForEveryone()\n\t}\n\n\tprivate updateMapCountsForEveryone() {\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tconst votes = Object.values(this.mapVotes).filter((v) => {\n\t\t\t\treturn v === map.name\n\t\t\t}).length\n\t\t\tapi.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tbuyButtonText: `Votes: ${votes}`,\n\t\t\t})\n\t\t}\n\t}\n\tprivate updateMapVotingForPlayer(playerId: PlayerId) {\n\t\tapi.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n\t\t\tredDot: !this.mapVotes[playerId],\n\t\t})\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tcanBuy: this.mapVotes[playerId] !== map.name,\n\t\t\t\tisSelected: this.mapVotes[playerId] === map.name,\n\t\t\t})\n\t\t}\n\t}\n\n\tendMapVoting() {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = false\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\t\tthis.possibleMapOptions = []\n\t\tthis.mapVotes = {}\n\t}\n\n\tchooseMap(): MapInfo {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn null\n\t\t}\n\t\tconst votedPlayers = Object.keys(this.mapVotes)\n\t\tif (votedPlayers.length === 0) {\n\t\t\treturn getRandomItem(this.possibleMapOptions)\n\t\t}\n\n\t\tconst randomPlayer = getRandomItem(votedPlayers)\n\t\tconst choice = this.mapVotes[randomPlayer]\n\t\treturn this.maps.find((map) => {\n\t\t\treturn map.name === choice\n\t\t})\n\t}\n}\n',
          "SessionBasedGame.ts": 'import { BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions, MapSource } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { BlockName, CustomTextStyling, PlayerId, Pos } from "@bloxd"\nimport { style, getDimensions, getLowHigh, displayMs, getSourceRect } from "./helpers"\nimport { forceLoadChunk, setInterval, setTimeout, shuffleArray, getRandomItem } from "@plugins/helpers"\nimport { MapVoter } from "./MapVoter"\n\nexport class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n\tgamePhase: "beforeGame" | "inGame" | "gameFinished" = "beforeGame"\n\tprivate startingRound = false\n\tprivate players: Record<PlayerId, Player> = {}\n\tmap: MapInfo | null = null\n\tprivate gameStartTime: number = 0\n\tprivate startGameAt: number = Infinity\n\tprivate endGameAt: number = Infinity\n\tprivate mapVoter: MapVoter<TeamInfo, MapInfo>\n\t/** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n\tprivate mapLoadGeneration = 0\n\n\tmessageColours = {\n\t\terror: "#ff0000",\n\t\tsuccess: "#00ff00",\n\t\tinfo: "#ffffff",\n\t}\n\n\tprivate get playersForFullLobby() {\n\t\treturn this.gameOptions.teams.reduce((a, b) => {\n\t\t\treturn a + b.maxPlayers\n\t\t}, 0)\n\t}\n\n\tprivate get playerCount() {\n\t\treturn Object.keys(this.players).length\n\t}\n\n\tconstructor(readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>) {\n\t\tthis.mapVoter = new MapVoter(this.gameOptions.maps, this.players)\n\t\tthis.resetGame(false)\n\t\tsetInterval(() => {\n\t\t\tthis.sendRightInfoText()\n\t\t}, 1000)\n\t}\n\n\t/**\n\t * Gets the player object for a given player ID.\n\t * @param playerId The player ID to get the player for\n\t */\n\tgetPlayer(playerId: PlayerId) {\n\t\treturn this.players[playerId]\n\t}\n\n\t/**\n\t * Gets all the players in the game, including spectators.\n\t * @returns An iterator of all the players in the game.\n\t */\n\t*getPlayers(): Generator<Player> {\n\t\tfor (const playerId in this.players) {\n\t\t\tyield this.players[playerId]\n\t\t}\n\t}\n\n\tgetStartingInText(): string | CustomTextStyling {\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn []\n\t\t}\n\t\tconst timeLeft = this.startGameAt - api.now()\n\t\tif (timeLeft < 0) {\n\t\t\treturn []\n\t\t}\n\t\treturn [\n\t\t\t...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n\t\t\t" ",\n\t\t\t...style(`${displayMs(timeLeft)}`, timeLeft < 10_000 ? this.messageColours.success : this.messageColours.info),\n\t\t]\n\t}\n\t/**\n\t * Gives all players coloured armour based on their team name. Spectators will get black armour.\n\t * If their team name is not a valid colour, they will be skipped.\n\t */\n\tgiveColouredArmourToEveryone() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tconst prefix = player.team ? player.team.name : "Black"\n\t\t\ttry {\n\t\t\t\tapi.setItemSlot(playerId, 46, `${prefix} Wood Helmet`)\n\t\t\t\tapi.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`)\n\t\t\t\tapi.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`)\n\t\t\t\tapi.setItemSlot(playerId, 49, `${prefix} Wood Leggings`)\n\t\t\t\tapi.setItemSlot(playerId, 50, `${prefix} Wood Boots`)\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error giving coloured armour to player ${playerId}: ${e}`)\n\t\t\t}\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tthis.players[playerId] = new this.gameOptions.playerConstructor(playerId, this)\n\t\tthis.mapVoter.onPlayerJoin(playerId)\n\t\tthis.updateTimeTillStart()\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.players[playerId]) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst requestedTeam = this.players[playerId].requestedTeam\n\t\t\tif (requestedTeam) {\n\t\t\t\tthis.placeTeamPad(requestedTeam.name, false)\n\t\t\t}\n\t\t}\n\t\tdelete this.players[playerId]\n\t\tthis.checkWin()\n\t\tthis.mapVoter.onPlayerLeave(playerId)\n\t}\n\n\tonPlayerDie(playerId: PlayerId) {\n\t\tthis.checkWin()\n\t}\n\n\tcheckWin() {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tconst teamsAlive = this.getTeamsAlive()\n\t\tif (teamsAlive.length === 1) {\n\t\t\tthis.makeTeamWin(teamsAlive[0])\n\t\t}\n\t}\n\n\tonPlayerChat(playerId: PlayerId, message: string) {\n\t\treturn this.players[playerId].onMessage()\n\t}\n\n\tonPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string) {\n\t\tthis.mapVoter.onMapVote(playerId, categoryKey, itemKey)\n\t}\n\n\t/**\n\t * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n\t * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n\t */\n\tonPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined {\n\t\tif (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n\t\t\treturn "preventDamage"\n\t\t}\n\t\treturn undefined\n\t}\n\n\ttick() {\n\t\tthis.checkGameTransition()\n\t}\n\n\tprivate getTeamsAlive() {\n\t\tconst teamsAlive: TeamInfo[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.team && !teamsAlive.includes(player.team)) {\n\t\t\t\tteamsAlive.push(player.team)\n\t\t\t}\n\t\t}\n\t\treturn teamsAlive\n\t}\n\n\tprivate updateTimeTillStart() {\n\t\tif (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n\t\t\tthis.setStartGame(this.gameOptions.fullLobbyStartInSecs)\n\t\t}\n\t}\n\n\tprivate setStartGame(startInSecs: number) {\n\t\tconst newStartAt = api.now() + startInSecs * 1000\n\t\tthis.startGameAt = Math.min(this.startGameAt, newStartAt)\n\t\tapi.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info))\n\t}\n\n\tprivate checkGameTransition() {\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst timeLeft = this.startGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tif (this.playerCount < 2) {\n\t\t\t\t\tapi.broadcastMessage(style("Not enough players to start game", this.messageColours.error))\n\t\t\t\t\tthis.startGameAt = Infinity\n\t\t\t\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\t\t\t} else {\n\t\t\t\t\tthis.startGame()\n\t\t\t\t}\n\t\t\t\treturn\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t} else {\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tif (this.gamePhase === "gameFinished") {\n\t\t\tconst timeLeft = this.endGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tthis.resetGame(true)\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate sendRightInfoText() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId])\n\t\t\tif (rightInfoText) {\n\t\t\t\tapi.setClientOption(playerId, "RightInfoText", rightInfoText)\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate loadMap(source: MapSource) {\n\t\tconst rect = getSourceRect(source)\n\t\tconst mapDimensions = getDimensions(rect)\n\t\tconst { low: mapLow } = getLowHigh(rect)\n\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst generation = ++this.mapLoadGeneration\n\t\tconst isCurrent = () => {\n\t\t\treturn generation === this.mapLoadGeneration\n\t\t}\n\n\t\tfor (let x = 0; x < mapDimensions.l; x += 32) {\n\t\t\tfor (let y = 0; y < mapDimensions.w; y += 32) {\n\t\t\t\tfor (let z = 0; z < mapDimensions.h; z += 32) {\n\t\t\t\t\tconst mapChunkPos: Pos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z]\n\t\t\t\t\tconst playAreaChunkPos: Pos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z]\n\n\t\t\t\t\tif (source.schematic !== undefined) {\n\t\t\t\t\t\tapi.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t} else {\n\t\t\t\t\t\tforceLoadChunk(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n\t\t\t\t\t\t\tif (isCurrent()) {\n\t\t\t\t\t\t\t\tapi.copyChunk(mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t})\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\n\t\t// Replace the rest of the play area with air\n\t\tconst mapEnd: Pos = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h]\n\t\tclearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent)\n\t}\n\n\tprivate startGame() {\n\t\tapi.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\n\t\tthis.assignTeams()\n\n\t\tthis.map = null\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.map = this.mapVoter.chooseMap()\n\t\t\tthis.mapVoter.endMapVoting()\n\t\t}\n\n\t\tif (!this.map) {\n\t\t\tthis.map = getRandomItem(this.gameOptions.maps)\n\t\t}\n\n\t\t// finally: a throw here leaves the game in beforeGame, and a startingRound stuck true\n\t\t// would fade every player in the lobby it resets to\n\t\tthis.startingRound = true\n\t\ttry {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\tif (this.players[playerId].team) {\n\t\t\t\t\tthis.players[playerId].startPlaying()\n\t\t\t\t} else {\n\t\t\t\t\tthis.players[playerId].startSpectating()\n\t\t\t\t}\n\t\t\t}\n\n\t\t\tthis.loadMap(this.map.source)\n\n\t\t\tthis.gameStartTime = api.now()\n\t\t\tthis.gamePhase = "inGame"\n\t\t} finally {\n\t\t\tthis.startingRound = false\n\t\t}\n\t\tthis.gameOptions.onStart()\n\t}\n\n\t/**\n\t * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n\t * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n\t * along the way need fading too.\n\t */\n\tspectatorsAreFaded(): boolean {\n\t\treturn this.startingRound || this.gamePhase === "inGame"\n\t}\n\n\tprivate assignTeams() {\n\t\tconst teamCounts = Object.fromEntries(\n\t\t\tthis.gameOptions.teams.map((team) => {\n\t\t\t\treturn [team.name, 0]\n\t\t\t}),\n\t\t) as Record<string, number>\n\t\tconst requestedPlayers: PlayerId[] = []\n\t\tconst unrequestedPlayers: PlayerId[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\trequestedPlayers.push(playerId)\n\t\t\t} else {\n\t\t\t\tunrequestedPlayers.push(playerId)\n\t\t\t}\n\t\t}\n\t\tshuffleArray(unrequestedPlayers)\n\t\tconst playerIds = [...requestedPlayers, ...unrequestedPlayers]\n\t\tfor (const playerId of playerIds) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\tplayer.team = player.requestedTeam\n\t\t\t\tteamCounts[player.requestedTeam.name]++\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tlet smallestTeamPlayers = Infinity\n\t\t\tlet smallestTeam: TeamInfo | null = null\n\t\t\tfor (const team of this.gameOptions.teams) {\n\t\t\t\tconst numOnTeam = teamCounts[team.name]\n\t\t\t\tif (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n\t\t\t\t\tsmallestTeamPlayers = numOnTeam\n\t\t\t\t\tsmallestTeam = team\n\t\t\t\t}\n\t\t\t}\n\t\t\tif (smallestTeam === null) {\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tthis.players[playerId].team = smallestTeam\n\t\t\tteamCounts[smallestTeam.name]++\n\t\t}\n\t}\n\n\t/**\n\t * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n\t * Automatically called when there is only one team left.\n\t * @param winningTeam - The team object that won the game.\n\t */\n\tmakeTeamWin(winningTeam: TeamInfo | null) {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tthis.gamePhase = "gameFinished"\n\t\tthis.gameOptions.onFinish(winningTeam)\n\t\tthis.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1000\n\t}\n\n\tprivate resetGame(restart: boolean) {\n\t\tthis.gamePhase = "beforeGame"\n\t\tthis.startGameAt = Infinity\n\t\tthis.endGameAt = Infinity\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tplayer.startSpectating()\n\t\t\tplayer.requestedTeam = null\n\t\t\tif (restart) {\n\t\t\t\tapi.killLifeform(playerId)\n\t\t\t}\n\t\t}\n\t\tapi.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\t\tthis.loadMap(this.gameOptions.lobby.source)\n\t\tif (this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPads()\n\t\t}\n\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.mapVoter.createMapVoting()\n\t\t}\n\t}\n\n\tonBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) {\n\t\tif (!this.gameOptions.lobby.teamPads) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn\n\t\t}\n\t\tconst player = this.players[playerId]\n\t\tlet team: TeamInfo | null = null\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tfor (const teamPadName in this.gameOptions.lobby.teamPads) {\n\t\t\tconst teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName]\n\t\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect)\n\t\t\trectLow[0] += playAreaLow[0]\n\t\t\trectLow[1] += playAreaLow[1]\n\t\t\trectLow[2] += playAreaLow[2]\n\t\t\trectHigh[0] += playAreaLow[0]\n\t\t\trectHigh[1] += playAreaLow[1]\n\t\t\trectHigh[2] += playAreaLow[2]\n\t\t\tif (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n\t\t\t\tteam = this.gameOptions.teams.find((team) => {\n\t\t\t\t\treturn team.name === teamPadName\n\t\t\t\t})\n\t\t\t\tbreak\n\t\t\t}\n\t\t}\n\t\tif (!team) {\n\t\t\treturn\n\t\t}\n\n\t\tconst oldTeam = player.requestedTeam\n\t\tif (oldTeam === team) {\n\t\t\treturn\n\t\t}\n\n\t\tlet requestCount = 0\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam === team) {\n\t\t\t\trequestCount++\n\t\t\t}\n\t\t}\n\n\t\tif (player.qTextId) {\n\t\t\tapi.removeFromQueue(player.qTextId)\n\t\t}\n\t\tif (requestCount >= team.maxPlayers) {\n\t\t\tif (player.requestedTeam !== team) {\n\t\t\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1000)\n\t\t\t}\n\t\t\t// Unneeded, but nice sanity check\n\t\t\tthis.placeTeamPad(team.name, true)\n\t\t\treturn\n\t\t}\n\n\t\tplayer.requestedTeam = team\n\n\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1000)\n\t\tif (oldTeam !== team) {\n\t\t\tif (oldTeam) {\n\t\t\t\tthis.placeTeamPad(oldTeam.name, false)\n\t\t\t}\n\t\t\tconst isFull = requestCount + 1 >= team.maxPlayers\n\t\t\tthis.placeTeamPad(team.name, isFull)\n\t\t}\n\t}\n\n\tprivate placeTeamPad(teamName: string, full: boolean) {\n\t\tconst { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName]\n\t\t// Only force load the first chunk - assumes the rest of the chunk is already loaded\n\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(rect)\n\t\tfor (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n\t\t\tfor (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n\t\t\t\tfor (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n\t\t\t\t\tforceLoadChunk(x, y, z, () => {\n\t\t\t\t\t\tconst endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0])\n\t\t\t\t\t\tconst endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1])\n\t\t\t\t\t\tconst endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2])\n\t\t\t\t\t\tfillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock)\n\t\t\t\t\t})\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate placeTeamPads() {\n\t\tfor (const teamName in this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPad(teamName, false)\n\t\t}\n\t}\n}\n\n/**\n * Empties the play area outside the pasted source\'s [low, sourceHigh): every chunk of the chunk-aligned [low, high), and the\n * far faces at high, which players may build on too (setCanChangeBlockRect is inclusive). Clears one such chunk block by\n * block and copies it over the rest, as filling every leftover chunk that way could pass World Code\'s init time limit.\n */\nfunction clearPlayAreaOutsideSource(low: Pos, high: Pos, sourceHigh: Pos, isCurrent: () => boolean) {\n\tif (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n\t\treturn\n\t}\n\tfillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air")\n\tfillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air")\n\tfillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air")\n\n\tconst chunks: Pos[] = []\n\tfor (let x = low[0]; x < high[0]; x += 32) {\n\t\tfor (let y = low[1]; y < high[1]; y += 32) {\n\t\t\tfor (let z = low[2]; z < high[2]; z += 32) {\n\t\t\t\tif (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n\t\t\t\t\tcontinue\n\t\t\t\t}\n\t\t\t\tchunks.push([x, y, z])\n\t\t\t}\n\t\t}\n\t}\n\tif (chunks.length === 0) {\n\t\treturn\n\t}\n\tconst clear = () => {\n\t\tif (!isCurrent()) {\n\t\t\treturn\n\t\t}\n\t\t// copyChunk skips an unloaded source: clear a loaded chunk, or wait for one (copying into an unloaded chunk works)\n\t\tconst emptyChunk = chunks.find((chunk) => {\n\t\t\treturn api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded"\n\t\t})\n\t\tif (!emptyChunk) {\n\t\t\tsetTimeout(clear, 100)\n\t\t\treturn\n\t\t}\n\t\tfillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air")\n\t\tfor (const chunk of chunks) {\n\t\t\tif (chunk !== emptyChunk) {\n\t\t\t\tapi.copyChunk(emptyChunk, chunk)\n\t\t\t}\n\t\t}\n\t}\n\tclear()\n}\n\nfunction fillBox(pos1: Pos, pos2: Pos, block: BlockName) {\n\t// api.setBlockRect caps at 360 blocks; slice along Z, then Y, then X so each call stays under the cap.\n\tconst maxRectVol = 360\n\tconst {\n\t\tlow: [x1, y1, z1],\n\t\thigh: [x2, y2, z2],\n\t} = getLowHigh([pos1, pos2])\n\tconst zSizeFull = z2 - z1 + 1\n\tconst zStep = Math.min(zSizeFull, maxRectVol)\n\tfor (let z = z1; z <= z2; z += zStep) {\n\t\tconst zEnd = Math.min(z2, z + zStep - 1)\n\t\tconst zSize = zEnd - z + 1\n\t\tconst yStep = Math.max(1, Math.floor(maxRectVol / zSize))\n\t\tfor (let y = y1; y <= y2; y += yStep) {\n\t\t\tconst yEnd = Math.min(y2, y + yStep - 1)\n\t\t\tconst yz = (yEnd - y + 1) * zSize\n\t\t\tconst xStep = Math.max(1, Math.floor(maxRectVol / yz))\n\t\t\tfor (let x = x1; x <= x2; x += xStep) {\n\t\t\t\tconst xEnd = Math.min(x2, x + xStep - 1)\n\t\t\t\tapi.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block)\n\t\t\t}\n\t\t}\n\t}\n}\n',
          "SessionBasedPlayer.ts": 'import { BaseTeamInfo, BaseMapInfo } from "./types"\nimport { ChatTags, PlayerId, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { style, getLowHigh } from "./helpers"\n\n/** Opacity a spectator renders at. Only other spectators can see them, and themselves in third person. */\nexport const SPECTATOR_OPACITY = 0.5\n\nexport class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tisSpectating = true\n\tteam: TeamInfo | null = null\n\trequestedTeam: TeamInfo | null = null\n\tqTextId: string | null = null\n\n\tconstructor(\n\t\treadonly playerId: PlayerId,\n\t\treadonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {\n\t\tapi.setPlayerGamemode(this.playerId, "survival")\n\t\tthis.startSpectating()\n\t\tthis.spawn()\n\t}\n\n\tprivate spawn() {\n\t\tconst spawnPosition = this.onRespawnRequest()\n\t\tif (spawnPosition) {\n\t\t\tapi.setPosition(this.playerId, spawnPosition)\n\t\t}\n\t}\n\n\t/**\n\t * Sets the player as playing the game, setting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players assigned to a team.\n\t */\n\tstartPlaying() {\n\t\tthis.isSpectating = false\n\t\tconst maxHealth = api.getClientOption(this.playerId, "maxHealth")\n\t\tapi.setHealth(this.playerId, maxHealth)\n\t\tif (api.getHealth(this.playerId) !== null) {\n\t\t\tapi.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"))\n\t\t}\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tinitialHealth: maxHealth,\n\t\t\tcreative: false,\n\t\t\tcanAltAction: true,\n\t\t\tcanChange: false,\n\t\t\tuseFullInventory: true,\n\t\t\tcantBreakError: "",\n\t\t\tcantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: true,\n\t\t\tsecsToRespawn: 5,\n\t\t\trespawnButtonText: "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tthis.updateOtherEntitySettings(false)\n\t\tapi.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tif (this.team) {\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true)\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true)\n\t\t}\n\n\t\tthis.spawn()\n\t}\n\n\t/**\n\t * Sets the player as spectating the game, resetting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players not assigned to a team.\n\t * Call this function to turn a player into a spectator (for example, once they die).\n\t */\n\tstartSpectating() {\n\t\tthis.isSpectating = true\n\t\tthis.team = null\n\t\tconst isBeforeGame = this.game.gamePhase === "beforeGame"\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tcreative: !isBeforeGame,\n\t\t\tuseFullInventory: false,\n\t\t\tcanAltAction: isBeforeGame,\n\t\t\tcanChange: false,\n\t\t\tcantBreakError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcantBuildError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: false,\n\t\t\tsecsToRespawn: 3,\n\t\t\trespawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tapi.setEveryoneSettingForPlayer(this.playerId, "canSee", true)\n\t\tthis.updateOtherEntitySettings(true)\n\t\tapi.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tfor (const effect of api.getEffects(this.playerId)) {\n\t\t\tapi.removeEffect(this.playerId, effect)\n\t\t}\n\t\tapi.clearInventory(this.playerId)\n\n\t\tthis.game.checkWin()\n\t}\n\n\tprivate updateOtherEntitySettings(isSpectating: boolean) {\n\t\t// pass in isSpectating in case games set it after calling startPlaying()/startSpectating()\n\t\t// Lobby players all carry isSpectating, so fading there would grey out the whole lobby\n\t\tconst fadeSpectators = this.game.spectatorsAreFaded()\n\t\tfor (const player of this.game.getPlayers()) {\n\t\t\tconst canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team)\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack)\n\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating)\n\n\t\t\t// Our own fade, and the only place it gets cleared again. Also covers the self pair.\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1)\n\t\t\t// Others are only ever faded in, never cleared, so an opacity a game set for its own\n\t\t\t// effect survives until that player\'s own startPlaying clears it.\n\t\t\tif (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n\t\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY)\n\t\t\t}\n\t\t}\n\t}\n\n\tonMessage(): ChatTags {\n\t\tif (this.game.gamePhase === "beforeGame") {\n\t\t\treturn undefined\n\t\t}\n\t\tconst team = this.team\n\t\tif (!team) {\n\t\t\treturn [\n\t\t\t\tstyle("[", this.game.messageColours.info),\n\t\t\t\tstyle({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n\t\t\t\tstyle("]", this.game.messageColours.info),\n\t\t\t]\n\t\t}\n\n\t\treturn [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)]\n\t}\n\n\tonRespawnRequest(): Pos | undefined {\n\t\tlet spawnArea: RecursiveReadonly<{ spawn: Pos; spawnFacing: Pos }> | undefined\n\t\tif (this.team && this.game.map?.teams[this.team.name]) {\n\t\t\tspawnArea = this.game.map.teams[this.team.name]\n\t\t} else if (this.game.gameOptions.lobby) {\n\t\t\tspawnArea = this.game.gameOptions.lobby\n\t\t} else {\n\t\t\treturn undefined\n\t\t}\n\n\t\tconst { spawn, spawnFacing } = spawnArea\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst playAreaSpawn: Pos = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5]\n\t\tapi.setVelocity(this.playerId, 0, 0, 0)\n\t\tapi.setCameraDirection(this.playerId, spawnFacing as Pos)\n\t\treturn playAreaSpawn\n\t}\n\n\t/**\n\t * Gets the position of the player relative to the play area.\n\t * @returns The position of the player relative to the play area.\n\t */\n\tgetPositionInPlayArea(): Pos {\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst position = api.getPosition(this.playerId)\n\t\treturn [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]]\n\t}\n}\n',
          "helpers.ts": 'import { CustomTextStyling, Pos, RecursiveReadonly, TranslatedText } from "@bloxd"\nimport { MapSource, MaybeRecursiveReadonly } from "./types"\n\nexport function style(msg: string | TranslatedText, colour: string): CustomTextStyling {\n\treturn [{ str: msg, style: { colour: colour } }]\n}\n\nexport function roundOutwardsToChunkBoundary(rect: RecursiveReadonly<[Pos, Pos]>): [Pos, Pos] {\n\tconst { low, high } = getLowHigh(rect)\n\treturn [\n\t\t[Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n\t\t[Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32],\n\t]\n}\n\nexport function getDimensions(rect: MaybeRecursiveReadonly<[Pos, Pos]>): { l: number; w: number; h: number } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tl: Math.abs(pos1[0] - pos2[0]),\n\t\tw: Math.abs(pos1[1] - pos2[1]),\n\t\th: Math.abs(pos1[2] - pos2[2]),\n\t}\n}\n\nexport function getLowHigh(rect: RecursiveReadonly<[Pos, Pos]>): { low: Pos; high: Pos } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tlow: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n\t\thigh: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])],\n\t}\n}\n\nexport function getSourceRect(source: MapSource): [Pos, Pos] {\n\tif (source.schematic !== undefined) {\n\t\treturn roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)])\n\t}\n\treturn roundOutwardsToChunkBoundary(source.rect)\n}\n\nexport function preloadRect(rect: MaybeRecursiveReadonly<[Pos, Pos]>) {\n\t// Preloads the chunks in the rectangle to ensure they\'re loaded when the game starts\n\tconst { low: mapLow, high: mapHigh } = getLowHigh(rect)\n\tfor (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n\t\tfor (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n\t\t\tfor (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n\t\t\t\tapi.getBlock(x, y, z)\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunction numToTwoDigStr(n: number) {\n\treturn (n < 10 ? "0" : "") + n\n}\n\n/**\n * Display ms in format mm:ss, or hh:mm:ss if hours > 0\n * ss is rounded up (i.e. if ms > 0 then ss always 01 or more)\n */\nexport function displayMs(ms: number): string {\n\tconst totalS = Math.ceil(ms / 1000) // Round up to nearest second\n\tconst hours = Math.floor(totalS / 3600)\n\tconst min = Math.floor((totalS % 3600) / 60)\n\tconst sec = Math.floor(totalS % 60)\n\tif (hours > 0) {\n\t\treturn `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`\n\t}\n\treturn `${min}:${numToTwoDigStr(sec)}`\n}\n',
          "index.ts": 'import { ChatTags, CustomTextStyling, EntityId, PlayerId, Pos, TranslatedText, RecursiveReadonly, BlockName } from "@bloxd"\nimport { BaseTeamInfo, BaseMapInfo, MapSource, SessionBasedGameSetupOptions } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { roundOutwardsToChunkBoundary, getDimensions, preloadRect, style, getSourceRect } from "./helpers"\n\nlet game: SessionBasedGame<any, any, SessionBasedPlayer<any, any>> | null = null\n\nonPlayerJoin = (playerId: PlayerId) => {\n\tgame?.onPlayerJoin(playerId)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tgame?.onPlayerLeave(playerId)\n}\n\ntick = () => {\n\tgame?.tick()\n}\n\nonPlayerChat = (playerId: PlayerId, message: string) => {\n\treturn game?.onPlayerChat(playerId, message)\n}\n\nonMobKilledPlayer = (mobId: EntityId, playerId: PlayerId) => {\n\tgame?.onPlayerDie(playerId)\n}\n\nonPlayerKilledOtherPlayer = (killerId: PlayerId, victimId: PlayerId) => {\n\tgame?.onPlayerDie(victimId)\n}\n\nonRespawnRequest = (playerId: PlayerId) => {\n\treturn game?.getPlayer(playerId)?.onRespawnRequest()\n}\n\nonPlayerDamagingMob = (playerId: PlayerId) => {\n\treturn game?.onPlayerDamagingMob(playerId)\n}\n\nonPlayerBoughtShopItem = (playerId: PlayerId, categoryKey: string, itemKey: string) => {\n\tgame?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey)\n}\n\nonBlockStandStart = (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => {\n\tgame?.onBlockStandStart(playerId, x, y, z, blockName)\n}\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\nexport function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(\n\topts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>,\n): SessionBasedGame<TeamInfo, MapInfo, Player> {\n\tif (game) {\n\t\tthrow new Error("Game already setup")\n\t}\n\tif (opts.maps.length === 0) {\n\t\tthrow new Error("No maps provided")\n\t}\n\tif (opts.teams.length < 2) {\n\t\tthrow new Error(`At least 2 teams are required (got ${opts.teams.length})`)\n\t}\n\tfor (const team of opts.teams) {\n\t\tif (team.maxPlayers < 1) {\n\t\t\tthrow new Error(`Team ${team.name} max players must be at least 1`)\n\t\t}\n\t}\n\topts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect)\n\tconst playAreaDimensions = getDimensions(opts.playAreaRect)\n\tpreloadRect(opts.playAreaRect)\n\n\tconst newMaps = []\n\tfor (const map of opts.maps) {\n\t\tconst newMap: MapInfo = {\n\t\t\t...map,\n\t\t\tsource: map.source.schematic !== undefined ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) },\n\t\t}\n\t\tconst mapDimensions = getDimensions(getSourceRect(newMap.source))\n\t\tif (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n\t\t\tthrow new Error(`Map ${map.name} is too large for play area`)\n\t\t}\n\n\t\t// preload the map chunks\n\t\tif (newMap.source.schematic === undefined) {\n\t\t\tpreloadRect(newMap.source.rect)\n\t\t}\n\t\tnewMaps.push(newMap)\n\t}\n\topts.maps = newMaps\n\n\topts.lobby = {\n\t\t...opts.lobby,\n\t\tsource:\n\t\t\topts.lobby.source.schematic !== undefined\n\t\t\t\t? opts.lobby.source\n\t\t\t\t: ({ ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) } as MapSource),\n\t}\n\tconst lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source))\n\tif (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n\t\tthrow new Error(`Lobby is too large for play area`)\n\t}\n\tif (opts.lobby.source.schematic === undefined) {\n\t\tpreloadRect(opts.lobby.source.rect)\n\t}\n\n\tconst newGame = new SessionBasedGame<TeamInfo, MapInfo, Player>({\n\t\t...defaultSessionBasedGameSetupOptions,\n\t\t...opts,\n\t} as Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>)\n\tgame = newGame\n\treturn newGame\n}\n\nconst defaultSessionBasedGameSetupOptions: Required<\n\tOmit<\n\t\tSessionBasedGameSetupOptions<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>, SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>>,\n\t\t"teams" | "maps" | "playAreaRect" | "lobby"\n\t>\n> = {\n\tmaxSpectators: 10,\n\temptyLobbyStartInSecs: 60,\n\tfullLobbyStartInSecs: 10,\n\tgameResetInSecs: 10,\n\tmapVotingEnabled: false,\n\tonStart: () => {\n\t\tapi.broadcastMessage(style("Game started", game?.messageColours.success))\n\t},\n\tonFinish: (winningTeam: BaseTeamInfo) => {\n\t\tapi.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour))\n\t},\n\tgetRightInfoText: (player: SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>) => {\n\t\treturn game?.getStartingInText()\n\t},\n\tplayerConstructor: SessionBasedPlayer,\n}\n\nexport { SessionBasedGame, SessionBasedPlayer, BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions }\n\nexport type { MapSource } from "./types"\n',
          "types.ts": 'import { BlockName, CustomTextStyling, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\n\nexport type BaseTeamInfo = RecursiveReadonly<{\n\tname: string\n\tmaxPlayers: number\n\tcolour: string\n}>\n\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\nexport type MapSource = RecursiveReadonly<{ rect: [Pos, Pos]; schematic?: never } | { schematic: string; rect?: never }>\n\nexport type BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n\t/** The name of the map */\n\tname: string\n\t/** The icon of the map - used in the Map Voting Shop UI */\n\ticon: string\n\tsource: MapSource\n}> & {\n\t// Kept out of the RecursiveReadonly above and made readonly explicitly: TypeScript can\'t index a\n\t// Record keyed by a still-generic type (TeamInfo["name"]) once RecursiveReadonly\'s recursive\n\t// conditional type has wrapped it.\n\treadonly teams: Record<\n\t\tTeamInfo["name"],\n\t\tRecursiveReadonly<{\n\t\t\tspawn: Pos // offset from the lowest corner of the map (after rounding outwards)\n\t\t\tspawnFacing: Pos\n\t\t}>\n\t>\n}\n\ntype Constructor<T> = new (...args: any[]) => T\n\nexport type TeamPadInfo = RecursiveReadonly<{\n\trect: [Pos, Pos]\n\temptyBlock: BlockName\n\tfullBlock: BlockName\n}>\n\nexport type SessionBasedGameSetupOptions<\n\tTeamInfo extends BaseTeamInfo,\n\tMapInfo extends BaseMapInfo<TeamInfo>,\n\tPlayer extends SessionBasedPlayer<TeamInfo, MapInfo>,\n> = {\n\tteams: readonly TeamInfo[]\n\tmaps: readonly MapInfo[]\n\t/** Lobby area information */\n\tlobby: RecursiveReadonly<{\n\t\tsource: MapSource\n\t\tspawn: Pos\n\t\tspawnFacing: Pos\n\t}> & {\n\t\t// Kept out of the RecursiveReadonly above: TeamPadInfo is already recursively readonly on its\n\t\t// own, and re-wrapping a Record keyed by a still-generic type (TeamInfo["name"]) breaks indexing.\n\t\t/** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n\t\tteamPads?: Record<TeamInfo["name"], TeamPadInfo>\n\t}\n\t/** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n\tplayAreaRect: readonly [Pos, Pos]\n\t/** Maximum number of spectators allowed in the game */\n\tmaxSpectators?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\temptyLobbyStartInSecs?: number\n\t/** The number of seconds to wait before starting the game when the lobby is full */\n\tfullLobbyStartInSecs?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\tgameResetInSecs?: number\n\t/** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n\tmapVotingEnabled?: boolean\n\t/** Function to call when the game starts */\n\tonStart?: () => void\n\t/** Function to call when the game finishes */\n\tonFinish?: (winningTeam: TeamInfo) => void\n\t/** Function to get the RightInfoText for a player */\n\tgetRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null\n\t/** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n\tplayerConstructor?: Constructor<Player>\n}\n\nexport type MaybeRecursiveReadonly<T> = RecursiveReadonly<T> | T\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\nvar __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  SessionBasedGame: () => SessionBasedGame2,\n  SessionBasedPlayer: () => SessionBasedPlayer,\n  createGame: () => createGame\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:helpers.ts\nfunction style(msg, colour) {\n  return [{ str: msg, style: { colour } }];\n}\nfunction roundOutwardsToChunkBoundary(rect) {\n  const { low, high } = getLowHigh(rect);\n  return [\n    [Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n    [Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32]\n  ];\n}\nfunction getDimensions(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    l: Math.abs(pos1[0] - pos2[0]),\n    w: Math.abs(pos1[1] - pos2[1]),\n    h: Math.abs(pos1[2] - pos2[2])\n  };\n}\nfunction getLowHigh(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    low: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n    high: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])]\n  };\n}\nfunction getSourceRect(source) {\n  if (source.schematic !== void 0) {\n    return roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)]);\n  }\n  return roundOutwardsToChunkBoundary(source.rect);\n}\nfunction preloadRect(rect) {\n  const { low: mapLow, high: mapHigh } = getLowHigh(rect);\n  for (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n    for (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n      for (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n        api.getBlock(x, y, z);\n      }\n    }\n  }\n}\nfunction numToTwoDigStr(n) {\n  return (n < 10 ? "0" : "") + n;\n}\nfunction displayMs(ms) {\n  const totalS = Math.ceil(ms / 1e3);\n  const hours = Math.floor(totalS / 3600);\n  const min = Math.floor(totalS % 3600 / 60);\n  const sec = Math.floor(totalS % 60);\n  if (hours > 0) {\n    return `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`;\n  }\n  return `${min}:${numToTwoDigStr(sec)}`;\n}\n\n// world-code-plugin:SessionBasedPlayer.ts\nvar SPECTATOR_OPACITY = 0.5;\nvar SessionBasedPlayer = class {\n  constructor(playerId, game2) {\n    __publicField(this, "playerId", playerId);\n    __publicField(this, "game", game2);\n    __publicField(this, "isSpectating", true);\n    __publicField(this, "team", null);\n    __publicField(this, "requestedTeam", null);\n    __publicField(this, "qTextId", null);\n    api.setPlayerGamemode(this.playerId, "survival");\n    this.startSpectating();\n    this.spawn();\n  }\n  spawn() {\n    const spawnPosition = this.onRespawnRequest();\n    if (spawnPosition) {\n      api.setPosition(this.playerId, spawnPosition);\n    }\n  }\n  /**\n   * Sets the player as playing the game, setting their health, shields, and other settings.\n   * Automatically called at the start of a game for players assigned to a team.\n   */\n  startPlaying() {\n    this.isSpectating = false;\n    const maxHealth = api.getClientOption(this.playerId, "maxHealth");\n    api.setHealth(this.playerId, maxHealth);\n    if (api.getHealth(this.playerId) !== null) {\n      api.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"));\n    }\n    api.setClientOptions(this.playerId, {\n      initialHealth: maxHealth,\n      creative: false,\n      canAltAction: true,\n      canChange: false,\n      useFullInventory: true,\n      cantBreakError: "",\n      cantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n      canPickUpItems: true,\n      autoRespawn: true,\n      secsToRespawn: 5,\n      respawnButtonText: "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    this.updateOtherEntitySettings(false);\n    api.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    if (this.team) {\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true);\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true);\n    }\n    this.spawn();\n  }\n  /**\n   * Sets the player as spectating the game, resetting their health, shields, and other settings.\n   * Automatically called at the start of a game for players not assigned to a team.\n   * Call this function to turn a player into a spectator (for example, once they die).\n   */\n  startSpectating() {\n    this.isSpectating = true;\n    this.team = null;\n    const isBeforeGame = this.game.gamePhase === "beforeGame";\n    api.setClientOptions(this.playerId, {\n      creative: !isBeforeGame,\n      useFullInventory: false,\n      canAltAction: isBeforeGame,\n      canChange: false,\n      cantBreakError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      cantBuildError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      canPickUpItems: true,\n      autoRespawn: false,\n      secsToRespawn: 3,\n      respawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    api.setEveryoneSettingForPlayer(this.playerId, "canSee", true);\n    this.updateOtherEntitySettings(true);\n    api.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    for (const effect of api.getEffects(this.playerId)) {\n      api.removeEffect(this.playerId, effect);\n    }\n    api.clearInventory(this.playerId);\n    this.game.checkWin();\n  }\n  updateOtherEntitySettings(isSpectating) {\n    const fadeSpectators = this.game.spectatorsAreFaded();\n    for (const player of this.game.getPlayers()) {\n      const canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1);\n      if (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n        api.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY);\n      }\n    }\n  }\n  onMessage() {\n    if (this.game.gamePhase === "beforeGame") {\n      return void 0;\n    }\n    const team = this.team;\n    if (!team) {\n      return [\n        style("[", this.game.messageColours.info),\n        style({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n        style("]", this.game.messageColours.info)\n      ];\n    }\n    return [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)];\n  }\n  onRespawnRequest() {\n    let spawnArea;\n    if (this.team && this.game.map?.teams[this.team.name]) {\n      spawnArea = this.game.map.teams[this.team.name];\n    } else if (this.game.gameOptions.lobby) {\n      spawnArea = this.game.gameOptions.lobby;\n    } else {\n      return void 0;\n    }\n    const { spawn, spawnFacing } = spawnArea;\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const playAreaSpawn = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5];\n    api.setVelocity(this.playerId, 0, 0, 0);\n    api.setCameraDirection(this.playerId, spawnFacing);\n    return playAreaSpawn;\n  }\n  /**\n   * Gets the position of the player relative to the play area.\n   * @returns The position of the player relative to the play area.\n   */\n  getPositionInPlayArea() {\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const position = api.getPosition(this.playerId);\n    return [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]];\n  }\n};\n\n// world-code-plugin:MapVoter.ts\nvar import_helpers2 = require("@plugins/helpers");\nvar MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__";\nvar MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_";\nvar MAP_OPTION_COUNT = 4;\nvar MapVoter = class {\n  constructor(maps, players) {\n    __publicField(this, "maps", maps);\n    __publicField(this, "players", players);\n    __publicField(this, "possibleMapOptions", []);\n    __publicField(this, "mapVotes", {});\n    __publicField(this, "mapVotingActive", false);\n  }\n  createMapVoting() {\n    if (this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = true;\n    api.configureShopCategory(MAP_VOTING_CATEGORY, {\n      customTitle: "Map Voting",\n      sortPriority: 0.5\n    });\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    const possibleOptions = this.maps.slice();\n    (0, import_helpers2.shuffleArray)(possibleOptions);\n    this.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT);\n    for (const map of this.possibleMapOptions) {\n      api.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        image: map.icon,\n        customTitle: map.name,\n        canBuy: true,\n        buyButtonText: "Votes: 0"\n      });\n    }\n    (0, import_helpers2.setTimeout)(() => {\n      for (const playerId in this.players) {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      }\n    }, 100);\n  }\n  onMapVote(playerId, categoryKey, shopItemKey) {\n    if (categoryKey !== MAP_VOTING_CATEGORY) {\n      return;\n    }\n    if (!this.mapVotingActive) {\n      return;\n    }\n    if (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n      return;\n    }\n    const mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "");\n    if (!this.possibleMapOptions.some((map) => {\n      return map.name === mapName;\n    })) {\n      return;\n    }\n    const hadVotedBefore = !!this.mapVotes[playerId];\n    this.mapVotes[playerId] = mapName;\n    this.updateMapVotingForPlayer(playerId);\n    this.updateMapCountsForEveryone();\n    if (!hadVotedBefore) {\n      api.openShop(playerId, true);\n    }\n  }\n  onPlayerJoin(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.updateMapVotingForPlayer(playerId);\n    (0, import_helpers2.setTimeout)(\n      () => {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      },\n      100,\n      playerId\n    );\n  }\n  onPlayerLeave(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    delete this.mapVotes[playerId];\n    this.updateMapCountsForEveryone();\n  }\n  updateMapCountsForEveryone() {\n    for (const map of this.possibleMapOptions) {\n      const votes = Object.values(this.mapVotes).filter((v) => {\n        return v === map.name;\n      }).length;\n      api.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        buyButtonText: `Votes: ${votes}`\n      });\n    }\n  }\n  updateMapVotingForPlayer(playerId) {\n    api.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n      redDot: !this.mapVotes[playerId]\n    });\n    for (const map of this.possibleMapOptions) {\n      api.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        canBuy: this.mapVotes[playerId] !== map.name,\n        isSelected: this.mapVotes[playerId] === map.name\n      });\n    }\n  }\n  endMapVoting() {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = false;\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    this.possibleMapOptions = [];\n    this.mapVotes = {};\n  }\n  chooseMap() {\n    if (!this.mapVotingActive) {\n      return null;\n    }\n    const votedPlayers = Object.keys(this.mapVotes);\n    if (votedPlayers.length === 0) {\n      return (0, import_helpers2.getRandomItem)(this.possibleMapOptions);\n    }\n    const randomPlayer = (0, import_helpers2.getRandomItem)(votedPlayers);\n    const choice = this.mapVotes[randomPlayer];\n    return this.maps.find((map) => {\n      return map.name === choice;\n    });\n  }\n};\n\n// world-code-plugin:SessionBasedGame.ts\nvar import_helpers4 = require("@plugins/helpers");\nvar SessionBasedGame2 = class {\n  constructor(gameOptions) {\n    __publicField(this, "gameOptions", gameOptions);\n    __publicField(this, "gamePhase", "beforeGame");\n    __publicField(this, "startingRound", false);\n    __publicField(this, "players", {});\n    __publicField(this, "map", null);\n    __publicField(this, "gameStartTime", 0);\n    __publicField(this, "startGameAt", Infinity);\n    __publicField(this, "endGameAt", Infinity);\n    __publicField(this, "mapVoter");\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    __publicField(this, "mapLoadGeneration", 0);\n    __publicField(this, "messageColours", {\n      error: "#ff0000",\n      success: "#00ff00",\n      info: "#ffffff"\n    });\n    this.mapVoter = new MapVoter(this.gameOptions.maps, this.players);\n    this.resetGame(false);\n    (0, import_helpers4.setInterval)(() => {\n      this.sendRightInfoText();\n    }, 1e3);\n  }\n  get playersForFullLobby() {\n    return this.gameOptions.teams.reduce((a, b) => {\n      return a + b.maxPlayers;\n    }, 0);\n  }\n  get playerCount() {\n    return Object.keys(this.players).length;\n  }\n  /**\n   * Gets the player object for a given player ID.\n   * @param playerId The player ID to get the player for\n   */\n  getPlayer(playerId) {\n    return this.players[playerId];\n  }\n  /**\n   * Gets all the players in the game, including spectators.\n   * @returns An iterator of all the players in the game.\n   */\n  *getPlayers() {\n    for (const playerId in this.players) {\n      yield this.players[playerId];\n    }\n  }\n  getStartingInText() {\n    if (this.gamePhase !== "beforeGame") {\n      return [];\n    }\n    const timeLeft = this.startGameAt - api.now();\n    if (timeLeft < 0) {\n      return [];\n    }\n    return [\n      ...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n      " ",\n      ...style(`${displayMs(timeLeft)}`, timeLeft < 1e4 ? this.messageColours.success : this.messageColours.info)\n    ];\n  }\n  /**\n   * Gives all players coloured armour based on their team name. Spectators will get black armour.\n   * If their team name is not a valid colour, they will be skipped.\n   */\n  giveColouredArmourToEveryone() {\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      const prefix = player.team ? player.team.name : "Black";\n      try {\n        api.setItemSlot(playerId, 46, `${prefix} Wood Helmet`);\n        api.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`);\n        api.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`);\n        api.setItemSlot(playerId, 49, `${prefix} Wood Leggings`);\n        api.setItemSlot(playerId, 50, `${prefix} Wood Boots`);\n      } catch (e) {\n        api.log(`Error giving coloured armour to player ${playerId}: ${e}`);\n      }\n    }\n  }\n  onPlayerJoin(playerId) {\n    this.players[playerId] = new this.gameOptions.playerConstructor(playerId, this);\n    this.mapVoter.onPlayerJoin(playerId);\n    this.updateTimeTillStart();\n  }\n  onPlayerLeave(playerId) {\n    if (!this.players[playerId]) {\n      return;\n    }\n    if (this.gamePhase === "beforeGame") {\n      const requestedTeam = this.players[playerId].requestedTeam;\n      if (requestedTeam) {\n        this.placeTeamPad(requestedTeam.name, false);\n      }\n    }\n    delete this.players[playerId];\n    this.checkWin();\n    this.mapVoter.onPlayerLeave(playerId);\n  }\n  onPlayerDie(playerId) {\n    this.checkWin();\n  }\n  checkWin() {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    const teamsAlive = this.getTeamsAlive();\n    if (teamsAlive.length === 1) {\n      this.makeTeamWin(teamsAlive[0]);\n    }\n  }\n  onPlayerChat(playerId, message) {\n    return this.players[playerId].onMessage();\n  }\n  onPlayerBoughtShopItem(playerId, categoryKey, itemKey) {\n    this.mapVoter.onMapVote(playerId, categoryKey, itemKey);\n  }\n  /**\n   * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n   * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n   */\n  onPlayerDamagingMob(playerId) {\n    if (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n      return "preventDamage";\n    }\n    return void 0;\n  }\n  tick() {\n    this.checkGameTransition();\n  }\n  getTeamsAlive() {\n    const teamsAlive = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.team && !teamsAlive.includes(player.team)) {\n        teamsAlive.push(player.team);\n      }\n    }\n    return teamsAlive;\n  }\n  updateTimeTillStart() {\n    if (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n      this.setStartGame(this.gameOptions.fullLobbyStartInSecs);\n    }\n  }\n  setStartGame(startInSecs) {\n    const newStartAt = api.now() + startInSecs * 1e3;\n    this.startGameAt = Math.min(this.startGameAt, newStartAt);\n    api.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info));\n  }\n  checkGameTransition() {\n    if (this.gamePhase === "beforeGame") {\n      const timeLeft = this.startGameAt - api.now();\n      if (timeLeft < 0) {\n        if (this.playerCount < 2) {\n          api.broadcastMessage(style("Not enough players to start game", this.messageColours.error));\n          this.startGameAt = Infinity;\n          this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n        } else {\n          this.startGame();\n        }\n        return;\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      } else {\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", []);\n        }\n      }\n    }\n    if (this.gamePhase === "gameFinished") {\n      const timeLeft = this.endGameAt - api.now();\n      if (timeLeft < 0) {\n        this.resetGame(true);\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      }\n    }\n  }\n  sendRightInfoText() {\n    for (const playerId in this.players) {\n      const rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId]);\n      if (rightInfoText) {\n        api.setClientOption(playerId, "RightInfoText", rightInfoText);\n      }\n    }\n  }\n  loadMap(source) {\n    const rect = getSourceRect(source);\n    const mapDimensions = getDimensions(rect);\n    const { low: mapLow } = getLowHigh(rect);\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    const generation = ++this.mapLoadGeneration;\n    const isCurrent = () => {\n      return generation === this.mapLoadGeneration;\n    };\n    for (let x = 0; x < mapDimensions.l; x += 32) {\n      for (let y = 0; y < mapDimensions.w; y += 32) {\n        for (let z = 0; z < mapDimensions.h; z += 32) {\n          const mapChunkPos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z];\n          const playAreaChunkPos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z];\n          if (source.schematic !== void 0) {\n            api.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos);\n          } else {\n            (0, import_helpers4.forceLoadChunk)(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n              if (isCurrent()) {\n                api.copyChunk(mapChunkPos, playAreaChunkPos);\n              }\n            });\n          }\n        }\n      }\n    }\n    const mapEnd = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h];\n    clearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent);\n  }\n  startGame() {\n    api.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.assignTeams();\n    this.map = null;\n    if (this.gameOptions.mapVotingEnabled) {\n      this.map = this.mapVoter.chooseMap();\n      this.mapVoter.endMapVoting();\n    }\n    if (!this.map) {\n      this.map = (0, import_helpers4.getRandomItem)(this.gameOptions.maps);\n    }\n    this.startingRound = true;\n    try {\n      for (const playerId in this.players) {\n        api.setClientOption(playerId, "middleTextUpper", []);\n        if (this.players[playerId].team) {\n          this.players[playerId].startPlaying();\n        } else {\n          this.players[playerId].startSpectating();\n        }\n      }\n      this.loadMap(this.map.source);\n      this.gameStartTime = api.now();\n      this.gamePhase = "inGame";\n    } finally {\n      this.startingRound = false;\n    }\n    this.gameOptions.onStart();\n  }\n  /**\n   * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n   * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n   * along the way need fading too.\n   */\n  spectatorsAreFaded() {\n    return this.startingRound || this.gamePhase === "inGame";\n  }\n  assignTeams() {\n    const teamCounts = Object.fromEntries(\n      this.gameOptions.teams.map((team) => {\n        return [team.name, 0];\n      })\n    );\n    const requestedPlayers = [];\n    const unrequestedPlayers = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        requestedPlayers.push(playerId);\n      } else {\n        unrequestedPlayers.push(playerId);\n      }\n    }\n    (0, import_helpers4.shuffleArray)(unrequestedPlayers);\n    const playerIds = [...requestedPlayers, ...unrequestedPlayers];\n    for (const playerId of playerIds) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        player.team = player.requestedTeam;\n        teamCounts[player.requestedTeam.name]++;\n        continue;\n      }\n      let smallestTeamPlayers = Infinity;\n      let smallestTeam = null;\n      for (const team of this.gameOptions.teams) {\n        const numOnTeam = teamCounts[team.name];\n        if (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n          smallestTeamPlayers = numOnTeam;\n          smallestTeam = team;\n        }\n      }\n      if (smallestTeam === null) {\n        continue;\n      }\n      this.players[playerId].team = smallestTeam;\n      teamCounts[smallestTeam.name]++;\n    }\n  }\n  /**\n   * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n   * Automatically called when there is only one team left.\n   * @param winningTeam - The team object that won the game.\n   */\n  makeTeamWin(winningTeam) {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    this.gamePhase = "gameFinished";\n    this.gameOptions.onFinish(winningTeam);\n    this.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1e3;\n  }\n  resetGame(restart) {\n    this.gamePhase = "beforeGame";\n    this.startGameAt = Infinity;\n    this.endGameAt = Infinity;\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      player.startSpectating();\n      player.requestedTeam = null;\n      if (restart) {\n        api.killLifeform(playerId);\n      }\n    }\n    api.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.loadMap(this.gameOptions.lobby.source);\n    if (this.gameOptions.lobby.teamPads) {\n      this.placeTeamPads();\n    }\n    this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n    if (this.gameOptions.mapVotingEnabled) {\n      this.mapVoter.createMapVoting();\n    }\n  }\n  onBlockStandStart(playerId, x, y, z, blockName) {\n    if (!this.gameOptions.lobby.teamPads) {\n      return;\n    }\n    if (this.gamePhase !== "beforeGame") {\n      return;\n    }\n    const player = this.players[playerId];\n    let team = null;\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    for (const teamPadName in this.gameOptions.lobby.teamPads) {\n      const teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName];\n      const { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect);\n      rectLow[0] += playAreaLow[0];\n      rectLow[1] += playAreaLow[1];\n      rectLow[2] += playAreaLow[2];\n      rectHigh[0] += playAreaLow[0];\n      rectHigh[1] += playAreaLow[1];\n      rectHigh[2] += playAreaLow[2];\n      if (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n        team = this.gameOptions.teams.find((team2) => {\n          return team2.name === teamPadName;\n        });\n        break;\n      }\n    }\n    if (!team) {\n      return;\n    }\n    const oldTeam = player.requestedTeam;\n    if (oldTeam === team) {\n      return;\n    }\n    let requestCount = 0;\n    for (const playerId2 in this.players) {\n      const player2 = this.players[playerId2];\n      if (player2.requestedTeam === team) {\n        requestCount++;\n      }\n    }\n    if (player.qTextId) {\n      api.removeFromQueue(player.qTextId);\n    }\n    if (requestCount >= team.maxPlayers) {\n      if (player.requestedTeam !== team) {\n        player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1e3);\n      }\n      this.placeTeamPad(team.name, true);\n      return;\n    }\n    player.requestedTeam = team;\n    player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1e3);\n    if (oldTeam !== team) {\n      if (oldTeam) {\n        this.placeTeamPad(oldTeam.name, false);\n      }\n      const isFull = requestCount + 1 >= team.maxPlayers;\n      this.placeTeamPad(team.name, isFull);\n    }\n  }\n  placeTeamPad(teamName, full) {\n    const { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect);\n    const { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName];\n    const { low: rectLow, high: rectHigh } = getLowHigh(rect);\n    for (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n      for (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n        for (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n          (0, import_helpers4.forceLoadChunk)(x, y, z, () => {\n            const endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0]);\n            const endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1]);\n            const endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2]);\n            fillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock);\n          });\n        }\n      }\n    }\n  }\n  placeTeamPads() {\n    for (const teamName in this.gameOptions.lobby.teamPads) {\n      this.placeTeamPad(teamName, false);\n    }\n  }\n};\nfunction clearPlayAreaOutsideSource(low, high, sourceHigh, isCurrent) {\n  if (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n    return;\n  }\n  fillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air");\n  fillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air");\n  fillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air");\n  const chunks = [];\n  for (let x = low[0]; x < high[0]; x += 32) {\n    for (let y = low[1]; y < high[1]; y += 32) {\n      for (let z = low[2]; z < high[2]; z += 32) {\n        if (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n          continue;\n        }\n        chunks.push([x, y, z]);\n      }\n    }\n  }\n  if (chunks.length === 0) {\n    return;\n  }\n  const clear = () => {\n    if (!isCurrent()) {\n      return;\n    }\n    const emptyChunk = chunks.find((chunk) => {\n      return api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded";\n    });\n    if (!emptyChunk) {\n      (0, import_helpers4.setTimeout)(clear, 100);\n      return;\n    }\n    fillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air");\n    for (const chunk of chunks) {\n      if (chunk !== emptyChunk) {\n        api.copyChunk(emptyChunk, chunk);\n      }\n    }\n  };\n  clear();\n}\nfunction fillBox(pos1, pos2, block) {\n  const maxRectVol = 360;\n  const {\n    low: [x1, y1, z1],\n    high: [x2, y2, z2]\n  } = getLowHigh([pos1, pos2]);\n  const zSizeFull = z2 - z1 + 1;\n  const zStep = Math.min(zSizeFull, maxRectVol);\n  for (let z = z1; z <= z2; z += zStep) {\n    const zEnd = Math.min(z2, z + zStep - 1);\n    const zSize = zEnd - z + 1;\n    const yStep = Math.max(1, Math.floor(maxRectVol / zSize));\n    for (let y = y1; y <= y2; y += yStep) {\n      const yEnd = Math.min(y2, y + yStep - 1);\n      const yz = (yEnd - y + 1) * zSize;\n      const xStep = Math.max(1, Math.floor(maxRectVol / yz));\n      for (let x = x1; x <= x2; x += xStep) {\n        const xEnd = Math.min(x2, x + xStep - 1);\n        api.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block);\n      }\n    }\n  }\n}\n\n// world-code-plugin:index.ts\nvar game = null;\nonPlayerJoin = (playerId) => {\n  game?.onPlayerJoin(playerId);\n};\nonPlayerLeave = (playerId) => {\n  game?.onPlayerLeave(playerId);\n};\ntick = () => {\n  game?.tick();\n};\nonPlayerChat = (playerId, message) => {\n  return game?.onPlayerChat(playerId, message);\n};\nonMobKilledPlayer = (mobId, playerId) => {\n  game?.onPlayerDie(playerId);\n};\nonPlayerKilledOtherPlayer = (killerId, victimId) => {\n  game?.onPlayerDie(victimId);\n};\nonRespawnRequest = (playerId) => {\n  return game?.getPlayer(playerId)?.onRespawnRequest();\n};\nonPlayerDamagingMob = (playerId) => {\n  return game?.onPlayerDamagingMob(playerId);\n};\nonPlayerBoughtShopItem = (playerId, categoryKey, itemKey) => {\n  game?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey);\n};\nonBlockStandStart = (playerId, x, y, z, blockName) => {\n  game?.onBlockStandStart(playerId, x, y, z, blockName);\n};\nfunction createGame(opts) {\n  if (game) {\n    throw new Error("Game already setup");\n  }\n  if (opts.maps.length === 0) {\n    throw new Error("No maps provided");\n  }\n  if (opts.teams.length < 2) {\n    throw new Error(`At least 2 teams are required (got ${opts.teams.length})`);\n  }\n  for (const team of opts.teams) {\n    if (team.maxPlayers < 1) {\n      throw new Error(`Team ${team.name} max players must be at least 1`);\n    }\n  }\n  opts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect);\n  const playAreaDimensions = getDimensions(opts.playAreaRect);\n  preloadRect(opts.playAreaRect);\n  const newMaps = [];\n  for (const map of opts.maps) {\n    const newMap = {\n      ...map,\n      source: map.source.schematic !== void 0 ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) }\n    };\n    const mapDimensions = getDimensions(getSourceRect(newMap.source));\n    if (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n      throw new Error(`Map ${map.name} is too large for play area`);\n    }\n    if (newMap.source.schematic === void 0) {\n      preloadRect(newMap.source.rect);\n    }\n    newMaps.push(newMap);\n  }\n  opts.maps = newMaps;\n  opts.lobby = {\n    ...opts.lobby,\n    source: opts.lobby.source.schematic !== void 0 ? opts.lobby.source : { ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) }\n  };\n  const lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source));\n  if (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n    throw new Error(`Lobby is too large for play area`);\n  }\n  if (opts.lobby.source.schematic === void 0) {\n    preloadRect(opts.lobby.source.rect);\n  }\n  const newGame = new SessionBasedGame2({\n    ...defaultSessionBasedGameSetupOptions,\n    ...opts\n  });\n  game = newGame;\n  return newGame;\n}\nvar defaultSessionBasedGameSetupOptions = {\n  maxSpectators: 10,\n  emptyLobbyStartInSecs: 60,\n  fullLobbyStartInSecs: 10,\n  gameResetInSecs: 10,\n  mapVotingEnabled: false,\n  onStart: () => {\n    api.broadcastMessage(style("Game started", game?.messageColours.success));\n  },\n  onFinish: (winningTeam) => {\n    api.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour));\n  },\n  getRightInfoText: (player) => {\n    return game?.getStartingInText();\n  },\n  playerConstructor: SessionBasedPlayer\n};\n',
        types: 'import * as _bloxd from \'@bloxd\';\nimport { PlayerId, CustomTextStyling, BlockName, ChatTags, Pos, RecursiveReadonly } from \'@bloxd\';\n\ndeclare class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n    readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>;\n    gamePhase: "beforeGame" | "inGame" | "gameFinished";\n    private startingRound;\n    private players;\n    map: MapInfo | null;\n    private gameStartTime;\n    private startGameAt;\n    private endGameAt;\n    private mapVoter;\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    private mapLoadGeneration;\n    messageColours: {\n        error: string;\n        success: string;\n        info: string;\n    };\n    private get playersForFullLobby();\n    private get playerCount();\n    constructor(gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>);\n    /**\n     * Gets the player object for a given player ID.\n     * @param playerId The player ID to get the player for\n     */\n    getPlayer(playerId: PlayerId): Player;\n    /**\n     * Gets all the players in the game, including spectators.\n     * @returns An iterator of all the players in the game.\n     */\n    getPlayers(): Generator<Player>;\n    getStartingInText(): string | CustomTextStyling;\n    /**\n     * Gives all players coloured armour based on their team name. Spectators will get black armour.\n     * If their team name is not a valid colour, they will be skipped.\n     */\n    giveColouredArmourToEveryone(): void;\n    onPlayerJoin(playerId: PlayerId): void;\n    onPlayerLeave(playerId: PlayerId): void;\n    onPlayerDie(playerId: PlayerId): void;\n    checkWin(): void;\n    onPlayerChat(playerId: PlayerId, message: string): _bloxd.ChatTags;\n    onPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string): void;\n    /**\n     * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n     * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n     */\n    onPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined;\n    tick(): void;\n    private getTeamsAlive;\n    private updateTimeTillStart;\n    private setStartGame;\n    private checkGameTransition;\n    private sendRightInfoText;\n    private loadMap;\n    private startGame;\n    /**\n     * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n     * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n     * along the way need fading too.\n     */\n    spectatorsAreFaded(): boolean;\n    private assignTeams;\n    /**\n     * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n     * Automatically called when there is only one team left.\n     * @param winningTeam - The team object that won the game.\n     */\n    makeTeamWin(winningTeam: TeamInfo | null): void;\n    private resetGame;\n    onBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName): void;\n    private placeTeamPad;\n    private placeTeamPads;\n}\n\ndeclare class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n    readonly playerId: PlayerId;\n    readonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>;\n    isSpectating: boolean;\n    team: TeamInfo | null;\n    requestedTeam: TeamInfo | null;\n    qTextId: string | null;\n    constructor(playerId: PlayerId, game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>);\n    private spawn;\n    /**\n     * Sets the player as playing the game, setting their health, shields, and other settings.\n     * Automatically called at the start of a game for players assigned to a team.\n     */\n    startPlaying(): void;\n    /**\n     * Sets the player as spectating the game, resetting their health, shields, and other settings.\n     * Automatically called at the start of a game for players not assigned to a team.\n     * Call this function to turn a player into a spectator (for example, once they die).\n     */\n    startSpectating(): void;\n    private updateOtherEntitySettings;\n    onMessage(): ChatTags;\n    onRespawnRequest(): Pos | undefined;\n    /**\n     * Gets the position of the player relative to the play area.\n     * @returns The position of the player relative to the play area.\n     */\n    getPositionInPlayArea(): Pos;\n}\n\ntype BaseTeamInfo = RecursiveReadonly<{\n    name: string;\n    maxPlayers: number;\n    colour: string;\n}>;\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\ntype MapSource = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    schematic?: never;\n} | {\n    schematic: string;\n    rect?: never;\n}>;\ntype BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n    /** The name of the map */\n    name: string;\n    /** The icon of the map - used in the Map Voting Shop UI */\n    icon: string;\n    source: MapSource;\n}> & {\n    readonly teams: Record<TeamInfo["name"], RecursiveReadonly<{\n        spawn: Pos;\n        spawnFacing: Pos;\n    }>>;\n};\ntype Constructor<T> = new (...args: any[]) => T;\ntype TeamPadInfo = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    emptyBlock: BlockName;\n    fullBlock: BlockName;\n}>;\ntype SessionBasedGameSetupOptions<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> = {\n    teams: readonly TeamInfo[];\n    maps: readonly MapInfo[];\n    /** Lobby area information */\n    lobby: RecursiveReadonly<{\n        source: MapSource;\n        spawn: Pos;\n        spawnFacing: Pos;\n    }> & {\n        /** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n        teamPads?: Record<TeamInfo["name"], TeamPadInfo>;\n    };\n    /** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n    playAreaRect: readonly [Pos, Pos];\n    /** Maximum number of spectators allowed in the game */\n    maxSpectators?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    emptyLobbyStartInSecs?: number;\n    /** The number of seconds to wait before starting the game when the lobby is full */\n    fullLobbyStartInSecs?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    gameResetInSecs?: number;\n    /** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n    mapVotingEnabled?: boolean;\n    /** Function to call when the game starts */\n    onStart?: () => void;\n    /** Function to call when the game finishes */\n    onFinish?: (winningTeam: TeamInfo) => void;\n    /** Function to get the RightInfoText for a player */\n    getRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null;\n    /** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n    playerConstructor?: Constructor<Player>;\n};\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\ndeclare function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(opts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>): SessionBasedGame<TeamInfo, MapInfo, Player>;\n\nexport { SessionBasedGame, SessionBasedPlayer, createGame };\nexport type { BaseMapInfo, BaseTeamInfo, MapSource, SessionBasedGameSetupOptions };\n'
      },
      yZ = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: aZ.files,
          dependencies: aZ.dependencies,
          bundledSource: aZ.bundledSource,
          types: aZ.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: sZ.files,
          dependencies: sZ.dependencies,
          bundledSource: sZ.bundledSource,
          types: sZ.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: GZ.files,
          dependencies: GZ.dependencies,
          bundledSource: GZ.bundledSource,
          types: GZ.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: pZ.files,
          dependencies: pZ.dependencies,
          bundledSource: pZ.bundledSource,
          types: pZ.types
        }
      };

    function rZ(ZZ) {
      const fZ = [],
        QZ = new Set,
        aZ = ZZ => {
          if (QZ.has(ZZ)) return;
          const sZ = yZ[ZZ];
          if (sZ) {
            QZ.add(ZZ);
            for (const ZZ of sZ.dependencies) aZ(ZZ);
            fZ.push(ZZ)
          }
        };
      for (const sZ of ZZ) aZ(sZ);
      return fZ
    }
  },
  43066: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      e: () => yZ,
      h: () => pZ,
      i: () => GZ,
      k: () => NZ,
      l: () => gZ,
      n: () => vZ,
      p: () => KZ,
      t: () => CZ
    });
    var aZ = QZ(764);
    const sZ = ["quickjs", "ses"];

    function GZ(ZZ) {
      return sZ.includes(ZZ)
    }

    function pZ(ZZ) {
      return ZZ === aZ.f || ZZ === aZ.h
    }

    function yZ(ZZ, fZ) {
      return ZZ === aZ.f && fZ === aZ.h || ZZ === aZ.h && fZ === aZ.f
    }

    function rZ(ZZ) {
      const fZ = aZ.h in ZZ,
        QZ = aZ.f in ZZ;
      return fZ && QZ ? null : fZ ? aZ.h : QZ ? aZ.f : null
    }

    function NZ(ZZ, fZ, QZ) {
      const aZ = `${fZ}/`;
      return ZZ.filter((ZZ => ZZ.startsWith(aZ))).map((ZZ => [ZZ, `${QZ}/${ZZ.slice(aZ.length)}`]))
    }

    function gZ(ZZ, fZ) {
      let QZ = 0;
      for (const [aZ, sZ] of Object.entries(ZZ)) aZ !== fZ && (QZ += sZ.length);
      return QZ
    }
    const IZ = "@plugins/";

    function CZ(ZZ) {
      return `${IZ}${ZZ}`
    }

    function KZ(ZZ, fZ) {
      return `/node_modules/@plugins/${ZZ}/${fZ}`
    }

    function vZ(ZZ) {
      if (!ZZ.startsWith(IZ)) return null;
      const fZ = ZZ.slice(IZ.length);
      return function(ZZ) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(ZZ)
      }(fZ) ? fZ : null
    }
  },
  43070: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => sZ,
      i: () => pZ,
      j: () => rZ,
      m: () => GZ
    });
    var aZ = QZ(4571);
    const sZ = 5,
      GZ = "[SCHEMATIC]",
      pZ = 1024e4;

    function yZ(ZZ) {
      return ZZ.endsWith(".bloxdschem") && (0, aZ.r)(ZZ.slice(0, -11) + ".ts") && ZZ.length <= 64
    }

    function rZ(ZZ) {
      return Object.fromEntries(Object.keys(ZZ).map((ZZ => [ZZ, GZ])))
    }
  },
  42855: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);