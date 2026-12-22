export const id = 147;
export const ids = [147];
export const modules = {
  7941: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Mk,
      g: () => jk,
      k: () => nk
    });
    var Qk = Gk(1500),
      hk = (Gk(7945), Gk(1424)),
      ck = Gk(1291),
      xk = Gk.n(ck),
      Hk = Gk(1770),
      Jk = (Gk(68), Gk(6769)),
      dk = Gk(1807),
      Zk = Gk(1322);

    function jk(kk) {
      let {
        children: mk,
        label: Gk,
        className: ck,
        circleInfoText: Jk,
        disabled: jk,
        onLabelClick: Mk
      } = kk;
      const {
        t: nk
      } = (0, hk.F)(), ek = (0, Zk.jsxs)(Qk.c, {
        level: 2,
        surface: "panel",
        className: xk()("Label", {
          ClickableLabel: void 0 !== Mk
        }),
        onClick: Mk,
        children: [nk(Gk), Jk && (0, Zk.jsx)(dk.c, {
          name: "circle-info"
        })]
      });
      return (0, Zk.jsxs)("div", {
        className: xk()("LabeledInput", {
          [ck]: ck,
          DisabledLabelInput: jk
        }),
        children: [Jk && (0, Zk.jsx)(Hk.h, {
          tooltipInner: (0, Zk.jsx)("div", {
            className: "LabeledInputTooltip",
            children: nk(Jk)
          }),
          children: ek
        }), !Jk && ek, mk]
      })
    }

    function Mk(kk) {
      let {
        checked: mk,
        setChecked: Gk,
        disabled: hk = !1,
        ariaLabel: ck
      } = kk;
      return (0, Zk.jsx)(Qk.c, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": hk || void 0,
        onClick: kk => {
          hk || Gk(!mk)
        },
        children: (0, Zk.jsx)(Jk.d, {
          checked: mk,
          onChange: kk => {
            Gk(kk.target.checked)
          },
          disabled: hk,
          ariaLabel: ck
        })
      })
    }

    function nk(kk) {
      let {
        checked: mk,
        setChecked: Gk,
        disabled: Qk
      } = kk;
      return (0, Zk.jsx)("div", {
        className: xk()("SwitchContainer", {
          SwitchContainerDisabled: Qk
        }),
        onClick: () => {
          Qk || Gk(!mk)
        },
        children: (0, Zk.jsx)(Jk.d, {
          checked: mk,
          onChange: kk => {
            Gk(kk.target.checked)
          },
          disabled: !!Qk
        })
      })
    }
  },
  7949: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(7066),
      xk = Gk(1424),
      Hk = Gk(1500),
      Jk = Gk(1322);
    const dk = [...ck.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Zk(kk) {
      const {
        disabled: mk,
        hideWrapper: Gk
      } = kk, {
        t: Qk
      } = (0, xk.F)(), hk = (kk.advancedMode ? dk.map((mk => [mk, kk.callbacks[mk]])) : ck.h.map((mk => [mk, kk.callbacks[mk]]))).map((kk => {
        let [Gk, Qk] = kk;
        return (0, Jk.jsx)(jk, {
          plugin: Gk,
          callbacks: Qk,
          disabled: mk
        }, Gk)
      }));
      return Gk ? (0, Jk.jsx)("div", {
        className: "PluginsGrid",
        children: hk
      }) : (0, Jk.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Jk.jsx)("div", {
          className: "SectionTitle",
          children: Qk("worldBuilder:pluginsSection")
        }), (0, Jk.jsx)(Hk.c, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: hk
        })]
      })
    }

    function jk(kk) {
      let {
        plugin: mk,
        callbacks: {
          isEnabled: Gk,
          pT: Qk
        },
        disabled: ck
      } = kk;
      const {
        t: dk
      } = (0, xk.F)(), Zk = Gk();
      return (0, Jk.jsxs)(Hk.c, {
        level: 2,
        className: hk()("PluginCard", {
          PluginCardEnabled: Zk,
          PluginCardDisabledForm: ck
        }),
        "data-pad-focusable": !0,
        "aria-disabled": ck || void 0,
        onClick: () => {
          ck || Qk(!Zk)
        },
        children: [(0, Jk.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Jk.jsx)("img", {
            src: `/textures/games/classic/customGames/${mk}.png`,
            alt: mk
          })
        }), (0, Jk.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Jk.jsx)("div", {
            className: "PluginCardTitle",
            children: dk(Mk[mk])
          }), (0, Jk.jsx)("div", {
            className: "PluginCardDescription",
            children: dk(nk[mk])
          })]
        }), (0, Jk.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: dk(Zk ? "general:on" : "general:off")
        })]
      })
    }
    const Mk = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      nk = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  7973: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1424),
      xk = Gk(1807),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        textKey: mk,
        allowed: Gk
      } = kk;
      const {
        t: Qk
      } = (0, ck.F)();
      return (0, Hk.jsxs)("li", {
        className: hk()("PolicyListItem", Gk ? "Allowed" : "NotAllowed"),
        children: [(0, Hk.jsx)(xk.c, {
          name: Gk ? "check" : "x"
        }), (0, Hk.jsx)("span", {
          children: Qk(mk)
        })]
      })
    }

    function dk(kk) {
      let {
        allowed: mk,
        notAllowed: Gk
      } = kk;
      return (0, Hk.jsxs)("ul", {
        className: "PolicyList",
        children: [mk.map((kk => (0, Hk.jsx)(Jk, {
          textKey: kk,
          allowed: !0
        }, kk))), Gk.map((kk => (0, Hk.jsx)(Jk, {
          textKey: kk,
          allowed: !1
        }, kk)))]
      })
    }
  },
  7965: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Uk,
      f: () => gk
    });
    var Qk = Gk(68),
      hk = Gk(3931),
      ck = Gk(1424),
      xk = Gk(7941),
      Hk = Gk(1807),
      Jk = Gk(1762),
      dk = Gk(1913),
      Zk = Gk(7970),
      jk = Gk(7973),
      Mk = Gk(1322);
    const nk = hk.G.map((kk => `worldBuilder:publishingPolicy_${kk}`)),
      ek = Object.keys(hk.I).map((kk => `worldBuilder:publishingPolicy_${kk}`));

    function Xk(kk) {
      let {
        onScrolledToEnd: mk
      } = kk;
      return (0, Mk.jsx)(Zk.c, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: mk,
        children: (0, Mk.jsx)(jk.d, {
          allowed: nk,
          notAllowed: ek
        })
      })
    }

    function Uk(kk) {
      let {
        onAnswer: mk
      } = kk;
      const [Gk, hk] = (0, Qk.useState)(!1), [ck, Hk] = (0, Qk.useState)(!1), dk = (0, Qk.useCallback)((() => {
        Hk(!0)
      }), []);
      return (0, Mk.jsxs)(Jk.i, {
        close: () => {
          mk(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !Gk,
          onClick: () => {
            mk(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            mk(!1)
          }
        },
        children: [(0, Mk.jsx)(Xk, {
          onScrolledToEnd: dk
        }), (0, Mk.jsx)(xk.g, {
          className: "PublishingPolicyAgree",
          label: ck ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !ck,
          onLabelClick: () => {
            hk(!Gk)
          },
          children: (0, Mk.jsx)(xk.c, {
            checked: Gk,
            setChecked: hk,
            disabled: !ck
          })
        })]
      })
    }

    function gk() {
      const {
        t: kk
      } = (0, ck.F)(), [mk, Gk] = (0, Qk.useState)(!1);
      return (0, Mk.jsxs)(Mk.Fragment, {
        children: [(0, Mk.jsxs)(dk.ab, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Gk(!0)
          },
          children: [(0, Mk.jsx)(Hk.c, {
            name: "shield-halved"
          }), " ", kk("worldBuilder:publishingPolicy")]
        }), mk && (0, Mk.jsx)(Jk.i, {
          close: () => {
            Gk(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, Mk.jsx)(Xk, {})
        })]
      })
    }
  },
  7939: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Xk,
      f: () => Uk,
      g: () => lk
    });
    Gk(68);
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(439),
      xk = Gk(7066),
      Hk = Gk(767),
      Jk = Gk(7941),
      dk = Gk(5296),
      Zk = Gk(1807),
      jk = Gk(1424),
      Mk = Gk(7949),
      nk = Gk(1500),
      ek = Gk(1322);

    function Xk(kk) {
      let {
        icon: mk,
        title: Gk,
        disabled: Qk,
        children: ck
      } = kk;
      return (0, ek.jsxs)(nk.c, {
        level: 3,
        surface: "control",
        className: hk()("ManageCard", {
          ManageCardDisabled: Qk
        }),
        children: [(0, ek.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, ek.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, ek.jsx)(Zk.c, {
              name: mk
            })
          }), (0, ek.jsx)("div", {
            children: (0, ek.jsx)("h2", {
              className: "ManageCardTitle",
              children: Gk
            })
          })]
        }), (0, ek.jsxs)("div", {
          className: "ManageCardBody",
          children: [ck, Qk && (0, ek.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Uk(kk) {
      let {
        label: mk,
        caption: Gk,
        problem: Qk,
        children: hk
      } = kk;
      return (0, ek.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== mk && (0, ek.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: mk
        }), hk, Qk && (0, ek.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: Qk
        }), !Qk && Gk && (0, ek.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Gk
        })]
      })
    }

    function gk(kk) {
      let {
        label: mk,
        caption: Gk,
        disabled: Qk,
        children: ck
      } = kk;
      return (0, ek.jsxs)("div", {
        className: hk()("ManageField", {
          ManageFieldDisabled: Qk
        }),
        children: [(0, ek.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, ek.jsx)("div", {
            className: "ManageFieldLabel",
            children: mk
          }), (0, ek.jsx)("div", {
            className: "ManageFieldCaption",
            children: Gk
          })]
        }), (0, ek.jsx)("div", {
          className: "ManageFieldControl",
          children: ck
        })]
      })
    }

    function lk(kk) {
      var mk, Gk;
      let {
        schematicData: Qk,
        updateSchematicData: hk,
        publishFormEnabled: Zk,
        formEnabled: nk
      } = kk;
      const {
        t: Uk
      } = (0, jk.F)(), lk = !Zk, pk = {
        tpRequests: {
          isEnabled: () => !Qk.disableTpRequests,
          pT: kk => hk("disableTpRequests", !kk)
        },
        spawnProtection: {
          isEnabled: () => !Qk.disableSpawnProtection,
          pT: kk => hk("disableSpawnProtection", !kk)
        },
        spawnReset: {
          isEnabled: () => !!Qk.enableSpawnReset,
          pT: kk => hk("enableSpawnReset", kk)
        },
        smpMarketplace: {
          isEnabled: () => !!Qk.enableSmpMarketplace,
          pT: kk => hk("enableSmpMarketplace", kk)
        },
        survivalGuns: {
          isEnabled: () => !!Qk.enableSurvivalGuns,
          pT: kk => hk("enableSurvivalGuns", kk)
        },
        fallDamage: {
          isEnabled: () => !Qk.disableFallDamage,
          pT: kk => hk("disableFallDamage", !kk)
        },
        dayNight: {
          isEnabled: () => !!Qk.enableDayNight,
          pT: kk => hk("enableDayNight", kk)
        }
      };
      return (0, ek.jsxs)(ek.Fragment, {
        children: [!1 === Qk.schematicContainsSpawnBlock && (0, ek.jsx)("div", {
          className: "ManageWarningBanner",
          children: Uk("worldBuilder:mustContainSpawnBlock")
        }), (0, ek.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, ek.jsxs)(Xk, {
            icon: "globe",
            title: Uk("worldBuilder:worldRulesSection"),
            disabled: !nk,
            children: [(0, ek.jsx)(gk, {
              label: Uk("classic:defaultGamemode"),
              caption: Uk("classic:defaultGamemodeDescription"),
              disabled: lk,
              children: (0, ek.jsx)(dk.b, {
                controlClassName: "ManageDropdown",
                options: xk.y.map((kk => ({
                  value: kk,
                  label: ck.y[kk]
                }))),
                value: Qk.defaultGamemode,
                onChange: kk => hk("defaultGamemode", kk.value)
              })
            }), (0, ek.jsx)(gk, {
              label: Uk("classic:voidDeathHeight"),
              caption: Uk("classic:voidDeathHeightDescription"),
              disabled: lk,
              children: (0, ek.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ek.jsx)("input", {
                  type: "number",
                  max: Hk.K,
                  value: null !== (mk = Qk.voidDeathHeight) && void 0 !== mk ? mk : "",
                  onChange: kk => {
                    const mk = parseInt(kk.target.value);
                    hk("voidDeathHeight", mk)
                  }
                }), (0, ek.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Uk("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ek.jsx)(gk, {
              label: Uk("classic:worldBorder"),
              caption: Uk("classic:worldBorderDescription"),
              disabled: lk,
              children: (0, ek.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, ek.jsx)("input", {
                  type: "number",
                  min: Hk.U,
                  max: Hk.M,
                  placeholder: Uk("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Gk = Qk.worldBorder) && void 0 !== Gk ? Gk : "",
                  onChange: kk => {
                    const mk = parseInt(kk.target.value);
                    hk("worldBorder", isNaN(mk) ? null : mk)
                  }
                }), (0, ek.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Uk("worldBuilder:blocksUnit")
                })]
              })
            }), (0, ek.jsx)(gk, {
              label: Uk("classic:disableMobs"),
              caption: Uk("classic:disableMobsDescription"),
              disabled: lk,
              children: (0, ek.jsx)(Jk.k, {
                checked: Qk.disableMobs,
                setChecked: kk => hk("disableMobs", kk),
                disabled: lk
              })
            })]
          }), (0, ek.jsxs)(Xk, {
            icon: "user-group",
            title: Uk("worldBuilder:playerAndLobbySection"),
            disabled: !nk,
            children: [(0, ek.jsx)(gk, {
              label: Uk("classic:disableKeepInventory"),
              caption: Uk("classic:disableKeepInventoryDescription"),
              disabled: lk,
              children: (0, ek.jsx)(Jk.k, {
                checked: Qk.disableKeepInventory,
                setChecked: kk => hk("disableKeepInventory", kk),
                disabled: lk
              })
            }), (0, ek.jsx)(gk, {
              label: Uk("classic:persistInventory"),
              caption: Uk("classic:persistInventoryDescription"),
              disabled: lk,
              children: (0, ek.jsx)(dk.b, {
                controlClassName: "ManageDropdown",
                options: xk.j.map((kk => ({
                  value: kk,
                  label: ck.g[kk]
                }))),
                value: Qk.persistInventory,
                onChange: kk => hk("persistInventory", kk.value)
              })
            }), (0, ek.jsx)(gk, {
              label: Uk("classic:persistWorld"),
              caption: Uk("classic:persistWorldDescription"),
              disabled: lk,
              children: (0, ek.jsx)(Jk.k, {
                checked: Qk.persistWorld,
                setChecked: kk => hk("persistWorld", kk),
                disabled: lk
              })
            }), (0, ek.jsx)(gk, {
              label: Uk("classic:disableLobbySpawn"),
              caption: Uk("classic:disableLobbySpawnDescription"),
              disabled: lk,
              children: (0, ek.jsx)(Jk.k, {
                checked: Qk.disableLobbySpawn,
                setChecked: kk => hk("disableLobbySpawn", kk),
                disabled: lk
              })
            }), (0, ek.jsx)(gk, {
              label: Uk("classic:hideLobbyCode"),
              caption: Uk("classic:hideLobbyCodeDescription"),
              disabled: lk,
              children: (0, ek.jsx)(Jk.k, {
                checked: Qk.hideLobbyCode,
                setChecked: kk => hk("hideLobbyCode", kk),
                disabled: lk
              })
            })]
          })]
        }), (0, ek.jsx)(Xk, {
          icon: "layer-group",
          title: Uk("worldBuilder:pluginsSection"),
          disabled: !nk,
          children: (0, ek.jsx)(Mk.e, {
            callbacks: pk,
            disabled: lk,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  7932: (kk, mk, Gk) => {
    Gk.d(mk, {
      j: () => gm,
      e: () => Um,
      i: () => Xm,
      n: () => lm
    });
    var Qk = Gk(68),
      hk = Gk(1757),
      ck = Gk(1913),
      xk = Gk(2214),
      Hk = Gk(1424),
      Jk = Gk(1922),
      dk = Gk(1770),
      Zk = Gk(1807),
      jk = Gk(434),
      Mk = Gk(7939),
      nk = Gk(7957),
      ek = Gk(1291),
      Xk = Gk.n(ek),
      Uk = Gk(2039),
      gk = Gk(1958),
      lk = Gk(2983),
      pk = Gk(1355),
      qk = Gk(7909),
      Ck = Gk(7991),
      Rk = Gk(6769),
      Pk = Gk(1919),
      Lk = Gk(7982),
      ik = Gk(7973),
      Ik = Gk(1533),
      Tk = Gk(2349),
      vk = Gk(730),
      Sk = Gk(2168);
    const uk = 2048,
      Dk = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      ak = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class wk extends Error {}
    class Ek extends Error {}
    class Yk extends Error {}
    var Ok = Gk(1322);
    const Kk = 50,
      bk = .3;

    function tk(kk, mk) {
      const Gk = document.createElement("canvas"),
        {
          width: Qk,
          height: hk
        } = function(kk, mk) {
          const Gk = Math.min(1, uk / Math.max(kk, mk));
          return {
            width: Math.max(1, Math.round(kk * Gk)),
            height: Math.max(1, Math.round(mk * Gk))
          }
        }(kk.naturalWidth, kk.naturalHeight);
      Gk.width = Qk, Gk.height = hk;
      const ck = Gk.getContext("2d");
      if (!ck) throw new Error(`No 2d context for a ${Qk}x${hk} canvas`);
      ck.imageSmoothingQuality = "high", ck.drawImage(kk, 0, 0, Qk, hk);
      let xk = .92,
        Hk = Gk.toDataURL("image/jpeg", xk);
      for (; .75 * Hk.length > mk && xk > .05;) xk -= .05, Hk = Gk.toDataURL("image/jpeg", xk);
      if (!Hk.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${Qk}x${hk} canvas`);
      return {
        dataUrl: Hk,
        finalQuality: xk
      }
    }
    async function Bk(kk) {
      const mk = await
      function(kk) {
        return new Promise(((mk, Gk) => {
          const Qk = new FileReader;
          Qk.onload = () => mk(Qk.result), Qk.onerror = () => {
            var kk;
            return Gk(null !== (kk = Qk.error) && void 0 !== kk ? kk : new Error("Couldn't read the file"))
          }, Qk.readAsDataURL(kk)
        }))
      }(kk), Gk = await
      function(kk) {
        return new Promise(((mk, Gk) => {
          const Qk = new Image;
          Qk.onload = () => mk(Qk), Qk.onerror = () => Gk(new Yk("Failed to load image")), Qk.src = kk
        }))
      }(mk);
      if (0 === Gk.naturalWidth || 0 === Gk.naturalHeight) throw new Yk(`Image has no size (${Gk.naturalWidth}x${Gk.naturalHeight})`);
      if (Gk.naturalHeight > Gk.naturalWidth) throw new wk;
      const Qk = 1024 * Kk,
        {
          dataUrl: hk,
          finalQuality: ck
        } = tk(Gk, Qk);
      if (Math.ceil(.75 * hk.length) > Qk) throw new Ek;
      return {
        base64Jpg: hk,
        heavilyCompressed: ck < bk
      }
    }

    function Nk(kk) {
      var mk;
      let {
        schematicId: Gk,
        hasReadUploadPolicy: hk,
        onPolicyValidationError: Jk,
        onThumbnailReady: dk
      } = kk;
      const {
        t: Mk
      } = (0, Hk.F)(), [nk, ek] = (0, Qk.useState)(null), [Uk, gk] = (0, Qk.useState)(""), [lk, pk] = (0, Qk.useState)(""), [qk, Pk] = (0, Qk.useState)(!0), [Lk, ik] = (0, Qk.useState)(!1), Ik = (0, Qk.useRef)(!1), [uk, Kk] = (0, Qk.useState)(null), [bk, tk] = (0, Qk.useState)(!1), [Nk, Wk] = (0, Qk.useState)(!1), Vk = (0, Qk.useRef)(0), zk = kk => (Kk(null), tk(!1), ek(null), gk(kk), ++Vk.current), {
        getRootProps: Ak,
        getInputProps: yk,
        isDragActive: Fk
      } = (0, Ck.d)({
        accept: {
          "image/*": Dk
        },
        multiple: !1,
        onDropRejected: kk => {
          kk.some((kk => kk.errors.some((kk => "file-invalid-type" === kk.code)))) && (zk(""), Kk(Mk("feedback:fileTypeImages")))
        },
        onDrop: async kk => {
          if (0 === kk.length) return;
          const mk = kk[0],
            Gk = zk(mk.name);
          try {
            const kk = await Bk(mk);
            if (Gk !== Vk.current) return;
            ek(kk), tk(kk.heavilyCompressed)
          } catch (Qk) {
            if (Gk !== Vk.current) return;
            const kk = function(kk, mk) {
              if (kk instanceof wk) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (kk instanceof Ek) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (kk instanceof Yk) {
                const kk = mk.name.toLowerCase();
                return ak.has(mk.type) || Dk.some((mk => kk.endsWith(mk))) ? {
                  key: "thumbnail:failedToUploadImage",
                  reportCode: "thumbnail_decode"
                } : {
                  key: "feedback:fileTypeImages",
                  reportCode: "thumbnail_decode_type"
                }
              }
              return {
                key: "thumbnail:failedToUploadImage",
                reportCode: "thumbnail_process"
              }
            }(Qk, mk);
            null !== kk.reportCode && (0, Tk.reportClientError)("uncaught", Qk, kk.reportCode), Kk(Mk(kk.key, kk.params))
          }
        },
        useFsAccessApi: !1
      }), fk = Uk.length <= 30 ? Uk : `${Uk.slice(0,27)}...`, rk = null !== (mk = null === nk || void 0 === nk ? void 0 : nk.base64Jpg) && void 0 !== mk ? mk : null, sk = lk.trim(), km = sk.length >= jk.f && sk.length <= jk.e, mm = Nk && !nk && !uk, Gm = Nk && !km;
      return (0, Ok.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Ok.jsxs)("div", {
          ...Ak({
            className: Xk()("ThumbnailUploadDropzone", {
              ActiveDrag: Fk,
              ValidationError: mm
            })
          }),
          children: [(0, Ok.jsx)("input", {
            ...yk()
          }), !Fk && rk ? (0, Ok.jsxs)(Ok.Fragment, {
            children: [(0, Ok.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Ok.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Ok.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Ok.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Ok.jsx)("img", {
                    src: rk,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Ok.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Ok.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Ok.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Ok.jsx)("img", {
                    src: rk,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Ok.jsxs)("div", {
              children: [(0, Ok.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: fk
              }), (0, Ok.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: Mk("thumbnail:preview")
              })]
            })]
          }) : (0, Ok.jsxs)(Ok.Fragment, {
            children: [(0, Ok.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Ok.jsx)(Zk.c, {
                name: "image"
              })
            }), (0, Ok.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: Mk("thumbnail:dragImageHere")
            })]
          })]
        }), mm && (0, Ok.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Mk("thumbnail:imageRequired")
        }), (0, Ok.jsx)(xk.d, {
          className: Xk()("ThumbnailUploadNameInput", {
            ValidationError: Gm
          }),
          placeholderText: Mk("thumbnail:thumbnailName"),
          defaultValue: lk,
          onValueChange: kk => {
            pk(kk)
          },
          maxLength: jk.e
        }), Gm && (0, Ok.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Mk("thumbnail:nameRequired", {
            min: jk.f,
            max: jk.e
          })
        }), (0, Ok.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Ok.jsx)(Rk.d, {
            checked: qk,
            onChange: kk => {
              Pk(kk.target.checked)
            }
          }), Mk("thumbnail:setAsThumbnailOnceApproved")]
        }), bk && (0, Ok.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: Mk("thumbnail:heavyCompressionWarning")
        }), uk && (0, Ok.jsx)("div", {
          className: "ThumbnailUploadError",
          children: uk
        }), (0, Ok.jsx)(ck.k, {
          disabled: Lk,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (Wk(!0), !Ik.current && nk && km && hk) {
              Ik.current = !0, ik(!0), Kk(null);
              try {
                await dk(nk.base64Jpg, sk, qk ? Gk : null)
              } catch (kk) {
                const mk = function(kk) {
                  var mk;
                  if (kk instanceof vk.b && kk.errorMessageForUser) return {
                    key: kk.errorMessageForUser,
                    params: null !== (mk = kk.errorMessageTranslationParams) && void 0 !== mk ? mk : void 0,
                    reportCode: null
                  };
                  const Gk = `thumbnail_upload_${(0,Sk.h)(kk)}`;
                  return kk instanceof vk.b && 429 === kk.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: Gk
                  } : (0, Sk.b)(kk) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: Gk
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: Gk
                  }
                }(kk);
                null !== mk.reportCode && (0, Tk.reportClientError)("uncaught", kk, mk.reportCode), Kk(Mk(mk.key, mk.params))
              } finally {
                Ik.current = !1, ik(!1)
              }
            } else hk || Jk()
          },
          children: Mk(Lk ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const Wk = 2e3;

    function Vk(kk) {
      let {
        schematicId: mk,
        ownedThumbnailCount: Gk,
        onClose: hk,
        onThumbnailReady: ck
      } = kk;
      const {
        t: xk
      } = (0, Hk.F)(), {
        userContext: dk
      } = (0, pk.b)(), [Mk, nk] = (0, Qk.useState)(!1), [ek, Uk] = (0, Qk.useState)(!1), [gk, lk] = (0, Qk.useState)(!1), qk = (0, Qk.useRef)(), {
        loading: Ck,
        eligibility: Tk
      } = (0, Lk.c)(), vk = (0, Lk.f)();
      (0, Qk.useEffect)((() => () => {
        clearTimeout(qk.current)
      }), []);
      const Sk = [];
      dk.isLoggedIn() || Sk.push(xk("thumbnail:mustBeLoggedInToUpload")), Gk >= jk.C && Sk.push(xk("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: jk.C
      }));
      const uk = null === Tk || void 0 === Tk ? void 0 : Tk.thumbnailUploadWait;
      if (uk && Sk.push(vk("accountAge" === uk.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", uk.until)), !Mk && Sk.length > 0) return (0, Ok.jsxs)(Ok.Fragment, {
        children: [(0, Ok.jsx)(Ik.d, {
          role: "heading",
          "aria-level": 1,
          children: xk("thumbnail:cannotUploadThumbnail")
        }), (0, Ok.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: Sk.map((kk => (0, Ok.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, Ok.jsx)(Zk.c, {
              name: "triangle-exclamation"
            }), (0, Ok.jsx)("span", {
              children: kk
            })]
          }, kk)))
        })]
      });
      if (Ck) return (0, Ok.jsxs)(Ok.Fragment, {
        children: [(0, Ok.jsx)(Ik.d, {
          role: "heading",
          "aria-level": 1,
          children: xk("thumbnail:uploadThumbnail")
        }), (0, Ok.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, Ok.jsx)(Jk.b, {})
        })]
      });
      return (0, Ok.jsxs)(Ok.Fragment, {
        children: [(0, Ok.jsx)(Ik.d, {
          role: "heading",
          "aria-level": 1,
          children: xk("thumbnail:uploadThumbnail")
        }), (0, Ok.jsxs)("div", {
          className: Xk()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: Mk
          }),
          children: [Mk && (0, Ok.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, Ok.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, Ok.jsx)(Zk.c, {
                name: "check"
              }), (0, Ok.jsx)(Pk.c, {})]
            }), (0, Ok.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: xk("thumbnail:thumbnailUploaded")
            })]
          }), (0, Ok.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, Ok.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, Ok.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: xk("thumbnail:chooseImage", {
                  maxSizeKb: Kk
                })
              }), (0, Ok.jsx)(Nk, {
                schematicId: mk,
                hasReadUploadPolicy: ek,
                onPolicyValidationError: () => {
                  lk(!0)
                },
                onThumbnailReady: async (kk, mk, Gk) => {
                  await ck(kk, mk, Gk), nk(!0), qk.current = setTimeout(hk, Wk)
                }
              })]
            }), (0, Ok.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, Ok.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: xk("thumbnail:uploadPolicy")
              }), (0, Ok.jsx)(ik.d, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, Ok.jsxs)("label", {
                className: Xk()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: gk && !ek
                }),
                children: [(0, Ok.jsx)(Rk.d, {
                  checked: ek,
                  onChange: kk => {
                    Uk(kk.target.checked)
                  }
                }), xk("thumbnail:agreeToUploadPolicy")]
              }), gk && !ek && (0, Ok.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: xk("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var zk = Gk(1500);

    function Ak(kk) {
      let {
        imageUrl: mk,
        thumbnailName: Gk,
        onClose: Qk
      } = kk;
      const {
        t: hk
      } = (0, Hk.F)();
      return (0, Ok.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Ok.jsx)(Ik.d, {
          children: hk("thumbnail:deleteThumbnail")
        }), (0, Ok.jsxs)(zk.c, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== mk && (0, Ok.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: mk,
            alt: Gk
          }), (0, Ok.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Gk
          })]
        }), (0, Ok.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: hk("thumbnail:deleteThumbnailConfirmation")
        }), (0, Ok.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Ok.jsxs)(ck.S, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Qk(!0),
            children: [(0, Ok.jsx)(Zk.c, {
              name: "trash-can"
            }), " ", hk("general:delete")]
          }), (0, Ok.jsx)(ck.f, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => Qk(!1),
            children: hk("general:cancel")
          })]
        })]
      })
    }
    var yk = Gk(151);
    const Fk = ["thumbnail:policyFollowGuidelines"],
      fk = {
        "custom-game-bad-thumbnail": {
          policyRows: ["thumbnail:rejectionBreaksUploadPolicy"],
          example: null,
          fix: "thumbnail:rejectionBadThumbnailFix"
        },
        "thumbnail-random-irrelevant-content": {
          policyRows: ["thumbnail:policyMustReflectGame"],
          example: "thumbnail:rejectionIrrelevantExample",
          fix: "thumbnail:rejectionIrrelevantFix"
        },
        "thumbnail-copyright-content": {
          policyRows: ["thumbnail:policyCopyrightContent"],
          example: "thumbnail:rejectionCopyrightExample",
          fix: "thumbnail:rejectionCopyrightFix"
        },
        "thumbnail-unauthorized-bloxd-branding": {
          policyRows: ["thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags"],
          example: "thumbnail:rejectionUnauthorisedBrandingExample",
          fix: "thumbnail:rejectionUnauthorisedBrandingFix"
        },
        "thumbnail-sexual-content": {
          policyRows: Fk,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Fk,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Fk,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function rk(kk) {
      let {
        rejectedThumbnails: mk,
        isAcknowledging: Gk,
        onAcknowledge: Qk
      } = kk;
      const {
        t: hk
      } = (0, Hk.F)();
      return (0, Ok.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Ok.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: hk("thumbnail:rejectedByModerators")
        }), mk.map((kk => (0, Ok.jsx)(sk, {
          rejected: kk
        }, kk.thumbnail.id))), (0, Ok.jsx)(ck.k, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: Qk,
          disabled: Gk,
          children: Gk ? (0, Ok.jsx)(Jk.b, {}) : hk("thumbnail:gotIt")
        })]
      })
    }

    function sk(kk) {
      var mk;
      let {
        rejected: {
          thumbnail: Gk,
          rejection: Qk
        }
      } = kk;
      const {
        t: hk
      } = (0, Hk.F)(), ck = null !== (mk = (0, yk.e)(fk, Qk.policyId)) && void 0 !== mk ? mk : fk["custom-game-bad-thumbnail"], xk = new Date(Qk.at).toLocaleDateString();
      return (0, Ok.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Ok.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Gk.preview && (0, Ok.jsx)("img", {
            src: Gk.preview,
            alt: Gk.name
          }), null === Gk.preview && (0, Ok.jsx)(Zk.c, {
            name: "image-slash"
          })]
        }), (0, Ok.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Ok.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Gk.name
          }), (0, Ok.jsx)("div", {
            children: null !== Qk.gameName ? hk("thumbnail:rejectedGameAndDate", {
              game: Qk.gameName,
              date: xk
            }) : xk
          }), null !== Qk.reason && (0, Ok.jsx)("div", {
            children: hk("creatorModeration:moderatorNote", {
              reason: Qk.reason
            })
          }), ck.policyRows.length > 0 && (0, Ok.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: ck.policyRows.map((kk => (0, Ok.jsxs)("li", {
              children: [(0, Ok.jsx)(Zk.c, {
                name: "x"
              }), (0, Ok.jsx)("span", {
                children: hk(kk)
              })]
            }, kk)))
          }), (0, Ok.jsxs)("div", {
            children: [null !== ck.example && null === Qk.reason && `${hk(ck.example)} `, hk(ck.fix)]
          })]
        })]
      })
    }
    var km = Gk(1439);

    function mm(kk) {
      return null !== kk.preview ? kk.preview : kk.approved ? `${km.clientSideServerUrls.s3Url}/${(0,Uk.i)(kk.id)}` : null
    }

    function Gm(kk) {
      return null !== kk.pendingKey ? {
        pendingKey: kk.pendingKey
      } : {
        thumbnailId: kk.id
      }
    }

    function Qm(kk) {
      var mk, Gk;
      let {
        schematicData: xk,
        updateSchematicData: dk,
        publishFormEnabled: jk,
        onClose: Mk
      } = kk;
      const {
        t: nk
      } = (0, Hk.F)(), {
        userContext: ek,
        isUserContextUpdating: Uk
      } = (0, pk.b)(), Ck = (0, lk.b)(), [Rk, Pk] = (0, Qk.useState)([]), [Lk, ik] = (0, Qk.useState)([]), [Ik, Tk] = (0, Qk.useState)(!0), [vk, Sk] = (0, Qk.useState)(!1), [uk, Dk] = (0, Qk.useState)(null !== (mk = xk.customThumbnailId) && void 0 !== mk ? mk : null), [ak, wk] = (0, Qk.useState)(null), Ek = (0, Qk.useRef)(null !== (Gk = xk.customThumbnailId) && void 0 !== Gk ? Gk : null), Yk = (0, Qk.useRef)(0), Kk = (0, Qk.useRef)(null), bk = (0, Qk.useRef)(null), tk = (0, Qk.useRef)(null), Bk = (0, Qk.useRef)(!1);

      function Nk(kk, mk) {
        tk.current && (clearTimeout(tk.current), tk.current = null), wk(kk), null !== kk && mk && (tk.current = setTimeout((() => {
          wk(null), tk.current = null
        }), 5e3))
      }(0, Qk.useEffect)((() => () => {
        clearTimeout(bk.current), clearTimeout(tk.current)
      }), []);
      const Wk = (0, Qk.useCallback)((() => {
        Tk(!0), gk.b.getOwnedThumbnails(ek).then((kk => {
          const mk = [],
            Gk = [];
          for (const Qk of kk.thumbnails) Qk.rejection ? mk.push({
            thumbnail: Qk,
            rejection: Qk.rejection
          }) : Gk.push(Qk);
          mk.sort(((kk, mk) => mk.rejection.at - kk.rejection.at)), Gk.sort(((kk, mk) => {
            const Gk = kk.approved ? 1 : 0,
              Qk = (mk.approved ? 1 : 0) - Gk;
            return 0 !== Qk ? Qk : mk.lastUpdatedAt - kk.lastUpdatedAt
          })), ik(mk), Pk(Gk)
        })).catch((kk => {
          console.error("Failed to fetch thumbnails:", kk)
        })).finally((() => {
          Tk(!1)
        }))
      }), [ek]);
      async function yk(kk, mk, Gk) {
        return gk.b.uploadSchematicThumbnail(ek, kk, mk, Gk).then((() => {
          Nk({
            text: nk("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), Wk()
        }))
      }

      function Fk() {
        Yk.current = Date.now(), bk.current = null;
        const kk = Kk.current;
        Kk.current = null, Nk({
          text: nk("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), gk.b.setSchematicThumbnail(ek, xk.schematicId, kk).then((() => {
          Ck.current && (Nk({
            text: nk("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Ek.current = kk, dk("customThumbnailId", kk), dk("customThumbnailBlurhash", void 0), dk("customThumbnailVariants", void 0))
        })).catch((kk => {
          Ck.current && (Nk({
            text: kk.errorMessageForUser ? nk(kk.errorMessageForUser, kk.errorMessageTranslationParams) : nk("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Dk(Ek.current))
        }))
      }

      function fk(kk) {
        Dk(kk), Kk.current = kk;
        const mk = Date.now() - Yk.current;
        mk >= 1e3 ? Fk() : (Nk({
          text: nk("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), bk.current || (bk.current = setTimeout((() => {
          Fk()
        }), 1e3 - mk)))
      }
      return (0, Qk.useEffect)((() => {
        !1 === Uk && Wk()
      }), [Uk, Wk]), (0, Ok.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Ok.jsxs)("div", {
          className: "SectionTitle",
          children: [nk("thumbnail:gameThumbnail"), ak && (0, Ok.jsx)("span", {
            className: Xk()("ThumbnailActionMsg", `ThumbnailActionMsg--${ak.type}`),
            children: ak.text
          })]
        }), (0, Ok.jsxs)(zk.c, {
          level: 2,
          className: "SectionBody",
          children: [Lk.length > 0 && (0, Ok.jsx)(rk, {
            rejectedThumbnails: Lk,
            isAcknowledging: vk,
            onAcknowledge: async function() {
              Sk(!0);
              const kk = await Promise.allSettled(Lk.map((kk => {
                let {
                  thumbnail: mk
                } = kk;
                return gk.b.deleteSchematicThumbnail(ek, Gm(mk))
              })));
              if (!Ck.current) return;
              Sk(!1);
              const mk = kk.filter((kk => "rejected" === kk.status));
              mk.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", mk), Nk({
                text: nk("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), Wk()
            }
          }), (0, Ok.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Ok.jsxs)(zk.c, {
              level: 3,
              surface: "raised",
              className: Xk()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === uk
              }),
              onClick: () => fk(null),
              children: [(0, Ok.jsx)(qk.d, {
                game: {
                  schematicId: xk.schematicId,
                  imageBlurhash: xk.imageBlurhash
                }
              }), (0, Ok.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: nk("general:default")
              })]
            }), Ik && (0, Ok.jsx)(Jk.b, {}), Rk.map((kk => {
              var mk;
              const Gk = mm(kk);
              return (0, Ok.jsxs)(zk.c, {
                level: 3,
                surface: "raised",
                className: Xk()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: kk.approved && uk === kk.id,
                  ThumbnailGridItemPending: !kk.approved
                }),
                onClick: () => {
                  kk.approved && fk(kk.id)
                },
                children: [null !== Gk && (0, Ok.jsx)("img", {
                  src: Gk,
                  alt: kk.name
                }), (0, Ok.jsx)(ck.S, {
                  className: "ThumbnailDeleteButton",
                  onClick: mk => async function(kk, mk) {
                    kk.stopPropagation();
                    const Gk = await hk.NotificationProvider.showCustomPopup({
                        body: kk => (0, Ok.jsx)(Ak, {
                          imageUrl: mm(mk),
                          thumbnailName: mk.name,
                          onClose: mk => {
                            mk && (Bk.current = !0), kk()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: Mk
                      }).getResult(),
                      Qk = Bk.current;
                    Bk.current = !1, Qk && !0 === Gk && (Ck.current && Nk({
                      text: nk("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), gk.b.deleteSchematicThumbnail(ek, Gm(mk)).then((() => {
                      Ck.current && (Nk({
                        text: nk("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== mk.id && Ek.current === mk.id && fk(null), Wk())
                    })).catch((kk => {
                      Ck.current && Nk({
                        text: kk.errorMessageForUser ? nk(kk.errorMessageForUser, kk.errorMessageTranslationParams) : nk("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(mk, kk),
                  children: (0, Ok.jsx)(Zk.c, {
                    name: "trash-can"
                  })
                }), kk.approved && (0, Ok.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: kk.name
                }), !kk.approved && (0, Ok.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Ok.jsx)(Zk.c, {
                    name: "hourglass-clock"
                  })
                }), !kk.approved && (0, Ok.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [kk.name, (0, Ok.jsx)("br", {}), nk("thumbnail:pendingApproval")]
                })]
              }, null !== (mk = kk.id) && void 0 !== mk ? mk : kk.pendingKey)
            })), (0, Ok.jsxs)("div", {
              className: Xk()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !jk
              }),
              onClick: () => {
                jk && function(kk) {
                  let {
                    schematicId: mk,
                    ownedThumbnailCount: Gk,
                    onThumbnailReady: Qk,
                    onClose: ck
                  } = kk;
                  hk.NotificationProvider.showCustomPopup({
                    body: kk => (0, Ok.jsx)(Vk, {
                      schematicId: mk,
                      ownedThumbnailCount: Gk,
                      onClose: kk,
                      onThumbnailReady: Qk
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: ck,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: xk.schematicId,
                  ownedThumbnailCount: Rk.length,
                  onThumbnailReady: yk,
                  onClose: Mk
                })
              },
              children: [(0, Ok.jsx)(Zk.c, {
                name: "plus"
              }), (0, Ok.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: nk("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var hm = Gk(3021),
      cm = Gk(8023),
      xm = Gk(8032),
      Hm = Gk(8039);

    function Jm(kk) {
      let {
        schematicData: mk,
        setTexturePack: Gk,
        initializeTexturePack: hk,
        publishFormEnabled: ck
      } = kk;
      const {
        t: xk
      } = (0, Hk.F)(), [Jk, dk] = (0, Qk.useState)(null), [Zk, jk] = (0, Qk.useState)(null), [Mk, nk] = (0, Qk.useState)(!1), ek = (0, lk.b)(), Uk = ck && !Mk, gk = mk.customTexturePackKey;

      function pk(kk) {
        var mk;
        dk(kk.metaData.id), jk(null !== (mk = kk.metaData.fromFolderName) && void 0 !== mk ? mk : null), (kk.metaData.id !== hm.o.CUSTOM || kk.metaData.fromFolderName) && Gk(kk)
      }
      return (0, Qk.useEffect)((() => {
        gk && (nk(!0), (0, cm.e)(gk).then((kk => {
          var mk;
          ek.current && (kk ? (dk(kk.metaData.id), jk(null !== (mk = kk.metaData.fromFolderName) && void 0 !== mk ? mk : null), hk(kk)) : console.error(`No texture pack at ${gk}`))
        })).catch((kk => {
          console.error("Error fetching texture pack: ", kk)
        })).finally((() => {
          nk(!1)
        })))
      }), [gk, hk, ek]), (0, Ok.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Ok.jsx)("div", {
          className: "SectionTitle",
          children: xk("customTexturePack:customTexturePack")
        }), (0, Ok.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Ok.jsx)(zk.c, {
            level: 3,
            className: Xk()("TexturePack", {
              Selected: null === Jk && !Mk,
              Disabled: !Uk
            }),
            onClick: () => {
              Uk && (dk(null), Gk(null), jk(null))
            },
            children: (0, Ok.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(hm.o).map((kk => (0, Ok.jsx)(xm.g, {
            id: kk,
            isSelected: kk === Jk,
            setSelected: pk,
            disabled: !Uk
          }, kk)))]
        }), Jk === hm.o.CUSTOM && (0, Ok.jsx)(Hm.d, {
          folderName: Zk,
          onTexturePackUpdated: pk,
          disabled: !Uk,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var dm = Gk(8087),
      Zm = Gk(439),
      jm = Gk(7941),
      Mm = Gk(5296);

    function nm(kk) {
      var mk;
      let {
        gameCategory: Gk,
        setGameCategory: Qk,
        disabled: hk
      } = kk;
      const xk = null !== (mk = (0, Zm.Ab)(Gk)) && void 0 !== mk ? mk : "other";
      return (0, Ok.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Ok.jsx)(jm.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: hk,
          children: (0, Ok.jsx)(Mm.b, {
            options: Zm.kb.map((kk => ({
              value: kk,
              label: Zm.jb[kk]
            }))),
            value: xk,
            onChange: kk => {
              kk.value !== xk && Qk(Zm.cb[kk.value][0])
            }
          })
        }), (0, Ok.jsx)(jm.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: hk,
          children: (0, Ok.jsx)(zk.c, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: Zm.cb[xk].map((kk => (0, Ok.jsx)(ck.ab, {
              active: kk === Gk,
              onClick: () => {
                Qk(kk)
              },
              children: (0, Zm.xb)(kk)
            }, kk)))
          })
        })]
      })
    }
    var em = Gk(7965);

    function Xm(kk) {
      let {
        editor: mk,
        onClose: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Hk.F)(), {
        schematicData: hk,
        updateSchematicData: ck,
        publishFormEnabled: Jk,
        formEnabled: dk
      } = mk;
      return (0, Ok.jsxs)(Ok.Fragment, {
        children: [(0, Ok.jsxs)(Mk.b, {
          icon: "pen-to-square",
          title: Qk("worldBuilder:basicsSection"),
          disabled: !dk,
          children: [(0, Ok.jsx)(Mk.f, {
            label: Qk("general:name"),
            caption: Qk("worldBuilder:schematicNameTagsHint"),
            children: (0, Ok.jsx)(xk.d, {
              className: "SchematicPageName",
              defaultValue: hk.name,
              onValueChange: kk => ck("name", kk),
              placeholderText: Qk("worldBuilder:schematicNamePlaceholder"),
              maxLength: jk.U
            })
          }), (0, Ok.jsx)(Mk.f, {
            label: Qk("general:description"),
            children: (0, Ok.jsx)(xk.d, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: hk.description,
              onValueChange: kk => ck("description", kk),
              placeholderText: Qk("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: jk.Q
            })
          }), (0, Ok.jsx)(nm, {
            gameCategory: hk.gameCategory,
            setGameCategory: kk => ck("gameCategory", kk),
            disabled: !Jk
          }), !0 === hk.gamePublished && (0, Ok.jsx)(Qm, {
            schematicData: hk,
            updateSchematicData: ck,
            publishFormEnabled: Jk,
            onClose: function() {
              null === Gk || void 0 === Gk || Gk()
            }
          }), (0, Ok.jsx)(em.f, {})]
        }), (0, Ok.jsx)(Mk.g, {
          schematicData: hk,
          updateSchematicData: ck,
          publishFormEnabled: Jk,
          formEnabled: dk
        }), !0 === hk.gamePublished && (0, Ok.jsx)(Mk.b, {
          icon: "palette",
          title: Qk("worldBuilder:texturePackSection"),
          disabled: !dk,
          children: (0, Ok.jsx)(Jm, {
            schematicData: hk,
            setTexturePack: mk.setTexturePack,
            initializeTexturePack: mk.initializeTexturePack,
            publishFormEnabled: Jk
          })
        })]
      })
    }

    function Um(kk) {
      let {
        editor: mk
      } = kk;
      const {
        t: Gk
      } = (0, Hk.F)(), {
        schematicData: Qk,
        formEnabled: hk,
        hasUnsavedChanges: xk,
        publishSuspendedUntil: jk
      } = mk, Mk = (0, Lk.h)(), nk = !0 === Qk.gamePublished ? jk : null, ek = hk && xk && null === nk;
      return (0, Ok.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== nk && (0, Ok.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: Mk(nk)
        }), hk && xk && null === nk && (0, Ok.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Ok.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Gk("worldBuilder:unsavedChanges")]
        }), (0, Ok.jsx)(dk.h, {
          tooltipInner: (0, Ok.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Gk(hk && !xk ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Ok.jsxs)(ck.d, {
            className: "SaveChangesButton",
            onClick: () => mk.saveSchematic(Qk.gamePublished),
            disabled: !ek,
            children: [(0, Ok.jsxs)("span", {
              className: hk ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Ok.jsx)(Zk.c, {
                name: "wrench"
              }), " ", Gk("worldBuilder:saveChanges")]
            }), !hk && (0, Ok.jsx)(Jk.b, {})]
          })
        })]
      })
    }

    function gm(kk) {
      let {
        schematic: mk,
        onSchematicUpdate: Gk,
        onClose: hk,
        inSourceWorld: xk,
        presetGameCategory: Jk
      } = kk;
      const {
        t: dk
      } = (0, Hk.F)();

      function Zk() {
        null === hk || void 0 === hk || hk()
      }
      const jk = (0, dm.d)(mk, {
        onNavigateAway: Zk,
        inSourceWorld: xk,
        presetGameCategory: Jk
      });
      return (0, Qk.useEffect)((() => {
        null === Gk || void 0 === Gk || Gk(jk.schematicData)
      }), [jk.schematicData, Gk]), (0, Ok.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Ok.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Ok.jsx)(ck.b, {
            onClick: Zk,
            children: dk("worldBuilder:back")
          }), (0, Ok.jsx)(Mk.b, {
            icon: "rocket-launch",
            title: dk("worldBuilder:actionsSection"),
            disabled: !jk.formEnabled,
            children: (0, Ok.jsx)(nk.d, {
              editor: jk
            })
          }), (0, Ok.jsx)(Xm, {
            editor: jk,
            onClose: Zk
          })]
        }), (0, Ok.jsx)(Um, {
          editor: jk
        })]
      })
    }

    function lm(kk) {
      let {
        schematic: mk,
        onSchematicUpdate: Gk,
        onClose: Qk,
        inSourceWorld: ck,
        presetGameCategory: xk
      } = kk;
      hk.NotificationProvider.showCustomPopup({
        body: kk => (0, Ok.jsx)(gm, {
          schematic: mk,
          onSchematicUpdate: Gk,
          onClose: kk,
          inSourceWorld: ck,
          presetGameCategory: xk
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Qk,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  7957: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Xk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(1424),
      Hk = Gk(1807),
      Jk = Gk(1913),
      dk = Gk(1770),
      Zk = Gk(1922),
      jk = Gk(7965),
      Mk = Gk(1762),
      nk = Gk(7982),
      ek = Gk(1322);

    function Xk(kk) {
      let {
        editor: mk,
        className: Gk,
        publishRefusal: hk = null
      } = kk;
      const {
        t: Xk
      } = (0, xk.F)(), {
        schematicData: Uk,
        formEnabled: gk,
        publishFormEnabled: lk,
        publishSuspendedUntil: pk
      } = mk, qk = !gk || !lk, Ck = (0, nk.h)(), [Rk, Pk] = (0, Qk.useState)(!1), Lk = () => {
        Pk(!1)
      };
      return (0, ek.jsxs)("div", {
        className: ck()("PublishButtonContainer", Gk),
        children: [mk.canEditSourceWorld && (0, ek.jsxs)(Jk.d, {
          onClick: mk.editSourceWorld,
          disabled: !gk,
          children: [(0, ek.jsx)(Hk.c, {
            name: "edit"
          }), " ", Xk("worldBuilder:editSourceWorld")]
        }), !Uk.gamePublished && (0, ek.jsx)(dk.h, {
          tooltipInner: (0, ek.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== hk && void 0 !== hk ? hk : Xk("worldBuilder:publishAsGameDescription")
          }),
          children: (0, ek.jsxs)(Jk.k, {
            onClick: () => {
              if (!0 !== Uk.isStarterAutoExport) return mk.saveSchematic(!0);
              Pk(!0)
            },
            disabled: qk || null !== hk || null !== pk,
            children: [(0, ek.jsx)(Hk.c, {
              name: "rocket-launch"
            }), " ", Xk("worldBuilder:publishAsGame"), " ", (0, ek.jsx)(Hk.c, {
              name: "info-circle"
            })]
          })
        }), !0 === Uk.gamePublished && (0, ek.jsxs)(ek.Fragment, {
          children: [(0, ek.jsx)(dk.h, {
            tooltipInner: (0, ek.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Xk("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, ek.jsxs)(Jk.S, {
              onClick: mk.unpublishSchematic,
              disabled: qk,
              children: [(0, ek.jsx)(Hk.c, {
                name: "rocket-launch"
              }), " ", Xk("worldBuilder:unpublishAsGame"), " ", (0, ek.jsx)(Hk.c, {
                name: "info-circle"
              })]
            })
          }), (0, ek.jsxs)(Jk.d, {
            onClick: mk.playGame,
            disabled: qk,
            children: [(0, ek.jsx)(Hk.c, {
              name: "joystick"
            }), " ", Xk("general:playGame")]
          })]
        }), !gk && (0, ek.jsx)(Zk.b, {
          loaderType: "Secondary"
        }), !Uk.gamePublished && null !== pk && (0, ek.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Ck(pk)
        }), mk.askingPublishingPolicy && (0, ek.jsx)(jk.c, {
          onAnswer: mk.answerPublishingPolicy
        }), Rk && (0, ek.jsx)(Mk.i, {
          close: Lk,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: Lk
          }
        })]
      })
    }
  },
  8023: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      g: () => ck
    });
    var Qk = Gk(1439),
      hk = Gk(1958);
    async function ck(kk, mk) {
      try {
        return await hk.b.getGame(kk, mk, !0)
      } catch (Gk) {
        if ((0, hk.f)(Gk)) throw Gk;
        return console.error("Failed to get game, asking again", Gk), await hk.b.getGame(kk, mk, !0)
      }
    }
    async function xk(kk) {
      const mk = await fetch(`${Qk.clientSideServerUrls.s3Url}/${kk}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === mk.status || 403 === mk.status) return null;
      if (!mk.ok) throw new Error(`Failed to download the texture pack (${mk.status})`);
      return await mk.json()
    }
  },
  7982: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      f: () => Jk,
      h: () => dk
    });
    var Qk = Gk(68),
      hk = Gk(1958),
      ck = Gk(1424),
      xk = Gk(1355);

    function Hk() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: mk
      } = (0, xk.b)(), [Gk, ck] = (0, Qk.useState)((() => ({
        loading: kk && mk.isLoggedIn(),
        eligibility: null
      })));
      if ((0, Qk.useEffect)((() => {
          if (!kk || !mk.isLoggedIn()) return void ck({
            loading: !1,
            eligibility: null
          });
          let Gk = !1;
          return hk.b.getCreatorEligibility(mk).then((kk => {
            Gk || ck({
              loading: !1,
              eligibility: kk
            })
          })).catch((kk => {
            console.warn("Failed to load creator eligibility", kk), Gk || ck({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Gk = !0
          }
        }), [mk, kk]), null === Gk.eligibility) return Gk;
      const Hk = Date.now(),
        {
          thumbnailUploadWait: Jk,
          publishSuspendedUntil: dk
        } = Gk.eligibility;
      return {
        loading: Gk.loading,
        eligibility: {
          thumbnailUploadWait: null !== Jk && Jk.until > Hk ? Jk : null,
          publishSuspendedUntil: null !== dk && dk > Hk ? dk : null
        }
      }
    }

    function Jk() {
      const {
        t: kk,
        selectedLanguage: mk
      } = (0, ck.F)();
      return (Gk, Qk) => kk(Gk, {
        date: (0, ck.e)(mk.code, Gk, Qk, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function dk() {
      const {
        t: kk,
        selectedLanguage: mk
      } = (0, ck.F)();
      return Gk => {
        const Qk = "worldBuilder:publishSuspended";
        return kk(Qk, {
          date: (0, ck.e)(mk.code, Qk, Gk, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8087: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => pk
    });
    var Qk = Gk(68),
      hk = Gk(128),
      ck = Gk(757),
      xk = Gk(730),
      Hk = Gk(3931),
      Jk = Gk(2010),
      dk = Gk(19),
      Zk = Gk(2579),
      jk = Gk(1958),
      Mk = Gk(3070),
      nk = Gk(1757),
      ek = Gk(2132),
      Xk = Gk(1355),
      Uk = Gk(1976),
      gk = Gk(7982);

    function lk(kk, mk) {
      return {
        schematicId: kk.schematicId,
        name: kk.name,
        description: kk.description,
        gamePublished: mk,
        gameCategory: kk.gameCategory,
        defaultGamemode: kk.defaultGamemode,
        voidDeathHeight: kk.voidDeathHeight,
        disableKeepInventory: kk.disableKeepInventory,
        disableTpRequests: kk.disableTpRequests,
        disableLobbySpawn: kk.disableLobbySpawn,
        disableMobs: kk.disableMobs,
        disableSpawnProtection: kk.disableSpawnProtection,
        disableFallDamage: kk.disableFallDamage,
        worldBorder: kk.worldBorder,
        hideLobbyCode: kk.hideLobbyCode,
        enableSmpMarketplace: kk.enableSmpMarketplace,
        enableSurvivalGuns: kk.enableSurvivalGuns,
        enableSpawnReset: kk.enableSpawnReset,
        enableDayNight: kk.enableDayNight,
        persistWorld: kk.persistWorld,
        persistInventory: kk.persistInventory
      }
    }

    function pk(kk) {
      var mk, Gk;
      let {
        onNavigateAway: pk,
        inSourceWorld: qk = !1,
        canManage: Ck = !0,
        presetGameCategory: Rk = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Pk
      } = (0, Xk.b)(), Lk = (0, Uk.useNavigatePreserveSearch)(), [ik, Ik] = (0, Qk.useState)({
        ...kk,
        gameCategory: null !== Rk && void 0 !== Rk ? Rk : kk.gameCategory
      }), [Tk, vk] = (0, Qk.useState)("Enter"), [Sk, uk] = (0, Qk.useState)(void 0), [Dk, ak] = (0, Qk.useState)(!1), wk = (0, Qk.useRef)(lk(kk, kk.gamePublished)), Ek = (0, Qk.useRef)(void 0), Yk = "Enter" === Tk, Ok = null !== (mk = null === (Gk = (0, gk.c)(Ck).eligibility) || void 0 === Gk ? void 0 : Gk.publishSuspendedUntil) && void 0 !== mk ? mk : null, Kk = Pk.playerHasRank("developer") || Pk.playerHasRank("admin") || "Enter" === Tk && !1 !== ik.schematicContainsSpawnBlock, bk = void 0 !== Sk && Sk !== Ek.current || JSON.stringify(lk(ik, ik.gamePublished)) !== JSON.stringify(wk.current);

      function tk(kk, mk) {
        Ik((Gk => ({
          ...Gk,
          [kk]: mk
        })))
      }
      const Bk = (0, Qk.useCallback)((kk => {
        Ek.current = kk, uk(kk)
      }), []);

      function Nk() {
        return (0, Jk.w)((0, ck.A)(ik.schematicId), ik)
      }

      function Wk(kk, mk) {
        vk("Loading");
        const Gk = lk(ik, kk),
          Qk = Sk !== Ek.current ? Sk : void 0;
        jk.b.updateSchematic(Pk, Gk, Qk, mk).then((mk => {
          let {
            customTexturePackKey: Qk
          } = mk;
          vk("Success"), tk("customTexturePackKey", Qk), wk.current = Gk, Ek.current = void 0, uk(void 0), !kk || ik.gamePublished || pk || ek.i.showGamePublished(ik.name, Nk()), setTimeout((() => {
            tk("gamePublished", kk), vk("Enter")
          }), 1e3)
        })).catch((kk => {
          if (kk instanceof xk.b && kk.errorMessageForUser === Hk.M && void 0 === mk) return vk("Enter"), void ak(!0);
          var Gk;
          (console.error("Failed to save schematic:", kk), vk("Error"), kk instanceof xk.b && kk.errorMessageForUser) && nk.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: kk.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Gk = kk.errorMessageTranslationParams) && void 0 !== Gk ? Gk : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            vk("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: ik,
        updateSchematicData: tk,
        setTexturePack: uk,
        initializeTexturePack: Bk,
        updateState: Tk,
        formEnabled: Yk,
        publishFormEnabled: Kk,
        hasUnsavedChanges: bk,
        publishSuspendedUntil: Ok,
        canEditSourceWorld: !qk,
        saveSchematic: Wk,
        unpublishSchematic: function() {
          nk.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((kk => {
            !0 === kk && Wk(!1)
          }))
        },
        askingPublishingPolicy: Dk,
        answerPublishingPolicy: function(kk) {
          ak(!1), kk && Wk(!0, Hk.N)
        },
        editSourceWorld: function() {
          vk("Loading"), Mk.b.getSourceWorld(ik.schematicId).then((kk => {
            Zk.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, dk.l)("other"), Lk((0, hk.b)("classic", kk)), null === pk || void 0 === pk || pk()
          })).catch((kk => {
            console.error("Failed to get source world:", kk), vk("Error"), setTimeout((() => {
              vk("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Zk.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Lk(Nk()), null === pk || void 0 === pk || pk()
        }
      }
    }
  },
  7970: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(7014),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        children: mk,
        className: Gk,
        padDefaultFocus: hk = !1,
        onScrolledToEnd: Jk
      } = kk;
      const dk = (0, Qk.useRef)(null),
        {
          after: Zk
        } = (0, xk.d)(dk, "y");
      return (0, Qk.useEffect)((() => {
        Zk || null === Jk || void 0 === Jk || Jk()
      }), [Zk, Jk]), (0, Hk.jsx)("div", {
        ref: dk,
        className: ck()("ScrollToEndText", Gk, {
          ScrollToEndTextMoreBelow: Zk
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": hk || void 0,
        children: mk
      })
    }
  },
  7945: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);