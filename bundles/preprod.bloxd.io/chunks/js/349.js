export const id = 349;
export const ids = [349];
export const modules = {
  45062: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => Df
    });
    var aZ = QZ(74),
      sZ = QZ(92),
      GZ = QZ(1360),
      pZ = QZ.n(GZ),
      yZ = QZ(4775),
      rZ = QZ(42606),
      NZ = QZ(1509),
      gZ = QZ(39628),
      IZ = QZ(2269),
      CZ = QZ(45070),
      KZ = QZ(45008),
      vZ = QZ(1909),
      uZ = QZ(1794),
      qZ = QZ(1829),
      zZ = QZ(45078),
      hZ = QZ(44994),
      oZ = QZ(450),
      nZ = QZ(155);
    const JZ = 5;

    function cZ(ZZ, fZ) {
      return null !== fZ && ZZ.achName.toLowerCase() === fZ.toLowerCase()
    }
    var bZ = QZ(5987),
      AZ = QZ(5333),
      WZ = QZ(1422),
      SZ = QZ(2158),
      LZ = QZ(45087),
      eZ = QZ(1395);

    function MZ(ZZ) {
      let {
        friends: fZ,
        achievementKey: QZ,
        companion: sZ
      } = ZZ;
      const {
        t: GZ,
        selectedLanguage: yZ
      } = (0, NZ.J)(), {
        userContext: rZ
      } = (0, WZ.d)(), [gZ, IZ] = (0, aZ.useState)(null), [CZ, KZ] = (0, aZ.useState)(null), vZ = (0, aZ.useRef)(!0);
      (0, aZ.useEffect)((() => (vZ.current = !0, () => {
        vZ.current = !1
      })), []);
      const uZ = function(ZZ, fZ, QZ) {
        const aZ = (0, nZ.e)(ZZ.achHeld, fZ);
        if (!aZ) return null;
        const sZ = aZ.achNamed.map((fZ => ZZ.achFriends[fZ]));
        null !== aZ.achWith && (sZ.push(ZZ.achFriends[aZ.achWith]), sZ.sort(((ZZ, fZ) => ZZ.achName.localeCompare(fZ.achName))));
        const GZ = ZZ => cZ(ZZ, QZ),
          pZ = sZ.some(GZ),
          yZ = pZ ? aZ.achCount - 1 : aZ.achCount;
        return 0 === yZ ? null : {
          count: yZ,
          named: sZ.filter((ZZ => !GZ(ZZ))).slice(0, JZ),
          others: pZ
        }
      }(fZ, QZ, sZ);
      if (!uZ) return null;
      const zZ = (null === gZ || void 0 === gZ ? void 0 : gZ.key) === QZ ? function(ZZ, fZ) {
          return ZZ.filter((ZZ => !cZ(ZZ, fZ)))
        }(gZ.friends, sZ) : null,
        hZ = zZ && zZ.length > 0 ? zZ : null,
        oZ = null !== hZ && void 0 !== hZ ? hZ : uZ.named,
        bZ = hZ ? 0 : uZ.count - uZ.named.length,
        AZ = hZ ? hZ.length : uZ.count;
      return (0, eZ.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, eZ.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, eZ.jsx)(qZ.d, {
            name: "user-group"
          }), XZ(GZ, AZ.toLocaleString(yZ.code), 1 === AZ, uZ.others)]
        }), oZ.length > 0 && (0, eZ.jsxs)("span", {
          className: pZ()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== hZ
          }),
          children: [oZ.map((ZZ => (0, eZ.jsx)(dZ, {
            friend: ZZ
          }, ZZ.achName))), bZ > 0 && (0, eZ.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: CZ === QZ,
            onClick: () => {
              if (CZ === QZ) return;
              const ZZ = QZ;
              KZ(ZZ), (0, LZ.e)(rZ, ZZ).then((fZ => {
                vZ.current && fZ && fZ.length > 0 && IZ({
                  key: ZZ,
                  friends: fZ
                })
              })).catch((ZZ => {
                console.error("Failed to load an achievement's friends", ZZ), vZ.current && SZ.k.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                vZ.current && KZ((fZ => fZ === ZZ ? null : fZ))
              }))
            },
            children: GZ("achievements:friendsMore", {
              count: bZ.toLocaleString(yZ.code)
            })
          })]
        })]
      })
    }

    function XZ(ZZ, fZ, QZ, aZ) {
      return aZ ? QZ ? ZZ("achievements:otherFriendsHaveOne") : ZZ("achievements:otherFriendsHaveMany", {
        count: fZ
      }) : QZ ? ZZ("achievements:friendsHaveOne") : ZZ("achievements:friendsHaveMany", {
        count: fZ
      })
    }

    function dZ(ZZ) {
      let {
        friend: fZ
      } = ZZ;
      const QZ = (0, aZ.useRef)(null);
      return (0, aZ.useEffect)((() => () => {
        AZ.e.release(QZ)
      }), []), (0, eZ.jsx)("button", {
        ref: QZ,
        type: "button",
        className: "AchievementFriendName",
        [AZ.f]: !0,
        onClick: () => {
          const ZZ = (0, bZ.c)(fZ.achName);
          AZ.e.toggle(QZ, {
            playerSocialPreview: null !== ZZ && void 0 !== ZZ ? ZZ : EZ(fZ),
            isFriend: !0,
            showLocation: void 0 !== ZZ,
            anchor: QZ.current
          })
        },
        children: fZ.achName
      })
    }

    function EZ(ZZ) {
      return {
        isError: !1,
        name: ZZ.achName,
        urlId: ZZ.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: oZ.e,
        location: {
          status: "offline"
        }
      }
    }
    var tZ = QZ(42560),
      iZ = QZ(44999),
      HZ = QZ(45049),
      PZ = QZ(44979),
      UZ = QZ(45023),
      kZ = QZ(42598),
      VZ = QZ(1581);

    function DZ(ZZ) {
      let {
        badge: fZ,
        snapshot: QZ,
        context: sZ,
        shownKey: GZ,
        onShowTier: yZ,
        onClose: rZ,
        nowMs: gZ
      } = ZZ;
      const {
        t: CZ,
        selectedLanguage: uZ
      } = (0, NZ.J)(), oZ = (0, KZ.x)(fZ, GZ), nZ = (0, KZ.t)(fZ, oZ), JZ = null === oZ.unlockedAt, cZ = (0, kZ.m)(CZ, oZ), bZ = JZ ? oZ : fZ.next, AZ = null === bZ || null === bZ.countsIn || bZ.hidden ? null : (0, kZ.j)(CZ, bZ.countsIn, bZ.scope, bZ.countsInMaxPerMinute), WZ = sZ.rarities.get(oZ.key), SZ = JZ || oZ.toClaim ? (0, kZ.P)(CZ, uZ.code, oZ.xp) : null, LZ = (0, iZ.i)(CZ, uZ.code, oZ, gZ), XZ = (0, aZ.useRef)(null), dZ = (0, aZ.useRef)(null), {
        after: EZ
      } = (0, IZ.k)(XZ, "y", oZ.key), HZ = (0, aZ.useRef)(!0);
      return (0, aZ.useEffect)((() => {
        var ZZ;
        null === GZ || HZ.current || (null === (ZZ = dZ.current) || void 0 === ZZ || ZZ.focus());
        HZ.current = !1
      }), [GZ]), (0, eZ.jsxs)(VZ.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: XZ,
        className: pZ()("AchievementCabinetDetail", (0, hZ.f)(oZ.difficulty), {
          MoreBelow: EZ
        }),
        children: [(0, eZ.jsx)(vZ.M, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: CZ("notifications:close"),
          onClick: rZ,
          children: (0, eZ.jsx)(qZ.d, {
            name: "xmark"
          })
        }), (0, eZ.jsxs)("div", {
          ref: dZ,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, eZ.jsx)(tZ.d, {
            className: "AchievementCabinetDetailIcon",
            scope: oZ.scope,
            id: oZ.id,
            locked: JZ,
            hidden: oZ.hidden
          }), (0, eZ.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, eZ.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, kZ.D)(CZ, oZ)
            }), (0, eZ.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, eZ.jsx)("span", {
                children: (0, kZ.z)(CZ, oZ.scope)
              }), oZ.tier && (0, eZ.jsx)("span", {
                children: (0, kZ.B)(CZ, oZ.tier)
              }), (0, eZ.jsx)(hZ.e, {
                difficulty: oZ.difficulty
              }), null !== SZ && (0, eZ.jsx)("span", {
                children: SZ
              }), oZ.toClaim && (0, eZ.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: CZ("achievements:toClaimTag")
              }), null !== LZ && (0, eZ.jsx)("span", {
                children: LZ
              })]
            })]
          })]
        }), (cZ || null !== AZ) && (0, eZ.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [cZ, null !== AZ && (0, eZ.jsx)(FZ, {
            text: AZ
          })]
        }), (0, eZ.jsx)(YZ, {
          view: oZ
        }), WZ && (0, eZ.jsx)(UZ.c, {
          rarity: WZ
        }), null !== oZ.companion && (0, eZ.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, eZ.jsx)(qZ.d, {
            name: "user-group"
          }), CZ("achievements:earnedWith", {
            name: oZ.companion
          })]
        }), sZ.friends && (0, eZ.jsx)(MZ, {
          friends: sZ.friends,
          achievementKey: oZ.key,
          companion: oZ.companion
        }), (sZ.claims || sZ.saveShowcase) && (0, eZ.jsxs)("div", {
          className: pZ()("AchievementCabinetDetailActions", {
            Hidden: JZ
          }),
          children: [sZ.claims && (0, eZ.jsx)(zZ.f, {
            badge: fZ,
            claims: sZ.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== fZ.face.unlockedAt && sZ.saveShowcase && (0, eZ.jsx)(TZ, {
            badge: fZ,
            snapshot: QZ,
            save: sZ.saveShowcase
          })]
        }), nZ.length > 0 && (0, eZ.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: nZ.map((ZZ => (0, eZ.jsx)("li", {
            children: (0, eZ.jsx)(OZ, {
              view: ZZ,
              next: ZZ === fZ.next,
              onPick: () => {
                yZ(ZZ.key)
              }
            })
          }, ZZ.key)))
        })]
      })
    }

    function YZ(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: aZ
      } = (0, NZ.J)();
      return null !== fZ.unlockedAt ? (0, eZ.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: fZ.undated ? QZ("achievements:earned") : QZ("achievements:unlockedOn", {
          date: (0, kZ.c)(aZ.code, fZ.unlockedAt)
        })
      }) : fZ.hidden ? (0, eZ.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: QZ("achievements:secretProgress")
      }) : fZ.progress && (0, eZ.jsx)(PZ.c, {
        value: fZ.progress.value,
        target: fZ.progress.target
      })
    }

    function OZ(ZZ) {
      let {
        view: fZ,
        next: QZ,
        onPick: aZ
      } = ZZ;
      const {
        t: sZ,
        selectedLanguage: GZ
      } = (0, NZ.J)(), yZ = null === fZ.unlockedAt, rZ = yZ ? (0, kZ.P)(sZ, GZ.code, fZ.xp) : fZ.undated ? sZ("achievements:earned") : (0, kZ.c)(GZ.code, fZ.unlockedAt);
      return (0, eZ.jsxs)("button", {
        type: "button",
        className: pZ()("AchievementCabinetTier", (0, hZ.f)(fZ.difficulty), {
          Locked: yZ,
          Next: QZ
        }),
        onClick: aZ,
        children: [(0, eZ.jsx)(tZ.d, {
          scope: fZ.scope,
          id: fZ.id,
          locked: yZ,
          hidden: fZ.hidden,
          lockBadge: !1
        }), (0, eZ.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, eZ.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, eZ.jsx)("span", {
              children: (0, kZ.D)(sZ, fZ)
            }), (0, eZ.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, eZ.jsx)(hZ.e, {
                difficulty: fZ.difficulty
              }), null !== rZ && (0, eZ.jsxs)("span", {
                children: [rZ, fZ.toClaim && (0, eZ.jsxs)(eZ.Fragment, {
                  children: [" \xb7 ", (0, eZ.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: sZ("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, eZ.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, kZ.m)(sZ, fZ)
          }), QZ && (0, eZ.jsx)(YZ, {
            view: fZ
          })]
        })]
      })
    }

    function FZ(ZZ) {
      let {
        text: fZ
      } = ZZ;
      return (0, eZ.jsx)(uZ.h, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, eZ.jsx)("div", {
          className: "CircleInfoTooltip",
          children: fZ
        }),
        children: (0, eZ.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": fZ,
          children: (0, eZ.jsx)(qZ.d, {
            name: "circle-question"
          })
        })
      })
    }

    function TZ(ZZ) {
      let {
        badge: fZ,
        snapshot: QZ,
        save: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, NZ.J)(), [pZ, yZ] = (0, aZ.useState)(!1), gZ = (0, HZ.f)(), [IZ, CZ] = (0, aZ.useState)(null), zZ = ZZ => (0, KZ.d)(fZ, ZZ), hZ = QZ.showcase.some(zZ), oZ = !hZ && QZ.showcase.length >= rZ.c;
      return (0, eZ.jsxs)(eZ.Fragment, {
        children: [(0, eZ.jsx)(uZ.h, {
          tooltipInner: GZ("achievements:showcaseFull"),
          hideTooltip: !oZ,
          children: (0, eZ.jsxs)(vZ.U, {
            className: "AchievementCabinetDetailAction",
            active: hZ,
            disabled: oZ || pZ || gZ,
            onClick: () => {
              const ZZ = fZ.face.key;
              yZ(!0), CZ(null), sZ(hZ ? QZ.showcase.filter((ZZ => !zZ(ZZ))) : [...QZ.showcase, ZZ]).catch((fZ => {
                console.warn("Couldn't save the achievement showcase", fZ), CZ(ZZ)
              })).finally((() => {
                yZ(!1)
              }))
            },
            children: [(0, eZ.jsx)(qZ.d, {
              name: "star"
            }), GZ(hZ ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), IZ === fZ.face.key && (0, eZ.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: GZ("achievements:showcaseFailed")
        })]
      })
    }
    var RZ = QZ(167);
    const mZ = (0, aZ.memo)((function(ZZ) {
      let {
        badge: fZ,
        rarities: QZ,
        picked: aZ,
        onPick: sZ,
        dragProps: GZ,
        endsIn: yZ = null,
        caption: rZ = null
      } = ZZ;
      const {
        t: gZ,
        selectedLanguage: IZ
      } = (0, NZ.J)(), {
        face: CZ
      } = fZ, vZ = fZ.tiers.length > 1, uZ = QZ.get(CZ.key), qZ = (0, KZ.l)(fZ), zZ = null !== qZ, hZ = [(0, kZ.D)(gZ, CZ), ...uZ ? [(0, kZ.v)(gZ, IZ.code, uZ)] : [], ...zZ ? [gZ("achievements:toClaimTag")] : [], ...yZ ? [(0, kZ.q)(gZ, IZ.code, yZ)] : [], ...null !== rZ ? [rZ] : []].join(" \xb7 ");
      return (0, eZ.jsxs)("button", {
        ...GZ,
        type: "button",
        className: pZ()("AchievementCabinetBadge", {
          Picked: aZ,
          ToClaim: zZ
        }),
        "aria-pressed": aZ,
        title: hZ,
        onClick: ZZ => {
          sZ(fZ.key, ZZ.currentTarget)
        },
        children: [(0, eZ.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, eZ.jsx)(tZ.d, {
            scope: CZ.scope,
            id: CZ.id,
            locked: null === CZ.unlockedAt,
            hidden: CZ.hidden,
            lockBadge: !1
          }), qZ && (0, eZ.jsx)("span", {
            className: pZ()("AchievementCabinetBadgeClaim", {
              Here: qZ.here
            })
          }), yZ && (0, eZ.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, kZ.C)(gZ, IZ.code, yZ)
          }), vZ && (0, eZ.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: fZ.tiers.map((ZZ => (0, eZ.jsx)("span", {
              className: pZ()("AchievementCabinetBadgeTier", {
                Earned: null !== ZZ.unlockedAt,
                ToClaim: ZZ.toClaim
              })
            }, ZZ.key)))
          })]
        }), null !== rZ && (0, eZ.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: rZ
        })]
      })
    }), lZ);

    function lZ(ZZ, fZ) {
      let {
        endsIn: QZ = null,
        ...aZ
      } = ZZ, {
        endsIn: sZ = null,
        ...GZ
      } = fZ;
      return (0, RZ.fd)(aZ, GZ) && (0, RZ.fd)(QZ, sZ)
    }
    var xZ = QZ(45015);

    function wZ(ZZ) {
      let {
        snapshot: fZ,
        set: QZ,
        badges: aZ,
        summary: sZ,
        retiresAtMs: GZ,
        nowMs: yZ,
        rarities: rZ,
        picked: gZ,
        onPick: IZ,
        dragProps: CZ,
        sectionRef: KZ
      } = ZZ;
      const {
        t: vZ,
        selectedLanguage: uZ
      } = (0, NZ.J)(), zZ = uZ.code, hZ = (0, xZ.t)(fZ, QZ.scope), oZ = null === GZ || sZ.mastered ? null : (0, iZ.e)(GZ, yZ), nZ = vZ("achievements:toClaim", {
        count: sZ.toClaim.toLocaleString(zZ)
      });
      return (0, eZ.jsxs)("section", {
        ref: KZ,
        className: "AchievementCabinetShelf",
        children: [(0, eZ.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [sZ.mastered && (0, eZ.jsx)(qZ.d, {
            name: "crown"
          }), (0, eZ.jsx)("span", {
            children: (0, kZ.z)(vZ, QZ.scope)
          }), hZ > 0 && (0, eZ.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === hZ ? vZ("achievements:secretsEarnedOne") : vZ("achievements:secretsEarnedMany", {
              count: hZ.toLocaleString(zZ)
            })
          }), oZ && (0, eZ.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, kZ.q)(vZ, zZ, oZ)
          }), (0, eZ.jsx)("span", {
            className: pZ()("AchievementCabinetShelfCount", {
              Mastered: sZ.mastered
            }),
            children: vZ("achievements:unlockedCount", {
              unlocked: sZ.unlocked,
              total: sZ.total
            })
          }), sZ.toClaim > 0 && (0, eZ.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: nZ,
            "aria-label": nZ,
            children: sZ.toClaim.toLocaleString(zZ)
          })]
        }), (0, eZ.jsx)(VZ.d, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: aZ.map((ZZ => {
            const fZ = (0, iZ.f)(ZZ, yZ);
            return (0, eZ.jsx)(mZ, {
              badge: ZZ,
              rarities: rZ,
              picked: ZZ === gZ,
              onPick: IZ,
              dragProps: CZ(ZZ),
              endsIn: null === fZ || fZ === GZ ? null : (0, iZ.e)(fZ, yZ)
            }, ZZ.key)
          }))
        })]
      })
    }

    function jZ(ZZ) {
      let {
        groups: fZ,
        rarities: QZ,
        picked: aZ,
        onPick: sZ,
        dragProps: GZ
      } = ZZ;
      const {
        t: pZ,
        selectedLanguage: yZ
      } = (0, NZ.J)();
      return (0, eZ.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, eZ.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, eZ.jsx)("span", {
            children: pZ("achievements:limitedTime")
          })
        }), fZ.map((ZZ => {
          var fZ;
          let {
            set: rZ,
            badges: NZ
          } = ZZ;
          return (0, eZ.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [rZ && (0, eZ.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, kZ.z)(pZ, rZ.scope)
            }), (0, eZ.jsx)(VZ.d, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: NZ.map((ZZ => {
                const fZ = (0, iZ.k)(ZZ.face.definition);
                return (0, eZ.jsx)(mZ, {
                  badge: ZZ,
                  rarities: QZ,
                  picked: ZZ === aZ,
                  onPick: sZ,
                  dragProps: GZ(ZZ),
                  caption: null === fZ ? null : (0, kZ.g)(yZ.code, fZ)
                }, ZZ.key)
              }))
            })]
          }, null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.scope) && void 0 !== fZ ? fZ : "")
        }))]
      })
    }
    var BZ = QZ(45096),
      Zf = QZ(39633);

    function ff(ZZ) {
      let {
        tabs: fZ,
        onPick: QZ
      } = ZZ;
      const sZ = (0, aZ.useRef)(null),
        GZ = fZ.map((ZZ => ZZ.value)).join(),
        {
          before: yZ,
          after: rZ
        } = (0, IZ.k)(sZ, "x", GZ),
        NZ = (ZZ, fZ) => {
          const QZ = sZ.current,
            aZ = ZZ * QZ.clientWidth * .75,
            GZ = (0, IZ.i)(QZ, "x", QZ.scrollLeft + aZ),
            pZ = ZZ < 0 ? QZ.firstElementChild : QZ.lastElementChild;
          (ZZ < 0 ? !GZ.before : !GZ.after) && pZ instanceof HTMLElement && document.activeElement === fZ && fZ.matches(":focus-visible") && pZ.focus({
            preventScroll: !0
          }), QZ.scrollBy({
            left: aZ,
            behavior: "smooth"
          })
        };
      return (0, eZ.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [yZ && (0, eZ.jsx)(Qf, {
          direction: -1,
          onClick: NZ
        }), (0, eZ.jsx)("div", {
          ref: sZ,
          className: pZ()("AchievementSetPicker", {
            FadeBefore: yZ,
            FadeAfter: rZ
          }),
          children: fZ.map((ZZ => (0, eZ.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: vZ.bb,
            onClick: () => {
              QZ(ZZ.value)
            },
            children: [(0, eZ.jsx)(Zf.d, {
              icon: ZZ.icon
            }), ZZ.label]
          }, ZZ.value)))
        }), rZ && (0, eZ.jsx)(Qf, {
          direction: 1,
          onClick: NZ
        })]
      })
    }

    function Qf(ZZ) {
      let {
        direction: fZ,
        onClick: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, NZ.J)();
      return (0, eZ.jsx)("button", {
        type: "button",
        className: pZ()("AchievementSetPickerArrow", fZ < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": aZ(fZ < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ZZ => {
          QZ(fZ, ZZ.currentTarget)
        },
        children: (0, eZ.jsx)(qZ.d, {
          name: fZ < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var af = QZ(45099);
    const sf = "Held";

    function Gf(ZZ) {
      return ZZ.classList.contains(sf)
    }

    function pf(ZZ) {
      ZZ.classList.remove(sf), ZZ.style.flexBasis = ""
    }

    function yf(ZZ, fZ, QZ) {
      const aZ = function(ZZ, fZ, QZ) {
        const aZ = ZZ.scrollHeight - fZ.offsetHeight - QZ;
        return ZZ.scrollTop + ZZ.clientHeight - aZ
      }(ZZ, fZ, QZ);
      return aZ <= 0 ? null : Math.max(0, Math.ceil(aZ - QZ))
    }

    function rf(ZZ, fZ) {
      null !== fZ ? (ZZ.classList.add(sf), ZZ.style.flexBasis = `${fZ}px`) : pf(ZZ)
    }

    function Nf(ZZ, fZ, QZ) {
      if (!Gf(fZ)) return;
      const aZ = yf(ZZ, fZ, QZ);
      (null === aZ || aZ < fZ.offsetHeight) && rf(fZ, aZ)
    }

    function gf(ZZ, fZ, QZ) {
      const sZ = (0, aZ.useRef)(null),
        GZ = (0, aZ.useCallback)((() => parseFloat(getComputedStyle(fZ.current).rowGap) || 0), [fZ]),
        pZ = (0, aZ.useCallback)((() => {
          var fZ, QZ, aZ;
          fZ = ZZ.current, QZ = sZ.current, aZ = GZ(), QZ.offsetHeight > 0 && rf(QZ, yf(fZ, QZ, aZ))
        }), [ZZ, GZ]),
        yZ = (0, aZ.useCallback)((() => {
          pf(sZ.current)
        }), []),
        rZ = (0, aZ.useCallback)((() => {
          Gf(sZ.current) && Nf(ZZ.current, sZ.current, GZ())
        }), [ZZ, GZ]);
      return (0, aZ.useEffect)((() => {
        const aZ = ZZ.current,
          pZ = fZ.current;
        if (null === aZ || null === pZ) return;
        let yZ = 0;
        const rZ = new ResizeObserver((() => {
          cancelAnimationFrame(yZ), yZ = requestAnimationFrame((() => {
            const ZZ = sZ.current;
            null !== ZZ && Gf(ZZ) && (window.matchMedia(QZ).matches ? Nf(aZ, ZZ, GZ()) : pf(ZZ))
          }))
        }));
        return rZ.observe(aZ), rZ.observe(pZ), () => {
          rZ.disconnect(), cancelAnimationFrame(yZ)
        }
      }), [ZZ, fZ, QZ, GZ]), {
        spaceRef: sZ,
        closing: pZ,
        release: yZ,
        onShelvesScroll: rZ
      }
    }

    function If(ZZ, fZ, QZ) {
      const aZ = [...ZZ];
      return QZ < aZ.length ? [aZ[fZ], aZ[QZ]] = [aZ[QZ], aZ[fZ]] : aZ.push(...aZ.splice(fZ, 1)), aZ
    }

    function Cf(ZZ, fZ, QZ) {
      let aZ;
      if ("shelf" === fZ.from) {
        if (null === fZ.badge.face.unlockedAt || "off" === QZ) return null;
        aZ = function(ZZ, fZ, QZ) {
          const aZ = ZZ.findIndex((ZZ => (0, KZ.d)(fZ, ZZ))),
            sZ = [...ZZ];
          return -1 !== aZ ? (sZ[aZ] = fZ.face.key, If(sZ, aZ, QZ)) : (QZ < sZ.length ? sZ[QZ] = fZ.face.key : sZ.push(fZ.face.key), sZ)
        }(ZZ, fZ.badge, QZ)
      } else {
        if (fZ.index < 0 || fZ.index >= ZZ.length) return null;
        const {
          index: sZ
        } = fZ;
        aZ = "off" === QZ ? ZZ.filter(((ZZ, fZ) => fZ !== sZ)) : If(ZZ, sZ, QZ)
      }
      return aZ.length === ZZ.length && aZ.every(((fZ, QZ) => fZ === ZZ[QZ])) || aZ.length > rZ.c ? null : aZ
    }
    const Kf = 400,
      vf = 8,
      uf = 24,
      qf = 48,
      zf = .84,
      hf = 50,
      of = "data-achievement-drop",
      nf = {
        phase: "idle"
      },
      Jf = {
        type: "none"
      };

    function bf(ZZ, fZ) {
      return {
        state: ZZ,
        effect: fZ
      }
    }

    function Af(ZZ) {
      return bf(nf, "dragging" === ZZ.phase ? {
        type: "cancel"
      } : "pending" === ZZ.phase ? {
        type: "release"
      } : Jf)
    }

    function Wf(ZZ, fZ, QZ) {
      return Math.hypot(fZ - ZZ.startX, QZ - ZZ.startY) > vf
    }

    function Sf(ZZ) {
      return String(ZZ)
    }
    var Lf = QZ(13541);
    const ef = 600,
      Mf = 150;

    function Xf(ZZ, fZ) {
      var QZ, aZ, sZ;
      return "off" === (sZ = null === (QZ = document.elementFromPoint(ZZ, fZ)) || void 0 === QZ || null === (aZ = QZ.closest(`[${of}]`)) || void 0 === aZ ? void 0 : aZ.getAttribute(of)) || "row" === sZ ? sZ : null !== sZ && void 0 !== sZ && /^\d+$/.test(sZ) ? Number(sZ) : null
    }

    function df(ZZ) {
      const fZ = new AbortController;
      window.addEventListener("click", (QZ => {
        QZ.target instanceof Node && ZZ.contains(QZ.target) && (QZ.preventDefault(), QZ.stopPropagation()), fZ.abort()
      }), {
        capture: !0,
        signal: fZ.signal
      }), setTimeout((() => {
        fZ.abort()
      }), ef)
    }

    function Ef(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      let yZ, rZ = nf,
        NZ = 0,
        gZ = 0,
        IZ = null,
        CZ = {
          x: ZZ.clientX,
          y: ZZ.clientY
        },
        KZ = !1,
        vZ = !1;
      const uZ = new AbortController,
        qZ = ZZ.target instanceof Node && ZZ.target !== fZ ? ZZ.target : null;
      null === qZ || void 0 === qZ || qZ.addEventListener("touchmove", sZ, {
        passive: !1,
        signal: uZ.signal
      });
      const zZ = () => {
          if (null === IZ) return null;
          const ZZ = (fZ = CZ.x, QZ = CZ.y, aZ = IZ.height, {
            x: fZ,
            y: QZ - uf - aZ / 2
          });
          var fZ, QZ, aZ;
          IZ.moveTo(ZZ.x, ZZ.y);
          const sZ = Xf(ZZ.x, ZZ.y);
          return vZ = "number" === typeof sZ || "row" === sZ, "row" === sZ ? null : sZ
        },
        hZ = (ZZ, fZ) => {
          CZ = {
            x: ZZ,
            y: fZ
          }, GZ().over(QZ, zZ())
        },
        oZ = ZZ => {
          const fZ = ZZ - gZ;
          if (gZ = ZZ, NZ = requestAnimationFrame(oZ), null === aZ || !KZ || vZ) return;
          const QZ = aZ.getBoundingClientRect(),
            sZ = aZ.scrollTop;
          aZ.scrollTop += function(ZZ, fZ, QZ, aZ) {
            const sZ = Math.min(qf, (QZ - fZ) / 3);
            if (sZ <= 0) return 0;
            const GZ = ZZ < fZ + sZ ? -(fZ + sZ - ZZ) : ZZ > QZ - sZ ? ZZ - (QZ - sZ) : 0;
            if (0 === GZ) return 0;
            const pZ = Math.ceil(zf * Math.min(aZ, hf) * Math.min(1, Math.abs(GZ) / sZ));
            return Math.sign(GZ) * pZ
          }(CZ.y, QZ.top, QZ.bottom, fZ), aZ.scrollTop !== sZ && hZ(CZ.x, CZ.y)
        },
        nZ = ZZ => {
          var QZ;
          clearTimeout(yZ), cancelAnimationFrame(NZ), uZ.abort(), null === (QZ = IZ) || void 0 === QZ || QZ.remove(), IZ = null, ZZ && df(fZ), pZ()
        },
        JZ = ZZ => {
          switch (ZZ.type) {
            case "none":
              return;
            case "wait":
              return void(yZ = setTimeout((() => {
                cZ({
                  type: "hold"
                })
              }), Kf));
            case "release":
              return void nZ(!1);
            case "pickUp":
              return Lf.f.play("badgePickedUp"), IZ = function(ZZ) {
                var fZ, QZ;
                const aZ = null !== (fZ = ZZ.querySelector(".AchievementIcon")) && void 0 !== fZ ? fZ : ZZ,
                  sZ = document.createElement("div");
                sZ.className = "AchievementShowcaseTouchDragBadge", sZ.style.fontSize = getComputedStyle(ZZ).fontSize, sZ.append(aZ.cloneNode(!0)), (null !== (QZ = ZZ.closest(".AchievementCabinetView")) && void 0 !== QZ ? QZ : document.body).append(sZ);
                const GZ = sZ.getBoundingClientRect();
                return {
                  height: GZ.height,
                  moveTo: (ZZ, fZ) => {
                    sZ.style.transform = `translate(${ZZ-GZ.left-GZ.width/2}px, ${fZ-GZ.top-GZ.height/2}px)`
                  },
                  remove: () => {
                    sZ.remove()
                  }
                }
              }(fZ), GZ().pickUp(QZ), hZ(ZZ.x, ZZ.y), void(NZ = requestAnimationFrame((ZZ => {
                gZ = ZZ, oZ(ZZ)
              })));
            case "drag":
              return KZ = ZZ.moved, void hZ(ZZ.x, ZZ.y);
            case "drop": {
              CZ = {
                x: ZZ.x,
                y: ZZ.y
              };
              const fZ = zZ();
              return nZ(!0), void GZ().drop(QZ, fZ)
            }
            case "cancel":
              return nZ(!0), void GZ().cancel();
            case "tap":
              return nZ(!1), GZ().cancel(), fZ.click(), void df(fZ)
          }
        },
        cZ = ZZ => {
          const fZ = function(ZZ, fZ) {
            switch (fZ.type) {
              case "press": {
                if ("idle" !== ZZ.phase) return bf(ZZ, Jf);
                const {
                  pointerId: QZ,
                  x: aZ,
                  y: sZ
                } = fZ;
                return bf({
                  phase: "pending",
                  pointerId: QZ,
                  startX: aZ,
                  startY: sZ,
                  x: aZ,
                  y: sZ
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === ZZ.phase || fZ.pointerId === ZZ.pointerId ? bf(ZZ, Jf) : Af(ZZ);
              case "move": {
                if ("idle" === ZZ.phase || fZ.pointerId !== ZZ.pointerId) return bf(ZZ, Jf);
                const {
                  x: QZ,
                  y: aZ
                } = fZ;
                if ("pending" === ZZ.phase) return Wf(ZZ, QZ, aZ) ? Af(ZZ) : bf({
                  ...ZZ,
                  x: QZ,
                  y: aZ
                }, Jf);
                const sZ = ZZ.moved || Wf(ZZ, QZ, aZ);
                return bf({
                  ...ZZ,
                  moved: sZ
                }, {
                  type: "drag",
                  x: QZ,
                  y: aZ,
                  moved: sZ
                })
              }
              case "hold":
                return "pending" !== ZZ.phase ? bf(ZZ, Jf) : bf({
                  phase: "dragging",
                  pointerId: ZZ.pointerId,
                  startX: ZZ.startX,
                  startY: ZZ.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: ZZ.x,
                  y: ZZ.y
                });
              case "up":
                return "idle" === ZZ.phase || fZ.pointerId !== ZZ.pointerId ? bf(ZZ, Jf) : "pending" === ZZ.phase ? bf(nf, {
                  type: "release"
                }) : bf(nf, ZZ.moved || Wf(ZZ, fZ.x, fZ.y) ? {
                  type: "drop",
                  x: fZ.x,
                  y: fZ.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === ZZ.phase || void 0 !== fZ.pointerId && fZ.pointerId !== ZZ.pointerId ? bf(ZZ, Jf) : Af(ZZ)
            }
          }(rZ, ZZ);
          rZ = fZ.state, JZ(fZ.effect)
        },
        {
          signal: bZ
        } = uZ;
      return window.addEventListener("pointerdown", (ZZ => {
        cZ({
          type: "pointerDown",
          pointerId: ZZ.pointerId
        })
      }), {
        capture: !0,
        signal: bZ
      }), window.addEventListener("pointermove", (ZZ => {
        cZ({
          type: "move",
          pointerId: ZZ.pointerId,
          x: ZZ.clientX,
          y: ZZ.clientY
        })
      }), {
        signal: bZ
      }), window.addEventListener("pointerup", (ZZ => {
        cZ({
          type: "up",
          pointerId: ZZ.pointerId,
          x: ZZ.clientX,
          y: ZZ.clientY
        })
      }), {
        signal: bZ
      }), window.addEventListener("pointercancel", (ZZ => {
        cZ({
          type: "cancel",
          pointerId: ZZ.pointerId
        })
      }), {
        signal: bZ
      }), window.addEventListener("contextmenu", (ZZ => {
        ZZ.preventDefault()
      }), {
        capture: !0,
        signal: bZ
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && cZ({
          type: "cancel"
        })
      }), {
        signal: bZ
      }), window.addEventListener("blur", (() => {
        cZ({
          type: "cancel"
        })
      }), {
        signal: bZ
      }), cZ({
        type: "press",
        pointerId: ZZ.pointerId,
        x: ZZ.clientX,
        y: ZZ.clientY
      }), {
        dispatch: cZ,
        dragging: () => "dragging" === rZ.phase
      }
    }

    function tf(ZZ, fZ, QZ) {
      const [sZ, GZ] = (0, aZ.useState)(null), [pZ, yZ] = (0, aZ.useState)(null), [rZ, NZ] = (0, aZ.useState)((() => window.matchMedia("(pointer: fine)").matches)), gZ = (0, aZ.useRef)(void 0), IZ = (0, aZ.useCallback)((() => {
        clearTimeout(gZ.current), GZ(null), yZ(null)
      }), []), CZ = function(ZZ, fZ) {
        const QZ = (0, aZ.useRef)(fZ);
        QZ.current = fZ;
        const sZ = (0, aZ.useRef)(null),
          GZ = (0, aZ.useCallback)((() => {
            var ZZ;
            null === (ZZ = sZ.current) || void 0 === ZZ || ZZ.dispatch({
              type: "cancel"
            })
          }), []);
        (0, aZ.useEffect)((() => GZ), [GZ]);
        const pZ = (0, aZ.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, aZ.useEffect)((() => {
          const fZ = ZZ.current;
          if (null === fZ) return;
          const QZ = new AbortController,
            {
              signal: aZ
            } = QZ;
          return fZ.addEventListener("scroll", (() => {
            pZ.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: aZ
          }), fZ.addEventListener("pointercancel", (() => {
            pZ.current.swiped = !0
          }), {
            signal: aZ
          }), window.addEventListener("pointerup", (() => {
            pZ.current.swiped = !1
          }), {
            signal: aZ
          }), () => {
            QZ.abort()
          }
        }), [ZZ]);
        const yZ = (0, aZ.useCallback)((ZZ => {
            var fZ;
            null !== (fZ = sZ.current) && void 0 !== fZ && fZ.dragging() && ZZ.cancelable && ZZ.preventDefault()
          }), []),
          rZ = (0, aZ.useCallback)((ZZ => {
            null === ZZ || void 0 === ZZ || ZZ.addEventListener("touchmove", yZ, {
              passive: !1
            })
          }), [yZ]);
        return {
          press: (0, aZ.useCallback)(((fZ, aZ, GZ) => {
            if (!fZ.isPrimary || null !== sZ.current) return;
            if (pZ.current.swiped && performance.now() - pZ.current.lastScrollAt < Mf) return;
            const rZ = Ef(fZ, aZ, GZ, ZZ.current, yZ, (() => QZ.current), (() => {
              sZ.current === rZ && (sZ.current = null)
            }));
            sZ.current = rZ
          }), [ZZ, yZ]),
          cancel: GZ,
          scrollBlocker: rZ
        }
      }(QZ, {
        pickUp: GZ,
        over: (fZ, QZ) => {
          yZ(null !== QZ && null !== Cf(ZZ, fZ, QZ) ? QZ : null)
        },
        drop: (QZ, aZ) => {
          const sZ = null === aZ ? null : Cf(ZZ, QZ, aZ);
          IZ(), null !== sZ && (null === fZ || void 0 === fZ || fZ(sZ))
        },
        cancel: IZ
      }), KZ = ZZ.join("\n"), {
        cancel: vZ
      } = CZ;
      (0, aZ.useEffect)((() => {
        vZ(), clearTimeout(gZ.current), GZ(null), yZ(null)
      }), [KZ, vZ]);
      const uZ = fZ => null === sZ ? null : Cf(ZZ, sZ, fZ),
        qZ = ZZ => ({
          [of]: Sf(ZZ),
          onDragOver: fZ => {
            fZ.currentTarget.contains(fZ.target) && (fZ.stopPropagation(), null !== uZ(ZZ) ? (fZ.preventDefault(), fZ.dataTransfer.dropEffect = "move", yZ(ZZ)) : yZ(null))
          },
          onDragLeave: fZ => {
            (function(ZZ) {
              const {
                relatedTarget: fZ,
                currentTarget: QZ,
                clientX: aZ,
                clientY: sZ
              } = ZZ;
              if (fZ instanceof Node) return !QZ.contains(fZ);
              const GZ = QZ.getBoundingClientRect();
              return aZ < GZ.left || aZ >= GZ.right || sZ < GZ.top || sZ >= GZ.bottom
            })(fZ) && yZ((fZ => fZ === ZZ ? null : fZ))
          },
          onDrop: QZ => {
            QZ.preventDefault(), QZ.stopPropagation();
            const aZ = uZ(ZZ);
            IZ(), null !== aZ && (null === fZ || void 0 === fZ || fZ(aZ))
          }
        }),
        {
          press: zZ,
          scrollBlocker: hZ
        } = CZ,
        oZ = (0, aZ.useCallback)((ZZ => ({
          ref: hZ,
          draggable: rZ,
          onPointerDown: fZ => {
            NZ("mouse" === fZ.pointerType), "mouse" !== fZ.pointerType && zZ(fZ.nativeEvent, fZ.currentTarget, ZZ)
          },
          onDragStart: fZ => {
            ! function(ZZ) {
              ZZ.dataTransfer.effectAllowed = "move", ZZ.dataTransfer.setData("text/plain", "")
            }(fZ), clearTimeout(gZ.current), gZ.current = setTimeout((() => {
              GZ(ZZ)
            }))
          },
          onDragEnd: IZ
        })), [hZ, rZ, zZ, IZ]),
        nZ = (0, aZ.useMemo)((() => {
          const ZZ = new WeakMap;
          return fZ => {
            let QZ = ZZ.get(fZ);
            return void 0 === QZ && (QZ = oZ({
              from: "shelf",
              badge: fZ
            }), ZZ.set(fZ, QZ)), QZ
          }
        }), [oZ]);
      return {
        shelfBadge: ZZ => null !== fZ && null !== ZZ.face.unlockedAt ? nZ(ZZ) : void 0,
        slot: (ZZ, QZ) => ({
          props: null === fZ ? {} : {
            ...QZ ? oZ({
              from: "showcase",
              index: ZZ
            }) : {},
            ...qZ(ZZ)
          },
          dragged: "showcase" === (null === sZ || void 0 === sZ ? void 0 : sZ.from) && sZ.index === ZZ,
          target: null !== uZ(ZZ),
          over: pZ === ZZ
        }),
        row: () => null === fZ ? {} : {
          [of]: Sf("row"),
          onDragOver: ZZ => {
            ZZ.stopPropagation(), yZ(null)
          },
          onDrop: ZZ => {
            ZZ.stopPropagation()
          }
        },
        off: () => null === fZ ? {} : qZ("off")
      }
    }
    const Hf = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      Pf = .6,
      Uf = 120,
      kf = "creatorGames";

    function Vf(ZZ, fZ) {
      return fZ.offsetHeight + (parseFloat(getComputedStyle(ZZ).rowGap) || 0)
    }

    function Df(ZZ) {
      let {
        snapshot: fZ,
        context: QZ,
        openOnKey: GZ = null,
        tabsInMenuBar: vZ
      } = ZZ;
      const {
        t: uZ
      } = (0, NZ.J)(), [qZ, zZ] = (0, aZ.useState)(null), hZ = (0, aZ.useRef)(null), oZ = (0, aZ.useRef)(null), nZ = (0, aZ.useRef)(null), JZ = (0, aZ.useRef)(null), cZ = (0, aZ.useRef)(null), bZ = (0, aZ.useRef)(null), AZ = (0, iZ.r)(fZ.shown.sets), WZ = (0, aZ.useMemo)((() => (0, KZ.p)(fZ, AZ)), [fZ, AZ]), SZ = WZ.map((ZZ => ZZ.scope)).join(), LZ = void 0 === fZ.otherPlayer || null !== QZ.saveShowcase, MZ = function(ZZ, fZ) {
        const [QZ, sZ] = (0, aZ.useState)(null), GZ = fZ && !1 !== QZ, {
          cabinet: pZ,
          column: yZ,
          showcase: rZ,
          shelves: NZ
        } = ZZ;
        (0, aZ.useLayoutEffect)((() => {
          const ZZ = pZ.current,
            fZ = yZ.current,
            QZ = rZ.current;
          if (null === ZZ || null === fZ || null === QZ) return;
          const aZ = () => {
            const aZ = window.matchMedia(Hf).matches ? ZZ.clientHeight * Pf : 0;
            sZ(fZ.clientHeight - aZ - Vf(fZ, QZ) >= Uf)
          };
          aZ();
          const GZ = new ResizeObserver(aZ);
          return GZ.observe(fZ), GZ.observe(QZ), () => {
            GZ.disconnect()
          }
        }), [pZ, yZ, rZ, GZ]);
        const gZ = (0, aZ.useRef)(null);
        return (0, aZ.useLayoutEffect)((() => {
          if (null === QZ) return;
          const ZZ = gZ.current;
          if (gZ.current = GZ, !1 !== ZZ || !GZ) return;
          const fZ = yZ.current,
            aZ = rZ.current,
            sZ = NZ.current,
            pZ = null === sZ || void 0 === sZ ? void 0 : sZ.querySelector(".AchievementCabinetBadge.Picked");
          if (fZ && aZ && sZ && pZ) {
            const ZZ = pZ.getBoundingClientRect(),
              QZ = sZ.getBoundingClientRect().top - ZZ.top;
            QZ > 0 && QZ < Vf(fZ, aZ) + ZZ.height && (sZ.scrollTop -= QZ)
          }
        }), [yZ, rZ, NZ, GZ, QZ]), GZ
      }({
        cabinet: cZ,
        column: nZ,
        showcase: JZ,
        shelves: hZ
      }, LZ && fZ.showcase.length > 0), XZ = (0, aZ.useMemo)((() => (0, iZ.g)(fZ, AZ)), [fZ, AZ]), {
        after: dZ
      } = (0, IZ.k)(hZ, "y", `${SZ}|${MZ}|${XZ.length>0}`), {
        saveShowcase: EZ
      } = QZ, PZ = (0, HZ.f)(), UZ = tf(fZ.showcase, EZ && !PZ ? ZZ => {
        EZ(ZZ).catch((ZZ => {
          console.warn("Couldn't save the achievement showcase", ZZ)
        }))
      } : null, hZ), VZ = (0, aZ.useMemo)((() => WZ.map((ZZ => ({
        set: ZZ,
        badges: (0, KZ.v)(fZ, ZZ, AZ),
        summary: (0, xZ.z)(fZ, ZZ, AZ),
        retiresAtMs: (0, iZ.o)(ZZ)
      })))), [fZ, WZ, AZ]), YZ = (0, aZ.useMemo)((() => [...VZ, ...XZ].flatMap((ZZ => ZZ.badges))), [VZ, XZ]), [OZ] = (0, aZ.useState)((() => null !== GZ && (0, KZ.h)(YZ, GZ) ? GZ : null)), [FZ, TZ] = (0, aZ.useState)((() => {
        const ZZ = null === OZ ? null : (0, KZ.h)(YZ, OZ);
        return null === OZ || null === ZZ || ZZ.face.key === OZ ? null : {
          badgeKey: ZZ.key,
          tierKey: OZ
        }
      })), [RZ, mZ] = (0, aZ.useState)(null !== OZ), [lZ, Zf] = (0, aZ.useState)((() => ({
        withRecord: fZ.hasRecord,
        key: null !== OZ && void 0 !== OZ ? OZ : (0, KZ.s)(fZ, VZ[0].badges)
      })));
      !lZ.withRecord && fZ.hasRecord && Zf({
        withRecord: !0,
        key: null !== OZ && void 0 !== OZ ? OZ : (0, KZ.s)(fZ, VZ[0].badges)
      }), (0, aZ.useEffect)((() => {
        if (null === OZ) return;
        const ZZ = requestAnimationFrame((() => {
          var ZZ;
          const fZ = null === (ZZ = hZ.current) || void 0 === ZZ ? void 0 : ZZ.querySelector(".AchievementCabinetBadge.Picked");
          null === fZ || void 0 === fZ || fZ.scrollIntoView({
            block: window.matchMedia(Hf).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ZZ)
        }
      }), []);
      const Qf = gf(hZ, oZ, Hf),
        sf = Qf.release,
        Gf = null !== qZ && void 0 !== qZ ? qZ : lZ.key,
        pf = null === Gf ? null : (0, KZ.h)(YZ, Gf),
        yf = (0, aZ.useCallback)(((ZZ, fZ) => {
          sf(), zZ(ZZ), TZ(null), mZ(!0), null !== fZ && window.matchMedia(Hf).matches && requestAnimationFrame((() => {
            fZ.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [sf]),
        rf = VZ.map((ZZ => {
          let {
            set: fZ,
            summary: QZ
          } = ZZ;
          return {
            value: fZ.scope,
            icon: QZ.mastered ? "crown" : fZ.scope === yZ.pb ? "user" : "gamepad",
            label: (0, kZ.z)(uZ, fZ.scope)
          }
        }));
      (0, af.g)(fZ).length > 0 && rf.push({
        value: kf,
        icon: "hammer",
        label: uZ("achievements:creatorGames")
      });
      const Nf = (0, CZ.e)({
          pages: rf.map((ZZ => ZZ.value)),
          bodyRef: hZ,
          innerRef: oZ,
          tabsRef: bZ,
          mountedCount: rf.length,
          lastMounted: null
        }),
        If = ZZ => {
          if (ZZ !== kf) {
            var fZ, QZ;
            const aZ = VZ.find((fZ => fZ.set.scope === ZZ)).badges,
              sZ = null !== (fZ = (0, KZ.q)(aZ)) && void 0 !== fZ ? fZ : null === (QZ = aZ[0]) || void 0 === QZ ? void 0 : QZ.key;
            sZ && (zZ(sZ), TZ(null))
          }
          sf(), (0, sZ.flushSync)((() => {
            mZ(!1)
          })), Nf.jumpTo(ZZ)
        },
        Cf = LZ && (0, eZ.jsxs)("div", {
          ...UZ.row(),
          ref: JZ,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: rZ.c
          }, ((ZZ, QZ) => {
            const aZ = QZ < fZ.showcase.length ? (0, xZ.h)(fZ, fZ.showcase[QZ]) : null,
              sZ = UZ.slot(QZ, null !== aZ),
              GZ = {
                ...sZ.props,
                className: pZ()("AchievementCabinetShowcaseSlot", {
                  Dragged: sZ.dragged,
                  DropTarget: sZ.target,
                  DropOver: sZ.over
                })
              };
            return aZ ? (0, eZ.jsx)("button", {
              ...GZ,
              type: "button",
              onClick: ZZ => {
                yf(aZ.key, MZ ? null : ZZ.currentTarget)
              },
              children: (0, eZ.jsx)(tZ.d, {
                scope: aZ.scope,
                id: aZ.id,
                locked: !1
              })
            }, QZ) : (0, eZ.jsx)("span", {
              ...GZ
            }, QZ)
          })), (0, eZ.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: uZ("achievements:showcaseLabel")
          })]
        });
      return (0, eZ.jsxs)("div", {
        ref: cZ,
        className: pZ()("AchievementCabinetView", {
          SheetOpen: RZ && null !== pf
        }),
        children: [!vZ && (0, eZ.jsx)(ff, {
          tabs: rf,
          onPick: If
        }), (0, eZ.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, eZ.jsxs)("div", {
            ...UZ.off(),
            ref: nZ,
            className: "AchievementCabinetShelvesColumn",
            children: [MZ && Cf, (0, eZ.jsx)("div", {
              ...Nf.scrollerProps,
              onScroll: () => {
                Qf.onShelvesScroll(), Nf.scrollerProps.onScroll()
              },
              ref: hZ,
              className: pZ()("AchievementCabinetShelves", {
                MoreBelow: dZ
              }),
              children: (0, eZ.jsxs)("div", {
                ref: oZ,
                className: "AchievementCabinetShelvesInner",
                children: [vZ && (0, eZ.jsx)(gZ.d, {
                  tabs: rf,
                  value: Nf.lit,
                  ariaLabel: uZ("achievements:tab"),
                  reselectable: !0,
                  onChange: If,
                  rowRef: bZ
                }), !MZ && Cf, VZ.map((ZZ => {
                  let {
                    set: aZ,
                    badges: sZ,
                    summary: GZ,
                    retiresAtMs: pZ
                  } = ZZ;
                  return (0, eZ.jsx)(wZ, {
                    snapshot: fZ,
                    set: aZ,
                    badges: sZ,
                    summary: GZ,
                    retiresAtMs: pZ,
                    nowMs: AZ,
                    rarities: QZ.rarities,
                    picked: pf,
                    onPick: yf,
                    dragProps: UZ.shelfBadge,
                    sectionRef: Nf.sectionRef(aZ.scope)
                  }, aZ.scope)
                })), XZ.length > 0 && (0, eZ.jsx)(jZ, {
                  groups: XZ,
                  rarities: QZ.rarities,
                  picked: pf,
                  onPick: yf,
                  dragProps: UZ.shelfBadge
                }), (0, eZ.jsx)("div", {
                  ref: Nf.sectionRef(kf),
                  children: (0, eZ.jsx)(BZ.e, {
                    snapshot: fZ
                  })
                }), (0, eZ.jsx)("div", {
                  ref: Qf.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), pf && (0, eZ.jsx)(DZ, {
            badge: pf,
            snapshot: fZ,
            context: QZ,
            shownKey: (null === FZ || void 0 === FZ ? void 0 : FZ.badgeKey) === pf.key ? FZ.tierKey : null,
            onShowTier: ZZ => {
              TZ({
                badgeKey: pf.key,
                tierKey: ZZ
              })
            },
            onClose: () => {
              Qf.closing(), mZ(!1)
            },
            nowMs: AZ
          }, pf.key)]
        })]
      })
    }
  },
  45078: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      f: () => gZ,
      i: () => NZ
    });
    var aZ = QZ(74),
      sZ = QZ(1509),
      GZ = QZ(1909),
      pZ = QZ(45008),
      yZ = QZ(42598),
      rZ = QZ(1395);

    function NZ(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(null), [sZ, GZ] = (0, aZ.useState)(null);
      return {
        claiming: fZ === ZZ,
        failed: sZ === ZZ,
        send: fZ => {
          QZ(ZZ), GZ(null), fZ().catch((fZ => {
            console.warn("Couldn't claim achievements", fZ), GZ(ZZ)
          })).finally((() => {
            QZ((fZ => fZ === ZZ ? null : fZ))
          }))
        }
      }
    }

    function gZ(ZZ) {
      let {
        badge: fZ,
        claims: QZ,
        className: aZ,
        failedClassName: gZ
      } = ZZ;
      const {
        t: IZ,
        selectedLanguage: CZ
      } = (0, sZ.J)(), KZ = NZ(fZ.key), vZ = (0, pZ.l)(fZ);
      return vZ ? vZ.here ? (0, rZ.jsxs)(rZ.Fragment, {
        children: [(0, rZ.jsx)(GZ.k, {
          className: aZ,
          disabled: KZ.claiming,
          onClick: () => {
            KZ.send((() => QZ.claim(vZ.keys)))
          },
          children: [IZ("achievements:claim"), ...(0, yZ.J)(IZ, CZ.code, vZ.xp, vZ.rewards)].join(" \xb7 ")
        }), KZ.failed && (0, rZ.jsx)("span", {
          className: gZ,
          children: IZ("achievements:claimFailed")
        })]
      }) : (0, rZ.jsx)(GZ.k, {
        className: aZ,
        disabled: !0,
        children: IZ("achievements:claimIn", {
          game: (0, yZ.z)(IZ, fZ.face.scope)
        })
      }) : null
    }

    function IZ(ZZ) {
      let {
        snapshot: fZ,
        claims: QZ,
        className: aZ,
        failedClassName: pZ
      } = ZZ;
      const {
        t: yZ,
        selectedLanguage: gZ
      } = (0, sZ.J)(), IZ = NZ("all"), CZ = fZ.claimable.length;
      return 0 === CZ ? null : (0, rZ.jsxs)(rZ.Fragment, {
        children: [(0, rZ.jsx)(GZ.k, {
          className: aZ,
          disabled: IZ.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(CZ)
          },
          onClick: () => {
            IZ.send(QZ.claimAll)
          },
          children: yZ("achievements:claimAll", {
            count: CZ.toLocaleString(gZ.code)
          })
        }), IZ.failed && (0, rZ.jsx)("span", {
          className: pZ,
          children: yZ("achievements:claimFailed")
        })]
      })
    }
  },
  45096: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => uZ,
      g: () => KZ
    });
    QZ(44987);
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(1581),
      rZ = QZ(42560),
      NZ = QZ(44979),
      gZ = QZ(42598),
      IZ = QZ(45099),
      CZ = QZ(1395);

    function KZ() {
      const {
        t: ZZ
      } = (0, pZ.J)();
      return (0, CZ.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ZZ("achievements:unverifiedHint"),
        children: ZZ("achievements:unverified")
      })
    }

    function vZ(ZZ) {
      let {
        snapshot: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: aZ
      } = (0, pZ.J)(), sZ = aZ.code, yZ = (0, IZ.g)(fZ);
      return (0, CZ.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, CZ.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === yZ.length ? QZ("achievements:creatorGamesEmpty") : QZ((0, gZ.V)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), yZ.map((ZZ => (0, CZ.jsxs)("section", {
          className: GZ()("AchievementCreatorGame", {
            Current: ZZ.current
          }),
          children: [(0, CZ.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, CZ.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ZZ.name
            }), (0, CZ.jsx)(KZ, {}), (0, CZ.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ZZ.total ? QZ("achievements:creatorUnlockedCount", {
                count: ZZ.unlocked.toLocaleString(sZ)
              }) : QZ("achievements:unlockedCount", {
                unlocked: ZZ.unlocked.toLocaleString(sZ),
                total: ZZ.total.toLocaleString(sZ)
              })
            })]
          }), ZZ.achievements.map((ZZ => (0, CZ.jsx)(qZ, {
            view: ZZ
          }, ZZ.key)))]
        }, ZZ.scope)))]
      })
    }
    const uZ = (0, aZ.memo)((function(ZZ) {
      let {
        snapshot: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, pZ.J)();
      return 0 === (0, IZ.g)(fZ).length ? null : (0, CZ.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, CZ.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: QZ("achievements:creatorGames")
        }), (0, CZ.jsx)(vZ, {
          snapshot: fZ
        })]
      })
    }));

    function qZ(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const {
        t: QZ,
        selectedLanguage: aZ
      } = (0, pZ.J)(), sZ = null === fZ.unlockedAt;
      return (0, CZ.jsxs)(yZ.d, {
        level: 2,
        surface: sZ ? "panel" : "card",
        className: GZ()("AchievementRow", {
          Locked: sZ
        }),
        children: [(0, CZ.jsx)(rZ.d, {
          className: "AchievementRowIcon",
          scope: fZ.scope,
          id: fZ.id,
          locked: sZ
        }), (0, CZ.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, CZ.jsx)("span", {
            className: "AchievementRowTitle",
            children: fZ.title
          }), (0, CZ.jsx)("span", {
            className: "AchievementRowDescription",
            children: fZ.description
          }), (0, CZ.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [fZ.progress && (0, CZ.jsx)(NZ.c, {
              value: fZ.progress.value,
              target: fZ.progress.target
            }), null !== fZ.unlockedAt && (0, CZ.jsx)("span", {
              children: QZ("achievements:unlockedOn", {
                date: (0, gZ.c)(aZ.code, fZ.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45036: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => gZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(42144),
      pZ = QZ(1509),
      yZ = QZ(1829),
      rZ = QZ(42598),
      NZ = QZ(1395);

    function gZ(ZZ) {
      let {
        level: fZ,
        totalXp: QZ,
        wide: aZ = !1
      } = ZZ;
      const {
        t: gZ,
        selectedLanguage: IZ
      } = (0, pZ.J)();
      if (!GZ.c) return null;
      const CZ = IZ.code,
        KZ = (0, rZ.R)(gZ, CZ, fZ);
      let vZ;
      return aZ ? vZ = KZ : void 0 !== QZ && (vZ = gZ("achievements:xp", {
        xp: QZ.toLocaleString(CZ)
      })), (0, NZ.jsxs)("div", {
        className: sZ()("AchievementLevelChip", {
          Wide: aZ
        }),
        title: KZ,
        children: [(0, NZ.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, GZ.i)(fZ.level)
          },
          children: [(0, NZ.jsx)(yZ.d, {
            name: "trophy"
          }), gZ("achievements:accountLevel", {
            level: fZ.level.toLocaleString(CZ)
          })]
        }), (aZ || void 0 !== vZ) && (0, NZ.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [aZ && (0, NZ.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, NZ.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * fZ.xpIntoLevel / fZ.xpForNextLevel + "%"
              }
            })
          }), void 0 !== vZ && (0, NZ.jsx)("span", {
            className: "AchievementLevelChipText",
            children: vZ
          })]
        })]
      })
    }
  },
  45038: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ
    });
    const aZ = 64;
    var sZ = QZ(1957),
      GZ = QZ(1428),
      pZ = QZ(5055),
      yZ = QZ(42612);
    async function rZ(ZZ) {
      const fZ = await GZ.userContextManager.getCurrentUserContext(),
        QZ = [];
      try {
        for (let GZ = 0; GZ < ZZ.length; GZ += aZ) {
          const yZ = {
              achKeys: ZZ.slice(GZ, GZ + aZ)
            },
            rZ = await sZ.c.makeSocialApiRequest("/social/claim-achievements", fZ, yZ, {
              retries: 0
            });
          if (QZ.push(...rZ.achClaimed), rZ.achPass) {
            const {
              achPassSeasonId: ZZ,
              achPassXp: QZ,
              achPassGainedXp: aZ
            } = rZ.achPass;
            pZ.b.noteClaimedXp(fZ, ZZ, QZ, aZ)
          }
        }
      } finally {
        (0, yZ.invalidatePlayerAchievements)()
      }
      return QZ
    }
  },
  45049: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      f: () => gZ
    });
    var aZ = QZ(74),
      sZ = QZ(1957),
      GZ = QZ(1428),
      pZ = QZ(42612);
    let yZ = 0;
    const rZ = new Set;

    function NZ(ZZ) {
      yZ = ZZ;
      for (const fZ of rZ) fZ()
    }

    function gZ() {
      const [ZZ, fZ] = (0, aZ.useState)(yZ > 0);
      return (0, aZ.useEffect)((() => {
        const ZZ = () => {
          fZ(yZ > 0)
        };
        return ZZ(), rZ.add(ZZ), () => {
          rZ.delete(ZZ)
        }
      }), []), ZZ
    }
    async function IZ(ZZ) {
      NZ(yZ + 1);
      try {
        const fZ = {
            achKeys: [...ZZ]
          },
          QZ = await sZ.c.makeSocialApiRequest("/social/set-achievement-showcase", await GZ.userContextManager.getCurrentUserContext(), fZ, {
            retries: 0
          });
        return (0, pZ.invalidatePlayerAchievements)(), QZ.achShowcase
      } finally {
        NZ(yZ - 1)
      }
    }
  },
  45099: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      g: () => GZ
    });
    var aZ = QZ(4768);

    function sZ(ZZ, fZ) {
      let QZ = 0;
      for (const GZ in ZZ.unlocks) {
        var sZ;
        (null === (sZ = (0, aZ.i)(GZ)) || void 0 === sZ ? void 0 : sZ.scope) === fZ && QZ++
      }
      return QZ
    }

    function GZ(ZZ) {
      const {
        creatorSet: fZ
      } = ZZ, QZ = [];
      if (fZ) {
        const {
          scope: GZ,
          name: pZ
        } = fZ.game, yZ = fZ.achievements.map((fZ => {
          const QZ = (0, aZ.e)(GZ, fZ.id),
            sZ = Object.hasOwn(ZZ.unlocks, QZ) ? ZZ.unlocks[QZ] : null,
            pZ = Object.hasOwn(ZZ.counters, QZ) ? ZZ.counters[QZ] : 0;
          return {
            key: QZ,
            scope: GZ,
            id: fZ.id,
            title: fZ.title,
            description: fZ.description,
            unlockedAt: sZ,
            progress: null === sZ && void 0 !== fZ.target ? {
              value: Math.min(pZ, fZ.target),
              target: fZ.target
            } : null
          }
        }));
        QZ.push({
          scope: GZ,
          name: pZ,
          current: !0,
          unlocked: sZ(ZZ, GZ),
          total: yZ.length,
          achievements: [...yZ.filter((ZZ => null !== ZZ.unlockedAt)), ...yZ.filter((ZZ => null === ZZ.unlockedAt))]
        })
      }
      for (const aZ of ZZ.creatorGames) aZ.scope !== (null === fZ || void 0 === fZ ? void 0 : fZ.game.scope) && QZ.push({
        scope: aZ.scope,
        name: aZ.name,
        current: !1,
        unlocked: sZ(ZZ, aZ.scope),
        total: null,
        achievements: []
      });
      return QZ
    }

    function pZ(ZZ, fZ) {
      const QZ = (0, aZ.i)(fZ);
      if (!QZ || !(0, aZ.f)(QZ.scope)) return null;
      const [sZ] = GZ(ZZ), pZ = null !== sZ && void 0 !== sZ && sZ.current && sZ.scope === QZ.scope ? sZ.achievements.find((ZZ => ZZ.key === fZ)) : void 0;
      return pZ ? {
        ...pZ,
        gameName: sZ.name
      } : null
    }
  },
  45087: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ,
      g: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(1957),
      GZ = QZ(1422);
    const pZ = 6e4;
    let yZ = null;

    function rZ() {
      const {
        userContext: ZZ,
        isUserContextUpdating: fZ
      } = (0, GZ.d)(), [QZ, rZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        if (fZ) return;
        let QZ = !0;
        return rZ(null),
          function(ZZ, fZ) {
            var QZ;
            if ((null === (QZ = yZ) || void 0 === QZ ? void 0 : QZ.userContext) === ZZ && fZ - yZ.requestedAtMs < pZ) return yZ.response;
            const aZ = sZ.c.makeSocialApiRequest("/social/get-friends-achievements", ZZ, {}),
              GZ = {
                userContext: ZZ,
                response: aZ,
                requestedAtMs: fZ
              };
            return yZ = GZ, aZ.catch((() => {
              yZ === GZ && (yZ = null)
            })), aZ
          }(ZZ, Date.now()).then((ZZ => {
            QZ && null !== ZZ.achHeld && rZ(ZZ)
          })).catch((ZZ => {
            console.error("Failed to load friends' achievements", ZZ)
          })), () => {
            QZ = !1
          }
      }), [fZ, ZZ]), QZ
    }
    let NZ = null;

    function gZ(ZZ, fZ) {
      if (NZ) return NZ(fZ);
      const QZ = {
        achKey: fZ
      };
      return sZ.c.makeSocialApiRequest("/social/get-achievement-friends", ZZ, QZ).then((ZZ => ZZ.achFriends))
    }
  },
  45046: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      f: () => IZ,
      i: () => CZ
    });
    var aZ = QZ(74),
      sZ = QZ(42574),
      GZ = QZ(44931),
      pZ = QZ(45038),
      yZ = QZ(45049),
      rZ = QZ(45015),
      NZ = QZ(45053);
    const gZ = {
        saveShowcase: yZ.e,
        claim: pZ.b
      },
      IZ = {
        achAll: !0
      };

    function CZ(ZZ, fZ) {
      const [QZ, pZ] = (0, aZ.useState)(null), yZ = (0, aZ.useRef)(ZZ);
      (0, aZ.useEffect)((() => {
        yZ.current = ZZ
      }), [ZZ]);
      const gZ = (0, NZ.c)(),
        IZ = (0, aZ.useMemo)((() => {
          var fZ;
          if (null === ZZ || void 0 === ZZ || !ZZ.achView || !ZZ.achAll) return null;
          const aZ = (null === QZ || void 0 === QZ ? void 0 : QZ.over) === ZZ ? QZ : null,
            pZ = null === (fZ = ZZ.achOwnClaimable) || void 0 === fZ ? void 0 : fZ.filter((ZZ => !(null !== aZ && void 0 !== aZ && aZ.claimed.includes(ZZ))));
          let yZ;
          if (pZ && ZZ.achOwnAll) yZ = function(ZZ, fZ, QZ, aZ) {
            var pZ;
            const yZ = {
              ...fZ.achClaims
            };
            for (const sZ of Object.keys(fZ.achUnlocks)) Object.hasOwn(yZ, sZ) || QZ.includes(sZ) || (yZ[sZ] = 0);
            return (0, GZ.d)({
              hasRecord: (null !== (pZ = ZZ.achView.achXp) && void 0 !== pZ ? pZ : 0) > 0 || Object.keys(fZ.achUnlocks).length > 0,
              releasedScopes: ZZ.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: fZ.achUnlocks,
              claims: yZ,
              counters: fZ.achCounters,
              showcase: ZZ.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, sZ.e, aZ)
          }(ZZ, ZZ.achOwnAll, pZ, gZ);
          else {
            const fZ = (0, rZ.c)(ZZ.achView, ZZ.achAll, ZZ.achReleasedScopes);
            yZ = pZ ? function(ZZ, fZ, QZ) {
              const aZ = {
                ...ZZ.claims
              };
              for (const sZ of fZ) delete aZ[sZ];
              const GZ = fZ.filter((ZZ => sZ.e.givesClaimAt(ZZ, QZ))),
                pZ = GZ.filter((ZZ => sZ.e.isClaimableIn(ZZ, [])));
              return {
                ...ZZ,
                hasRecord: ZZ.xp > 0 || Object.keys(ZZ.unlocks).length > 0,
                claims: aZ,
                unclaimed: GZ,
                claimable: pZ
              }
            }(fZ, pZ, gZ) : fZ
          }
          return null !== aZ && void 0 !== aZ && aZ.showcase ? {
            ...yZ,
            showcase: aZ.showcase
          } : yZ
        }), [ZZ, QZ, gZ]);
      if (!fZ) return {
        snapshot: IZ,
        saveShowcase: null,
        claims: null
      };
      const CZ = ZZ => {
          const fZ = yZ.current;
          fZ && pZ((QZ => ZZ((null === QZ || void 0 === QZ ? void 0 : QZ.over) === fZ ? QZ : {
            over: fZ,
            showcase: null,
            claimed: []
          })))
        },
        KZ = async ZZ => {
          if (ZZ.length > 0) {
            const QZ = await fZ.claim(ZZ);
            CZ((ZZ => ({
              ...ZZ,
              claimed: [...ZZ.claimed, ...QZ]
            })))
          }
        };
      return {
        snapshot: IZ,
        saveShowcase: async ZZ => {
          const QZ = await fZ.saveShowcase(ZZ);
          CZ((ZZ => ({
            ...ZZ,
            showcase: QZ
          })))
        },
        claims: {
          claim: KZ,
          claimAll: () => {
            var ZZ;
            return KZ(null !== (ZZ = null === IZ || void 0 === IZ ? void 0 : IZ.claimable) && void 0 !== ZZ ? ZZ : [])
          }
        }
      }
    }
  },
  45053: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ
    });
    var aZ = QZ(74),
      sZ = QZ(44970),
      GZ = QZ(5046);

    function pZ() {
      const [ZZ, fZ] = (0, aZ.useState)(GZ.x);
      return (0, aZ.useEffect)((() => (0, sZ.d)((() => {
        fZ((0, GZ.x)())
      }))), []), ZZ
    }
  },
  45070: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ
    });
    var aZ = QZ(74);

    function sZ(ZZ) {
      let {
        pages: fZ,
        bodyRef: QZ,
        innerRef: sZ,
        tabsRef: GZ,
        mountedCount: pZ,
        lastMounted: yZ,
        placeFocused: rZ
      } = ZZ;
      const NZ = (0, aZ.useRef)(new Map),
        [gZ, IZ] = (0, aZ.useState)(null),
        CZ = (0, aZ.useRef)(gZ),
        KZ = (0, aZ.useRef)(0),
        [vZ, uZ] = (0, aZ.useState)(fZ[0]),
        qZ = null !== gZ && void 0 !== gZ ? gZ : fZ.includes(vZ) ? vZ : fZ[0],
        zZ = (0, aZ.useRef)(rZ);
      zZ.current = rZ;
      const hZ = ZZ => {
          CZ.current = ZZ, IZ(ZZ)
        },
        oZ = ZZ => {
          var fZ;
          const aZ = QZ.current,
            sZ = NZ.current.get(ZZ);
          void 0 !== sZ && (!0 !== (null === (fZ = zZ.current) || void 0 === fZ ? void 0 : fZ.call(zZ, sZ)) && (null === sZ.previousElementSibling ? aZ.scrollTop = 0 : sZ.scrollIntoView({
            block: "start"
          })), KZ.current = aZ.scrollTop)
        },
        nZ = () => {
          null !== CZ.current && oZ(CZ.current)
        },
        JZ = () => {
          const ZZ = QZ.current,
            aZ = ZZ.getBoundingClientRect().top,
            sZ = fZ.map((ZZ => {
              var fZ, QZ;
              return (null !== (fZ = null === (QZ = NZ.current.get(ZZ)) || void 0 === QZ ? void 0 : QZ.getBoundingClientRect().top) && void 0 !== fZ ? fZ : 1 / 0) - aZ
            })),
            GZ = null === yZ && ZZ.scrollTop + ZZ.clientHeight >= ZZ.scrollHeight - 1;
          uZ(fZ[function(ZZ, fZ) {
            if (fZ) return ZZ.length - 1;
            const QZ = ZZ.findLastIndex((ZZ => ZZ <= 1));
            return Math.max(0, QZ)
          }(sZ, GZ)])
        },
        cZ = () => {
          null !== CZ.current && (hZ(null), JZ())
        };
      (0, aZ.useLayoutEffect)((() => {
        null === CZ.current || fZ.includes(CZ.current) || cZ()
      })), (0, aZ.useLayoutEffect)((() => {
        const ZZ = CZ.current;
        null !== ZZ && (null === yZ || fZ.indexOf(yZ) < fZ.indexOf(ZZ)) && oZ(ZZ)
      }), [pZ]), (0, aZ.useEffect)((() => {
        const ZZ = new ResizeObserver(nZ);
        return ZZ.observe(QZ.current), ZZ.observe(sZ.current), () => {
          ZZ.disconnect()
        }
      }), []);
      const bZ = (0, aZ.useRef)(new Map);
      return {
        lit: qZ,
        held: gZ,
        jumpTo: ZZ => {
          hZ(ZZ), oZ(ZZ)
        },
        placeHeld: nZ,
        sectionRef: ZZ => {
          let fZ = bZ.current.get(ZZ);
          return void 0 === fZ && (fZ = fZ => {
            fZ ? NZ.current.set(ZZ, fZ) : NZ.current.delete(ZZ)
          }, bZ.current.set(ZZ, fZ)), fZ
        },
        scrollerProps: {
          onScroll: () => {
            null === CZ.current ? JZ() : Math.abs(QZ.current.scrollTop - KZ.current) > 1 && cZ()
          },
          onClick: ZZ => {
            var fZ;
            null !== (fZ = GZ.current) && void 0 !== fZ && fZ.contains(ZZ.target) || cZ()
          },
          onFocus: ZZ => {
            var fZ;
            const QZ = null === CZ.current ? null : NZ.current.get(CZ.current);
            !QZ || QZ.contains(ZZ.target) || null !== (fZ = GZ.current) && void 0 !== fZ && fZ.contains(ZZ.target) || cZ()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);