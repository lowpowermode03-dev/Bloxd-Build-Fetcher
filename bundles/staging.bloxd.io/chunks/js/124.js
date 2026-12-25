export const id = 124;
export const ids = [122, 124];
export const modules = {
  44046: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      e: () => St
    });
    const kt = "The world isn't loaded, so no blocks can be seen.",
      St = "The world isn't loaded, so nothing in it can be seen."
  },
  8095: (tt, rt, Bt) => {
    Bt.d(rt, {
      $b: () => Gt,
      A: () => yt,
      Bb: () => jt,
      Bc: () => rr,
      D: () => Lr,
      Db: () => Ot,
      Ec: () => Tt,
      F: () => Mt,
      G: () => Vt,
      Gc: () => ut,
      Hb: () => qt,
      I: () => gr,
      Jb: () => lt,
      Kb: () => ot,
      Kc: () => Nr,
      L: () => Wt,
      Mc: () => St,
      Ob: () => zt,
      P: () => Ct,
      Pb: () => et,
      Pc: () => Dr,
      R: () => st,
      Sb: () => Sr,
      T: () => gt,
      Tb: () => Br,
      Ub: () => Et,
      X: () => Lt,
      Y: () => kt,
      Yb: () => Ht,
      Z: () => Nt,
      ab: () => Ft,
      b: () => ht,
      bc: () => vt,
      c: () => wt,
      dc: () => Pt,
      e: () => Qt,
      eb: () => dr,
      h: () => Zt,
      hb: () => nt,
      hc: () => ct,
      jc: () => At,
      kb: () => Ut,
      l: () => Xt,
      lb: () => xt,
      m: () => it,
      mc: () => Jt,
      pb: () => dt,
      q: () => mt,
      qc: () => It,
      rb: () => Yt,
      s: () => bt,
      ub: () => pt,
      uc: () => kr,
      w: () => Yr,
      wc: () => Rt,
      x: () => Kt,
      xb: () => Dt,
      y: () => ft,
      yc: () => tr
    });
    const kt = 38,
      St = 33.333333333333336,
      Nt = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31,
        NetDrainUs: 32,
        NetKeptStreak: 33,
        RenderSendsUs: 34,
        RenderPrepUs: 35,
        RenderDrawUs: 36,
        RenderEmitUs: 37
      },
      gt = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Lt = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Yt = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Dt = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      dt = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256,
        PlaceWaitOut: 512,
        PlacedLateNear: 1024,
        PlacedLateFar: 2048
      },
      xt = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      nt = 18,
      Ut = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13,
        WorldgenResults: 14,
        WorldgenWorkerMs: 15,
        WorldgenKept: 16,
        WorldgenReplaced: 17
      },
      Mt = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      it = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        Words: 15
      },
      Wt = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      ft = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Kt = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      Zt = {
        Leaves: 1,
        SnowDrop: 2,
        SnowFlurry: 4,
        Ice: 8,
        Fireflies: 16,
        Water: 32,
        WaterDrip: 64,
        CrystalGlint: 128,
        OreGlint: 256
      },
      Xt = {
        Low: 0,
        Default: 1,
        High: 2
      },
      Qt = 16,
      wt = 262144,
      ht = 524288,
      Ot = 8,
      jt = 1,
      Pt = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      ct = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      bt = 6,
      mt = 1,
      yt = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Ft = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      pt = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      st = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      Ct = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Vt = 4,
      Tt = 4,
      ut = 65535,
      Jt = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      At = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      qt = 88,
      zt = 0,
      lt = 24,
      ot = 48,
      et = 80,
      Ht = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      vt = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      It = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Gt = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Rt = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      Et = 65535,
      tr = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      rr = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Br = 2,
      kr = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Sr = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Nr = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      gr = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      Lr = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      Yr = 8,
      Dr = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      dr = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  43988: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => it,
      i: () => Zt,
      k: () => Kt,
      m: () => Wt
    });
    var kt = Bt(19),
      St = Bt(43997),
      Nt = Bt(41968),
      gt = Bt(44e3),
      Lt = Bt(43985),
      Yt = Bt(44005),
      Dt = Bt(44019);

    function dt(tt) {
      var rt, Bt;
      const kt = (0, Nt.l)();
      return kt ? null === (rt = (0, St.d)(kt.api, tt[0], tt[1], tt[2])) || void 0 === rt || null === (Bt = rt.persisted) || void 0 === Bt ? void 0 : Bt.shared : void 0
    }

    function xt(tt) {
      return `${tt[0]},${tt[1]},${tt[2]}`
    }
    const nt = new Map;
    let Ut = null,
      Mt = 0;

    function it() {
      return Mt
    }

    function Wt(tt) {
      const rt = null !== Ut && Ut.key === xt(tt.pos) ? Ut.type : null;
      if (null === rt) return tt;
      let Bt = null;
      if ("Iron" === rt) {
        const {
          cachedPasskey: rt,
          ...kt
        } = ft(tt.pos);
        Bt = {
          BD: null !== rt && void 0 !== rt ? rt : [0, 0, 0, 0],
          ...kt
        }
      }
      return {
        ...tt,
        type: rt,
        ironChest: Bt
      }
    }

    function ft(tt) {
      const rt = dt(tt),
        Bt = null === rt || void 0 === rt ? void 0 : rt.ownerDbId,
        kt = function(tt) {
          var rt;
          let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dt(tt);
          const kt = xt(tt),
            St = nt.get(kt);
          return St ? St.lastOpened < (null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.passkeyLastUpdated) && void 0 !== rt ? rt : 0) ? (nt.delete(kt), null) : [...St.BD] : null
        }(tt, rt);
      return void 0 === Bt ? {
        cachedPasskey: kt
      } : {
        ownerDbId: Bt,
        cachedPasskey: kt
      }
    }(0, Dt.h)(gt.e, (tt => {
      const rt = (0, Yt.e)(gt.e, tt);
      if (!(0, Yt.c)(rt) || rt.nk) return;
      if (Mt++, !rt.Lk || null === rt.dk) return void(Ut = null);
      const Bt = xt(rt.dk);
      Ut = {
        key: Bt,
        type: rt.Dk
      }, null !== rt.xk && nt.set(Bt, {
        BD: [...rt.xk],
        lastOpened: Date.now()
      })
    })), (0, Dt.c)((() => {
      nt.clear(), Ut = null, Mt++
    })), (0, Dt.e)((() => {
      kt.g.Fx("gameConnectionResumed"), null !== Ut && (Ut = null, Mt++, kt.g.Fx("chestToggleFromServer", !1, !0))
    }));
    const Kt = {
        boardEditRequested: {
          watch: tt => (0, kt.j)("EditBoard", (rt => {
            let {
              pos: Bt
            } = rt;
            if (null === Bt) return void tt(null);
            const kt = (0, Nt.l)(),
              St = (0, Nt.A)();
            kt && St && tt(St.readBoardToEdit(kt.api, kt.chunks, Bt))
          }))
        },
        ironChestOpenRequested: {
          watch: tt => (0, kt.j)("OpenIronChest", (rt => {
            let {
              pos: Bt
            } = rt;
            tt(function(tt) {
              return {
                pos: tt,
                ...ft(tt)
              }
            }(Bt))
          }))
        }
      },
      Zt = {
        writeOnBoard(tt) {
          var rt;
          let {
            pos: Bt,
            text: kt,
            Dd: St,
            textSize: gt
          } = tt;
          null === (rt = (0, Nt.l)()) || void 0 === rt || rt.send(Lt.e.UpdateBoard, (0, Lt.gb)({
            Ld: Bt,
            Yd: kt,
            Dd: St,
            dd: gt
          }))
        },
        writeBook(tt) {
          var rt;
          let {
            pages: Bt,
            title: kt,
            published: St
          } = tt;
          null === (rt = (0, Nt.l)()) || void 0 === rt || rt.send(Lt.e.UpdateBook, (0, Lt.kb)({
            SD: Bt,
            ND: kt,
            gD: St
          }))
        },
        writeNameTag(tt) {
          var rt;
          null === (rt = (0, Nt.l)()) || void 0 === rt || rt.send(Lt.e.UpdateNameTag, tt)
        },
        setCustomLobbyBlock(tt) {
          let {
            pos: rt,
            blockName: Bt
          } = tt;
          const kt = (0, Nt.A)(),
            St = (0, Nt.l)();
          kt && St && St.send(Lt.e.SetCustomLobbyBlock, (0, Lt.U)({
            Id: kt.blockIdOf(Bt),
            vd: rt
          }))
        }
      }
  },
  44031: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt,
      e: () => gt,
      g: () => dt
    });
    var kt = Bt(43977),
      St = Bt(8079),
      Nt = Bt(41968);

    function gt() {
      var tt;
      const rt = null === (tt = (0, Nt.l)()) || void 0 === tt ? void 0 : tt.api.localId;
      return void 0 === rt || rt === kt.ad ? null : String(rt)
    }
    const Lt = new Set;
    let Yt = null;

    function Dt() {
      const tt = (0, Nt.l)();
      if (null === tt) return;
      let rt = null;
      for (const kt of Lt) try {
        kt.follow(tt)
      } catch (Bt) {
        rt ??= {
          error: Bt
        }
      }
      if (null !== rt) throw rt.error
    }

    function dt(tt) {
      let rt = null,
        Bt = null,
        kt = !1;
      const gt = {
        follow(St) {
          if (kt || St === rt) return;
          const Nt = Bt;
          if (rt = St, Bt = null, null === Nt || void 0 === Nt || Nt(), kt) return;
          const gt = tt(St);
          kt ? gt() : Bt = gt
        }
      };
      Lt.add(gt), Yt ??= (0, St.r)(Dt);
      const dt = () => {
          var tt;
          (kt = !0, Lt.delete(gt), 0 === Lt.size) && (null === (tt = Yt) || void 0 === tt || tt(), Yt = null);
          const St = Bt;
          rt = null, Bt = null, null === St || void 0 === St || St()
        },
        xt = (0, Nt.l)();
      if (null !== xt) try {
        gt.follow(xt)
      } catch (nt) {
        throw dt(), nt
      }
      return dt
    }

    function xt(tt, rt, Bt) {
      return {
        current: () => {
          const Bt = (0, Nt.l)();
          return null === Bt ? rt : tt(Bt)()
        },
        watch: rt => dt((kt => {
          const St = tt(kt);
          let Nt = St();
          return rt(Nt), Bt((() => {
            const tt = St();
            tt !== Nt && (Nt = tt, rt(tt))
          }))
        }))
      }
    }
  },
  44027: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt
    });
    var kt = Bt(41968),
      St = Bt(44031),
      Nt = Bt(44037);

    function gt() {
      var tt, rt;
      return null !== (tt = null === (rt = (0, kt.l)()) || void 0 === rt ? void 0 : rt.itemBridgeSources) && void 0 !== tt ? tt : Nt.b
    }

    function Lt(tt) {
      return {
        current: () => gt().states[tt].current(),
        watch: rt => (0, St.g)((Bt => {
          const kt = Bt.itemBridgeSources.states[tt];
          return rt(kt.current()), kt.watch(rt)
        }))
      }
    }

    function Yt(tt) {
      return {
        watch: rt => (0, St.g)((Bt => Bt.itemBridgeSources.events[tt].watch(rt)))
      }
    }
    const Dt = {
      states: {
        inventory: Lt("inventory"),
        hotbar: Lt("hotbar"),
        crafting: Lt("crafting"),
        heldItemAim: Lt("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Yt("hotbarSlotRequested"),
        hotbarScrolled: Yt("hotbarScrolled"),
        numberKeyPressed: Yt("numberKeyPressed"),
        inventoryDropRequested: Yt("inventoryDropRequested"),
        chestToggled: Yt("chestToggled"),
        chestRefreshed: Yt("chestRefreshed"),
        inventorySynced: Yt("inventorySynced"),
        enchantingTableOpened: Yt("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: tt => gt().commands.selectHotbarSlot(tt),
        removeInventoryItem: tt => gt().commands.removeInventoryItem(tt),
        swapInventorySlots: tt => gt().commands.swapInventorySlots(tt),
        moveInventoryItem: tt => gt().commands.moveInventoryItem(tt),
        quickMoveInventoryItem: tt => gt().commands.quickMoveInventoryItem(tt),
        closeChest: tt => gt().commands.closeChest(tt),
        focusCrafting: tt => gt().commands.focusCrafting(tt),
        craftRecipe: tt => gt().commands.craftRecipe(tt),
        salvageItem: tt => gt().commands.salvageItem(tt),
        enchantItem: tt => gt().commands.enchantItem(tt)
      },
      queries: {
        enchantingOffer: tt => gt().queries.enchantingOffer(tt)
      }
    }
  },
  44037: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt
    });
    var kt = Bt(44046),
      St = Bt(42542);

    function Nt(tt) {
      return {
        current: () => tt,
        watch: () => () => {}
      }
    }

    function gt() {}
    const Lt = Object.freeze([0, 0, 0]),
      Yt = {
        states: {
          health: Nt({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Nt({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Nt({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Nt({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Nt({}),
          creativeVisibility: Nt({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Nt(null),
          heldItemAim: Nt({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Nt(!1),
          gliderBoostFuel: Nt(0),
          flight: Nt({
            canFly: !1,
            flying: !1
          }),
          crafting: Nt({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Nt({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Nt({}),
          fullInventory: Nt(!1),
          crosshairTarget: Nt({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Nt(!0),
          freeCamera: Nt({
            allowed: !1,
            movesFly: !1
          }),
          replay: Nt(null),
          replayEdits: Nt(null),
          replayRecorder: Nt(St.d),
          replayVideoExporting: Nt(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: gt,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: gt,
          setInventoryOpen: gt,
          changeIronChestPasskey: gt,
          dragReplayCamera: gt,
          applyTemporaryThirdPerson: gt,
          holdEmoteWheel: gt,
          recordFlyingMiddleText: gt,
          focusCrafting: gt,
          craftRecipe: () => ({
            yx: 0,
            mY: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: gt,
          setShopOpen: gt,
          buyShopItem: gt,
          saveBedwarsQuickBuy: gt,
          setLobbyPromoShown: gt,
          lobbyManage: gt,
          sendChatMessage: () => !1,
          ignorePlayer: gt,
          reportPlayer: gt,
          reportWorldCodeChat: gt,
          requestDiscordReportKey: gt,
          reportLobbyOrGame: gt,
          playEmote: gt,
          updateMyCosmetic: gt,
          writeOnBoard: gt,
          writeBook: gt,
          writeNameTag: gt,
          setCustomLobbyBlock: gt,
          openIronChest: gt,
          sendCodeCollab: gt,
          clickCodeBlock: gt,
          bindCustomButtonKeys: gt,
          pressCustomButton: gt,
          moveReplayFreecam: gt,
          holdReplayFreecamVertical: gt,
          respawn: gt,
          wakeUp: gt,
          requestLeaderboard: gt,
          completeTask: gt,
          setServerCookie: gt,
          achievementRequest: gt,
          answerUiRequest: gt,
          chooseRewardedAd: gt,
          answerCreatorPurchase: gt,
          setCameraZoom: gt,
          setFreeCameraMovesFly: gt,
          setBlockHighlight: gt,
          setCrosshairInteractPrompt: gt,
          setLookSensitivity: gt,
          replayAction: gt,
          setReplayPlaying: gt,
          seekReplay: gt,
          setReplayCameraMode: gt,
          syncReplayCameraMode: gt,
          setReplayCameraKeyframe: gt,
          moveReplayCameraKeyframe: gt,
          deleteReplayCameraKeyframes: gt,
          setReplayPlaybackMark: gt,
          playReplayFromStart: gt,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: gt,
          exportReplayVideo: gt,
          toggleRecording: gt,
          saveClip: gt,
          setRecorderPrefs: gt,
          setReplayViewerOpen: gt
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => kt.b,
          worldCodeAiGameState: () => kt.e
        },
        lookups: {
          localPos: () => Lt,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  43982: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => jt,
      f: () => Ot,
      h: () => Pt,
      j: () => ht,
      n: () => Qt
    });
    var kt = Bt(44054),
      St = Bt(778),
      Nt = Bt(2600),
      gt = Bt(2610),
      Lt = Bt(6439),
      Yt = Bt(42548),
      Dt = Bt(1759),
      dt = Bt(41968),
      xt = Bt(7870),
      nt = Bt(4381),
      Ut = Bt(43985),
      Mt = Bt(43988),
      it = Bt(44027);
    let Wt = null;

    function ft(tt) {
      const rt = new Map,
        Bt = Bt => {
          if ("string" !== typeof Bt) return;
          let kt = rt.get(Bt);
          return void 0 === kt && (kt = tt(Bt), void 0 !== kt && rt.set(Bt, kt)), kt
        };
      return new Proxy({}, {
        get: (tt, rt) => Bt(rt),
        has: (tt, rt) => void 0 !== Bt(rt)
      })
    }

    function Kt(tt) {
      const rt = (0, Lt.b)(tt);
      return void 0 !== rt && (0, Lt.d)(rt) === tt
    }

    function Zt(tt) {
      var rt;
      const Bt = null === (rt = (0, dt.l)()) || void 0 === rt ? void 0 : rt.tables;
      if (void 0 === Bt || !Kt(tt)) return;
      const kt = {
          displayName: Bt.getDisplayName(tt)
        },
        St = Bt.getItemStat(tt, "description");
      void 0 !== St && null !== St && (kt.description = St);
      const {
        rootName: Nt
      } = Bt.getMetaInfo(tt);
      Nt !== tt && (kt.rootName = Nt);
      const gt = Bt.getItemStat(tt, "armourReduction");
      return void 0 !== gt && null !== gt && (kt.armourReduction = gt), kt
    }(0, dt.D)((tt => {
      Wt = tt
    }));
    const Xt = (0, gt.h)("DisplayName", "Description");

    function Qt() {
      return Boolean(Nt.c.get("useInventory") && Nt.c.get("useFullInventory"))
    }
    let wt = null;
    const ht = {
        inventory: function() {
          const tt = it.d.states.inventory;
          let rt = null;
          const Bt = tt => {
            var Bt;
            return null === tt.chest ? tt : ((null === (Bt = rt) || void 0 === Bt ? void 0 : Bt.from) === tt && rt.chestVersion === (0, Mt.e)() || (rt = {
              from: tt,
              chestVersion: (0, Mt.e)(),
              view: {
                ...tt,
                chest: (0, Mt.m)(tt.chest)
              }
            }), rt.view)
          };
          return {
            current: () => Bt(tt.current()),
            watch: rt => tt.watch((tt => {
              rt(Bt(tt))
            }))
          }
        }(),
        crafting: it.d.states.crafting,
        stationItems: {
          current() {
            var tt;
            return (null === (tt = wt) || void 0 === tt ? void 0 : tt.namesVersion) !== (0, Lt.e)() && (wt = {
              namesVersion: (0, Lt.e)(),
              items: {
                enchantable: ft((tt => {
                  const rt = (0, Lt.b)(tt);
                  return void 0 !== rt && null !== Wt && Wt.enchantmentPerksOf(rt).length > 0 || void 0
                })),
                salvageable: ft((tt => !(!Kt(tt) || null === (0, Yt.b)(tt)) || void 0))
              }
            }), wt.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let tt = null;
          const rt = () => {
            var rt;
            return (null === (rt = tt) || void 0 === rt ? void 0 : rt.namesVersion) !== (0, Lt.e)() && (tt = {
              namesVersion: (0, Lt.e)(),
              infos: ft(Zt)
            }), tt.infos
          };
          return {
            current: rt,
            watch: Bt => (0, gt.t)((kt => {
              kt.some(Xt) && (tt = null, Bt(rt()))
            }))
          }
        }(),
        creativeVisibility: (0, gt.n)((function() {
          const tt = {};
          for (const St of null !== (rt = null === (Bt = Wt) || void 0 === Bt ? void 0 : Bt.creativeItemIds()) && void 0 !== rt ? rt : []) {
            var rt, Bt, gt, Yt;
            const Dt = (0, Lt.d)(St);
            if (void 0 === Dt) continue;
            const dt = null !== (gt = Nt.c.get((0, kt.c)(Dt, "showInCreativeInven"))) && void 0 !== gt ? gt : null === (Yt = Wt) || void 0 === Yt ? void 0 : Yt.showInCreativeInvenOf(St);
            "boolean" === typeof dt && (tt[Dt] = dt)
          }
          return {
            publicLobby: (0, St.A)((0, Dt.b)().lobbyName),
            shownInGame: tt
          }
        }), ["connectedGameChanged"], (0, gt.h)("ShowInCreativeInven")),
        fullInventory: (0, gt.n)(Qt, [], (0, gt.k)("useInventory", "useFullInventory"))
      },
      Ot = {
        inventoryDropRequested: it.d.events.inventoryDropRequested,
        chestToggled: it.d.events.chestToggled,
        chestRefreshed: it.d.events.chestRefreshed,
        inventorySynced: it.d.events.inventorySynced,
        enchantingTableOpened: it.d.events.enchantingTableOpened
      },
      jt = {
        removeInventoryItem: it.d.commands.removeInventoryItem,
        swapInventorySlots: it.d.commands.swapInventorySlots,
        moveInventoryItem: it.d.commands.moveInventoryItem,
        quickMoveInventoryItem: it.d.commands.quickMoveInventoryItem,
        closeChest: it.d.commands.closeChest,
        setInventoryOpen(tt) {
          (0, xt.g)(nt.r.InventoryOpen, tt ? nt.r.InventoryOpen : 0)
        },
        focusCrafting: it.d.commands.focusCrafting,
        craftRecipe: it.d.commands.craftRecipe,
        salvageItem: it.d.commands.salvageItem,
        enchantItem: it.d.commands.enchantItem,
        changeIronChestPasskey(tt) {
          var rt;
          let {
            pos: Bt,
            BD: kt
          } = tt;
          null === (rt = (0, dt.l)()) || void 0 === rt || rt.send(Ut.e.ChangeIronChestPasskey, (0, Ut.k)({
            dk: Bt,
            BD: kt
          }))
        },
        openIronChest(tt) {
          var rt;
          let {
            pos: Bt,
            BD: kt
          } = tt;
          null === (rt = (0, dt.l)()) || void 0 === rt || rt.send(Ut.e.OpenIronChest, (0, Ut.I)({
            dk: Bt,
            BD: kt
          }))
        }
      },
      Pt = {
        enchantingOffer: it.d.queries.enchantingOffer
      }
  },
  43997: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt,
      g: () => Yt,
      k: () => Lt
    });
    var kt = Bt(1525),
      St = Bt(43977);
    const Nt = new TextDecoder,
      gt = new TextEncoder;

    function Lt(tt, rt) {
      const Bt = tt.queries.entityName(rt);
      if (Bt === St.Jc) return;
      const gt = tt.memoryData(tt.scratch(), 4 + Bt, 4, "entity_name's answer");
      if (!gt) return;
      const Lt = gt.getUint32(0, !0),
        Yt = Nt.decode(new Uint8Array(gt.buffer, gt.byteOffset + 4, Bt));
      return (0, kt.c)(Yt, !1, Lt === St.Yd ? null : Lt)
    }

    function Yt(tt, rt, Bt) {
      const kt = gt.encode(Bt);
      if (kt.length > St.Eb) return !1;
      const Nt = tt.memoryView(Uint8Array, tt.scratch(), kt.length, "has_effect's name");
      return !!Nt && (Nt.set(kt), 1 === tt.queries.hasEffect(rt, kt.length))
    }

    function Dt(tt, rt, Bt, kt) {
      const gt = tt.queries.blockData(rt, Bt, kt);
      if (gt === St.Jc) return;
      const Lt = tt.memoryView(Uint8Array, tt.scratch(), gt, "block_data's answer");
      return Lt ? JSON.parse(Nt.decode(Lt)) : void 0
    }
  },
  41927: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      d: () => dt,
      e: () => gt,
      i: () => St,
      j: () => Lt,
      m: () => Dt
    });
    class kt extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function St(tt) {
      return tt instanceof RangeError && /call stack/i.test(tt.message) || tt instanceof Error && "InternalError" === tt.name && /recursion/i.test(tt.message)
    }
    const Nt = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function gt(tt) {
      var rt;
      return tt instanceof WebAssembly.RuntimeError || tt instanceof kt || St(tt) && Nt.test(null !== (rt = tt.stack) && void 0 !== rt ? rt : "")
    }

    function Lt(tt, rt) {
      if (gt(tt)) throw tt;
      console.error(rt, tt)
    }

    function Yt(tt, rt, Bt, St, Nt) {
      if (rt % St !== 0 || rt + Bt > tt.byteLength) throw new kt(`${Nt}: ${Bt} bytes at ${rt}, ${St}-aligned, outside ${tt.byteLength} bytes of memory`)
    }

    function Dt(tt, rt, Bt, kt, St) {
      return 0 === Bt ? null : (Yt(rt, Bt, kt * tt.BYTES_PER_ELEMENT, tt.BYTES_PER_ELEMENT, St), new tt(rt, Bt, kt))
    }

    function dt(tt, rt, Bt, kt, St) {
      return 0 === rt ? null : (Yt(tt, rt, Bt, kt, St), new DataView(tt, rt, Bt))
    }
  },
  41968: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => dt,
      D: () => xt,
      F: () => Mt,
      e: () => kt,
      h: () => ft,
      l: () => it,
      p: () => Wt,
      t: () => nt,
      x: () => Ut
    });
    class kt extends Error {
      constructor(tt) {
        super(`the join's code did not load: ${tt instanceof Error?tt.message:String(tt)}`, {
          cause: tt
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === tt || void 0 === tt ? void 0 : tt.request
      }
    }
    let St = null,
      Nt = null,
      gt = null;
    const Lt = [];
    let Yt = null;

    function Dt(tt, rt) {
      try {
        tt(rt)
      } catch (Bt) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Bt)
      }
    }

    function dt() {
      return Yt
    }

    function xt(tt) {
      null === Yt ? Lt.push(tt) : Dt(tt, Yt)
    }

    function nt(tt) {
      return St ??= Promise.all([Bt.e(101), Bt.e(138), Bt.e(224), Bt.e(105), Bt.e(262), Bt.e(166), Bt.e(303), Bt.e(288), Bt.e(136), Bt.e(344), Bt.e(345), Bt.e(307), Bt.e(110), Bt.e(112), Bt.e(287), Bt.e(170), Bt.e(266), Bt.e(59), Bt.e(126), Bt.e(346), Bt.e(332), Bt.e(302), Bt.e(347), Bt.e(81)]).then((() => Bt(45324))).then((rt => {
        rt.loadAudio(tt), Yt = rt;
        for (const tt of Lt.splice(0)) Dt(tt, rt);
        return rt
      })).catch((tt => {
        throw St = null, tt
      })), St
    }
    async function Ut(tt, rt) {
      try {
        const Bt = await nt(tt);
        await Bt.loadClientGame(rt)
      } catch (Bt) {
        throw new kt(Bt)
      }
    }

    function Mt(tt, rt) {
      Nt = {
        running: tt,
        shell: rt
      }
    }

    function it() {
      return gt
    }
    async function Wt(tt) {
      const rt = Nt;
      if ((null === rt || void 0 === rt ? void 0 : rt.running) !== tt) throw new Error("the core's session has ended");
      const Bt = await nt(rt.shell.audio).catch((tt => {
        throw new kt(tt)
      }));
      if (null !== gt) return gt;
      if (Nt !== rt || tt.isStopped) throw new Error("the core stopped while the game code loaded");
      if (gt = Bt.startGameHost(tt, rt.shell), null === gt) throw new Error("the core's shared tables didn't read, so the game can't start");
      return gt
    }

    function ft() {
      null !== gt && (null !== Yt ? Yt.endGameHost(gt) : gt.closeGame()), gt = null, Nt = null
    }
  },
  44054: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      c: () => Lt
    });
    var kt = Bt(155),
      St = Bt(10072);
    const Nt = new Set(St.m),
      gt = new Map;

    function Lt(tt, rt) {
      let Bt = gt.get(rt);
      void 0 === Bt && (Bt = new Map, gt.set(rt, Bt));
      let St = Bt.get(tt);
      return void 0 === St && (St = `${tt}${(0,kt.o)(rt)}`, Bt.set(tt, St)), St
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);