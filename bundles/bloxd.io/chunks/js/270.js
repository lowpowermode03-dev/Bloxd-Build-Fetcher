export const id = 270;
export const ids = [270];
export const modules = {
  42773: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => dh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(3808),
      vh = Bh(23),
      Zh = Bh(3196),
      Rh = Bh(3277),
      nh = Bh(2699),
      oh = Bh(19),
      Wh = Bh(2601),
      Th = Bh(42777),
      Hh = Bh(3319),
      th = Bh(3812),
      fh = Bh(3709),
      Xh = Bh(3660),
      Kh = Bh(3651),
      mh = Bh(3735),
      wh = Bh(42786),
      lh = Bh(3166),
      Ch = Bh(2706),
      ih = Bh(42804);
    const Yh = 15e3,
      Qh = 6e4;
    Bh(42807);
    var Lh = Bh(1364);

    function ph(hh) {
      for (let Bh = hh.length - 1; Bh >= 0; Bh--) {
        const xh = "string" === typeof(bh = hh[Bh]) ? bh : "str" in bh && "string" === typeof bh.str ? bh.str : "";
        if ("" !== xh.trim()) return xh
      }
      var bh;
      return ""
    }

    function dh(hh) {
      let {
        messages: bh,
        reportedPlayers: Bh,
        linesLimited: Vh = !1
      } = hh;
      const kh = function(hh, bh) {
        const [Bh, Vh] = (0, xh.useState)(null), [kh, Oh] = (0, xh.useState)(0);
        (0, xh.useEffect)((() => {
          if (bh) return (0, ih.n)((() => {
            Vh(performance.now())
          }))
        }), [bh]);
        const vh = performance.now(),
          Zh = null !== Bh && vh - Bh < Qh,
          Rh = Math.min(Zh ? 6 : 3, hh.length);
        let nh = 0;
        for (; nh < Rh && vh - hh[nh].receivedAt < Yh;) nh++;
        const oh = nh > 0 ? hh[nh - 1].receivedAt + Yh : 1 / 0,
          Wh = Math.min(oh, Zh ? Bh + Qh : 1 / 0);
        return (0, xh.useEffect)((() => {
          if (!bh || Wh === 1 / 0) return;
          const hh = setTimeout((() => {
            Oh((hh => hh + 1))
          }), Math.max(0, Math.ceil(Wh - performance.now())));
          return () => {
            clearTimeout(hh)
          }
        }), [bh, Wh, kh]), bh ? nh : void 0
      }(bh, Vh);
      return (0, Lh.jsx)(Lh.Fragment, {
        children: bh.map(((hh, bh) => (0, Lh.jsx)(Ih, {
          message: hh,
          reportedPlayers: Bh,
          hidden: void 0 !== kh && bh >= kh
        }, hh.clientChatMsgId)))
      })
    }
    const Ih = (0, xh.memo)((function(hh) {
      var bh;
      let {
        message: Bh,
        reportedPlayers: Vh,
        hidden: ih
      } = hh;
      const Yh = (0, xh.useRef)(null),
        [Qh] = (0, xh.useState)(lh.i),
        dh = (0, xh.useRef)(!1);
      dh.current ||= ih;
      const {
        author: Ih
      } = Bh, Jh = null === Ih || void 0 === Ih ? void 0 : Ih.id, Sh = null !== (bh = null === Ih || void 0 === Ih ? void 0 : Ih.name) && void 0 !== bh ? bh : void 0, ah = (0, nh.b)(Sh), Nh = null !== Ih && void 0 !== Ih && Ih.profileEffect ? Hh.d[Ih.profileEffect] : void 0, gh = null !== Ih && !Ih.local, {
        worldCodeLineId: Fh
      } = Bh, sh = (0, Ch.j)("hiddenPlayerNames", (hh => (0, th.i)(gh, Sh, hh))), qh = null === Bh.serverChatMsgId || null === Ih ? null : {
        text: ph(Bh.content),
        hiddenFromReplay: Bh.hiddenFromReplay,
        serverChatMsgId: Bh.serverChatMsgId,
        authorId: Ih.id
      }, zh = (0, Rh.i)(gh && null !== Sh && void 0 !== Sh ? Sh : null), ch = (0, Kh.g)(Yh);
      (0, xh.useEffect)((() => () => {
        Kh.e.closeIfOwner(Yh)
      }), []);
      const Dh = null !== Ih && null !== Fh,
        jh = [];
      gh && null !== qh && !Vh.includes(Jh) && jh.push({
        icon: "flag",
        text: Dh ? "general:reportPlayer" : "general:report",
        onClick: () => {
          vh.i.OW("OpenReportMenu", {
            playerEId: Jh,
            playerName: Sh,
            kv: qh,
            serverChatMsgId: qh.serverChatMsgId
          })
        }
      }), null !== Fh && jh.push({
        icon: "flag",
        text: Dh ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          vh.i.OW("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            kv: {
              text: (0, Oh.e)(Bh.content),
              hiddenFromReplay: Bh.hiddenFromReplay
            },
            serverChatMsgId: Fh
          })
        }
      });
      const eh = gh && void 0 !== Sh ? (0, mh.e)(zh, Sh, qh) : [];
      return (0, Lh.jsxs)("div", {
        ref: Yh,
        className: kh()("MessageWrapper", {
          ChatMsgSelectWrapper: Jh,
          Still: Qh || dh.current,
          HiddenLine: ih
        }),
        "data-replay-hidden": Bh.hiddenFromReplay ? "" : void 0,
        onContextMenu: sh ? hh => {
          (0, fh.h)(Yh, hh, {
            ...(0, th.g)(Jh, Sh),
            showLocation: !1,
            status: null,
            extraActions: jh,
            moderationActions: (0, wh.d)(Sh),
            friendRequestSource: "chat"
          }, oh.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: sh ? hh => {
          (0, Xh.b)(hh, (() => (0, th.g)(Jh, Sh).playerSocialPreview))
        } : void 0,
        children: [Nh && (0, Lh.jsx)(Nh, {
          className: "ChatMessageBackground",
          simple: !0
        }), (gh || null !== Fh) && !ch && (0, Lh.jsx)(Th.e, {
          className: "ChatFloatingActions",
          triggerElementRef: Yh,
          options: [...jh.map((hh => {
            let {
              icon: bh,
              text: Bh,
              onClick: xh
            } = hh;
            return {
              icon: bh,
              text: Bh,
              onPointerDown: xh
            }
          })), ...eh, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: hh => {
              (0, Zh.f)(Sh, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: sh && "blocked" !== zh
          }]
        }), (0, Lh.jsx)(Wh.c, {
          text: Bh.content,
          friendBadgeFor: ah ? Sh : void 0
        }, Bh.clientChatMsgId)]
      }, Bh.clientChatMsgId)
    }))
  },
  42942: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      CodeEditor: () => OV
    });
    var xh = Bh(52),
      Vh = Bh(5993),
      kh = Bh(23),
      Oh = Bh(1910),
      vh = Bh(2639),
      Zh = Bh(42950),
      Rh = Bh(42968),
      nh = Bh(2706),
      oh = Bh(4104),
      Wh = Bh(1391),
      Th = Bh(1546),
      Hh = Bh(7498),
      th = Bh(4869),
      fh = Bh(1924),
      Xh = Bh(87),
      Kh = Bh(2610),
      mh = Bh(1937),
      wh = Bh(1326),
      lh = Bh.n(wh),
      Ch = Bh(1467),
      ih = Bh(734),
      Yh = Bh(747),
      Qh = Bh(4860),
      Lh = Bh(42986),
      ph = Bh(128),
      dh = Bh(42156),
      Ih = Bh(133),
      Jh = Bh(1835),
      Sh = Bh(1806),
      ah = Bh(1804),
      Nh = Bh(3636),
      gh = Bh(1364);

    function Fh(hh) {
      let {
        peers: bh
      } = hh;
      const [Bh, Vh] = (0, xh.useState)(null), kh = (0, nh.m)("players"), Oh = (0, xh.useRef)(bh);
      bh.length > 0 && (Oh.current = bh);
      const vh = Oh.current;
      return 0 === vh.length ? null : (0, gh.jsx)("div", {
        className: "CodeEditorPresence",
        children: vh.map((hh => {
          var bh, xh;
          const Oh = null !== (bh = null === (xh = kh.byId[hh.playerId]) || void 0 === xh ? void 0 : xh.cosmetics) && void 0 !== bh ? bh : {};
          return (0, gh.jsxs)("div", {
            className: lh()("PresenceIcon", {
              Viewer: !hh.isEditor
            }),
            style: {
              backgroundColor: hh.colour
            },
            onMouseEnter: () => {
              Vh(hh.playerId)
            },
            onMouseLeave: () => {
              Vh(null)
            },
            children: [(0, gh.jsx)(Nh.e, {
              cosmetics: Oh
            }), Bh === hh.playerId && (0, gh.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: hh.colour
              },
              children: hh.playerName
            })]
          }, hh.playerId)
        }))
      })
    }
    var sh = Bh(1088),
      qh = Bh(42974),
      zh = Bh(42777),
      ch = Bh(42991);

    function Dh(hh) {
      const bh = hh.split("/"),
        Bh = [];
      for (let xh = 1; xh < bh.length; xh++) Bh.push(bh.slice(0, xh).join("/"));
      return Bh
    }

    function jh(hh) {
      return hh.slice(hh.lastIndexOf("/") + 1)
    }
    var eh = Bh(42977);
    const Gh = (0, xh.memo)((function(hh) {
      var bh;
      let {
        files: Bh,
        activePath: Vh,
        canEdit: kh,
        directoryLinked: Oh,
        pluginNames: vh,
        activePluginName: Zh,
        activePluginFile: Rh,
        onSelect: nh,
        onSelectPlugin: oh,
        onCreate: Wh,
        onRename: Th,
        onRenameFolder: Hh,
        onDelete: th,
        onToggleDirectorySync: Xh,
        schematics: Kh,
        onManageSchematic: mh
      } = hh;
      const {
        t: wh
      } = (0, Ch.D)(), lh = null !== (bh = (0, Lh.b)(Bh)) && void 0 !== bh ? bh : Yh.h, ih = Object.keys(Bh), [ph, Ih] = (0, xh.useState)((() => new Set)), Sh = function(hh, bh, Bh) {
        const xh = {
          folders: new Map,
          files: []
        };
        for (const Oh of hh) {
          if (Oh === bh) continue;
          let hh = xh;
          for (const bh of Dh(Oh)) {
            let Bh = hh.folders.get(bh);
            Bh || (Bh = {
              folders: new Map,
              files: []
            }, hh.folders.set(bh, Bh)), hh = Bh
          }
          hh.files.push(Oh)
        }
        const Vh = [];
        hh.includes(bh) && Vh.push({
          kind: "file",
          path: bh,
          name: jh(bh),
          depth: 0
        });
        const kh = (hh, bh) => {
          const xh = [...hh.folders.entries()].sort(((hh, bh) => {
            let [Bh] = hh, [xh] = bh;
            return Bh.localeCompare(xh)
          }));
          for (const [Oh, vh] of xh) {
            const hh = Bh.has(Oh);
            Vh.push({
              kind: "folder",
              path: Oh,
              name: jh(Oh),
              depth: bh,
              collapsed: hh
            }), hh || kh(vh, bh + 1)
          }
          hh.files.sort(((hh, bh) => hh.localeCompare(bh)));
          for (const Bh of hh.files) Vh.push({
            kind: "file",
            path: Bh,
            name: jh(Bh),
            depth: bh
          })
        };
        return kh(xh, 0), Vh
      }(ih, lh, ph);
      (0, xh.useEffect)((() => {
        Ih((hh => {
          const bh = new Set(hh);
          let Bh = !1;
          for (const xh of Dh(Vh)) Bh = bh.delete(xh) || Bh;
          return Bh ? bh : hh
        }))
      }), [Vh]);
      const Nh = ih.length >= dh.B,
        Fh = (hh, bh) => {
          if (hh.length > Qh.x) return `Path must be at most ${Qh.x} characters`;
          if (!(0, Qh.u)(hh)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === hh) return "index.d.ts cannot be the world-code entry";
          const xh = !!bh && (0, Lh.d)(bh, hh);
          if (bh && (0, Lh.g)(bh) && !xh) return `Cannot rename ${bh} (only swapping ${Yh.h} and ${Yh.l} is allowed)`;
          if (hh in Bh) return "A file with that path already exists";
          if ((0, Lh.g)(hh) && !xh) {
            if ((hh === Yh.h ? Yh.l : Yh.h) in Bh) return `World code cannot have both ${Yh.h} and ${Yh.l}`
          }
          return null
        },
        sh = hh => {
          ah.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === hh ? void 0 : `${hh}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${eh.c}`,
            validate: hh => Fh(hh)
          }).getResult().then((hh => {
            "notificationTornDown" !== hh && null !== hh && "submit" === hh.type && Wh(hh.value)
          }))
        },
        zh = hh => {
          ah.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: hh,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${eh.c}`,
            validate: bh => bh === hh ? "That is already the file's path" : Fh(bh, hh)
          }).getResult().then((bh => {
            "notificationTornDown" !== bh && null !== bh && "submit" === bh.type && Th(hh, bh.value)
          }))
        },
        Gh = hh => {
          const bh = hh => hh.replace(/\/+$/, "");
          ah.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: hh,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${eh.c}`,
            validate: Bh => {
              const xh = bh(Bh);
              if (xh === hh) return "That is already the folder's path";
              for (const [bh, Vh] of(0, Lh.l)(ih, hh, xh)) {
                const hh = Fh(Vh, bh);
                if (null !== hh) return hh
              }
              return null
            }
          }).getResult().then((Bh => {
            "notificationTornDown" !== Bh && null !== Bh && "submit" === Bh.type && Hh(hh, bh(Bh.value))
          }))
        },
        yh = hh => {
          ah.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: hh
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: eh.c
          }).getResult().then((bh => {
            !0 === bh && th(hh)
          }))
        };
      return (0, gh.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, gh.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, gh.jsx)("span", {
            children: "Files"
          }), kh && !Nh && (0, gh.jsx)(fh.r, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              sh()
            },
            children: (0, gh.jsx)(Jh.b, {
              name: "plus"
            })
          })]
        }), (0, gh.jsxs)("div", {
          className: "FileTreeList",
          children: [Sh.map((hh => {
            const bh = hh.path;
            if ("folder" === hh.kind) return (0, gh.jsx)(rh, {
              path: bh,
              name: hh.name,
              depth: hh.depth,
              collapsed: hh.collapsed,
              onToggle: () => {
                var hh;
                hh = bh, Ih((bh => {
                  const Bh = new Set(bh);
                  return Bh.delete(hh) || Bh.add(hh), Bh
                }))
              },
              canCreate: kh && !Nh,
              canRename: kh,
              onCreate: sh,
              onRename: Gh
            }, `folder:${bh}`);
            const xh = (0, Lh.g)(bh),
              Oh = Yh.h in Bh && Yh.l in Bh,
              vh = !xh || Oh,
              Rh = null === Zh && bh === Vh;
            return (0, gh.jsx)(Ah, {
              path: bh,
              label: hh.name,
              depth: hh.depth,
              isActive: Rh,
              canRename: kh,
              onSelect: nh,
              onRename: zh,
              onDelete: yh,
              canDelete: vh && kh
            }, bh)
          })), (0, gh.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, gh.jsxs)("span", {
              children: ["Schematics (", Object.keys(Kh).length, "/", ch.f, ")"]
            }), kh && (0, gh.jsx)(fh.r, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(Kh).length >= ch.f,
              onClick: () => {
                mh("")
              },
              children: (0, gh.jsx)(Jh.b, {
                name: "plus"
              })
            })]
          }), Object.keys(Kh).sort().map((hh => (0, gh.jsx)(Ah, {
            path: hh,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: mh
          }, hh))), vh.length > 0 && (0, gh.jsxs)(gh.Fragment, {
            children: [(0, gh.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, gh.jsx)("span", {
                children: "Plugins"
              })
            }), vh.map((hh => {
              var bh;
              const Bh = qh.f[hh],
                xh = Object.keys(null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.files) && void 0 !== bh ? bh : {
                  "index.ts": ""
                }).sort(((hh, bh) => "index.ts" === hh ? -1 : "index.ts" === bh ? 1 : hh.localeCompare(bh)));
              return (0, gh.jsxs)("div", {
                children: [(0, gh.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, Lh.v)(hh)
                }), xh.map((bh => (0, gh.jsx)(Ah, {
                  path: bh,
                  nested: !0,
                  isActive: Zh === hh && Rh === bh,
                  canRename: !1,
                  onSelect: () => {
                    oh(hh, bh)
                  },
                  canDelete: !1
                }, bh)))]
              }, hh)
            }))]
          })]
        }), (0, gh.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, gh.jsx)(fh.c, {
            className: "FileTreeFooterButton",
            onClick: Xh,
            children: wh(Oh ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function yh(hh) {
      return hh > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": hh
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function Ph(hh) {
      let {
        depth: bh
      } = hh;
      return (0, gh.jsx)(gh.Fragment, {
        children: Array.from({
          length: bh
        }, ((hh, bh) => (0, gh.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": bh
          }
        }, bh)))
      })
    }

    function rh(hh) {
      let {
        path: bh,
        name: Bh,
        depth: xh,
        collapsed: Vh,
        onToggle: kh,
        canCreate: Oh,
        canRename: vh,
        onCreate: Zh,
        onRename: Rh
      } = hh;
      const nh = [];
      Oh && nh.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          Zh(bh)
        }
      }), vh && nh.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          Rh(bh)
        }
      });
      const oh = yh(xh);
      return (0, gh.jsxs)("div", {
        className: lh()("FileTreeItem FileTreeFolder", oh.className),
        style: oh.style,
        children: [(0, gh.jsx)(Ph, {
          depth: xh
        }), (0, gh.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !Vh,
          onClick: kh,
          children: [(0, gh.jsx)(Jh.b, {
            className: "FileTreeFolderCaret",
            name: Vh ? "caret-right" : "caret-down"
          }), (0, gh.jsx)(Jh.b, {
            className: "FileTreeFolderIcon",
            name: Vh ? "folder" : "folder-open"
          }), Bh]
        }), (0, gh.jsx)(Uh, {
          path: bh,
          actions: nh
        })]
      })
    }

    function Uh(hh) {
      let {
        path: bh,
        actions: Bh
      } = hh;
      const Vh = (0, xh.useRef)(null);
      return 0 === Bh.length ? null : (0, gh.jsxs)("div", {
        ref: Vh,
        className: "FileTreeItemActions",
        children: [(0, gh.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${bh}`,
          children: (0, gh.jsx)(Jh.b, {
            name: "ellipsis"
          })
        }), (0, gh.jsx)(zh.e, {
          triggerElementRef: Vh,
          options: Bh
        })]
      })
    }

    function Ah(hh) {
      let {
        path: bh,
        label: Bh = bh,
        depth: xh = 0,
        isActive: Vh,
        canRename: kh,
        onSelect: Oh,
        onRename: vh,
        onDelete: Zh,
        canDelete: Rh,
        nested: nh
      } = hh;
      const oh = [];
      kh && vh && oh.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          vh(bh)
        }
      }), Rh && Zh && oh.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          Zh(bh)
        }
      });
      const Wh = yh(xh);
      return (0, gh.jsxs)("div", {
        className: lh()("FileTreeItem", Wh.className, {
          Active: Vh,
          Nested: nh
        }),
        style: Wh.style,
        children: [(0, gh.jsx)(Ph, {
          depth: xh
        }), (0, gh.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: Bh === bh ? void 0 : bh,
          onClick: () => {
            Oh(bh)
          },
          children: Bh
        }), (0, gh.jsx)(Uh, {
          path: bh,
          actions: oh
        })]
      })
    }
    async function Mh(hh) {
      const bh = (0, Lh.b)(hh);
      if (!bh || "" === hh[bh].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: xh
      } = await Promise.all([Bh.e(367), Bh.e(368)]).then((() => Bh(55632)));
      return (0, qh.c)(xh(hh))
    }
    var Eh = Bh(42993),
      uh = Bh(419),
      hb = Bh(1569);

    function bb(hh, bh) {
      const Bh = Object.keys(hh),
        xh = Object.keys(bh);
      if (Bh.length !== xh.length) return !1;
      for (const Vh of Bh)
        if (!(Vh in bh) || hh[Vh] !== bh[Vh]) return !1;
      return !0
    }

    function Bb(hh, bh) {
      const Bh = [],
        xh = [],
        Vh = [];
      for (const kh of Object.keys(bh)) kh in hh ? hh[kh] !== bh[kh] && Vh.push(kh) : Bh.push(kh);
      for (const kh of Object.keys(hh)) kh in bh || xh.push(kh);
      return Bh.sort(), xh.sort(), Vh.sort(), {
        creates: Bh,
        deletes: xh,
        updates: Vh
      }
    }

    function xb(hh, bh) {
      var Bh;
      const xh = {
          ...hh
        },
        Vh = (0, Lh.b)(bh),
        kh = (0, Lh.b)(xh);
      if (Yh.h in xh && Yh.l in xh) {
        const hh = null !== Vh && void 0 !== Vh ? Vh : Yh.l,
          Bh = hh === Yh.h ? Yh.l : Yh.h;
        var Oh;
        if (!(hh in xh)) xh[hh] = null !== (Oh = bh[hh]) && void 0 !== Oh ? Oh : "";
        return delete xh[Bh], xh
      }
      var vh;
      return Vh && !(Vh in xh) ? (kh || (xh[Vh] = null !== (vh = bh[Vh]) && void 0 !== vh ? vh : ""), xh) : (kh || Vh || (xh[Yh.h] = null !== (Bh = xh[Yh.h]) && void 0 !== Bh ? Bh : "", delete xh[Yh.l]), xh)
    }

    function Vb(hh, bh) {
      const Bh = (0, Lh.b)(bh),
        xh = Yh.h in bh && Yh.l in bh;
      return hh.filter((hh => !(0, Lh.g)(hh) || (!!xh || Bh !== hh)))
    }
    async function kb(hh, bh, xh) {
      const Vh = hh.getLobbyFiles(),
        kh = (0, dh.n)(xh, (0, Lh.p)(Vh, bh)),
        Oh = await hh.ensureJoined(bh),
        Zh = (0, Qh.A)(Oh.docKey);
      if (Oh.doc === kh) return;
      for (let Bh = 0; Bh < 100; Bh++) {
        const Bh = hh.getCollabSnapshot();
        if (Bh && (0, Qh.A)(Bh.docKey) === Zh && hh.getActivePath() === bh) {
          if (hh.replaceActiveDoc(Zh, kh)) return;
          await (0, uh.P)(40)
        } else await (0, uh.P)(40)
      }
      const {
        ChangeSet: Rh
      } = await Bh.e(364).then((() => Bh(55245))), nh = hh.getCollabSnapshot(), Th = nh && (0, Qh.A)(nh.docKey) === Zh ? nh : Oh;
      await async function(hh, bh, Bh, xh) {
        const Vh = hh.of({
            from: 0,
            to: Bh.length,
            insert: xh
          }, Bh.length),
          kh = JSON.stringify([{
            clientID: bh.clientID,
            changes: Vh.toJSON()
          }]),
          Oh = (0, Qh.A)(bh.docKey);
        kh.length <= Qh.i ? vh.gameBridge.send("sendCodeCollab", {
          Zx: Qh.b.Push,
          Rx: Oh,
          nx: bh.version,
          Tx: kh
        }) : await (0, Wh.postJsonWithMetricsCookiesAndJsonResponse)(`${bh.httpConfig.gsUrl}/code/collab-push`, oh.l["collab-push"].toBuffer({
          gameNameWithVariation: bh.httpConfig.gameNameWithVariation,
          lobbyName: bh.httpConfig.lobbyName,
          docKey: Oh,
          version: bh.version,
          updates: kh
        }), {
          retries: 0
        })
      }(Rh, Th, Th.doc, kh)
    }
    class Ob {
      constructor(hh) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = hh
      }
      async writeLobbyFiles(hh) {
        const bh = {
            ...this.bridge.getLobbyFiles()
          },
          Bh = {
            ...bh
          };
        for (const {
            path: kh,
            text: Oh
          }
          of hh) Bh[kh] = Oh;
        if (!hh.every((hh => {
            let {
              path: bh,
              text: xh
            } = hh;
            return (0, dh.n)(xh, (0, Lh.p)(Bh, bh)) === xh
          }))) return !1;
        const xh = [];
        try {
          for (const {
              path: bh,
              text: Bh
            }
            of hh) xh.push(bh), bh in this.bridge.getLobbyFiles() || (this.bridge.createFile(bh, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(bh, !0)), await kb(this.bridge, bh, Bh)
        } catch (Vh) {
          for (const hh of xh) hh in bh ? await kb(this.bridge, hh, bh[hh]).catch((bh => {
            console.error("World Code AI: couldn't put back", hh, bh)
          })) : this.bridge.deleteFile(hh);
          throw Vh
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const hh = await (0, Eh.t)(this.bridge.getStorageKey());
        return !!hh && (this.handle = hh, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(hh), !0)
      }
      async unlinkFolder() {
        const hh = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, Eh.d)(hh), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const hh = this.bridge.getStorageKey(),
          bh = await (0, Eh.s)(hh);
        return !!bh && (!!await (0, Eh.h)(bh, "readwrite") && (this.handle = bh, this.linked = !0, await (0, Eh.B)(hh, bh), await this.scaffoldLocalTypes(bh), !0))
      }
      scaffoldLocalTypes(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const xh = (await Mh(bh)).map((hh => qh.f[hh])),
              Vh = xh.map((hh => {
                var bh;
                return `${hh.name}:${Object.keys(null!==(bh=null===hh||void 0===hh?void 0:hh.files)&&void 0!==bh?bh:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === Vh) return;
            const {
              ensureLocalBloxdTypes: kh
            } = await Promise.all([Bh.e(120), Bh.e(365), Bh.e(372)]).then((() => Bh(55638)));
            await kh(hh, xh), this.scaffoldedPluginNamesKey = Vh
          } catch (xh) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", xh)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(hh) {
        this.handle && await this.scaffoldLocalTypes(this.handle, hh), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(hh)
      }
      async onDocTextChanged(hh, bh) {
        if (!this.handle) return;
        const Bh = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [hh]: bh
        })];
        this.running && (this.pendingDocText.set(hh, bh), Bh.push(this.flushDocTextToDisk())), await Promise.all(Bh)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const hh = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const bh = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [Bh, xh] of bh) this.lastSynced[Bh] !== xh && (await (0, Eh.L)(hh, Bh, xh), this.lastSynced = {
              ...this.lastSynced,
              [Bh]: xh
            })
          }
        } catch (bh) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", bh), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, Eh.x)(this.handle))
          } catch (hh) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", hh)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, Eh.h)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const bh = this.bridge.getLobbyFiles(),
              Bh = await (0, Eh.x)(this.handle);
            for (const hh of Object.keys(bh).filter(ch.b)) {
              if (Bh[hh] === Eh.n) return void this.bridge.setMessage(`Move ${hh} outside the linked folder before syncing its placeholder.`, "warning");
              Bh[hh] = ch.m
            }
            if (bb(Bh, bh)) {
              for (const hh of Object.keys(bh).filter(ch.b)) await (0, Eh.L)(this.handle, hh, ch.m);
              return this.lastSynced = {
                ...Bh
              }, void this.beginWatch()
            }
            const xh = await this.promptReconcile(function(hh) {
              return null !== (0, Lh.b)(hh)
            }(Bh));
            if ("unlink" === xh) return void await this.unlinkFolder();
            if ("dismissed" === xh) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === xh) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(Bh);
                for (const hh of Object.keys(bh).filter(ch.b)) await (0, Eh.L)(this.handle, hh, ch.m);
                this.lastSynced = {
                  ...await (0, Eh.x)(this.handle)
                }
              } else await (0, Eh.O)(this.handle, bh), this.lastSynced = {
                ...bh
              }
            } catch (hh) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", hh), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(hh) {
        return await new Promise((bh => {
          const Bh = [{
              choice: "local",
              Button: fh.c,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: fh.c,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: fh.c,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            xh = (0, gh.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, gh.jsx)(hb.e, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, gh.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: hh ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, gh.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: Bh.filter((bh => "local" !== bh.choice || hh)).map((hh => {
                  let {
                    choice: Bh,
                    Button: xh,
                    labelKey: kh,
                    descriptionKey: Oh
                  } = hh;
                  return (0, gh.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, gh.jsx)(xh, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (hh => {
                          Vh.tearDownNotification(), bh(hh)
                        })(Bh)
                      },
                      children: this.bridge.t(`codeEditor:${kh}`)
                    }), (0, gh.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${Oh}`)
                    })]
                  }, Bh)
                }))
              })]
            }),
            Vh = ah.NotificationProvider.showCustomPopup({
              body: xh,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: eh.c
            });
          Vh.getResult().then((hh => {
            "notificationTornDown" === hh && bh("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, Eh.E)(this.handle, (hh => {
          this.onDiskFilesChanged(hh)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (hh) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", hh)
        }
      }
      async onDiskFilesChanged(hh) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const bh = this.bridge.getLobbyFiles();
        let Bh = xb(hh, this.lastSynced);
        for (const kh in bh)
          if ((0, ch.b)(kh) && Bh[kh] === Eh.n) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const xh = Object.keys(Bh).filter((hh => (0, ch.b)(hh) && !(hh in bh)));
        xh.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const kh of Object.keys(bh).filter(ch.b))(kh in Bh || xh.length > 0 || !(kh in this.lastSynced)) && (Bh[kh] = ch.m);
        if (!bb(Bh, hh)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(hh, Bh), Bh = xb(await (0, Eh.x)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!bb(Bh, this.lastSynced)) {
          this.applying = !0;
          try {
            const hh = Bb(this.lastSynced, Bh);
            if (await this.pushDiskDeltaToLobby(Bh, bh), null !== this.lastLobbySeen)
              for (const Bh of [...hh.creates, ...hh.updates, ...hh.deletes])(0, ch.b)(Bh) || (Bh in bh ? this.lastLobbySeen[Bh] = bh[Bh] : delete this.lastLobbySeen[Bh]);
            this.lastSynced = {
              ...Bh
            }
          } catch (Vh) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", Vh), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(hh, bh) {
        if (this.handle) {
          for (const Bh of Object.keys(hh)) Bh in bh || await (0, Eh.z)(this.handle, Bh);
          for (const [Bh, xh] of Object.entries(bh)) hh[Bh] !== xh && await (0, Eh.L)(this.handle, Bh, xh)
        }
      }
      async applyRemoteTreeToDisk(hh) {
        if (!this.handle) return;
        const bh = this.lastLobbySeen;
        if (null === bh) return void(this.lastLobbySeen = {
          ...hh
        });
        const Bh = Object.keys(hh).filter((Bh => bh[Bh] !== hh[Bh])),
          xh = Object.keys(bh).filter((bh => !(bh in hh)));
        if (0 !== Bh.length || 0 !== xh.length) {
          this.applying = !0;
          try {
            for (const bh of [...xh, ...Bh]) try {
              if (bh in hh) await (0, Eh.L)(this.handle, bh, hh[bh]), this.lastSynced = {
                ...this.lastSynced,
                [bh]: hh[bh]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [bh]: hh[bh]
              };
              else {
                await (0, Eh.z)(this.handle, bh);
                const hh = {
                  ...this.lastSynced
                };
                delete hh[bh], this.lastSynced = hh;
                const Bh = {
                  ...this.lastLobbySeen
                };
                delete Bh[bh], this.lastLobbySeen = Bh
              }
            } catch (Vh) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", Vh), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(hh, bh) {
        const Bh = function(hh, bh) {
          const Bh = (0, Lh.b)(hh),
            xh = (0, Lh.b)(bh);
          return Bh && xh && Bh !== xh ? {
            from: Bh,
            to: xh
          } : null
        }(hh, bh);
        return !!Bh && (this.bridge.renameFile(Bh.from, Bh.to), await this.bridge.waitForLobbyPath(Bh.to, !0), !0)
      }
      async applyLocalTreeToLobby(hh) {
        var bh;
        const Bh = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), hh);
        const xh = this.bridge.getLobbyFiles(),
          Vh = Bb(xh, hh),
          kh = Vb(Vh.deletes, xh);
        for (const Rh of Vh.creates)(0, ch.b)(Rh) || (this.bridge.createFile(Rh, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Rh, !0));
        for (const Rh of kh)(0, ch.b)(Rh) || (this.bridge.deleteFile(Rh), await this.bridge.waitForLobbyPath(Rh, !1));
        if (!(0, Lh.b)(this.bridge.getLobbyFiles()) && !(0, Lh.b)(hh)) {
          if (this.bridge.createFile(Yh.h, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(Yh.h, !0), !this.handle) return;
          await (0, Eh.L)(this.handle, Yh.h, ""), hh = {
            ...hh,
            [Yh.h]: ""
          }
        }
        const Oh = this.bridge.getLobbyFiles();
        for (const Rh of Object.keys(hh))(0, ch.b)(Rh) || Oh[Rh] !== hh[Rh] && await kb(this.bridge, Rh, hh[Rh]);
        const vh = this.bridge.getLobbyFiles(),
          Zh = Bh in vh ? Bh : null !== (bh = (0, Lh.b)(vh)) && void 0 !== bh ? bh : Yh.h;
        await this.bridge.ensureJoined(Zh)
      }
      async pushDiskDeltaToLobby(hh, bh) {
        const Bh = this.bridge.getActivePath(),
          xh = await this.renameLobbyEntryIfSwitched(bh, hh) ? this.bridge.getLobbyFiles() : bh,
          Vh = Bb(this.lastSynced, hh),
          kh = Vb(Vh.deletes, xh).filter((hh => hh in xh));
        for (const Oh of Vh.creates)(0, ch.b)(Oh) || (Oh in this.bridge.getLobbyFiles() || (this.bridge.createFile(Oh, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Oh, !0)), await kb(this.bridge, Oh, hh[Oh]));
        for (const Oh of kh)(0, ch.b)(Oh) ? await this.bridge.deleteSchematic(Oh) : (this.bridge.deleteFile(Oh), await this.bridge.waitForLobbyPath(Oh, !1));
        for (const Oh of Vh.updates)(0, ch.b)(Oh) || await kb(this.bridge, Oh, hh[Oh]);
        Bh in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== Bh && await this.bridge.ensureJoined(Bh)
      }
    }
    var vb = Bh(1473);

    function Zb() {
      const {
        websocketUrl: hh,
        gameNameWithVariation: bh,
        lobbyName: Bh
      } = vh.gameBridge.latest("connectedGame");
      return {
        gsUrl: vb.clientSideServerUrls.getHttpUrlFromWebSocketUrl(hh),
        gameNameWithVariation: bh,
        lobbyName: Bh
      }
    }
    async function Rb(hh) {
      const {
        gsUrl: bh,
        gameNameWithVariation: Bh,
        lobbyName: xh
      } = Zb();
      return await (0, Wh.postBinaryWithMetricsCookiesAndCustomResponse)(`${bh}/code/schematics`, oh.Mb.schematics.toBuffer({
        gameNameWithVariation: Bh,
        lobbyName: xh,
        request: JSON.stringify(hh)
      }), {
        retries: 0
      }, Wh.HttpPayloadType.json)
    }
    var nb = Bh(395),
      ob = Bh(2240),
      Wb = Bh(39404);

    function Tb(hh) {
      let {
        path: bh,
        revision: Bh
      } = hh;
      const [Vh, kh] = (0, xh.useState)(""), [Oh, vh] = (0, xh.useState)(!1), [Zh, Rh] = (0, xh.useState)(0);
      return (0, xh.useEffect)((() => {
        let hh = !1;
        return kh(""), vh(!1), Rb({
          action: "preview",
          path: bh
        }).then((bh => {
          hh || kh(`data:image/webp;base64,${bh.previewBase64}`)
        })).catch((bh => {
          console.error("Could not load schematic preview", bh), hh || vh(!0)
        })), () => {
          hh = !0
        }
      }), [bh, Bh, Zh]), (0, gh.jsxs)("div", {
        className: "SchematicPreview",
        children: [Vh && (0, gh.jsx)("img", {
          src: Vh,
          alt: `Preview of ${bh}`
        }), !Vh && !Oh && (0, gh.jsx)(mh.c, {
          loaderType: "Secondary"
        }), Oh && (0, gh.jsxs)(gh.Fragment, {
          children: [(0, gh.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, gh.jsx)(fh.c, {
            onClick: () => {
              Rh(Zh + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var Hb = Bh(6586);

    function tb(hh) {
      var bh;
      let {
        initialPath: Bh,
        onChanged: Vh,
        onClose: kh
      } = hh;
      const Oh = "" === Bh,
        [vh, Zh] = (0, xh.useState)(null),
        [Rh, nh] = (0, xh.useState)(Bh),
        [oh, Th] = (0, xh.useState)(!1),
        [Hh, th] = (0, xh.useState)(!1),
        [Xh, Kh] = (0, xh.useState)(null),
        [mh, wh] = (0, xh.useState)(!1),
        [lh, Ch] = (0, xh.useState)(""),
        ih = (0, xh.useRef)(null),
        Yh = (0, xh.useRef)(!1),
        Qh = (0, xh.useRef)(!0);
      (0, xh.useEffect)((() => (Qh.current = !0, Rb({
        action: "state"
      }).then((hh => {
        Qh.current && Zh(hh)
      })).catch((hh => {
        console.error("Could not load schematic assets", hh), Qh.current && Ch("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        Qh.current = !1
      })), []);
      const Lh = null === vh || void 0 === vh ? void 0 : vh.assets[Bh],
        ph = Object.keys(null !== (bh = null === vh || void 0 === vh ? void 0 : vh.assets) && void 0 !== bh ? bh : {}).length,
        dh = Rh.trim(),
        Ih = dh ? (0, ch.b)(dh) ? null !== vh && void 0 !== vh && vh.assets[dh] && (Oh || dh !== Bh) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        Jh = !!dh && !Ih && (Oh ? ph < ch.f : dh !== Bh),
        Sh = mh || !vh;
      async function ah(hh) {
        if (!Yh.current && Qh.current) {
          Yh.current = !0, wh(!0), Ch("");
          try {
            const bh = await Rb({
              ...hh,
              expectedRevision: vh.revision
            });
            Vh(bh), Qh.current && kh()
          } catch (Bh) {
            var bh;
            if (console.error("Schematic asset operation failed", Bh), Qh.current) Ch(Bh instanceof nb.d ? null !== (bh = Bh.errorMessageForUser) && void 0 !== bh ? bh : Bh.message : String(Bh));
            try {
              const hh = await Rb({
                action: "state"
              });
              Vh(hh), Qh.current && Zh(hh)
            } catch (xh) {
              console.error("Could not refresh schematic assets", xh)
            }
          } finally {
            Yh.current = !1, Qh.current && wh(!1)
          }
        }
      }
      return (0, gh.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, gh.jsx)(hb.e, {
          children: Oh ? "New schematic" : oh ? "Rename schematic" : "Schematic"
        }), lh && (0, gh.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: lh
        }), !vh && !lh && (0, gh.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, gh.jsxs)("fieldset", {
          disabled: Sh,
          children: [Oh || oh ? (0, gh.jsxs)("label", {
            className: "SchematicField",
            children: [(0, gh.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, gh.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, gh.jsx)(ob.b, {
                className: "InputGenericPopupInput",
                defaultValue: Bh,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: nh
              }, oh ? "rename" : "create")
            })]
          }) : (0, gh.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: Bh
          }), (Oh || oh) && Ih && (0, gh.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: Ih
          }), Oh ? (0, gh.jsxs)(gh.Fragment, {
            children: [ph >= ch.f && (0, gh.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", ch.f, " maximum)."]
            }), Hh ? (0, gh.jsxs)(gh.Fragment, {
              children: [(0, gh.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, gh.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": Sh || !Jh,
                children: (0, gh.jsx)(Wb.e, {
                  loading: null === Xh,
                  schematics: null !== Xh && void 0 !== Xh ? Xh : [],
                  disableAutoExport: !0,
                  onSchematicPicked: hh => {
                    !Sh && Jh && ah({
                      action: "profile",
                      path: dh,
                      schematicId: hh.schematicId
                    })
                  }
                })
              }), (0, gh.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, gh.jsx)(fh.c, {
                  className: "InputGenericPopupButton",
                  disabled: Sh,
                  onClick: () => {
                    th(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, gh.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, gh.jsx)(fh.c, {
                className: "InputGenericPopupButton",
                disabled: Sh || !Jh,
                onClick: () => {
                  (0, Hb.g)(ih.current)
                },
                children: "Upload Schematic"
              }), (0, gh.jsx)(fh.c, {
                className: "InputGenericPopupButton",
                disabled: Sh || !Jh,
                onClick: () => {
                  !async function() {
                    if (th(!0), Ch(""), !Xh) try {
                      const hh = await (0, Wh.postJsonWithMetricsCookiesAndJsonResponse)(`${vb.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      Qh.current && Kh(hh)
                    } catch (hh) {
                      console.error("Could not load profile schematics", hh), Qh.current && (th(!1), Ch("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, gh.jsx)("input", {
              ref: ih,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: hh => {
                var bh;
                const Bh = null === (bh = hh.target.files) || void 0 === bh ? void 0 : bh[0];
                if (hh.target.value = "", !Bh) return;
                if (Bh.size > ch.j) return void Ch("The schematic file is too large.");
                const xh = dh;
                wh(!0);
                const Vh = new FileReader;
                Vh.onload = () => {
                  ah({
                    action: "upload",
                    path: xh,
                    base64: String(Vh.result).split(",")[1]
                  })
                }, Vh.onerror = () => {
                  console.error("Could not read schematic file", Vh.error), Qh.current && (wh(!1), Ch("Could not read the selected file."))
                }, Vh.readAsDataURL(Bh)
              }
            })]
          }) : Lh ? (0, gh.jsxs)(gh.Fragment, {
            children: [!oh && (0, gh.jsx)(Tb, {
              path: Bh,
              revision: vh.revision
            }), !oh && (0, gh.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(Lh.byteSize / 1024), " KB \xb7 ", Lh.dimensions.join(" \xd7 "), " blocks"]
            }), (0, gh.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: oh ? (0, gh.jsxs)(gh.Fragment, {
                children: [(0, gh.jsx)(fh.c, {
                  className: "InputGenericPopupButton",
                  disabled: Sh || !Jh,
                  onClick: () => {
                    ah({
                      action: "rename",
                      path: Bh,
                      newPath: dh
                    })
                  },
                  children: "Rename"
                }), (0, gh.jsx)(fh.c, {
                  className: "InputGenericPopupButton",
                  disabled: Sh,
                  onClick: () => {
                    Th(!1), nh(Bh)
                  },
                  children: "Cancel"
                })]
              }) : (0, gh.jsxs)(gh.Fragment, {
                children: [(0, gh.jsx)(fh.c, {
                  className: "InputGenericPopupButton",
                  disabled: Sh,
                  onClick: () => {
                    Th(!0)
                  },
                  children: "Rename"
                }), (0, gh.jsx)(fh.R, {
                  className: "InputGenericPopupButton",
                  disabled: Sh,
                  onClick: () => {
                    ah({
                      action: "remove",
                      path: Bh
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : vh && (0, gh.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function fb(hh) {
      if ("string" !== typeof hh) return null;
      try {
        const bh = JSON.parse(hh);
        return (0, Lh.h)(null === bh || void 0 === bh ? void 0 : bh.worldCodeEngine) && "boolean" === typeof bh.engineLocked && function(hh) {
          if (null === hh) return !0;
          const bh = null === hh || void 0 === hh ? void 0 : hh.location;
          return "string" === typeof(null === hh || void 0 === hh ? void 0 : hh.reason) && (null === bh || "string" === typeof(null === bh || void 0 === bh ? void 0 : bh.path) && Number.isInteger(bh.line))
        }(bh.fallback) ? bh : (console.error("[CodeCollab] Malformed engine settings", hh), null)
      } catch (bh) {
        return console.error("[CodeCollab] Failed to parse engine settings", bh), null
      }
    }

    function Xb(hh) {
      let {
        length: bh,
        worldCodeOtherFilesLength: Bh
      } = hh;
      const {
        t: xh,
        selectedLanguage: Vh
      } = (0, Ch.D)(), kh = void 0 !== Bh, Oh = kh ? (Zh = Bh, (vh = bh) >= (0, dh.A)(Zh) ? "full" : vh + Zh >= 48e4 ? "counter" : "none") : function(hh) {
        return hh >= dh.h ? "full" : hh >= 3e4 ? "counter" : "none"
      }(bh);
      var vh, Zh;
      const Rh = "full" === Oh ? kh ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        nh = (0, Ch.p)(Vh.code, Rh),
        oh = (kh ? dh.E : dh.h).toLocaleString(nh),
        Wh = kh ? bh + Bh : bh;
      return (0, gh.jsxs)(gh.Fragment, {
        children: ["counter" === Oh && (0, gh.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: xh(Rh, {
            length: Wh.toLocaleString(nh),
            max: oh
          })
        }), (0, gh.jsx)("div", {
          className: "full" === Oh ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === Oh && xh(Rh, {
            max: oh
          })
        })]
      })
    }

    function Kb(hh) {
      let {
        fallback: bh,
        onGoToLine: Bh
      } = hh;
      const {
        t: xh
      } = (0, Ch.D)(), {
        location: Vh
      } = bh;
      return (0, gh.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [xh("codeEditorEngine:notice", {
          reason: bh.reason
        }), Vh && (0, gh.jsxs)(gh.Fragment, {
          children: [" ", (0, gh.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              Bh(Vh.path, Vh.line)
            },
            children: xh("codeEditorEngine:goToLine", {
              line: String(Vh.line)
            })
          })]
        })]
      })
    }
    var mb = Bh(42957),
      wb = Bh(8523),
      lb = Bh(43002),
      Cb = Bh(7290),
      ib = Bh(43007),
      Yb = Bh(43009),
      Qb = Bh(43021),
      Lb = Bh(43025),
      pb = Bh(66),
      db = Bh(1114),
      Ib = Bh(43034);
    const Jb = ["chat", "console", "worldView", "docs", "ai"],
      Sb = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      ab = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      Nb = ["left", "right", "top", "bottom"];

    function gb(hh) {
      return {
        ids: [hh],
        active: hh
      }
    }
    const Fb = {
      left: [gb("chat")],
      right: [gb("worldView"), gb("docs"), gb("ai")],
      top: [],
      bottom: [gb("console")]
    };

    function sb(hh) {
      return "left" === hh || "right" === hh
    }

    function qb(hh, bh) {
      return Nb.find((Bh => hh[Bh].some((hh => hh.ids.includes(bh)))))
    }

    function zb(hh, bh) {
      return hh[qb(hh, bh)].find((hh => hh.ids.includes(bh)))
    }

    function cb(hh, bh) {
      return Object.fromEntries(Nb.map((Bh => [Bh, hh[Bh].map(bh).filter((hh => hh.ids.length > 0))])))
    }

    function Db(hh, bh) {
      const Bh = hh.ids.indexOf(bh);
      if (-1 === Bh) return hh;
      const xh = hh.ids.filter((hh => hh !== bh));
      return {
        ids: xh,
        active: hh.active === bh ? xh[Math.min(Bh, xh.length - 1)] : hh.active
      }
    }

    function jb(hh, bh, Bh) {
      if ("join" in Bh) return Bh.join === bh ? hh : cb(hh, (hh => {
        const xh = Db(hh, bh);
        return xh.ids.includes(Bh.join) ? {
          ids: [...xh.ids, bh],
          active: bh
        } : xh
      }));
      const xh = cb(hh, (hh => Db(hh, bh)));
      return xh[Bh.dock].push(gb(bh)), xh
    }

    function eb(hh, bh) {
      return zb(hh, bh).active === bh ? hh : cb(hh, (hh => hh.ids.includes(bh) ? {
        ...hh,
        active: bh
      } : hh))
    }

    function Gb(hh, bh) {
      return cb(hh, (hh => {
        const Bh = hh.ids.filter((hh => bh.includes(hh)));
        return {
          ids: Bh,
          active: Bh.includes(hh.active) ? hh.active : Bh[0]
        }
      }))
    }

    function yb(hh, bh) {
      return Nb.every((Bh => hh[Bh].length === bh[Bh].length && hh[Bh].every(((hh, xh) => {
        const Vh = bh[Bh][xh];
        return hh.active === Vh.active && hh.ids.length === Vh.ids.length && hh.ids.every(((hh, bh) => Vh.ids[bh] === hh))
      }))))
    }
    const Pb = new Qb.d("codeEditorPanelDocks", Fb, (function(hh) {
      if ("object" !== typeof hh || null === hh) return null;
      const bh = new Set,
        Bh = Object.fromEntries(Nb.map((Bh => {
          const xh = hh[Bh],
            Vh = (Array.isArray(xh) ? xh : []).flatMap((hh => {
              if ("object" !== typeof hh || null === hh) return [];
              const {
                ids: Bh,
                active: xh
              } = hh, Vh = (Array.isArray(Bh) ? Bh : []).filter((hh => !(!Jb.includes(hh) || bh.has(hh)) && (bh.add(hh), !0)));
              return 0 === Vh.length ? [] : [{
                ids: Vh,
                active: Vh.includes(xh) ? xh : Vh[0]
              }]
            }));
          return [Bh, Vh]
        })));
      for (const xh of Jb) bh.has(xh) || Bh[qb(Fb, xh)].push(gb(xh));
      return Bh
    }));

    function rb(hh) {
      Pb.set(eb(Pb.get(), hh))
    }

    function Ub(hh) {
      let {
        ids: bh,
        front: Bh,
        closers: xh,
        activate: Vh,
        onPress: kh,
        consumeClick: Oh
      } = hh;
      const {
        t: vh
      } = (0, Ch.D)();
      return (0, gh.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: bh.map((hh => {
          const bh = vh(Sb[hh]),
            Zh = xh[hh],
            Rh = "worldView" === hh && hh !== Bh;
          return (0, gh.jsxs)("div", {
            className: lh()("PanelTab", {
              Front: hh === Bh,
              Closable: !!Zh,
              Paused: Rh
            }),
            children: [(0, gh.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": hh === Bh,
              "data-pad-tab": !0,
              "data-pad-selected": hh === Bh ? "true" : "false",
              "data-pad-key": `panelTab-${hh}`,
              onPointerDown: kh && (bh => {
                kh(hh, bh)
              }),
              onClick: () => {
                Oh() || Vh(hh)
              },
              children: [kh && (0, gh.jsx)(Jh.b, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, gh.jsx)(Jh.b, {
                name: Rh ? "pause" : ab[hh]
              }), (0, gh.jsx)("span", {
                className: "PanelTabTitle",
                children: Rh ? vh("codeEditorPanels:worldPaused") : bh
              })]
            }), Zh && (0, gh.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": vh("codeEditorPanels:closeTab", {
                panel: bh
              }),
              onClick: Zh,
              children: (0, gh.jsx)(Jh.b, {
                name: "xmark"
              })
            })]
          }, hh)
        }))
      })
    }
    const Ab = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      Mb = ["ai", "docs"];

    function Eb(hh) {
      return hh.includes("console") ? "max(10rem, 45%)" : hh.some((hh => Mb.includes(hh))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function ub(hh) {
      let {
        id: bh,
        host: Bh,
        front: Vh
      } = hh;
      const kh = (0, xh.useRef)(null);
      return (0, xh.useLayoutEffect)((() => {
        const hh = kh.current;
        return hh.appendChild(Bh), () => {
          hh.removeChild(Bh)
        }
      }), [Bh]), (0, gh.jsx)("div", {
        ref: kh,
        className: lh()("CodeEditorPanelSlot", {
          Behind: !Vh
        }),
        "data-panel-id": bh
      })
    }

    function hB(hh) {
      let {
        dock: bh,
        groups: Bh,
        groupKey: xh,
        size: Vh,
        hostFor: kh,
        closers: Oh,
        worldExpanded: vh,
        movable: Zh,
        onPress: Rh,
        consumeClick: nh,
        activate: oh,
        hint: Wh
      } = hh;
      const Hh = sb(bh),
        th = Bh.some((hh => "worldView" === hh.active)),
        fh = th && vh,
        Xh = hh => Bh.some((bh => bh.ids.includes(hh)));
      return (0, gh.jsx)(Ib.c, {
        side: bh,
        defaultSize: Vh,
        covers: fh ? "always" : Xh("worldView") || Xh("ai") ? "narrow" : void 0,
        className: lh()({
          HoldsWorld: Xh("worldView")
        }),
        children: (0, gh.jsx)("div", {
          className: lh()("CodeEditorDock", Hh ? "Vertical" : "Horizontal", {
            WorldInFront: th,
            WorldExpanded: fh,
            Movable: Zh
          }),
          "data-dock": bh,
          children: Bh.map(((hh, bh) => {
            const Vh = bh === Bh.length - 1,
              vh = hh.active,
              th = hh.ids.length > 1,
              fh = "worldView" === vh && !th && Hh ? void 0 : 100 / Bh.length + "%";
            return (0, gh.jsx)(Ib.c, {
              side: Vh ? void 0 : Hh ? "top" : "left",
              defaultSize: Vh ? void 0 : fh,
              onClose: th ? void 0 : Oh[vh],
              className: lh()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === vh,
                Tabbed: th
              }),
              children: (0, gh.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": vh,
                children: [th && (0, gh.jsx)(Ub, {
                  ids: hh.ids,
                  front: vh,
                  closers: Oh,
                  activate: oh,
                  onPress: Zh ? Rh : void 0,
                  consumeClick: nh
                }), (0, gh.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: hh.ids.map((hh => (0, gh.jsx)(ub, {
                    id: hh,
                    host: kh(hh),
                    front: hh === vh
                  }, hh)))
                }), (null === Wh || void 0 === Wh ? void 0 : Wh.front) === vh && (0, gh.jsx)(Th.c, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: Wh.content
                })]
              })
            }, xh(hh))
          }))
        })
      })
    }
    const bB = 40,
      BB = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function xB(hh) {
      return [hh.left + hh.width / 2, hh.top + hh.height / 2]
    }

    function VB(hh) {
      const [bh, Bh] = xB(hh);
      return {
        left: bh - 70,
        top: Bh - 70,
        width: 140,
        height: 140
      }
    }

    function kB(hh, bh) {
      const {
        left: Bh,
        top: xh,
        width: Vh,
        height: kh
      } = hh;
      return bh ? {
        left: Bh,
        top: xh + kh / 2,
        width: Vh,
        height: kh / 2
      } : {
        left: Bh + Vh / 2,
        top: xh,
        width: Vh / 2,
        height: kh
      }
    }

    function OB(hh, bh) {
      let {
        main: Bh,
        centre: xh
      } = bh;
      if (sb(hh)) {
        const bh = .3 * xh.width;
        return {
          left: "left" === hh ? xh.left : xh.left + xh.width - bh,
          top: Bh.top,
          width: bh,
          height: Bh.height
        }
      }
      const Vh = .3 * xh.height;
      return {
        left: xh.left,
        top: "top" === hh ? xh.top : xh.top + xh.height - Vh,
        width: xh.width,
        height: Vh
      }
    }

    function vB(hh, bh, Bh, xh) {
      return sb(hh) ? Bh.codeWidth + xh - bh.width < 280 : Bh.code.height + xh - bh.height < 160
    }

    function ZB(hh, bh, Bh) {
      const [xh, Vh] = xB(bh), kh = hh.filter((hh => "worldView" !== hh));
      let Oh = null,
        vh = 1 / 0;
      for (const Zh of kh.length > 0 ? kh : hh) {
        const hh = Bh.groups[Zh];
        if (hh) {
          const [bh, Bh] = xB(hh), kh = Math.hypot(bh - xh, Bh - Vh);
          kh < vh && (Oh = Zh, vh = kh)
        }
      }
      return Oh
    }

    function RB(hh, bh, Bh, xh) {
      const Vh = Gb(hh, bh),
        kh = Nb.flatMap((hh => Vh[hh].filter((hh => !hh.ids.includes(Bh))).map((hh => hh.active)))),
        Oh = hh => Vh[hh].filter((hh => hh.ids.some((hh => hh !== Bh)))).length + 1,
        vh = qb(hh, Bh),
        Zh = 1 === Vh[vh].length && 1 === Vh[vh][0].ids.length && !!xh.docks[vh],
        Rh = hh => Zh && sb(hh) === sb(vh) ? sb(hh) ? xh.docks[vh].width : xh.docks[vh].height : 0,
        nh = Vh[vh].some((hh => 1 === hh.ids.length && hh.ids[0] === Bh)),
        oh = hh => {
          const bh = xh.docks[hh];
          if (!bh || hh === vh && nh) return !1;
          const kh = ((hh, bh) => {
            const kh = Vh[hh].findIndex((hh => hh.ids.includes("worldView"))),
              Oh = Vh[hh][kh],
              vh = null === Oh || void 0 === Oh ? void 0 : Oh.ids.filter((hh => hh !== Bh));
            return sb(hh) && "worldView" !== Bh && "worldView" === (null === vh || void 0 === vh ? void 0 : vh.join()) ? 1 === Oh.ids.length && kh < Vh[hh].length - 1 ? xh.groups.worldView.height : Math.min(9 * bh.width / 16, bh.height / 2) : 0
          })(hh, bh);
          return ((sb(hh) ? bh.height : bh.width) - kh) / (Oh(hh) - (kh > 0 ? 1 : 0)) < 160
        },
        Wh = [],
        Th = (kh, Oh) => {
          var vh;
          Oh ? Wh.push({
            ...kh,
            place: {
              join: Oh
            },
            preview: xh.groups[Oh],
            keepsCodeRoom: !0
          }) : (vh = kh.place, yb(Gb(jb(hh, Bh, vh), bh), Vh) || Wh.push({
            ...kh,
            keepsCodeRoom: !1
          }))
        },
        [Hh, th] = xB(xh.main),
        [fh, Xh] = xB(xh.code),
        Kh = {
          left: [xh.main.left + 10 + 20, th],
          right: [xh.main.left + xh.main.width - 10 - 20, th],
          top: [Hh, xh.main.top + 10 + 20],
          bottom: [Hh, xh.main.top + xh.main.height - 10 - 20]
        };
      for (const mh of Nb) {
        const hh = {
            dock: mh
          },
          bh = xh.docks[mh],
          Bh = Oh(mh) > 1 && bh ? kB(bh, sb(mh)) : OB(mh, xh),
          vh = (0 === Vh[mh].length ? vB(mh, Bh, xh, Rh(mh)) : oh(mh)) ? ZB(kh, Bh, xh) : null,
          [Zh, nh] = BB[mh];
        Th({
          key: `edge-${mh}`,
          kind: "edge",
          arrow: mh,
          x: Kh[mh][0],
          y: Kh[mh][1],
          place: hh,
          preview: Bh
        }, vh), Th({
          key: `compass-${mh}`,
          kind: "compass",
          arrow: mh,
          x: fh + 44 * Zh,
          y: Xh + 44 * nh,
          place: hh,
          preview: Bh
        }, vh)
      }
      for (const mh of kh) {
        const hh = xh.groups[mh];
        if (hh) {
          const [bh, Bh] = xB(hh);
          Wh.push({
            key: `tab-${mh}`,
            kind: "tab",
            arrow: null,
            x: bh,
            y: Bh,
            place: {
              join: mh
            },
            preview: hh,
            keepsCodeRoom: !1
          })
        }
      }
      return Wh
    }

    function nB(hh, bh, Bh) {
      var xh, Vh;
      return null !== (xh = null !== (Vh = hh.find((hh => Math.abs(bh - hh.x) <= 20 && Math.abs(Bh - hh.y) <= 20))) && void 0 !== Vh ? Vh : hh.find((hh => "tab" === hh.kind && (hh => {
        let {
          left: xh,
          top: Vh,
          width: kh,
          height: Oh
        } = hh;
        return bh >= xh && bh <= xh + kh && Bh >= Vh && Bh <= Vh + Oh
      })(hh.preview)))) && void 0 !== xh ? xh : null
    }
    const oB = {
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

    function WB(hh) {
      let {
        drag: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)(), {
        main: xh,
        guides: Vh,
        target: kh
      } = bh, Oh = hh => ({
        left: hh.left - xh.left,
        top: hh.top - xh.top,
        width: hh.width,
        height: hh.height
      }), vh = Vh.some((hh => "compass" === hh.kind)), Zh = bh.x - xh.left > xh.width - 200;
      return (0, gh.jsxs)("div", {
        className: "PanelDockGuides",
        children: [kh && (0, gh.jsx)("div", {
          className: "PanelDockPreview",
          style: Oh(kh.preview)
        }), vh && (0, gh.jsx)(Th.c, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: Oh(VB(bh.code))
        }), Vh.map((hh => {
          const bh = hh.arrow && oB[hh.arrow];
          return (0, gh.jsxs)("div", {
            className: lh()("PanelDockGuide", `PanelDockGuide-${hh.kind}`, {
              Targeted: hh === kh
            }),
            style: Oh({
              left: hh.x - 20,
              top: hh.y - 20,
              width: bB,
              height: bB
            }),
            children: [bh && (0, gh.jsx)(Jh.b, {
              name: bh.name,
              flip: bh.flip
            }), !bh && (0, gh.jsx)(Jh.b, {
              name: "layer-group"
            })]
          }, hh.key)
        })), (0, gh.jsxs)(Th.c, {
          level: 2,
          className: lh()("PanelDockDragLabel", {
            Left: Zh
          }),
          style: {
            left: bh.x - xh.left,
            top: bh.y - xh.top
          },
          children: [Bh(Sb[bh.id]), kh && "join" in kh.place && (0, gh.jsx)("div", {
            className: "PanelDockDragNote",
            children: Bh(kh.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: Bh(Sb[kh.place.join])
            })
          })]
        })]
      })
    }
    var TB = Bh(2234),
      HB = Bh(47),
      tB = Bh(2129),
      fB = Bh(7411);

    function XB(hh, bh) {
      (0, xh.useEffect)((() => {
        if (!hh) return;
        const Bh = hh => {
          if ("Escape" === hh.key) {
            if (!(0, tB.y)(bh)) return;
            hh.stopPropagation(), hh.preventDefault(), bh()
          } else Bh = hh.code, Object.entries(Kh.A).some((hh => {
            let [bh, xh] = hh;
            const Vh = HB.e[bh];
            return Vh.includes("ui") && !Vh.includes("core") && xh.includes(Bh)
          })) && !(0, fB.j)(hh.target) && hh.preventDefault();
          var Bh
        };
        window.addEventListener("keydown", Bh, !0);
        const xh = (0, tB.s)(bh);
        return () => {
          window.removeEventListener("keydown", Bh, !0), xh()
        }
      }), [hh, bh])
    }

    function KB(hh) {
      const {
        left: bh,
        top: Bh,
        width: xh,
        height: Vh
      } = hh.getBoundingClientRect();
      return {
        left: bh,
        top: Bh,
        width: xh,
        height: Vh
      }
    }

    function mB(hh) {
      var bh, Bh;
      const xh = KB(hh.querySelector(".CodeEditorCentreRow")),
        Vh = {
          main: KB(hh),
          centre: KB(hh.querySelector(".CodeEditorCentre")),
          code: xh,
          codeWidth: xh.width - (null !== (bh = null === (Bh = hh.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Bh ? void 0 : Bh.getBoundingClientRect().width) && void 0 !== bh ? bh : 0),
          docks: {},
          groups: {}
        };
      for (const kh of hh.querySelectorAll("[data-dock]")) Vh.docks[kh.dataset.dock] = KB(kh);
      for (const kh of hh.querySelectorAll("[data-group-front]")) Vh.groups[kh.dataset.groupFront] = KB(kh);
      return Vh
    }

    function wB(hh, bh, Bh) {
      const [Vh, kh] = (0, xh.useState)(null), Oh = (0, xh.useRef)({
        layout: hh,
        shown: bh,
        onDrop: Bh
      });
      Oh.current = {
        layout: hh,
        shown: bh,
        onDrop: Bh
      };
      const vh = (0, xh.useRef)(null),
        Zh = (0, xh.useRef)(!1);
      XB(null !== Vh, (0, xh.useCallback)((() => {
        var hh;
        null === (hh = vh.current) || void 0 === hh || hh.call(vh)
      }), []));
      const Rh = (0, xh.useCallback)(((hh, bh) => {
        if (0 !== bh.button || vh.current) return;
        bh.preventDefault();
        const Bh = bh.currentTarget,
          xh = Bh.closest(".CodeEditorMainArea"),
          {
            pointerId: Vh,
            clientX: Rh,
            clientY: nh
          } = bh;
        let oh = null;
        Zh.current = !1;
        const Wh = bh => {
            if (bh.pointerId === Vh) {
              if (!oh) {
                if (Math.hypot(bh.clientX - Rh, bh.clientY - nh) < 6) return;
                const {
                  layout: Bh,
                  shown: Vh
                } = Oh.current, kh = mB(xh);
                oh = {
                  id: hh,
                  x: 0,
                  y: 0,
                  main: kh.main,
                  code: kh.code,
                  guides: RB(Bh, Vh, hh, kh),
                  target: null
                }, Zh.current = !0, (0, TB.m)()
              }
              bh.preventDefault(), oh = {
                ...oh,
                x: bh.clientX,
                y: bh.clientY,
                target: nB(oh.guides, bh.clientX, bh.clientY)
              }, kh(oh)
            }
          },
          Th = bh => {
            if (bh.pointerId !== Vh) return;
            const Bh = oh && nB(oh.guides, bh.clientX, bh.clientY);
            fh(), th(), Bh && Oh.current.onDrop(hh, Bh.place, Bh.keepsCodeRoom)
          },
          Hh = hh => {
            hh.pointerId === Vh && Xh()
          },
          th = () => {
            setTimeout((() => {
              Zh.current = !1
            }))
          },
          fh = () => {
            vh.current = null, window.removeEventListener("pointermove", Wh), window.removeEventListener("pointerup", Th), window.removeEventListener("lostpointercapture", Hh), Bh.isConnected && Bh.hasPointerCapture(Vh) && Bh.releasePointerCapture(Vh), kh(null)
          },
          Xh = () => {
            fh(), Zh.current && window.addEventListener("pointerup", th, {
              once: !0
            })
          };
        vh.current = Xh, Bh.setPointerCapture(Vh), window.addEventListener("pointermove", Wh), window.addEventListener("pointerup", Th), window.addEventListener("lostpointercapture", Hh)
      }), []);
      return {
        drag: Vh,
        press: Rh,
        consumeClick: (0, xh.useCallback)((() => Zh.current), [])
      }
    }

    function lB() {
      const hh = (0, db.k)(Ib.g),
        [bh, Bh] = (0, Qb.v)(Pb),
        xh = hh ? Fb : bh,
        Vh = yb(xh, Fb) ? null : () => {
          Bh(Fb)
        };
      return {
        narrow: hh,
        layout: xh,
        setLayout: Bh,
        reset: Vh
      }
    }

    function CB(hh) {
      const {
        layout: bh
      } = lB();
      return function(hh, bh) {
        const Bh = Gb(hh, bh);
        return Nb.flatMap((hh => Bh[hh].map((hh => hh.active))))
      }(bh, hh)
    }

    function iB(hh) {
      let {
        panels: bh,
        worldExpanded: Bh,
        children: Vh
      } = hh;
      const {
        t: kh
      } = (0, Ch.D)(), {
        narrow: Oh,
        layout: vh,
        setLayout: Zh
      } = lB(), Rh = !Oh && !Bh, nh = Jb.filter((hh => !1 !== bh[hh])), oh = hh => bh[hh], [Wh] = (0, xh.useState)((() => new Map)), Th = (0, xh.useRef)(vh), Hh = (0, xh.useRef)(null);
      yb(Th.current, vh) || (Hh.current ??= function(hh) {
        const bh = [],
          Bh = document.activeElement;
        let xh = null;
        for (const Vh of hh) {
          for (const hh of Vh.querySelectorAll("*")) 0 === hh.scrollTop && 0 === hh.scrollLeft || bh.push([hh, hh.scrollTop, hh.scrollLeft]);
          Bh instanceof HTMLElement && Vh.contains(Bh) && (xh = () => Bh)
        }
        return () => {
          var hh, Bh;
          for (const [xh, Vh, kh] of bh) xh.scrollTop = Vh, xh.scrollLeft = kh;
          null === (hh = xh) || void 0 === hh || null === (Bh = hh()) || void 0 === Bh || Bh.focus({
            preventScroll: !0
          })
        }
      }(Wh.values())), (0, xh.useLayoutEffect)((() => {
        var hh;
        Th.current = vh, null === (hh = Hh.current) || void 0 === hh || hh.call(Hh), Hh.current = null
      }), [vh]);
      const [th, fh] = (0, xh.useState)(null);
      (0, xh.useEffect)((() => {
        if (!th) return;
        const hh = setTimeout((() => {
          fh(null)
        }), 5e3);
        return () => {
          clearTimeout(hh)
        }
      }), [th]);
      const Xh = (0, xh.useCallback)(((hh, bh) => {
          fh({
            front: hh,
            content: kh("codeEditorPanels:joinedForCode", {
              panel: kh(Sb[hh]),
              group: kh(Sb[bh])
            })
          })
        }), [kh]),
        Kh = (0, xh.useCallback)(((hh, bh, Bh) => {
          Zh(jb(Pb.get(), hh, bh)), Bh && "join" in bh && Xh(hh, bh.join)
        }), [Zh, Xh]),
        {
          drag: mh,
          press: wh,
          consumeClick: ih
        } = wB(vh, nh, Kh),
        Yh = (0, xh.useRef)(null);
      Yh.current = (hh, bh) => {
        const Bh = bh.target;
        Rh && Bh.closest("[data-panel-drag]") && !Bh.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && wh(hh, bh)
      };
      const Qh = hh => {
          let bh = Wh.get(hh);
          return bh || (bh = document.createElement("div"), bh.className = "CodeEditorPanelHost", bh.addEventListener("pointerdown", (bh => {
            Yh.current(hh, bh)
          })), Wh.set(hh, bh)), bh
        },
        Lh = (hh, bh) => {
          const Bh = function(hh, bh, Bh, xh) {
            const Vh = qb(hh, Bh),
              kh = Gb(hh, bh)[Vh],
              Oh = xh.groups[Bh];
            if (!kh.some((hh => 1 === hh.ids.length && hh.ids[0] === Bh)) || !Oh) return null;
            const vh = sb(Vh);
            return (kh.length > 1 ? (vh ? Oh.height : Oh.width) < 160 : vh ? xh.codeWidth < 280 : xh.code.height < 160) ? ZB(Object.keys(xh.groups).filter((hh => hh !== Bh)), Oh, xh) : null
          }(bh, nh, hh, mB(Qh(hh).closest(".CodeEditorMainArea")));
          return Bh ? (Xh(hh, Bh), jb(bh, hh, {
            join: Bh
          })) : bh
        },
        ph = (0, xh.useRef)(null),
        dh = nh.join();
      (0, xh.useLayoutEffect)((() => {
        const hh = ph.current;
        ph.current = nh;
        const bh = nh.filter((bh => hh && !hh.includes(bh)));
        if (Oh || 0 === bh.length) return;
        const Bh = Pb.get(),
          xh = bh.reduce(eb, Bh),
          Vh = 1 === bh.length ? Lh(bh[0], xh) : xh;
        yb(Vh, Bh) || Zh(Vh)
      }), [dh, Oh]);
      const Ih = Object.fromEntries(nh.map((hh => [hh, oh(hh).close]))),
        Jh = Gb(vh, nh),
        Sh = hh => zb(vh, hh.ids[0]).ids[0],
        ah = function(hh) {
          const bh = bh => hh[bh].flatMap((hh => hh.ids)),
            Bh = hh => {
              const Bh = bh(hh);
              return Bh.length > 0 ? Ab.find((hh => {
                let [bh] = hh;
                return Bh.includes(bh)
              }))[1] : "0px"
            },
            xh = bh("left").some((hh => "chat" !== hh));
          return {
            left: Bh("left"),
            right: xh ? `min(${Bh("right")}, calc(70% - ${Bh("left")}))` : Bh("right"),
            top: Eb(bh("top")),
            bottom: Eb(bh("bottom"))
          }
        }(Jh),
        Nh = hh => Jh[hh].length > 0 && (0, gh.jsx)(hB, {
          dock: hh,
          groups: Jh[hh],
          groupKey: Sh,
          size: ah[hh],
          hostFor: Qh,
          closers: Ih,
          worldExpanded: Bh,
          movable: Rh,
          onPress: wh,
          consumeClick: ih,
          activate: rb,
          hint: th
        });
      return (0, gh.jsxs)(gh.Fragment, {
        children: [Nh("left"), (0, gh.jsxs)("div", {
          className: lh()("CodeEditorCentre", {
            HoldsWorld: [...Jh.top, ...Jh.bottom].some((hh => hh.ids.includes("worldView")))
          }),
          children: [Nh("top"), (0, gh.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: Vh
          }), Nh("bottom")]
        }), Nh("right"), mh && (0, gh.jsx)(WB, {
          drag: mh
        }), nh.map((hh => (0, pb.createPortal)(oh(hh).content, Qh(hh), hh)))]
      })
    }

    function YB(hh) {
      let {
        label: bh,
        hint: Bh
      } = hh;
      return (0, gh.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, gh.jsx)("span", {
          children: bh
        }), (0, gh.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: Bh
        })]
      })
    }

    function QB(hh) {
      let {
        label: bh,
        hint: Bh,
        checked: xh,
        onChange: Vh
      } = hh;
      return (0, gh.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, gh.jsx)(YB, {
          label: bh,
          hint: Bh
        }), (0, gh.jsx)(Cb.c, {
          checked: xh,
          onChange: hh => {
            Vh(hh.target.checked)
          }
        })]
      })
    }

    function LB(hh) {
      let {
        setting: bh,
        label: Bh,
        hint: xh
      } = hh;
      const [Vh, kh] = (0, Qb.v)(bh);
      return (0, gh.jsx)(QB, {
        label: Bh,
        hint: xh,
        checked: Vh,
        onChange: kh
      })
    }

    function pB() {
      const {
        t: hh
      } = (0, Ch.D)(), bh = (0, lb.b)(), Bh = (0, lb.f)();
      return bh ? (0, gh.jsx)(gh.Fragment, {
        children: ["logs", "errors"].map((xh => {
          var Vh;
          const kh = mb.m[xh],
            Oh = bh.state.rules.find((hh => hh.key === kh));
          return Oh ? (0, gh.jsx)(QB, {
            label: hh("logs" === xh ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: hh("codeEditorConsole:inChatHint"),
            checked: null !== (Vh = Bh.get(kh)) && void 0 !== Vh ? Vh : !0 === Oh.value,
            onChange: hh => {
              Bh.hold(kh, hh, bh.send({
                type: "setRule",
                key: kh,
                value: hh
              }, `rule:${kh}`))
            }
          }, kh) : null
        }))
      }) : null
    }

    function dB() {
      const {
        t: hh
      } = (0, Ch.D)(), {
        reset: bh
      } = lB();
      return bh ? (0, gh.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, gh.jsx)(YB, {
          label: hh("codeEditorPanels:panelLayout"),
          hint: hh("codeEditorPanels:panelLayoutHint")
        }), (0, gh.jsx)(fh.f, {
          className: "CodeEditorButton",
          onClick: bh,
          children: hh("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function IB(hh) {
      let {
        engine: bh,
        onSetEngine: Bh,
        aiHints: xh,
        isWorldCode: Vh,
        variation: kh
      } = hh;
      const {
        t: Oh
      } = (0, Ch.D)(), [vh] = (0, Qb.v)(Qb.h), {
        answer: Zh,
        hasPlayer: Rh
      } = (0, Yb.d)(ib.h);
      return (0, gh.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, gh.jsx)(hb.e, {
          children: Oh("codeEditor:moreOptions")
        }), bh && (0, gh.jsx)(QB, {
          label: Oh("codeEditorEngine:toggle"),
          hint: Oh("codeEditorEngine:toggleHint"),
          checked: "ses" === bh,
          onChange: hh => {
            Bh(hh ? "ses" : "quickjs")
          }
        }), xh && (0, gh.jsx)(QB, {
          label: Oh("codeEditorAiHints:toggle"),
          hint: Oh("codeEditorAiHints:toggleHint"),
          checked: xh.shown,
          onChange: xh.setShown
        }), xh && Rh && (0, gh.jsx)(QB, {
          label: Oh("aiHelperSafetyCheck:toggle"),
          hint: Oh("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === Zh,
          onChange: Lb.f
        }), xh && Qb.h.canChange && (0, gh.jsx)(QB, {
          label: Oh("codeEditorAiKeySafetyCheck:toggle"),
          hint: Oh("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: vh,
          onChange: Lb.c
        }), (0, gh.jsx)(LB, {
          setting: Qb.k,
          label: Oh("codeEditorConsole:errorNotes"),
          hint: Oh("codeEditorConsole:errorNotesHint")
        }), (0, gh.jsx)(LB, {
          setting: Qb.p,
          label: Oh("codeEditorConsole:logNotes"),
          hint: Oh("codeEditorConsole:logNotesHint")
        }), Vh && (0, gh.jsx)(LB, {
          setting: Qb.t,
          label: Oh("codeEditorWhatRan:toggle"),
          hint: Oh("codeEditorWhatRan:toggleHint")
        }), (0, gh.jsx)(pB, {}), (0, gh.jsx)(dB, {}), kh && (0, gh.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, gh.jsx)(wb.e, {
            label: "codeEditor:variationLabel",
            children: (0, gh.jsx)(ob.b, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: kh.name,
              onValueChange: kh.setName,
              onEnter: kh.reload
            })
          }), (0, gh.jsx)(fh.G, {
            className: "CodeEditorButton",
            onClick: kh.reload,
            children: Oh("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var JB = Bh(1815),
      SB = Bh(39538),
      aB = Bh(39541);

    function NB(hh) {
      let {
        close: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)(), xh = [{
        name: Bh("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: Bh("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: Bh("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, gh.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, gh.jsx)(hb.e, {
          children: Bh("codeEditor:tutorialsTitle")
        }), (0, gh.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: xh.map((hh => (0, gh.jsx)(fh.c, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              bh(), (0, aB.N)(hh.tutorial)
            },
            children: hh.name
          }, hh.tutorial)))
        })]
      })
    }
    var gB = Bh(34);

    function FB() {
      const {
        t: hh
      } = (0, Ch.D)();
      return (0, gh.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, gh.jsx)("p", {
          children: hh("winterGameJam:enter")
        }), (0, gh.jsx)("p", {
          children: hh("winterGameJam:prize")
        })]
      })
    }
    const sB = "winterGameJamPopupShown",
      qB = ["welcome", "docsOverview", "aiHelperOverview"];

    function zB(hh) {
      let {
        onExport: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)(), Vh = (0, xh.useRef)(null), kh = (0, xh.useRef)(bh);
      kh.current = bh;
      const Oh = () => {
        gB.e.setItem(sB, !0), Vh.current = function(hh) {
          let {
            onPublish: bh
          } = hh;
          return ah.NotificationProvider.showCustomPopup({
            body: hh => (0, gh.jsx)(Sh.l, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, gh.jsx)(FB, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  hh(), bh()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: eh.c
          })
        }({
          onPublish: () => {
            kh.current("Holiday")
          }
        })
      };
      return (0, xh.useEffect)((() => {
        const hh = () => {
          !0 === gB.e.getItem(sB) || qB.some((hh => null !== (0, aB.p)(hh))) || ah.NotificationProvider.hasPopup() || Oh()
        };
        let bh = setTimeout(hh, 0);
        const Bh = () => {
            clearTimeout(bh), bh = setTimeout(hh, 0)
          },
          xh = (0, aB.R)(Bh),
          kh = ah.NotificationProvider.subscribePopupChanges(Bh);
        return () => {
          var hh;
          clearTimeout(bh), xh(), kh(), null === (hh = Vh.current) || void 0 === hh || hh.tearDownNotification()
        }
      }), []), (0, gh.jsxs)(fh.c, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: Bh("winterGameJam:button"),
        onClick: Oh,
        children: [(0, gh.jsx)(Jh.b, {
          name: "snowflake"
        }), (0, gh.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: Bh("winterGameJam:button")
        })]
      })
    }
    var cB = Bh(757),
      DB = Bh(2601),
      jB = Bh(42773),
      eB = Bh(3770);
    const GB = (0, xh.forwardRef)((function(hh, bh) {
      let {
        value: Bh,
        onChange: xh,
        onSubmit: Vh,
        placeholder: kh,
        maxLength: Oh,
        rows: vh = 2,
        allowNewLines: Zh = !1,
        onKeyDown: Rh,
        before: nh
      } = hh;
      const {
        t: oh
      } = (0, Ch.D)(), Wh = "" !== Bh.trim(), Th = () => {
        Wh && Vh()
      };
      return (0, gh.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [nh, (0, gh.jsx)("textarea", {
          ref: bh,
          className: "PanelPromptInput",
          value: Bh,
          maxLength: Oh,
          rows: vh,
          placeholder: kh,
          spellCheck: !1,
          autoComplete: "off",
          onChange: hh => {
            xh(Zh ? hh.target.value : hh.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: hh => {
            hh.nativeEvent.isComposing || 229 === hh.nativeEvent.keyCode ? hh.stopPropagation() : "Escape" !== hh.key && (hh.stopPropagation(), null === Rh || void 0 === Rh || Rh(hh), hh.defaultPrevented || "Enter" !== hh.key || Zh && hh.shiftKey || (hh.preventDefault(), Th()))
          }
        }), (0, gh.jsx)(fh.c, {
          className: "PanelPromptSend",
          disabled: !Wh,
          onClick: Th,
          ariaLabel: oh("codeEditorPanels:send"),
          children: (0, gh.jsx)(Jh.b, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function yB(hh) {
      let {
        inputRef: bh
      } = hh;
      const {
        t: Bh
      } = (0, Ch.D)(), {
        messages: Vh,
        reportedPlayers: kh,
        channel: Oh
      } = (0, eB.n)(), [vh, Zh] = (0, xh.useState)(""), Rh = (0, xh.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, gh.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, gh.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, gh.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: Bh("codeEditorChat:title")
          })
        }), 0 === Vh.length ? (0, gh.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: Bh("codeEditorChat:empty")
        }) : (0, gh.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, gh.jsx)(jB.b, {
            messages: Vh,
            reportedPlayers: kh
          })
        }), (0, gh.jsx)(GB, {
          ref: bh,
          value: vh,
          onChange: Zh,
          onSubmit: () => {
            (0, eB.m)(vh), Zh(""), Rh.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: Ih.pc,
          rows: 1,
          placeholder: Oh ? Bh("touchOnly" === (0, cB.b)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: Oh.channelName
          }) : Bh("codeEditorChat:placeholder"),
          before: Oh && (0, gh.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: Oh.elementBgColor
            },
            onClick: () => {
              eB.b.selectNextChannel(), bh.current.focus()
            },
            children: (0, gh.jsx)(DB.c, {
              text: Oh.elementContent
            })
          }),
          onKeyDown: hh => {
            const bh = vh === Rh.current.text;
            if ("ArrowUp" !== hh.key && "ArrowDown" !== hh.key || !bh && "" !== vh) "Tab" === hh.key && !hh.shiftKey && Oh && (hh.preventDefault(), eB.b.selectNextChannel());
            else {
              hh.preventDefault();
              const Bh = bh ? Rh.current.stepsBack : 0;
              Rh.current = (0, eB.i)(Bh + ("ArrowUp" === hh.key ? 1 : -1)), Zh(Rh.current.text)
            }
          }
        })]
      })
    }
    var PB = Bh(19),
      rB = Bh(2607),
      UB = Bh(1594);
    class AB {
      constructor(hh, bh, Bh) {
        this.measure = hh, this.apply = bh, this.now = Bh, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var hh, bh;
        return null !== (hh = null === (bh = this.last) || void 0 === bh ? void 0 : bh.rect) && void 0 !== hh ? hh : null
      }
      sync() {
        const hh = function(hh) {
          const bh = Math.round(hh.left),
            Bh = Math.round(hh.top);
          return {
            left: bh,
            top: Bh,
            width: Math.round(hh.right) - bh,
            height: Math.round(hh.bottom) - Bh
          }
        }(this.measure());
        if (hh.width <= 0 || hh.height <= 0) return;
        const bh = this.now(),
          Bh = this.last;
        let xh = {
          width: hh.width,
          height: hh.height
        };
        null === Bh || hh.width === Bh.rect.width && hh.height === Bh.rect.height || (this.resizing = bh - this.resizedAt < 100, this.resizedAt = bh);
        const Vh = null !== Bh && this.resizing && bh - this.resizedAt < 100 && (hh.width !== Bh.bufferSize.width || hh.height !== Bh.bufferSize.height);
        Vh && (this.stretchedAt ??= bh), Vh && bh - this.stretchedAt < 250 ? xh = Bh.bufferSize : this.stretchedAt = null;
        const kh = {
          rect: hh,
          bufferSize: xh
        };
        var Oh, vh;
        null !== Bh && (vh = kh, (Oh = Bh).rect.left === vh.rect.left && Oh.rect.top === vh.rect.top && Oh.rect.width === vh.rect.width && Oh.rect.height === vh.rect.height && Oh.bufferSize.width === vh.bufferSize.width && Oh.bufferSize.height === vh.bufferSize.height) || (this.last = kh, this.apply(kh))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function MB(hh) {
      const {
        style: bh
      } = document.documentElement;
      for (const [Bh, xh] of [
          ["--worldViewLeft", null === hh || void 0 === hh ? void 0 : hh.left],
          ["--worldViewTop", null === hh || void 0 === hh ? void 0 : hh.top],
          ["--worldViewWidth", null === hh || void 0 === hh ? void 0 : hh.width],
          ["--worldViewHeight", null === hh || void 0 === hh ? void 0 : hh.height]
        ]) void 0 === xh ? bh.removeProperty(Bh) : bh.setProperty(Bh, `${xh}px`)
    }
    var EB = Bh(1578);

    function uB(hh) {
      return (0, EB.u)().some((bh => bh !== hh))
    }

    function hx(hh, bh) {
      return hh.map((hh => bh ? String(hh) : hh.toFixed(1))).join(", ")
    }

    function bx(hh) {
      let {
        freeCamera: bh,
        picking: Bh,
        hovered: Vh
      } = hh;
      const {
        t: kh
      } = (0, Ch.D)(), Oh = (0, xh.useRef)(null), Zh = (0, xh.useRef)(null);
      return (0, xh.useEffect)((() => {
        const hh = (hh, bh) => {
            hh.textContent !== bh && (hh.textContent = bh)
          },
          Bh = () => {
            const Bh = bh ? vh.gameBridge.lookup("freeCameraPos", null) : null;
            hh(Oh.current, hx(null !== Bh && void 0 !== Bh ? Bh : vh.gameBridge.lookup("localPos", null), !1));
            const xh = vh.gameBridge.lookup("targetedBlockPos", null);
            hh(Zh.current, xh ? hx(xh, !0) : "-")
          };
        return Bh(), (0, UB.Gb)(Bh)
      }), [bh]), (0, gh.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, gh.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: kh(bh ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, gh.jsx)("span", {
          ref: Oh
        }), (0, gh.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: kh("codeEditorWorld:lookingAt")
        }), (0, gh.jsx)("span", {
          ref: Zh,
          hidden: Bh
        }), Bh && (0, gh.jsxs)(gh.Fragment, {
          children: [(0, gh.jsx)("span", {
            children: Vh ? hx(Vh.pos, !0) : "-"
          }), Vh && (0, gh.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: Vh.name
          })]
        })]
      })
    }
    var Bx = Bh(43039),
      xx = Bh(1943);

    function Vx(hh) {
      const bh = hh.currentTarget.getBoundingClientRect();
      return {
        x: (hh.clientX - bh.left) / bh.width,
        y: (hh.clientY - bh.top) / bh.height
      }
    }

    function kx(hh) {
      const [bh, Bh] = (0, xh.useState)(!1), [Vh, kh] = (0, xh.useState)(null), Oh = (0, xh.useRef)(null);
      (0, xh.useEffect)((() => {
        if (!bh) return;
        let hh = null,
          Bh = null,
          xh = 1 / 0;
        const Vh = (0, UB.Cb)((bh => {
          xh += bh;
          const Vh = Oh.current;
          if (Vh === Bh && xh < 100) return;
          Bh = Vh, xh = 0;
          const Zh = Vh && vh.gameBridge.lookup("blockAtViewPoint", Vh);
          var Rh, nh;
          (Rh = Zh) === (nh = hh) || null !== Rh && null !== nh && Rh.name === nh.name && (0, Bx.i)(Rh.pos, nh.pos) && (0, Bx.i)(Rh.normal, nh.normal) || (hh = Zh, kh(Zh), vh.gameBridge.send("setBlockHighlight", Zh))
        }));
        return () => {
          Vh(), null !== hh && vh.gameBridge.send("setBlockHighlight", null), kh(null)
        }
      }), [bh]);
      const Zh = (0, xh.useCallback)((() => {
        Bh(!1)
      }), []);
      XB(bh, Zh);
      const Rh = xh => {
          if (!bh) return;
          const Vh = vh.gameBridge.lookup("blockAtViewPoint", Vx(xh));
          null !== Vh && (Bh(!1), hh(Vh.pos))
        },
        nh = bh ? (0, xx.f)(Rh, "pointerup") : null,
        oh = {
          onPointerDown: hh => {
            null === nh || void 0 === nh || nh.onPointerDown(hh)
          },
          onPointerMove: hh => {
            Oh.current = Vx(hh)
          },
          onPointerLeave: () => {
            Oh.current = null
          },
          onPointerUp: null === nh || void 0 === nh ? void 0 : nh.onPointerUp,
          onClick: hh => {
            "pointerType" in hh.nativeEvent && "touch" === hh.nativeEvent.pointerType || Rh(hh)
          }
        };
      return {
        picking: bh,
        setPicking: Bh,
        hovered: Vh,
        slotHandlers: oh
      }
    }

    function Ox(hh) {
      vh.gameBridge.send("setFreeCameraMovesFly", hh)
    }

    function vx(hh) {
      let {
        shown: bh,
        inView: Bh,
        setShown: Vh,
        canInsertCode: vh,
        unlock: Zh
      } = hh;
      const {
        t: Rh
      } = (0, Ch.D)(), {
        isTouchScreen: oh
      } = (0, PB.m)(["isTouchScreen"]), Wh = (0, xh.useRef)(null), Th = (0, xh.useCallback)((() => {
        var hh;
        null === (hh = Wh.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === hh || hh.focus()
      }), []), {
        control: Hh,
        take: Xh,
        release: Kh,
        blocked: mh
      } = function(hh, bh) {
        const [Bh, Vh] = (0, xh.useState)("none"), kh = (0, xh.useRef)("none"), [vh, Zh] = (0, xh.useState)(!1), Rh = hh => {
          kh.current = hh, Vh(hh)
        }, nh = (0, xh.useCallback)((() => {
          const Bh = kh.current;
          "none" !== Bh && (Rh("none"), (0, EB.C)(bh.request), "mouse" === Bh && hh())
        }), [hh, bh]), oh = (0, xh.useCallback)((hh => {
          uB(bh.request) ? Zh(!0) : (Rh("mouse" === hh && "touchOnly" !== (0, cB.b)() ? "mouse" : "touch"), (0, EB.y)(bh.request))
        }), [bh]);
        return (0, Oh.h)("pointerLockUpdate", (hh => {
          hh && "touch" === kh.current && "touchOnly" !== (0, cB.b)() ? Rh("mouse") : hh || "mouse" !== kh.current || nh()
        })), (0, xh.useEffect)((() => {
          if (!vh) return;
          const hh = () => {
            uB(bh.request) || Zh(!1)
          };
          return hh(), (0, EB.n)(hh)
        }), [vh, bh]), XB("none" !== Bh, nh), (0, xh.useEffect)((() => {
          if ("none" === Bh) return;
          const hh = hh => {
            (0, fB.j)(hh.target) && nh()
          };
          return document.addEventListener("focusin", hh), () => {
            document.removeEventListener("focusin", hh)
          }
        }), [Bh, nh]), (0, xh.useEffect)((() => (document.addEventListener("pointerlockerror", nh), () => {
          document.removeEventListener("pointerlockerror", nh)
        })), [nh]), (0, xh.useEffect)((() => () => {
          "none" !== kh.current && bh.wanted() && (0, EB.C)(bh.request)
        }), [bh]), {
          control: Bh,
          take: oh,
          release: nh,
          blocked: vh
        }
      }(Th, Zh), wh = (0, db.k)(Ib.g);
      (0, xh.useEffect)((() => {
        "touch" !== Hh || "shown" !== bh || wh ? "none" === Hh && "expanded" === bh && Vh("shown") : Vh("expanded")
      }), [Hh, wh]),
      function(hh, bh, Bh) {
        const Vh = (0, xh.useRef)(bh);
        Vh.current = bh;
        const kh = (0, xh.useRef)(null);
        (0, xh.useLayoutEffect)((() => {
          if (!Bh) return;
          const bh = new AB((() => hh.current.getBoundingClientRect()), (hh => {
            var bh;
            "none" !== Vh.current && MB(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.rect) && void 0 !== bh ? bh : null), (0, UB.Jb)().setGameView(hh)
          }), (() => performance.now()));
          kh.current = bh, bh.sync();
          const xh = (0, UB.yb)((() => {
            bh.sync()
          }));
          return () => {
            xh(), PB.d.set({
              worldPanelHud: null
            }), bh.stop(), kh.current = null
          }
        }), [hh, Bh]), (0, xh.useLayoutEffect)((() => {
          const hh = kh.current;
          hh && (hh.sync(), MB("none" === bh ? null : hh.rect), PB.d.set({
            worldPanelHud: bh
          }))
        }), [bh, Bh])
      }(Wh, "touch" === Hh ? "touchControls" : "none", Bh), (0, xh.useEffect)((() => {
        Bh || Kh()
      }), [Bh, Kh]);
      const {
        picking: ih,
        setPicking: Yh,
        hovered: Qh,
        slotHandlers: {
          onPointerDown: Lh,
          ...ph
        }
      } = kx((hh => {
        kh.i.OW("CodeEditorInsertText", {
          text: `[${hh.join(", ")}]`,
          focus: !oh
        }), (0, Ib.g)() && Vh("hidden")
      })), dh = function() {
        const {
          allowed: hh,
          movesFly: bh
        } = (0, nh.m)("freeCamera"), Bh = (0, xh.useRef)(bh), Vh = (0, xh.useRef)(bh);
        return Vh.current !== bh && (Vh.current = bh, Bh.current = bh), (0, xh.useEffect)((() => () => {
          Bh.current && Ox(!1)
        }), []), {
          allowed: hh,
          on: bh,
          toggle: () => {
            Bh.current = !bh, Ox(!bh)
          }
        }
      }(), Ih = (0, th.h)("hideCoordinates"), Sh = (0, nh.m)("localPlayerAlive"), ah = !Sh || mh;
      (0, xh.useEffect)((() => {
        Sh || Kh()
      }), [Sh, Kh]), (0, xh.useEffect)((() => {
        !ah && vh && Bh || Yh(!1)
      }), [ah, vh, Bh, Yh]);
      const Nh = dh.on ? fh.l : fh.c,
        Fh = ih ? fh.l : fh.c;
      return (0, gh.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, gh.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, gh.jsx)("span", {
            className: "WorldPanelTitle",
            children: Rh("codeEditorWorld:title")
          }), "touch" === Hh && !wh && (0, gh.jsx)(fh.c, {
            className: "WorldPanelButton",
            onClick: Kh,
            children: Rh("codeEditorWorld:backToCode")
          }), !ah && dh.allowed && !oh && (0, gh.jsx)(JB.f, {
            tooltipInner: Rh("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, gh.jsx)(Nh, {
              className: "WorldPanelButton",
              ariaPressed: dh.on,
              ariaLabel: Rh("codeEditorWorld:freeCamera"),
              onClick: dh.toggle,
              children: (0, gh.jsx)(Jh.b, {
                name: "video"
              })
            })
          }), !ah && vh && (0, gh.jsx)(JB.f, {
            tooltipInner: Rh("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, gh.jsxs)(Fh, {
              className: "WorldPanelButton",
              ariaPressed: ih,
              onClick: () => {
                Kh(), Yh(!ih)
              },
              children: [(0, gh.jsx)(Jh.b, {
                name: "crosshairs"
              }), Rh("codeEditorWorld:pick")]
            })
          })]
        }), !Ih && (0, gh.jsx)(bx, {
          freeCamera: dh.on,
          picking: ih,
          hovered: Qh
        }), (0, gh.jsxs)("div", {
          ref: Wh,
          className: lh()("WorldPanelSlot", {
            TouchControl: "touch" === Hh,
            Picking: ih
          }),
          onPointerDown: hh => {
            0 !== hh.button || ah || ih || Xh(hh.pointerType), Lh(hh)
          },
          ...ph,
          children: [!ah && !ih && (0, gh.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !ah && "touch" !== Hh && (0, gh.jsxs)("div", {
            className: "WorldPanelHint",
            children: [ih && Rh(oh ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !ih && "none" === Hh && !dh.on && Rh(oh ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !ih && "none" === Hh && dh.on && Rh("codeEditorWorld:clickToFly"), "mouse" === Hh && (0, gh.jsxs)(gh.Fragment, {
              children: [(0, gh.jsx)(rB.e, {
                noaAction: "OpenLobbyLeaderboard"
              }), Rh("codeEditorWorld:backToCode")]
            })]
          }), ah && (0, gh.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, gh.jsx)("span", {
              children: Rh(Sh ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, gh.jsx)(fh.c, {
              onClick: tB.k,
              children: Rh("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var Zx = Bh(5662),
      Rx = Bh(5441),
      nx = Bh(43045),
      ox = Bh(43051);

    function Wx(hh) {
      return "notStarted" === hh.verdict || "failed" === hh.verdict || "notRun" === hh.verdict
    }

    function Tx(hh, bh) {
      return "pending" === bh.verdict ? hh("codeEditorConsole:blockRunPending", {
        n: bh.id
      }) : "failed" === bh.verdict ? hh("codeEditorConsole:blockRunFailed", {
        n: bh.id
      }) : "notRun" === bh.verdict ? void 0 === bh.reason ? hh("codeEditorConsole:blockRunNotRun", {
        n: bh.id
      }) : hh("codeEditorConsole:blockRunNotRunBecause", {
        n: bh.id,
        reason: bh.reason
      }) : hh("codeEditorConsole:blockRunRan", {
        n: bh.id
      })
    }

    function Hx(hh, bh) {
      return "pending" === bh.verdict ? hh("codeEditorConsole:runPending", {
        n: bh.id
      }) : Wx(bh) ? hh("failed" === bh.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: bh.id
      }) : "unchanged" === bh.verdict ? hh("codeEditorConsole:runUnchanged", {
        n: bh.id
      }) : bh.callbacks.length > 0 ? hh("codeEditorConsole:runRunning", {
        n: bh.id,
        callbacks: bh.callbacks.join(", ")
      }) : hh("codeEditorConsole:runRunningNoCallbacks", {
        n: bh.id
      })
    }
    const tx = (0, xh.memo)((function(hh) {
      let {
        entry: bh,
        goToLine: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Ch.D)(), [kh, Oh] = (0, xh.useState)(!1), vh = (0, mb.k)(bh.kind), {
        location: Zh
      } = bh;
      return (0, gh.jsxs)("div", {
        className: lh()("ConsoleRow", {
          ConsoleRowError: vh,
          ConsoleRowNotice: "notice" === bh.kind,
          ConsoleRowResult: "result" === bh.kind
        }),
        children: [(0, gh.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== bh.callback && (0, gh.jsx)("span", {
            className: "ConsoleRowCallback",
            children: bh.callback
          }), (0, gh.jsx)("span", {
            className: "ConsoleRowText",
            children: vh ? (0, nx.e)(bh.text, void 0, void 0 === bh.callback).text : bh.text
          }), bh.count > 1 && (0, gh.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": Vh("codeEditorConsole:repeats", {
              count: bh.count
            }),
            children: ["\xd7", bh.count]
          }), Zh && (0, gh.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": bh.codeBlock ? Vh("codeEditorConsole:goToBlockLine", {
              line: Zh.line
            }) : Vh("codeEditorConsole:goToLine", {
              path: Zh.path,
              line: Zh.line
            }),
            onClick: () => {
              Bh(Zh)
            },
            children: bh.codeBlock ? Vh("codeEditorConsole:blockLine", {
              line: Zh.line
            }) : `${Zh.path}:${Zh.line}`
          }), vh && (0, gh.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": kh,
            onClick: () => {
              Oh(!kh)
            },
            children: Vh(kh ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), kh && (0, gh.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: bh.text
        })]
      })
    }));

    function fx(hh) {
      var bh;
      let {
        state: Bh,
        filter: Vh,
        codeBlock: kh,
        goToLine: Oh
      } = hh;
      const {
        t: vh
      } = (0, Ch.D)(), Zh = (0, xh.useRef)(null), Rh = (0, xh.useRef)(!0), nh = (0, xh.useRef)(0);
      (0, xh.useLayoutEffect)((() => {
        const hh = Zh.current;
        Rh.current && (hh.scrollTop = hh.scrollHeight)
      }), [Bh.entries, Bh.runs, Vh]), (0, xh.useEffect)((() => {
        const hh = Zh.current,
          bh = new ResizeObserver((() => {
            Rh.current && (hh.scrollTop = hh.scrollHeight)
          }));
        return bh.observe(hh), () => {
          bh.disconnect()
        }
      }), []);
      const oh = new Map;
      for (const xh of Bh.entries) {
        if (!(0, ox.d)(xh, Vh)) continue;
        const hh = oh.get(xh.runId);
        hh ? hh.push(xh) : oh.set(xh.runId, [xh])
      }
      const Wh = hh => (0, gh.jsx)(tx, {
        entry: hh,
        goToLine: Oh
      }, hh.id);
      return (0, gh.jsx)("div", {
        className: "ConsoleListView",
        children: (0, gh.jsxs)("div", {
          ref: Zh,
          className: "ConsoleList",
          onScroll: hh => {
            const bh = hh.currentTarget,
              Bh = bh.scrollTop < nh.current;
            nh.current = bh.scrollTop, Rh.current = bh.scrollHeight - bh.scrollTop - bh.clientHeight < 8 || Rh.current && !Bh
          },
          children: [(null !== (bh = oh.get(0)) && void 0 !== bh ? bh : []).map(Wh), Bh.runs.map((hh => {
            var bh;
            return (0, gh.jsxs)(xh.Fragment, {
              children: [(0, gh.jsx)("div", {
                className: lh()("ConsoleRunDivider", {
                  ConsoleRunFailed: Wx(hh)
                }),
                children: kh ? Tx(vh, hh) : Hx(vh, hh)
              }), (null !== (bh = oh.get(hh.id)) && void 0 !== bh ? bh : []).map(Wh)]
            }, hh.id)
          }))]
        })
      })
    }

    function Xx(hh) {
      let {
        store: bh,
        codeBlock: Bh,
        run: Vh,
        goToLine: kh
      } = hh;
      const {
        t: Oh
      } = (0, Ch.D)(), vh = (0, Rx.e)(bh), [Zh, Rh] = (0, xh.useState)("all"), nh = 0 === vh.entries.length && 0 === vh.runs.length;
      return (0, gh.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, gh.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, gh.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: Oh("codeEditorConsole:title")
          }), Vh && (0, gh.jsx)(JB.f, {
            tooltipInner: Oh(Bh ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, gh.jsxs)(fh.l, {
              className: "CodeEditorConsoleButton",
              onClick: Vh,
              children: [(0, gh.jsx)(Jh.b, {
                name: "play"
              }), Oh("codeEditorConsole:run")]
            })
          }), (0, gh.jsx)(JB.f, {
            tooltipInner: Oh("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, gh.jsx)(fh.c, {
              className: "CodeEditorConsoleButton",
              ariaLabel: Oh("codeEditorConsole:clear"),
              onClick: () => {
                bh.clear()
              },
              children: (0, gh.jsx)(Jh.b, {
                name: "trash-can"
              })
            })
          })]
        }), (0, gh.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, gh.jsx)(Zx.d, {
            options: [{
              value: "all",
              label: Oh("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: Oh("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: Oh("codeEditorConsole:filterLogs")
            }],
            value: Zh,
            onChange: Rh,
            ariaLabel: Oh("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), nh && (0, gh.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: Oh(Vh ? Bh ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !nh && (0, gh.jsx)(fx, {
          state: vh,
          filter: Zh,
          codeBlock: Bh,
          goToLine: kh
        })]
      })
    }
    var Kx = Bh(43060);

    function mx(hh) {
      let {
        store: bh,
        codeBlock: Bh,
        run: Vh,
        goToLine: kh
      } = hh;
      const [Oh, vh] = (0, Qb.v)(Qb.j), Zh = null !== bh && Oh, Rh = (0, xh.useCallback)((() => {
        vh(!0), rb("console")
      }), [vh]), nh = (0, xh.useCallback)((() => {
        vh(!1)
      }), [vh]), oh = (0, xh.useCallback)((() => {
        Oh ? nh() : Rh()
      }), [Oh, nh, Rh]);
      (0, xh.useEffect)((() => {
        if (null !== bh) return function(hh, bh, Bh) {
          var xh, Vh;
          if (!bh) {
            let hh = 0;
            return Kx.d.subscribeErrors((bh => {
              let {
                mine: xh,
                runId: Vh
              } = bh;
              xh && Vh !== hh && !(0, Ib.g)() && (hh = Vh, Bh())
            }))
          }
          let kh = null !== (xh = null === (Vh = hh.getState().runs.at(-1)) || void 0 === Vh ? void 0 : Vh.id) && void 0 !== xh ? xh : 0;
          return hh.subscribe((() => {
            const bh = hh.getState().runs.at(-1);
            "failed" !== (null === bh || void 0 === bh ? void 0 : bh.verdict) || bh.id === kh || (0, Ib.g)() || (kh = bh.id, Bh())
          }))
        }(bh, Bh, Rh)
      }), [bh, Bh, Rh]);
      const Wh = (0, xh.useCallback)((hh => {
        let {
          path: bh,
          line: Bh,
          column: xh
        } = hh;
        kh(bh, Bh, void 0 === xh ? void 0 : xh - 1)
      }), [kh]);
      return {
        shown: Zh,
        toggle: oh,
        close: nh,
        render: () => bh && (0, gh.jsx)(Xx, {
          store: bh,
          codeBlock: Bh,
          run: Vh,
          goToLine: Wh
        })
      }
    }
    var wx = Bh(3808),
      lx = Bh(42746),
      Cx = Bh(43078),
      ix = Bh(43063),
      Yx = Bh(43072);

    function Qx(hh) {
      return hh.join(",")
    }
    const Lx = {
      entries: [],
      runs: [],
      activity: null
    };
    class px {
      constructor() {
        this.state = Lx, this.nextRunId = 1, this.merger = new ix.e, this.listeners = new Set, this.getState = () => this.state, this.subscribe = hh => (this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const hh = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((bh => bh === hh || (0, ox.g)(bh)))
          })
        }
      }
      startRun(hh) {
        this.merger.forgetRepeats();
        const bh = {
            id: this.nextRunId++,
            startedAt: hh,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          Bh = [...this.state.runs, bh],
          xh = Bh.length > 50 ? Bh[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === xh ? Bh : Bh.slice(1),
          entries: null === xh ? this.state.entries : this.state.entries.filter((hh => hh.runId > xh))
        }), bh
      }
      settle(hh, bh) {
        const Bh = this.state.runs.find((bh => {
          let {
            id: Bh
          } = bh;
          return Bh === hh
        }));
        Bh && (0, ox.g)(Bh) && this.setState({
          ...this.state,
          runs: this.state.runs.map((hh => hh === Bh ? {
            ...hh,
            ...bh
          } : hh))
        })
      }
      addLine(hh, bh, Bh) {
        var xh, Vh, kh;
        const Oh = null === (xh = bh.codeBlock) || void 0 === xh ? void 0 : xh.line,
          vh = void 0 === Oh ? bh : {
            ...bh,
            location: {
              path: Cx.d,
              line: Oh
            }
          },
          Zh = null !== (Vh = null === (kh = this.state.runs.at(-1)) || void 0 === kh ? void 0 : kh.id) && void 0 !== Vh ? Vh : 0,
          {
            entries: Rh,
            runs: nh
          } = this.merger.add(this.state.entries, this.state.runs, vh, hh, Zh, Bh);
        this.setState({
          ...this.state,
          entries: Rh,
          runs: nh
        })
      }
      setState(hh) {
        this.state = hh;
        for (const bh of this.listeners) bh()
      }
    }
    const dx = new class {
      constructor(hh) {
        this.deps = hh, this.blocks = new Map, this.leaveArmed = !1, hh.source.subscribeChat((hh => {
          this.addLine(hh)
        })), hh.source.subscribeRuns((hh => {
          this.settleRun(hh)
        }))
      }
      forBlock(hh) {
        return this.blockAt(hh)
      }
      startRun(hh) {
        const bh = this.blockAt(hh),
          Bh = bh.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          bh.settle(Bh.id, {
            verdict: "notRun"
          })
        }), Kx.c), Bh.id
      }
      blockAt(hh) {
        this.armLeave();
        const bh = Qx(hh);
        let Bh = this.blocks.get(bh);
        return Bh || (Bh = new px, this.blocks.set(bh, Bh)), Bh
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(hh) {
        var bh;
        null === (bh = this.blocks.get(Qx(hh.pos))) || void 0 === bh || bh.settle(hh.runId, {
          verdict: hh.verdict,
          ..."notRun" === hh.verdict && null !== hh.reason ? {
            reason: hh.reason
          } : {}
        })
      }
      addLine(hh) {
        let {
          content: bh,
          worldCodeOutput: Bh
        } = hh;
        var xh;
        null !== Bh && void 0 !== Bh && Bh.codeBlock && (null === (xh = this.blocks.get(Qx(Bh.codeBlock.pos))) || void 0 === xh || xh.addLine((0, wx.e)(bh), Bh, this.deps.now()))
      }
    }({
      source: new Yx.d,
      onNextLeave: lx.b,
      now: Date.now,
      setTimeout: (hh, bh) => {
        window.setTimeout(hh, bh)
      }
    });

    function Ix(hh) {
      let {
        IW: bh,
        setWorld: Bh,
        toggleWorld: xh,
        aiShown: Vh,
        closeAi: kh
      } = hh;
      const {
        t: Oh
      } = (0, Ch.D)(), vh = Vh ? "ai" : "hidden" !== bh ? "world" : "code", Zh = [{
        value: "code",
        label: Oh("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: Oh("codeEditorWorld:title")
      }];
      Vh && Zh.push({
        value: "ai",
        label: Oh("codeEditorWorld:aiPane")
      });
      return (0, gh.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, gh.jsx)(Zx.d, {
          options: Zh,
          value: vh,
          onChange: hh => {
            "world" !== hh ? (Vh && kh(), Bh("hidden")) : "hidden" === bh ? xh() : kh()
          },
          ariaLabel: Oh("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var Jx = Bh(1559),
      Sx = Bh(2941);

    function ax(hh) {
      let {
        forceOpen: bh,
        children: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Ch.D)(), [kh, Oh] = (0, xh.useState)(!1), vh = kh || bh, Zh = (0, xh.useRef)(null), Rh = (0, xh.useRef)(null), nh = (0, xh.useCallback)((() => {
        Oh(!1)
      }), []);
      return (0, Sx.c)(Zh, nh), XB(kh, nh), (0, Jx.t)("popup", Rh, nh, vh), (0, gh.jsxs)("div", {
        ref: Zh,
        className: "CodeEditorWindowsMenu",
        children: [(0, gh.jsx)(JB.f, {
          tooltipInner: Vh("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: vh,
          children: (0, gh.jsxs)(fh.G, {
            className: "CodeEditorButton",
            ariaExpanded: vh,
            onClick: () => {
              Oh(!kh)
            },
            children: [Vh("codeEditorPanels:windows"), (0, gh.jsx)(Jh.b, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), vh && (0, gh.jsx)(Th.c, {
          level: 3,
          surface: "raised",
          ref: Rh,
          className: "CodeEditorWindowsList",
          children: Bh
        })]
      })
    }
    const Nx = (0, xh.forwardRef)((function(hh, bh) {
      let {
        id: Bh,
        shown: xh,
        toggle: Vh,
        className: kh
      } = hh;
      const {
        t: Oh
      } = (0, Ch.D)();
      return (0, gh.jsxs)("label", {
        ref: bh,
        className: lh()("CodeEditorWindowEntry", kh),
        "data-pad-focusable": !0,
        children: [(0, gh.jsx)(Jh.b, {
          name: ab[Bh]
        }), (0, gh.jsx)("span", {
          className: "CodeEditorWindowName",
          children: Oh(Sb[Bh])
        }), (0, gh.jsx)(Cb.c, {
          checked: xh,
          onChange: Vh
        })]
      })
    }));
    var gx = Bh(7055),
      Fx = Bh(6973),
      sx = Bh(1334),
      qx = Bh(1342),
      zx = Bh(39554),
      cx = Bh(39551);
    const Dx = {
        request: EB.e,
        wanted: () => (0, qx.i)(sx.f.stack())
      },
      jx = {
        request: EB.f,
        wanted: () => null !== sx.f.topDialog()
      };
    var ex = Bh(1901);

    function Gx() {
      return (0, ex.i)({
        byPlayer: !0
      }), !0
    }

    function yx(hh, bh) {
      const Bh = (0, xh.useRef)(bh);
      Bh.current = bh, (0, xh.useEffect)((() => {
        if (!hh) return;
        const bh = hh => {
          (0, fB.j)(hh.target) && !(0, fB.e)(hh) && (0, Kh.y)(hh.code) && (hh.stopPropagation(), hh.preventDefault(), function(hh) {
            const bh = Bh => {
              Bh.code === hh && ("keyup" === Bh.type ? (window.removeEventListener("keydown", bh, !0), window.removeEventListener("keyup", bh, !0)) : Bh.repeat && Bh.stopPropagation())
            };
            window.addEventListener("keydown", bh, !0), window.addEventListener("keyup", bh, !0)
          }(hh.code), Bh.current())
        };
        window.addEventListener("keydown", bh, !0);
        const xh = (0, tB.d)(Gx);
        return () => {
          window.removeEventListener("keydown", bh, !0), xh()
        }
      }), [hh])
    }
    var Px = Bh(43081),
      rx = Bh(1950),
      Ux = Bh(4858);
    const Ax = (0, xh.lazy)((() => Promise.all([Bh.e(367), Bh.e(364), Bh.e(366), Bh.e(363), Bh.e(120), Bh.e(365), Bh.e(141), Bh.e(169), Bh.e(362)]).then((() => Bh(55235))))),
      Mx = (0, xh.lazy)((() => Promise.all([Bh.e(115), Bh.e(117), Bh.e(118), Bh.e(116), Bh.e(369)]).then((() => Bh(55393))))),
      Ex = (0, xh.lazy)((() => Promise.all([Bh.e(367), Bh.e(366), Bh.e(120), Bh.e(117), Bh.e(118), Bh.e(116), Bh.e(365), Bh.e(141), Bh.e(129)]).then((() => Bh(55397)))));

    function ux(hh) {
      return vh.gameBridge.query("worldCodeAiChunk", hh)
    }

    function hV() {
      return vh.gameBridge.query("worldCodeAiGameState", null)
    }

    function bV(hh) {
      const {
        gsUrl: bh,
        gameNameWithVariation: Bh,
        lobbyName: xh
      } = Zb();
      return (0, Wh.postJsonWithMetricsCookiesAndJsonResponse)(`${bh}/code/get-lobby-code`, oh.Mb["get-lobby-code"].toBuffer({
        gameNameWithVariation: Bh,
        lobbyName: xh,
        path: hh
      }), {
        retries: 1
      })
    }

    function BV(hh) {
      void 0 !== hh && (0, rx.reportAnalyticsClick)({
        id: "code_editor.open",
        value: hh
      })
    }
    let xV = !1;
    const VV = [],
      kV = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      OV = (0, xh.memo)((function(hh) {
        var bh, Bh, wh, Nh;
        let {
          show: zh,
          onOpen: Dh,
          onClose: jh,
          isLobbyCode: yh
        } = hh;
        const Ph = (0, xh.useRef)(""),
          [rh, Uh] = (0, xh.useState)(null),
          Ah = (0, xh.useRef)(yh),
          [hb, bb] = (0, xh.useState)({
            message: null,
            type: null
          }),
          [Bb, xb] = (0, xh.useState)(""),
          Vb = hb.message ? hb : {
            message: Bb,
            type: "warning"
          },
          [kb, vb] = (0, xh.useState)(!0),
          [nb, ob] = (0, Qb.v)(Qb.l),
          [Wb, Tb] = (0, Qb.v)(Qb.g),
          [Hb, mb] = (0, xh.useState)(!1),
          [wb, lb] = (0, xh.useState)(!1),
          Cb = (0, xh.useRef)(null),
          ib = (0, xh.useRef)(!1);
        (0, xh.useEffect)((() => {
          var hh;
          wb && ib.current && (ib.current = !1, null === (hh = Cb.current) || void 0 === hh || hh.focus())
        }), [wb]);
        const Yb = (0, gx.e)(),
          Lb = (0, xh.useRef)(null),
          pb = (0, xh.useRef)(null);
        (0, xh.useEffect)((() => {
          zh && (Lb.current = null)
        }), [zh]);
        const {
          worldPanelHud: db
        } = (0, PB.m)(["worldPanelHud"]), Sb = (0, sx.k)(qx.w), ab = (0, sx.k)(qx.g), Nb = (0, sx.k)(qx.j), gb = (0, sx.k)(Ux.q), Fb = (0, sx.k)(Ux.p), sb = hh => {
          !zh || "report" === hh && yh || (yh || (Lb.current = hh), TB.current = !0)
        };
        (0, Oh.h)("OpenReportMenu", (() => {
          sb("report")
        })), (0, Oh.h)("OpenStoreFromCodeEditor", (() => {
          sb("store")
        })), (0, xh.useEffect)((() => {
          const hh = Lb.current;
          null === hh || "report" === hh && ("makeReport" === Sb || "makeDiscordReport" === Sb) || "store" === hh && ab || (Lb.current = null, Nb ? kh.i.OW("EditCodeBlock", {
            pos: rh,
            canChangePos: Ah.current
          }) : (0, aB.D)())
        }), [Sb, ab, Nb, rh]);
        const qb = (0, xh.useRef)(!1);
        (0, xh.useEffect)((() => {
          yh && (gb ? zh ? qb.current && (qb.current = !1, pb.current = Bx.current, kh.i.OW("EditLobbyCode", {
            pos: rh
          })) : qb.current = !0 : qb.current && (qb.current = !1, (0, aB.D)()))
        }), [gb, zh, yh, rh]), (0, xh.useEffect)((() => {
          if (zh) return () => {
            pb.current = null
          }
        }), [zh]);
        const [zb, cb] = function() {
          const [hh, bh] = (0, xh.useState)(xV);
          return (0, Oh.h)("CodeEditorAiHelperShown", (hh => {
            bh(hh)
          })), [hh, (0, xh.useCallback)((hh => {
            xV = hh, kh.i.OW("CodeEditorAiHelperShown", hh)
          }), [])]
        }(), [Db, jb] = (0, xh.useState)(null), [eb, Gb] = (0, xh.useState)([]), [yb, Pb] = (0, xh.useState)(0), [Ub, Ab] = (0, xh.useState)(0), [Mb, Eb] = (0, xh.useState)(""), ub = (0, xh.useRef)(null), [hB, bB] = (0, xh.useState)(yh ? Px.g : null), BB = yh || null !== rh, xB = (0, th.h)("canEditCode"), VB = (0, th.h)("canUseDevCreativeItems"), kB = (0, SB.k)("welcome"), OB = (0, SB.k)("docsOverview"), vB = OB ? "docsOverview" : "welcome", ZB = null !== OB && void 0 !== OB ? OB : kB, RB = !!xB && ("docsButton" === ZB || "hideDocsButton" === ZB), nB = (0, SB.k)("aiHelperOverview"), oB = nB ? "aiHelperOverview" : "welcome", WB = null !== nB && void 0 !== nB ? nB : kB, TB = (0, xh.useRef)(!1), HB = (0, xh.useRef)(!1), fB = (0, xh.useRef)(null), [XB, KB] = (0, xh.useState)(""), [mB, wB] = (0, xh.useState)(!1), [lB, YB] = (0, xh.useState)(null), QB = (0, nh.m)("connectedGame"), LB = yh && xB && "classic" === QB.gameNameWithVariation && !(0, ih.t)(QB.lobbyName), [pB, dB] = (0, xh.useState)(null), [gB, FB] = (0, xh.useState)({
          [Yh.h]: ""
        }), [sB, qB] = (0, xh.useState)(void 0), cB = `${QB.gameNameWithVariation}/${QB.lobbyName}`;
        (0, xh.useEffect)((() => {
          qB(void 0)
        }), [cB]);
        const [DB, jB] = (0, xh.useState)({
          assets: {},
          revision: 0
        }), eB = (0, xh.useRef)(DB), GB = (0, xh.useCallback)((hh => {
          var bh;
          hh.revision < eB.current.revision || (eB.current = hh, jB(hh), xb(hh.startupError ? `Schematics could not load: ${hh.startupError}` : ""), null === (bh = tx.current) || void 0 === bh || bh.onLobbyFilesChanged({
            ...Zx.current,
            ...(0, ch.k)(hh.assets)
          }))
        }), []), [rB, UB] = (0, xh.useState)(Yh.h), [AB, MB] = (0, xh.useState)(null), [EB, uB] = (0, xh.useState)(null), hx = (0, xh.useRef)(!1), bx = (0, xh.useRef)(null), Bx = (0, xh.useRef)(rB);
        Bx.current = rB;
        const xx = (0, xh.useRef)(AB);
        xx.current = AB;
        const Vx = AB ? null : lB,
          kx = Vx && !Vx.engineLocked ? Vx.worldCodeEngine : null,
          Ox = (0, xh.useRef)(EB);
        Ox.current = EB;
        const Zx = (0, xh.useRef)(gB);
        Zx.current = gB;
        const Rx = (0, xh.useRef)(null),
          nx = (0, xh.useRef)(null),
          [ox, Wx] = (0, xh.useState)(!1),
          Tx = (0, Eh.p)(),
          Hx = (0, xh.useRef)([]),
          tx = (0, xh.useRef)(null),
          fx = (0, xh.useRef)(null),
          Xx = (0, xh.useRef)(null);

        function wx(hh) {
          bb(hh), clearTimeout(fB.current), fB.current = setTimeout((() => {
            bb({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const lx = (0, xh.useCallback)((function() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            hx.current && bx.current && (vh.gameBridge.send("sendCodeCollab", {
              Zx: Qh.b.Leave,
              Rx: (0, Qh.A)(bx.current),
              iR: !!hh || null
            }), hx.current = !1, bx.current = null), dB(null)
          }), []),
          ix = (0, xh.useCallback)((hh => {
            const bh = {
              kind: "lobby",
              path: hh
            };
            bx.current = bh, UB(hh), Ph.current = "", vh.gameBridge.send("sendCodeCollab", {
              Zx: Qh.b.Join,
              Rx: (0, Qh.A)(bh)
            }), hx.current = !0
          }), []),
          Yx = (0, xh.useCallback)((hh => {
            var bh;
            const Bh = null === (bh = fx.current) || void 0 === bh ? void 0 : bh.collabState;
            return Bh && "lobby" === Bh.docKey.kind && Bh.docKey.path === hh && Bx.current === hh ? Promise.resolve({
              doc: Bh.doc,
              version: Bh.version,
              clientID: Bh.clientID,
              docKey: Bh.docKey,
              httpConfig: Bh.httpConfig
            }) : new Promise(((bh, Bh) => {
              const xh = setTimeout((() => {
                  Hx.current = Hx.current.filter((hh => hh !== Vh)), Bh(new Error(`Timed out joining ${hh}`))
                }), 15e3),
                Vh = Bh => {
                  "lobby" === Bh.docKey.kind && Bh.docKey.path === hh && (clearTimeout(xh), Hx.current = Hx.current.filter((hh => hh !== Vh)), bh(Bh))
                };
              Hx.current.push(Vh), Bx.current !== hh ? (lx(!0), ix(hh)) : hx.current || ix(hh)
            }))
          }), [ix, lx]),
          Qx = (0, xh.useCallback)((async function(hh, bh) {
            let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const xh = Date.now();
            let Vh = hh in Zx.current;
            for (; Vh !== bh;) {
              if (Date.now() - xh > Bh) throw new Error(`Timed out waiting for lobby path ${hh} present=${bh}`);
              await (0, uh.P)(50), Vh = hh in Zx.current
            }
          }), []),
          Lx = (0, xh.useCallback)((hh => {
            const bh = Zx.current,
              Bh = Yh.h in bh && Yh.l in bh;
            if (!(0, Lh.g)(hh) || Bh) {
              if (Bx.current === hh) {
                var xh;
                const Vh = Bh && (0, Lh.g)(hh) ? hh === Yh.h ? Yh.l : Yh.h : null !== (xh = (0, Lh.b)(bh)) && void 0 !== xh ? xh : Yh.h;
                nx.current = {
                  fromPath: hh,
                  toPath: Vh
                }, UB(Vh)
              }
              vh.gameBridge.send("sendCodeCollab", {
                Zx: Qh.b.DeleteFile,
                Rx: (0, Qh.A)({
                  kind: "lobby",
                  path: Bx.current
                }),
                YR: hh
              })
            }
          }), []),
          px = (0, xh.useCallback)((hh => {
            pb.current = null, MB(null), uB(null), !yh || hh === Bx.current && hx.current || (lx(!0), ix(hh))
          }), [yh, lx, ix]),
          Jx = (0, xh.useCallback)(((hh, bh) => {
            const Bh = qh.f[hh],
              xh = Bh && bh in Bh.files ? bh : "index.ts";
            if (hh !== xx.current || xh !== Ox.current) {
              var Vh;
              if (hh !== xx.current) null === (Vh = tx.current) || void 0 === Vh || Vh.stopContinuousSync(), lx(!0);
              MB(hh), uB(xh)
            }
          }), [lx]),
          Sx = (0, xh.useCallback)((hh => {
            var bh;
            const Bh = Bx.current,
              xh = Zx.current[Bh],
              Vh = hx.current && !xx.current && Bh in hh && void 0 !== xh ? {
                ...hh,
                [Bh]: xh
              } : hh;
            FB(Vh);
            const kh = Rx.current;
            if (kh && kh in hh) Rx.current = null, kh !== Bx.current && px(kh);
            else if (!(Bx.current in hh) && hx.current && !xx.current) {
              var Oh;
              px(null !== (Oh = (0, Lh.b)(hh)) && void 0 !== Oh ? Oh : Yh.h)
            }
            null === (bh = tx.current) || void 0 === bh || bh.onLobbyFilesChanged({
              ...Vh,
              ...(0, ch.k)(eB.current.assets)
            })
          }), [px]),
          ex = (0, xh.useCallback)((() => bV(Bx.current).then((async hh => {
            if (!hx.current || !hh.files) return null;
            Sx(hh.files);
            const bh = await Rb({
              action: "state"
            });
            return GB(bh), {
              ...hh.files,
              ...(0, ch.k)(bh.assets)
            }
          })).catch((hh => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", hh), wx({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [Sx, GB]),
          rx = () => {
            jh()
          },
          OV = zh && Fb;
        yx(OV, rx), (0, xh.useEffect)((() => {
          if (xb(""), !zh || !yh) return;
          let hh = !1;
          return eB.current = {
            assets: {},
            revision: 0
          }, jB(eB.current), Rb({
            action: "state"
          }).then((bh => {
            hh || GB(bh)
          })).catch((bh => {
            console.error("Could not load project schematics", bh), hh || xb("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            hh = !0
          }
        }), [zh, yh, GB]);
        const vV = (0, xh.useCallback)((function() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            bx.current && ("lobby" === bx.current.kind && Kx.d.startRun(), vh.gameBridge.send("sendCodeCollab", {
              Zx: Qh.b.Submit,
              Rx: (0, Qh.A)(bx.current),
              ...hh ? {
                Tx: "keepOpen"
              } : {}
            }))
          }), []),
          ZV = function() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === kB && ((0, aB.h)("exportButton"), TB.current = !0), (0, Zh.i)(hh), HB.current = !0, rx()
          },
          RV = (0, xh.useCallback)((() => {
            if (!bx.current || "lobby" !== bx.current.kind) return;
            const hh = XB.trim();
            (0, ph.v)(hh) ? (vh.gameBridge.send("sendCodeCollab", {
              Zx: Qh.b.ReloadAsVariation,
              Rx: (0, Qh.A)(bx.current),
              Tx: hh
            }), wB(!1)) : wx({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [XB]),
          nV = (0, xh.useCallback)((hh => {
            vh.gameBridge.send("sendCodeCollab", {
              Zx: Qh.b.SetEngine,
              Rx: (0, Qh.A)({
                kind: "lobby",
                path: Bx.current
              }),
              Tx: hh
            })
          }), []),
          oV = (0, xh.useCallback)((hh => {
            if (!xx.current && xB && (Ah.current || yh)) {
              if (yh) {
                var bh;
                const Bh = (0, Lh.p)(Zx.current, Bx.current),
                  xh = (0, dh.n)(hh, Bh);
                return Ph.current = xh, FB((hh => ({
                  ...hh,
                  [Bx.current]: xh
                }))), void(null === (bh = tx.current) || void 0 === bh || bh.onDocTextChanged(Bx.current, xh))
              }
              Ph.current = hh, Eb(hh)
            }
          }), [xB, yh]);
        (0, Oh.h)("EditLobbyCode", (hh => {
          var bh;
          let {
            pos: Bh,
            source: xh
          } = hh;
          Xh.featureFlags.canSeePlayerWrittenText && yh && (lx(), Uh(Bh), Ph.current = "", FB({
            [Yh.h]: ""
          }), YB(null), UB(Yh.h), MB(null), uB(null), Rx.current = null, nx.current = null, null === (bh = tx.current) || void 0 === bh || bh.stopContinuousSync(), (0, Ux.q)(sx.f.stack()) || Dh(), BV(xh), ix(Yh.h))
        })), (0, Oh.h)("EditCodeBlock", (hh => {
          let {
            pos: bh,
            canChangePos: Bh,
            source: xh
          } = hh;
          if (Xh.featureFlags.canSeePlayerWrittenText && !yh)
            if (lx(), null !== bh && (bh = [...bh]), Uh(bh), Ah.current = Bh, null !== bh) {
              var Vh;
              Ph.current = "", Eb(""), Dh(), "codeEditor" === (null === (Vh = sx.f.topDialog()) || void 0 === Vh ? void 0 : Vh.menu) && BV(xh);
              const hh = {
                  kind: "codeBlock",
                  pos: bh
                },
                kh = (0, Qh.A)(hh);
              ub.current !== kh && (ub.current = kh, Gb([]), Ab(yb)), bB((0, Px.d)(kh, [bh[0], bh[1], bh[2]], !!Bh)), bx.current = hh, vh.gameBridge.send("sendCodeCollab", {
                Zx: Qh.b.Join,
                Rx: (0, Qh.A)(hh)
              }), hx.current = !0
            } else zh && jh()
        })), (0, Oh.h)("codeCollabRejoin", (hh => {
          const bh = bx.current ? (0, Qh.A)(bx.current) : null;
          bh && hh.docKey === bh && (Ph.current = hh.doc, yh || Eb(hh.doc), dB((bh => bh ? {
            ...bh,
            doc: hh.doc,
            version: hh.version,
            clientID: (0, sh.g)()
          } : bh)))
        })), (0, Oh.h)("codeCollab", (hh => {
          var bh;
          const Bh = bx.current ? (0, Qh.A)(bx.current) : null;
          if (hh.type === Qh.e.LobbyFilesChanged && yh) {
            if ("string" !== typeof hh.files) return void ex();
            try {
              Sx(JSON.parse(hh.files))
            } catch (Zh) {
              console.error("[CodeCollab] Failed to parse lobby files", Zh), ex()
            }
            return
          }
          if (hh.type === Qh.e.EngineSettings && yh) return void YB(fb(hh.engineSettings));
          const xh = hh.type === Qh.e.Joined ? (0, Qh.l)(hh.docKey) : null,
            Vh = yh && "lobby" === (null === (bh = bx.current) || void 0 === bh ? void 0 : bh.kind) && (0, Lh.g)(bx.current.path) && "lobby" === (null === xh || void 0 === xh ? void 0 : xh.kind) && (0, Lh.g)(xh.path);
          if (!Bh || hh.docKey === Bh || Vh)
            if (hh.type !== Qh.e.ForceClose) {
              if (zh)
                if (hh.type === Qh.e.Joined) {
                  var Oh;
                  const Rh = JSON.parse(hh.peers),
                    nh = hh.existingCursors ? JSON.parse(hh.existingCursors) : [],
                    Th = (0, sh.g)(),
                    Hh = Zb(),
                    {
                      gsUrl: th,
                      gameNameWithVariation: fh,
                      lobbyName: Xh
                    } = Hh,
                    Kh = null !== (Oh = (0, Qh.l)(hh.docKey)) && void 0 !== Oh ? Oh : bx.current;
                  Kh && (bx.current = Kh, "lobby" === Kh.kind && (UB(Kh.path), Bx.current = Kh.path));
                  const mh = Kh || (yh ? {
                    kind: "lobby",
                    path: Bx.current
                  } : {
                    kind: "codeBlock",
                    pos: rh
                  });

                  function wh(bh) {
                    var Bh, xh;
                    if (bh.schematicId && qB(bh.schematicId), !hx.current) return;
                    const Vh = null !== (Bh = bh.code) && void 0 !== Bh ? Bh : "",
                      kh = null !== (xh = bh.collabVersion) && void 0 !== xh ? xh : 0;
                    Ph.current = Vh, yh || Eb(Vh), yh && bh.files ? FB(bh.files) : yh && FB((hh => ({
                      ...hh,
                      [Bx.current]: Vh
                    })));
                    const Oh = {
                      doc: Vh,
                      version: kh,
                      clientID: Th,
                      docKey: mh,
                      peers: Rh,
                      editorCount: hh.editorCount,
                      existingCursors: nh,
                      httpConfig: Hh
                    };
                    if (dB(Oh), "lobby" === mh.kind) {
                      var vh;
                      const hh = {
                        doc: Vh,
                        version: kh,
                        clientID: Th,
                        docKey: mh,
                        httpConfig: Hh
                      };
                      for (const bh of [...Hx.current]) bh(hh);
                      null === (vh = tx.current) || void 0 === vh || vh.startWhenReady()
                    }
                    bh.canSeeCode ? (clearTimeout(fB.current), bb({
                      message: null,
                      type: null
                    })) : function(hh) {
                      clearTimeout(fB.current), bb(hh)
                    }(kV);
                    const Zh = pb.current;
                    pb.current = null, yh && Zh && bh.files && Zh in bh.files && Zh !== Bx.current && px(Zh)
                  }
                  yh ? bV(Bx.current).then(wh).catch((hh => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", hh), lx()
                  })) : (0, Wh.postJsonWithMetricsCookiesAndJsonResponse)(`${th}/code/get-code-block`, oh.Mb["get-code-block"].toBuffer({
                    gameNameWithVariation: fh,
                    lobbyName: Xh,
                    pos: rh
                  }), {
                    retries: 1
                  }).then(wh).catch((hh => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", hh), lx()
                  }))
                } else if (hh.type === Qh.e.Presence) {
                if (!Bh) return;
                const lh = JSON.parse(hh.peers);
                dB((bh => bh ? {
                  ...bh,
                  peers: lh,
                  editorCount: hh.editorCount
                } : bh))
              }
            } else {
              var vh;
              if (!Bh) return;
              zh && yh && "keptOpen" === hh.updates && kh.i.OW("CodeEditorKeepEdits");
              const Ch = bx.current;
              hx.current = !1, bx.current = null, dB(null);
              if (!yh || "close" === hh.updates) return (0, Fx.i)(), void(zh && jh());
              if (!zh) return;
              const ih = Zx.current,
                ph = nx.current;
              nx.current = null;
              const dh = "lobby" === (null === Ch || void 0 === Ch ? void 0 : Ch.kind) && Ch.path === (null === ph || void 0 === ph ? void 0 : ph.fromPath),
                Ih = ph && (dh || ph.toPath in ih || (0, Lh.g)(ph.toPath)) ? ph.toPath : Bx.current in ih ? Bx.current : null !== (vh = (0, Lh.b)(ih)) && void 0 !== vh ? vh : Yh.h;
              ix(Ih)
            }
        })), (0, Oh.h)("WorldLinkedSchematic", (hh => {
          qB(hh)
        })), (0, Oh.h)("refetchCode", (() => {
          Xh.featureFlags.canSeePlayerWrittenText && zh && hx.current && (xB || (lx(), yh ? kh.i.OW("EditLobbyCode", {
            pos: rh
          }) : kh.i.OW("EditCodeBlock", {
            pos: rh,
            canChangePos: Ah.current
          })))
        }));
        const WV = (0, xh.useCallback)((() => {
            zh && (mb(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [zh]),
          TV = (0, xh.useCallback)((() => {
            mb(!1)
          }), []);
        (0, xh.useEffect)((() => {
          zh && xB && ("docsButton" === ZB && Hb ? (0, aB.h)("docsButton") : ZB && aB.l.includes(ZB) && !Hb && (mb(!0), cb(!1)))
        }), [zh, xB, ZB, Hb, cb]);
        const HV = (0, xh.useCallback)((() => {
          cb(!1)
        }), [cb]);
        (0, xh.useEffect)((() => {
          zh && xB && BB && ("aiHelperButton" === WB && zb ? (0, aB.h)("aiHelperButton") : WB && aB.e.includes(WB) && !zb && (cb(!0), mb(!1)))
        }), [zh, xB, BB, WB, zb, cb]), (0, xh.useEffect)((() => {
          if (!OV || !xB) return;
          const hh = yh ? "worldCode" : "codeBlock";
          return (0, aB.H)(hh, !0), () => {
            (0, aB.H)(hh, !1)
          }
        }), [OV, xB, yh]), (0, xh.useEffect)((() => {
          if (zh) return () => {
            TB.current ? TB.current = !1 : (0, aB.D)()
          }
        }), [zh]), (0, xh.useEffect)((() => {
          (0, aB.L)("exportButton", !!VB)
        }), [VB]);
        const {
          t: tV
        } = (0, Ch.D)(), fV = !zb && yb > Ub, XV = fV ? fh.R : fh.G, KV = (0, xh.useCallback)(((hh, bh, Bh) => {
          kh.i.OW("CodeEditorGoToLine", {
            path: hh,
            line: bh,
            column: Bh
          }), yh && px(hh)
        }), [yh, px]), mV = (0, xh.useMemo)((() => yh ? Kx.d : rh && dx.forBlock(rh)), [yh, rh]), wV = (0, xh.useCallback)((() => {
          const hh = bx.current;
          "codeBlock" === (null === hh || void 0 === hh ? void 0 : hh.kind) ? kh.i.OW("codeCollabRun", {
            docKey: (0, Qh.A)(hh),
            runId: dx.startRun(hh.pos)
          }): vV(!0)
        }), [vV]), lV = !!xB && (yh || !!Ah.current), CV = mx({
          store: mV,
          codeBlock: !yh,
          run: lV ? wV : null,
          goToLine: KV
        }), iV = (0, xh.useCallback)((hh => {
          Xx.current = hh
        }), []), YV = function(hh, bh) {
          const [Bh, Vh] = (0, xh.useState)(null);
          return (0, xh.useEffect)((() => {
            if (!bh) return void Vh(null);
            let Bh = !1;
            return Mh(hh).then((hh => {
              Bh || Vh(hh)
            }), (hh => {
              console.error("[CodeEditor] could not collect the imported plugins", hh), Bh || Vh(null)
            })), () => {
              Bh = !0
            }
          }), [hh, bh]), Bh
        }(gB, zh);
        (0, xh.useEffect)((() => {
          YV && AB && !YV.includes(AB) && (MB(null), uB(null), yh && !hx.current && ix(Bx.current))
        }), [AB, YV, yh, ix]), fx.current = {
          collabState: pB,
          ensureJoinedPath: Yx,
          waitForLobbyPath: Qx,
          pullLobbyFiles: ex,
          t: tV,
          canEditCode: !!xB
        }, tx.current || (tx.current = new Ob({
          getLobbyFiles: () => ({
            ...Zx.current,
            ...(0, ch.k)(eB.current.assets)
          }),
          deleteSchematic: async hh => {
            const bh = await Rb({
              action: "remove",
              path: hh,
              expectedRevision: eB.current.revision
            });
            GB(bh)
          },
          getActivePath: () => Bx.current,
          getCollabSnapshot: () => {
            var hh;
            if (xx.current) return null;
            const bh = null === (hh = fx.current) || void 0 === hh ? void 0 : hh.collabState;
            return bh ? {
              doc: bh.doc,
              version: bh.version,
              clientID: bh.clientID,
              docKey: bh.docKey,
              httpConfig: bh.httpConfig
            } : null
          },
          replaceActiveDoc: (hh, bh) => {
            var Bh, xh;
            return null !== (Bh = null === (xh = Xx.current) || void 0 === xh ? void 0 : xh.call(Xx, hh, bh)) && void 0 !== Bh && Bh
          },
          ensureJoined: hh => fx.current.ensureJoinedPath(hh),
          createFile: (hh, bh) => {
            !1 !== (null === bh || void 0 === bh ? void 0 : bh.focus) && (Rx.current = hh), vh.gameBridge.send("sendCodeCollab", {
              Zx: Qh.b.CreateFile,
              Rx: (0, Qh.A)({
                kind: "lobby",
                path: Bx.current
              }),
              YR: hh
            })
          },
          renameFile: (hh, bh) => {
            const Bh = (0, Qh.A)({
              kind: "lobby",
              path: Bx.current
            });
            Bx.current === hh && (nx.current = {
              fromPath: hh,
              toPath: bh
            }, UB(bh)), vh.gameBridge.send("sendCodeCollab", {
              Zx: Qh.b.RenameFile,
              Rx: Bh,
              YR: hh,
              QR: bh
            })
          },
          deleteFile: hh => {
            Lx(hh)
          },
          waitForLobbyPath: (hh, bh, Bh) => fx.current.waitForLobbyPath(hh, bh, Bh),
          pullLobbyFiles: () => fx.current.pullLobbyFiles(),
          setMessage: (hh, bh) => {
            wx({
              message: hh,
              type: bh
            })
          },
          onUnlinked: () => {
            Wx(!1)
          },
          t: hh => fx.current.t(hh),
          canEditCode: () => fx.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: hh,
              lobbyName: bh
            } = vh.gameBridge.latest("connectedGame");
            return (0, Eh.e)(hh, bh)
          }
        }));
        const QV = (0, xh.useCallback)((async hh => {
            const bh = tx.current;
            if (!bh) return !1;
            try {
              return await bh.writeLobbyFiles(hh)
            } catch (Bh) {
              return console.error("World Code AI: couldn't write the change", Bh), !1
            }
          }), []),
          LV = (0, xh.useCallback)((async hh => {
            var bh, Bh;
            const xh = null === (bh = hh.find((hh => hh.path === Cx.d))) || void 0 === bh ? void 0 : bh.text,
              Vh = bx.current;
            return void 0 !== xh && "codeBlock" === (null === Vh || void 0 === Vh ? void 0 : Vh.kind) && (!(null === (Bh = Xx.current) || void 0 === Bh || !Bh.call(Xx, (0, Qh.A)(Vh), xh)) && (Ph.current = xh, Eb(xh), !0))
          }), []),
          pV = (0, xh.useCallback)((async () => {
            try {
              var hh, bh;
              const Bh = await bV(Yh.h);
              return !1 === Bh.canSeeCode ? null : null !== (hh = Bh.files) && void 0 !== hh ? hh : {
                [Yh.h]: null !== (bh = Bh.code) && void 0 !== bh ? bh : ""
              }
            } catch (Bh) {
              return console.error("World Code AI: couldn't read World Code for a code block", Bh), null
            }
          }), []),
          dV = (0, xh.useMemo)((() => ({
            [Cx.d]: Mb
          })), [Mb]),
          IV = (0, xh.useCallback)(((hh, bh) => {
            kh.i.OW("CodeEditorGoToLine", {
              path: Cx.d,
              line: bh
            })
          }), []);
        (0, xh.useEffect)((() => {
          zb && zh && Ab(yb)
        }), [zb, zh, yb]);
        const JV = (0, xh.useCallback)((() => {
            var hh, bh;
            vV();
            const Bh = (0, Xh.isTouchscreen)() ? "open World Code again" : `press ${null!==(hh=null===(bh=Kh.A.OpenCodeEditor)||void 0===bh?void 0:bh[0])&&void 0!==hh?hh:"F8"}`,
              xh = yh ? `\ud83e\udd16 Try out your change, then ${Bh} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            kh.i.OW("chat", {
              content: [{
                str: xh,
                style: {
                  color: Ih.q.cyanUiText
                }
              }]
            })
          }), [vV, yh]),
          SV = (0, xh.useCallback)((hh => {
            const bh = rh,
              Bh = Ah.current;
            yh || !bh || vh.gameBridge.lookup("codeBlockClickable", bh) ? (0, Fx.k)(hh, {
              submit: () => {
                vV(), kh.i.OW("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: Ih.q.cyanUiText
                    }
                  }]
                }), !yh && bh && setTimeout((() => {
                  vh.gameBridge.send("clickCodeBlock", bh)
                }), 1e3)
              },
              reopen: () => {
                (0, tB.t)() || (yh ? kh.i.OW("EditLobbyCode", {
                  pos: bh
                }) : kh.i.OW("EditCodeBlock", {
                  pos: bh,
                  canChangePos: Bh
                }))
              }
            }) : JV()
          }), [vV, yh, rh, JV]),
          aV = (0, xh.useCallback)((() => {
            cb(!1)
          }), [cb]),
          NV = (0, xh.useRef)(rx);
        NV.current = rx;
        const gV = (0, xh.useCallback)((function(hh) {
            let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            kh.i.OW("WorldCodeAiDraft", {
              text: hh,
              send: bh
            }), kh.i.OW("EditLobbyCode", {
              pos: rh
            })
          }), [rh]),
          FV = (0, xh.useCallback)((hh => {
            hh.codeBlock && !yh && NV.current(), hh.codeBlock ? kh.i.OW("EditCodeBlock", {
              pos: [...hh.pos],
              canChangePos: hh.canChangePos
            }) : kh.i.OW("EditLobbyCode", {
              pos: rh
            })
          }), [rh, yh]);
        (0, Oh.h)("WorldCodeAiDraft", (hh => {
          yh && (jb(hh), cb(!0))
        }));
        const sV = !!xB && !!ZB && aB.l.includes(ZB),
          qV = !!xB && !!WB && aB.e.includes(WB);
        (0, xh.useEffect)((() => {
          zh && zb && BB && !sV && mb(!1)
        }), [zh, zb, BB, sV]);
        const zV = (0, xh.useCallback)((() => {
            cb(!1), mb(!1)
          }), [cb]),
          {
            IW: cV,
            setWorld: DV,
            toggleWorld: jV
          } = function(hh) {
            let {
              showAi: bh,
              showDocs: Bh,
              showChat: Vh,
              showConsole: kh,
              hideOtherRightPanels: Oh
            } = hh;
            const [vh, Zh] = (0, xh.useState)("hidden"), Rh = (0, xh.useRef)(null), nh = (0, xh.useCallback)((() => {
              Rh.current = null, Zh((hh => "hidden" === hh ? hh : (0, Ib.g)() ? "hidden" : "shown"))
            }), []);
            (0, xh.useEffect)((() => {
              (bh || Bh) && nh()
            }), [bh, Bh, nh]), (0, xh.useEffect)((() => {
              Vh && nh()
            }), [Vh, nh]), (0, xh.useEffect)((() => {
              kh && nh()
            }), [kh, nh]);
            const oh = "hidden" !== vh && (0, Ib.g)();
            (0, xh.useLayoutEffect)((() => {
              if (oh) {
                const hh = document.activeElement;
                hh instanceof HTMLElement && hh.closest(".cm-content") && (Rh.current = hh, hh.blur())
              } else {
                var hh;
                null === (hh = Rh.current) || void 0 === hh || hh.focus(), Rh.current = null
              }
            }), [oh]);
            const Wh = (0, xh.useCallback)((() => {
              "hidden" === vh ? (Zh("shown"), (0, Ib.g)() && Oh()) : Zh("hidden")
            }), [vh, Oh]);
            return {
              IW: vh,
              setWorld: Zh,
              toggleWorld: Wh
            }
          }({
            showAi: zb,
            showDocs: Hb,
            showChat: wb,
            showConsole: CV.shown,
            hideOtherRightPanels: zV
          }),
          eV = (0, xh.useCallback)((() => {
            DV("hidden")
          }), [DV]),
          GV = (0, xh.useCallback)((() => {
            lb(!1)
          }), []),
          yV = zb && null !== hB && BB,
          PV = (0, xh.useCallback)((() => {
            jb(null)
          }), []),
          [rV, UV] = (0, xh.useState)(null);
        (0, Oh.h)("WorldCodeAiSelection", (hh => {
          zh && (UV(hh), cb(!0), mb(!1))
        }));
        const AV = (0, xh.useCallback)((() => {
          UV(null)
        }), []);
        (0, xh.useEffect)((() => Kx.d.subscribeErrors((hh => {
          let {
            text: bh
          } = hh;
          (yh || null !== ub.current) && (Gb((hh => [...hh, bh].slice(-10))), Pb((hh => hh + 1)), (0, Fx.f)(bh))
        }))), [yh]), (0, xh.useEffect)((() => {
          if (!zh || !yh || !Tx) return;
          let hh = !1;
          return (async (bh, Bh) => {
            const xh = await (null === (bh = tx.current) || void 0 === bh ? void 0 : bh.tryRestoreHandle());
            !hh && xh && (Wx(!0), null === (Bh = tx.current) || void 0 === Bh || Bh.startWhenReady())
          })(), () => {
            hh = !0
          }
        }), [zh, yh, Tx]), (0, xh.useEffect)((() => {
          var hh;
          zh || (null === (hh = tx.current) || void 0 === hh || hh.stopContinuousSync(), lx(!1), HB.current && (HB.current = !1, (0, Rh.b)()))
        }), [zh, lx]);
        const MV = (0, xh.useCallback)((async () => {
            if (Tx && tx.current) try {
              if (!await tx.current.linkFolder()) return;
              Wx(!0), await tx.current.startWhenReady()
            } catch (hh) {
              console.error("[WorldCodeDirectorySync] Link failed", hh), wx({
                message: tV("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [Tx, tV]),
          EV = (0, xh.useCallback)((async () => {
            tx.current && await tx.current.unlinkFolder()
          }), []),
          uV = (0, xh.useCallback)((() => {
            Tx ? ox ? EV() : MV() : ah.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: eh.c
            })
          }), [Tx, ox, MV, EV]),
          hk = {
            chat: wb && Yb,
            console: CV.shown,
            worldView: "hidden" !== cV,
            docs: Hb,
            ai: yV
          },
          bk = CB(Jb.filter((hh => hk[hh]))),
          Bk = hh => bk.includes(hh),
          xk = Bk("worldView") && !(yh && null !== Sb),
          Vk = hh => hk[hh] && !Bk(hh),
          kk = (hh, bh) => () => {
            Vk(hh) ? rb(hh) : bh()
          },
          Ok = sV && Vk("docs") ? "docs" : qV && Vk("ai") && "ai";
        (0, xh.useEffect)((() => {
          Ok && rb(Ok)
        }), [Ok]);
        const vk = (0, gh.jsx)(vx, {
            shown: cV,
            inView: xk,
            setShown: DV,
            canInsertCode: !!xB && !AB,
            unlock: yh ? Dx : jx
          }),
          Zk = (0, gh.jsx)(xh.Suspense, {
            fallback: (0, gh.jsx)("div", {
              className: "DocsPanel",
              children: (0, gh.jsx)(mh.c, {})
            }),
            children: (0, gh.jsx)(Mx, {
              popOutDocs: WV,
              hideDocs: TV,
              tutorialEnabled: !!xB
            })
          }),
          Rk = yV && (0, gh.jsx)(xh.Suspense, {
            fallback: (0, gh.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, gh.jsx)(mh.c, {})
            }),
            children: (0, gh.jsx)(Ex, {
              target: hB,
              chatKey: `${QB.gameNameWithVariation}/${QB.lobbyName}/aiHelper`,
              historyKey: `${QB.gameNameWithVariation}/${QB.lobbyName}/${hB.key}`,
              schematicId: sB,
              files: hB.codeBlock ? dV : gB,
              activePath: hB.codeBlock ? Cx.d : rB,
              canEdit: !!xB && (hB.codeBlock ? !!Ah.current : !AB),
              isLoaded: null !== pB,
              errors: eb,
              errorCount: yb,
              applyFiles: hB.codeBlock ? LV : QV,
              submit: JV,
              testRun: SV,
              close: aV,
              goToLine: hB.codeBlock ? IV : KV,
              openWorldCode: hB.codeBlock ? gV : void 0,
              readWorldCode: hB.codeBlock ? pV : void 0,
              viewChunk: ux,
              viewGameState: hV,
              openTarget: xB ? FV : void 0,
              draft: Db,
              onDraftUsed: PV,
              selection: rV,
              onSelectionUsed: AV
            }, hB.key)
          }),
          nk = yh && "hidden" !== cV,
          Wk = {
            CodeEditorLight: nb,
            WorldShown: xk,
            WorldTouchControl: "touchControls" === db
          },
          Tk = (0, gh.jsxs)(gh.Fragment, {
            children: [(0, gh.jsx)(JB.f, {
              tooltipInner: tV(VB ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: VB ? void 0 : 0,
              hideTooltip: "exportButton" === kB,
              children: (0, gh.jsx)(SB.h, {
                tutorial: "welcome",
                step: "exportButton",
                text: tV("codeEditor:tutorialExport"),
                enabled: !!xB,
                children: (0, gh.jsx)(fh.l, {
                  className: "CodeEditorButton",
                  disabled: !VB,
                  onClick: () => {
                    ZV()
                  },
                  padDestructive: !0,
                  children: tV("codeEditor:exportWorld")
                })
              })
            }), VB && Date.now() < Date.UTC(2027, 0, 1) && (0, gh.jsx)(zB, {
              onExport: ZV
            }), (0, gh.jsx)(Ix, {
              IW: cV,
              setWorld: DV,
              toggleWorld: jV,
              aiShown: yV,
              closeAi: aV
            })]
          }),
          Hk = xB && (0, gh.jsx)(JB.f, {
            tooltipInner: tV("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === kB,
            children: (0, gh.jsx)(SB.h, {
              tutorial: "welcome",
              step: "helpButton",
              text: tV("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, gh.jsx)(fh.c, {
                className: "CodeEditorHelpButton",
                ariaLabel: tV("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, aB.h)("helpButton"), ah.NotificationProvider.showCustomPopup({
                    body: hh => (0, gh.jsx)(NB, {
                      close: hh
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: eh.c
                  })
                },
                children: (0, gh.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, gh.jsx)(Jh.b, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          tk = (0, gh.jsxs)(gh.Fragment, {
            children: [(0, gh.jsx)(SB.b, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: tV("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!xB && !yh
            }), (0, gh.jsx)(SB.b, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, gh.jsxs)(gh.Fragment, {
                children: [(0, gh.jsx)("p", {
                  children: tV("codeEditor:tutorialWorldCodeWelcome")
                }), (0, gh.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, gh.jsx)("li", {
                    children: tV("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, gh.jsx)("li", {
                    children: tV("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, gh.jsx)("li", {
                    children: tV("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!xB && yh
            }), (0, gh.jsx)(Fh, {
              peers: null !== (bh = null === pB || void 0 === pB ? void 0 : pB.peers) && void 0 !== bh ? bh : []
            }), (0, gh.jsxs)("div", {
              className: lh()("CodeEditorMainArea", {
                WorldCovers: xk && "expanded" === cV,
                WorldCoversWhenNarrow: xk && "shown" === cV
              }),
              children: [(0, gh.jsxs)(iB, {
                panels: {
                  chat: hk.chat && {
                    content: (0, gh.jsx)(yB, {
                      inputRef: Cb
                    }),
                    close: GV
                  },
                  console: hk.console && {
                    content: CV.render(),
                    close: CV.close
                  },
                  worldView: hk.worldView && {
                    content: vk,
                    close: eV
                  },
                  docs: hk.docs && {
                    content: Zk,
                    close: sV ? void 0 : TV
                  },
                  ai: hk.ai && {
                    content: Rk,
                    close: qV ? void 0 : aV
                  }
                },
                worldExpanded: "expanded" === cV,
                children: [yh && (0, gh.jsx)(Gh, {
                  schematics: DB.assets,
                  onManageSchematic: hh => {
                    xB && ah.NotificationProvider.showCustomPopup({
                      body: bh => (0, gh.jsx)(tb, {
                        initialPath: hh,
                        onChanged: GB,
                        onClose: bh
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: eh.c
                    })
                  },
                  files: gB,
                  activePath: rB,
                  canEdit: !!xB,
                  directoryLinked: ox,
                  pluginNames: null !== YV && void 0 !== YV ? YV : VV,
                  activePluginName: AB,
                  activePluginFile: EB,
                  onSelect: px,
                  onSelectPlugin: Jx,
                  onToggleDirectorySync: uV,
                  onCreate: hh => {
                    Rx.current = hh, vh.gameBridge.send("sendCodeCollab", {
                      Zx: Qh.b.CreateFile,
                      Rx: (0, Qh.A)({
                        kind: "lobby",
                        path: Bx.current
                      }),
                      YR: hh
                    })
                  },
                  onRename: (hh, bh) => {
                    Bx.current === hh && (nx.current = {
                      fromPath: hh,
                      toPath: bh
                    }, UB(bh)), vh.gameBridge.send("sendCodeCollab", {
                      Zx: Qh.b.RenameFile,
                      Rx: (0, Qh.A)({
                        kind: "lobby",
                        path: Bx.current
                      }),
                      YR: hh,
                      QR: bh
                    })
                  },
                  onRenameFolder: (hh, bh) => {
                    const [Bh] = (0, Lh.l)([Bx.current], hh, bh);
                    Bh && (nx.current = {
                      fromPath: Bh[0],
                      toPath: Bh[1]
                    }, UB(Bh[1])), vh.gameBridge.send("sendCodeCollab", {
                      Zx: Qh.b.RenameFolder,
                      Rx: (0, Qh.A)({
                        kind: "lobby",
                        path: Bx.current
                      }),
                      YR: hh,
                      QR: bh
                    })
                  },
                  onDelete: Lx
                }), (0, gh.jsx)(xh.Suspense, {
                  fallback: (0, gh.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, gh.jsx)(mh.c, {})
                  }),
                  children: (0, gh.jsx)(Ax, {
                    isLobbyCode: yh,
                    code: pB ? pB.doc : Ph.current,
                    files: yh ? gB : void 0,
                    activePath: yh ? rB : void 0,
                    pluginName: AB,
                    pluginFile: EB,
                    pluginSource: AB && EB ? null === (Bh = qh.f[AB]) || void 0 === Bh ? void 0 : Bh.files[EB] : void 0,
                    onChange: oV,
                    canEditCode: xB,
                    setTemporaryMessage: wx,
                    onEscape: Gx,
                    showTooltips: kb,
                    lightMode: nb,
                    collabState: pB,
                    setActiveDocReplacer: iV,
                    showAiHints: BB && Wb,
                    canAiChangeCode: lV,
                    consoleStore: mV,
                    onRemoteDocChange: hh => {
                      var bh;
                      (Ph.current = hh, yh) ? (FB((bh => ({
                        ...bh,
                        [Bx.current]: hh
                      }))), null === (bh = tx.current) || void 0 === bh || bh.onDocTextChanged(Bx.current, hh)) : Eb(hh)
                    }
                  })
                })]
              }), (0, gh.jsx)("div", {
                className: lh()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !Vb.message,
                  CodeEditorMessageSuccess: "success" === Vb.type
                }),
                children: Vb.message && (0, gh.jsx)(Th.c, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: Vb.message
                })
              })]
            }), !yh && xB && Ah.current && (0, gh.jsx)(Xb, {
              length: Mb.length
            }), yh && xB && !AB && (0, gh.jsx)(Xb, {
              length: null !== (wh = null === (Nh = gB[rB]) || void 0 === Nh ? void 0 : Nh.length) && void 0 !== wh ? wh : 0,
              worldCodeOtherFilesLength: (0, Lh.p)(gB, rB)
            }), (null === Vx || void 0 === Vx ? void 0 : Vx.fallback) && (0, gh.jsx)(Kb, {
              fallback: Vx.fallback,
              onGoToLine: KV
            }), (0, gh.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, gh.jsx)(JB.f, {
                tooltipInner: tV(nb ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, gh.jsx)(fh.c, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: tV(nb ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    ob(!nb)
                  },
                  children: (0, gh.jsx)(Jh.b, {
                    name: nb ? "moon" : "sun-bright"
                  })
                })
              }), (0, gh.jsx)(JB.f, {
                tooltipInner: tV(nk ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, gh.jsx)(fh.l, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    vV(nk), nk && rb("worldView")
                  },
                  padDefaultFocus: !0,
                  children: tV("codeEditor:submitCode")
                })
              }), (0, gh.jsxs)(ax, {
                forceOpen: RB,
                children: [(0, gh.jsx)(SB.h, {
                  tutorial: vB,
                  step: Hb ? "hideDocsButton" : "docsButton",
                  text: tV(Hb ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!xB,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: Hb && "welcome" === vB ? TV : void 0,
                  children: (0, gh.jsx)(Nx, {
                    id: "docs",
                    shown: Bk("docs"),
                    toggle: kk("docs", (() => {
                      (0, aB.h)(Hb ? "hideDocsButton" : "docsButton"), mb(!Hb), cb(!1)
                    }))
                  })
                }), Yb && (0, gh.jsx)(Nx, {
                  id: "chat",
                  shown: Bk("chat"),
                  toggle: kk("chat", (() => {
                    ib.current = !wb, lb(!wb)
                  }))
                }), mV && (0, gh.jsx)(Nx, {
                  id: "console",
                  shown: Bk("console"),
                  toggle: kk("console", CV.toggle)
                }), (0, gh.jsx)(Nx, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: xk,
                  toggle: kk("worldView", jV)
                })]
              }), BB && (0, gh.jsx)(SB.h, {
                tutorial: oB,
                step: zb ? "hideAiHelperButton" : "aiHelperButton",
                text: tV(zb ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === oB ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!xB,
                placement: "top",
                waitForClick: !0,
                onPrevious: zb && "welcome" === oB ? HV : void 0,
                children: (0, gh.jsx)(XV, {
                  className: "CodeEditorButton",
                  onClick: kk("ai", (() => {
                    (0, aB.h)(zb ? "hideAiHelperButton" : "aiHelperButton"), cb(!zb), mb(!1)
                  })),
                  children: zb && !Vk("ai") ? "Hide AI Helper" : fV ? "Fix error with AI" : "AI Helper"
                })
              }), (0, gh.jsx)(JB.f, {
                tooltipInner: tV("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, gh.jsx)(fh.c, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    kh.i.OW("FormatCode")
                  },
                  children: tV("codeEditor:formatCode")
                })
              }), (0, gh.jsx)(JB.f, {
                tooltipInner: tV("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, gh.jsx)(fh.c, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    (0, Vh.j)(Ph.current).then((() => {
                      wx({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      wx({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: tV("codeEditor:copyCode")
                })
              }), (0, gh.jsx)(JB.f, {
                tooltipInner: tV(kb ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, gh.jsx)(fh.c, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    vb(!kb)
                  },
                  children: tV(kb ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !yh && (0, gh.jsx)(JB.f, {
                tooltipInner: tV("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === kB,
                children: (0, gh.jsx)(SB.h, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: tV("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!xB,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, gh.jsx)(fh.G, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === kB && ((0, aB.h)("worldCodeButton"), TB.current = !0), kh.i.OW("EditLobbyCode", {
                        pos: rh
                      })
                    },
                    children: tV("codeEditor:worldCode")
                  })
                })
              }), (yh || kx || BB) && (0, gh.jsx)(JB.f, {
                tooltipInner: tV("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, gh.jsx)(fh.c, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    wB(!0)
                  },
                  children: (0, gh.jsx)(Jh.b, {
                    name: "ellipsis"
                  })
                })
              })]
            }), mB && (0, gh.jsx)(Sh.d, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                wB(!1)
              },
              body: (0, gh.jsx)(IB, {
                engine: kx,
                onSetEngine: nV,
                aiHints: BB ? {
                  shown: Wb,
                  setShown: Tb
                } : null,
                isWorldCode: yh,
                variation: LB ? {
                  name: XB,
                  setName: KB,
                  reload: RV
                } : null
              })
            })]
          });
        return yh ? zh && (0, gh.jsxs)(zx.d, {
          className: lh()("CodeEditorBg", Wk),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, gh.jsx)(cx.e, {
            children: (0, gh.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [Tk, Hk]
            })
          }), tk]
        }) : (0, gh.jsxs)(Hh.c, {
          className: lh()("CodeEditorBg", Wk),
          close: rx,
          escDoesExit: !1,
          show: zh,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, gh.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, gh.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, gh.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: Tk
            }), (0, gh.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [Hk, (0, gh.jsx)(JB.f, {
                tooltipInner: tV("codeEditor:closeTooltip"),
                children: (0, gh.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  "data-click-sound": "on",
                  onClick: () => {
                    rx()
                  },
                  children: (0, gh.jsx)(fh.j, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), tk]
        })
      }))
  },
  43034: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh,
      g: () => nh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1924),
      vh = Bh(1364);
    const Zh = 200,
      Rh = 160;

    function nh() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function oh(hh) {
      let {
        side: bh,
        defaultSize: Bh,
        covers: Vh,
        onClose: nh,
        className: oh,
        children: Wh
      } = hh;
      const Th = (0, xh.useRef)(null),
        [Hh, th] = (0, xh.useState)(null),
        [fh, Xh] = (0, xh.useState)(Bh);
      fh !== Bh && (Xh(Bh), th(null));
      const Kh = (0, xh.useRef)(null),
        mh = "top" === bh || "bottom" === bh,
        wh = hh => mh ? hh.clientY : hh.clientX,
        lh = () => {
          Kh.current = null
        };
      return (0, vh.jsxs)("div", {
        ref: Th,
        className: kh()("ResizableSidePanel", bh && `ResizableSidePanel-${bh}`, oh, {
          Covers: "always" === Vh,
          CoversWhenNarrow: "narrow" === Vh,
          Dragged: null !== Hh
        }),
        style: {
          [mh ? "height" : "width"]: null !== Hh && void 0 !== Hh ? Hh : Bh
        },
        children: [Wh, bh && (0, vh.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": mh ? "horizontal" : "vertical",
          onPointerDown: hh => {
            if (0 !== hh.button) return;
            hh.preventDefault();
            const bh = Th.current,
              Bh = Array.from(bh.parentElement.children).reduce(((hh, Bh) => {
                const xh = getComputedStyle(Bh);
                if (Bh === bh || "0" === xh.flexGrow) return hh;
                const Vh = mh ? xh.minHeight : xh.minWidth,
                  kh = parseFloat(Vh);
                "auto" === Vh || Vh.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${Vh} isn't a length, so it may be squeezed`);
                const Oh = Math.max(Rh, kh || 0);
                return hh + Math.max(0, (hh => mh ? hh.clientHeight : hh.clientWidth)(Bh) - Oh)
              }), 0),
              xh = mh ? bh.offsetHeight : bh.offsetWidth,
              Vh = Math.min(Zh, xh),
              kh = Math.max(Vh, xh + Bh);
            Kh.current = {
              start: wh(hh),
              startSize: xh,
              minSize: Vh,
              maxSize: kh
            }, hh.currentTarget.setPointerCapture(hh.pointerId)
          },
          onPointerMove: hh => {
            const Bh = Kh.current;
            if (!Bh) return;
            const xh = "right" === bh || "bottom" === bh ? Bh.start - wh(hh) : wh(hh) - Bh.start;
            th(Math.min(Bh.maxSize, Math.max(Bh.minSize, Bh.startSize + xh)))
          },
          onPointerUp: lh,
          onPointerCancel: lh,
          onLostPointerCapture: lh
        }), nh && (0, vh.jsx)(Oh.j, {
          className: "ResizableSidePanelClose",
          onClick: nh
        })]
      })
    }
  },
  43045: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    var xh = Bh(42957);

    function Vh(hh, bh) {
      var Bh;
      const xh = kh(hh, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        Vh = null === (Bh = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(xh)) || void 0 === Bh ? void 0 : Bh[1],
        Oh = Vh && void 0 !== bh ? function(hh, bh) {
          const Bh = bh.replace(/[$.]/g, "\\$&"),
            xh = new RegExp(`(^|[^\\w$.])${Bh}\\s*\\(`),
            Vh = hh.split("\n").flatMap(((hh, bh) => xh.test(hh) ? [bh + 1] : []));
          return 1 === Vh.length ? Vh[0] : void 0
        }(bh, Vh) : void 0;
      return Oh ? {
        text: kh(hh, !1),
        line: Oh
      } : {
        text: xh
      }
    }

    function kh(hh, bh) {
      const Bh = hh.replace(xh.j, ""),
        [Vh, ...kh] = Bh.split("\n"),
        {
          when: Oh,
          rest: vh
        } = function(hh) {
          const bh = /^Error in world code init:\s*/.exec(hh);
          if (bh) return {
            when: "when your world started",
            rest: hh.slice(bh[0].length)
          };
          const Bh = /^World code (?:error|could not start):\s*/.exec(hh);
          if (Bh) return {
            when: "",
            rest: hh.slice(Bh[0].length)
          };
          const xh = /^World code (\w+):\s*/.exec(hh);
          return xh ? {
            when: `in ${xh[1]}`,
            rest: hh.slice(xh[0].length)
          } : {
            when: "",
            rest: hh
          }
        }(Vh.trim()),
        Zh = Oh && bh ? ` ${Oh}` : "",
        Rh = /(?:ApiError:\s*)?(\w+) didn't work/.exec(vh);
      if (Rh) {
        var nh, oh, Wh, Th, Hh;
        const hh = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (nh = null === (oh = kh[0]) || void 0 === oh ? void 0 : oh.trim()) && void 0 !== nh ? nh : ""),
          bh = null === (Wh = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (Th = null === (Hh = kh[1]) || void 0 === Hh ? void 0 : Hh.trim()) && void 0 !== Th ? Th : "")) || void 0 === Wh ? void 0 : Wh[1],
          Bh = bh ? function(hh) {
            const bh = hh.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(bh) || !/^[a-z]/i.test(bh) ? bh : `${/^[aeiou]/i.test(bh)?"an":"a"} ${bh}`
          }(bh) : void 0;
        return Bh && null !== hh && void 0 !== hh && hh[3] ? `api.${Rh[1]} needs ${Bh}, but it got ${hh[3]}${Zh}.` : hh ? `api.${Rh[1]} couldn't use its ${th=Number(hh[1]),1===th?"first":2===th?"second":3===th?"third":4===th?"fourth":`#${th}`} argument${Zh}.${Bh?` It needs ${Bh}.`:""}` : `api.${Rh[1]} didn't work${Zh}.`
      }
      var th;
      const fh = /TypeError:\s*(?:(.+?) is )?not a function/.exec(vh);
      if (fh) return fh[1] ? `${fh[1]} isn't a function${Zh}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${Zh}. Check each name it calls is spelt exactly right.`;
      const Xh = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(vh);
      if (Xh) return `${Xh[1]} isn't defined${Zh}. Check the spelling, or create it before using it.`;
      const Kh = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(vh);
      if (Kh) {
        var mh;
        const hh = null !== (mh = Kh[1]) && void 0 !== mh ? mh : Kh[3];
        return `Your code tried to read${hh?` .${hh}`:" something"} from ${Kh[2]}${Zh}: a value it expected wasn't there.`
      }
      const wh = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(vh);
      if (wh) {
        var lh;
        const hh = null !== (lh = wh[1]) && void 0 !== lh ? lh : wh[3];
        return `Your code tried to set ${hh?`.${hh}`:"something"} on ${wh[2]}${Zh}: a value it expected wasn't there.`
      }
      const Ch = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(vh);
      if (Ch) {
        const [, hh, bh, Bh] = Ch, {
          thing: xh,
          kind: Vh
        } = function(hh, bh) {
          return "string" === hh ? {
            thing: `the text "${bh}"`,
            kind: "text"
          } : "boolean" === hh ? {
            thing: `the value ${bh}`,
            kind: "true or false"
          } : {
            thing: `the number ${bh}`,
            kind: "a number"
          }
        }(bh, Bh);
        return `Your code tried to give ${xh} a .${hh}${Zh}, but ${Vh} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(vh) ? `A function kept calling itself and never stopped${Zh}.` : `Your code hit an error${Zh}: ${vh.replace(/^\w*Error:\s*/,"")}`
    }
  },
  43007: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      g: () => vh,
      h: () => Oh
    });
    var xh = Bh(43009),
      Vh = Bh(43017),
      kh = Bh(1364);
    const Oh = new xh.b("aiHelperMistralSafetyCheck"),
      vh = new Vh.d((() => {
        Oh.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: hh
          } = await Bh.e(194).then((() => Bh(10790)));
          return (0, kh.jsx)(hh, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            Oh.set(!1)
          }
        }
      });
    async function Zh() {
      return null !== await Oh.refresh() ? Oh.get() : null === Oh.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await vh.ask(), Oh.get())
    }
  },
  43017: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    var xh = Bh(42977);
    class Vh {
      constructor(hh, bh) {
        this.accept = hh, this.popup = bh, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var hh, bh;
          const [{
            NotificationProvider: kh
          }, Oh] = await Promise.all([Promise.resolve().then((() => Bh(1804))), this.popup.notice()]), vh = kh.showPromptPopup({
            title: this.popup.title,
            subtitle: Oh,
            confirmText: this.popup.confirmText,
            cancelText: null !== (hh = null === (bh = this.popup.optOut) || void 0 === bh ? void 0 : bh.cancelText) && void 0 !== hh ? hh : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: xh.c
          });
          this.closePopup = vh.tearDownNotification;
          const Zh = await vh.getResult();
          if (!0 === Zh) this.accept();
          else if (!1 === Zh) {
            var Vh;
            null === (Vh = this.popup.optOut) || void 0 === Vh || Vh.decline()
          }
          return !0 === Zh
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  43081: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      g: () => xh
    });
    const xh = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function Vh(hh, bh, Bh) {
      return {
        key: hh,
        label: `Code block at ${bh.join(", ")}`,
        codeBlock: !0,
        pos: bh,
        canChangePos: Bh
      }
    }
  },
  43078: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh,
      g: () => kh,
      k: () => Oh,
      m: () => Vh
    });
    const xh = "code block",
      Vh = "World Code/";

    function kh(hh) {
      return hh.trim().toLowerCase().startsWith(Vh.toLowerCase())
    }

    function Oh(hh) {
      return hh.trim().slice(Vh.length).replace(/^\.?\//, "")
    }
  },
  43009: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      d: () => nh
    });
    var xh = Bh(52),
      Vh = Bh(23),
      kh = Bh(34);
    let Oh = null;
    async function vh() {
      var hh, bh;
      return Oh ??= Promise.resolve().then((() => Bh(1391))).then((hh => hh.userContextManager)), null !== (hh = null === (bh = (await Oh).peekCurrentUserContextOwner()) || void 0 === bh ? void 0 : bh.whamm) && void 0 !== hh ? hh : null
    }
    class Zh {
      constructor(hh) {
        this.storageKey = hh, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = hh => (this.listen(), this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        })
      }
      get() {
        var hh, bh;
        return null === this.player ? null : null !== (hh = null !== (bh = this.unsaved.get(this.player)) && void 0 !== bh ? bh : this.readAnswers()[this.player]) && void 0 !== hh ? hh : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const hh = this.accountChanges,
          bh = await vh().catch((hh => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, hh), null)));
        return null !== bh && bh !== this.player && hh === this.accountChanges && (this.player = bh, this.notify()), this.get()
      }
      set(hh) {
        null !== this.player ? (kh.e.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: hh
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, hh), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const hh = kh.e.getItem(this.storageKey);
        return null !== hh && "object" === typeof hh ? hh : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), Vh.i.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const hh of this.listeners) hh()
      }
    }

    function Rh(hh) {
      return {
        answer: hh.get(),
        hasPlayer: null !== hh.getPlayer()
      }
    }

    function nh(hh) {
      const [bh, Bh] = (0, xh.useState)((() => Rh(hh)));
      return (0, xh.useEffect)((() => {
        const bh = hh.subscribe((() => {
          Bh(Rh(hh))
        }));
        return hh.refresh(), bh
      }), [hh]), bh
    }
  },
  43021: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      g: () => Rh,
      h: () => nh,
      j: () => Hh,
      k: () => oh,
      l: () => Zh,
      p: () => Wh,
      t: () => Th,
      v: () => th
    });
    var xh = Bh(52),
      Vh = Bh(34),
      kh = Bh(87);
    class Oh {
      constructor(hh, bh, Bh) {
        let xh = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = hh, this.defaultValue = bh, this.parse = Bh, this.canChange = xh, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var hh;
          null === this.value && (this.value = null !== (hh = this.parse(Vh.e.getItem(this.storageKey))) && void 0 !== hh ? hh : this.defaultValue);
          return this.value
        }, this.set = hh => {
          this.value = hh, Vh.e.setItem(this.storageKey, hh);
          for (const bh of this.listeners) bh(hh)
        }
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
    }

    function vh(hh) {
      return "boolean" === typeof hh ? hh : null
    }
    const Zh = new Oh("codeEditorLightMode", !1, vh),
      Rh = new Oh("codeEditorAiHints", !0, vh),
      nh = new Oh("codeEditorAiKeySafetyCheck", !0, vh, kh.featureFlags.isOwnTopLevelSite),
      oh = new Oh("codeEditorErrorNotes", !0, vh),
      Wh = new Oh("codeEditorLogNotes", !1, vh),
      Th = new Oh("codeEditorWhatRan", !1, vh),
      Hh = new Oh("codeEditorConsoleShown", !0, vh);

    function th(hh) {
      const [bh, Bh] = (0, xh.useState)(hh.get);
      return (0, xh.useEffect)((() => {
        const bh = hh.subscribe(Bh);
        return Bh(hh.get()), bh
      }), [hh]), [bh, hh.set]
    }
  },
  42977: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = "CodeEditorPopup"
  },
  43025: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Rh,
      f: () => Zh
    });
    var xh = Bh(1804),
      Vh = Bh(43007),
      kh = Bh(43021),
      Oh = Bh(42977);

    function vh(hh, bh, Bh) {
      hh ? Bh(!0) : xh.NotificationProvider.showPromptPopup({
        title: bh,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: Oh.c
      }).getResult().then((hh => {
        !0 === hh && Bh(!1)
      }))
    }

    function Zh(hh) {
      vh(hh, "aiHelperSafetyCheck:offWarning", (hh => {
        Vh.h.set(hh)
      }))
    }

    function Rh(hh) {
      vh(hh, "codeEditorAiKeySafetyCheck:offWarning", kh.h.set)
    }
  },
  43051: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      g: () => kh,
      k: () => Oh
    });
    var xh = Bh(42957);

    function Vh(hh, bh) {
      return "errors" === bh ? (0, xh.k)(hh.kind) : "logs" !== bh || ("log" === hh.kind || "result" === hh.kind)
    }

    function kh(hh) {
      return "pending" === hh.verdict
    }

    function Oh(hh) {
      return hh.findLast((hh => !kh(hh)))
    }
  },
  43063: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh
    });
    var xh = Bh(42957);

    function Vh(hh) {
      var bh;
      let {
        kind: Bh,
        text: xh,
        callback: Vh,
        codeBlock: kh,
        location: Oh
      } = hh;
      return JSON.stringify([Bh, null !== Vh && void 0 !== Vh ? Vh : null, null !== kh && void 0 !== kh ? kh : null, Oh ? [Oh.path, Oh.line, null !== (bh = Oh.column) && void 0 !== bh ? bh : null] : null, xh])
    }
    class kh {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(hh, bh, Bh, kh, Oh, vh) {
        var Zh, Rh;
        const nh = function(hh, bh) {
            return "log" === hh ? bh.replace(/^Log: /, "") : "error" === hh ? bh.replace(xh.j, "") : bh
          }(Bh.kind, kh),
          oh = null !== (Zh = Bh.repeats) && void 0 !== Zh ? Zh : 1,
          Wh = null === (Rh = Bh.codeBlock) || void 0 === Rh ? void 0 : Rh.pos,
          Th = Vh({
            kind: Bh.kind,
            text: nh,
            callback: Bh.callback,
            codeBlock: Wh,
            location: Bh.location
          }),
          Hh = this.outputRunEntryIds.get(Th),
          th = void 0 === Hh ? -1 : hh.findIndex((hh => hh.id === Hh));
        if (-1 !== th) {
          const Bh = {
            ...hh[th],
            count: hh[th].count + oh,
            lastAt: vh
          };
          return {
            entries: [...hh.slice(0, th), Bh, ...hh.slice(th + 1)],
            runs: bh
          }
        }
        const fh = {
          id: this.nextEntryId++,
          kind: Bh.kind,
          text: nh,
          ...void 0 !== Bh.callback ? {
            callback: Bh.callback
          } : {},
          ...Wh ? {
            codeBlock: Wh
          } : {},
          ...Bh.location ? {
            location: Bh.location
          } : {},
          count: oh,
          lastAt: vh,
          runId: Oh
        };
        if (this.outputRunEntryIds.set(Th, fh.id), hh.length < 500) return {
          entries: [...hh, fh],
          runs: bh
        };
        const Xh = [...hh, fh],
          Kh = Xh.findIndex((hh => {
            let {
              kind: bh
            } = hh;
            return !(0, xh.k)(bh)
          })),
          mh = -1 === Kh ? 0 : Kh,
          wh = Xh[mh],
          lh = [...Xh.slice(0, mh), ...Xh.slice(mh + 1)],
          Ch = Vh(wh);
        return this.outputRunEntryIds.get(Ch) === wh.id && this.outputRunEntryIds.delete(Ch), {
          entries: lh,
          runs: bh.filter((hh => hh.id >= lh[0].runId))
        }
      }
    }
  },
  43060: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Rh,
      d: () => nh
    });
    var xh = Bh(42957),
      Vh = Bh(3808),
      kh = Bh(42746),
      Oh = Bh(43063),
      vh = Bh(43051),
      Zh = Bh(43072);
    const Rh = 2e4;
    const nh = new class {
      constructor(hh) {
        this.deps = hh, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new Oh.e, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = hh => (this.listeners.add(hh), this.listen(), () => {
          this.listeners.delete(hh), this.stopIfUnheard()
        }), this.subscribeErrors = hh => (this.errorListeners.add(hh), this.listen(), () => {
          this.errorListeners.delete(hh), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), Rh)
      }
      clear() {
        var hh, bh;
        this.entryMerger.forgetRepeats();
        const Bh = null !== (hh = null === (bh = (0, vh.k)(this.state.runs)) || void 0 === bh ? void 0 : bh.id) && void 0 !== hh ? hh : 0,
          xh = this.state.runs.filter((hh => hh.id >= Bh));
        this.setState({
          ...this.state,
          entries: [],
          runs: xh
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((hh => {
          this.addLine(hh)
        })), this.deps.source.subscribeActivity((hh => {
          this.addActivity(hh)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const hh of this.stopListening) hh();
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
      withoutEmptyRuns(hh) {
        const bh = (0, vh.k)(this.state.runs),
          Bh = new Set(this.state.entries.map((hh => hh.runId)));
        return hh.filter((hh => (0, vh.g)(hh) || hh === bh || Bh.has(hh.id)))
      }
      addRun(hh, bh) {
        this.armLeave();
        const Bh = "pending" === hh,
          xh = this.withoutEmptyRuns(this.state.runs),
          Vh = xh.findIndex(vh.g),
          kh = Bh || -1 === Vh ? xh.length : Vh,
          Oh = kh === xh.length ? this.nextRunId : xh[kh].id;
        this.nextRunId++;
        const Zh = {
            id: Oh,
            startedAt: this.deps.now(),
            verdict: hh,
            callbacks: [],
            mine: bh
          },
          Rh = xh.slice(kh).map((hh => ({
            ...hh,
            id: hh.id + 1
          }))),
          nh = [...xh.slice(0, kh), Zh, ...Rh];
        return Bh ? this.setState({
          ...this.state,
          runs: nh
        }) : this.beginOutputRun(nh, hh), Oh
      }
      beginOutputRun(hh, bh) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: hh,
          activity: "notStarted" === bh ? this.state.activity : null
        })
      }
      updateRun(hh, bh) {
        const Bh = this.state.runs.map((Bh => Bh.id === hh ? {
          ...Bh,
          ...bh
        } : Bh));
        this.setState({
          ...this.state,
          runs: Bh
        })
      }
      answerRun(hh) {
        var bh, Bh, xh;
        const Vh = this.state.runs.at(-1),
          kh = (null === Vh || void 0 === Vh ? void 0 : Vh.id) === this.lateRunId && "unchanged" === Vh.verdict && this.deps.now() - Vh.startedAt < 6e4,
          Oh = null !== (bh = this.state.runs.findLast(vh.g)) && void 0 !== bh ? bh : kh ? Vh : void 0;
        if (!Oh) return null;
        this.lateRunId = null;
        const Zh = null !== (Bh = null === (xh = (0, vh.k)(this.state.runs)) || void 0 === xh ? void 0 : xh.callbacks) && void 0 !== Bh ? Bh : [];
        return this.beginOutputRun(this.state.runs.map((bh => bh === Oh ? {
          ...bh,
          verdict: hh,
          callbacks: []
        } : (0, vh.g)(bh) ? {
          ...bh,
          verdict: "unchanged",
          callbacks: Zh
        } : bh)), hh), Oh.id
      }
      settleUnansweredRuns() {
        var hh, bh;
        const Bh = this.deps.now(),
          xh = this.state.runs.filter((hh => (0, vh.g)(hh) && Bh - hh.startedAt >= Rh));
        if (0 === xh.length) {
          const hh = this.state.runs.find(vh.g);
          return void(hh && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), hh.startedAt + Rh - Bh))
        }
        const Vh = null !== (hh = null === (bh = (0, vh.k)(this.state.runs)) || void 0 === bh ? void 0 : bh.callbacks) && void 0 !== hh ? hh : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = xh[xh.length - 1].id;
        const kh = this.state.runs.map((hh => xh.includes(hh) ? {
          ...hh,
          verdict: "unchanged",
          callbacks: Vh
        } : hh));
        this.setState({
          ...this.state,
          runs: kh
        })
      }
      followLoad(hh, bh) {
        var Bh;
        const xh = this.outputLoad;
        if (null !== xh && hh <= xh.load && (null !== xh.runId || !bh)) return this.outputLoad = {
          ...xh,
          started: xh.started || bh
        }, this.outputLoad;
        const Vh = null === xh && !bh && !this.state.runs.some(vh.g) ? null : null !== (Bh = this.answerRun("running")) && void 0 !== Bh ? Bh : this.addRun("running", !1);
        return this.outputLoad = {
          load: hh,
          runId: Vh,
          started: bh
        }, this.outputLoad
      }
      addLine(hh) {
        var bh;
        let {
          content: Bh,
          worldCodeOutput: kh
        } = hh;
        if (!kh) return;
        this.armLeave();
        const Oh = void 0 === kh.load ? null : this.followLoad(kh.load, "started" === kh.kind);
        if ("started" === kh.kind) {
          var Zh;
          if (Oh && null !== Oh.runId) this.updateRun(Oh.runId, {
            verdict: "running",
            callbacks: null !== (Zh = kh.callbacks) && void 0 !== Zh ? Zh : [],
            mine: !0 === kh.submittedByYou
          });
          return
        }
        const Rh = "notStarted" === kh.kind || "error" === kh.kind && kh.callback === xh.h;
        Oh && null !== Oh.runId && Rh && !Oh.started ? this.updateRun(Oh.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== kh.kind || null !== (null === Oh || void 0 === Oh ? void 0 : Oh.runId) && (Oh || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const nh = (0, Vh.e)(Bh),
          oh = (0, vh.k)(this.state.runs),
          Wh = null !== (bh = null === oh || void 0 === oh ? void 0 : oh.id) && void 0 !== bh ? bh : 0,
          Th = (0, xh.k)(kh.kind),
          {
            entries: Hh,
            runs: th
          } = this.entryMerger.add(this.state.entries, this.state.runs, kh, nh, Wh, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: Hh,
            runs: th
          }), Th) {
          var fh;
          const hh = {
            text: nh,
            runId: Wh,
            mine: null !== (fh = null === oh || void 0 === oh ? void 0 : oh.mine) && void 0 !== fh && fh
          };
          for (const bh of this.errorListeners) bh(hh)
        }
      }
      addActivity(hh) {
        let {
          load: bh,
          windowMs: Bh,
          callbacks: xh
        } = hh;
        if (this.armLeave(), this.followLoad(bh, !1).load !== bh) return;
        const Vh = this.deps.now(),
          kh = {
            windowMs: Bh,
            callbacks: xh.map((hh => {
              let {
                callback: bh,
                runs: Bh,
                recentRuns: xh,
                errors: kh,
                ms: Oh,
                lastRanMsAgo: vh
              } = hh;
              return {
                callback: bh,
                runs: Bh,
                recentRuns: xh,
                errors: kh,
                ms: Oh,
                lastRanAt: null === vh ? null : Vh - vh
              }
            })).sort(((hh, bh) => hh.callback.localeCompare(bh.callback)))
          };
        this.setState({
          ...this.state,
          activity: kh
        })
      }
      setState(hh) {
        this.state = hh;
        for (const bh of this.listeners) bh()
      }
    }({
      source: new Zh.d,
      onNextLeave: kh.b,
      now: Date.now,
      setTimeout: (hh, bh) => {
        window.setTimeout(hh, bh)
      }
    })
  },
  43072: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    var xh = Bh(23);
    class Vh {
      subscribeChat(hh) {
        return (0, xh.m)("chat", hh)
      }
      subscribeActivity(hh) {
        return (0, xh.m)("worldCodeCallbackActivity", hh)
      }
      subscribeRuns(hh) {
        return (0, xh.m)("codeBlockRun", hh)
      }
    }
  },
  42993: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Lh,
      B: () => Wh,
      E: () => ah,
      I: () => Yh,
      L: () => Qh,
      O: () => Sh,
      d: () => Hh,
      e: () => Zh,
      h: () => th,
      j: () => ph,
      n: () => vh,
      p: () => nh,
      s: () => Th,
      t: () => fh,
      x: () => wh,
      z: () => dh
    });
    var xh = Bh(4860),
      Vh = Bh(42991);
    const kh = "bloxd-world-code-directory-sync",
      Oh = "handles",
      vh = "[INVALID SCHEMATIC PLACEHOLDER]";

    function Zh(hh, bh) {
      return `${hh}::${bh}`
    }
    const Rh = new Set(["node_modules", ".git"]);

    function nh() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function oh() {
      return new Promise(((hh, bh) => {
        const Bh = indexedDB.open(kh, 1);
        Bh.onupgradeneeded = () => {
          const hh = Bh.result;
          hh.objectStoreNames.contains(Oh) || hh.createObjectStore(Oh)
        }, Bh.onsuccess = () => {
          hh(Bh.result)
        }, Bh.onerror = () => {
          var hh;
          bh(null !== (hh = Bh.error) && void 0 !== hh ? hh : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function Wh(hh, bh) {
      const Bh = await oh();
      try {
        await new Promise(((xh, Vh) => {
          const kh = Bh.transaction(Oh, "readwrite");
          kh.objectStore(Oh).put(bh, hh), kh.oncomplete = () => {
            xh()
          }, kh.onerror = () => {
            var hh;
            Vh(null !== (hh = kh.error) && void 0 !== hh ? hh : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        Bh.close()
      }
    }
    async function Th(hh) {
      const bh = await oh();
      try {
        return await new Promise(((Bh, xh) => {
          const Vh = bh.transaction(Oh, "readonly").objectStore(Oh).get(hh);
          Vh.onsuccess = () => {
            var hh;
            Bh(null !== (hh = Vh.result) && void 0 !== hh ? hh : null)
          }, Vh.onerror = () => {
            var hh;
            xh(null !== (hh = Vh.error) && void 0 !== hh ? hh : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        bh.close()
      }
    }
    async function Hh(hh) {
      const bh = await oh();
      try {
        await new Promise(((Bh, xh) => {
          const Vh = bh.transaction(Oh, "readwrite");
          Vh.objectStore(Oh).delete(hh), Vh.oncomplete = () => {
            Bh()
          }, Vh.onerror = () => {
            var hh;
            xh(null !== (hh = Vh.error) && void 0 !== hh ? hh : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        bh.close()
      }
    }
    async function th(hh) {
      const bh = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await hh.queryPermission(bh) || "granted" === await hh.requestPermission(bh)
    }
    async function fh(hh) {
      if (!nh()) return null;
      try {
        const bh = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await Wh(hh, bh), bh
      } catch (bh) {
        if (function(hh) {
            return hh instanceof DOMException && "AbortError" === hh.name
          }(bh)) return null;
        throw bh
      }
    }

    function Xh(hh) {
      return hh.startsWith(".") || Rh.has(hh)
    }

    function Kh(hh) {
      if (!hh) return !0;
      const bh = hh.split("/");
      for (const Bh of bh)
        if ("" === Bh || "." === Bh || ".." === Bh) return !1;
      return !0
    }
    async function mh(hh, bh, Bh) {
      for await (const [kh, Oh] of hh.entries()) {
        if ("directory" === Oh.kind) {
          if (Xh(kh)) continue;
          const hh = bh ? `${bh}/${kh}` : kh;
          if (!Kh(hh)) continue;
          await mh(Oh, hh, Bh);
          continue
        }
        const hh = bh ? `${bh}/${kh}` : kh;
        if (!(0, xh.u)(hh) && !(0, Vh.b)(hh)) continue;
        const vh = await Oh.getFile();
        Bh[hh] = (0, Vh.b)(hh) ? await Ih(vh) : await vh.text()
      }
    }
    async function wh(hh) {
      const bh = {};
      return await mh(hh, "", bh), bh
    }

    function lh(hh) {
      return !(!hh || hh !== hh.trim() || hh.startsWith("/") || hh.includes("\\") || hh.includes("\0")) && Kh(hh)
    }
    async function Ch(hh, bh, Bh) {
      const xh = bh.split("/"),
        Vh = xh[xh.length - 1];
      let kh = hh;
      for (let Oh = 0; Oh < xh.length - 1; Oh++) kh = await kh.getDirectoryHandle(xh[Oh], {
        create: Bh
      });
      return {
        dir: kh,
        fileName: Vh
      }
    }
    async function ih(hh, bh, Bh) {
      if (!lh(bh)) throw new Error(`Refusing to write unsafe path: ${bh}`);
      const {
        dir: xh,
        fileName: Vh
      } = await Ch(hh, bh, !0), kh = await xh.getFileHandle(Vh, {
        create: !0
      }), Oh = await kh.createWritable();
      await Oh.write(Bh), await Oh.close()
    }
    async function Yh(hh, bh, Bh) {
      const xh = await async function(hh, bh) {
        if (!lh(bh)) return null;
        try {
          const {
            dir: Bh,
            fileName: xh
          } = await Ch(hh, bh, !1), Vh = await Bh.getFileHandle(xh), kh = await Vh.getFile();
          return await kh.text()
        } catch (Bh) {
          if (Bh instanceof DOMException && ("NotFoundError" === Bh.name || "NotAllowedError" === Bh.name)) return null;
          throw Bh
        }
      }(hh, bh);
      xh !== Bh && await ih(hh, bh, Bh)
    }
    async function Qh(hh, bh, Bh) {
      if (!(0, xh.u)(bh) && !(0, Vh.b)(bh)) throw new Error(`Refusing to write non-allowlisted path: ${bh}`);
      if ((0, Vh.b)(bh)) {
        if (await Jh(hh, bh) === vh) throw new Error(`Move the binary schematic ${bh} outside the linked folder before syncing its placeholder`)
      }
      await ih(hh, bh, Bh)
    }
    async function Lh(hh, bh) {
      if (!lh(bh)) throw new Error(`Refusing to remove unsafe path: ${bh}`);
      try {
        const {
          dir: Bh,
          fileName: xh
        } = await Ch(hh, bh, !1);
        await Bh.removeEntry(xh)
      } catch (Bh) {
        if (Bh instanceof DOMException && ("NotFoundError" === Bh.name || "NotAllowedError" === Bh.name)) return;
        throw Bh
      }
    }
    async function ph(hh, bh) {
      if (!lh(bh)) return null;
      try {
        const Bh = bh.split("/");
        let xh = hh;
        for (const hh of Bh) xh = await xh.getDirectoryHandle(hh);
        return xh
      } catch (Bh) {
        if (Bh instanceof DOMException && ("NotFoundError" === Bh.name || "NotAllowedError" === Bh.name)) return null;
        throw Bh
      }
    }
    async function dh(hh, bh) {
      if ((0, xh.u)(bh) || (0, Vh.b)(bh)) {
        if ((0, Vh.b)(bh)) {
          if (await Jh(hh, bh) === vh) throw new Error(`Refusing to remove a binary schematic: ${bh}`)
        }
        await Lh(hh, bh)
      }
    }
    async function Ih(hh) {
      if (hh.size > 64) return vh;
      const bh = await hh.text();
      return Array.from(bh).some((hh => {
        const bh = hh.charCodeAt(0);
        return bh < 9 || bh > 13 && bh < 32 || 65533 === bh
      })) ? vh : bh
    }
    async function Jh(hh, bh) {
      try {
        const {
          dir: Bh,
          fileName: xh
        } = await Ch(hh, bh, !1);
        return await Ih(await (await Bh.getFileHandle(xh)).getFile())
      } catch (Bh) {
        if (Bh instanceof DOMException && "NotFoundError" === Bh.name) return null;
        throw Bh
      }
    }
    async function Sh(hh, bh) {
      const Bh = await wh(hh);
      for (const xh of Object.keys(Bh)) xh in bh || (0, Vh.b)(xh) || await dh(hh, xh);
      for (const [kh, Oh] of Object.entries(bh))((0, xh.u)(kh) || (0, Vh.b)(kh)) && await Qh(hh, kh, Oh)
    }

    function ah(hh, bh) {
      var Bh, xh;
      let Vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kh = null !== (Bh = Vh.debounceMs) && void 0 !== Bh ? Bh : 300,
        Oh = null !== (xh = Vh.pollMs) && void 0 !== xh ? xh : 1e3;
      let vh = !1,
        Zh = null,
        Rh = null,
        nh = null;
      const oh = () => {
          vh || (Zh && clearTimeout(Zh), Zh = setTimeout((() => {
            Zh = null, Wh()
          }), kh))
        },
        Wh = async () => {
          if (!vh) try {
            if (!await th(hh, "readwrite")) return;
            const Bh = await wh(hh);
            vh || bh(Bh)
          } catch (Bh) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", Bh)
          }
        };
      Wh();
      const Th = window.FileSystemObserver;
      if (Th) try {
        nh = new Th((() => {
          oh()
        })), nh.observe(hh, {
          recursive: !0
        })
      } catch (Hh) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", Hh), nh = null
      }
      return nh || (Rh = setInterval((() => {
        oh()
      }), Oh)), () => {
        vh = !0, Zh && clearTimeout(Zh), Rh && clearInterval(Rh), nh && nh.disconnect()
      }
    }
  },
  42777: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => mh
    });
    var xh = Bh(1546),
      Vh = Bh(52),
      kh = Bh(66),
      Oh = Bh(1467),
      vh = Bh(1326),
      Zh = Bh.n(vh),
      Rh = Bh(2374),
      nh = Bh(1835),
      oh = Bh(1559),
      Wh = Bh(1950),
      Th = Bh(2226),
      Hh = Bh(1943),
      th = Bh(2234),
      fh = Bh(1916),
      Xh = Bh(1364);
    const Kh = 14;

    function mh(hh) {
      let {
        className: bh,
        triggerElementRef: Bh,
        options: vh
      } = hh;
      const {
        t: mh
      } = (0, Oh.D)(), [wh, lh] = (0, Vh.useState)(!1), [Ch, ih] = (0, Vh.useState)({
        x: 0,
        y: 0
      }), Yh = (0, Vh.useRef)(null), Qh = vh.filter((hh => !1 !== hh.show)), Lh = (0, Vh.useRef)(!1);
      return Lh.current = Qh.length > 0, (0, Vh.useEffect)((() => {
        let hh = null;
        const bh = bh => {
            hh = {
              x: bh.clientX,
              y: bh.clientY
            }
          },
          xh = bh => {
            if (null === hh || !(0, Hh.c)(hh, bh)) return;
            hh = null, Lh.current && (0, th.f)();
            const Bh = Kh * (0, Rh.getRemInPx)();
            ih({
              x: Math.min(bh.clientX, window.innerWidth - Bh - 5),
              y: bh.clientY
            }), lh((hh => !hh))
          },
          Vh = hh => {
            var bh;
            null !== (bh = Yh.current) && void 0 !== bh && bh.contains(hh.relatedTarget) || lh(!1)
          },
          kh = Bh.current;
        return kh.addEventListener("pointerdown", bh), kh.addEventListener("pointerup", xh), kh.addEventListener("mouseleave", Vh), () => {
          kh.removeEventListener("pointerdown", bh), kh.removeEventListener("pointerup", xh), kh.removeEventListener("mouseleave", Vh)
        }
      }), [Bh]), (0, Vh.useEffect)((() => {
        if (wh) return (0, Th.e)("pointerdown", (hh => {
          !Yh.current || Yh.current.contains(hh.target) || Bh.current.contains(hh.target) || lh(!1)
        }))
      }), [wh, Bh]), (0, Vh.useLayoutEffect)((() => {
        if (!wh || !Yh.current) return;
        const hh = Yh.current.getBoundingClientRect().height,
          bh = Math.max(5, window.innerHeight - hh - 5);
        Ch.y > bh && ih({
          x: Ch.x,
          y: bh
        })
      }), [wh, Ch]), (0, oh.t)("popup", Yh, (() => {
        lh(!1)
      }), wh), wh && 0 !== Qh.length ? (0, kh.createPortal)((0, Xh.jsx)(xh.c, {
        level: 3,
        surface: "raised",
        ref: Yh,
        className: Zh()("FloatingActions", {
          [bh]: bh
        }),
        style: {
          width: `${Kh}rem`,
          top: Ch.y,
          left: Ch.x
        },
        children: Qh.map((hh => {
          let {
            icon: bh,
            text: Bh,
            onPointerDown: xh,
            analyticsClick: Vh
          } = hh;
          return (0, Xh.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: hh => {
              (0, th.i)(), void 0 !== Vh && (0, Wh.reportAnalyticsClick)(Vh), xh(hh), lh(!1), hh.stopPropagation()
            },
            children: [(0, Xh.jsx)(nh.b, {
              name: bh
            }), (0, Xh.jsx)("div", {
              children: mh(Bh)
            })]
          }, Bh)
        }))
      }), (0, fh.c)()) : null
    }
  },
  42786: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => oh
    });
    var xh = Bh(2678),
      Vh = Bh(4893),
      kh = Bh(42792),
      Oh = Bh(42798);
    const vh = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function Zh(hh, bh) {
      return async () => function(hh, bh, Bh) {
        return null === bh ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : bh.ok ? {
          message: {
            key: vh[hh.type]
          },
          next: Bh
        } : {
          message: {
            fromServer: bh.message
          },
          next: null
        }
      }(hh, await (0, kh.h)(hh), bh())
    }

    function Rh(hh) {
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
        run: Zh({
          type: "ban",
          name: hh
        }, (() => function(hh) {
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
            run: Zh({
              type: "unban",
              name: hh
            }, (() => null))
          }
        }(hh)))
      }
    }

    function nh(hh, bh) {
      if (null === hh) return [];
      const Bh = [],
        xh = function(hh, bh) {
          var Bh, xh;
          return null !== (Bh = null !== (xh = hh.here.find((hh => hh.name === bh))) && void 0 !== xh ? xh : hh.away.find((hh => hh.name === bh))) && void 0 !== Bh ? Bh : null
        }(hh, bh);
      var kh, vh;
      null !== xh && void 0 !== xh && xh.can.kick && Bh.push((kh = bh, vh = xh.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: Zh({
          type: "kick",
          name: kh
        }, (() => vh ? Rh(kh) : null))
      })), null !== xh && void 0 !== xh && xh.can.ban && Bh.push(Rh(bh));
      const nh = null !== xh && (0, Oh.e)(xh).length > 0;
      let oh = "lobbyManageEntry:manageLobby";
      return nh && (oh = "none" === xh.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), Bh.push({
        kind: "leave",
        icon: "users-gear",
        text: oh,
        destructive: !1,
        onClick: () => {
          (0, Vh.g)({
            page: "players",
            focusName: bh,
            source: nh ? "profile_card_role" : "profile_card"
          })
        }
      }), Bh
    }

    function oh(hh) {
      var bh;
      return nh(null !== (bh = xh.c.get("lobbyManage")) && void 0 !== bh ? bh : null, hh)
    }
  },
  42792: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      h: () => Zh
    });
    var xh = Bh(1950),
      Vh = Bh(2678),
      kh = Bh(2639);
    const Oh = 1e4;
    let vh = 0;

    function Zh(hh) {
      const bh = ++vh;
      return new Promise((Bh => {
        const vh = bh => {
            Zh(), clearTimeout(Rh), !1 === (null === bh || void 0 === bh ? void 0 : bh.ok) && (0, xh.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: hh.type
            }), Bh(bh)
          },
          Zh = Vh.c.subscribe("lobbyManage", (hh => {
            const Bh = function(hh, bh) {
              var Bh;
              return null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.results.find((hh => hh.requestId === bh))) && void 0 !== Bh ? Bh : null
            }(hh, bh);
            null !== Bh && vh(Bh)
          })),
          Rh = setTimeout((() => {
            vh(null)
          }), Oh);
        kh.gameBridge.send("lobbyManage", {
          ...hh,
          requestId: bh
        })
      }))
    }
    const Rh = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class nh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zh;
        this.onChange = hh, this.sendAction = bh, this.pending = new Map, this.statuses = new Map
      }
      send(hh, bh, Bh) {
        var xh;
        return this.statuses.delete(bh), this.pending.set(bh, (null !== (xh = this.pending.get(bh)) && void 0 !== xh ? xh : 0) + 1), this.sendAction(hh).then((hh => {
          var xh;
          const Vh = null !== hh && void 0 !== hh ? hh : {
              requestId: -1,
              ok: !1,
              message: Rh
            },
            kh = (null !== (xh = this.pending.get(bh)) && void 0 !== xh ? xh : 1) - 1;
          kh > 0 ? this.pending.set(bh, kh) : this.pending.delete(bh);
          const Oh = !Vh.ok || Vh.message.length > 0 ? Vh.message : null === Bh ? null : [Bh];
          return null !== Oh && this.statuses.set(bh, {
            ok: Vh.ok,
            text: Oh,
            until: Date.now() + 4e3
          }), this.onChange(), Vh
        }))
      }
      show(hh, bh) {
        this.statuses.set(hh, {
          ...bh,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(hh) {
        for (const [bh, Bh] of this.statuses) Bh.until <= hh && this.statuses.delete(bh)
      }
      nextDeadline() {
        let hh = null;
        for (const Bh of this.statuses.values()) {
          var bh;
          hh = Math.min(null !== (bh = hh) && void 0 !== bh ? bh : 1 / 0, Bh.until)
        }
        return hh
      }
      statusOf(hh, bh) {
        const Bh = this.statuses.get(hh);
        return !Bh || Bh.until <= bh ? null : {
          ok: Bh.ok,
          text: Bh.text
        }
      }
      isPending(hh) {
        return this.pending.has(hh)
      }
    }
  },
  42798: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => oh,
      d: () => nh,
      e: () => Rh,
      g: () => Oh,
      h: () => xh,
      k: () => kh
    });
    const xh = 2;

    function Vh(hh, bh, Bh) {
      const xh = hh.filter((hh => hh.name !== bh)),
        Vh = xh.filter((hh => "none" === hh.role)).sort(((hh, bh) => bh.at - hh.at)),
        kh = xh.filter((hh => "none" !== hh.role)).sort(((hh, bh) => Bh.indexOf(hh.role) - Bh.indexOf(bh.role) || bh.at - hh.at));
      return [...hh.some((hh => hh.name === bh)) && null !== bh ? [bh] : [], ...[...Vh, ...kh].map((hh => hh.name))]
    }

    function kh(hh, bh) {
      const Bh = hh.banned.map((hh => hh.name)),
        xh = new Set(Bh);
      return {
        here: Vh(hh.here, bh, hh.roles.map((hh => hh.role))),
        away: hh.away.filter((hh => !xh.has(hh.name))).map((hh => hh.name)),
        banned: Bh
      }
    }

    function Oh(hh, bh, Bh) {
      const xh = new Set([...hh.here, ...hh.away, ...hh.banned]),
        Vh = kh(bh, Bh),
        Oh = bh => {
          const Bh = Vh[bh].filter((hh => !xh.has(hh)));
          for (const hh of Bh) xh.add(hh);
          return [...hh[bh], ...Bh]
        };
      return {
        here: Oh("here"),
        away: Oh("away"),
        banned: Oh("banned")
      }
    }

    function vh(hh, bh) {
      const Bh = hh.here.find((hh => hh.name === bh));
      if (Bh) return {
        section: "here",
        player: Bh
      };
      const xh = hh.banned.find((hh => hh.name === bh));
      if (xh) return {
        section: "banned",
        bannedAt: xh.at
      };
      const Vh = hh.away.find((hh => hh.name === bh));
      return Vh ? {
        section: "away",
        player: Vh
      } : {
        section: "gone"
      }
    }
    const Zh = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Rh(hh) {
      const bh = hh.can.roles.filter((bh => "none" !== bh || "none" !== hh.role));
      return bh.some((bh => bh !== hh.role)) ? bh : []
    }

    function nh(hh, bh) {
      if ("banned" === hh.section) return {
        ...Zh,
        unban: !0
      };
      if ("gone" === hh.section) return Zh;
      const {
        player: Bh
      } = hh, xh = "here" === hh.section, Vh = Rh(Bh), kh = xh && bh && null !== Bh.gamemode && Bh.can.gamemode;
      return {
        gamemode: kh,
        roles: Vh,
        fixedRole: 0 !== Vh.length || "none" === Bh.role && !kh ? null : Bh.role,
        kick: xh && Bh.can.kick,
        ban: Bh.can.ban,
        unban: !1
      }
    }

    function oh(hh, bh) {
      return hh.here.filter((hh => hh.name !== bh && "none" === hh.role && hh.can.kick)).length
    }
  },
  43002: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      f: () => vh
    });
    var xh = Bh(52),
      Vh = Bh(4869),
      kh = Bh(42792);

    function Oh() {
      const hh = (0, Vh.h)("lobbyManage"),
        [bh, Bh] = (0, xh.useReducer)((hh => hh + 1), 0),
        [Oh] = (0, xh.useState)((() => new kh.e(Bh)));
      return (0, xh.useEffect)((() => {
        const hh = Oh.nextDeadline();
        if (null === hh) return;
        const bh = setTimeout((() => {
          Oh.expire(Date.now()), Bh()
        }), Math.max(0, hh - Date.now()));
        return () => {
          clearTimeout(bh)
        }
      })), (0, xh.useMemo)((() => null === hh ? null : {
        state: hh,
        send: (hh, bh, xh) => {
          const Vh = Oh.send(hh, bh, null !== xh && void 0 !== xh ? xh : null);
          return Bh(), Vh
        },
        statusOf: hh => Oh.statusOf(hh, Date.now()),
        showStatus: (hh, bh) => {
          Oh.show(hh, bh)
        },
        isPending: hh => Oh.isPending(hh)
      }), [hh, bh, Oh])
    }

    function vh() {
      const [hh, bh] = (0, xh.useState)(new Map);
      return {
        get: bh => hh.get(bh),
        hold: (0, xh.useCallback)(((hh, Bh, xh) => {
          bh((bh => new Map(bh).set(hh, Bh))), xh.then((() => {
            bh((bh => {
              const Bh = new Map(bh);
              return Bh.delete(hh), Bh
            }))
          }))
        }), [])
      }
    }
  },
  39404: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Wh,
      h: () => Hh
    });
    var xh = Bh(52),
      Vh = Bh(1804),
      kh = Bh(1467),
      Oh = Bh(1937),
      vh = Bh(6975),
      Zh = Bh(8513),
      Rh = Bh(1546),
      nh = Bh(1569),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        loading: bh,
        schematics: Bh,
        onSchematicPicked: xh,
        selectedSchematicIdList: Vh = [],
        disableAutoExport: Zh
      } = hh;
      const {
        t: Rh
      } = (0, kh.D)();
      return (0, oh.jsxs)("div", {
        className: "SchematicList",
        children: [bh && (0, oh.jsx)(Oh.c, {}), !bh && 0 === Bh.length && (0, oh.jsx)("div", {
          className: "NoSchematicsText",
          children: Rh("worldBuilder:noSavedSchematic")
        }), !bh && Bh.map((hh => (0, oh.jsx)(vh.g, {
          source: {
            type: "schematic",
            schematic: hh
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            xh(hh)
          },
          isSelected: Vh.includes(hh.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: hh.isAutoExported && Zh,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, hh.schematicId)))]
      })
    }

    function Th(hh) {
      let {
        ownedSchematics: bh,
        currentWorldSchematicId: Bh,
        onClose: Vh
      } = hh;
      const {
        t: Oh
      } = (0, kh.D)(), [vh, Th] = (0, xh.useState)(null);
      return (0, oh.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === vh && (0, oh.jsxs)(oh.Fragment, {
          children: [(0, oh.jsx)(nh.e, {
            role: "heading",
            "aria-level": 1,
            children: Oh("worldBuilder:schematicList")
          }), (0, oh.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, oh.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Oh("worldBuilder:clickSchematicForOptions")
            }), (0, oh.jsx)(Rh.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, oh.jsx)(Wh, {
                loading: !1,
                schematics: bh,
                onSchematicPicked: hh => {
                  Th(hh)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== vh && (0, oh.jsx)(Zh.g, {
          schematic: vh,
          inSourceWorld: vh.schematicId === Bh,
          onSchematicUpdate: hh => {
            Th(hh)
          },
          onClose: () => {
            Th(null), Vh()
          }
        })]
      })
    }

    function Hh(hh) {
      let {
        ownedSchematics: bh,
        currentWorldSchematicId: Bh,
        onClose: xh
      } = hh;
      Vh.NotificationProvider.showCustomPopup({
        body: hh => (0, oh.jsx)(Th, {
          ownedSchematics: bh,
          currentWorldSchematicId: Bh,
          onClose: hh
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: xh,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39538: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Yh,
      e: () => Ch,
      h: () => ih,
      k: () => Hh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(66),
      vh = Bh(1824),
      Zh = Bh(1924),
      Rh = Bh(1815),
      nh = Bh(1559),
      oh = Bh(1467),
      Wh = Bh(39541),
      Th = Bh(1364);

    function Hh(hh) {
      const [bh, Bh] = (0, kh.useState)((() => (0, Wh.p)(hh)));
      return (0, kh.useEffect)((() => (Bh((0, Wh.p)(hh)), (0, Wh.R)((() => {
        Bh((0, Wh.p)(hh))
      })))), [hh]), bh
    }

    function th(hh, bh) {
      "function" === typeof hh ? hh(bh) : hh && (hh.current = bh)
    }

    function fh(hh) {
      let {
        tutorial: bh,
        step: Bh,
        enabled: xh = !0
      } = hh;
      const Vh = Hh(bh);
      return xh && Vh === Bh
    }

    function Xh(hh, bh) {
      const Bh = (0, Wh.r)(hh),
        xh = Bh.indexOf(bh);
      return !Bh.slice(xh + 1).some((bh => (0, Wh.A)(hh, bh)))
    }

    function Kh(hh, bh, Bh, xh) {
      let {
        tutorial: Vh,
        step: kh,
        waitForClick: Oh = !1,
        onPrevious: vh
      } = hh;
      const Zh = bh && (0, Wh.y)(Vh, kh),
        Rh = bh && !Xh(Vh, kh),
        oh = Oh ? xh : Bh;
      let Th = null;
      Zh ? Th = () => {
        null === vh || void 0 === vh || vh(), (0, Wh.v)(Vh, kh)
      } : Rh && (Th = () => {
        (0, Wh.m)(Vh)
      }), (0, nh.t)("popup", null !== oh && void 0 !== oh ? oh : Bh, Th, bh && null !== oh, null, Zh ? void 0 : "controller:menusSkipTutorial")
    }

    function mh(hh) {
      let {
        tutorial: bh,
        step: Bh,
        text: xh,
        waitForClick: Vh = !1,
        onPrevious: kh
      } = hh;
      const {
        t: Oh
      } = (0, oh.D)(), vh = Xh(bh, Bh);
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, Th.jsx)("div", {
          className: "TutorialStepText",
          children: xh
        }), (0, Th.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Wh.y)(bh, Bh) && (0, Th.jsx)(Zh.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === kh || void 0 === kh || kh(), (0, Wh.v)(bh, Bh)
            },
            children: Oh("tutorial:back")
          }), !Vh && (0, Th.jsx)(Zh.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Wh.h)(Bh)
            },
            padDefaultFocus: !0,
            children: Oh(vh ? "tutorial:done" : "tutorial:next")
          }), !vh && (0, Th.jsx)(Zh.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Wh.m)(bh)
            },
            children: Oh("tutorial:skip")
          })]
        })]
      })
    }
    const wh = 6;

    function lh(hh) {
      let {
        rect: bh,
        margin: Bh
      } = hh;
      const xh = Math.max(0, bh.top - Bh),
        Vh = bh.bottom + Bh,
        kh = Math.max(0, bh.left - Bh),
        Oh = bh.right + Bh;
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: xh
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Vh,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xh,
            left: 0,
            width: kh,
            height: Vh - xh
          }
        }), (0, Th.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xh,
            left: Oh,
            right: 0,
            height: Vh - xh
          }
        })]
      })
    }

    function Ch(hh) {
      let {
        target: bh,
        placement: Bh,
        boxRef: xh,
        className: Zh,
        spotlight: nh = !0,
        spotlightMargin: oh = wh,
        children: Wh
      } = hh;
      const {
        getArrowProps: Hh,
        getTooltipProps: th,
        setTooltipRef: fh,
        setTriggerRef: Xh,
        update: Kh
      } = (0, vh.d)({
        placement: Bh,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, oh]
      });
      (0, kh.useLayoutEffect)((() => {
        Xh(bh)
      }), [bh, Xh]);
      const mh = function(hh, bh) {
        const [Bh, xh] = (0, kh.useState)(null);
        return (0, kh.useEffect)((() => {
          if (!bh || !hh) return void xh(null);
          let Bh = 0,
            Vh = null;
          const kh = () => {
            const bh = hh.getBoundingClientRect();
            Vh && bh.left === Vh.left && bh.top === Vh.top && bh.width === Vh.width && bh.height === Vh.height || (Vh = bh, xh(bh)), Bh = requestAnimationFrame(kh)
          };
          return kh(), () => {
            cancelAnimationFrame(Bh)
          }
        }), [hh, bh]), Bh
      }(bh, nh);
      (0, kh.useEffect)((() => {
        null === Kh || void 0 === Kh || Kh()
      }), [mh, Kh]), (0, kh.useEffect)((() => {
        if (nh || !bh || !Kh) return;
        const hh = new ResizeObserver((() => {
          Kh()
        }));
        return hh.observe(bh), bh.parentElement && hh.observe(bh.parentElement), () => {
          hh.disconnect()
        }
      }), [bh, nh, Kh]), (0, kh.useEffect)((() => {
        nh && (null === bh || void 0 === bh || bh.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [bh, nh]);
      const Ch = (0, kh.useCallback)((hh => {
        fh(hh), xh && (xh.current = hh)
      }), [fh, xh]);
      return (0, Oh.createPortal)((0, Th.jsxs)(Th.Fragment, {
        children: [mh && (0, Th.jsx)(lh, {
          rect: mh,
          margin: oh
        }), (0, Th.jsxs)("div", {
          ref: Ch,
          ...th({
            className: Vh()("tooltip-container SmallTextLight TutorialStep", Zh)
          }),
          children: [Wh, (0, Th.jsx)("div", {
            ...Hh({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Rh.j)())
    }
    const ih = (0, kh.forwardRef)((function(hh, bh) {
      let {
        placement: Bh = "right",
        children: xh,
        ...Vh
      } = hh;
      const Oh = fh(Vh),
        vh = (0, kh.useRef)(null),
        Zh = (0, kh.useRef)(null);
      Kh(Vh, Oh, vh, Zh);
      const [Rh, nh] = (0, kh.useState)(null), oh = xh.ref, Wh = (0, kh.useCallback)((hh => {
        Zh.current = hh, nh(hh), th(bh, hh), th(oh, hh)
      }), [bh, oh]);
      return (0, Th.jsxs)(Th.Fragment, {
        children: [(0, kh.cloneElement)(xh, {
          ref: Wh
        }), Oh && (0, Th.jsx)(Ch, {
          target: Rh,
          placement: Bh,
          boxRef: vh,
          children: (0, Th.jsx)(mh, {
            ...Vh
          })
        })]
      })
    }));

    function Yh(hh) {
      const bh = fh(hh),
        Bh = (0, kh.useRef)(null);
      return Kh(hh, bh, Bh, null), bh ? (0, Oh.createPortal)((0, Th.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Th.jsx)("div", {
          ref: Bh,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Th.jsx)(mh, {
            ...hh
          })
        })
      }), (0, Rh.j)()) : null
    }
  },
  42968: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(2687),
      Vh = Bh(2678),
      kh = Bh(2639);

    function Oh() {
      var hh, bh;
      const Bh = null === (hh = Vh.c.get("shopInfo")) || void 0 === hh || null === (bh = hh[xh.l]) || void 0 === bh ? void 0 : bh.items[xh.p];
      !Bh || Bh.hidden ? kh.gameBridge.send("sendChatMessage", {
        kv: "//export",
        channelName: null
      }) : kh.gameBridge.send("buyShopItem", {
        categoryKey: xh.l,
        itemKey: xh.p,
        userInput: ""
      })
    }
  },
  39541: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Qh,
      D: () => gh,
      H: () => Fh,
      L: () => sh,
      N: () => Nh,
      R: () => qh,
      e: () => Zh,
      h: () => dh,
      l: () => vh,
      m: () => ah,
      p: () => Lh,
      r: () => Ch,
      v: () => Sh,
      y: () => Jh
    });
    var xh = Bh(34);
    const Vh = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      kh = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Oh = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      vh = kh.filter((hh => "docsButton" !== hh)),
      Zh = Oh.filter((hh => "aiHelperButton" !== hh)),
      Rh = "codeEditorTutorials",
      nh = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      oh = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Wh = null,
      Th = null;
    const Hh = new Set,
      th = new Set;
    let fh = null;
    const Xh = new Set,
      Kh = new Set;

    function mh() {
      Kh.forEach((hh => {
        hh()
      }))
    }

    function wh() {
      if (!Wh) {
        const hh = xh.e.getItem(Rh);
        Wh = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof hh && null !== hh ? hh : {}
        }
      }
      return Wh
    }

    function lh(hh) {
      const bh = wh();
      bh[hh] || (Wh = {
        ...bh,
        [hh]: !0
      }, xh.e.setItem(Rh, Wh))
    }

    function Ch(hh) {
      return "docsOverview" === hh ? kh : "aiHelperOverview" === hh ? Oh : Th ? Vh[Th] : []
    }

    function ih(hh) {
      return ("worldCodeButton" !== hh || !wh().worldCodeIntroShown) && !Xh.has(hh)
    }

    function Yh(hh) {
      var bh;
      return (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh ? fh.stepsDone : Hh
    }

    function Qh(hh, bh) {
      if (! function(hh) {
          return fh ? fh.name === hh : "welcome" === hh
        }(hh) || !ih(bh) || Yh(hh).has(bh)) return !1;
      if (fh) return !0;
      const Bh = nh[bh];
      return Bh ? !wh()[Bh] || th.has(bh) : !wh()[oh[hh]]
    }

    function Lh(hh) {
      var bh;
      return null !== (bh = Ch(hh).find((bh => Qh(hh, bh)))) && void 0 !== bh ? bh : null
    }

    function ph(hh) {
      var bh;
      lh(oh[hh]), (null === (bh = fh) || void 0 === bh ? void 0 : bh.name) === hh && (fh = null)
    }

    function dh(hh) {
      const bh = (fh ? [fh.name] : ["welcome", "docsOverview"]).find((bh => Lh(bh) === hh));
      if (!bh) return;
      Yh(bh).add(hh);
      const Bh = nh[hh];
      Bh && (lh(Bh), fh || th.add(hh)), null === Lh(bh) && ph(bh), mh()
    }

    function Ih(hh, bh) {
      const Bh = Ch(hh),
        xh = Yh(hh);
      for (let Vh = Bh.indexOf(bh) - 1; Vh >= 0; Vh--)
        if (xh.has(Bh[Vh]) && ih(Bh[Vh])) return Bh[Vh];
      return null
    }

    function Jh(hh, bh) {
      return null !== Ih(hh, bh)
    }

    function Sh(hh, bh) {
      const Bh = Ih(hh, bh);
      Bh && (Yh(hh).delete(Bh), mh())
    }

    function ah(hh) {
      ph(hh), "welcome" === hh && Ch("welcome").forEach((hh => {
        const bh = nh[hh];
        bh && lh(bh)
      })), mh()
    }

    function Nh(hh) {
      fh = {
        name: hh,
        stepsDone: new Set
      }, mh()
    }

    function gh() {
      (fh || 0 !== Hh.size || 0 !== th.size) && (fh = null, Hh.clear(), th.clear(), mh())
    }

    function Fh(hh, bh) {
      const Bh = bh ? hh : Th === hh ? null : Th;
      Bh !== Th && (Th = Bh, mh())
    }

    function sh(hh, bh) {
      Xh.has(hh) === bh && (bh ? Xh.delete(hh) : Xh.add(hh), mh())
    }

    function qh(hh) {
      return Kh.add(hh), () => {
        Kh.delete(hh)
      }
    }
  },
  42156: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => mh,
      B: () => Xh,
      E: () => Kh,
      I: () => lh,
      d: () => Vh,
      h: () => Hh,
      k: () => Oh,
      l: () => th,
      n: () => wh,
      o: () => Wh,
      q: () => Ch,
      s: () => kh,
      t: () => nh,
      w: () => oh
    });
    var xh = Bh(2598);
    const Vh = [{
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

    function kh(hh) {
      return (0, xh.l)(hh.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Oh(hh, bh) {
      const {
        numLines: Bh,
        charsPerLine: xh
      } = Vh[bh];
      return Yh(hh, Bh, xh, !1)
    }
    const vh = 7 / 8,
      Zh = .25,
      Rh = 8;

    function nh(hh, bh) {
      return {
        width: Math.min(hh, Rh) - 2 * Zh,
        height: Math.min(bh, Rh) - 2 * Zh
      }
    }

    function oh(hh, bh, Bh) {
      const xh = nh(hh, bh),
        {
          numLines: kh,
          charsPerLine: Oh
        } = Vh[Bh];
      return {
        numLines: Math.max(1, Math.floor(kh / vh * xh.height)),
        charsPerLine: Math.max(1, Math.floor(Oh * xh.width))
      }
    }

    function Wh(hh, bh, Bh, xh) {
      const {
        numLines: Vh,
        charsPerLine: kh
      } = oh(Bh, xh, bh);
      return Yh(hh, Vh, kh, !1)
    }
    const Th = Math.max(...Vh.map(((hh, bh) => {
        const {
          numLines: Bh,
          charsPerLine: xh
        } = oh(Rh, Rh, bh);
        return Bh * (3 * xh + 1)
      }))),
      Hh = (Math.max(17e3, Th + 1e3), 32e3);

    function th(hh) {
      return hh.slice(0, Hh)
    }
    const fh = 512e3,
      Xh = 64,
      Kh = fh;

    function mh(hh) {
      const bh = Math.max(0, Kh - hh);
      return Math.min(fh, bh)
    }

    function wh(hh, bh) {
      return hh.slice(0, mh(bh))
    }
    const lh = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Rv: {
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

    function Ch(hh, bh) {
      const {
        numLines: Bh,
        charsPerLine: xh
      } = lh[bh];
      return Yh(hh, Bh, xh, !1)
    }

    function ih(hh, bh) {
      var Bh;
      return (null !== (Bh = hh.codePointAt(bh)) && void 0 !== Bh ? Bh : 0) > 65535
    }

    function Yh(hh, bh, Bh, xh, Vh) {
      (Vh || xh) && (hh = hh.slice(0, null !== Vh && void 0 !== Vh ? Vh : bh * Bh));
      const kh = hh.split("\n");
      if (kh.length > bh && kh.splice(bh, kh.length - bh), !xh)
        for (let Oh = 0; Oh < kh.length; Oh++) {
          const hh = kh[Oh];
          if (hh.length > Bh) {
            const xh = Bh > 1 && ih(hh, Bh - 1) ? Bh - 1 : Bh;
            kh[Oh] = hh.substring(0, xh), kh.length < bh && kh.splice(Oh + 1, 0, hh.substring(xh))
          }
        }
      return kh.join("\n")
    }
  },
  43039: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return null === hh || null === bh ? hh === bh : hh[0] === bh[0] && hh[1] === bh[1] && hh[2] === bh[2]
    }

    function Vh(hh) {
      return [hh[0] + .5, hh[1] + .5, hh[2] + .5]
    }
    Bh.d(bh, {
      e: () => Vh,
      i: () => xh
    })
  },
  42974: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Zh,
      f: () => vh
    });
    const xh = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      Vh = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      kh = {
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
      Oh = {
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
      vh = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: xh.files,
          dependencies: xh.dependencies,
          bundledSource: xh.bundledSource,
          types: xh.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: Vh.files,
          dependencies: Vh.dependencies,
          bundledSource: Vh.bundledSource,
          types: Vh.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: kh.files,
          dependencies: kh.dependencies,
          bundledSource: kh.bundledSource,
          types: kh.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: Oh.files,
          dependencies: Oh.dependencies,
          bundledSource: Oh.bundledSource,
          types: Oh.types
        }
      };

    function Zh(hh) {
      const bh = [],
        Bh = new Set,
        xh = hh => {
          if (Bh.has(hh)) return;
          const Vh = vh[hh];
          if (Vh) {
            Bh.add(hh);
            for (const hh of Vh.dependencies) xh(hh);
            bh.push(hh)
          }
        };
      for (const Vh of hh) xh(Vh);
      return bh
    }
  },
  42986: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      d: () => vh,
      g: () => Oh,
      h: () => kh,
      l: () => Rh,
      p: () => nh,
      r: () => Hh,
      s: () => Th,
      v: () => Wh
    });
    var xh = Bh(747);
    const Vh = ["quickjs", "ses"];

    function kh(hh) {
      return Vh.includes(hh)
    }

    function Oh(hh) {
      return hh === xh.h || hh === xh.l
    }

    function vh(hh, bh) {
      return hh === xh.h && bh === xh.l || hh === xh.l && bh === xh.h
    }

    function Zh(hh) {
      const bh = xh.l in hh,
        Bh = xh.h in hh;
      return bh && Bh ? null : bh ? xh.l : Bh ? xh.h : null
    }

    function Rh(hh, bh, Bh) {
      const xh = `${bh}/`;
      return hh.filter((hh => hh.startsWith(xh))).map((hh => [hh, `${Bh}/${hh.slice(xh.length)}`]))
    }

    function nh(hh, bh) {
      let Bh = 0;
      for (const [xh, Vh] of Object.entries(hh)) xh !== bh && (Bh += Vh.length);
      return Bh
    }
    const oh = "@plugins/";

    function Wh(hh) {
      return `${oh}${hh}`
    }

    function Th(hh, bh) {
      return `/node_modules/@plugins/${hh}/${bh}`
    }

    function Hh(hh) {
      if (!hh.startsWith(oh)) return null;
      const bh = hh.slice(oh.length);
      return function(hh) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(hh)
      }(bh) ? bh : null
    }
  },
  42991: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      f: () => Vh,
      j: () => Oh,
      k: () => Zh,
      m: () => kh
    });
    var xh = Bh(4860);
    const Vh = 5,
      kh = "[SCHEMATIC]",
      Oh = 1024e4;

    function vh(hh) {
      return hh.endsWith(".bloxdschem") && (0, xh.u)(hh.slice(0, -11) + ".ts") && hh.length <= 64
    }

    function Zh(hh) {
      return Object.fromEntries(Object.keys(hh).map((hh => [hh, kh])))
    }
  },
  42807: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);