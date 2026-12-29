export const id = 124;
export const ids = [124];
export const modules = {
  8393: (hh, bh, Bh) => {
    Bh.d(bh, {
      $: () => nb,
      B: () => Kh,
      Cb: () => jh,
      Cc: () => qh,
      D: () => Xh,
      Eb: () => Gh,
      Ec: () => zh,
      F: () => Sh,
      G: () => vb,
      Hc: () => kb,
      Ib: () => yh,
      Ic: () => Vh,
      J: () => Hh,
      K: () => sh,
      Kb: () => eh,
      Lb: () => Ph,
      M: () => Ob,
      Mc: () => Rb,
      N: () => fh,
      Ob: () => Vb,
      Q: () => Fh,
      R: () => gh,
      Rb: () => Bb,
      Ub: () => uh,
      V: () => Oh,
      W: () => vh,
      Wb: () => rh,
      Y: () => xh,
      Z: () => kh,
      Zb: () => Mh,
      _: () => ah,
      bc: () => Uh,
      cb: () => Wh,
      d: () => Yh,
      eb: () => Th,
      ec: () => ph,
      fb: () => oh,
      g: () => ih,
      ic: () => dh,
      jb: () => nh,
      k: () => lh,
      l: () => Ch,
      lb: () => Zh,
      mc: () => Dh,
      n: () => mh,
      nc: () => ch,
      o: () => wh,
      pb: () => Nh,
      pc: () => Ah,
      q: () => th,
      t: () => Jh,
      tb: () => Rh,
      tc: () => xb,
      v: () => Ih,
      vb: () => Lh,
      wc: () => Eh,
      xc: () => hb,
      y: () => Zb,
      yb: () => Qh,
      yc: () => bb
    });
    const xh = 42,
      Vh = 33.333333333333336,
      kh = {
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
        RenderEmitUs: 37,
        UploadBytes: 38,
        UploadImageBytes: 39,
        UploadLargestImage: 40,
        GrowthCopyBytes: 41
      },
      Oh = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      vh = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      Zh = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      Rh = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      nh = {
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
      oh = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      Wh = 22,
      Th = {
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
        WorldgenReplaced: 17,
        RequestsWaiting: 18,
        OldestRequestMs: 19,
        ChunksWanted: 20,
        JobsQueued: 21
      },
      Hh = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      th = {
        Block: 0,
        CanChange: 1,
        Rule: 2,
        Area: 3,
        Refused: 6,
        Capture: 12,
        Undos: 13,
        UndoAgeMs: 14,
        AltHeld: 15,
        BreakHeld: 16,
        Words: 17
      },
      fh = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      Xh = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      Kh = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      mh = {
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
      wh = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      lh = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      Ch = 16,
      ih = 524288,
      Yh = 1048576,
      Qh = 8,
      Lh = 1,
      ph = {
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
      dh = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Ih = 6,
      Jh = 1,
      Sh = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      ah = {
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
      Nh = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      gh = {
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
      Fh = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      sh = 4,
      qh = 4,
      zh = 65535,
      ch = {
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
      Dh = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      jh = 88,
      eh = 0,
      Gh = 24,
      yh = 48,
      Ph = 80,
      rh = {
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
      Uh = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Ah = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Mh = {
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
      Eh = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      uh = 65535,
      hb = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      bb = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      Bb = 2,
      xb = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Vb = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      kb = {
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
      Ob = {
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
      vb = {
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
      Zb = 8,
      Rb = {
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
      nb = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  44396: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => th,
      f: () => mh,
      g: () => Kh,
      k: () => fh
    });
    var xh = Bh(23),
      Vh = Bh(44404),
      kh = Bh(42390),
      Oh = Bh(44411),
      vh = Bh(44393),
      Zh = Bh(44414),
      Rh = Bh(44431);

    function nh(hh) {
      var bh, Bh;
      const xh = (0, kh.h)();
      return xh ? null === (bh = (0, Vh.c)(xh.api, hh[0], hh[1], hh[2])) || void 0 === bh || null === (Bh = bh.persisted) || void 0 === Bh ? void 0 : Bh.shared : void 0
    }

    function oh(hh) {
      return `${hh[0]},${hh[1]},${hh[2]}`
    }
    const Wh = new Map;
    let Th = null,
      Hh = 0;

    function th() {
      return Hh
    }

    function fh(hh) {
      const bh = null !== Th && Th.key === oh(hh.pos) ? Th.type : null;
      if (null === bh) return hh;
      let Bh = null;
      if ("Iron" === bh) {
        const {
          cachedPasskey: bh,
          ...xh
        } = Xh(hh.pos);
        Bh = {
          fZ: null !== bh && void 0 !== bh ? bh : [0, 0, 0, 0],
          ...xh
        }
      }
      return {
        ...hh,
        type: bh,
        ironChest: Bh
      }
    }

    function Xh(hh) {
      const bh = nh(hh),
        Bh = null === bh || void 0 === bh ? void 0 : bh.ownerDbId,
        xh = function(hh) {
          var bh;
          let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nh(hh);
          const xh = oh(hh),
            Vh = Wh.get(xh);
          return Vh ? Vh.lastOpened < (null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.passkeyLastUpdated) && void 0 !== bh ? bh : 0) ? (Wh.delete(xh), null) : [...Vh.fZ] : null
        }(hh, bh);
      return void 0 === Bh ? {
        cachedPasskey: xh
      } : {
        ownerDbId: Bh,
        cachedPasskey: xh
      }
    }(0, Rh.f)(Oh.e, (hh => {
      const bh = (0, Zh.c)(Oh.e, hh);
      if (!(0, Zh.b)(bh) || bh.rk) return;
      if (Hh++, !bh.jk || null === bh.yk) return void(Th = null);
      const Bh = oh(bh.yk);
      Th = {
        key: Bh,
        type: bh.Gk
      }, null !== bh.Pk && Wh.set(Bh, {
        fZ: [...bh.Pk],
        lastOpened: Date.now()
      })
    })), (0, Rh.d)((() => {
      Wh.clear(), Th = null, Hh++
    })), (0, Rh.e)((() => {
      xh.i.OW("gameConnectionResumed"), null !== Th && (Th = null, Hh++, xh.i.OW("chestToggleFromServer", !1, !0))
    }));
    const Kh = {
        boardEditRequested: {
          watch: hh => (0, xh.m)("EditBoard", (bh => {
            let {
              pos: Bh
            } = bh;
            if (null === Bh) return void hh(null);
            const xh = (0, kh.h)(),
              Vh = (0, kh.q)();
            xh && Vh && hh(Vh.readBoardToEdit(xh.api, xh.chunks, Bh))
          }))
        },
        ironChestOpenRequested: {
          watch: hh => (0, xh.m)("OpenIronChest", (bh => {
            let {
              pos: Bh
            } = bh;
            hh(function(hh) {
              return {
                pos: hh,
                ...Xh(hh)
              }
            }(Bh))
          }))
        }
      },
      mh = {
        writeOnBoard(hh) {
          var bh;
          let {
            pos: Bh,
            text: xh,
            GZ: Vh,
            textSize: Oh
          } = hh;
          null === (bh = (0, kh.h)()) || void 0 === bh || bh.send(vh.c.UpdateBoard, (0, vh.cb)({
            jZ: Bh,
            eZ: xh,
            GZ: Vh,
            yZ: Oh
          }))
        },
        writeBook(hh) {
          var bh;
          let {
            pages: Bh,
            title: xh,
            published: Vh
          } = hh;
          null === (bh = (0, kh.h)()) || void 0 === bh || bh.send(vh.c.UpdateBook, (0, vh.gb)({
            Zv: Bh,
            Rv: xh,
            nv: Vh
          }))
        },
        writeNameTag(hh) {
          var bh;
          null === (bh = (0, kh.h)()) || void 0 === bh || bh.send(vh.c.UpdateNameTag, hh)
        },
        setCustomLobbyBlock(hh) {
          let {
            pos: bh,
            blockName: Bh
          } = hh;
          const xh = (0, kh.q)(),
            Vh = (0, kh.h)();
          xh && Vh && Vh.send(vh.c.SetCustomLobbyBlock, (0, vh.Q)({
            iZ: xh.blockIdOf(Bh),
            CZ: bh
          }))
        }
      }
  },
  44438: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => oh,
      e: () => Oh,
      f: () => nh
    });
    var xh = Bh(44382),
      Vh = Bh(8378),
      kh = Bh(42390);

    function Oh() {
      var hh;
      const bh = null === (hh = (0, kh.h)()) || void 0 === hh ? void 0 : hh.api.localId;
      return void 0 === bh || bh === xh.dd ? null : String(bh)
    }
    const vh = new Set;
    let Zh = null;

    function Rh() {
      const hh = (0, kh.h)();
      if (null === hh) return;
      let bh = null;
      for (const xh of vh) try {
        xh.follow(hh)
      } catch (Bh) {
        bh ??= {
          error: Bh
        }
      }
      if (null !== bh) throw bh.error
    }

    function nh(hh) {
      let bh = null,
        Bh = null,
        xh = !1;
      const Oh = {
        follow(Vh) {
          if (xh || Vh === bh) return;
          const kh = Bh;
          if (bh = Vh, Bh = null, null === kh || void 0 === kh || kh(), xh) return;
          const Oh = hh(Vh);
          xh ? Oh() : Bh = Oh
        }
      };
      vh.add(Oh), Zh ??= (0, Vh.p)(Rh);
      const nh = () => {
          var hh;
          (xh = !0, vh.delete(Oh), 0 === vh.size) && (null === (hh = Zh) || void 0 === hh || hh(), Zh = null);
          const Vh = Bh;
          bh = null, Bh = null, null === Vh || void 0 === Vh || Vh()
        },
        oh = (0, kh.h)();
      if (null !== oh) try {
        Oh.follow(oh)
      } catch (Wh) {
        throw nh(), Wh
      }
      return nh
    }

    function oh(hh, bh, Bh) {
      return {
        current: () => {
          const Bh = (0, kh.h)();
          return null === Bh ? bh : hh(Bh)()
        },
        watch: bh => nh((xh => {
          const Vh = hh(xh);
          let kh = Vh();
          return bh(kh), Bh((() => {
            const hh = Vh();
            hh !== kh && (kh = hh, bh(hh))
          }))
        }))
      }
    }
  },
  44435: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh
    });
    var xh = Bh(42390),
      Vh = Bh(44438),
      kh = Bh(44440);

    function Oh() {
      var hh, bh;
      return null !== (hh = null === (bh = (0, xh.h)()) || void 0 === bh ? void 0 : bh.itemBridgeSources) && void 0 !== hh ? hh : kh.e
    }

    function vh(hh) {
      return {
        current: () => Oh().states[hh].current(),
        watch: bh => (0, Vh.f)((Bh => {
          const xh = Bh.itemBridgeSources.states[hh];
          return bh(xh.current()), xh.watch(bh)
        }))
      }
    }

    function Zh(hh) {
      return {
        watch: bh => (0, Vh.f)((Bh => Bh.itemBridgeSources.events[hh].watch(bh)))
      }
    }
    const Rh = {
      states: {
        inventory: vh("inventory"),
        hotbar: vh("hotbar"),
        crafting: vh("crafting"),
        heldItemAim: vh("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Zh("hotbarSlotRequested"),
        hotbarScrolled: Zh("hotbarScrolled"),
        numberKeyPressed: Zh("numberKeyPressed"),
        inventoryDropRequested: Zh("inventoryDropRequested"),
        chestToggled: Zh("chestToggled"),
        chestRefreshed: Zh("chestRefreshed"),
        inventorySynced: Zh("inventorySynced"),
        enchantingTableOpened: Zh("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: hh => Oh().commands.selectHotbarSlot(hh),
        removeInventoryItem: hh => Oh().commands.removeInventoryItem(hh),
        swapInventorySlots: hh => Oh().commands.swapInventorySlots(hh),
        moveInventoryItem: hh => Oh().commands.moveInventoryItem(hh),
        quickMoveInventoryItem: hh => Oh().commands.quickMoveInventoryItem(hh),
        closeChest: hh => Oh().commands.closeChest(hh),
        focusCrafting: hh => Oh().commands.focusCrafting(hh),
        craftRecipe: hh => Oh().commands.craftRecipe(hh),
        salvageItem: hh => Oh().commands.salvageItem(hh),
        enchantItem: hh => Oh().commands.enchantItem(hh)
      },
      queries: {
        enchantingOffer: hh => Oh().queries.enchantingOffer(hh)
      }
    }
  },
  44385: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Qh,
      g: () => Yh,
      j: () => Lh,
      k: () => ih,
      l: () => lh
    });
    var xh = Bh(44450),
      Vh = Bh(734),
      kh = Bh(2678),
      Oh = Bh(2692),
      vh = Bh(6797),
      Zh = Bh(42925),
      Rh = Bh(1748),
      nh = Bh(42390),
      oh = Bh(8185),
      Wh = Bh(4835),
      Th = Bh(44393),
      Hh = Bh(44396),
      th = Bh(44435);
    let fh = null;

    function Xh(hh) {
      const bh = new Map,
        Bh = Bh => {
          if ("string" !== typeof Bh) return;
          let xh = bh.get(Bh);
          return void 0 === xh && (xh = hh(Bh), void 0 !== xh && bh.set(Bh, xh)), xh
        };
      return new Proxy({}, {
        get: (hh, bh) => Bh(bh),
        has: (hh, bh) => void 0 !== Bh(bh)
      })
    }

    function Kh(hh) {
      const bh = (0, vh.b)(hh);
      return void 0 !== bh && (0, vh.d)(bh) === hh
    }

    function mh(hh) {
      var bh;
      const Bh = null === (bh = (0, nh.h)()) || void 0 === bh ? void 0 : bh.tables;
      if (void 0 === Bh || !Kh(hh)) return;
      const xh = {
          displayName: Bh.getDisplayName(hh)
        },
        Vh = Bh.getItemStat(hh, "description");
      void 0 !== Vh && null !== Vh && (xh.description = Vh);
      const {
        rootName: kh
      } = Bh.getMetaInfo(hh);
      kh !== hh && (xh.rootName = kh);
      const Oh = Bh.getItemStat(hh, "armourReduction");
      return void 0 !== Oh && null !== Oh && (xh.armourReduction = Oh), xh
    }(0, nh.u)((hh => {
      fh = hh
    }));
    const wh = (0, Oh.d)("DisplayName", "Description");

    function lh() {
      return Boolean(kh.c.get("useInventory") && kh.c.get("useFullInventory"))
    }
    let Ch = null;
    const ih = {
        inventory: function() {
          const hh = th.b.states.inventory;
          let bh = null;
          const Bh = hh => {
            var Bh;
            return null === hh.chest ? hh : ((null === (Bh = bh) || void 0 === Bh ? void 0 : Bh.from) === hh && bh.chestVersion === (0, Hh.e)() || (bh = {
              from: hh,
              chestVersion: (0, Hh.e)(),
              view: {
                ...hh,
                chest: (0, Hh.k)(hh.chest)
              }
            }), bh.view)
          };
          return {
            current: () => Bh(hh.current()),
            watch: bh => hh.watch((hh => {
              bh(Bh(hh))
            }))
          }
        }(),
        crafting: th.b.states.crafting,
        stationItems: {
          current() {
            var hh;
            return (null === (hh = Ch) || void 0 === hh ? void 0 : hh.namesVersion) !== (0, vh.e)() && (Ch = {
              namesVersion: (0, vh.e)(),
              items: {
                enchantable: Xh((hh => {
                  const bh = (0, vh.b)(hh);
                  return void 0 !== bh && null !== fh && fh.enchantmentPerksOf(bh).length > 0 || void 0
                })),
                salvageable: Xh((hh => !(!Kh(hh) || null === (0, Zh.c)(hh)) || void 0))
              }
            }), Ch.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let hh = null;
          const bh = () => {
            var bh;
            return (null === (bh = hh) || void 0 === bh ? void 0 : bh.namesVersion) !== (0, vh.e)() && (hh = {
              namesVersion: (0, vh.e)(),
              infos: Xh(mh)
            }), hh.infos
          };
          return {
            current: bh,
            watch: Bh => (0, Oh.o)((xh => {
              xh.some(wh) && (hh = null, Bh(bh()))
            }))
          }
        }(),
        creativeVisibility: (0, Oh.h)((function() {
          const hh = {};
          for (const Vh of null !== (bh = null === (Bh = fh) || void 0 === Bh ? void 0 : Bh.creativeItemIds()) && void 0 !== bh ? bh : []) {
            var bh, Bh, Oh, Zh;
            const Rh = (0, vh.d)(Vh);
            if (void 0 === Rh) continue;
            const nh = null !== (Oh = kh.c.get((0, xh.e)(Rh, "showInCreativeInven"))) && void 0 !== Oh ? Oh : null === (Zh = fh) || void 0 === Zh ? void 0 : Zh.showInCreativeInvenOf(Vh);
            "boolean" === typeof nh && (hh[Rh] = nh)
          }
          return {
            publicLobby: (0, Vh.t)((0, Rh.c)().lobbyName),
            shownInGame: hh
          }
        }), ["connectedGameChanged"], (0, Oh.d)("ShowInCreativeInven")),
        fullInventory: (0, Oh.h)(lh, [], (0, Oh.f)("useInventory", "useFullInventory"))
      },
      Yh = {
        inventoryDropRequested: th.b.events.inventoryDropRequested,
        chestToggled: th.b.events.chestToggled,
        chestRefreshed: th.b.events.chestRefreshed,
        inventorySynced: th.b.events.inventorySynced,
        enchantingTableOpened: th.b.events.enchantingTableOpened
      },
      Qh = {
        removeInventoryItem: th.b.commands.removeInventoryItem,
        swapInventorySlots: th.b.commands.swapInventorySlots,
        moveInventoryItem: th.b.commands.moveInventoryItem,
        quickMoveInventoryItem: th.b.commands.quickMoveInventoryItem,
        closeChest: th.b.commands.closeChest,
        setInventoryOpen(hh) {
          (0, oh.e)(Wh.z.InventoryOpen, hh ? Wh.z.InventoryOpen : 0)
        },
        focusCrafting: th.b.commands.focusCrafting,
        craftRecipe: th.b.commands.craftRecipe,
        salvageItem: th.b.commands.salvageItem,
        enchantItem: th.b.commands.enchantItem,
        changeIronChestPasskey(hh) {
          var bh;
          let {
            pos: Bh,
            fZ: xh
          } = hh;
          null === (bh = (0, nh.h)()) || void 0 === bh || bh.send(Th.c.ChangeIronChestPasskey, (0, Th.j)({
            yk: Bh,
            fZ: xh
          }))
        },
        openIronChest(hh) {
          var bh;
          let {
            pos: Bh,
            fZ: xh
          } = hh;
          null === (bh = (0, nh.h)()) || void 0 === bh || bh.send(Th.c.OpenIronChest, (0, Th.I)({
            yk: Bh,
            fZ: xh
          }))
        }
      },
      Lh = {
        enchantingOffer: th.b.queries.enchantingOffer
      }
  },
  44404: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Rh,
      f: () => Zh,
      h: () => vh
    });
    var xh = Bh(1535),
      Vh = Bh(44382);
    const kh = new TextDecoder,
      Oh = new TextEncoder;

    function vh(hh, bh) {
      const Bh = hh.queries.entityName(bh);
      if (Bh === Vh.Hc) return;
      const Oh = hh.memoryData(hh.scratch(), 4 + Bh, 4, "entity_name's answer");
      if (!Oh) return;
      const vh = Oh.getUint32(0, !0),
        Zh = kh.decode(new Uint8Array(Oh.buffer, Oh.byteOffset + 4, Bh));
      return (0, xh.c)(Zh, !1, vh === Vh.Vd ? null : vh)
    }

    function Zh(hh, bh, Bh) {
      const xh = Oh.encode(Bh);
      if (xh.length > Vh.ub) return !1;
      const kh = hh.memoryView(Uint8Array, hh.scratch(), xh.length, "has_effect's name");
      return !!kh && (kh.set(xh), 1 === hh.queries.hasEffect(bh, xh.length))
    }

    function Rh(hh, bh, Bh, xh) {
      const Oh = hh.queries.blockData(bh, Bh, xh);
      if (Oh === Vh.Hc) return;
      const vh = hh.memoryView(Uint8Array, hh.scratch(), Oh, "block_data's answer");
      return vh ? JSON.parse(kh.decode(vh)) : void 0
    }
  },
  42340: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      f: () => nh,
      g: () => Oh,
      k: () => Vh,
      m: () => vh,
      q: () => Rh
    });
    class xh extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Vh(hh) {
      return hh instanceof RangeError && /call stack/i.test(hh.message) || hh instanceof Error && "InternalError" === hh.name && /recursion/i.test(hh.message)
    }
    const kh = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Oh(hh) {
      var bh;
      return hh instanceof WebAssembly.RuntimeError || hh instanceof xh || Vh(hh) && kh.test(null !== (bh = hh.stack) && void 0 !== bh ? bh : "")
    }

    function vh(hh, bh) {
      if (Oh(hh)) throw hh;
      console.error(bh, hh)
    }

    function Zh(hh, bh, Bh, Vh, kh) {
      if (bh % Vh !== 0 || bh + Bh > hh.byteLength) throw new xh(`${kh}: ${Bh} bytes at ${bh}, ${Vh}-aligned, outside ${hh.byteLength} bytes of memory`)
    }

    function Rh(hh, bh, Bh, xh, Vh) {
      return 0 === Bh ? null : (Zh(bh, Bh, xh * hh.BYTES_PER_ELEMENT, hh.BYTES_PER_ELEMENT, Vh), new hh(bh, Bh, xh))
    }

    function nh(hh, bh, Bh, xh, Vh) {
      return 0 === bh ? null : (Zh(hh, bh, Bh, xh, Vh), new DataView(hh, bh, Bh))
    }
  },
  42390: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh,
      f: () => Xh,
      h: () => th,
      j: () => fh,
      m: () => Wh,
      n: () => Th,
      q: () => nh,
      u: () => oh,
      w: () => Hh
    });
    class xh extends Error {
      constructor(hh) {
        super(`the join's code did not load: ${hh instanceof Error?hh.message:String(hh)}`, {
          cause: hh
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === hh || void 0 === hh ? void 0 : hh.request
      }
    }
    let Vh = null,
      kh = null,
      Oh = null;
    const vh = [];
    let Zh = null;

    function Rh(hh, bh) {
      try {
        hh(bh)
      } catch (Bh) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Bh)
      }
    }

    function nh() {
      return Zh
    }

    function oh(hh) {
      null === Zh ? vh.push(hh) : Rh(hh, Zh)
    }

    function Wh(hh) {
      return Vh ??= Promise.all([Bh.e(102), Bh.e(139), Bh.e(227), Bh.e(106), Bh.e(265), Bh.e(308), Bh.e(166), Bh.e(291), Bh.e(136), Bh.e(347), Bh.e(348), Bh.e(312), Bh.e(111), Bh.e(113), Bh.e(290), Bh.e(170), Bh.e(269), Bh.e(60), Bh.e(127), Bh.e(349), Bh.e(335), Bh.e(322), Bh.e(307), Bh.e(82)]).then((() => Bh(45768))).then((bh => {
        bh.loadAudio(hh), Zh = bh;
        for (const hh of vh.splice(0)) Rh(hh, bh);
        return bh
      })).catch((hh => {
        throw Vh = null, hh
      })), Vh
    }
    async function Th(hh, bh) {
      try {
        const Bh = await Wh(hh);
        await Bh.loadClientGame(bh)
      } catch (Bh) {
        throw new xh(Bh)
      }
    }

    function Hh(hh, bh) {
      kh = {
        running: hh,
        shell: bh
      }
    }

    function th() {
      return Oh
    }
    async function fh(hh) {
      const bh = kh;
      if ((null === bh || void 0 === bh ? void 0 : bh.running) !== hh) throw new Error("the core's session has ended");
      const Bh = await Wh(bh.shell.audio).catch((hh => {
        throw new xh(hh)
      }));
      if (null !== Oh) return Oh;
      if (kh !== bh || hh.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Oh = Bh.startGameHost(hh, bh.shell), null === Oh) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Oh
    }

    function Xh() {
      null !== Oh && (null !== Zh ? Zh.endGameHost(Oh) : Oh.closeGame()), Oh = null, kh = null
    }
  },
  44450: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      e: () => vh
    });
    var xh = Bh(133),
      Vh = Bh(10368);
    const kh = new Set(Vh.h),
      Oh = new Map;

    function vh(hh, bh) {
      let Bh = Oh.get(bh);
      void 0 === Bh && (Bh = new Map, Oh.set(bh, Bh));
      let Vh = Bh.get(hh);
      return void 0 === Vh && (Vh = `${hh}${(0,xh.m)(bh)}`, Bh.set(hh, Vh)), Vh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);