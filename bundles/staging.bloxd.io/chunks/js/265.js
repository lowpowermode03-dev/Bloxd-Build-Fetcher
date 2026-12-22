export const id = 265;
export const ids = [265];
export const modules = {
  42276: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => XF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(5628),
      pF = yF(22),
      uF = yF(3155),
      HF = yF(5411),
      NF = yF(2683),
      rF = yF(15),
      AF = yF(2597),
      CF = yF(42280),
      JF = yF(3966),
      GF = yF(5555),
      eF = yF(4911),
      bF = yF(4897),
      vF = yF(4892),
      QF = yF(6549),
      MF = yF(42282),
      wF = yF(3127),
      aF = yF(2687),
      RF = yF(42293);
    const qF = 15e3,
      gF = 6e4;
    yF(42301);
    var fF = yF(1343);

    function tF(FF) {
      for (let yF = FF.length - 1; yF >= 0; yF--) {
        const EF = "string" === typeof(LF = FF[yF]) ? LF : "str" in LF && "string" === typeof LF.str ? LF.str : "";
        if ("" !== EF.trim()) return EF
      }
      var LF;
      return ""
    }

    function XF(FF) {
      let {
        messages: LF,
        reportedPlayers: yF,
        linesLimited: VF = !1
      } = FF;
      const UF = function(FF, LF) {
        const [yF, VF] = (0, EF.useState)(null), [UF, ZF] = (0, EF.useState)(0);
        (0, EF.useEffect)((() => {
          if (LF) return (0, RF.o)((() => {
            VF(performance.now())
          }))
        }), [LF]);
        const pF = performance.now(),
          uF = null !== yF && pF - yF < gF,
          HF = Math.min(uF ? 6 : 3, FF.length);
        let NF = 0;
        for (; NF < HF && pF - FF[NF].receivedAt < qF;) NF++;
        const rF = NF > 0 ? FF[NF - 1].receivedAt + qF : 1 / 0,
          AF = Math.min(rF, uF ? yF + gF : 1 / 0);
        return (0, EF.useEffect)((() => {
          if (!LF || AF === 1 / 0) return;
          const FF = setTimeout((() => {
            ZF((FF => FF + 1))
          }), Math.max(0, Math.ceil(AF - performance.now())));
          return () => {
            clearTimeout(FF)
          }
        }), [LF, AF, UF]), LF ? NF : void 0
      }(LF, VF);
      return (0, fF.jsx)(fF.Fragment, {
        children: LF.map(((FF, LF) => (0, fF.jsx)(kF, {
          message: FF,
          reportedPlayers: yF,
          hidden: void 0 !== UF && LF >= UF
        }, FF.clientChatMsgId)))
      })
    }
    const kF = (0, EF.memo)((function(FF) {
      var LF;
      let {
        message: yF,
        reportedPlayers: VF,
        hidden: RF
      } = FF;
      const qF = (0, EF.useRef)(null),
        [gF] = (0, EF.useState)(wF.j),
        XF = (0, EF.useRef)(!1);
      XF.current ||= RF;
      const {
        author: kF
      } = yF, PF = null === kF || void 0 === kF ? void 0 : kF.id, nF = null !== (LF = null === kF || void 0 === kF ? void 0 : kF.name) && void 0 !== LF ? LF : void 0, IF = (0, NF.e)(nF), DF = null !== kF && void 0 !== kF && kF.profileEffect ? JF.g[kF.profileEffect] : void 0, WF = null !== kF && !kF.local, {
        worldCodeLineId: KF
      } = yF, cF = (0, aF.f)("hiddenPlayerNames", (FF => (0, GF.m)(WF, nF, FF))), mF = null === yF.serverChatMsgId || null === kF ? null : {
        text: tF(yF.content),
        hiddenFromReplay: yF.hiddenFromReplay,
        serverChatMsgId: yF.serverChatMsgId,
        authorId: kF.id
      }, hF = (0, HF.i)(WF && null !== nF && void 0 !== nF ? nF : null), zF = (0, vF.i)(qF);
      (0, EF.useEffect)((() => () => {
        vF.e.closeIfOwner(qF)
      }), []);
      const BF = null !== kF && null !== KF,
        oF = [];
      WF && null !== mF && !VF.includes(PF) && oF.push({
        icon: "flag",
        text: BF ? "general:reportPlayer" : "general:report",
        onClick: () => {
          pF.j.Hr("OpenReportMenu", {
            playerEId: PF,
            playerName: nF,
            xN: mF,
            serverChatMsgId: mF.serverChatMsgId
          })
        }
      }), null !== KF && oF.push({
        icon: "flag",
        text: BF ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          pF.j.Hr("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            xN: {
              text: (0, ZF.e)(yF.content),
              hiddenFromReplay: yF.hiddenFromReplay
            },
            serverChatMsgId: KF
          })
        }
      });
      const sF = WF && void 0 !== nF ? (0, QF.e)(hF, nF, mF) : [];
      return (0, fF.jsxs)("div", {
        ref: qF,
        className: UF()("MessageWrapper", {
          ChatMsgSelectWrapper: PF,
          Still: gF || XF.current,
          HiddenLine: RF
        }),
        "data-replay-hidden": yF.hiddenFromReplay ? "" : void 0,
        onContextMenu: cF ? FF => {
          (0, eF.f)(qF, FF, {
            ...(0, GF.i)(PF, nF),
            showLocation: !1,
            status: null,
            extraActions: oF,
            moderationActions: (0, MF.b)(nF),
            friendRequestSource: "chat"
          }, rF.b.get("isTouchScreen"))
        } : void 0,
        onPointerDown: cF ? FF => {
          (0, bF.b)(FF, (() => (0, GF.i)(PF, nF).playerSocialPreview))
        } : void 0,
        children: [DF && (0, fF.jsx)(DF, {
          className: "ChatMessageBackground",
          simple: !0
        }), (WF || null !== KF) && !zF && (0, fF.jsx)(CF.c, {
          className: "ChatFloatingActions",
          triggerElementRef: qF,
          options: [...oF.map((FF => {
            let {
              icon: LF,
              text: yF,
              onClick: EF
            } = FF;
            return {
              icon: LF,
              text: yF,
              onPointerDown: EF
            }
          })), ...sF, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: FF => {
              (0, uF.j)(nF, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: cF && "blocked" !== hF
          }]
        }), (0, fF.jsx)(AF.b, {
          text: yF.content,
          friendBadgeFor: IF ? nF : void 0
        }, yF.clientChatMsgId)]
      }, yF.clientChatMsgId)
    }))
  },
  42580: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      CodeEditor: () => ZV
    });
    var EF = yF(70),
      VF = yF(22),
      UF = yF(1920),
      ZF = yF(430),
      pF = yF(2639),
      uF = yF(42586),
      HF = yF(42603),
      NF = yF(2687),
      rF = yF(3431),
      AF = yF(1379),
      CF = yF(1546),
      JF = yF(6983),
      GF = yF(4224),
      eF = yF(1936),
      bF = yF(104),
      vF = yF(2611),
      QF = yF(1945),
      MF = yF(1302),
      wF = yF.n(MF),
      aF = yF(1469),
      RF = yF(419),
      qF = yF(727),
      gF = yF(4220),
      fF = yF(42617),
      tF = yF(713),
      XF = yF(41697),
      kF = yF(439),
      PF = yF(1824),
      nF = yF(1798),
      IF = yF(1789),
      DF = yF(4166),
      WF = yF(1343);

    function KF(FF) {
      let {
        peers: LF
      } = FF;
      const [yF, VF] = (0, EF.useState)(null), UF = (0, NF.i)("players"), ZF = (0, EF.useRef)(LF);
      LF.length > 0 && (ZF.current = LF);
      const pF = ZF.current;
      return 0 === pF.length ? null : (0, WF.jsx)("div", {
        className: "CodeEditorPresence",
        children: pF.map((FF => {
          var LF, EF;
          const ZF = null !== (LF = null === (EF = UF.byId[FF.playerId]) || void 0 === EF ? void 0 : EF.cosmetics) && void 0 !== LF ? LF : {};
          return (0, WF.jsxs)("div", {
            className: wF()("PresenceIcon", {
              Viewer: !FF.isEditor
            }),
            style: {
              backgroundColor: FF.colour
            },
            onMouseEnter: () => {
              VF(FF.playerId)
            },
            onMouseLeave: () => {
              VF(null)
            },
            children: [(0, WF.jsx)(DF.b, {
              cosmetics: ZF
            }), yF === FF.playerId && (0, WF.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: FF.colour
              },
              children: FF.playerName
            })]
          }, FF.playerId)
        }))
      })
    }
    var cF = yF(1056),
      mF = yF(42608),
      hF = yF(42280),
      zF = yF(42624);

    function BF(FF) {
      const LF = FF.split("/"),
        yF = [];
      for (let EF = 1; EF < LF.length; EF++) yF.push(LF.slice(0, EF).join("/"));
      return yF
    }

    function oF(FF) {
      return FF.slice(FF.lastIndexOf("/") + 1)
    }
    var sF = yF(42610);
    const SF = (0, EF.memo)((function(FF) {
      var LF;
      let {
        files: yF,
        activePath: VF,
        canEdit: UF,
        directoryLinked: ZF,
        pluginNames: pF,
        activePluginName: uF,
        activePluginFile: HF,
        onSelect: NF,
        onSelectPlugin: rF,
        onCreate: AF,
        onRename: CF,
        onRenameFolder: JF,
        onDelete: GF,
        onToggleDirectorySync: bF,
        schematics: vF,
        onManageSchematic: QF
      } = FF;
      const {
        t: MF
      } = (0, aF.H)(), wF = null !== (LF = (0, fF.d)(yF)) && void 0 !== LF ? LF : qF.f, RF = Object.keys(yF), [tF, kF] = (0, EF.useState)((() => new Set)), nF = function(FF, LF, yF) {
        const EF = {
          folders: new Map,
          files: []
        };
        for (const ZF of FF) {
          if (ZF === LF) continue;
          let FF = EF;
          for (const LF of BF(ZF)) {
            let yF = FF.folders.get(LF);
            yF || (yF = {
              folders: new Map,
              files: []
            }, FF.folders.set(LF, yF)), FF = yF
          }
          FF.files.push(ZF)
        }
        const VF = [];
        FF.includes(LF) && VF.push({
          kind: "file",
          path: LF,
          name: oF(LF),
          depth: 0
        });
        const UF = (FF, LF) => {
          const EF = [...FF.folders.entries()].sort(((FF, LF) => {
            let [yF] = FF, [EF] = LF;
            return yF.localeCompare(EF)
          }));
          for (const [ZF, pF] of EF) {
            const FF = yF.has(ZF);
            VF.push({
              kind: "folder",
              path: ZF,
              name: oF(ZF),
              depth: LF,
              collapsed: FF
            }), FF || UF(pF, LF + 1)
          }
          FF.files.sort(((FF, LF) => FF.localeCompare(LF)));
          for (const yF of FF.files) VF.push({
            kind: "file",
            path: yF,
            name: oF(yF),
            depth: LF
          })
        };
        return UF(EF, 0), VF
      }(RF, wF, tF);
      (0, EF.useEffect)((() => {
        kF((FF => {
          const LF = new Set(FF);
          let yF = !1;
          for (const EF of BF(VF)) yF = LF.delete(EF) || yF;
          return yF ? LF : FF
        }))
      }), [VF]);
      const DF = RF.length >= XF.E,
        KF = (FF, LF) => {
          if (FF.length > gF.z) return `Path must be at most ${gF.z} characters`;
          if (!(0, gF.v)(FF)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === FF) return "index.d.ts cannot be the world-code entry";
          const EF = !!LF && (0, fF.g)(LF, FF);
          if (LF && (0, fF.i)(LF) && !EF) return `Cannot rename ${LF} (only swapping ${qF.f} and ${qF.h} is allowed)`;
          if (FF in yF) return "A file with that path already exists";
          if ((0, fF.i)(FF) && !EF) {
            if ((FF === qF.f ? qF.h : qF.f) in yF) return `World code cannot have both ${qF.f} and ${qF.h}`
          }
          return null
        },
        cF = FF => {
          IF.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === FF ? void 0 : `${FF}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${sF.d}`,
            validate: FF => KF(FF)
          }).getResult().then((FF => {
            "notificationTornDown" !== FF && null !== FF && "submit" === FF.type && AF(FF.value)
          }))
        },
        hF = FF => {
          IF.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: FF,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${sF.d}`,
            validate: LF => LF === FF ? "That is already the file's path" : KF(LF, FF)
          }).getResult().then((LF => {
            "notificationTornDown" !== LF && null !== LF && "submit" === LF.type && CF(FF, LF.value)
          }))
        },
        SF = FF => {
          const LF = FF => FF.replace(/\/+$/, "");
          IF.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: FF,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${sF.d}`,
            validate: yF => {
              const EF = LF(yF);
              if (EF === FF) return "That is already the folder's path";
              for (const [LF, VF] of(0, fF.n)(RF, FF, EF)) {
                const FF = KF(VF, LF);
                if (null !== FF) return FF
              }
              return null
            }
          }).getResult().then((yF => {
            "notificationTornDown" !== yF && null !== yF && "submit" === yF.type && JF(FF, LF(yF.value))
          }))
        },
        lF = FF => {
          IF.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: FF
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: sF.d
          }).getResult().then((LF => {
            !0 === LF && GF(FF)
          }))
        };
      return (0, WF.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, WF.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, WF.jsx)("span", {
            children: "Files"
          }), UF && !DF && (0, WF.jsx)(eF.l, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              cF()
            },
            children: (0, WF.jsx)(PF.b, {
              name: "plus"
            })
          })]
        }), (0, WF.jsxs)("div", {
          className: "FileTreeList",
          children: [nF.map((FF => {
            const LF = FF.path;
            if ("folder" === FF.kind) return (0, WF.jsx)(jF, {
              path: LF,
              name: FF.name,
              depth: FF.depth,
              collapsed: FF.collapsed,
              onToggle: () => {
                var FF;
                FF = LF, kF((LF => {
                  const yF = new Set(LF);
                  return yF.delete(FF) || yF.add(FF), yF
                }))
              },
              canCreate: UF && !DF,
              canRename: UF,
              onCreate: cF,
              onRename: SF
            }, `folder:${LF}`);
            const EF = (0, fF.i)(LF),
              ZF = qF.f in yF && qF.h in yF,
              pF = !EF || ZF,
              HF = null === uF && LF === VF;
            return (0, WF.jsx)(xF, {
              path: LF,
              label: FF.name,
              depth: FF.depth,
              isActive: HF,
              canRename: UF,
              onSelect: NF,
              onRename: hF,
              onDelete: lF,
              canDelete: pF && UF
            }, LF)
          })), (0, WF.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, WF.jsxs)("span", {
              children: ["Schematics (", Object.keys(vF).length, "/", zF.f, ")"]
            }), UF && (0, WF.jsx)(eF.l, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(vF).length >= zF.f,
              onClick: () => {
                QF("")
              },
              children: (0, WF.jsx)(PF.b, {
                name: "plus"
              })
            })]
          }), Object.keys(vF).sort().map((FF => (0, WF.jsx)(xF, {
            path: FF,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: QF
          }, FF))), pF.length > 0 && (0, WF.jsxs)(WF.Fragment, {
            children: [(0, WF.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, WF.jsx)("span", {
                children: "Plugins"
              })
            }), pF.map((FF => {
              var LF;
              const yF = mF.e[FF],
                EF = Object.keys(null !== (LF = null === yF || void 0 === yF ? void 0 : yF.files) && void 0 !== LF ? LF : {
                  "index.ts": ""
                }).sort(((FF, LF) => "index.ts" === FF ? -1 : "index.ts" === LF ? 1 : FF.localeCompare(LF)));
              return (0, WF.jsxs)("div", {
                children: [(0, WF.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, fF.x)(FF)
                }), EF.map((LF => (0, WF.jsx)(xF, {
                  path: LF,
                  nested: !0,
                  isActive: uF === FF && HF === LF,
                  canRename: !1,
                  onSelect: () => {
                    rF(FF, LF)
                  },
                  canDelete: !1
                }, LF)))]
              }, FF)
            }))]
          })]
        }), (0, WF.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, WF.jsx)(eF.d, {
            className: "FileTreeFooterButton",
            onClick: bF,
            children: MF(ZF ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function lF(FF) {
      return FF > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": FF
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function OF(FF) {
      let {
        depth: LF
      } = FF;
      return (0, WF.jsx)(WF.Fragment, {
        children: Array.from({
          length: LF
        }, ((FF, LF) => (0, WF.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": LF
          }
        }, LF)))
      })
    }

    function jF(FF) {
      let {
        path: LF,
        name: yF,
        depth: EF,
        collapsed: VF,
        onToggle: UF,
        canCreate: ZF,
        canRename: pF,
        onCreate: uF,
        onRename: HF
      } = FF;
      const NF = [];
      ZF && NF.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          uF(LF)
        }
      }), pF && NF.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          HF(LF)
        }
      });
      const rF = lF(EF);
      return (0, WF.jsxs)("div", {
        className: wF()("FileTreeItem FileTreeFolder", rF.className),
        style: rF.style,
        children: [(0, WF.jsx)(OF, {
          depth: EF
        }), (0, WF.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !VF,
          onClick: UF,
          children: [(0, WF.jsx)(PF.b, {
            className: "FileTreeFolderCaret",
            name: VF ? "caret-right" : "caret-down"
          }), (0, WF.jsx)(PF.b, {
            className: "FileTreeFolderIcon",
            name: VF ? "folder" : "folder-open"
          }), yF]
        }), (0, WF.jsx)(YF, {
          path: LF,
          actions: NF
        })]
      })
    }

    function YF(FF) {
      let {
        path: LF,
        actions: yF
      } = FF;
      const VF = (0, EF.useRef)(null);
      return 0 === yF.length ? null : (0, WF.jsxs)("div", {
        ref: VF,
        className: "FileTreeItemActions",
        children: [(0, WF.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${LF}`,
          children: (0, WF.jsx)(PF.b, {
            name: "ellipsis"
          })
        }), (0, WF.jsx)(hF.c, {
          triggerElementRef: VF,
          options: yF
        })]
      })
    }

    function xF(FF) {
      let {
        path: LF,
        label: yF = LF,
        depth: EF = 0,
        isActive: VF,
        canRename: UF,
        onSelect: ZF,
        onRename: pF,
        onDelete: uF,
        canDelete: HF,
        nested: NF
      } = FF;
      const rF = [];
      UF && pF && rF.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          pF(LF)
        }
      }), HF && uF && rF.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          uF(LF)
        }
      });
      const AF = lF(EF);
      return (0, WF.jsxs)("div", {
        className: wF()("FileTreeItem", AF.className, {
          Active: VF,
          Nested: NF
        }),
        style: AF.style,
        children: [(0, WF.jsx)(OF, {
          depth: EF
        }), (0, WF.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: yF === LF ? void 0 : LF,
          onClick: () => {
            ZF(LF)
          },
          children: yF
        }), (0, WF.jsx)(YF, {
          path: LF,
          actions: rF
        })]
      })
    }
    async function TF(FF) {
      const LF = (0, fF.d)(FF);
      if (!LF || "" === FF[LF].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: EF
      } = await Promise.all([yF.e(362), yF.e(363)]).then((() => yF(54976)));
      return (0, mF.c)(EF(FF))
    }
    var iF = yF(42633),
      dF = yF(698),
      FL = yF(1583);

    function LL(FF, LF) {
      const yF = Object.keys(FF),
        EF = Object.keys(LF);
      if (yF.length !== EF.length) return !1;
      for (const VF of yF)
        if (!(VF in LF) || FF[VF] !== LF[VF]) return !1;
      return !0
    }

    function yL(FF, LF) {
      const yF = [],
        EF = [],
        VF = [];
      for (const UF of Object.keys(LF)) UF in FF ? FF[UF] !== LF[UF] && VF.push(UF) : yF.push(UF);
      for (const UF of Object.keys(FF)) UF in LF || EF.push(UF);
      return yF.sort(), EF.sort(), VF.sort(), {
        creates: yF,
        deletes: EF,
        updates: VF
      }
    }

    function EL(FF, LF) {
      var yF;
      const EF = {
          ...FF
        },
        VF = (0, fF.d)(LF),
        UF = (0, fF.d)(EF);
      if (qF.f in EF && qF.h in EF) {
        const FF = null !== VF && void 0 !== VF ? VF : qF.h,
          yF = FF === qF.f ? qF.h : qF.f;
        var ZF;
        if (!(FF in EF)) EF[FF] = null !== (ZF = LF[FF]) && void 0 !== ZF ? ZF : "";
        return delete EF[yF], EF
      }
      var pF;
      return VF && !(VF in EF) ? (UF || (EF[VF] = null !== (pF = LF[VF]) && void 0 !== pF ? pF : ""), EF) : (UF || VF || (EF[qF.f] = null !== (yF = EF[qF.f]) && void 0 !== yF ? yF : "", delete EF[qF.h]), EF)
    }

    function VL(FF, LF) {
      const yF = (0, fF.d)(LF),
        EF = qF.f in LF && qF.h in LF;
      return FF.filter((FF => !(0, fF.i)(FF) || (!!EF || yF !== FF)))
    }
    async function UL(FF, LF, EF) {
      const VF = FF.getLobbyFiles(),
        UF = (0, XF.o)(EF, (0, fF.q)(VF, LF)),
        ZF = await FF.ensureJoined(LF),
        uF = (0, gF.B)(ZF.docKey);
      if (ZF.doc === UF) return;
      for (let yF = 0; yF < 100; yF++) {
        const yF = FF.getCollabSnapshot();
        if (yF && (0, gF.B)(yF.docKey) === uF && FF.getActivePath() === LF) {
          if (FF.replaceActiveDoc(uF, UF)) return;
          await (0, dF.M)(40)
        } else await (0, dF.M)(40)
      }
      const {
        ChangeSet: HF
      } = await yF.e(359).then((() => yF(54596))), NF = FF.getCollabSnapshot(), CF = NF && (0, gF.B)(NF.docKey) === uF ? NF : ZF;
      await async function(FF, LF, yF, EF) {
        const VF = FF.of({
            from: 0,
            to: yF.length,
            insert: EF
          }, yF.length),
          UF = JSON.stringify([{
            clientID: LF.clientID,
            changes: VF.toJSON()
          }]),
          ZF = (0, gF.B)(LF.docKey);
        UF.length <= gF.j ? pF.gameBridge.send("sendCodeCollab", {
          sL: gF.e.Push,
          lL: ZF,
          OL: LF.version,
          xL: UF
        }) : await (0, AF.postJsonWithMetricsCookiesAndJsonResponse)(`${LF.httpConfig.gsUrl}/code/collab-push`, rF.j["collab-push"].toBuffer({
          gameNameWithVariation: LF.httpConfig.gameNameWithVariation,
          lobbyName: LF.httpConfig.lobbyName,
          docKey: ZF,
          version: LF.version,
          updates: UF
        }), {
          retries: 0
        })
      }(HF, CF, CF.doc, UF)
    }
    class ZL {
      constructor(FF) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = FF
      }
      async writeLobbyFiles(FF) {
        const LF = {
            ...this.bridge.getLobbyFiles()
          },
          yF = {
            ...LF
          };
        for (const {
            path: UF,
            text: ZF
          }
          of FF) yF[UF] = ZF;
        if (!FF.every((FF => {
            let {
              path: LF,
              text: EF
            } = FF;
            return (0, XF.o)(EF, (0, fF.q)(yF, LF)) === EF
          }))) return !1;
        const EF = [];
        try {
          for (const {
              path: LF,
              text: yF
            }
            of FF) EF.push(LF), LF in this.bridge.getLobbyFiles() || (this.bridge.createFile(LF, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(LF, !0)), await UL(this.bridge, LF, yF)
        } catch (VF) {
          for (const FF of EF) FF in LF ? await UL(this.bridge, FF, LF[FF]).catch((LF => {
            console.error("World Code AI: couldn't put back", FF, LF)
          })) : this.bridge.deleteFile(FF);
          throw VF
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const FF = await (0, iF.t)(this.bridge.getStorageKey());
        return !!FF && (this.handle = FF, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(FF), !0)
      }
      async unlinkFolder() {
        const FF = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, iF.d)(FF), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const FF = this.bridge.getStorageKey(),
          LF = await (0, iF.q)(FF);
        return !!LF && (!!await (0, iF.h)(LF, "readwrite") && (this.handle = LF, this.linked = !0, await (0, iF.H)(FF, LF), await this.scaffoldLocalTypes(LF), !0))
      }
      scaffoldLocalTypes(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const EF = (await TF(LF)).map((FF => mF.e[FF])),
              VF = EF.map((FF => {
                var LF;
                return `${FF.name}:${Object.keys(null!==(LF=null===FF||void 0===FF?void 0:FF.files)&&void 0!==LF?LF:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === VF) return;
            const {
              ensureLocalBloxdTypes: UF
            } = await Promise.all([yF.e(117), yF.e(360), yF.e(367)]).then((() => yF(54983)));
            await UF(FF, EF), this.scaffoldedPluginNamesKey = VF
          } catch (EF) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", EF)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(FF) {
        this.handle && await this.scaffoldLocalTypes(this.handle, FF), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(FF)
      }
      async onDocTextChanged(FF, LF) {
        if (!this.handle) return;
        const yF = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [FF]: LF
        })];
        this.running && (this.pendingDocText.set(FF, LF), yF.push(this.flushDocTextToDisk())), await Promise.all(yF)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const FF = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const LF = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [yF, EF] of LF) this.lastSynced[yF] !== EF && (await (0, iF.P)(FF, yF, EF), this.lastSynced = {
              ...this.lastSynced,
              [yF]: EF
            })
          }
        } catch (LF) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", LF), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, iF.x)(this.handle))
          } catch (FF) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", FF)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, iF.h)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const LF = this.bridge.getLobbyFiles(),
              yF = await (0, iF.x)(this.handle);
            for (const FF of Object.keys(LF).filter(zF.b)) {
              if (yF[FF] === iF.n) return void this.bridge.setMessage(`Move ${FF} outside the linked folder before syncing its placeholder.`, "warning");
              yF[FF] = zF.o
            }
            if (LL(yF, LF)) {
              for (const FF of Object.keys(LF).filter(zF.b)) await (0, iF.P)(this.handle, FF, zF.o);
              return this.lastSynced = {
                ...yF
              }, void this.beginWatch()
            }
            const EF = await this.promptReconcile(function(FF) {
              return null !== (0, fF.d)(FF)
            }(yF));
            if ("unlink" === EF) return void await this.unlinkFolder();
            if ("dismissed" === EF) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === EF) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(yF);
                for (const FF of Object.keys(LF).filter(zF.b)) await (0, iF.P)(this.handle, FF, zF.o);
                this.lastSynced = {
                  ...await (0, iF.x)(this.handle)
                }
              } else await (0, iF.R)(this.handle, LF), this.lastSynced = {
                ...LF
              }
            } catch (FF) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", FF), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(FF) {
        return await new Promise((LF => {
          const yF = [{
              choice: "local",
              Button: eF.d,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: eF.d,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: eF.d,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            EF = (0, WF.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, WF.jsx)(FL.e, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, WF.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: FF ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, WF.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: yF.filter((LF => "local" !== LF.choice || FF)).map((FF => {
                  let {
                    choice: yF,
                    Button: EF,
                    labelKey: UF,
                    descriptionKey: ZF
                  } = FF;
                  return (0, WF.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, WF.jsx)(EF, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (FF => {
                          VF.tearDownNotification(), LF(FF)
                        })(yF)
                      },
                      children: this.bridge.t(`codeEditor:${UF}`)
                    }), (0, WF.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${ZF}`)
                    })]
                  }, yF)
                }))
              })]
            }),
            VF = IF.NotificationProvider.showCustomPopup({
              body: EF,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: sF.d
            });
          VF.getResult().then((FF => {
            "notificationTornDown" === FF && LF("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, iF.L)(this.handle, (FF => {
          this.onDiskFilesChanged(FF)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (FF) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", FF)
        }
      }
      async onDiskFilesChanged(FF) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const LF = this.bridge.getLobbyFiles();
        let yF = EL(FF, this.lastSynced);
        for (const UF in LF)
          if ((0, zF.b)(UF) && yF[UF] === iF.n) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const EF = Object.keys(yF).filter((FF => (0, zF.b)(FF) && !(FF in LF)));
        EF.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const UF of Object.keys(LF).filter(zF.b))(UF in yF || EF.length > 0 || !(UF in this.lastSynced)) && (yF[UF] = zF.o);
        if (!LL(yF, FF)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(FF, yF), yF = EL(await (0, iF.x)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!LL(yF, this.lastSynced)) {
          this.applying = !0;
          try {
            const FF = yL(this.lastSynced, yF);
            if (await this.pushDiskDeltaToLobby(yF, LF), null !== this.lastLobbySeen)
              for (const yF of [...FF.creates, ...FF.updates, ...FF.deletes])(0, zF.b)(yF) || (yF in LF ? this.lastLobbySeen[yF] = LF[yF] : delete this.lastLobbySeen[yF]);
            this.lastSynced = {
              ...yF
            }
          } catch (VF) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", VF), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(FF, LF) {
        if (this.handle) {
          for (const yF of Object.keys(FF)) yF in LF || await (0, iF.z)(this.handle, yF);
          for (const [yF, EF] of Object.entries(LF)) FF[yF] !== EF && await (0, iF.P)(this.handle, yF, EF)
        }
      }
      async applyRemoteTreeToDisk(FF) {
        if (!this.handle) return;
        const LF = this.lastLobbySeen;
        if (null === LF) return void(this.lastLobbySeen = {
          ...FF
        });
        const yF = Object.keys(FF).filter((yF => LF[yF] !== FF[yF])),
          EF = Object.keys(LF).filter((LF => !(LF in FF)));
        if (0 !== yF.length || 0 !== EF.length) {
          this.applying = !0;
          try {
            for (const LF of [...EF, ...yF]) try {
              if (LF in FF) await (0, iF.P)(this.handle, LF, FF[LF]), this.lastSynced = {
                ...this.lastSynced,
                [LF]: FF[LF]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [LF]: FF[LF]
              };
              else {
                await (0, iF.z)(this.handle, LF);
                const FF = {
                  ...this.lastSynced
                };
                delete FF[LF], this.lastSynced = FF;
                const yF = {
                  ...this.lastLobbySeen
                };
                delete yF[LF], this.lastLobbySeen = yF
              }
            } catch (VF) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", VF), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(FF, LF) {
        const yF = function(FF, LF) {
          const yF = (0, fF.d)(FF),
            EF = (0, fF.d)(LF);
          return yF && EF && yF !== EF ? {
            from: yF,
            to: EF
          } : null
        }(FF, LF);
        return !!yF && (this.bridge.renameFile(yF.from, yF.to), await this.bridge.waitForLobbyPath(yF.to, !0), !0)
      }
      async applyLocalTreeToLobby(FF) {
        var LF;
        const yF = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), FF);
        const EF = this.bridge.getLobbyFiles(),
          VF = yL(EF, FF),
          UF = VL(VF.deletes, EF);
        for (const HF of VF.creates)(0, zF.b)(HF) || (this.bridge.createFile(HF, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(HF, !0));
        for (const HF of UF)(0, zF.b)(HF) || (this.bridge.deleteFile(HF), await this.bridge.waitForLobbyPath(HF, !1));
        if (!(0, fF.d)(this.bridge.getLobbyFiles()) && !(0, fF.d)(FF)) {
          if (this.bridge.createFile(qF.f, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(qF.f, !0), !this.handle) return;
          await (0, iF.P)(this.handle, qF.f, ""), FF = {
            ...FF,
            [qF.f]: ""
          }
        }
        const ZF = this.bridge.getLobbyFiles();
        for (const HF of Object.keys(FF))(0, zF.b)(HF) || ZF[HF] !== FF[HF] && await UL(this.bridge, HF, FF[HF]);
        const pF = this.bridge.getLobbyFiles(),
          uF = yF in pF ? yF : null !== (LF = (0, fF.d)(pF)) && void 0 !== LF ? LF : qF.f;
        await this.bridge.ensureJoined(uF)
      }
      async pushDiskDeltaToLobby(FF, LF) {
        const yF = this.bridge.getActivePath(),
          EF = await this.renameLobbyEntryIfSwitched(LF, FF) ? this.bridge.getLobbyFiles() : LF,
          VF = yL(this.lastSynced, FF),
          UF = VL(VF.deletes, EF).filter((FF => FF in EF));
        for (const ZF of VF.creates)(0, zF.b)(ZF) || (ZF in this.bridge.getLobbyFiles() || (this.bridge.createFile(ZF, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(ZF, !0)), await UL(this.bridge, ZF, FF[ZF]));
        for (const ZF of UF)(0, zF.b)(ZF) ? await this.bridge.deleteSchematic(ZF) : (this.bridge.deleteFile(ZF), await this.bridge.waitForLobbyPath(ZF, !1));
        for (const ZF of VF.updates)(0, zF.b)(ZF) || await UL(this.bridge, ZF, FF[ZF]);
        yF in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== yF && await this.bridge.ensureJoined(yF)
      }
    }
    var pL = yF(1484);

    function uL() {
      const {
        websocketUrl: FF,
        gameNameWithVariation: LF,
        lobbyName: yF
      } = pF.gameBridge.latest("connectedGame");
      return {
        gsUrl: pL.clientSideServerUrls.getHttpUrlFromWebSocketUrl(FF),
        gameNameWithVariation: LF,
        lobbyName: yF
      }
    }
    async function HL(FF) {
      const {
        gsUrl: LF,
        gameNameWithVariation: yF,
        lobbyName: EF
      } = uL();
      return await (0, AF.postBinaryWithMetricsCookiesAndCustomResponse)(`${LF}/code/schematics`, rF.Mb.schematics.toBuffer({
        gameNameWithVariation: yF,
        lobbyName: EF,
        request: JSON.stringify(FF)
      }), {
        retries: 0
      }, AF.HttpPayloadType.json)
    }
    var NL = yF(683),
      rL = yF(2289),
      AL = yF(38878);

    function CL(FF) {
      let {
        path: LF,
        revision: yF
      } = FF;
      const [VF, UF] = (0, EF.useState)(""), [ZF, pF] = (0, EF.useState)(!1), [uF, HF] = (0, EF.useState)(0);
      return (0, EF.useEffect)((() => {
        let FF = !1;
        return UF(""), pF(!1), HL({
          action: "preview",
          path: LF
        }).then((LF => {
          FF || UF(`data:image/webp;base64,${LF.previewBase64}`)
        })).catch((LF => {
          console.error("Could not load schematic preview", LF), FF || pF(!0)
        })), () => {
          FF = !0
        }
      }), [LF, yF, uF]), (0, WF.jsxs)("div", {
        className: "SchematicPreview",
        children: [VF && (0, WF.jsx)("img", {
          src: VF,
          alt: `Preview of ${LF}`
        }), !VF && !ZF && (0, WF.jsx)(QF.c, {
          loaderType: "Secondary"
        }), ZF && (0, WF.jsxs)(WF.Fragment, {
          children: [(0, WF.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, WF.jsx)(eF.d, {
            onClick: () => {
              HF(uF + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var JL = yF(6084);

    function GL(FF) {
      var LF;
      let {
        initialPath: yF,
        onChanged: VF,
        onClose: UF
      } = FF;
      const ZF = "" === yF,
        [pF, uF] = (0, EF.useState)(null),
        [HF, NF] = (0, EF.useState)(yF),
        [rF, CF] = (0, EF.useState)(!1),
        [JF, GF] = (0, EF.useState)(!1),
        [bF, vF] = (0, EF.useState)(null),
        [QF, MF] = (0, EF.useState)(!1),
        [wF, aF] = (0, EF.useState)(""),
        RF = (0, EF.useRef)(null),
        qF = (0, EF.useRef)(!1),
        gF = (0, EF.useRef)(!0);
      (0, EF.useEffect)((() => (gF.current = !0, HL({
        action: "state"
      }).then((FF => {
        gF.current && uF(FF)
      })).catch((FF => {
        console.error("Could not load schematic assets", FF), gF.current && aF("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        gF.current = !1
      })), []);
      const fF = null === pF || void 0 === pF ? void 0 : pF.assets[yF],
        tF = Object.keys(null !== (LF = null === pF || void 0 === pF ? void 0 : pF.assets) && void 0 !== LF ? LF : {}).length,
        XF = HF.trim(),
        kF = XF ? (0, zF.b)(XF) ? null !== pF && void 0 !== pF && pF.assets[XF] && (ZF || XF !== yF) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        PF = !!XF && !kF && (ZF ? tF < zF.f : XF !== yF),
        nF = QF || !pF;
      async function IF(FF) {
        if (!qF.current && gF.current) {
          qF.current = !0, MF(!0), aF("");
          try {
            const LF = await HL({
              ...FF,
              expectedRevision: pF.revision
            });
            VF(LF), gF.current && UF()
          } catch (yF) {
            var LF;
            if (console.error("Schematic asset operation failed", yF), gF.current) aF(yF instanceof NL.d ? null !== (LF = yF.errorMessageForUser) && void 0 !== LF ? LF : yF.message : String(yF));
            try {
              const FF = await HL({
                action: "state"
              });
              VF(FF), gF.current && uF(FF)
            } catch (EF) {
              console.error("Could not refresh schematic assets", EF)
            }
          } finally {
            qF.current = !1, gF.current && MF(!1)
          }
        }
      }
      return (0, WF.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, WF.jsx)(FL.e, {
          children: ZF ? "New schematic" : rF ? "Rename schematic" : "Schematic"
        }), wF && (0, WF.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: wF
        }), !pF && !wF && (0, WF.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, WF.jsxs)("fieldset", {
          disabled: nF,
          children: [ZF || rF ? (0, WF.jsxs)("label", {
            className: "SchematicField",
            children: [(0, WF.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, WF.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, WF.jsx)(rL.e, {
                className: "InputGenericPopupInput",
                defaultValue: yF,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: NF
              }, rF ? "rename" : "create")
            })]
          }) : (0, WF.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: yF
          }), (ZF || rF) && kF && (0, WF.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: kF
          }), ZF ? (0, WF.jsxs)(WF.Fragment, {
            children: [tF >= zF.f && (0, WF.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", zF.f, " maximum)."]
            }), JF ? (0, WF.jsxs)(WF.Fragment, {
              children: [(0, WF.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, WF.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": nF || !PF,
                children: (0, WF.jsx)(AL.d, {
                  loading: null === bF,
                  schematics: null !== bF && void 0 !== bF ? bF : [],
                  disableAutoExport: !0,
                  onSchematicPicked: FF => {
                    !nF && PF && IF({
                      action: "profile",
                      path: XF,
                      schematicId: FF.schematicId
                    })
                  }
                })
              }), (0, WF.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, WF.jsx)(eF.d, {
                  className: "InputGenericPopupButton",
                  disabled: nF,
                  onClick: () => {
                    GF(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, WF.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, WF.jsx)(eF.d, {
                className: "InputGenericPopupButton",
                disabled: nF || !PF,
                onClick: () => {
                  (0, JL.h)(RF.current)
                },
                children: "Upload Schematic"
              }), (0, WF.jsx)(eF.d, {
                className: "InputGenericPopupButton",
                disabled: nF || !PF,
                onClick: () => {
                  !async function() {
                    if (GF(!0), aF(""), !bF) try {
                      const FF = await (0, AF.postJsonWithMetricsCookiesAndJsonResponse)(`${pL.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      gF.current && vF(FF)
                    } catch (FF) {
                      console.error("Could not load profile schematics", FF), gF.current && (GF(!1), aF("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, WF.jsx)("input", {
              ref: RF,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: FF => {
                var LF;
                const yF = null === (LF = FF.target.files) || void 0 === LF ? void 0 : LF[0];
                if (FF.target.value = "", !yF) return;
                if (yF.size > zF.i) return void aF("The schematic file is too large.");
                const EF = XF;
                MF(!0);
                const VF = new FileReader;
                VF.onload = () => {
                  IF({
                    action: "upload",
                    path: EF,
                    base64: String(VF.result).split(",")[1]
                  })
                }, VF.onerror = () => {
                  console.error("Could not read schematic file", VF.error), gF.current && (MF(!1), aF("Could not read the selected file."))
                }, VF.readAsDataURL(yF)
              }
            })]
          }) : fF ? (0, WF.jsxs)(WF.Fragment, {
            children: [!rF && (0, WF.jsx)(CL, {
              path: yF,
              revision: pF.revision
            }), !rF && (0, WF.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(fF.byteSize / 1024), " KB \xb7 ", fF.dimensions.join(" \xd7 "), " blocks"]
            }), (0, WF.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: rF ? (0, WF.jsxs)(WF.Fragment, {
                children: [(0, WF.jsx)(eF.d, {
                  className: "InputGenericPopupButton",
                  disabled: nF || !PF,
                  onClick: () => {
                    IF({
                      action: "rename",
                      path: yF,
                      newPath: XF
                    })
                  },
                  children: "Rename"
                }), (0, WF.jsx)(eF.d, {
                  className: "InputGenericPopupButton",
                  disabled: nF,
                  onClick: () => {
                    CF(!1), NF(yF)
                  },
                  children: "Cancel"
                })]
              }) : (0, WF.jsxs)(WF.Fragment, {
                children: [(0, WF.jsx)(eF.d, {
                  className: "InputGenericPopupButton",
                  disabled: nF,
                  onClick: () => {
                    CF(!0)
                  },
                  children: "Rename"
                }), (0, WF.jsx)(eF.I, {
                  className: "InputGenericPopupButton",
                  disabled: nF,
                  onClick: () => {
                    IF({
                      action: "remove",
                      path: yF
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : pF && (0, WF.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function eL(FF) {
      if ("string" !== typeof FF) return null;
      try {
        const LF = JSON.parse(FF);
        return (0, fF.k)(null === LF || void 0 === LF ? void 0 : LF.worldCodeEngine) && "boolean" === typeof LF.engineLocked && function(FF) {
          if (null === FF) return !0;
          const LF = null === FF || void 0 === FF ? void 0 : FF.location;
          return "string" === typeof(null === FF || void 0 === FF ? void 0 : FF.reason) && (null === LF || "string" === typeof(null === LF || void 0 === LF ? void 0 : LF.path) && Number.isInteger(LF.line))
        }(LF.fallback) ? LF : (console.error("[CodeCollab] Malformed engine settings", FF), null)
      } catch (LF) {
        return console.error("[CodeCollab] Failed to parse engine settings", LF), null
      }
    }

    function bL(FF) {
      let {
        length: LF,
        worldCodeOtherFilesLength: yF
      } = FF;
      const {
        t: EF,
        selectedLanguage: VF
      } = (0, aF.H)(), UF = void 0 !== yF, ZF = UF ? (uF = yF, (pF = LF) >= (0, XF.C)(uF) ? "full" : pF + uF >= 48e4 ? "counter" : "none") : function(FF) {
        return FF >= XF.e ? "full" : FF >= 3e4 ? "counter" : "none"
      }(LF);
      var pF, uF;
      const HF = "full" === ZF ? UF ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        NF = (0, aF.q)(VF.code, HF),
        rF = (UF ? XF.H : XF.e).toLocaleString(NF),
        AF = UF ? LF + yF : LF;
      return (0, WF.jsxs)(WF.Fragment, {
        children: ["counter" === ZF && (0, WF.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: EF(HF, {
            length: AF.toLocaleString(NF),
            max: rF
          })
        }), (0, WF.jsx)("div", {
          className: "full" === ZF ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === ZF && EF(HF, {
            max: rF
          })
        })]
      })
    }

    function vL(FF) {
      let {
        fallback: LF,
        onGoToLine: yF
      } = FF;
      const {
        t: EF
      } = (0, aF.H)(), {
        location: VF
      } = LF;
      return (0, WF.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [EF("codeEditorEngine:notice", {
          reason: LF.reason
        }), VF && (0, WF.jsxs)(WF.Fragment, {
          children: [" ", (0, WF.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              yF(VF.path, VF.line)
            },
            children: EF("codeEditorEngine:goToLine", {
              line: String(VF.line)
            })
          })]
        })]
      })
    }
    var QL = yF(42588),
      ML = yF(7924),
      wL = yF(42638),
      aL = yF(6751),
      RL = yF(42645),
      qL = yF(42653),
      gL = yF(42671),
      fL = yF(42676),
      tL = yF(87),
      XL = yF(1078),
      kL = yF(42683);
    const PL = ["chat", "console", "worldView", "docs", "ai"],
      nL = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      IL = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      DL = ["left", "right", "top", "bottom"];

    function WL(FF) {
      return {
        ids: [FF],
        active: FF
      }
    }
    const KL = {
      left: [WL("chat")],
      right: [WL("worldView"), WL("docs"), WL("ai")],
      top: [],
      bottom: [WL("console")]
    };

    function cL(FF) {
      return "left" === FF || "right" === FF
    }

    function mL(FF, LF) {
      return DL.find((yF => FF[yF].some((FF => FF.ids.includes(LF)))))
    }

    function hL(FF, LF) {
      return FF[mL(FF, LF)].find((FF => FF.ids.includes(LF)))
    }

    function zL(FF, LF) {
      return Object.fromEntries(DL.map((yF => [yF, FF[yF].map(LF).filter((FF => FF.ids.length > 0))])))
    }

    function BL(FF, LF) {
      const yF = FF.ids.indexOf(LF);
      if (-1 === yF) return FF;
      const EF = FF.ids.filter((FF => FF !== LF));
      return {
        ids: EF,
        active: FF.active === LF ? EF[Math.min(yF, EF.length - 1)] : FF.active
      }
    }

    function oL(FF, LF, yF) {
      if ("join" in yF) return yF.join === LF ? FF : zL(FF, (FF => {
        const EF = BL(FF, LF);
        return EF.ids.includes(yF.join) ? {
          ids: [...EF.ids, LF],
          active: LF
        } : EF
      }));
      const EF = zL(FF, (FF => BL(FF, LF)));
      return EF[yF.dock].push(WL(LF)), EF
    }

    function sL(FF, LF) {
      return hL(FF, LF).active === LF ? FF : zL(FF, (FF => FF.ids.includes(LF) ? {
        ...FF,
        active: LF
      } : FF))
    }

    function SL(FF, LF) {
      return zL(FF, (FF => {
        const yF = FF.ids.filter((FF => LF.includes(FF)));
        return {
          ids: yF,
          active: yF.includes(FF.active) ? FF.active : yF[0]
        }
      }))
    }

    function lL(FF, LF) {
      return DL.every((yF => FF[yF].length === LF[yF].length && FF[yF].every(((FF, EF) => {
        const VF = LF[yF][EF];
        return FF.active === VF.active && FF.ids.length === VF.ids.length && FF.ids.every(((FF, LF) => VF.ids[LF] === FF))
      }))))
    }
    const OL = new gL.c("codeEditorPanelDocks", KL, (function(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const LF = new Set,
        yF = Object.fromEntries(DL.map((yF => {
          const EF = FF[yF],
            VF = (Array.isArray(EF) ? EF : []).flatMap((FF => {
              if ("object" !== typeof FF || null === FF) return [];
              const {
                ids: yF,
                active: EF
              } = FF, VF = (Array.isArray(yF) ? yF : []).filter((FF => !(!PL.includes(FF) || LF.has(FF)) && (LF.add(FF), !0)));
              return 0 === VF.length ? [] : [{
                ids: VF,
                active: VF.includes(EF) ? EF : VF[0]
              }]
            }));
          return [yF, VF]
        })));
      for (const EF of PL) LF.has(EF) || yF[mL(KL, EF)].push(WL(EF));
      return yF
    }));

    function jL(FF) {
      OL.set(sL(OL.get(), FF))
    }

    function YL(FF) {
      let {
        ids: LF,
        front: yF,
        closers: EF,
        activate: VF,
        onPress: UF,
        consumeClick: ZF
      } = FF;
      const {
        t: pF
      } = (0, aF.H)();
      return (0, WF.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: LF.map((FF => {
          const LF = pF(nL[FF]),
            uF = EF[FF],
            HF = "worldView" === FF && FF !== yF;
          return (0, WF.jsxs)("div", {
            className: wF()("PanelTab", {
              Front: FF === yF,
              Closable: !!uF,
              Paused: HF
            }),
            children: [(0, WF.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": FF === yF,
              "data-pad-tab": !0,
              "data-pad-selected": FF === yF ? "true" : "false",
              "data-pad-key": `panelTab-${FF}`,
              onPointerDown: UF && (LF => {
                UF(FF, LF)
              }),
              onClick: () => {
                ZF() || VF(FF)
              },
              children: [UF && (0, WF.jsx)(PF.b, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, WF.jsx)(PF.b, {
                name: HF ? "pause" : IL[FF]
              }), (0, WF.jsx)("span", {
                className: "PanelTabTitle",
                children: HF ? pF("codeEditorPanels:worldPaused") : LF
              })]
            }), uF && (0, WF.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": pF("codeEditorPanels:closeTab", {
                panel: LF
              }),
              onClick: uF,
              children: (0, WF.jsx)(PF.b, {
                name: "xmark"
              })
            })]
          }, FF)
        }))
      })
    }
    const xL = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      TL = ["ai", "docs"];

    function iL(FF) {
      return FF.includes("console") ? "max(10rem, 45%)" : FF.some((FF => TL.includes(FF))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function dL(FF) {
      let {
        id: LF,
        host: yF,
        front: VF
      } = FF;
      const UF = (0, EF.useRef)(null);
      return (0, EF.useLayoutEffect)((() => {
        const FF = UF.current;
        return FF.appendChild(yF), () => {
          FF.removeChild(yF)
        }
      }), [yF]), (0, WF.jsx)("div", {
        ref: UF,
        className: wF()("CodeEditorPanelSlot", {
          Behind: !VF
        }),
        "data-panel-id": LF
      })
    }

    function Fy(FF) {
      let {
        dock: LF,
        groups: yF,
        groupKey: EF,
        size: VF,
        hostFor: UF,
        closers: ZF,
        worldExpanded: pF,
        movable: uF,
        onPress: HF,
        consumeClick: NF,
        activate: rF,
        hint: AF
      } = FF;
      const JF = cL(LF),
        GF = yF.some((FF => "worldView" === FF.active)),
        eF = GF && pF,
        bF = FF => yF.some((LF => LF.ids.includes(FF)));
      return (0, WF.jsx)(kL.b, {
        side: LF,
        defaultSize: VF,
        covers: eF ? "always" : bF("worldView") || bF("ai") ? "narrow" : void 0,
        className: wF()({
          HoldsWorld: bF("worldView")
        }),
        children: (0, WF.jsx)("div", {
          className: wF()("CodeEditorDock", JF ? "Vertical" : "Horizontal", {
            WorldInFront: GF,
            WorldExpanded: eF,
            Movable: uF
          }),
          "data-dock": LF,
          children: yF.map(((FF, LF) => {
            const VF = LF === yF.length - 1,
              pF = FF.active,
              GF = FF.ids.length > 1,
              eF = "worldView" === pF && !GF && JF ? void 0 : 100 / yF.length + "%";
            return (0, WF.jsx)(kL.b, {
              side: VF ? void 0 : JF ? "top" : "left",
              defaultSize: VF ? void 0 : eF,
              onClose: GF ? void 0 : ZF[pF],
              className: wF()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === pF,
                Tabbed: GF
              }),
              children: (0, WF.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": pF,
                children: [GF && (0, WF.jsx)(YL, {
                  ids: FF.ids,
                  front: pF,
                  closers: ZF,
                  activate: rF,
                  onPress: uF ? HF : void 0,
                  consumeClick: NF
                }), (0, WF.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: FF.ids.map((FF => (0, WF.jsx)(dL, {
                    id: FF,
                    host: UF(FF),
                    front: FF === pF
                  }, FF)))
                }), (null === AF || void 0 === AF ? void 0 : AF.front) === pF && (0, WF.jsx)(CF.d, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: AF.content
                })]
              })
            }, EF(FF))
          }))
        })
      })
    }
    const Ly = 40,
      yy = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function Ey(FF) {
      return [FF.left + FF.width / 2, FF.top + FF.height / 2]
    }

    function Vy(FF) {
      const [LF, yF] = Ey(FF);
      return {
        left: LF - 70,
        top: yF - 70,
        width: 140,
        height: 140
      }
    }

    function Uy(FF, LF) {
      const {
        left: yF,
        top: EF,
        width: VF,
        height: UF
      } = FF;
      return LF ? {
        left: yF,
        top: EF + UF / 2,
        width: VF,
        height: UF / 2
      } : {
        left: yF + VF / 2,
        top: EF,
        width: VF / 2,
        height: UF
      }
    }

    function Zy(FF, LF) {
      let {
        main: yF,
        centre: EF
      } = LF;
      if (cL(FF)) {
        const LF = .3 * EF.width;
        return {
          left: "left" === FF ? EF.left : EF.left + EF.width - LF,
          top: yF.top,
          width: LF,
          height: yF.height
        }
      }
      const VF = .3 * EF.height;
      return {
        left: EF.left,
        top: "top" === FF ? EF.top : EF.top + EF.height - VF,
        width: EF.width,
        height: VF
      }
    }

    function py(FF, LF, yF, EF) {
      return cL(FF) ? yF.codeWidth + EF - LF.width < 280 : yF.code.height + EF - LF.height < 160
    }

    function uy(FF, LF, yF) {
      const [EF, VF] = Ey(LF), UF = FF.filter((FF => "worldView" !== FF));
      let ZF = null,
        pF = 1 / 0;
      for (const uF of UF.length > 0 ? UF : FF) {
        const FF = yF.groups[uF];
        if (FF) {
          const [LF, yF] = Ey(FF), UF = Math.hypot(LF - EF, yF - VF);
          UF < pF && (ZF = uF, pF = UF)
        }
      }
      return ZF
    }

    function Hy(FF, LF, yF, EF) {
      const VF = SL(FF, LF),
        UF = DL.flatMap((FF => VF[FF].filter((FF => !FF.ids.includes(yF))).map((FF => FF.active)))),
        ZF = FF => VF[FF].filter((FF => FF.ids.some((FF => FF !== yF)))).length + 1,
        pF = mL(FF, yF),
        uF = 1 === VF[pF].length && 1 === VF[pF][0].ids.length && !!EF.docks[pF],
        HF = FF => uF && cL(FF) === cL(pF) ? cL(FF) ? EF.docks[pF].width : EF.docks[pF].height : 0,
        NF = VF[pF].some((FF => 1 === FF.ids.length && FF.ids[0] === yF)),
        rF = FF => {
          const LF = EF.docks[FF];
          if (!LF || FF === pF && NF) return !1;
          const UF = ((FF, LF) => {
            const UF = VF[FF].findIndex((FF => FF.ids.includes("worldView"))),
              ZF = VF[FF][UF],
              pF = null === ZF || void 0 === ZF ? void 0 : ZF.ids.filter((FF => FF !== yF));
            return cL(FF) && "worldView" !== yF && "worldView" === (null === pF || void 0 === pF ? void 0 : pF.join()) ? 1 === ZF.ids.length && UF < VF[FF].length - 1 ? EF.groups.worldView.height : Math.min(9 * LF.width / 16, LF.height / 2) : 0
          })(FF, LF);
          return ((cL(FF) ? LF.height : LF.width) - UF) / (ZF(FF) - (UF > 0 ? 1 : 0)) < 160
        },
        AF = [],
        CF = (UF, ZF) => {
          var pF;
          ZF ? AF.push({
            ...UF,
            place: {
              join: ZF
            },
            preview: EF.groups[ZF],
            keepsCodeRoom: !0
          }) : (pF = UF.place, lL(SL(oL(FF, yF, pF), LF), VF) || AF.push({
            ...UF,
            keepsCodeRoom: !1
          }))
        },
        [JF, GF] = Ey(EF.main),
        [eF, bF] = Ey(EF.code),
        vF = {
          left: [EF.main.left + 10 + 20, GF],
          right: [EF.main.left + EF.main.width - 10 - 20, GF],
          top: [JF, EF.main.top + 10 + 20],
          bottom: [JF, EF.main.top + EF.main.height - 10 - 20]
        };
      for (const QF of DL) {
        const FF = {
            dock: QF
          },
          LF = EF.docks[QF],
          yF = ZF(QF) > 1 && LF ? Uy(LF, cL(QF)) : Zy(QF, EF),
          pF = (0 === VF[QF].length ? py(QF, yF, EF, HF(QF)) : rF(QF)) ? uy(UF, yF, EF) : null,
          [uF, NF] = yy[QF];
        CF({
          key: `edge-${QF}`,
          kind: "edge",
          arrow: QF,
          x: vF[QF][0],
          y: vF[QF][1],
          place: FF,
          preview: yF
        }, pF), CF({
          key: `compass-${QF}`,
          kind: "compass",
          arrow: QF,
          x: eF + 44 * uF,
          y: bF + 44 * NF,
          place: FF,
          preview: yF
        }, pF)
      }
      for (const QF of UF) {
        const FF = EF.groups[QF];
        if (FF) {
          const [LF, yF] = Ey(FF);
          AF.push({
            key: `tab-${QF}`,
            kind: "tab",
            arrow: null,
            x: LF,
            y: yF,
            place: {
              join: QF
            },
            preview: FF,
            keepsCodeRoom: !1
          })
        }
      }
      return AF
    }

    function Ny(FF, LF, yF) {
      var EF, VF;
      return null !== (EF = null !== (VF = FF.find((FF => Math.abs(LF - FF.x) <= 20 && Math.abs(yF - FF.y) <= 20))) && void 0 !== VF ? VF : FF.find((FF => "tab" === FF.kind && (FF => {
        let {
          left: EF,
          top: VF,
          width: UF,
          height: ZF
        } = FF;
        return LF >= EF && LF <= EF + UF && yF >= VF && yF <= VF + ZF
      })(FF.preview)))) && void 0 !== EF ? EF : null
    }
    const ry = {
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

    function Ay(FF) {
      let {
        drag: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)(), {
        main: EF,
        guides: VF,
        target: UF
      } = LF, ZF = FF => ({
        left: FF.left - EF.left,
        top: FF.top - EF.top,
        width: FF.width,
        height: FF.height
      }), pF = VF.some((FF => "compass" === FF.kind)), uF = LF.x - EF.left > EF.width - 200;
      return (0, WF.jsxs)("div", {
        className: "PanelDockGuides",
        children: [UF && (0, WF.jsx)("div", {
          className: "PanelDockPreview",
          style: ZF(UF.preview)
        }), pF && (0, WF.jsx)(CF.d, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: ZF(Vy(LF.code))
        }), VF.map((FF => {
          const LF = FF.arrow && ry[FF.arrow];
          return (0, WF.jsxs)("div", {
            className: wF()("PanelDockGuide", `PanelDockGuide-${FF.kind}`, {
              Targeted: FF === UF
            }),
            style: ZF({
              left: FF.x - 20,
              top: FF.y - 20,
              width: Ly,
              height: Ly
            }),
            children: [LF && (0, WF.jsx)(PF.b, {
              name: LF.name,
              flip: LF.flip
            }), !LF && (0, WF.jsx)(PF.b, {
              name: "layer-group"
            })]
          }, FF.key)
        })), (0, WF.jsxs)(CF.d, {
          level: 2,
          className: wF()("PanelDockDragLabel", {
            Left: uF
          }),
          style: {
            left: LF.x - EF.left,
            top: LF.y - EF.top
          },
          children: [yF(nL[LF.id]), UF && "join" in UF.place && (0, WF.jsx)("div", {
            className: "PanelDockDragNote",
            children: yF(UF.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: yF(nL[UF.place.join])
            })
          })]
        })]
      })
    }
    var Cy = yF(59),
      Jy = yF(2172),
      Gy = yF(2378);

    function ey(FF, LF) {
      (0, EF.useEffect)((() => {
        if (!FF) return;
        const yF = FF => {
          if ("Escape" === FF.key) {
            if (!(0, Jy.r)(LF)) return;
            FF.stopPropagation(), FF.preventDefault(), LF()
          } else yF = FF.code, Object.entries(vF.x).some((FF => {
            let [LF, EF] = FF;
            const VF = Cy.g[LF];
            return VF.includes("ui") && !VF.includes("core") && EF.includes(yF)
          })) && !(0, Gy.isTextEntry)(FF.target) && FF.preventDefault();
          var yF
        };
        window.addEventListener("keydown", yF, !0);
        const EF = (0, Jy.l)(LF);
        return () => {
          window.removeEventListener("keydown", yF, !0), EF()
        }
      }), [FF, LF])
    }

    function by(FF) {
      const {
        left: LF,
        top: yF,
        width: EF,
        height: VF
      } = FF.getBoundingClientRect();
      return {
        left: LF,
        top: yF,
        width: EF,
        height: VF
      }
    }

    function vy(FF) {
      var LF, yF;
      const EF = by(FF.querySelector(".CodeEditorCentreRow")),
        VF = {
          main: by(FF),
          centre: by(FF.querySelector(".CodeEditorCentre")),
          code: EF,
          codeWidth: EF.width - (null !== (LF = null === (yF = FF.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === yF ? void 0 : yF.getBoundingClientRect().width) && void 0 !== LF ? LF : 0),
          docks: {},
          groups: {}
        };
      for (const UF of FF.querySelectorAll("[data-dock]")) VF.docks[UF.dataset.dock] = by(UF);
      for (const UF of FF.querySelectorAll("[data-group-front]")) VF.groups[UF.dataset.groupFront] = by(UF);
      return VF
    }

    function Qy(FF, LF, yF) {
      const [VF, UF] = (0, EF.useState)(null), ZF = (0, EF.useRef)({
        layout: FF,
        shown: LF,
        onDrop: yF
      });
      ZF.current = {
        layout: FF,
        shown: LF,
        onDrop: yF
      };
      const pF = (0, EF.useRef)(null),
        uF = (0, EF.useRef)(!1);
      ey(null !== VF, (0, EF.useCallback)((() => {
        var FF;
        null === (FF = pF.current) || void 0 === FF || FF.call(pF)
      }), []));
      const HF = (0, EF.useCallback)(((FF, LF) => {
        if (0 !== LF.button || pF.current) return;
        LF.preventDefault();
        const yF = LF.currentTarget,
          EF = yF.closest(".CodeEditorMainArea"),
          {
            pointerId: VF,
            clientX: HF,
            clientY: NF
          } = LF;
        let rF = null;
        uF.current = !1;
        const AF = LF => {
            if (LF.pointerId === VF) {
              if (!rF) {
                if (Math.hypot(LF.clientX - HF, LF.clientY - NF) < 6) return;
                const {
                  layout: yF,
                  shown: VF
                } = ZF.current, UF = vy(EF);
                rF = {
                  id: FF,
                  x: 0,
                  y: 0,
                  main: UF.main,
                  code: UF.code,
                  guides: Hy(yF, VF, FF, UF),
                  target: null
                }, uF.current = !0
              }
              LF.preventDefault(), rF = {
                ...rF,
                x: LF.clientX,
                y: LF.clientY,
                target: Ny(rF.guides, LF.clientX, LF.clientY)
              }, UF(rF)
            }
          },
          CF = LF => {
            if (LF.pointerId !== VF) return;
            const yF = rF && Ny(rF.guides, LF.clientX, LF.clientY);
            eF(), GF(), yF && ZF.current.onDrop(FF, yF.place, yF.keepsCodeRoom)
          },
          JF = FF => {
            FF.pointerId === VF && bF()
          },
          GF = () => {
            setTimeout((() => {
              uF.current = !1
            }))
          },
          eF = () => {
            pF.current = null, window.removeEventListener("pointermove", AF), window.removeEventListener("pointerup", CF), window.removeEventListener("lostpointercapture", JF), yF.isConnected && yF.hasPointerCapture(VF) && yF.releasePointerCapture(VF), UF(null)
          },
          bF = () => {
            eF(), uF.current && window.addEventListener("pointerup", GF, {
              once: !0
            })
          };
        pF.current = bF, yF.setPointerCapture(VF), window.addEventListener("pointermove", AF), window.addEventListener("pointerup", CF), window.addEventListener("lostpointercapture", JF)
      }), []);
      return {
        drag: VF,
        press: HF,
        consumeClick: (0, EF.useCallback)((() => uF.current), [])
      }
    }

    function My() {
      const FF = (0, XL.l)(kL.d),
        [LF, yF] = (0, gL.z)(OL),
        EF = FF ? KL : LF,
        VF = lL(EF, KL) ? null : () => {
          yF(KL)
        };
      return {
        narrow: FF,
        layout: EF,
        setLayout: yF,
        reset: VF
      }
    }

    function wy(FF) {
      const {
        layout: LF
      } = My();
      return function(FF, LF) {
        const yF = SL(FF, LF);
        return DL.flatMap((FF => yF[FF].map((FF => FF.active))))
      }(LF, FF)
    }

    function ay(FF) {
      let {
        panels: LF,
        worldExpanded: yF,
        children: VF
      } = FF;
      const {
        t: UF
      } = (0, aF.H)(), {
        narrow: ZF,
        layout: pF,
        setLayout: uF
      } = My(), HF = !ZF && !yF, NF = PL.filter((FF => !1 !== LF[FF])), rF = FF => LF[FF], [AF] = (0, EF.useState)((() => new Map)), CF = (0, EF.useRef)(pF), JF = (0, EF.useRef)(null);
      lL(CF.current, pF) || (JF.current ??= function(FF) {
        const LF = [],
          yF = document.activeElement;
        let EF = null;
        for (const VF of FF) {
          for (const FF of VF.querySelectorAll("*")) 0 === FF.scrollTop && 0 === FF.scrollLeft || LF.push([FF, FF.scrollTop, FF.scrollLeft]);
          yF instanceof HTMLElement && VF.contains(yF) && (EF = () => yF)
        }
        return () => {
          var FF, yF;
          for (const [EF, VF, UF] of LF) EF.scrollTop = VF, EF.scrollLeft = UF;
          null === (FF = EF) || void 0 === FF || null === (yF = FF()) || void 0 === yF || yF.focus({
            preventScroll: !0
          })
        }
      }(AF.values())), (0, EF.useLayoutEffect)((() => {
        var FF;
        CF.current = pF, null === (FF = JF.current) || void 0 === FF || FF.call(JF), JF.current = null
      }), [pF]);
      const [GF, eF] = (0, EF.useState)(null);
      (0, EF.useEffect)((() => {
        if (!GF) return;
        const FF = setTimeout((() => {
          eF(null)
        }), 5e3);
        return () => {
          clearTimeout(FF)
        }
      }), [GF]);
      const bF = (0, EF.useCallback)(((FF, LF) => {
          eF({
            front: FF,
            content: UF("codeEditorPanels:joinedForCode", {
              panel: UF(nL[FF]),
              group: UF(nL[LF])
            })
          })
        }), [UF]),
        vF = (0, EF.useCallback)(((FF, LF, yF) => {
          uF(oL(OL.get(), FF, LF)), yF && "join" in LF && bF(FF, LF.join)
        }), [uF, bF]),
        {
          drag: QF,
          press: MF,
          consumeClick: RF
        } = Qy(pF, NF, vF),
        qF = (0, EF.useRef)(null);
      qF.current = (FF, LF) => {
        const yF = LF.target;
        HF && yF.closest("[data-panel-drag]") && !yF.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && MF(FF, LF)
      };
      const gF = FF => {
          let LF = AF.get(FF);
          return LF || (LF = document.createElement("div"), LF.className = "CodeEditorPanelHost", LF.addEventListener("pointerdown", (LF => {
            qF.current(FF, LF)
          })), AF.set(FF, LF)), LF
        },
        fF = (FF, LF) => {
          const yF = function(FF, LF, yF, EF) {
            const VF = mL(FF, yF),
              UF = SL(FF, LF)[VF],
              ZF = EF.groups[yF];
            if (!UF.some((FF => 1 === FF.ids.length && FF.ids[0] === yF)) || !ZF) return null;
            const pF = cL(VF);
            return (UF.length > 1 ? (pF ? ZF.height : ZF.width) < 160 : pF ? EF.codeWidth < 280 : EF.code.height < 160) ? uy(Object.keys(EF.groups).filter((FF => FF !== yF)), ZF, EF) : null
          }(LF, NF, FF, vy(gF(FF).closest(".CodeEditorMainArea")));
          return yF ? (bF(FF, yF), oL(LF, FF, {
            join: yF
          })) : LF
        },
        tF = (0, EF.useRef)(null),
        XF = NF.join();
      (0, EF.useLayoutEffect)((() => {
        const FF = tF.current;
        tF.current = NF;
        const LF = NF.filter((LF => FF && !FF.includes(LF)));
        if (ZF || 0 === LF.length) return;
        const yF = OL.get(),
          EF = LF.reduce(sL, yF),
          VF = 1 === LF.length ? fF(LF[0], EF) : EF;
        lL(VF, yF) || uF(VF)
      }), [XF, ZF]);
      const kF = Object.fromEntries(NF.map((FF => [FF, rF(FF).close]))),
        PF = SL(pF, NF),
        nF = FF => hL(pF, FF.ids[0]).ids[0],
        IF = function(FF) {
          const LF = LF => FF[LF].flatMap((FF => FF.ids)),
            yF = FF => {
              const yF = LF(FF);
              return yF.length > 0 ? xL.find((FF => {
                let [LF] = FF;
                return yF.includes(LF)
              }))[1] : "0px"
            },
            EF = LF("left").some((FF => "chat" !== FF));
          return {
            left: yF("left"),
            right: EF ? `min(${yF("right")}, calc(70% - ${yF("left")}))` : yF("right"),
            top: iL(LF("top")),
            bottom: iL(LF("bottom"))
          }
        }(PF),
        DF = FF => PF[FF].length > 0 && (0, WF.jsx)(Fy, {
          dock: FF,
          groups: PF[FF],
          groupKey: nF,
          size: IF[FF],
          hostFor: gF,
          closers: kF,
          worldExpanded: yF,
          movable: HF,
          onPress: MF,
          consumeClick: RF,
          activate: jL,
          hint: GF
        });
      return (0, WF.jsxs)(WF.Fragment, {
        children: [DF("left"), (0, WF.jsxs)("div", {
          className: wF()("CodeEditorCentre", {
            HoldsWorld: [...PF.top, ...PF.bottom].some((FF => FF.ids.includes("worldView")))
          }),
          children: [DF("top"), (0, WF.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: VF
          }), DF("bottom")]
        }), DF("right"), QF && (0, WF.jsx)(Ay, {
          drag: QF
        }), NF.map((FF => (0, tL.createPortal)(rF(FF).content, gF(FF), FF)))]
      })
    }

    function Ry(FF) {
      let {
        label: LF,
        hint: yF
      } = FF;
      return (0, WF.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, WF.jsx)("span", {
          children: LF
        }), (0, WF.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: yF
        })]
      })
    }

    function qy(FF) {
      let {
        label: LF,
        hint: yF,
        checked: EF,
        onChange: VF
      } = FF;
      return (0, WF.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, WF.jsx)(Ry, {
          label: LF,
          hint: yF
        }), (0, WF.jsx)(aL.e, {
          checked: EF,
          onChange: FF => {
            VF(FF.target.checked)
          }
        })]
      })
    }

    function gy(FF) {
      let {
        setting: LF,
        label: yF,
        hint: EF
      } = FF;
      const [VF, UF] = (0, gL.z)(LF);
      return (0, WF.jsx)(qy, {
        label: yF,
        hint: EF,
        checked: VF,
        onChange: UF
      })
    }

    function fy() {
      const {
        t: FF
      } = (0, aF.H)(), LF = (0, wL.b)(), yF = (0, wL.e)();
      return LF ? (0, WF.jsx)(WF.Fragment, {
        children: ["logs", "errors"].map((EF => {
          var VF;
          const UF = QL.r[EF],
            ZF = LF.state.rules.find((FF => FF.key === UF));
          return ZF ? (0, WF.jsx)(qy, {
            label: FF("logs" === EF ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: FF("codeEditorConsole:inChatHint"),
            checked: null !== (VF = yF.get(UF)) && void 0 !== VF ? VF : !0 === ZF.value,
            onChange: FF => {
              yF.hold(UF, FF, LF.send({
                type: "setRule",
                key: UF,
                value: FF
              }, `rule:${UF}`))
            }
          }, UF) : null
        }))
      }) : null
    }

    function ty() {
      const {
        t: FF
      } = (0, aF.H)(), {
        reset: LF
      } = My();
      return LF ? (0, WF.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, WF.jsx)(Ry, {
          label: FF("codeEditorPanels:panelLayout"),
          hint: FF("codeEditorPanels:panelLayoutHint")
        }), (0, WF.jsx)(eF.e, {
          className: "CodeEditorButton",
          onClick: LF,
          children: FF("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function Xy(FF) {
      let {
        engine: LF,
        onSetEngine: yF,
        aiHints: EF,
        isWorldCode: VF,
        variation: UF
      } = FF;
      const {
        t: ZF
      } = (0, aF.H)(), [pF] = (0, gL.z)(gL.h), {
        answer: uF,
        hasPlayer: HF
      } = (0, qL.e)(RL.g);
      return (0, WF.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, WF.jsx)(FL.e, {
          children: ZF("codeEditor:moreOptions")
        }), LF && (0, WF.jsx)(qy, {
          label: ZF("codeEditorEngine:toggle"),
          hint: ZF("codeEditorEngine:toggleHint"),
          checked: "ses" === LF,
          onChange: FF => {
            yF(FF ? "ses" : "quickjs")
          }
        }), EF && (0, WF.jsx)(qy, {
          label: ZF("codeEditorAiHints:toggle"),
          hint: ZF("codeEditorAiHints:toggleHint"),
          checked: EF.shown,
          onChange: EF.setShown
        }), EF && HF && (0, WF.jsx)(qy, {
          label: ZF("aiHelperSafetyCheck:toggle"),
          hint: ZF("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === uF,
          onChange: fL.i
        }), EF && gL.h.canChange && (0, WF.jsx)(qy, {
          label: ZF("codeEditorAiKeySafetyCheck:toggle"),
          hint: ZF("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: pF,
          onChange: fL.e
        }), (0, WF.jsx)(gy, {
          setting: gL.p,
          label: ZF("codeEditorConsole:errorNotes"),
          hint: ZF("codeEditorConsole:errorNotesHint")
        }), (0, WF.jsx)(gy, {
          setting: gL.t,
          label: ZF("codeEditorConsole:logNotes"),
          hint: ZF("codeEditorConsole:logNotesHint")
        }), VF && (0, WF.jsx)(gy, {
          setting: gL.x,
          label: ZF("codeEditorWhatRan:toggle"),
          hint: ZF("codeEditorWhatRan:toggleHint")
        }), (0, WF.jsx)(fy, {}), (0, WF.jsx)(ty, {}), UF && (0, WF.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, WF.jsx)(ML.g, {
            label: "codeEditor:variationLabel",
            children: (0, WF.jsx)(rL.e, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: UF.name,
              onValueChange: UF.setName,
              onEnter: UF.reload
            })
          }), (0, WF.jsx)(eF.v, {
            className: "CodeEditorButton",
            onClick: UF.reload,
            children: ZF("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var ky = yF(1803),
      Py = yF(39043),
      ny = yF(39047);

    function Iy(FF) {
      let {
        close: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)(), EF = [{
        name: yF("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: yF("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: yF("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, WF.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, WF.jsx)(FL.e, {
          children: yF("codeEditor:tutorialsTitle")
        }), (0, WF.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: EF.map((FF => (0, WF.jsx)(eF.d, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              LF(), (0, ny.E)(FF.tutorial)
            },
            children: FF.name
          }, FF.tutorial)))
        })]
      })
    }
    var Dy = yF(36);

    function Wy() {
      const {
        t: FF
      } = (0, aF.H)();
      return (0, WF.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, WF.jsx)("p", {
          children: FF("winterGameJam:enter")
        }), (0, WF.jsx)("p", {
          children: FF("winterGameJam:prize")
        })]
      })
    }
    const Ky = "winterGameJamPopupShown",
      cy = ["welcome", "docsOverview", "aiHelperOverview"];

    function my(FF) {
      let {
        onExport: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)(), VF = (0, EF.useRef)(null), UF = (0, EF.useRef)(LF);
      UF.current = LF;
      const ZF = () => {
        Dy.g.setItem(Ky, !0), VF.current = function(FF) {
          let {
            onPublish: LF
          } = FF;
          return IF.NotificationProvider.showCustomPopup({
            body: FF => (0, WF.jsx)(nF.l, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, WF.jsx)(Wy, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  FF(), LF()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: sF.d
          })
        }({
          onPublish: () => {
            UF.current("Holiday")
          }
        })
      };
      return (0, EF.useEffect)((() => {
        const FF = () => {
          !0 === Dy.g.getItem(Ky) || cy.some((FF => null !== (0, ny.m)(FF))) || IF.NotificationProvider.hasPopup() || ZF()
        };
        let LF = setTimeout(FF, 0);
        const yF = () => {
            clearTimeout(LF), LF = setTimeout(FF, 0)
          },
          EF = (0, ny.I)(yF),
          UF = IF.NotificationProvider.subscribePopupChanges(yF);
        return () => {
          var FF;
          clearTimeout(LF), EF(), UF(), null === (FF = VF.current) || void 0 === FF || FF.tearDownNotification()
        }
      }), []), (0, WF.jsxs)(eF.d, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: yF("winterGameJam:button"),
        onClick: ZF,
        children: [(0, WF.jsx)(PF.b, {
          name: "snowflake"
        }), (0, WF.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: yF("winterGameJam:button")
        })]
      })
    }
    var hy = yF(736),
      zy = yF(2597),
      By = yF(42276),
      oy = yF(5620);
    const sy = (0, EF.forwardRef)((function(FF, LF) {
      let {
        value: yF,
        onChange: EF,
        onSubmit: VF,
        placeholder: UF,
        maxLength: ZF,
        rows: pF = 2,
        allowNewLines: uF = !1,
        onKeyDown: HF,
        before: NF
      } = FF;
      const {
        t: rF
      } = (0, aF.H)(), AF = "" !== yF.trim(), CF = () => {
        AF && VF()
      };
      return (0, WF.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [NF, (0, WF.jsx)("textarea", {
          ref: LF,
          className: "PanelPromptInput",
          value: yF,
          maxLength: ZF,
          rows: pF,
          placeholder: UF,
          spellCheck: !1,
          autoComplete: "off",
          onChange: FF => {
            EF(uF ? FF.target.value : FF.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: FF => {
            FF.nativeEvent.isComposing || 229 === FF.nativeEvent.keyCode ? FF.stopPropagation() : "Escape" !== FF.key && (FF.stopPropagation(), null === HF || void 0 === HF || HF(FF), FF.defaultPrevented || "Enter" !== FF.key || uF && FF.shiftKey || (FF.preventDefault(), CF()))
          }
        }), (0, WF.jsx)(eF.d, {
          className: "PanelPromptSend",
          disabled: !AF,
          onClick: CF,
          ariaLabel: rF("codeEditorPanels:send"),
          children: (0, WF.jsx)(PF.b, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function Sy(FF) {
      let {
        inputRef: LF
      } = FF;
      const {
        t: yF
      } = (0, aF.H)(), {
        messages: VF,
        reportedPlayers: UF,
        channel: ZF
      } = (0, oy.n)(), [pF, uF] = (0, EF.useState)(""), HF = (0, EF.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, WF.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, WF.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, WF.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: yF("codeEditorChat:title")
          })
        }), 0 === VF.length ? (0, WF.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: yF("codeEditorChat:empty")
        }) : (0, WF.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, WF.jsx)(By.c, {
            messages: VF,
            reportedPlayers: UF
          })
        }), (0, WF.jsx)(sy, {
          ref: LF,
          value: pF,
          onChange: uF,
          onSubmit: () => {
            (0, oy.l)(pF), uF(""), HF.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: kF.Fc,
          rows: 1,
          placeholder: ZF ? yF("touchOnly" === (0, hy.c)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: ZF.channelName
          }) : yF("codeEditorChat:placeholder"),
          before: ZF && (0, WF.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: ZF.elementBgColor
            },
            onClick: () => {
              oy.d.selectNextChannel(), LF.current.focus()
            },
            children: (0, WF.jsx)(zy.b, {
              text: ZF.elementContent
            })
          }),
          onKeyDown: FF => {
            const LF = pF === HF.current.text;
            if ("ArrowUp" !== FF.key && "ArrowDown" !== FF.key || !LF && "" !== pF) "Tab" === FF.key && !FF.shiftKey && ZF && (FF.preventDefault(), oy.d.selectNextChannel());
            else {
              FF.preventDefault();
              const yF = LF ? HF.current.stepsBack : 0;
              HF.current = (0, oy.k)(yF + ("ArrowUp" === FF.key ? 1 : -1)), uF(HF.current.text)
            }
          }
        })]
      })
    }
    var ly = yF(15),
      Oy = yF(2605),
      jy = yF(1609);
    class Yy {
      constructor(FF, LF, yF) {
        this.measure = FF, this.apply = LF, this.now = yF, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var FF, LF;
        return null !== (FF = null === (LF = this.last) || void 0 === LF ? void 0 : LF.rect) && void 0 !== FF ? FF : null
      }
      sync() {
        const FF = function(FF) {
          const LF = Math.round(FF.left),
            yF = Math.round(FF.top);
          return {
            left: LF,
            top: yF,
            width: Math.round(FF.right) - LF,
            height: Math.round(FF.bottom) - yF
          }
        }(this.measure());
        if (FF.width <= 0 || FF.height <= 0) return;
        const LF = this.now(),
          yF = this.last;
        let EF = {
          width: FF.width,
          height: FF.height
        };
        null === yF || FF.width === yF.rect.width && FF.height === yF.rect.height || (this.resizing = LF - this.resizedAt < 100, this.resizedAt = LF);
        const VF = null !== yF && this.resizing && LF - this.resizedAt < 100 && (FF.width !== yF.bufferSize.width || FF.height !== yF.bufferSize.height);
        VF && (this.stretchedAt ??= LF), VF && LF - this.stretchedAt < 250 ? EF = yF.bufferSize : this.stretchedAt = null;
        const UF = {
          rect: FF,
          bufferSize: EF
        };
        var ZF, pF;
        null !== yF && (pF = UF, (ZF = yF).rect.left === pF.rect.left && ZF.rect.top === pF.rect.top && ZF.rect.width === pF.rect.width && ZF.rect.height === pF.rect.height && ZF.bufferSize.width === pF.bufferSize.width && ZF.bufferSize.height === pF.bufferSize.height) || (this.last = UF, this.apply(UF))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function xy(FF) {
      const {
        style: LF
      } = document.documentElement;
      for (const [yF, EF] of [
          ["--worldViewLeft", null === FF || void 0 === FF ? void 0 : FF.left],
          ["--worldViewTop", null === FF || void 0 === FF ? void 0 : FF.top],
          ["--worldViewWidth", null === FF || void 0 === FF ? void 0 : FF.width],
          ["--worldViewHeight", null === FF || void 0 === FF ? void 0 : FF.height]
        ]) void 0 === EF ? LF.removeProperty(yF) : LF.setProperty(yF, `${EF}px`)
    }
    var Ty = yF(1591);

    function iy(FF) {
      return (0, Ty.r)().some((LF => LF !== FF))
    }

    function dy(FF, LF) {
      return FF.map((FF => LF ? String(FF) : FF.toFixed(1))).join(", ")
    }

    function FE(FF) {
      let {
        freeCamera: LF,
        picking: yF,
        hovered: VF
      } = FF;
      const {
        t: UF
      } = (0, aF.H)(), ZF = (0, EF.useRef)(null), uF = (0, EF.useRef)(null);
      return (0, EF.useEffect)((() => {
        const FF = (FF, LF) => {
            FF.textContent !== LF && (FF.textContent = LF)
          },
          yF = () => {
            const yF = LF ? pF.gameBridge.lookup("freeCameraPos", null) : null;
            FF(ZF.current, dy(null !== yF && void 0 !== yF ? yF : pF.gameBridge.lookup("localPos", null), !1));
            const EF = pF.gameBridge.lookup("targetedBlockPos", null);
            FF(uF.current, EF ? dy(EF, !0) : "-")
          };
        return yF(), (0, jy.db)(yF)
      }), [LF]), (0, WF.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, WF.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: UF(LF ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, WF.jsx)("span", {
          ref: ZF
        }), (0, WF.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: UF("codeEditorWorld:lookingAt")
        }), (0, WF.jsx)("span", {
          ref: uF,
          hidden: yF
        }), yF && (0, WF.jsxs)(WF.Fragment, {
          children: [(0, WF.jsx)("span", {
            children: VF ? dy(VF.pos, !0) : "-"
          }), VF && (0, WF.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: VF.name
          })]
        })]
      })
    }
    var LE = yF(42690),
      yE = yF(1958);

    function EE(FF) {
      const LF = FF.currentTarget.getBoundingClientRect();
      return {
        x: (FF.clientX - LF.left) / LF.width,
        y: (FF.clientY - LF.top) / LF.height
      }
    }

    function VE(FF) {
      const [LF, yF] = (0, EF.useState)(!1), [VF, UF] = (0, EF.useState)(null), ZF = (0, EF.useRef)(null);
      (0, EF.useEffect)((() => {
        if (!LF) return;
        let FF = null,
          yF = null,
          EF = 1 / 0;
        const VF = (0, jy.Y)((LF => {
          EF += LF;
          const VF = ZF.current;
          if (VF === yF && EF < 100) return;
          yF = VF, EF = 0;
          const uF = VF && pF.gameBridge.lookup("blockAtViewPoint", VF);
          var HF, NF;
          (HF = uF) === (NF = FF) || null !== HF && null !== NF && HF.name === NF.name && (0, LE.d)(HF.pos, NF.pos) && (0, LE.d)(HF.normal, NF.normal) || (FF = uF, UF(uF), pF.gameBridge.send("setBlockHighlight", uF))
        }));
        return () => {
          VF(), null !== FF && pF.gameBridge.send("setBlockHighlight", null), UF(null)
        }
      }), [LF]);
      const uF = (0, EF.useCallback)((() => {
        yF(!1)
      }), []);
      ey(LF, uF);
      const HF = EF => {
          if (!LF) return;
          const VF = pF.gameBridge.lookup("blockAtViewPoint", EE(EF));
          null !== VF && (yF(!1), FF(VF.pos))
        },
        NF = LF ? (0, yE.f)(HF, "pointerup") : null,
        rF = {
          onPointerDown: FF => {
            null === NF || void 0 === NF || NF.onPointerDown(FF)
          },
          onPointerMove: FF => {
            ZF.current = EE(FF)
          },
          onPointerLeave: () => {
            ZF.current = null
          },
          onPointerUp: null === NF || void 0 === NF ? void 0 : NF.onPointerUp,
          onClick: FF => {
            "pointerType" in FF.nativeEvent && "touch" === FF.nativeEvent.pointerType || HF(FF)
          }
        };
      return {
        picking: LF,
        setPicking: yF,
        hovered: VF,
        slotHandlers: rF
      }
    }

    function UE(FF) {
      pF.gameBridge.send("setFreeCameraMovesFly", FF)
    }

    function ZE(FF) {
      let {
        shown: LF,
        inView: yF,
        setShown: ZF,
        canInsertCode: pF,
        unlock: uF
      } = FF;
      const {
        t: HF
      } = (0, aF.H)(), {
        isTouchScreen: rF
      } = (0, ly.k)(["isTouchScreen"]), AF = (0, EF.useRef)(null), CF = (0, EF.useCallback)((() => {
        var FF;
        null === (FF = AF.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === FF || FF.focus()
      }), []), {
        control: JF,
        take: bF,
        release: vF,
        blocked: QF
      } = function(FF, LF) {
        const [yF, VF] = (0, EF.useState)("none"), ZF = (0, EF.useRef)("none"), [pF, uF] = (0, EF.useState)(!1), HF = FF => {
          ZF.current = FF, VF(FF)
        }, NF = (0, EF.useCallback)((() => {
          const yF = ZF.current;
          "none" !== yF && (HF("none"), (0, Ty.x)(LF.request), "mouse" === yF && FF())
        }), [FF, LF]), rF = (0, EF.useCallback)((FF => {
          iy(LF.request) ? uF(!0) : (HF("mouse" === FF && "touchOnly" !== (0, hy.c)() ? "mouse" : "touch"), (0, Ty.v)(LF.request))
        }), [LF]);
        return (0, UF.f)("pointerLockUpdate", (FF => {
          FF && "touch" === ZF.current && "touchOnly" !== (0, hy.c)() ? HF("mouse") : FF || "mouse" !== ZF.current || NF()
        })), (0, EF.useEffect)((() => {
          if (!pF) return;
          const FF = () => {
            iy(LF.request) || uF(!1)
          };
          return FF(), (0, Ty.m)(FF)
        }), [pF, LF]), ey("none" !== yF, NF), (0, EF.useEffect)((() => {
          if ("none" === yF) return;
          const FF = FF => {
            (0, Gy.isTextEntry)(FF.target) && NF()
          };
          return document.addEventListener("focusin", FF), () => {
            document.removeEventListener("focusin", FF)
          }
        }), [yF, NF]), (0, EF.useEffect)((() => (document.addEventListener("pointerlockerror", NF), () => {
          document.removeEventListener("pointerlockerror", NF)
        })), [NF]), (0, EF.useEffect)((() => () => {
          "none" !== ZF.current && LF.wanted() && (0, Ty.x)(LF.request)
        }), [LF]), {
          control: yF,
          take: rF,
          release: NF,
          blocked: pF
        }
      }(CF, uF), MF = (0, XL.l)(kL.d);
      (0, EF.useEffect)((() => {
        "touch" !== JF || "shown" !== LF || MF ? "none" === JF && "expanded" === LF && ZF("shown") : ZF("expanded")
      }), [JF, MF]),
      function(FF, LF, yF) {
        const VF = (0, EF.useRef)(LF);
        VF.current = LF;
        const UF = (0, EF.useRef)(null);
        (0, EF.useLayoutEffect)((() => {
          if (!yF) return;
          const LF = new Yy((() => FF.current.getBoundingClientRect()), (FF => {
            var LF;
            "none" !== VF.current && xy(null !== (LF = null === FF || void 0 === FF ? void 0 : FF.rect) && void 0 !== LF ? LF : null), (0, jy.kb)().setGameView(FF)
          }), (() => performance.now()));
          UF.current = LF, LF.sync();
          const EF = (0, jy.U)((() => {
            LF.sync()
          }));
          return () => {
            EF(), ly.b.set({
              worldPanelHud: null
            }), LF.stop(), UF.current = null
          }
        }), [FF, yF]), (0, EF.useLayoutEffect)((() => {
          const FF = UF.current;
          FF && (FF.sync(), xy("none" === LF ? null : FF.rect), ly.b.set({
            worldPanelHud: LF
          }))
        }), [LF, yF])
      }(AF, "touch" === JF ? "touchControls" : "none", yF), (0, EF.useEffect)((() => {
        yF || vF()
      }), [yF, vF]);
      const {
        picking: RF,
        setPicking: qF,
        hovered: gF,
        slotHandlers: {
          onPointerDown: fF,
          ...tF
        }
      } = VE((FF => {
        VF.j.Hr("CodeEditorInsertText", {
          text: `[${FF.join(", ")}]`,
          focus: !rF
        }), (0, kL.d)() && ZF("hidden")
      })), XF = function() {
        const {
          allowed: FF,
          movesFly: LF
        } = (0, NF.i)("freeCamera"), yF = (0, EF.useRef)(LF), VF = (0, EF.useRef)(LF);
        return VF.current !== LF && (VF.current = LF, yF.current = LF), (0, EF.useEffect)((() => () => {
          yF.current && UE(!1)
        }), []), {
          allowed: FF,
          on: LF,
          toggle: () => {
            yF.current = !LF, UE(!LF)
          }
        }
      }(), kF = (0, GF.j)("hideCoordinates"), nF = (0, NF.i)("localPlayerAlive"), IF = !nF || QF;
      (0, EF.useEffect)((() => {
        nF || vF()
      }), [nF, vF]), (0, EF.useEffect)((() => {
        !IF && pF && yF || qF(!1)
      }), [IF, pF, yF, qF]);
      const DF = XF.on ? eF.i : eF.d,
        KF = RF ? eF.i : eF.d;
      return (0, WF.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, WF.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, WF.jsx)("span", {
            className: "WorldPanelTitle",
            children: HF("codeEditorWorld:title")
          }), "touch" === JF && !MF && (0, WF.jsx)(eF.d, {
            className: "WorldPanelButton",
            onClick: vF,
            children: HF("codeEditorWorld:backToCode")
          }), !IF && XF.allowed && !rF && (0, WF.jsx)(ky.e, {
            tooltipInner: HF("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, WF.jsx)(DF, {
              className: "WorldPanelButton",
              ariaPressed: XF.on,
              ariaLabel: HF("codeEditorWorld:freeCamera"),
              onClick: XF.toggle,
              children: (0, WF.jsx)(PF.b, {
                name: "video"
              })
            })
          }), !IF && pF && (0, WF.jsx)(ky.e, {
            tooltipInner: HF("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, WF.jsxs)(KF, {
              className: "WorldPanelButton",
              ariaPressed: RF,
              onClick: () => {
                vF(), qF(!RF)
              },
              children: [(0, WF.jsx)(PF.b, {
                name: "crosshairs"
              }), HF("codeEditorWorld:pick")]
            })
          })]
        }), !kF && (0, WF.jsx)(FE, {
          freeCamera: XF.on,
          picking: RF,
          hovered: gF
        }), (0, WF.jsxs)("div", {
          ref: AF,
          className: wF()("WorldPanelSlot", {
            TouchControl: "touch" === JF,
            Picking: RF
          }),
          onPointerDown: FF => {
            0 !== FF.button || IF || RF || bF(FF.pointerType), fF(FF)
          },
          ...tF,
          children: [!IF && !RF && (0, WF.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !IF && "touch" !== JF && (0, WF.jsxs)("div", {
            className: "WorldPanelHint",
            children: [RF && HF(rF ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !RF && "none" === JF && !XF.on && HF(rF ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !RF && "none" === JF && XF.on && HF("codeEditorWorld:clickToFly"), "mouse" === JF && (0, WF.jsxs)(WF.Fragment, {
              children: [(0, WF.jsx)(Oy.c, {
                noaAction: "OpenLobbyLeaderboard"
              }), HF("codeEditorWorld:backToCode")]
            })]
          }), IF && (0, WF.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, WF.jsx)("span", {
              children: HF(nF ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, WF.jsx)(eF.d, {
              onClick: Jy.f,
              children: HF("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var pE = yF(5022),
      uE = yF(4756),
      HE = yF(42693),
      NE = yF(42700);

    function rE(FF) {
      return "notStarted" === FF.verdict || "failed" === FF.verdict || "notRun" === FF.verdict
    }

    function AE(FF, LF) {
      return "pending" === LF.verdict ? FF("codeEditorConsole:blockRunPending", {
        n: LF.id
      }) : "failed" === LF.verdict ? FF("codeEditorConsole:blockRunFailed", {
        n: LF.id
      }) : "notRun" === LF.verdict ? void 0 === LF.reason ? FF("codeEditorConsole:blockRunNotRun", {
        n: LF.id
      }) : FF("codeEditorConsole:blockRunNotRunBecause", {
        n: LF.id,
        reason: LF.reason
      }) : FF("codeEditorConsole:blockRunRan", {
        n: LF.id
      })
    }

    function CE(FF, LF) {
      return "pending" === LF.verdict ? FF("codeEditorConsole:runPending", {
        n: LF.id
      }) : rE(LF) ? FF("failed" === LF.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: LF.id
      }) : "unchanged" === LF.verdict ? FF("codeEditorConsole:runUnchanged", {
        n: LF.id
      }) : LF.callbacks.length > 0 ? FF("codeEditorConsole:runRunning", {
        n: LF.id,
        callbacks: LF.callbacks.join(", ")
      }) : FF("codeEditorConsole:runRunningNoCallbacks", {
        n: LF.id
      })
    }
    const JE = (0, EF.memo)((function(FF) {
      let {
        entry: LF,
        goToLine: yF
      } = FF;
      const {
        t: VF
      } = (0, aF.H)(), [UF, ZF] = (0, EF.useState)(!1), pF = (0, QL.n)(LF.kind), {
        location: uF
      } = LF;
      return (0, WF.jsxs)("div", {
        className: wF()("ConsoleRow", {
          ConsoleRowError: pF,
          ConsoleRowNotice: "notice" === LF.kind,
          ConsoleRowResult: "result" === LF.kind
        }),
        children: [(0, WF.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== LF.callback && (0, WF.jsx)("span", {
            className: "ConsoleRowCallback",
            children: LF.callback
          }), (0, WF.jsx)("span", {
            className: "ConsoleRowText",
            children: pF ? (0, HE.b)(LF.text, void 0, void 0 === LF.callback).text : LF.text
          }), LF.count > 1 && (0, WF.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": VF("codeEditorConsole:repeats", {
              count: LF.count
            }),
            children: ["\xd7", LF.count]
          }), uF && (0, WF.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": LF.codeBlock ? VF("codeEditorConsole:goToBlockLine", {
              line: uF.line
            }) : VF("codeEditorConsole:goToLine", {
              path: uF.path,
              line: uF.line
            }),
            onClick: () => {
              yF(uF)
            },
            children: LF.codeBlock ? VF("codeEditorConsole:blockLine", {
              line: uF.line
            }) : `${uF.path}:${uF.line}`
          }), pF && (0, WF.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": UF,
            onClick: () => {
              ZF(!UF)
            },
            children: VF(UF ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), UF && (0, WF.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: LF.text
        })]
      })
    }));

    function GE(FF) {
      var LF;
      let {
        state: yF,
        filter: VF,
        codeBlock: UF,
        goToLine: ZF
      } = FF;
      const {
        t: pF
      } = (0, aF.H)(), uF = (0, EF.useRef)(null), HF = (0, EF.useRef)(!0), NF = (0, EF.useRef)(0);
      (0, EF.useLayoutEffect)((() => {
        const FF = uF.current;
        HF.current && (FF.scrollTop = FF.scrollHeight)
      }), [yF.entries, yF.runs, VF]), (0, EF.useEffect)((() => {
        const FF = uF.current,
          LF = new ResizeObserver((() => {
            HF.current && (FF.scrollTop = FF.scrollHeight)
          }));
        return LF.observe(FF), () => {
          LF.disconnect()
        }
      }), []);
      const rF = new Map;
      for (const EF of yF.entries) {
        if (!(0, NE.c)(EF, VF)) continue;
        const FF = rF.get(EF.runId);
        FF ? FF.push(EF) : rF.set(EF.runId, [EF])
      }
      const AF = FF => (0, WF.jsx)(JE, {
        entry: FF,
        goToLine: ZF
      }, FF.id);
      return (0, WF.jsx)("div", {
        className: "ConsoleListView",
        children: (0, WF.jsxs)("div", {
          ref: uF,
          className: "ConsoleList",
          onScroll: FF => {
            const LF = FF.currentTarget,
              yF = LF.scrollTop < NF.current;
            NF.current = LF.scrollTop, HF.current = LF.scrollHeight - LF.scrollTop - LF.clientHeight < 8 || HF.current && !yF
          },
          children: [(null !== (LF = rF.get(0)) && void 0 !== LF ? LF : []).map(AF), yF.runs.map((FF => {
            var LF;
            return (0, WF.jsxs)(EF.Fragment, {
              children: [(0, WF.jsx)("div", {
                className: wF()("ConsoleRunDivider", {
                  ConsoleRunFailed: rE(FF)
                }),
                children: UF ? AE(pF, FF) : CE(pF, FF)
              }), (null !== (LF = rF.get(FF.id)) && void 0 !== LF ? LF : []).map(AF)]
            }, FF.id)
          }))]
        })
      })
    }

    function eE(FF) {
      let {
        store: LF,
        codeBlock: yF,
        run: VF,
        goToLine: UF
      } = FF;
      const {
        t: ZF
      } = (0, aF.H)(), pF = (0, uE.e)(LF), [uF, HF] = (0, EF.useState)("all"), NF = 0 === pF.entries.length && 0 === pF.runs.length;
      return (0, WF.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, WF.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, WF.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: ZF("codeEditorConsole:title")
          }), VF && (0, WF.jsx)(ky.e, {
            tooltipInner: ZF(yF ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, WF.jsxs)(eF.i, {
              className: "CodeEditorConsoleButton",
              onClick: VF,
              children: [(0, WF.jsx)(PF.b, {
                name: "play"
              }), ZF("codeEditorConsole:run")]
            })
          }), (0, WF.jsx)(ky.e, {
            tooltipInner: ZF("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, WF.jsx)(eF.d, {
              className: "CodeEditorConsoleButton",
              ariaLabel: ZF("codeEditorConsole:clear"),
              onClick: () => {
                LF.clear()
              },
              children: (0, WF.jsx)(PF.b, {
                name: "trash-can"
              })
            })
          })]
        }), (0, WF.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, WF.jsx)(pE.b, {
            options: [{
              value: "all",
              label: ZF("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: ZF("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: ZF("codeEditorConsole:filterLogs")
            }],
            value: uF,
            onChange: HF,
            ariaLabel: ZF("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), NF && (0, WF.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: ZF(VF ? yF ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !NF && (0, WF.jsx)(GE, {
          state: pF,
          filter: uF,
          codeBlock: yF,
          goToLine: UF
        })]
      })
    }
    var bE = yF(42708);

    function vE(FF) {
      let {
        store: LF,
        codeBlock: yF,
        run: VF,
        goToLine: UF
      } = FF;
      const [ZF, pF] = (0, gL.z)(gL.l), uF = null !== LF && ZF, HF = (0, EF.useCallback)((() => {
        pF(!0), jL("console")
      }), [pF]), NF = (0, EF.useCallback)((() => {
        pF(!1)
      }), [pF]), rF = (0, EF.useCallback)((() => {
        ZF ? NF() : HF()
      }), [ZF, NF, HF]);
      (0, EF.useEffect)((() => {
        if (null !== LF) return function(FF, LF, yF) {
          var EF, VF;
          if (!LF) {
            let FF = 0;
            return bE.h.subscribeErrors((LF => {
              let {
                mine: EF,
                runId: VF
              } = LF;
              EF && VF !== FF && !(0, kL.d)() && (FF = VF, yF())
            }))
          }
          let UF = null !== (EF = null === (VF = FF.getState().runs.at(-1)) || void 0 === VF ? void 0 : VF.id) && void 0 !== EF ? EF : 0;
          return FF.subscribe((() => {
            const LF = FF.getState().runs.at(-1);
            "failed" !== (null === LF || void 0 === LF ? void 0 : LF.verdict) || LF.id === UF || (0, kL.d)() || (UF = LF.id, yF())
          }))
        }(LF, yF, HF)
      }), [LF, yF, HF]);
      const AF = (0, EF.useCallback)((FF => {
        let {
          path: LF,
          line: yF,
          column: EF
        } = FF;
        UF(LF, yF, void 0 === EF ? void 0 : EF - 1)
      }), [UF]);
      return {
        shown: uF,
        toggle: rF,
        close: NF,
        render: () => LF && (0, WF.jsx)(eE, {
          store: LF,
          codeBlock: yF,
          run: VF,
          goToLine: AF
        })
      }
    }
    var QE = yF(5628),
      ME = yF(42255),
      wE = yF(42723),
      aE = yF(42712),
      RE = yF(42717);

    function qE(FF) {
      return FF.join(",")
    }
    const gE = {
      entries: [],
      runs: [],
      activity: null
    };
    class fE {
      constructor() {
        this.state = gE, this.nextRunId = 1, this.merger = new aE.c, this.listeners = new Set, this.getState = () => this.state, this.subscribe = FF => (this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const FF = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((LF => LF === FF || (0, NE.f)(LF)))
          })
        }
      }
      startRun(FF) {
        this.merger.forgetRepeats();
        const LF = {
            id: this.nextRunId++,
            startedAt: FF,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          yF = [...this.state.runs, LF],
          EF = yF.length > 50 ? yF[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === EF ? yF : yF.slice(1),
          entries: null === EF ? this.state.entries : this.state.entries.filter((FF => FF.runId > EF))
        }), LF
      }
      settle(FF, LF) {
        const yF = this.state.runs.find((LF => {
          let {
            id: yF
          } = LF;
          return yF === FF
        }));
        yF && (0, NE.f)(yF) && this.setState({
          ...this.state,
          runs: this.state.runs.map((FF => FF === yF ? {
            ...FF,
            ...LF
          } : FF))
        })
      }
      addLine(FF, LF, yF) {
        var EF, VF, UF;
        const ZF = null === (EF = LF.codeBlock) || void 0 === EF ? void 0 : EF.line,
          pF = void 0 === ZF ? LF : {
            ...LF,
            location: {
              path: wE.e,
              line: ZF
            }
          },
          uF = null !== (VF = null === (UF = this.state.runs.at(-1)) || void 0 === UF ? void 0 : UF.id) && void 0 !== VF ? VF : 0,
          {
            entries: HF,
            runs: NF
          } = this.merger.add(this.state.entries, this.state.runs, pF, FF, uF, yF);
        this.setState({
          ...this.state,
          entries: HF,
          runs: NF
        })
      }
      setState(FF) {
        this.state = FF;
        for (const LF of this.listeners) LF()
      }
    }
    const tE = new class {
      constructor(FF) {
        this.deps = FF, this.blocks = new Map, this.leaveArmed = !1, FF.source.subscribeChat((FF => {
          this.addLine(FF)
        })), FF.source.subscribeRuns((FF => {
          this.settleRun(FF)
        }))
      }
      forBlock(FF) {
        return this.blockAt(FF)
      }
      startRun(FF) {
        const LF = this.blockAt(FF),
          yF = LF.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          LF.settle(yF.id, {
            verdict: "notRun"
          })
        }), bE.e), yF.id
      }
      blockAt(FF) {
        this.armLeave();
        const LF = qE(FF);
        let yF = this.blocks.get(LF);
        return yF || (yF = new fE, this.blocks.set(LF, yF)), yF
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(FF) {
        var LF;
        null === (LF = this.blocks.get(qE(FF.pos))) || void 0 === LF || LF.settle(FF.runId, {
          verdict: FF.verdict,
          ..."notRun" === FF.verdict && null !== FF.reason ? {
            reason: FF.reason
          } : {}
        })
      }
      addLine(FF) {
        let {
          content: LF,
          worldCodeOutput: yF
        } = FF;
        var EF;
        null !== yF && void 0 !== yF && yF.codeBlock && (null === (EF = this.blocks.get(qE(yF.codeBlock.pos))) || void 0 === EF || EF.addLine((0, QE.e)(LF), yF, this.deps.now()))
      }
    }({
      source: new RE.c,
      onNextLeave: ME.b,
      now: Date.now,
      setTimeout: (FF, LF) => {
        window.setTimeout(FF, LF)
      }
    });

    function XE(FF) {
      let {
        zr: LF,
        setWorld: yF,
        toggleWorld: EF,
        aiShown: VF,
        closeAi: UF
      } = FF;
      const {
        t: ZF
      } = (0, aF.H)(), pF = VF ? "ai" : "hidden" !== LF ? "world" : "code", uF = [{
        value: "code",
        label: ZF("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: ZF("codeEditorWorld:title")
      }];
      VF && uF.push({
        value: "ai",
        label: ZF("codeEditorWorld:aiPane")
      });
      return (0, WF.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, WF.jsx)(pE.b, {
          options: uF,
          value: pF,
          onChange: FF => {
            "world" !== FF ? (VF && UF(), yF("hidden")) : "hidden" === LF ? EF() : UF()
          },
          ariaLabel: ZF("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var kE = yF(1563),
      PE = yF(2920);

    function nE(FF) {
      let {
        forceOpen: LF,
        children: yF
      } = FF;
      const {
        t: VF
      } = (0, aF.H)(), [UF, ZF] = (0, EF.useState)(!1), pF = UF || LF, uF = (0, EF.useRef)(null), HF = (0, EF.useRef)(null), NF = (0, EF.useCallback)((() => {
        ZF(!1)
      }), []);
      return (0, PE.e)(uF, NF), ey(UF, NF), (0, kE.p)("popup", HF, NF, pF), (0, WF.jsxs)("div", {
        ref: uF,
        className: "CodeEditorWindowsMenu",
        children: [(0, WF.jsx)(ky.e, {
          tooltipInner: VF("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: pF,
          children: (0, WF.jsxs)(eF.v, {
            className: "CodeEditorButton",
            ariaExpanded: pF,
            onClick: () => {
              ZF(!UF)
            },
            children: [VF("codeEditorPanels:windows"), (0, WF.jsx)(PF.b, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), pF && (0, WF.jsx)(CF.d, {
          level: 3,
          surface: "raised",
          ref: HF,
          className: "CodeEditorWindowsList",
          children: yF
        })]
      })
    }
    const IE = (0, EF.forwardRef)((function(FF, LF) {
      let {
        id: yF,
        shown: EF,
        toggle: VF,
        className: UF
      } = FF;
      const {
        t: ZF
      } = (0, aF.H)();
      return (0, WF.jsxs)("label", {
        ref: LF,
        className: wF()("CodeEditorWindowEntry", UF),
        "data-pad-focusable": !0,
        children: [(0, WF.jsx)(PF.b, {
          name: IL[yF]
        }), (0, WF.jsx)("span", {
          className: "CodeEditorWindowName",
          children: ZF(nL[yF])
        }), (0, WF.jsx)(aL.e, {
          checked: EF,
          onChange: VF
        })]
      })
    }));
    var DE = yF(39167),
      WE = yF(6461),
      KE = yF(1309),
      cE = yF(1325),
      mE = yF(39073),
      hE = yF(39066);
    const zE = {
        request: Ty.d,
        wanted: () => (0, cE.f)(KE.e.stack())
      },
      BE = {
        request: Ty.e,
        wanted: () => null !== KE.e.topDialog()
      };
    var oE = yF(1904),
      sE = yF(2384);

    function SE() {
      return (0, oE.i)({
        byPlayer: !0
      }), !0
    }

    function lE(FF, LF) {
      const yF = (0, EF.useRef)(LF);
      yF.current = LF, (0, EF.useEffect)((() => {
        if (!FF) return;
        const LF = FF => {
          (0, Gy.isTextEntry)(FF.target) && !(0, sE.e)(FF) && (0, vF.u)(FF.code) && (FF.stopPropagation(), FF.preventDefault(), function(FF) {
            const LF = yF => {
              yF.code === FF && ("keyup" === yF.type ? (window.removeEventListener("keydown", LF, !0), window.removeEventListener("keyup", LF, !0)) : yF.repeat && yF.stopPropagation())
            };
            window.addEventListener("keydown", LF, !0), window.addEventListener("keyup", LF, !0)
          }(FF.code), yF.current())
        };
        window.addEventListener("keydown", LF, !0);
        const EF = (0, Jy.b)(SE);
        return () => {
          window.removeEventListener("keydown", LF, !0), EF()
        }
      }), [FF])
    }
    var OE = yF(42728),
      jE = yF(1965),
      YE = yF(4213);
    const xE = (0, EF.lazy)((() => Promise.all([yF.e(362), yF.e(359), yF.e(361), yF.e(358), yF.e(117), yF.e(360), yF.e(135), yF.e(165), yF.e(357)]).then((() => yF(54581))))),
      TE = (0, EF.lazy)((() => Promise.all([yF.e(112), yF.e(114), yF.e(115), yF.e(113), yF.e(364)]).then((() => yF(54764))))),
      iE = (0, EF.lazy)((() => Promise.all([yF.e(362), yF.e(361), yF.e(117), yF.e(114), yF.e(115), yF.e(113), yF.e(360), yF.e(135), yF.e(124)]).then((() => yF(54769)))));

    function dE(FF) {
      return pF.gameBridge.query("worldCodeAiChunk", FF)
    }

    function FV() {
      return pF.gameBridge.query("worldCodeAiGameState", null)
    }

    function LV(FF) {
      const {
        gsUrl: LF,
        gameNameWithVariation: yF,
        lobbyName: EF
      } = uL();
      return (0, AF.postJsonWithMetricsCookiesAndJsonResponse)(`${LF}/code/get-lobby-code`, rF.Mb["get-lobby-code"].toBuffer({
        gameNameWithVariation: yF,
        lobbyName: EF,
        path: FF
      }), {
        retries: 1
      })
    }

    function yV(FF) {
      void 0 !== FF && (0, jE.reportAnalyticsClick)({
        id: "code_editor.open",
        value: FF
      })
    }
    let EV = !1;
    const VV = [],
      UV = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      ZV = (0, EF.memo)((function(FF) {
        var LF, yF, MF, DF;
        let {
          show: hF,
          onOpen: BF,
          onClose: oF,
          isLobbyCode: lF
        } = FF;
        const OF = (0, EF.useRef)(""),
          [jF, YF] = (0, EF.useState)(null),
          xF = (0, EF.useRef)(lF),
          [FL, LL] = (0, EF.useState)({
            message: null,
            type: null
          }),
          [yL, EL] = (0, EF.useState)(""),
          VL = FL.message ? FL : {
            message: yL,
            type: "warning"
          },
          [UL, pL] = (0, EF.useState)(!0),
          [NL, rL] = (0, gL.z)(gL.q),
          [AL, CL] = (0, gL.z)(gL.g),
          [JL, QL] = (0, EF.useState)(!1),
          [ML, wL] = (0, EF.useState)(!1),
          aL = (0, EF.useRef)(null),
          RL = (0, EF.useRef)(!1);
        (0, EF.useEffect)((() => {
          var FF;
          ML && RL.current && (RL.current = !1, null === (FF = aL.current) || void 0 === FF || FF.focus())
        }), [ML]);
        const qL = (0, DE.h)(),
          fL = (0, EF.useRef)(null),
          tL = (0, EF.useRef)(null);
        (0, EF.useEffect)((() => {
          hF && (fL.current = null)
        }), [hF]);
        const {
          worldPanelHud: XL
        } = (0, ly.k)(["worldPanelHud"]), nL = (0, KE.l)(), IL = FF => {
          !hF || "br" === FF && lF || (lF || (fL.current = FF), Hy.current = !0)
        };
        (0, UF.f)("OpenReportMenu", (() => {
          IL("br")
        })), (0, UF.f)("OpenStoreFromCodeEditor", (() => {
          IL("store")
        })), (0, EF.useEffect)((() => {
          const FF = fL.current,
            LF = (0, cE.w)(nL);
          null === FF || "br" === FF && ("makeReport" === LF || "makeDiscordReport" === LF) || "store" === FF && nL.some((FF => "page" === FF.kind)) || (fL.current = null, nL.every((FF => "pause" === FF.kind)) ? VF.j.Hr("EditCodeBlock", {
            pos: jF,
            canChangePos: xF.current
          }) : (0, ny.w)())
        }), [nL, jF]);
        const DL = (0, EF.useRef)(!1);
        (0, EF.useEffect)((() => {
          lF && ((0, cE.j)(nL, ZF.m.WORLD_CODE) ? hF ? DL.current && (DL.current = !1, tL.current = iy.current, VF.j.Hr("EditLobbyCode", {
            pos: jF
          })) : DL.current = !0 : DL.current && (DL.current = !1, (0, ny.w)()))
        }), [nL, hF, lF, jF]), (0, EF.useEffect)((() => {
          if (hF) return () => {
            tL.current = null
          }
        }), [hF]);
        const [WL, KL] = function() {
          const [FF, LF] = (0, EF.useState)(EV);
          return (0, UF.f)("CodeEditorAiHelperShown", (FF => {
            LF(FF)
          })), [FF, (0, EF.useCallback)((FF => {
            EV = FF, VF.j.Hr("CodeEditorAiHelperShown", FF)
          }), [])]
        }(), [cL, mL] = (0, EF.useState)(null), [hL, zL] = (0, EF.useState)([]), [BL, oL] = (0, EF.useState)(0), [sL, SL] = (0, EF.useState)(0), [lL, OL] = (0, EF.useState)(""), YL = (0, EF.useRef)(null), [xL, TL] = (0, EF.useState)(lF ? OE.e : null), iL = lF || null !== jF, dL = (0, GF.j)("canEditCode"), Fy = (0, GF.j)("canUseDevCreativeItems"), Ly = (0, Py.k)("welcome"), yy = (0, Py.k)("docsOverview"), Ey = yy ? "docsOverview" : "welcome", Vy = null !== yy && void 0 !== yy ? yy : Ly, Uy = !!dL && ("docsButton" === Vy || "hideDocsButton" === Vy), Zy = (0, Py.k)("aiHelperOverview"), py = Zy ? "aiHelperOverview" : "welcome", uy = null !== Zy && void 0 !== Zy ? Zy : Ly, Hy = (0, EF.useRef)(!1), Ny = (0, EF.useRef)(!1), ry = (0, EF.useRef)(null), [Ay, Cy] = (0, EF.useState)(""), [Gy, ey] = (0, EF.useState)(!1), [by, vy] = (0, EF.useState)(null), Qy = (0, NF.i)("connectedGame"), My = lF && dL && "classic" === Qy.gameNameWithVariation && !(0, RF.v)(Qy.lobbyName), [Ry, qy] = (0, EF.useState)(null), [gy, fy] = (0, EF.useState)({
          [qF.f]: ""
        }), [ty, Dy] = (0, EF.useState)(void 0), Wy = `${Qy.gameNameWithVariation}/${Qy.lobbyName}`;
        (0, EF.useEffect)((() => {
          Dy(void 0)
        }), [Wy]);
        const [Ky, cy] = (0, EF.useState)({
          assets: {},
          revision: 0
        }), hy = (0, EF.useRef)(Ky), zy = (0, EF.useCallback)((FF => {
          var LF;
          FF.revision < hy.current.revision || (hy.current = FF, cy(FF), EL(FF.startupError ? `Schematics could not load: ${FF.startupError}` : ""), null === (LF = rE.current) || void 0 === LF || LF.onLobbyFilesChanged({
            ...EE.current,
            ...(0, zF.m)(FF.assets)
          }))
        }), []), [By, oy] = (0, EF.useState)(qF.f), [sy, Oy] = (0, EF.useState)(null), [jy, Yy] = (0, EF.useState)(null), xy = (0, EF.useRef)(!1), Ty = (0, EF.useRef)(null), iy = (0, EF.useRef)(By);
        iy.current = By;
        const dy = (0, EF.useRef)(sy);
        dy.current = sy;
        const FE = sy ? null : by,
          LE = FE && !FE.engineLocked ? FE.worldCodeEngine : null,
          yE = (0, EF.useRef)(jy);
        yE.current = jy;
        const EE = (0, EF.useRef)(gy);
        EE.current = gy;
        const VE = (0, EF.useRef)(null),
          UE = (0, EF.useRef)(null),
          [pE, uE] = (0, EF.useState)(!1),
          HE = (0, iF.p)(),
          NE = (0, EF.useRef)([]),
          rE = (0, EF.useRef)(null),
          AE = (0, EF.useRef)(null),
          CE = (0, EF.useRef)(null);

        function JE(FF) {
          LL(FF), clearTimeout(ry.current), ry.current = setTimeout((() => {
            LL({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const GE = (0, EF.useCallback)((function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            xy.current && Ty.current && (pF.gameBridge.send("sendCodeCollab", {
              sL: gF.e.Leave,
              lL: (0, gF.B)(Ty.current),
              Fr: !!FF || null
            }), xy.current = !1, Ty.current = null), qy(null)
          }), []),
          eE = (0, EF.useCallback)((FF => {
            const LF = {
              kind: "lobby",
              path: FF
            };
            Ty.current = LF, oy(FF), OF.current = "", pF.gameBridge.send("sendCodeCollab", {
              sL: gF.e.Join,
              lL: (0, gF.B)(LF)
            }), xy.current = !0
          }), []),
          QE = (0, EF.useCallback)((FF => {
            var LF;
            const yF = null === (LF = AE.current) || void 0 === LF ? void 0 : LF.collabState;
            return yF && "lobby" === yF.docKey.kind && yF.docKey.path === FF && iy.current === FF ? Promise.resolve({
              doc: yF.doc,
              version: yF.version,
              clientID: yF.clientID,
              docKey: yF.docKey,
              httpConfig: yF.httpConfig
            }) : new Promise(((LF, yF) => {
              const EF = setTimeout((() => {
                  NE.current = NE.current.filter((FF => FF !== VF)), yF(new Error(`Timed out joining ${FF}`))
                }), 15e3),
                VF = yF => {
                  "lobby" === yF.docKey.kind && yF.docKey.path === FF && (clearTimeout(EF), NE.current = NE.current.filter((FF => FF !== VF)), LF(yF))
                };
              NE.current.push(VF), iy.current !== FF ? (GE(!0), eE(FF)) : xy.current || eE(FF)
            }))
          }), [eE, GE]),
          ME = (0, EF.useCallback)((async function(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const EF = Date.now();
            let VF = FF in EE.current;
            for (; VF !== LF;) {
              if (Date.now() - EF > yF) throw new Error(`Timed out waiting for lobby path ${FF} present=${LF}`);
              await (0, dF.M)(50), VF = FF in EE.current
            }
          }), []),
          aE = (0, EF.useCallback)((FF => {
            const LF = EE.current,
              yF = qF.f in LF && qF.h in LF;
            if (!(0, fF.i)(FF) || yF) {
              if (iy.current === FF) {
                var EF;
                const VF = yF && (0, fF.i)(FF) ? FF === qF.f ? qF.h : qF.f : null !== (EF = (0, fF.d)(LF)) && void 0 !== EF ? EF : qF.f;
                UE.current = {
                  fromPath: FF,
                  toPath: VF
                }, oy(VF)
              }
              pF.gameBridge.send("sendCodeCollab", {
                sL: gF.e.DeleteFile,
                lL: (0, gF.B)({
                  kind: "lobby",
                  path: iy.current
                }),
                Lr: FF
              })
            }
          }), []),
          RE = (0, EF.useCallback)((FF => {
            tL.current = null, Oy(null), Yy(null), !lF || FF === iy.current && xy.current || (GE(!0), eE(FF))
          }), [lF, GE, eE]),
          qE = (0, EF.useCallback)(((FF, LF) => {
            const yF = mF.e[FF],
              EF = yF && LF in yF.files ? LF : "index.ts";
            if (FF !== dy.current || EF !== yE.current) {
              var VF;
              if (FF !== dy.current) null === (VF = rE.current) || void 0 === VF || VF.stopContinuousSync(), GE(!0);
              Oy(FF), Yy(EF)
            }
          }), [GE]),
          gE = (0, EF.useCallback)((FF => {
            var LF;
            const yF = iy.current,
              EF = EE.current[yF],
              VF = xy.current && !dy.current && yF in FF && void 0 !== EF ? {
                ...FF,
                [yF]: EF
              } : FF;
            fy(VF);
            const UF = VE.current;
            if (UF && UF in FF) VE.current = null, UF !== iy.current && RE(UF);
            else if (!(iy.current in FF) && xy.current && !dy.current) {
              var ZF;
              RE(null !== (ZF = (0, fF.d)(FF)) && void 0 !== ZF ? ZF : qF.f)
            }
            null === (LF = rE.current) || void 0 === LF || LF.onLobbyFilesChanged({
              ...VF,
              ...(0, zF.m)(hy.current.assets)
            })
          }), [RE]),
          fE = (0, EF.useCallback)((() => LV(iy.current).then((async FF => {
            if (!xy.current || !FF.files) return null;
            gE(FF.files);
            const LF = await HL({
              action: "state"
            });
            return zy(LF), {
              ...FF.files,
              ...(0, zF.m)(LF.assets)
            }
          })).catch((FF => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", FF), JE({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [gE, zy]),
          kE = () => {
            oF()
          },
          PE = hF && (0, YE.l)(nL);
        lE(PE, kE), (0, EF.useEffect)((() => {
          if (EL(""), !hF || !lF) return;
          let FF = !1;
          return hy.current = {
            assets: {},
            revision: 0
          }, cy(hy.current), HL({
            action: "state"
          }).then((LF => {
            FF || zy(LF)
          })).catch((LF => {
            console.error("Could not load project schematics", LF), FF || EL("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            FF = !0
          }
        }), [hF, lF, zy]);
        const oE = (0, EF.useCallback)((function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Ty.current && ("lobby" === Ty.current.kind && bE.h.startRun(), pF.gameBridge.send("sendCodeCollab", {
              sL: gF.e.Submit,
              lL: (0, gF.B)(Ty.current),
              ...FF ? {
                xL: "keepOpen"
              } : {}
            }))
          }), []),
          sE = function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === Ly && ((0, ny.d)("exportButton"), Hy.current = !0), (0, uF.j)(FF), Ny.current = !0, kE()
          },
          jE = (0, EF.useCallback)((() => {
            if (!Ty.current || "lobby" !== Ty.current.kind) return;
            const FF = Ay.trim();
            (0, tF.o)(FF) ? (pF.gameBridge.send("sendCodeCollab", {
              sL: gF.e.ReloadAsVariation,
              lL: (0, gF.B)(Ty.current),
              xL: FF
            }), ey(!1)) : JE({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [Ay]),
          ZV = (0, EF.useCallback)((FF => {
            pF.gameBridge.send("sendCodeCollab", {
              sL: gF.e.SetEngine,
              lL: (0, gF.B)({
                kind: "lobby",
                path: iy.current
              }),
              xL: FF
            })
          }), []),
          pV = (0, EF.useCallback)((FF => {
            if (!dy.current && dL && (xF.current || lF)) {
              if (lF) {
                var LF;
                const yF = (0, fF.q)(EE.current, iy.current),
                  EF = (0, XF.o)(FF, yF);
                return OF.current = EF, fy((FF => ({
                  ...FF,
                  [iy.current]: EF
                }))), void(null === (LF = rE.current) || void 0 === LF || LF.onDocTextChanged(iy.current, EF))
              }
              OF.current = FF, OL(FF)
            }
          }), [dL, lF]);
        (0, UF.f)("EditLobbyCode", (FF => {
          var LF;
          let {
            pos: yF,
            source: EF
          } = FF;
          bF.featureFlags.canSeePlayerWrittenText && lF && (GE(), YF(yF), OF.current = "", fy({
            [qF.f]: ""
          }), vy(null), oy(qF.f), Oy(null), Yy(null), VE.current = null, UE.current = null, null === (LF = rE.current) || void 0 === LF || LF.stopContinuousSync(), (0, cE.j)(KE.e.stack(), ZF.m.WORLD_CODE) || BF(), yV(EF), eE(qF.f))
        })), (0, UF.f)("EditCodeBlock", (FF => {
          let {
            pos: LF,
            canChangePos: yF,
            source: EF
          } = FF;
          if (bF.featureFlags.canSeePlayerWrittenText && !lF)
            if (GE(), null !== LF && (LF = [...LF]), YF(LF), xF.current = yF, null !== LF) {
              var VF;
              OF.current = "", OL(""), BF(), "codeEditor" === (null === (VF = KE.e.topDialog()) || void 0 === VF ? void 0 : VF.menu) && yV(EF);
              const FF = {
                  kind: "codeBlock",
                  pos: LF
                },
                UF = (0, gF.B)(FF);
              YL.current !== UF && (YL.current = UF, zL([]), SL(BL)), TL((0, OE.c)(UF, [LF[0], LF[1], LF[2]], !!yF)), Ty.current = FF, pF.gameBridge.send("sendCodeCollab", {
                sL: gF.e.Join,
                lL: (0, gF.B)(FF)
              }), xy.current = !0
            } else hF && oF()
        })), (0, UF.f)("codeCollabRejoin", (FF => {
          const LF = Ty.current ? (0, gF.B)(Ty.current) : null;
          LF && FF.docKey === LF && (OF.current = FF.doc, lF || OL(FF.doc), qy((LF => LF ? {
            ...LF,
            doc: FF.doc,
            version: FF.version,
            clientID: (0, cF.f)()
          } : LF)))
        })), (0, UF.f)("codeCollab", (FF => {
          var LF;
          const yF = Ty.current ? (0, gF.B)(Ty.current) : null;
          if (FF.type === gF.g.LobbyFilesChanged && lF) {
            if ("string" !== typeof FF.files) return void fE();
            try {
              gE(JSON.parse(FF.files))
            } catch (uF) {
              console.error("[CodeCollab] Failed to parse lobby files", uF), fE()
            }
            return
          }
          if (FF.type === gF.g.EngineSettings && lF) return void vy(eL(FF.engineSettings));
          const EF = FF.type === gF.g.Joined ? (0, gF.m)(FF.docKey) : null,
            UF = lF && "lobby" === (null === (LF = Ty.current) || void 0 === LF ? void 0 : LF.kind) && (0, fF.i)(Ty.current.path) && "lobby" === (null === EF || void 0 === EF ? void 0 : EF.kind) && (0, fF.i)(EF.path);
          if (!yF || FF.docKey === yF || UF)
            if (FF.type !== gF.g.ForceClose) {
              if (hF)
                if (FF.type === gF.g.Joined) {
                  var ZF;
                  const HF = JSON.parse(FF.peers),
                    NF = FF.existingCursors ? JSON.parse(FF.existingCursors) : [],
                    CF = (0, cF.f)(),
                    JF = uL(),
                    {
                      gsUrl: GF,
                      gameNameWithVariation: eF,
                      lobbyName: bF
                    } = JF,
                    vF = null !== (ZF = (0, gF.m)(FF.docKey)) && void 0 !== ZF ? ZF : Ty.current;
                  vF && (Ty.current = vF, "lobby" === vF.kind && (oy(vF.path), iy.current = vF.path));
                  const QF = vF || (lF ? {
                    kind: "lobby",
                    path: iy.current
                  } : {
                    kind: "codeBlock",
                    pos: jF
                  });

                  function MF(LF) {
                    var yF, EF;
                    if (LF.schematicId && Dy(LF.schematicId), !xy.current) return;
                    const VF = null !== (yF = LF.code) && void 0 !== yF ? yF : "",
                      UF = null !== (EF = LF.collabVersion) && void 0 !== EF ? EF : 0;
                    OF.current = VF, lF || OL(VF), lF && LF.files ? fy(LF.files) : lF && fy((FF => ({
                      ...FF,
                      [iy.current]: VF
                    })));
                    const ZF = {
                      doc: VF,
                      version: UF,
                      clientID: CF,
                      docKey: QF,
                      peers: HF,
                      editorCount: FF.editorCount,
                      existingCursors: NF,
                      httpConfig: JF
                    };
                    if (qy(ZF), "lobby" === QF.kind) {
                      var pF;
                      const FF = {
                        doc: VF,
                        version: UF,
                        clientID: CF,
                        docKey: QF,
                        httpConfig: JF
                      };
                      for (const LF of [...NE.current]) LF(FF);
                      null === (pF = rE.current) || void 0 === pF || pF.startWhenReady()
                    }
                    LF.canSeeCode ? (clearTimeout(ry.current), LL({
                      message: null,
                      type: null
                    })) : function(FF) {
                      clearTimeout(ry.current), LL(FF)
                    }(UV);
                    const uF = tL.current;
                    tL.current = null, lF && uF && LF.files && uF in LF.files && uF !== iy.current && RE(uF)
                  }
                  lF ? LV(iy.current).then(MF).catch((FF => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", FF), GE()
                  })) : (0, AF.postJsonWithMetricsCookiesAndJsonResponse)(`${GF}/code/get-code-block`, rF.Mb["get-code-block"].toBuffer({
                    gameNameWithVariation: eF,
                    lobbyName: bF,
                    pos: jF
                  }), {
                    retries: 1
                  }).then(MF).catch((FF => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", FF), GE()
                  }))
                } else if (FF.type === gF.g.Presence) {
                if (!yF) return;
                const wF = JSON.parse(FF.peers);
                qy((LF => LF ? {
                  ...LF,
                  peers: wF,
                  editorCount: FF.editorCount
                } : LF))
              }
            } else {
              var pF;
              if (!yF) return;
              hF && lF && "keptOpen" === FF.updates && VF.j.Hr("CodeEditorKeepEdits");
              const aF = Ty.current;
              xy.current = !1, Ty.current = null, qy(null);
              if (!lF || "close" === FF.updates) return (0, WE.g)(), void(hF && oF());
              if (!hF) return;
              const RF = EE.current,
                tF = UE.current;
              UE.current = null;
              const XF = "lobby" === (null === aF || void 0 === aF ? void 0 : aF.kind) && aF.path === (null === tF || void 0 === tF ? void 0 : tF.fromPath),
                kF = tF && (XF || tF.toPath in RF || (0, fF.i)(tF.toPath)) ? tF.toPath : iy.current in RF ? iy.current : null !== (pF = (0, fF.d)(RF)) && void 0 !== pF ? pF : qF.f;
              eE(kF)
            }
        })), (0, UF.f)("WorldLinkedSchematic", (FF => {
          Dy(FF)
        })), (0, UF.f)("refetchCode", (() => {
          bF.featureFlags.canSeePlayerWrittenText && hF && xy.current && (dL || (GE(), lF ? VF.j.Hr("EditLobbyCode", {
            pos: jF
          }) : VF.j.Hr("EditCodeBlock", {
            pos: jF,
            canChangePos: xF.current
          })))
        }));
        const uV = (0, EF.useCallback)((() => {
            hF && (QL(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [hF]),
          HV = (0, EF.useCallback)((() => {
            QL(!1)
          }), []);
        (0, EF.useEffect)((() => {
          hF && dL && ("docsButton" === Vy && JL ? (0, ny.d)("docsButton") : Vy && ny.h.includes(Vy) && !JL && (QL(!0), KL(!1)))
        }), [hF, dL, Vy, JL, KL]);
        const NV = (0, EF.useCallback)((() => {
          KL(!1)
        }), [KL]);
        (0, EF.useEffect)((() => {
          hF && dL && iL && ("aiHelperButton" === uy && WL ? (0, ny.d)("aiHelperButton") : uy && ny.c.includes(uy) && !WL && (KL(!0), QL(!1)))
        }), [hF, dL, iL, uy, WL, KL]), (0, EF.useEffect)((() => {
          if (!PE || !dL) return;
          const FF = lF ? "worldCode" : "codeBlock";
          return (0, ny.z)(FF, !0), () => {
            (0, ny.z)(FF, !1)
          }
        }), [PE, dL, lF]), (0, EF.useEffect)((() => {
          if (hF) return () => {
            Hy.current ? Hy.current = !1 : (0, ny.w)()
          }
        }), [hF]), (0, EF.useEffect)((() => {
          (0, ny.A)("exportButton", !!Fy)
        }), [Fy]);
        const {
          t: rV
        } = (0, aF.H)(), AV = !WL && BL > sL, CV = AV ? eF.I : eF.v, JV = (0, EF.useCallback)(((FF, LF, yF) => {
          VF.j.Hr("CodeEditorGoToLine", {
            path: FF,
            line: LF,
            column: yF
          }), lF && RE(FF)
        }), [lF, RE]), GV = (0, EF.useMemo)((() => lF ? bE.h : jF && tE.forBlock(jF)), [lF, jF]), eV = (0, EF.useCallback)((() => {
          const FF = Ty.current;
          "codeBlock" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? VF.j.Hr("codeCollabRun", {
            docKey: (0, gF.B)(FF),
            runId: tE.startRun(FF.pos)
          }): oE(!0)
        }), [oE]), bV = !!dL && (lF || !!xF.current), vV = vE({
          store: GV,
          codeBlock: !lF,
          run: bV ? eV : null,
          goToLine: JV
        }), QV = (0, EF.useCallback)((FF => {
          CE.current = FF
        }), []), MV = function(FF, LF) {
          const [yF, VF] = (0, EF.useState)(null);
          return (0, EF.useEffect)((() => {
            if (!LF) return void VF(null);
            let yF = !1;
            return TF(FF).then((FF => {
              yF || VF(FF)
            }), (FF => {
              console.error("[CodeEditor] could not collect the imported plugins", FF), yF || VF(null)
            })), () => {
              yF = !0
            }
          }), [FF, LF]), yF
        }(gy, hF);
        (0, EF.useEffect)((() => {
          MV && sy && !MV.includes(sy) && (Oy(null), Yy(null), lF && !xy.current && eE(iy.current))
        }), [sy, MV, lF, eE]), AE.current = {
          collabState: Ry,
          ensureJoinedPath: QE,
          waitForLobbyPath: ME,
          pullLobbyFiles: fE,
          t: rV,
          canEditCode: !!dL
        }, rE.current || (rE.current = new ZL({
          getLobbyFiles: () => ({
            ...EE.current,
            ...(0, zF.m)(hy.current.assets)
          }),
          deleteSchematic: async FF => {
            const LF = await HL({
              action: "remove",
              path: FF,
              expectedRevision: hy.current.revision
            });
            zy(LF)
          },
          getActivePath: () => iy.current,
          getCollabSnapshot: () => {
            var FF;
            if (dy.current) return null;
            const LF = null === (FF = AE.current) || void 0 === FF ? void 0 : FF.collabState;
            return LF ? {
              doc: LF.doc,
              version: LF.version,
              clientID: LF.clientID,
              docKey: LF.docKey,
              httpConfig: LF.httpConfig
            } : null
          },
          replaceActiveDoc: (FF, LF) => {
            var yF, EF;
            return null !== (yF = null === (EF = CE.current) || void 0 === EF ? void 0 : EF.call(CE, FF, LF)) && void 0 !== yF && yF
          },
          ensureJoined: FF => AE.current.ensureJoinedPath(FF),
          createFile: (FF, LF) => {
            !1 !== (null === LF || void 0 === LF ? void 0 : LF.focus) && (VE.current = FF), pF.gameBridge.send("sendCodeCollab", {
              sL: gF.e.CreateFile,
              lL: (0, gF.B)({
                kind: "lobby",
                path: iy.current
              }),
              Lr: FF
            })
          },
          renameFile: (FF, LF) => {
            const yF = (0, gF.B)({
              kind: "lobby",
              path: iy.current
            });
            iy.current === FF && (UE.current = {
              fromPath: FF,
              toPath: LF
            }, oy(LF)), pF.gameBridge.send("sendCodeCollab", {
              sL: gF.e.RenameFile,
              lL: yF,
              Lr: FF,
              yr: LF
            })
          },
          deleteFile: FF => {
            aE(FF)
          },
          waitForLobbyPath: (FF, LF, yF) => AE.current.waitForLobbyPath(FF, LF, yF),
          pullLobbyFiles: () => AE.current.pullLobbyFiles(),
          setMessage: (FF, LF) => {
            JE({
              message: FF,
              type: LF
            })
          },
          onUnlinked: () => {
            uE(!1)
          },
          t: FF => AE.current.t(FF),
          canEditCode: () => AE.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: FF,
              lobbyName: LF
            } = pF.gameBridge.latest("connectedGame");
            return (0, iF.g)(FF, LF)
          }
        }));
        const wV = (0, EF.useCallback)((async FF => {
            const LF = rE.current;
            if (!LF) return !1;
            try {
              return await LF.writeLobbyFiles(FF)
            } catch (yF) {
              return console.error("World Code AI: couldn't write the change", yF), !1
            }
          }), []),
          aV = (0, EF.useCallback)((async FF => {
            var LF, yF;
            const EF = null === (LF = FF.find((FF => FF.path === wE.e))) || void 0 === LF ? void 0 : LF.text,
              VF = Ty.current;
            return void 0 !== EF && "codeBlock" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (!(null === (yF = CE.current) || void 0 === yF || !yF.call(CE, (0, gF.B)(VF), EF)) && (OF.current = EF, OL(EF), !0))
          }), []),
          RV = (0, EF.useCallback)((async () => {
            try {
              var FF, LF;
              const yF = await LV(qF.f);
              return !1 === yF.canSeeCode ? null : null !== (FF = yF.files) && void 0 !== FF ? FF : {
                [qF.f]: null !== (LF = yF.code) && void 0 !== LF ? LF : ""
              }
            } catch (yF) {
              return console.error("World Code AI: couldn't read World Code for a code block", yF), null
            }
          }), []),
          qV = (0, EF.useMemo)((() => ({
            [wE.e]: lL
          })), [lL]),
          gV = (0, EF.useCallback)(((FF, LF) => {
            VF.j.Hr("CodeEditorGoToLine", {
              path: wE.e,
              line: LF
            })
          }), []);
        (0, EF.useEffect)((() => {
          WL && hF && SL(BL)
        }), [WL, hF, BL]);
        const fV = (0, EF.useCallback)((() => {
            var FF, LF;
            oE();
            const yF = (0, bF.isTouchscreen)() ? "open World Code again" : `press ${null!==(FF=null===(LF=vF.x.OpenCodeEditor)||void 0===LF?void 0:LF[0])&&void 0!==FF?FF:"F8"}`,
              EF = lF ? `\ud83e\udd16 Try out your change, then ${yF} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            VF.j.Hr("chat", {
              content: [{
                str: EF,
                style: {
                  color: kF.u.cyanUiText
                }
              }]
            })
          }), [oE, lF]),
          tV = (0, EF.useCallback)((FF => {
            const LF = jF,
              yF = xF.current;
            lF || !LF || pF.gameBridge.lookup("codeBlockClickable", LF) ? (0, WE.j)(FF, {
              submit: () => {
                oE(), VF.j.Hr("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: kF.u.cyanUiText
                    }
                  }]
                }), !lF && LF && setTimeout((() => {
                  pF.gameBridge.send("clickCodeBlock", LF)
                }), 1e3)
              },
              reopen: () => {
                (0, Jy.p)() || (lF ? VF.j.Hr("EditLobbyCode", {
                  pos: LF
                }) : VF.j.Hr("EditCodeBlock", {
                  pos: LF,
                  canChangePos: yF
                }))
              }
            }) : fV()
          }), [oE, lF, jF, fV]),
          XV = (0, EF.useCallback)((() => {
            KL(!1)
          }), [KL]),
          kV = (0, EF.useRef)(kE);
        kV.current = kE;
        const PV = (0, EF.useCallback)((function(FF) {
            let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            VF.j.Hr("WorldCodeAiDraft", {
              text: FF,
              send: LF
            }), VF.j.Hr("EditLobbyCode", {
              pos: jF
            })
          }), [jF]),
          nV = (0, EF.useCallback)((FF => {
            FF.codeBlock && !lF && kV.current(), FF.codeBlock ? VF.j.Hr("EditCodeBlock", {
              pos: [...FF.pos],
              canChangePos: FF.canChangePos
            }) : VF.j.Hr("EditLobbyCode", {
              pos: jF
            })
          }), [jF, lF]);
        (0, UF.f)("WorldCodeAiDraft", (FF => {
          lF && (mL(FF), KL(!0))
        }));
        const IV = !!dL && !!Vy && ny.h.includes(Vy),
          DV = !!dL && !!uy && ny.c.includes(uy);
        (0, EF.useEffect)((() => {
          hF && WL && iL && !IV && QL(!1)
        }), [hF, WL, iL, IV]);
        const WV = (0, EF.useCallback)((() => {
            KL(!1), QL(!1)
          }), [KL]),
          {
            zr: KV,
            setWorld: cV,
            toggleWorld: mV
          } = function(FF) {
            let {
              showAi: LF,
              showDocs: yF,
              showChat: VF,
              showConsole: UF,
              hideOtherRightPanels: ZF
            } = FF;
            const [pF, uF] = (0, EF.useState)("hidden"), HF = (0, EF.useRef)(null), NF = (0, EF.useCallback)((() => {
              HF.current = null, uF((FF => "hidden" === FF ? FF : (0, kL.d)() ? "hidden" : "shown"))
            }), []);
            (0, EF.useEffect)((() => {
              (LF || yF) && NF()
            }), [LF, yF, NF]), (0, EF.useEffect)((() => {
              VF && NF()
            }), [VF, NF]), (0, EF.useEffect)((() => {
              UF && NF()
            }), [UF, NF]);
            const rF = "hidden" !== pF && (0, kL.d)();
            (0, EF.useLayoutEffect)((() => {
              if (rF) {
                const FF = document.activeElement;
                FF instanceof HTMLElement && FF.closest(".cm-content") && (HF.current = FF, FF.blur())
              } else {
                var FF;
                null === (FF = HF.current) || void 0 === FF || FF.focus(), HF.current = null
              }
            }), [rF]);
            const AF = (0, EF.useCallback)((() => {
              "hidden" === pF ? (uF("shown"), (0, kL.d)() && ZF()) : uF("hidden")
            }), [pF, ZF]);
            return {
              zr: pF,
              setWorld: uF,
              toggleWorld: AF
            }
          }({
            showAi: WL,
            showDocs: JL,
            showChat: ML,
            showConsole: vV.shown,
            hideOtherRightPanels: WV
          }),
          hV = (0, EF.useCallback)((() => {
            cV("hidden")
          }), [cV]),
          zV = (0, EF.useCallback)((() => {
            wL(!1)
          }), []),
          BV = WL && null !== xL && iL,
          oV = (0, EF.useCallback)((() => {
            mL(null)
          }), []),
          [sV, SV] = (0, EF.useState)(null);
        (0, UF.f)("WorldCodeAiSelection", (FF => {
          hF && (SV(FF), KL(!0), QL(!1))
        }));
        const lV = (0, EF.useCallback)((() => {
          SV(null)
        }), []);
        (0, EF.useEffect)((() => bE.h.subscribeErrors((FF => {
          let {
            text: LF
          } = FF;
          (lF || null !== YL.current) && (zL((FF => [...FF, LF].slice(-10))), oL((FF => FF + 1)), (0, WE.f)(LF))
        }))), [lF]), (0, EF.useEffect)((() => {
          if (!hF || !lF || !HE) return;
          let FF = !1;
          return (async (LF, yF) => {
            const EF = await (null === (LF = rE.current) || void 0 === LF ? void 0 : LF.tryRestoreHandle());
            !FF && EF && (uE(!0), null === (yF = rE.current) || void 0 === yF || yF.startWhenReady())
          })(), () => {
            FF = !0
          }
        }), [hF, lF, HE]), (0, EF.useEffect)((() => {
          var FF;
          hF || (null === (FF = rE.current) || void 0 === FF || FF.stopContinuousSync(), GE(!1), Ny.current && (Ny.current = !1, (0, HF.d)()))
        }), [hF, GE]);
        const OV = (0, EF.useCallback)((async () => {
            if (HE && rE.current) try {
              if (!await rE.current.linkFolder()) return;
              uE(!0), await rE.current.startWhenReady()
            } catch (FF) {
              console.error("[WorldCodeDirectorySync] Link failed", FF), JE({
                message: rV("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [HE, rV]),
          jV = (0, EF.useCallback)((async () => {
            rE.current && await rE.current.unlinkFolder()
          }), []),
          YV = (0, EF.useCallback)((() => {
            HE ? pE ? jV() : OV() : IF.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: sF.d
            })
          }), [HE, pE, OV, jV]),
          xV = {
            chat: ML && qL,
            console: vV.shown,
            worldView: "hidden" !== KV,
            docs: JL,
            ai: BV
          },
          TV = wy(PL.filter((FF => xV[FF]))),
          iV = FF => TV.includes(FF),
          dV = iV("worldView") && !(lF && null !== (0, cE.M)(nL)),
          FU = FF => xV[FF] && !iV(FF),
          LU = (FF, LF) => () => {
            FU(FF) ? jL(FF) : LF()
          },
          yU = IV && FU("docs") ? "docs" : DV && FU("ai") && "ai";
        (0, EF.useEffect)((() => {
          yU && jL(yU)
        }), [yU]);
        const EU = (0, WF.jsx)(ZE, {
            shown: KV,
            inView: dV,
            setShown: cV,
            canInsertCode: !!dL && !sy,
            unlock: lF ? zE : BE
          }),
          VU = (0, WF.jsx)(EF.Suspense, {
            fallback: (0, WF.jsx)("div", {
              className: "DocsPanel",
              children: (0, WF.jsx)(QF.c, {})
            }),
            children: (0, WF.jsx)(TE, {
              popOutDocs: uV,
              hideDocs: HV,
              tutorialEnabled: !!dL
            })
          }),
          UU = BV && (0, WF.jsx)(EF.Suspense, {
            fallback: (0, WF.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, WF.jsx)(QF.c, {})
            }),
            children: (0, WF.jsx)(iE, {
              target: xL,
              chatKey: `${Qy.gameNameWithVariation}/${Qy.lobbyName}/aiHelper`,
              historyKey: `${Qy.gameNameWithVariation}/${Qy.lobbyName}/${xL.key}`,
              schematicId: ty,
              files: xL.codeBlock ? qV : gy,
              activePath: xL.codeBlock ? wE.e : By,
              canEdit: !!dL && (xL.codeBlock ? !!xF.current : !sy),
              isLoaded: null !== Ry,
              errors: hL,
              errorCount: BL,
              applyFiles: xL.codeBlock ? aV : wV,
              submit: fV,
              testRun: tV,
              close: XV,
              goToLine: xL.codeBlock ? gV : JV,
              openWorldCode: xL.codeBlock ? PV : void 0,
              readWorldCode: xL.codeBlock ? RV : void 0,
              viewChunk: dE,
              viewGameState: FV,
              openTarget: dL ? nV : void 0,
              draft: cL,
              onDraftUsed: oV,
              selection: sV,
              onSelectionUsed: lV
            }, xL.key)
          }),
          ZU = lF && "hidden" !== KV,
          pU = {
            CodeEditorLight: NL,
            WorldShown: dV,
            WorldTouchControl: "touchControls" === XL
          },
          uU = (0, WF.jsxs)(WF.Fragment, {
            children: [(0, WF.jsx)(ky.e, {
              tooltipInner: rV(Fy ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: Fy ? void 0 : 0,
              hideTooltip: "exportButton" === Ly,
              children: (0, WF.jsx)(Py.i, {
                tutorial: "welcome",
                step: "exportButton",
                text: rV("codeEditor:tutorialExport"),
                enabled: !!dL,
                children: (0, WF.jsx)(eF.i, {
                  className: "CodeEditorButton",
                  disabled: !Fy,
                  onClick: () => {
                    sE()
                  },
                  padDestructive: !0,
                  children: rV("codeEditor:exportWorld")
                })
              })
            }), Fy && Date.now() < Date.UTC(2027, 0, 1) && (0, WF.jsx)(my, {
              onExport: sE
            }), (0, WF.jsx)(XE, {
              zr: KV,
              setWorld: cV,
              toggleWorld: mV,
              aiShown: BV,
              closeAi: XV
            })]
          }),
          HU = dL && (0, WF.jsx)(ky.e, {
            tooltipInner: rV("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === Ly,
            children: (0, WF.jsx)(Py.i, {
              tutorial: "welcome",
              step: "helpButton",
              text: rV("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, WF.jsx)(eF.d, {
                className: "CodeEditorHelpButton",
                ariaLabel: rV("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, ny.d)("helpButton"), IF.NotificationProvider.showCustomPopup({
                    body: FF => (0, WF.jsx)(Iy, {
                      close: FF
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: sF.d
                  })
                },
                children: (0, WF.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, WF.jsx)(PF.b, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          NU = (0, WF.jsxs)(WF.Fragment, {
            children: [(0, WF.jsx)(Py.c, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: rV("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!dL && !lF
            }), (0, WF.jsx)(Py.c, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, WF.jsxs)(WF.Fragment, {
                children: [(0, WF.jsx)("p", {
                  children: rV("codeEditor:tutorialWorldCodeWelcome")
                }), (0, WF.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, WF.jsx)("li", {
                    children: rV("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, WF.jsx)("li", {
                    children: rV("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, WF.jsx)("li", {
                    children: rV("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!dL && lF
            }), (0, WF.jsx)(KF, {
              peers: null !== (LF = null === Ry || void 0 === Ry ? void 0 : Ry.peers) && void 0 !== LF ? LF : []
            }), (0, WF.jsxs)("div", {
              className: wF()("CodeEditorMainArea", {
                WorldCovers: dV && "expanded" === KV,
                WorldCoversWhenNarrow: dV && "shown" === KV
              }),
              children: [(0, WF.jsxs)(ay, {
                panels: {
                  chat: xV.chat && {
                    content: (0, WF.jsx)(Sy, {
                      inputRef: aL
                    }),
                    close: zV
                  },
                  console: xV.console && {
                    content: vV.render(),
                    close: vV.close
                  },
                  worldView: xV.worldView && {
                    content: EU,
                    close: hV
                  },
                  docs: xV.docs && {
                    content: VU,
                    close: IV ? void 0 : HV
                  },
                  ai: xV.ai && {
                    content: UU,
                    close: DV ? void 0 : XV
                  }
                },
                worldExpanded: "expanded" === KV,
                children: [lF && (0, WF.jsx)(SF, {
                  schematics: Ky.assets,
                  onManageSchematic: FF => {
                    dL && IF.NotificationProvider.showCustomPopup({
                      body: LF => (0, WF.jsx)(GL, {
                        initialPath: FF,
                        onChanged: zy,
                        onClose: LF
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: sF.d
                    })
                  },
                  files: gy,
                  activePath: By,
                  canEdit: !!dL,
                  directoryLinked: pE,
                  pluginNames: null !== MV && void 0 !== MV ? MV : VV,
                  activePluginName: sy,
                  activePluginFile: jy,
                  onSelect: RE,
                  onSelectPlugin: qE,
                  onToggleDirectorySync: YV,
                  onCreate: FF => {
                    VE.current = FF, pF.gameBridge.send("sendCodeCollab", {
                      sL: gF.e.CreateFile,
                      lL: (0, gF.B)({
                        kind: "lobby",
                        path: iy.current
                      }),
                      Lr: FF
                    })
                  },
                  onRename: (FF, LF) => {
                    iy.current === FF && (UE.current = {
                      fromPath: FF,
                      toPath: LF
                    }, oy(LF)), pF.gameBridge.send("sendCodeCollab", {
                      sL: gF.e.RenameFile,
                      lL: (0, gF.B)({
                        kind: "lobby",
                        path: iy.current
                      }),
                      Lr: FF,
                      yr: LF
                    })
                  },
                  onRenameFolder: (FF, LF) => {
                    const [yF] = (0, fF.n)([iy.current], FF, LF);
                    yF && (UE.current = {
                      fromPath: yF[0],
                      toPath: yF[1]
                    }, oy(yF[1])), pF.gameBridge.send("sendCodeCollab", {
                      sL: gF.e.RenameFolder,
                      lL: (0, gF.B)({
                        kind: "lobby",
                        path: iy.current
                      }),
                      Lr: FF,
                      yr: LF
                    })
                  },
                  onDelete: aE
                }), (0, WF.jsx)(EF.Suspense, {
                  fallback: (0, WF.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, WF.jsx)(QF.c, {})
                  }),
                  children: (0, WF.jsx)(xE, {
                    isLobbyCode: lF,
                    code: Ry ? Ry.doc : OF.current,
                    files: lF ? gy : void 0,
                    activePath: lF ? By : void 0,
                    pluginName: sy,
                    pluginFile: jy,
                    pluginSource: sy && jy ? null === (yF = mF.e[sy]) || void 0 === yF ? void 0 : yF.files[jy] : void 0,
                    onChange: pV,
                    canEditCode: dL,
                    setTemporaryMessage: JE,
                    onEscape: SE,
                    showTooltips: UL,
                    lightMode: NL,
                    collabState: Ry,
                    setActiveDocReplacer: QV,
                    showAiHints: iL && AL,
                    canAiChangeCode: bV,
                    consoleStore: GV,
                    onRemoteDocChange: FF => {
                      var LF;
                      (OF.current = FF, lF) ? (fy((LF => ({
                        ...LF,
                        [iy.current]: FF
                      }))), null === (LF = rE.current) || void 0 === LF || LF.onDocTextChanged(iy.current, FF)) : OL(FF)
                    }
                  })
                })]
              }), (0, WF.jsx)("div", {
                className: wF()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !VL.message,
                  CodeEditorMessageSuccess: "success" === VL.type
                }),
                children: VL.message && (0, WF.jsx)(CF.d, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: VL.message
                })
              })]
            }), !lF && dL && xF.current && (0, WF.jsx)(bL, {
              length: lL.length
            }), lF && dL && !sy && (0, WF.jsx)(bL, {
              length: null !== (MF = null === (DF = gy[By]) || void 0 === DF ? void 0 : DF.length) && void 0 !== MF ? MF : 0,
              worldCodeOtherFilesLength: (0, fF.q)(gy, By)
            }), (null === FE || void 0 === FE ? void 0 : FE.fallback) && (0, WF.jsx)(vL, {
              fallback: FE.fallback,
              onGoToLine: JV
            }), (0, WF.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, WF.jsx)(ky.e, {
                tooltipInner: rV(NL ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, WF.jsx)(eF.d, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: rV(NL ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    rL(!NL)
                  },
                  children: (0, WF.jsx)(PF.b, {
                    name: NL ? "moon" : "sun-bright"
                  })
                })
              }), (0, WF.jsx)(ky.e, {
                tooltipInner: rV(ZU ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, WF.jsx)(eF.i, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    oE(ZU), ZU && jL("worldView")
                  },
                  padDefaultFocus: !0,
                  children: rV("codeEditor:submitCode")
                })
              }), (0, WF.jsxs)(nE, {
                forceOpen: Uy,
                children: [(0, WF.jsx)(Py.i, {
                  tutorial: Ey,
                  step: JL ? "hideDocsButton" : "docsButton",
                  text: rV(JL ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!dL,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: JL && "welcome" === Ey ? HV : void 0,
                  children: (0, WF.jsx)(IE, {
                    id: "docs",
                    shown: iV("docs"),
                    toggle: LU("docs", (() => {
                      (0, ny.d)(JL ? "hideDocsButton" : "docsButton"), QL(!JL), KL(!1)
                    }))
                  })
                }), qL && (0, WF.jsx)(IE, {
                  id: "chat",
                  shown: iV("chat"),
                  toggle: LU("chat", (() => {
                    RL.current = !ML, wL(!ML)
                  }))
                }), GV && (0, WF.jsx)(IE, {
                  id: "console",
                  shown: iV("console"),
                  toggle: LU("console", vV.toggle)
                }), (0, WF.jsx)(IE, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: dV,
                  toggle: LU("worldView", mV)
                })]
              }), iL && (0, WF.jsx)(Py.i, {
                tutorial: py,
                step: WL ? "hideAiHelperButton" : "aiHelperButton",
                text: rV(WL ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === py ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!dL,
                placement: "top",
                waitForClick: !0,
                onPrevious: WL && "welcome" === py ? NV : void 0,
                children: (0, WF.jsx)(CV, {
                  className: "CodeEditorButton",
                  onClick: LU("ai", (() => {
                    (0, ny.d)(WL ? "hideAiHelperButton" : "aiHelperButton"), KL(!WL), QL(!1)
                  })),
                  children: WL && !FU("ai") ? "Hide AI Helper" : AV ? "Fix error with AI" : "AI Helper"
                })
              }), (0, WF.jsx)(ky.e, {
                tooltipInner: rV("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, WF.jsx)(eF.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    VF.j.Hr("FormatCode")
                  },
                  children: rV("codeEditor:formatCode")
                })
              }), (0, WF.jsx)(ky.e, {
                tooltipInner: rV("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, WF.jsx)(eF.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(OF.current).then((() => {
                      JE({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      JE({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: rV("codeEditor:copyCode")
                })
              }), (0, WF.jsx)(ky.e, {
                tooltipInner: rV(UL ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, WF.jsx)(eF.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    pL(!UL)
                  },
                  children: rV(UL ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !lF && (0, WF.jsx)(ky.e, {
                tooltipInner: rV("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === Ly,
                children: (0, WF.jsx)(Py.i, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: rV("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!dL,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, WF.jsx)(eF.v, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === Ly && ((0, ny.d)("worldCodeButton"), Hy.current = !0), VF.j.Hr("EditLobbyCode", {
                        pos: jF
                      })
                    },
                    children: rV("codeEditor:worldCode")
                  })
                })
              }), (lF || LE || iL) && (0, WF.jsx)(ky.e, {
                tooltipInner: rV("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, WF.jsx)(eF.d, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    ey(!0)
                  },
                  children: (0, WF.jsx)(PF.b, {
                    name: "ellipsis"
                  })
                })
              })]
            }), Gy && (0, WF.jsx)(nF.e, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                ey(!1)
              },
              body: (0, WF.jsx)(Xy, {
                engine: LE,
                onSetEngine: ZV,
                aiHints: iL ? {
                  shown: AL,
                  setShown: CL
                } : null,
                isWorldCode: lF,
                variation: My ? {
                  name: Ay,
                  setName: Cy,
                  reload: jE
                } : null
              })
            })]
          });
        return lF ? hF && (0, WF.jsxs)(mE.c, {
          className: wF()("CodeEditorBg", pU),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, WF.jsx)(hE.e, {
            children: (0, WF.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [uU, HU]
            })
          }), NU]
        }) : (0, WF.jsxs)(JF.c, {
          className: wF()("CodeEditorBg", pU),
          close: kE,
          escDoesExit: !1,
          show: hF,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, WF.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, WF.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, WF.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: uU
            }), (0, WF.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [HU, (0, WF.jsx)(ky.e, {
                tooltipInner: rV("codeEditor:closeTooltip"),
                children: (0, WF.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    kE()
                  },
                  children: (0, WF.jsx)(eF.h, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), NU]
        })
      }))
  },
  42683: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF,
      d: () => NF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(1936),
      pF = yF(1343);
    const uF = 200,
      HF = 160;

    function NF() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function rF(FF) {
      let {
        side: LF,
        defaultSize: yF,
        covers: VF,
        onClose: NF,
        className: rF,
        children: AF
      } = FF;
      const CF = (0, EF.useRef)(null),
        [JF, GF] = (0, EF.useState)(null),
        [eF, bF] = (0, EF.useState)(yF);
      eF !== yF && (bF(yF), GF(null));
      const vF = (0, EF.useRef)(null),
        QF = "top" === LF || "bottom" === LF,
        MF = FF => QF ? FF.clientY : FF.clientX,
        wF = () => {
          vF.current = null
        };
      return (0, pF.jsxs)("div", {
        ref: CF,
        className: UF()("ResizableSidePanel", LF && `ResizableSidePanel-${LF}`, rF, {
          Covers: "always" === VF,
          CoversWhenNarrow: "narrow" === VF,
          Dragged: null !== JF
        }),
        style: {
          [QF ? "height" : "width"]: null !== JF && void 0 !== JF ? JF : yF
        },
        children: [AF, LF && (0, pF.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": QF ? "horizontal" : "vertical",
          onPointerDown: FF => {
            if (0 !== FF.button) return;
            FF.preventDefault();
            const LF = CF.current,
              yF = Array.from(LF.parentElement.children).reduce(((FF, yF) => {
                const EF = getComputedStyle(yF);
                if (yF === LF || "0" === EF.flexGrow) return FF;
                const VF = QF ? EF.minHeight : EF.minWidth,
                  UF = parseFloat(VF);
                "auto" === VF || VF.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${VF} isn't a length, so it may be squeezed`);
                const ZF = Math.max(HF, UF || 0);
                return FF + Math.max(0, (FF => QF ? FF.clientHeight : FF.clientWidth)(yF) - ZF)
              }), 0),
              EF = QF ? LF.offsetHeight : LF.offsetWidth,
              VF = Math.min(uF, EF),
              UF = Math.max(VF, EF + yF);
            vF.current = {
              start: MF(FF),
              startSize: EF,
              minSize: VF,
              maxSize: UF
            }, FF.currentTarget.setPointerCapture(FF.pointerId)
          },
          onPointerMove: FF => {
            const yF = vF.current;
            if (!yF) return;
            const EF = "right" === LF || "bottom" === LF ? yF.start - MF(FF) : MF(FF) - yF.start;
            GF(Math.min(yF.maxSize, Math.max(yF.minSize, yF.startSize + EF)))
          },
          onPointerUp: wF,
          onPointerCancel: wF,
          onLostPointerCapture: wF
        }), NF && (0, pF.jsx)(ZF.h, {
          className: "ResizableSidePanelClose",
          onClick: NF
        })]
      })
    }
  },
  42693: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    var EF = yF(42588);

    function VF(FF, LF) {
      var yF;
      const EF = UF(FF, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        VF = null === (yF = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(EF)) || void 0 === yF ? void 0 : yF[1],
        ZF = VF && void 0 !== LF ? function(FF, LF) {
          const yF = LF.replace(/[$.]/g, "\\$&"),
            EF = new RegExp(`(^|[^\\w$.])${yF}\\s*\\(`),
            VF = FF.split("\n").flatMap(((FF, LF) => EF.test(FF) ? [LF + 1] : []));
          return 1 === VF.length ? VF[0] : void 0
        }(LF, VF) : void 0;
      return ZF ? {
        text: UF(FF, !1),
        line: ZF
      } : {
        text: EF
      }
    }

    function UF(FF, LF) {
      const yF = FF.replace(EF.l, ""),
        [VF, ...UF] = yF.split("\n"),
        {
          when: ZF,
          rest: pF
        } = function(FF) {
          const LF = /^Error in world code init:\s*/.exec(FF);
          if (LF) return {
            when: "when your world started",
            rest: FF.slice(LF[0].length)
          };
          const yF = /^World code (?:error|could not start):\s*/.exec(FF);
          if (yF) return {
            when: "",
            rest: FF.slice(yF[0].length)
          };
          const EF = /^World code (\w+):\s*/.exec(FF);
          return EF ? {
            when: `in ${EF[1]}`,
            rest: FF.slice(EF[0].length)
          } : {
            when: "",
            rest: FF
          }
        }(VF.trim()),
        uF = ZF && LF ? ` ${ZF}` : "",
        HF = /(?:ApiError:\s*)?(\w+) didn't work/.exec(pF);
      if (HF) {
        var NF, rF, AF, CF, JF;
        const FF = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (NF = null === (rF = UF[0]) || void 0 === rF ? void 0 : rF.trim()) && void 0 !== NF ? NF : ""),
          LF = null === (AF = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (CF = null === (JF = UF[1]) || void 0 === JF ? void 0 : JF.trim()) && void 0 !== CF ? CF : "")) || void 0 === AF ? void 0 : AF[1],
          yF = LF ? function(FF) {
            const LF = FF.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(LF) || !/^[a-z]/i.test(LF) ? LF : `${/^[aeiou]/i.test(LF)?"an":"a"} ${LF}`
          }(LF) : void 0;
        return yF && null !== FF && void 0 !== FF && FF[3] ? `api.${HF[1]} needs ${yF}, but it got ${FF[3]}${uF}.` : FF ? `api.${HF[1]} couldn't use its ${GF=Number(FF[1]),1===GF?"first":2===GF?"second":3===GF?"third":4===GF?"fourth":`#${GF}`} argument${uF}.${yF?` It needs ${yF}.`:""}` : `api.${HF[1]} didn't work${uF}.`
      }
      var GF;
      const eF = /TypeError:\s*(?:(.+?) is )?not a function/.exec(pF);
      if (eF) return eF[1] ? `${eF[1]} isn't a function${uF}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${uF}. Check each name it calls is spelt exactly right.`;
      const bF = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(pF);
      if (bF) return `${bF[1]} isn't defined${uF}. Check the spelling, or create it before using it.`;
      const vF = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(pF);
      if (vF) {
        var QF;
        const FF = null !== (QF = vF[1]) && void 0 !== QF ? QF : vF[3];
        return `Your code tried to read${FF?` .${FF}`:" something"} from ${vF[2]}${uF}: a value it expected wasn't there.`
      }
      const MF = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(pF);
      if (MF) {
        var wF;
        const FF = null !== (wF = MF[1]) && void 0 !== wF ? wF : MF[3];
        return `Your code tried to set ${FF?`.${FF}`:"something"} on ${MF[2]}${uF}: a value it expected wasn't there.`
      }
      const aF = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(pF);
      if (aF) {
        const [, FF, LF, yF] = aF, {
          thing: EF,
          kind: VF
        } = function(FF, LF) {
          return "string" === FF ? {
            thing: `the text "${LF}"`,
            kind: "text"
          } : "boolean" === FF ? {
            thing: `the value ${LF}`,
            kind: "true or false"
          } : {
            thing: `the number ${LF}`,
            kind: "a number"
          }
        }(LF, yF);
        return `Your code tried to give ${EF} a .${FF}${uF}, but ${VF} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(pF) ? `A function kept calling itself and never stopped${uF}.` : `Your code hit an error${uF}: ${pF.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42645: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      f: () => pF,
      g: () => ZF
    });
    var EF = yF(42653),
      VF = yF(42662),
      UF = yF(1343);
    const ZF = new EF.c("aiHelperMistralSafetyCheck"),
      pF = new VF.e((() => {
        ZF.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: FF
          } = await yF.e(192).then((() => yF(10215)));
          return (0, UF.jsx)(FF, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            ZF.set(!1)
          }
        }
      });
    async function uF() {
      return null !== await ZF.refresh() ? ZF.get() : null === ZF.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await pF.ask(), ZF.get())
    }
  },
  42662: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF
    });
    var EF = yF(42610);
    class VF {
      constructor(FF, LF) {
        this.accept = FF, this.popup = LF, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var FF, LF;
          const [{
            NotificationProvider: UF
          }, ZF] = await Promise.all([Promise.resolve().then((() => yF(1789))), this.popup.notice()]), pF = UF.showPromptPopup({
            title: this.popup.title,
            subtitle: ZF,
            confirmText: this.popup.confirmText,
            cancelText: null !== (FF = null === (LF = this.popup.optOut) || void 0 === LF ? void 0 : LF.cancelText) && void 0 !== FF ? FF : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: EF.d
          });
          this.closePopup = pF.tearDownNotification;
          const uF = await pF.getResult();
          if (!0 === uF) this.accept();
          else if (!1 === uF) {
            var VF;
            null === (VF = this.popup.optOut) || void 0 === VF || VF.decline()
          }
          return !0 === uF
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42728: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => EF
    });
    const EF = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function VF(FF, LF, yF) {
      return {
        key: FF,
        label: `Code block at ${LF.join(", ")}`,
        codeBlock: !0,
        pos: LF,
        canChangePos: yF
      }
    }
  },
  42723: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF,
      i: () => UF,
      m: () => ZF,
      o: () => VF
    });
    const EF = "code block",
      VF = "World Code/";

    function UF(FF) {
      return FF.trim().toLowerCase().startsWith(VF.toLowerCase())
    }

    function ZF(FF) {
      return FF.trim().slice(VF.length).replace(/^\.?\//, "")
    }
  },
  42653: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      e: () => NF
    });
    var EF = yF(70),
      VF = yF(22),
      UF = yF(36);
    let ZF = null;
    async function pF() {
      var FF, LF;
      return ZF ??= Promise.resolve().then((() => yF(1379))).then((FF => FF.userContextManager)), null !== (FF = null === (LF = (await ZF).peekCurrentUserContextOwner()) || void 0 === LF ? void 0 : LF.whamm) && void 0 !== FF ? FF : null
    }
    class uF {
      constructor(FF) {
        this.storageKey = FF, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = FF => (this.listen(), this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        })
      }
      get() {
        var FF, LF;
        return null === this.player ? null : null !== (FF = null !== (LF = this.unsaved.get(this.player)) && void 0 !== LF ? LF : this.readAnswers()[this.player]) && void 0 !== FF ? FF : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const FF = this.accountChanges,
          LF = await pF().catch((FF => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, FF), null)));
        return null !== LF && LF !== this.player && FF === this.accountChanges && (this.player = LF, this.notify()), this.get()
      }
      set(FF) {
        null !== this.player ? (UF.g.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: FF
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, FF), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const FF = UF.g.getItem(this.storageKey);
        return null !== FF && "object" === typeof FF ? FF : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), VF.j.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    }

    function HF(FF) {
      return {
        answer: FF.get(),
        hasPlayer: null !== FF.getPlayer()
      }
    }

    function NF(FF) {
      const [LF, yF] = (0, EF.useState)((() => HF(FF)));
      return (0, EF.useEffect)((() => {
        const LF = FF.subscribe((() => {
          yF(HF(FF))
        }));
        return FF.refresh(), LF
      }), [FF]), LF
    }
  },
  42671: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      g: () => HF,
      h: () => NF,
      l: () => JF,
      p: () => rF,
      q: () => uF,
      t: () => AF,
      x: () => CF,
      z: () => GF
    });
    var EF = yF(70),
      VF = yF(36),
      UF = yF(104);
    class ZF {
      constructor(FF, LF, yF) {
        let EF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = FF, this.defaultValue = LF, this.parse = yF, this.canChange = EF, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var FF;
          null === this.value && (this.value = null !== (FF = this.parse(VF.g.getItem(this.storageKey))) && void 0 !== FF ? FF : this.defaultValue);
          return this.value
        }, this.set = FF => {
          this.value = FF, VF.g.setItem(this.storageKey, FF);
          for (const LF of this.listeners) LF(FF)
        }
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function pF(FF) {
      return "boolean" === typeof FF ? FF : null
    }
    const uF = new ZF("codeEditorLightMode", !1, pF),
      HF = new ZF("codeEditorAiHints", !0, pF),
      NF = new ZF("codeEditorAiKeySafetyCheck", !0, pF, UF.featureFlags.isOwnTopLevelSite),
      rF = new ZF("codeEditorErrorNotes", !0, pF),
      AF = new ZF("codeEditorLogNotes", !1, pF),
      CF = new ZF("codeEditorWhatRan", !1, pF),
      JF = new ZF("codeEditorConsoleShown", !0, pF);

    function GF(FF) {
      const [LF, yF] = (0, EF.useState)(FF.get);
      return (0, EF.useEffect)((() => {
        const LF = FF.subscribe(yF);
        return yF(FF.get()), LF
      }), [FF]), [LF, FF.set]
    }
  },
  42610: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF
    });
    const EF = "CodeEditorPopup"
  },
  42676: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF,
      i: () => uF
    });
    var EF = yF(1789),
      VF = yF(42645),
      UF = yF(42671),
      ZF = yF(42610);

    function pF(FF, LF, yF) {
      FF ? yF(!0) : EF.NotificationProvider.showPromptPopup({
        title: LF,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: ZF.d
      }).getResult().then((FF => {
        !0 === FF && yF(!1)
      }))
    }

    function uF(FF) {
      pF(FF, "aiHelperSafetyCheck:offWarning", (FF => {
        VF.g.set(FF)
      }))
    }

    function HF(FF) {
      pF(FF, "codeEditorAiKeySafetyCheck:offWarning", UF.h.set)
    }
  },
  42700: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      f: () => UF,
      h: () => ZF
    });
    var EF = yF(42588);

    function VF(FF, LF) {
      return "errors" === LF ? (0, EF.n)(FF.kind) : "logs" !== LF || ("log" === FF.kind || "result" === FF.kind)
    }

    function UF(FF) {
      return "pending" === FF.verdict
    }

    function ZF(FF) {
      return FF.findLast((FF => !UF(FF)))
    }
  },
  42712: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF
    });
    var EF = yF(42588);

    function VF(FF) {
      var LF;
      let {
        kind: yF,
        text: EF,
        callback: VF,
        codeBlock: UF,
        location: ZF
      } = FF;
      return JSON.stringify([yF, null !== VF && void 0 !== VF ? VF : null, null !== UF && void 0 !== UF ? UF : null, ZF ? [ZF.path, ZF.line, null !== (LF = ZF.column) && void 0 !== LF ? LF : null] : null, EF])
    }
    class UF {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(FF, LF, yF, UF, ZF, pF) {
        var uF, HF;
        const NF = function(FF, LF) {
            return "log" === FF ? LF.replace(/^Log: /, "") : "error" === FF ? LF.replace(EF.l, "") : LF
          }(yF.kind, UF),
          rF = null !== (uF = yF.repeats) && void 0 !== uF ? uF : 1,
          AF = null === (HF = yF.codeBlock) || void 0 === HF ? void 0 : HF.pos,
          CF = VF({
            kind: yF.kind,
            text: NF,
            callback: yF.callback,
            codeBlock: AF,
            location: yF.location
          }),
          JF = this.outputRunEntryIds.get(CF),
          GF = void 0 === JF ? -1 : FF.findIndex((FF => FF.id === JF));
        if (-1 !== GF) {
          const yF = {
            ...FF[GF],
            count: FF[GF].count + rF,
            lastAt: pF
          };
          return {
            entries: [...FF.slice(0, GF), yF, ...FF.slice(GF + 1)],
            runs: LF
          }
        }
        const eF = {
          id: this.nextEntryId++,
          kind: yF.kind,
          text: NF,
          ...void 0 !== yF.callback ? {
            callback: yF.callback
          } : {},
          ...AF ? {
            codeBlock: AF
          } : {},
          ...yF.location ? {
            location: yF.location
          } : {},
          count: rF,
          lastAt: pF,
          runId: ZF
        };
        if (this.outputRunEntryIds.set(CF, eF.id), FF.length < 500) return {
          entries: [...FF, eF],
          runs: LF
        };
        const bF = [...FF, eF],
          vF = bF.findIndex((FF => {
            let {
              kind: LF
            } = FF;
            return !(0, EF.n)(LF)
          })),
          QF = -1 === vF ? 0 : vF,
          MF = bF[QF],
          wF = [...bF.slice(0, QF), ...bF.slice(QF + 1)],
          aF = VF(MF);
        return this.outputRunEntryIds.get(aF) === MF.id && this.outputRunEntryIds.delete(aF), {
          entries: wF,
          runs: LF.filter((FF => FF.id >= wF[0].runId))
        }
      }
    }
  },
  42708: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF,
      h: () => NF
    });
    var EF = yF(42588),
      VF = yF(5628),
      UF = yF(42255),
      ZF = yF(42712),
      pF = yF(42700),
      uF = yF(42717);
    const HF = 2e4;
    const NF = new class {
      constructor(FF) {
        this.deps = FF, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new ZF.c, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = FF => (this.listeners.add(FF), this.listen(), () => {
          this.listeners.delete(FF), this.stopIfUnheard()
        }), this.subscribeErrors = FF => (this.errorListeners.add(FF), this.listen(), () => {
          this.errorListeners.delete(FF), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), HF)
      }
      clear() {
        var FF, LF;
        this.entryMerger.forgetRepeats();
        const yF = null !== (FF = null === (LF = (0, pF.h)(this.state.runs)) || void 0 === LF ? void 0 : LF.id) && void 0 !== FF ? FF : 0,
          EF = this.state.runs.filter((FF => FF.id >= yF));
        this.setState({
          ...this.state,
          entries: [],
          runs: EF
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((FF => {
          this.addLine(FF)
        })), this.deps.source.subscribeActivity((FF => {
          this.addActivity(FF)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const FF of this.stopListening) FF();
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
      withoutEmptyRuns(FF) {
        const LF = (0, pF.h)(this.state.runs),
          yF = new Set(this.state.entries.map((FF => FF.runId)));
        return FF.filter((FF => (0, pF.f)(FF) || FF === LF || yF.has(FF.id)))
      }
      addRun(FF, LF) {
        this.armLeave();
        const yF = "pending" === FF,
          EF = this.withoutEmptyRuns(this.state.runs),
          VF = EF.findIndex(pF.f),
          UF = yF || -1 === VF ? EF.length : VF,
          ZF = UF === EF.length ? this.nextRunId : EF[UF].id;
        this.nextRunId++;
        const uF = {
            id: ZF,
            startedAt: this.deps.now(),
            verdict: FF,
            callbacks: [],
            mine: LF
          },
          HF = EF.slice(UF).map((FF => ({
            ...FF,
            id: FF.id + 1
          }))),
          NF = [...EF.slice(0, UF), uF, ...HF];
        return yF ? this.setState({
          ...this.state,
          runs: NF
        }) : this.beginOutputRun(NF, FF), ZF
      }
      beginOutputRun(FF, LF) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: FF,
          activity: "notStarted" === LF ? this.state.activity : null
        })
      }
      updateRun(FF, LF) {
        const yF = this.state.runs.map((yF => yF.id === FF ? {
          ...yF,
          ...LF
        } : yF));
        this.setState({
          ...this.state,
          runs: yF
        })
      }
      answerRun(FF) {
        var LF, yF, EF;
        const VF = this.state.runs.at(-1),
          UF = (null === VF || void 0 === VF ? void 0 : VF.id) === this.lateRunId && "unchanged" === VF.verdict && this.deps.now() - VF.startedAt < 6e4,
          ZF = null !== (LF = this.state.runs.findLast(pF.f)) && void 0 !== LF ? LF : UF ? VF : void 0;
        if (!ZF) return null;
        this.lateRunId = null;
        const uF = null !== (yF = null === (EF = (0, pF.h)(this.state.runs)) || void 0 === EF ? void 0 : EF.callbacks) && void 0 !== yF ? yF : [];
        return this.beginOutputRun(this.state.runs.map((LF => LF === ZF ? {
          ...LF,
          verdict: FF,
          callbacks: []
        } : (0, pF.f)(LF) ? {
          ...LF,
          verdict: "unchanged",
          callbacks: uF
        } : LF)), FF), ZF.id
      }
      settleUnansweredRuns() {
        var FF, LF;
        const yF = this.deps.now(),
          EF = this.state.runs.filter((FF => (0, pF.f)(FF) && yF - FF.startedAt >= HF));
        if (0 === EF.length) {
          const FF = this.state.runs.find(pF.f);
          return void(FF && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), FF.startedAt + HF - yF))
        }
        const VF = null !== (FF = null === (LF = (0, pF.h)(this.state.runs)) || void 0 === LF ? void 0 : LF.callbacks) && void 0 !== FF ? FF : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = EF[EF.length - 1].id;
        const UF = this.state.runs.map((FF => EF.includes(FF) ? {
          ...FF,
          verdict: "unchanged",
          callbacks: VF
        } : FF));
        this.setState({
          ...this.state,
          runs: UF
        })
      }
      followLoad(FF, LF) {
        var yF;
        const EF = this.outputLoad;
        if (null !== EF && FF <= EF.load && (null !== EF.runId || !LF)) return this.outputLoad = {
          ...EF,
          started: EF.started || LF
        }, this.outputLoad;
        const VF = null === EF && !LF && !this.state.runs.some(pF.f) ? null : null !== (yF = this.answerRun("running")) && void 0 !== yF ? yF : this.addRun("running", !1);
        return this.outputLoad = {
          load: FF,
          runId: VF,
          started: LF
        }, this.outputLoad
      }
      addLine(FF) {
        var LF;
        let {
          content: yF,
          worldCodeOutput: UF
        } = FF;
        if (!UF) return;
        this.armLeave();
        const ZF = void 0 === UF.load ? null : this.followLoad(UF.load, "started" === UF.kind);
        if ("started" === UF.kind) {
          var uF;
          if (ZF && null !== ZF.runId) this.updateRun(ZF.runId, {
            verdict: "running",
            callbacks: null !== (uF = UF.callbacks) && void 0 !== uF ? uF : [],
            mine: !0 === UF.submittedByYou
          });
          return
        }
        const HF = "notStarted" === UF.kind || "error" === UF.kind && UF.callback === EF.i;
        ZF && null !== ZF.runId && HF && !ZF.started ? this.updateRun(ZF.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== UF.kind || null !== (null === ZF || void 0 === ZF ? void 0 : ZF.runId) && (ZF || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const NF = (0, VF.e)(yF),
          rF = (0, pF.h)(this.state.runs),
          AF = null !== (LF = null === rF || void 0 === rF ? void 0 : rF.id) && void 0 !== LF ? LF : 0,
          CF = (0, EF.n)(UF.kind),
          {
            entries: JF,
            runs: GF
          } = this.entryMerger.add(this.state.entries, this.state.runs, UF, NF, AF, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: JF,
            runs: GF
          }), CF) {
          var eF;
          const FF = {
            text: NF,
            runId: AF,
            mine: null !== (eF = null === rF || void 0 === rF ? void 0 : rF.mine) && void 0 !== eF && eF
          };
          for (const LF of this.errorListeners) LF(FF)
        }
      }
      addActivity(FF) {
        let {
          load: LF,
          windowMs: yF,
          callbacks: EF
        } = FF;
        if (this.armLeave(), this.followLoad(LF, !1).load !== LF) return;
        const VF = this.deps.now(),
          UF = {
            windowMs: yF,
            callbacks: EF.map((FF => {
              let {
                callback: LF,
                runs: yF,
                recentRuns: EF,
                errors: UF,
                ms: ZF,
                lastRanMsAgo: pF
              } = FF;
              return {
                callback: LF,
                runs: yF,
                recentRuns: EF,
                errors: UF,
                ms: ZF,
                lastRanAt: null === pF ? null : VF - pF
              }
            })).sort(((FF, LF) => FF.callback.localeCompare(LF.callback)))
          };
        this.setState({
          ...this.state,
          activity: UF
        })
      }
      setState(FF) {
        this.state = FF;
        for (const LF of this.listeners) LF()
      }
    }({
      source: new uF.c,
      onNextLeave: UF.b,
      now: Date.now,
      setTimeout: (FF, LF) => {
        window.setTimeout(FF, LF)
      }
    })
  },
  42717: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    var EF = yF(22);
    class VF {
      subscribeChat(FF) {
        return (0, EF.l)("chat", FF)
      }
      subscribeActivity(FF) {
        return (0, EF.l)("worldCodeCallbackActivity", FF)
      }
      subscribeRuns(FF) {
        return (0, EF.l)("codeBlockRun", FF)
      }
    }
  },
  42633: (FF, LF, yF) => {
    yF.d(LF, {
      D: () => fF,
      H: () => AF,
      L: () => IF,
      O: () => qF,
      P: () => gF,
      R: () => nF,
      d: () => JF,
      g: () => uF,
      h: () => GF,
      l: () => tF,
      n: () => pF,
      p: () => NF,
      q: () => CF,
      t: () => eF,
      x: () => MF,
      z: () => XF
    });
    var EF = yF(4220),
      VF = yF(42624);
    const UF = "bloxd-world-code-directory-sync",
      ZF = "handles",
      pF = "[INVALID SCHEMATIC PLACEHOLDER]";

    function uF(FF, LF) {
      return `${FF}::${LF}`
    }
    const HF = new Set(["node_modules", ".git"]);

    function NF() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function rF() {
      return new Promise(((FF, LF) => {
        const yF = indexedDB.open(UF, 1);
        yF.onupgradeneeded = () => {
          const FF = yF.result;
          FF.objectStoreNames.contains(ZF) || FF.createObjectStore(ZF)
        }, yF.onsuccess = () => {
          FF(yF.result)
        }, yF.onerror = () => {
          var FF;
          LF(null !== (FF = yF.error) && void 0 !== FF ? FF : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function AF(FF, LF) {
      const yF = await rF();
      try {
        await new Promise(((EF, VF) => {
          const UF = yF.transaction(ZF, "readwrite");
          UF.objectStore(ZF).put(LF, FF), UF.oncomplete = () => {
            EF()
          }, UF.onerror = () => {
            var FF;
            VF(null !== (FF = UF.error) && void 0 !== FF ? FF : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        yF.close()
      }
    }
    async function CF(FF) {
      const LF = await rF();
      try {
        return await new Promise(((yF, EF) => {
          const VF = LF.transaction(ZF, "readonly").objectStore(ZF).get(FF);
          VF.onsuccess = () => {
            var FF;
            yF(null !== (FF = VF.result) && void 0 !== FF ? FF : null)
          }, VF.onerror = () => {
            var FF;
            EF(null !== (FF = VF.error) && void 0 !== FF ? FF : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        LF.close()
      }
    }
    async function JF(FF) {
      const LF = await rF();
      try {
        await new Promise(((yF, EF) => {
          const VF = LF.transaction(ZF, "readwrite");
          VF.objectStore(ZF).delete(FF), VF.oncomplete = () => {
            yF()
          }, VF.onerror = () => {
            var FF;
            EF(null !== (FF = VF.error) && void 0 !== FF ? FF : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        LF.close()
      }
    }
    async function GF(FF) {
      const LF = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await FF.queryPermission(LF) || "granted" === await FF.requestPermission(LF)
    }
    async function eF(FF) {
      if (!NF()) return null;
      try {
        const LF = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await AF(FF, LF), LF
      } catch (LF) {
        if (function(FF) {
            return FF instanceof DOMException && "AbortError" === FF.name
          }(LF)) return null;
        throw LF
      }
    }

    function bF(FF) {
      return FF.startsWith(".") || HF.has(FF)
    }

    function vF(FF) {
      if (!FF) return !0;
      const LF = FF.split("/");
      for (const yF of LF)
        if ("" === yF || "." === yF || ".." === yF) return !1;
      return !0
    }
    async function QF(FF, LF, yF) {
      for await (const [UF, ZF] of FF.entries()) {
        if ("directory" === ZF.kind) {
          if (bF(UF)) continue;
          const FF = LF ? `${LF}/${UF}` : UF;
          if (!vF(FF)) continue;
          await QF(ZF, FF, yF);
          continue
        }
        const FF = LF ? `${LF}/${UF}` : UF;
        if (!(0, EF.v)(FF) && !(0, VF.b)(FF)) continue;
        const pF = await ZF.getFile();
        yF[FF] = (0, VF.b)(FF) ? await kF(pF) : await pF.text()
      }
    }
    async function MF(FF) {
      const LF = {};
      return await QF(FF, "", LF), LF
    }

    function wF(FF) {
      return !(!FF || FF !== FF.trim() || FF.startsWith("/") || FF.includes("\\") || FF.includes("\0")) && vF(FF)
    }
    async function aF(FF, LF, yF) {
      const EF = LF.split("/"),
        VF = EF[EF.length - 1];
      let UF = FF;
      for (let ZF = 0; ZF < EF.length - 1; ZF++) UF = await UF.getDirectoryHandle(EF[ZF], {
        create: yF
      });
      return {
        dir: UF,
        fileName: VF
      }
    }
    async function RF(FF, LF, yF) {
      if (!wF(LF)) throw new Error(`Refusing to write unsafe path: ${LF}`);
      const {
        dir: EF,
        fileName: VF
      } = await aF(FF, LF, !0), UF = await EF.getFileHandle(VF, {
        create: !0
      }), ZF = await UF.createWritable();
      await ZF.write(yF), await ZF.close()
    }
    async function qF(FF, LF, yF) {
      const EF = await async function(FF, LF) {
        if (!wF(LF)) return null;
        try {
          const {
            dir: yF,
            fileName: EF
          } = await aF(FF, LF, !1), VF = await yF.getFileHandle(EF), UF = await VF.getFile();
          return await UF.text()
        } catch (yF) {
          if (yF instanceof DOMException && ("NotFoundError" === yF.name || "NotAllowedError" === yF.name)) return null;
          throw yF
        }
      }(FF, LF);
      EF !== yF && await RF(FF, LF, yF)
    }
    async function gF(FF, LF, yF) {
      if (!(0, EF.v)(LF) && !(0, VF.b)(LF)) throw new Error(`Refusing to write non-allowlisted path: ${LF}`);
      if ((0, VF.b)(LF)) {
        if (await PF(FF, LF) === pF) throw new Error(`Move the binary schematic ${LF} outside the linked folder before syncing its placeholder`)
      }
      await RF(FF, LF, yF)
    }
    async function fF(FF, LF) {
      if (!wF(LF)) throw new Error(`Refusing to remove unsafe path: ${LF}`);
      try {
        const {
          dir: yF,
          fileName: EF
        } = await aF(FF, LF, !1);
        await yF.removeEntry(EF)
      } catch (yF) {
        if (yF instanceof DOMException && ("NotFoundError" === yF.name || "NotAllowedError" === yF.name)) return;
        throw yF
      }
    }
    async function tF(FF, LF) {
      if (!wF(LF)) return null;
      try {
        const yF = LF.split("/");
        let EF = FF;
        for (const FF of yF) EF = await EF.getDirectoryHandle(FF);
        return EF
      } catch (yF) {
        if (yF instanceof DOMException && ("NotFoundError" === yF.name || "NotAllowedError" === yF.name)) return null;
        throw yF
      }
    }
    async function XF(FF, LF) {
      if ((0, EF.v)(LF) || (0, VF.b)(LF)) {
        if ((0, VF.b)(LF)) {
          if (await PF(FF, LF) === pF) throw new Error(`Refusing to remove a binary schematic: ${LF}`)
        }
        await fF(FF, LF)
      }
    }
    async function kF(FF) {
      if (FF.size > 64) return pF;
      const LF = await FF.text();
      return Array.from(LF).some((FF => {
        const LF = FF.charCodeAt(0);
        return LF < 9 || LF > 13 && LF < 32 || 65533 === LF
      })) ? pF : LF
    }
    async function PF(FF, LF) {
      try {
        const {
          dir: yF,
          fileName: EF
        } = await aF(FF, LF, !1);
        return await kF(await (await yF.getFileHandle(EF)).getFile())
      } catch (yF) {
        if (yF instanceof DOMException && "NotFoundError" === yF.name) return null;
        throw yF
      }
    }
    async function nF(FF, LF) {
      const yF = await MF(FF);
      for (const EF of Object.keys(yF)) EF in LF || (0, VF.b)(EF) || await XF(FF, EF);
      for (const [UF, ZF] of Object.entries(LF))((0, EF.v)(UF) || (0, VF.b)(UF)) && await gF(FF, UF, ZF)
    }

    function IF(FF, LF) {
      var yF, EF;
      let VF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const UF = null !== (yF = VF.debounceMs) && void 0 !== yF ? yF : 300,
        ZF = null !== (EF = VF.pollMs) && void 0 !== EF ? EF : 1e3;
      let pF = !1,
        uF = null,
        HF = null,
        NF = null;
      const rF = () => {
          pF || (uF && clearTimeout(uF), uF = setTimeout((() => {
            uF = null, AF()
          }), UF))
        },
        AF = async () => {
          if (!pF) try {
            if (!await GF(FF, "readwrite")) return;
            const yF = await MF(FF);
            pF || LF(yF)
          } catch (yF) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", yF)
          }
        };
      AF();
      const CF = window.FileSystemObserver;
      if (CF) try {
        NF = new CF((() => {
          rF()
        })), NF.observe(FF, {
          recursive: !0
        })
      } catch (JF) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", JF), NF = null
      }
      return NF || (HF = setInterval((() => {
        rF()
      }), ZF)), () => {
        pF = !0, uF && clearTimeout(uF), HF && clearInterval(HF), NF && NF.disconnect()
      }
    }
  },
  42280: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => vF
    });
    var EF = yF(1546),
      VF = yF(70),
      UF = yF(87),
      ZF = yF(1469),
      pF = yF(1302),
      uF = yF.n(pF),
      HF = yF(2378),
      NF = yF(1824),
      rF = yF(1563),
      AF = yF(1965),
      CF = yF(2269),
      JF = yF(1958),
      GF = yF(1928),
      eF = yF(1343);
    const bF = 14;

    function vF(FF) {
      let {
        className: LF,
        triggerElementRef: yF,
        options: pF
      } = FF;
      const {
        t: vF
      } = (0, ZF.H)(), [QF, MF] = (0, VF.useState)(!1), [wF, aF] = (0, VF.useState)({
        x: 0,
        y: 0
      }), RF = (0, VF.useRef)(null);
      (0, VF.useEffect)((() => {
        let FF = null;
        const LF = LF => {
            FF = {
              x: LF.clientX,
              y: LF.clientY
            }
          },
          EF = LF => {
            if (null === FF || !(0, JF.b)(FF, LF)) return;
            FF = null;
            const yF = bF * (0, HF.getRemInPx)();
            aF({
              x: Math.min(LF.clientX, window.innerWidth - yF - 5),
              y: LF.clientY
            }), MF((FF => !FF))
          },
          VF = FF => {
            var LF;
            null !== (LF = RF.current) && void 0 !== LF && LF.contains(FF.relatedTarget) || MF(!1)
          },
          UF = yF.current;
        return UF.addEventListener("pointerdown", LF), UF.addEventListener("pointerup", EF), UF.addEventListener("mouseleave", VF), () => {
          UF.removeEventListener("pointerdown", LF), UF.removeEventListener("pointerup", EF), UF.removeEventListener("mouseleave", VF)
        }
      }), [yF]), (0, VF.useEffect)((() => {
        if (QF) return (0, CF.d)("pointerdown", (FF => {
          !RF.current || RF.current.contains(FF.target) || yF.current.contains(FF.target) || MF(!1)
        }))
      }), [QF, yF]), (0, VF.useLayoutEffect)((() => {
        if (!QF || !RF.current) return;
        const FF = RF.current.getBoundingClientRect().height,
          LF = Math.max(5, window.innerHeight - FF - 5);
        wF.y > LF && aF({
          x: wF.x,
          y: LF
        })
      }), [QF, wF]), (0, rF.p)("popup", RF, (() => {
        MF(!1)
      }), QF);
      const qF = pF.filter((FF => !1 !== FF.show));
      return QF && 0 !== qF.length ? (0, UF.createPortal)((0, eF.jsx)(EF.d, {
        level: 3,
        surface: "raised",
        ref: RF,
        className: uF()("FloatingActions", {
          [LF]: LF
        }),
        style: {
          width: `${bF}rem`,
          top: wF.y,
          left: wF.x
        },
        children: qF.map((FF => {
          let {
            icon: LF,
            text: yF,
            onPointerDown: EF,
            analyticsClick: VF
          } = FF;
          return (0, eF.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: FF => {
              void 0 !== VF && (0, AF.reportAnalyticsClick)(VF), EF(FF), MF(!1), FF.stopPropagation()
            },
            children: [(0, eF.jsx)(NF.b, {
              name: LF
            }), (0, eF.jsx)("div", {
              children: vF(yF)
            })]
          }, yF)
        }))
      }), (0, GF.d)()) : null
    }
  },
  42282: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF
    });
    var EF = yF(2669),
      VF = yF(4253),
      UF = yF(42287),
      ZF = yF(42289);
    const pF = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function uF(FF, LF) {
      return async () => function(FF, LF, yF) {
        return null === LF ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : LF.ok ? {
          message: {
            key: pF[FF.type]
          },
          next: yF
        } : {
          message: {
            fromServer: LF.message
          },
          next: null
        }
      }(FF, await (0, UF.h)(FF), LF())
    }

    function HF(FF) {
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
        run: uF({
          type: "ban",
          name: FF
        }, (() => function(FF) {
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
            run: uF({
              type: "unban",
              name: FF
            }, (() => null))
          }
        }(FF)))
      }
    }

    function NF(FF, LF) {
      if (null === FF) return [];
      const yF = [],
        EF = function(FF, LF) {
          var yF, EF;
          return null !== (yF = null !== (EF = FF.here.find((FF => FF.name === LF))) && void 0 !== EF ? EF : FF.away.find((FF => FF.name === LF))) && void 0 !== yF ? yF : null
        }(FF, LF);
      var UF, pF;
      null !== EF && void 0 !== EF && EF.can.kick && yF.push((UF = LF, pF = EF.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: uF({
          type: "kick",
          name: UF
        }, (() => pF ? HF(UF) : null))
      })), null !== EF && void 0 !== EF && EF.can.ban && yF.push(HF(LF));
      const NF = null !== EF && (0, ZF.i)(EF).length > 0;
      let rF = "lobbyManageEntry:manageLobby";
      return NF && (rF = "none" === EF.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), yF.push({
        kind: "leave",
        icon: "users-gear",
        text: rF,
        destructive: !1,
        onClick: () => {
          (0, VF.e)({
            page: "players",
            focusName: LF,
            source: NF ? "profile_card_role" : "profile_card"
          })
        }
      }), yF
    }

    function rF(FF) {
      var LF;
      return NF(null !== (LF = EF.c.get("lobbyManage")) && void 0 !== LF ? LF : null, FF)
    }
  },
  42287: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      h: () => uF
    });
    var EF = yF(1965),
      VF = yF(2669),
      UF = yF(2639);
    const ZF = 1e4;
    let pF = 0;

    function uF(FF) {
      const LF = ++pF;
      return new Promise((yF => {
        const pF = LF => {
            uF(), clearTimeout(HF), !1 === (null === LF || void 0 === LF ? void 0 : LF.ok) && (0, EF.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: FF.type
            }), yF(LF)
          },
          uF = VF.c.subscribe("lobbyManage", (FF => {
            const yF = function(FF, LF) {
              var yF;
              return null !== (yF = null === FF || void 0 === FF ? void 0 : FF.results.find((FF => FF.requestId === LF))) && void 0 !== yF ? yF : null
            }(FF, LF);
            null !== yF && pF(yF)
          })),
          HF = setTimeout((() => {
            pF(null)
          }), ZF);
        UF.gameBridge.send("lobbyManage", {
          ...FF,
          requestId: LF
        })
      }))
    }
    const HF = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class NF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF;
        this.onChange = FF, this.sendAction = LF, this.pending = new Map, this.statuses = new Map
      }
      send(FF, LF, yF) {
        var EF;
        return this.statuses.delete(LF), this.pending.set(LF, (null !== (EF = this.pending.get(LF)) && void 0 !== EF ? EF : 0) + 1), this.sendAction(FF).then((FF => {
          var EF;
          const VF = null !== FF && void 0 !== FF ? FF : {
              requestId: -1,
              ok: !1,
              message: HF
            },
            UF = (null !== (EF = this.pending.get(LF)) && void 0 !== EF ? EF : 1) - 1;
          UF > 0 ? this.pending.set(LF, UF) : this.pending.delete(LF);
          const ZF = !VF.ok || VF.message.length > 0 ? VF.message : null === yF ? null : [yF];
          return null !== ZF && this.statuses.set(LF, {
            ok: VF.ok,
            text: ZF,
            until: Date.now() + 4e3
          }), this.onChange(), VF
        }))
      }
      show(FF, LF) {
        this.statuses.set(FF, {
          ...LF,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(FF) {
        for (const [LF, yF] of this.statuses) yF.until <= FF && this.statuses.delete(LF)
      }
      nextDeadline() {
        let FF = null;
        for (const yF of this.statuses.values()) {
          var LF;
          FF = Math.min(null !== (LF = FF) && void 0 !== LF ? LF : 1 / 0, yF.until)
        }
        return FF
      }
      statusOf(FF, LF) {
        const yF = this.statuses.get(FF);
        return !yF || yF.until <= LF ? null : {
          ok: yF.ok,
          text: yF.text
        }
      }
      isPending(FF) {
        return this.pending.has(FF)
      }
    }
  },
  42289: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      g: () => rF,
      h: () => NF,
      i: () => HF,
      k: () => ZF,
      n: () => EF,
      o: () => UF
    });
    const EF = 2;

    function VF(FF, LF, yF) {
      const EF = FF.filter((FF => FF.name !== LF)),
        VF = EF.filter((FF => "none" === FF.role)).sort(((FF, LF) => LF.at - FF.at)),
        UF = EF.filter((FF => "none" !== FF.role)).sort(((FF, LF) => yF.indexOf(FF.role) - yF.indexOf(LF.role) || LF.at - FF.at));
      return [...FF.some((FF => FF.name === LF)) && null !== LF ? [LF] : [], ...[...VF, ...UF].map((FF => FF.name))]
    }

    function UF(FF, LF) {
      const yF = FF.banned.map((FF => FF.name)),
        EF = new Set(yF);
      return {
        here: VF(FF.here, LF, FF.roles.map((FF => FF.role))),
        away: FF.away.filter((FF => !EF.has(FF.name))).map((FF => FF.name)),
        banned: yF
      }
    }

    function ZF(FF, LF, yF) {
      const EF = new Set([...FF.here, ...FF.away, ...FF.banned]),
        VF = UF(LF, yF),
        ZF = LF => {
          const yF = VF[LF].filter((FF => !EF.has(FF)));
          for (const FF of yF) EF.add(FF);
          return [...FF[LF], ...yF]
        };
      return {
        here: ZF("here"),
        away: ZF("away"),
        banned: ZF("banned")
      }
    }

    function pF(FF, LF) {
      const yF = FF.here.find((FF => FF.name === LF));
      if (yF) return {
        section: "here",
        player: yF
      };
      const EF = FF.banned.find((FF => FF.name === LF));
      if (EF) return {
        section: "banned",
        bannedAt: EF.at
      };
      const VF = FF.away.find((FF => FF.name === LF));
      return VF ? {
        section: "away",
        player: VF
      } : {
        section: "gone"
      }
    }
    const uF = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function HF(FF) {
      const LF = FF.can.roles.filter((LF => "none" !== LF || "none" !== FF.role));
      return LF.some((LF => LF !== FF.role)) ? LF : []
    }

    function NF(FF, LF) {
      if ("banned" === FF.section) return {
        ...uF,
        unban: !0
      };
      if ("gone" === FF.section) return uF;
      const {
        player: yF
      } = FF, EF = "here" === FF.section, VF = HF(yF), UF = EF && LF && null !== yF.gamemode && yF.can.gamemode;
      return {
        gamemode: UF,
        roles: VF,
        fixedRole: 0 !== VF.length || "none" === yF.role && !UF ? null : yF.role,
        kick: EF && yF.can.kick,
        ban: yF.can.ban,
        unban: !1
      }
    }

    function rF(FF, LF) {
      return FF.here.filter((FF => FF.name !== LF && "none" === FF.role && FF.can.kick)).length
    }
  },
  42638: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      e: () => pF
    });
    var EF = yF(70),
      VF = yF(4224),
      UF = yF(42287);

    function ZF() {
      const FF = (0, VF.j)("lobbyManage"),
        [LF, yF] = (0, EF.useReducer)((FF => FF + 1), 0),
        [ZF] = (0, EF.useState)((() => new UF.e(yF)));
      return (0, EF.useEffect)((() => {
        const FF = ZF.nextDeadline();
        if (null === FF) return;
        const LF = setTimeout((() => {
          ZF.expire(Date.now()), yF()
        }), Math.max(0, FF - Date.now()));
        return () => {
          clearTimeout(LF)
        }
      })), (0, EF.useMemo)((() => null === FF ? null : {
        state: FF,
        send: (FF, LF, EF) => {
          const VF = ZF.send(FF, LF, null !== EF && void 0 !== EF ? EF : null);
          return yF(), VF
        },
        statusOf: FF => ZF.statusOf(FF, Date.now()),
        showStatus: (FF, LF) => {
          ZF.show(FF, LF)
        },
        isPending: FF => ZF.isPending(FF)
      }), [FF, LF, ZF])
    }

    function pF() {
      const [FF, LF] = (0, EF.useState)(new Map);
      return {
        get: LF => FF.get(LF),
        hold: (0, EF.useCallback)(((FF, yF, EF) => {
          LF((LF => new Map(LF).set(FF, yF))), EF.then((() => {
            LF((LF => {
              const yF = new Map(LF);
              return yF.delete(FF), yF
            }))
          }))
        }), [])
      }
    }
  },
  38878: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => AF,
      g: () => JF
    });
    var EF = yF(70),
      VF = yF(1789),
      UF = yF(1469),
      ZF = yF(1945),
      pF = yF(6469),
      uF = yF(7908),
      HF = yF(1546),
      NF = yF(1583),
      rF = yF(1343);

    function AF(FF) {
      let {
        loading: LF,
        schematics: yF,
        onSchematicPicked: EF,
        selectedSchematicIdList: VF = [],
        disableAutoExport: uF
      } = FF;
      const {
        t: HF
      } = (0, UF.H)();
      return (0, rF.jsxs)("div", {
        className: "SchematicList",
        children: [LF && (0, rF.jsx)(ZF.c, {}), !LF && 0 === yF.length && (0, rF.jsx)("div", {
          className: "NoSchematicsText",
          children: HF("worldBuilder:noSavedSchematic")
        }), !LF && yF.map((FF => (0, rF.jsx)(pF.g, {
          source: {
            type: "schematic",
            schematic: FF
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            EF(FF)
          },
          isSelected: VF.includes(FF.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: FF.isAutoExported && uF,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, FF.schematicId)))]
      })
    }

    function CF(FF) {
      let {
        ownedSchematics: LF,
        currentWorldSchematicId: yF,
        onClose: VF
      } = FF;
      const {
        t: ZF
      } = (0, UF.H)(), [pF, CF] = (0, EF.useState)(null);
      return (0, rF.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === pF && (0, rF.jsxs)(rF.Fragment, {
          children: [(0, rF.jsx)(NF.e, {
            role: "heading",
            "aria-level": 1,
            children: ZF("worldBuilder:schematicList")
          }), (0, rF.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, rF.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: ZF("worldBuilder:clickSchematicForOptions")
            }), (0, rF.jsx)(HF.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, rF.jsx)(AF, {
                loading: !1,
                schematics: LF,
                onSchematicPicked: FF => {
                  CF(FF)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== pF && (0, rF.jsx)(uF.h, {
          schematic: pF,
          inSourceWorld: pF.schematicId === yF,
          onSchematicUpdate: FF => {
            CF(FF)
          },
          onClose: () => {
            CF(null), VF()
          }
        })]
      })
    }

    function JF(FF) {
      let {
        ownedSchematics: LF,
        currentWorldSchematicId: yF,
        onClose: EF
      } = FF;
      VF.NotificationProvider.showCustomPopup({
        body: FF => (0, rF.jsx)(CF, {
          ownedSchematics: LF,
          currentWorldSchematicId: yF,
          onClose: FF
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: EF,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39043: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => qF,
      g: () => aF,
      i: () => RF,
      k: () => JF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(70),
      ZF = yF(87),
      pF = yF(1808),
      uF = yF(1936),
      HF = yF(1803),
      NF = yF(1563),
      rF = yF(1469),
      AF = yF(39047),
      CF = yF(1343);

    function JF(FF) {
      const [LF, yF] = (0, UF.useState)((() => (0, AF.m)(FF)));
      return (0, UF.useEffect)((() => (yF((0, AF.m)(FF)), (0, AF.I)((() => {
        yF((0, AF.m)(FF))
      })))), [FF]), LF
    }

    function GF(FF, LF) {
      "function" === typeof FF ? FF(LF) : FF && (FF.current = LF)
    }

    function eF(FF) {
      let {
        tutorial: LF,
        step: yF,
        enabled: EF = !0
      } = FF;
      const VF = JF(LF);
      return EF && VF === yF
    }

    function bF(FF, LF) {
      const yF = (0, AF.o)(FF),
        EF = yF.indexOf(LF);
      return !yF.slice(EF + 1).some((LF => (0, AF.v)(FF, LF)))
    }

    function vF(FF, LF, yF, EF) {
      let {
        tutorial: VF,
        step: UF,
        waitForClick: ZF = !1,
        onPrevious: pF
      } = FF;
      const uF = LF && (0, AF.s)(VF, UF),
        HF = LF && !bF(VF, UF),
        rF = ZF ? EF : yF;
      let CF = null;
      uF ? CF = () => {
        null === pF || void 0 === pF || pF(), (0, AF.q)(VF, UF)
      } : HF && (CF = () => {
        (0, AF.k)(VF)
      }), (0, NF.p)("popup", null !== rF && void 0 !== rF ? rF : yF, CF, LF && null !== rF, null, uF ? void 0 : "controller:menusSkipTutorial")
    }

    function QF(FF) {
      let {
        tutorial: LF,
        step: yF,
        text: EF,
        waitForClick: VF = !1,
        onPrevious: UF
      } = FF;
      const {
        t: ZF
      } = (0, rF.H)(), pF = bF(LF, yF);
      return (0, CF.jsxs)(CF.Fragment, {
        children: [(0, CF.jsx)("div", {
          className: "TutorialStepText",
          children: EF
        }), (0, CF.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, AF.s)(LF, yF) && (0, CF.jsx)(uF.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === UF || void 0 === UF || UF(), (0, AF.q)(LF, yF)
            },
            children: ZF("tutorial:back")
          }), !VF && (0, CF.jsx)(uF.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AF.d)(yF)
            },
            padDefaultFocus: !0,
            children: ZF(pF ? "tutorial:done" : "tutorial:next")
          }), !pF && (0, CF.jsx)(uF.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AF.k)(LF)
            },
            children: ZF("tutorial:skip")
          })]
        })]
      })
    }
    const MF = 6;

    function wF(FF) {
      let {
        rect: LF,
        margin: yF
      } = FF;
      const EF = Math.max(0, LF.top - yF),
        VF = LF.bottom + yF,
        UF = Math.max(0, LF.left - yF),
        ZF = LF.right + yF;
      return (0, CF.jsxs)(CF.Fragment, {
        children: [(0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: EF
          }
        }), (0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: VF,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EF,
            left: 0,
            width: UF,
            height: VF - EF
          }
        }), (0, CF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EF,
            left: ZF,
            right: 0,
            height: VF - EF
          }
        })]
      })
    }

    function aF(FF) {
      let {
        target: LF,
        placement: yF,
        boxRef: EF,
        className: uF,
        spotlight: NF = !0,
        spotlightMargin: rF = MF,
        children: AF
      } = FF;
      const {
        getArrowProps: JF,
        getTooltipProps: GF,
        setTooltipRef: eF,
        setTriggerRef: bF,
        update: vF
      } = (0, pF.e)({
        placement: yF,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, rF]
      });
      (0, UF.useLayoutEffect)((() => {
        bF(LF)
      }), [LF, bF]);
      const QF = function(FF, LF) {
        const [yF, EF] = (0, UF.useState)(null);
        return (0, UF.useEffect)((() => {
          if (!LF || !FF) return void EF(null);
          let yF = 0,
            VF = null;
          const UF = () => {
            const LF = FF.getBoundingClientRect();
            VF && LF.left === VF.left && LF.top === VF.top && LF.width === VF.width && LF.height === VF.height || (VF = LF, EF(LF)), yF = requestAnimationFrame(UF)
          };
          return UF(), () => {
            cancelAnimationFrame(yF)
          }
        }), [FF, LF]), yF
      }(LF, NF);
      (0, UF.useEffect)((() => {
        null === vF || void 0 === vF || vF()
      }), [QF, vF]), (0, UF.useEffect)((() => {
        if (NF || !LF || !vF) return;
        const FF = new ResizeObserver((() => {
          vF()
        }));
        return FF.observe(LF), LF.parentElement && FF.observe(LF.parentElement), () => {
          FF.disconnect()
        }
      }), [LF, NF, vF]), (0, UF.useEffect)((() => {
        NF && (null === LF || void 0 === LF || LF.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [LF, NF]);
      const aF = (0, UF.useCallback)((FF => {
        eF(FF), EF && (EF.current = FF)
      }), [eF, EF]);
      return (0, ZF.createPortal)((0, CF.jsxs)(CF.Fragment, {
        children: [QF && (0, CF.jsx)(wF, {
          rect: QF,
          margin: rF
        }), (0, CF.jsxs)("div", {
          ref: aF,
          ...GF({
            className: VF()("tooltip-container SmallTextLight TutorialStep", uF)
          }),
          children: [AF, (0, CF.jsx)("div", {
            ...JF({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, HF.l)())
    }
    const RF = (0, UF.forwardRef)((function(FF, LF) {
      let {
        placement: yF = "right",
        children: EF,
        ...VF
      } = FF;
      const ZF = eF(VF),
        pF = (0, UF.useRef)(null),
        uF = (0, UF.useRef)(null);
      vF(VF, ZF, pF, uF);
      const [HF, NF] = (0, UF.useState)(null), rF = EF.ref, AF = (0, UF.useCallback)((FF => {
        uF.current = FF, NF(FF), GF(LF, FF), GF(rF, FF)
      }), [LF, rF]);
      return (0, CF.jsxs)(CF.Fragment, {
        children: [(0, UF.cloneElement)(EF, {
          ref: AF
        }), ZF && (0, CF.jsx)(aF, {
          target: HF,
          placement: yF,
          boxRef: pF,
          children: (0, CF.jsx)(QF, {
            ...VF
          })
        })]
      })
    }));

    function qF(FF) {
      const LF = eF(FF),
        yF = (0, UF.useRef)(null);
      return vF(FF, LF, yF, null), LF ? (0, ZF.createPortal)((0, CF.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, CF.jsx)("div", {
          ref: yF,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, CF.jsx)(QF, {
            ...FF
          })
        })
      }), (0, HF.l)()) : null
    }
  },
  42293: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      g: () => GF,
      i: () => NF,
      k: () => pF,
      o: () => rF,
      q: () => JF,
      s: () => ZF,
      v: () => CF
    });
    var EF = yF(2378);
    let VF = !1;
    const UF = [];

    function ZF(FF) {
      if (FF !== VF) {
        VF = FF;
        for (const FF of UF) FF()
      }
    }

    function pF(FF) {
      UF.push(FF)
    }

    function uF() {
      return VF
    }
    const HF = new Set;

    function NF() {
      for (const FF of HF) FF()
    }

    function rF(FF) {
      return HF.add(FF), () => {
        HF.delete(FF)
      }
    }
    let AF = null;

    function CF(FF) {
      AF = FF
    }

    function JF() {
      null !== AF ? AF() : console.warn("Chat button tapped with no chat box mounted")
    }

    function GF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return VF || (0, EF.isTextEntry)(FF)
    }
  },
  42603: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(2674),
      VF = yF(2669),
      UF = yF(2639);

    function ZF() {
      var FF, LF;
      const yF = null === (FF = VF.c.get("shopInfo")) || void 0 === FF || null === (LF = FF[EF.l]) || void 0 === LF ? void 0 : LF.items[EF.n];
      !yF || yF.hidden ? UF.gameBridge.send("sendChatMessage", {
        xN: "//export",
        channelName: null
      }) : UF.gameBridge.send("buyShopItem", {
        categoryKey: EF.l,
        itemKey: EF.n,
        userInput: ""
      })
    }
  },
  39047: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => cF,
      E: () => DF,
      I: () => mF,
      c: () => uF,
      d: () => XF,
      h: () => pF,
      k: () => IF,
      m: () => fF,
      o: () => aF,
      q: () => nF,
      s: () => PF,
      v: () => gF,
      w: () => WF,
      z: () => KF
    });
    var EF = yF(36);
    const VF = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      UF = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      ZF = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      pF = UF.filter((FF => "docsButton" !== FF)),
      uF = ZF.filter((FF => "aiHelperButton" !== FF)),
      HF = "codeEditorTutorials",
      NF = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      rF = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let AF = null,
      CF = null;
    const JF = new Set,
      GF = new Set;
    let eF = null;
    const bF = new Set,
      vF = new Set;

    function QF() {
      vF.forEach((FF => {
        FF()
      }))
    }

    function MF() {
      if (!AF) {
        const FF = EF.g.getItem(HF);
        AF = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof FF && null !== FF ? FF : {}
        }
      }
      return AF
    }

    function wF(FF) {
      const LF = MF();
      LF[FF] || (AF = {
        ...LF,
        [FF]: !0
      }, EF.g.setItem(HF, AF))
    }

    function aF(FF) {
      return "docsOverview" === FF ? UF : "aiHelperOverview" === FF ? ZF : CF ? VF[CF] : []
    }

    function RF(FF) {
      return ("worldCodeButton" !== FF || !MF().worldCodeIntroShown) && !bF.has(FF)
    }

    function qF(FF) {
      var LF;
      return (null === (LF = eF) || void 0 === LF ? void 0 : LF.name) === FF ? eF.stepsDone : JF
    }

    function gF(FF, LF) {
      if (! function(FF) {
          return eF ? eF.name === FF : "welcome" === FF
        }(FF) || !RF(LF) || qF(FF).has(LF)) return !1;
      if (eF) return !0;
      const yF = NF[LF];
      return yF ? !MF()[yF] || GF.has(LF) : !MF()[rF[FF]]
    }

    function fF(FF) {
      var LF;
      return null !== (LF = aF(FF).find((LF => gF(FF, LF)))) && void 0 !== LF ? LF : null
    }

    function tF(FF) {
      var LF;
      wF(rF[FF]), (null === (LF = eF) || void 0 === LF ? void 0 : LF.name) === FF && (eF = null)
    }

    function XF(FF) {
      const LF = (eF ? [eF.name] : ["welcome", "docsOverview"]).find((LF => fF(LF) === FF));
      if (!LF) return;
      qF(LF).add(FF);
      const yF = NF[FF];
      yF && (wF(yF), eF || GF.add(FF)), null === fF(LF) && tF(LF), QF()
    }

    function kF(FF, LF) {
      const yF = aF(FF),
        EF = qF(FF);
      for (let VF = yF.indexOf(LF) - 1; VF >= 0; VF--)
        if (EF.has(yF[VF]) && RF(yF[VF])) return yF[VF];
      return null
    }

    function PF(FF, LF) {
      return null !== kF(FF, LF)
    }

    function nF(FF, LF) {
      const yF = kF(FF, LF);
      yF && (qF(FF).delete(yF), QF())
    }

    function IF(FF) {
      tF(FF), "welcome" === FF && aF("welcome").forEach((FF => {
        const LF = NF[FF];
        LF && wF(LF)
      })), QF()
    }

    function DF(FF) {
      eF = {
        name: FF,
        stepsDone: new Set
      }, QF()
    }

    function WF() {
      (eF || 0 !== JF.size || 0 !== GF.size) && (eF = null, JF.clear(), GF.clear(), QF())
    }

    function KF(FF, LF) {
      const yF = LF ? FF : CF === FF ? null : CF;
      yF !== CF && (CF = yF, QF())
    }

    function cF(FF, LF) {
      bF.has(FF) === LF && (LF ? bF.delete(FF) : bF.add(FF), QF())
    }

    function mF(FF) {
      return vF.add(FF), () => {
        vF.delete(FF)
      }
    }
  },
  41697: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => QF,
      E: () => bF,
      H: () => vF,
      I: () => wF,
      c: () => VF,
      e: () => JF,
      i: () => ZF,
      m: () => GF,
      o: () => MF,
      q: () => AF,
      r: () => aF,
      v: () => UF,
      w: () => NF,
      y: () => rF
    });
    var EF = yF(2589);
    const VF = [{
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

    function UF(FF) {
      return (0, EF.m)(FF.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function ZF(FF, LF) {
      const {
        numLines: yF,
        charsPerLine: EF
      } = VF[LF];
      return RF(FF, yF, EF, !1)
    }
    const pF = 7 / 8,
      uF = .25,
      HF = 8;

    function NF(FF, LF) {
      return {
        width: Math.min(FF, HF) - 2 * uF,
        height: Math.min(LF, HF) - 2 * uF
      }
    }

    function rF(FF, LF, yF) {
      const EF = NF(FF, LF),
        {
          numLines: UF,
          charsPerLine: ZF
        } = VF[yF];
      return {
        numLines: Math.max(1, Math.floor(UF / pF * EF.height)),
        charsPerLine: Math.max(1, Math.floor(ZF * EF.width))
      }
    }

    function AF(FF, LF, yF, EF) {
      const {
        numLines: VF,
        charsPerLine: UF
      } = rF(yF, EF, LF);
      return RF(FF, VF, UF, !1)
    }
    const CF = Math.max(...VF.map(((FF, LF) => {
        const {
          numLines: yF,
          charsPerLine: EF
        } = rF(HF, HF, LF);
        return yF * (3 * EF + 1)
      }))),
      JF = (Math.max(17e3, CF + 1e3), 32e3);

    function GF(FF) {
      return FF.slice(0, JF)
    }
    const eF = 512e3,
      bF = 64,
      vF = eF;

    function QF(FF) {
      const LF = Math.max(0, vF - FF);
      return Math.min(eF, LF)
    }

    function MF(FF, LF) {
      return FF.slice(0, QF(LF))
    }
    const wF = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      ON: {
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

    function aF(FF, LF) {
      const {
        numLines: yF,
        charsPerLine: EF
      } = wF[LF];
      return RF(FF, yF, EF, !1)
    }

    function RF(FF, LF, yF, EF, VF) {
      (VF || EF) && (FF = FF.slice(0, null !== VF && void 0 !== VF ? VF : LF * yF));
      const UF = FF.split("\n");
      if (UF.length > LF && UF.splice(LF, UF.length - LF), !EF)
        for (let ZF = 0; ZF < UF.length; ZF++) {
          const FF = UF[ZF];
          FF.length > yF && (UF[ZF] = FF.substring(0, yF), UF.length < LF && UF.splice(ZF + 1, 0, FF.substring(yF)))
        }
      return UF.join("\n")
    }
  },
  42690: (FF, LF, yF) => {
    function EF(FF, LF) {
      return null === FF || null === LF ? FF === LF : FF[0] === LF[0] && FF[1] === LF[1] && FF[2] === LF[2]
    }

    function VF(FF) {
      return [FF[0] + .5, FF[1] + .5, FF[2] + .5]
    }
    yF.d(LF, {
      c: () => VF,
      d: () => EF
    })
  },
  42608: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      e: () => pF
    });
    const EF = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      VF = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      UF = {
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
      ZF = {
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
      pF = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: EF.files,
          dependencies: EF.dependencies,
          bundledSource: EF.bundledSource,
          types: EF.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: VF.files,
          dependencies: VF.dependencies,
          bundledSource: VF.bundledSource,
          types: VF.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: UF.files,
          dependencies: UF.dependencies,
          bundledSource: UF.bundledSource,
          types: UF.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: ZF.files,
          dependencies: ZF.dependencies,
          bundledSource: ZF.bundledSource,
          types: ZF.types
        }
      };

    function uF(FF) {
      const LF = [],
        yF = new Set,
        EF = FF => {
          if (yF.has(FF)) return;
          const VF = pF[FF];
          if (VF) {
            yF.add(FF);
            for (const FF of VF.dependencies) EF(FF);
            LF.push(FF)
          }
        };
      for (const VF of FF) EF(VF);
      return LF
    }
  },
  42617: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => uF,
      g: () => pF,
      i: () => ZF,
      k: () => UF,
      n: () => HF,
      q: () => NF,
      r: () => JF,
      t: () => CF,
      x: () => AF
    });
    var EF = yF(727);
    const VF = ["quickjs", "ses"];

    function UF(FF) {
      return VF.includes(FF)
    }

    function ZF(FF) {
      return FF === EF.f || FF === EF.h
    }

    function pF(FF, LF) {
      return FF === EF.f && LF === EF.h || FF === EF.h && LF === EF.f
    }

    function uF(FF) {
      const LF = EF.h in FF,
        yF = EF.f in FF;
      return LF && yF ? null : LF ? EF.h : yF ? EF.f : null
    }

    function HF(FF, LF, yF) {
      const EF = `${LF}/`;
      return FF.filter((FF => FF.startsWith(EF))).map((FF => [FF, `${yF}/${FF.slice(EF.length)}`]))
    }

    function NF(FF, LF) {
      let yF = 0;
      for (const [EF, VF] of Object.entries(FF)) EF !== LF && (yF += VF.length);
      return yF
    }
    const rF = "@plugins/";

    function AF(FF) {
      return `${rF}${FF}`
    }

    function CF(FF, LF) {
      return `/node_modules/@plugins/${FF}/${LF}`
    }

    function JF(FF) {
      if (!FF.startsWith(rF)) return null;
      const LF = FF.slice(rF.length);
      return function(FF) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(FF)
      }(LF) ? LF : null
    }
  },
  42624: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      f: () => VF,
      i: () => ZF,
      m: () => uF,
      o: () => UF
    });
    var EF = yF(4220);
    const VF = 5,
      UF = "[SCHEMATIC]",
      ZF = 1024e4;

    function pF(FF) {
      return FF.endsWith(".bloxdschem") && (0, EF.v)(FF.slice(0, -11) + ".ts") && FF.length <= 64
    }

    function uF(FF) {
      return Object.fromEntries(Object.keys(FF).map((FF => [FF, UF])))
    }
  },
  42301: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);