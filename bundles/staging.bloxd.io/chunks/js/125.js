export const id = 125;
export const ids = [125];
export const modules = {
  8673: (UU, pU, aU) => {
    aU.d(pU, {
      $b: () => JU,
      B: () => ZU,
      Bb: () => nU,
      Dc: () => Ep,
      Eb: () => vU,
      F: () => sp,
      Fc: () => wU,
      G: () => CU,
      Gb: () => DU,
      H: () => bU,
      Ic: () => Up,
      Jb: () => sU,
      Kc: () => pp,
      L: () => zU,
      Lc: () => GU,
      M: () => Hp,
      Nb: () => uU,
      Oc: () => SU,
      Q: () => MU,
      Qb: () => hU,
      Qc: () => Xp,
      Sb: () => FU,
      Sc: () => cU,
      Tc: () => hp,
      U: () => LU,
      Vb: () => RU,
      W: () => dp,
      Wb: () => eU,
      X: () => VU,
      Yb: () => tU,
      _: () => NU,
      ac: () => QU,
      cb: () => YU,
      cc: () => yU,
      e: () => lU,
      fc: () => cp,
      g: () => qU,
      gb: () => dU,
      gc: () => ap,
      i: () => fU,
      jc: () => OU,
      kb: () => HU,
      lb: () => EU,
      lc: () => kU,
      m: () => WU,
      mb: () => XU,
      mc: () => mU,
      oc: () => oU,
      pb: () => BU,
      q: () => rU,
      qc: () => PU,
      rc: () => IU,
      s: () => TU,
      tb: () => Dp,
      uc: () => jU,
      v: () => KU,
      vc: () => iU,
      xb: () => AU,
      z: () => xU,
      zc: () => gU
    });
    const EU = 42,
      cU = 33.333333333333336,
      XU = {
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
      dU = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      HU = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      sU = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      hU = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      DU = {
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
      vU = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      AU = 22,
      nU = {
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
      MU = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      KU = {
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
      VU = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      bU = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      CU = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      rU = {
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
      TU = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      fU = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      WU = 16,
      qU = 524288,
      lU = 1048576,
      RU = 8,
      FU = 1,
      PU = {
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
      IU = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      ZU = 6,
      xU = 1,
      zU = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      BU = {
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
      uU = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      YU = {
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
      NU = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      LU = 4,
      GU = 4,
      SU = 65535,
      iU = {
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
      jU = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      eU = 88,
      QU = 0,
      tU = 24,
      JU = 48,
      yU = 80,
      kU = {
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
      oU = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      gU = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      mU = {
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
      wU = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      OU = 65535,
      Up = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      pp = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      ap = 2,
      Ep = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      cp = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Xp = {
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
      dp = {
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
      Hp = {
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
      sp = 8,
      hp = {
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
      Dp = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  44932: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => KU,
      d: () => fU,
      g: () => TU,
      k: () => bU
    });
    var EU = aU(31),
      cU = aU(44936),
      XU = aU(42927),
      dU = aU(44940),
      HU = aU(44930),
      sU = aU(44945),
      hU = aU(44963);

    function DU(UU) {
      var pU, aU;
      const EU = (0, XU.j)();
      return EU ? null === (pU = (0, cU.c)(EU.api, UU[0], UU[1], UU[2])) || void 0 === pU || null === (aU = pU.persisted) || void 0 === aU ? void 0 : aU.shared : void 0
    }

    function vU(UU) {
      return `${UU[0]},${UU[1]},${UU[2]}`
    }
    const AU = new Map;
    let nU = null,
      MU = 0;

    function KU() {
      return MU
    }

    function VU(UU) {
      var pU;
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DU(UU);
      const EU = vU(UU),
        cU = AU.get(EU);
      return cU ? cU.lastOpened < (null !== (pU = null === aU || void 0 === aU ? void 0 : aU.passkeyLastUpdated) && void 0 !== pU ? pU : 0) ? (AU.delete(EU), null) : [...cU.pH] : null
    }

    function bU(UU) {
      const pU = null !== nU && nU.key === vU(UU.pos) ? nU.type : null;
      if (null === pU) return UU;
      let aU = null;
      if ("Iron" === pU) {
        const {
          cachedPasskey: pU,
          ...EU
        } = CU(UU.pos);
        aU = {
          pH: null !== pU && void 0 !== pU ? pU : [0, 0, 0, 0],
          ...EU
        }
      }
      return {
        ...UU,
        type: pU,
        ironChest: aU
      }
    }

    function CU(UU) {
      const pU = DU(UU),
        aU = null === pU || void 0 === pU ? void 0 : pU.ownerDbId,
        EU = VU(UU, pU);
      return void 0 === aU ? {
        cachedPasskey: EU
      } : {
        ownerDbId: aU,
        cachedPasskey: EU
      }
    }

    function rU(UU) {
      return {
        pos: UU,
        ...CU(UU)
      }
    }(0, hU.p)(dU.b, (UU => {
      const pU = (0, sU.f)(dU.b, UU);
      if (!(0, sU.e)(pU) || pU.Vd) return;
      if (MU++, !pU.vd || null === pU.Md) return void(nU = null);
      const aU = vU(pU.Md);
      nU = {
        key: aU,
        type: pU.nd
      }, null !== pU.Kd && AU.set(aU, {
        pH: [...pU.Kd],
        lastOpened: Date.now()
      })
    })), (0, hU.i)((() => {
      AU.clear(), nU = null, MU++
    })), (0, hU.l)((() => {
      EU.n.Ov("gameConnectionResumed"), null !== nU && (nU = null, MU++, EU.n.Ov("chestToggleFromServer", !1, !0))
    }));
    const TU = {
        boardEditRequested: {
          watch: UU => (0, EU.o)("EditBoard", (pU => {
            let {
              pos: aU
            } = pU;
            if (null === aU) return void UU(null);
            const EU = (0, XU.j)(),
              cU = (0, XU.x)();
            EU && cU && UU(cU.readBoardToEdit(EU.api, EU.chunks, aU))
          }))
        },
        ironChestOpenRequested: {
          watch: UU => (0, EU.o)("OpenIronChest", (pU => {
            let {
              pos: aU
            } = pU;
            UU(rU(aU))
          }))
        }
      },
      fU = {
        writeOnBoard(UU) {
          var pU;
          let {
            pos: aU,
            text: EU,
            Mh: cU,
            textSize: dU
          } = UU;
          null === (pU = (0, XU.j)()) || void 0 === pU || pU.send(HU.c.UpdateBoard, (0, HU.gb)({
            Ah: aU,
            nh: EU,
            Mh: cU,
            Kh: dU
          }))
        },
        writeBook(UU) {
          var pU;
          let {
            pages: aU,
            title: EU,
            published: cU
          } = UU;
          null === (pU = (0, XU.j)()) || void 0 === pU || pU.send(HU.c.UpdateBook, (0, HU.hb)({
            hH: aU,
            DH: EU,
            vH: cU
          }))
        },
        writeNameTag(UU) {
          var pU;
          null === (pU = (0, XU.j)()) || void 0 === pU || pU.send(HU.c.UpdateNameTag, UU)
        },
        setCustomLobbyBlock(UU) {
          let {
            pos: pU,
            blockName: aU
          } = UU;
          const EU = (0, XU.x)(),
            cU = (0, XU.j)();
          EU && cU && cU.send(HU.c.SetCustomLobbyBlock, (0, HU.X)({
            fH: EU.blockIdOf(aU),
            TH: pU
          }))
        }
      }
  },
  44976: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU,
      e: () => dU,
      h: () => DU
    });
    var EU = aU(44920),
      cU = aU(8660),
      XU = aU(42927);

    function dU() {
      var UU;
      const pU = null === (UU = (0, XU.j)()) || void 0 === UU ? void 0 : UU.api.localId;
      return void 0 === pU || pU === EU.id ? null : String(pU)
    }
    const HU = new Set;
    let sU = null;

    function hU() {
      const UU = (0, XU.j)();
      if (null === UU) return;
      let pU = null;
      for (const EU of HU) try {
        EU.follow(UU)
      } catch (aU) {
        pU ??= {
          error: aU
        }
      }
      if (null !== pU) throw pU.error
    }

    function DU(UU) {
      let pU = null,
        aU = null,
        EU = !1;
      const dU = {
        follow(cU) {
          if (EU || cU === pU) return;
          const XU = aU;
          if (pU = cU, aU = null, null === XU || void 0 === XU || XU(), EU) return;
          const dU = UU(cU);
          EU ? dU() : aU = dU
        }
      };
      HU.add(dU), sU ??= (0, cU.A)(hU);
      const DU = () => {
          var UU;
          (EU = !0, HU.delete(dU), 0 === HU.size) && (null === (UU = sU) || void 0 === UU || UU(), sU = null);
          const cU = aU;
          pU = null, aU = null, null === cU || void 0 === cU || cU()
        },
        vU = (0, XU.j)();
      if (null !== vU) try {
        dU.follow(vU)
      } catch (AU) {
        throw DU(), AU
      }
      return DU
    }

    function vU(UU, pU, aU) {
      return {
        current: () => {
          const aU = (0, XU.j)();
          return null === aU ? pU : UU(aU)()
        },
        watch: pU => DU((EU => {
          const cU = UU(EU);
          let XU = cU();
          return pU(XU), aU((() => {
            const UU = cU();
            UU !== XU && (XU = UU, pU(UU))
          }))
        }))
      }
    }
  },
  44967: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU
    });
    var EU = aU(42927),
      cU = aU(44976),
      XU = aU(44984);

    function dU() {
      var UU, pU;
      return null !== (UU = null === (pU = (0, EU.j)()) || void 0 === pU ? void 0 : pU.itemBridgeSources) && void 0 !== UU ? UU : XU.e
    }

    function HU(UU) {
      return {
        current: () => dU().states[UU].current(),
        watch: pU => (0, cU.h)((aU => {
          const EU = aU.itemBridgeSources.states[UU];
          return pU(EU.current()), EU.watch(pU)
        }))
      }
    }

    function sU(UU) {
      return {
        watch: pU => (0, cU.h)((aU => aU.itemBridgeSources.events[UU].watch(pU)))
      }
    }
    const hU = {
      states: {
        inventory: HU("inventory"),
        hotbar: HU("hotbar"),
        crafting: HU("crafting"),
        heldItemAim: HU("heldItemAim")
      },
      events: {
        hotbarSlotRequested: sU("hotbarSlotRequested"),
        hotbarScrolled: sU("hotbarScrolled"),
        numberKeyPressed: sU("numberKeyPressed"),
        inventoryDropRequested: sU("inventoryDropRequested"),
        chestToggled: sU("chestToggled"),
        chestRefreshed: sU("chestRefreshed"),
        inventorySynced: sU("inventorySynced"),
        enchantingTableOpened: sU("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: UU => dU().commands.selectHotbarSlot(UU),
        removeInventoryItem: UU => dU().commands.removeInventoryItem(UU),
        swapInventorySlots: UU => dU().commands.swapInventorySlots(UU),
        moveInventoryItem: UU => dU().commands.moveInventoryItem(UU),
        quickMoveInventoryItem: UU => dU().commands.quickMoveInventoryItem(UU),
        closeChest: UU => dU().commands.closeChest(UU),
        focusCrafting: UU => dU().commands.focusCrafting(UU),
        craftRecipe: UU => dU().commands.craftRecipe(UU),
        salvageItem: UU => dU().commands.salvageItem(UU),
        enchantItem: UU => dU().commands.enchantItem(UU)
      },
      queries: {
        enchantingOffer: UU => dU().queries.enchantingOffer(UU)
      }
    }
  },
  44928: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => RU,
      d: () => lU,
      h: () => FU,
      i: () => qU,
      l: () => fU
    });
    var EU = aU(44992),
      cU = aU(768),
      XU = aU(2791),
      dU = aU(2801),
      HU = aU(7096),
      sU = aU(43478),
      hU = aU(1846),
      DU = aU(42927),
      vU = aU(8477),
      AU = aU(5061),
      nU = aU(44930),
      MU = aU(44932),
      KU = aU(44967);
    let VU = null;

    function bU(UU) {
      const pU = new Map,
        aU = aU => {
          if ("string" !== typeof aU) return;
          let EU = pU.get(aU);
          return void 0 === EU && (EU = UU(aU), void 0 !== EU && pU.set(aU, EU)), EU
        };
      return new Proxy({}, {
        get: (UU, pU) => aU(pU),
        has: (UU, pU) => void 0 !== aU(pU)
      })
    }

    function CU(UU) {
      const pU = (0, HU.e)(UU);
      return void 0 !== pU && (0, HU.h)(pU) === UU
    }

    function rU(UU) {
      var pU;
      const aU = null === (pU = (0, DU.j)()) || void 0 === pU ? void 0 : pU.tables;
      if (void 0 === aU || !CU(UU)) return;
      const EU = {
          displayName: aU.getDisplayName(UU)
        },
        cU = aU.getItemStat(UU, "description");
      void 0 !== cU && null !== cU && (EU.description = cU);
      const {
        rootName: XU
      } = aU.getMetaInfo(UU);
      XU !== UU && (EU.rootName = XU);
      const dU = aU.getItemStat(UU, "armourReduction");
      return void 0 !== dU && null !== dU && (EU.armourReduction = dU), EU
    }(0, DU.z)((UU => {
      VU = UU
    }));
    const TU = (0, dU.f)("DisplayName", "Description");

    function fU() {
      return Boolean(XU.e.get("useInventory") && XU.e.get("useFullInventory"))
    }
    let WU = null;
    const qU = {
        inventory: function() {
          const UU = KU.e.states.inventory;
          let pU = null;
          const aU = UU => {
            var aU;
            return null === UU.chest ? UU : ((null === (aU = pU) || void 0 === aU ? void 0 : aU.from) === UU && pU.chestVersion === (0, MU.c)() || (pU = {
              from: UU,
              chestVersion: (0, MU.c)(),
              view: {
                ...UU,
                chest: (0, MU.k)(UU.chest)
              }
            }), pU.view)
          };
          return {
            current: () => aU(UU.current()),
            watch: pU => UU.watch((UU => {
              pU(aU(UU))
            }))
          }
        }(),
        crafting: KU.e.states.crafting,
        stationItems: {
          current() {
            var UU;
            return (null === (UU = WU) || void 0 === UU ? void 0 : UU.namesVersion) !== (0, HU.k)() && (WU = {
              namesVersion: (0, HU.k)(),
              items: {
                enchantable: bU((UU => {
                  const pU = (0, HU.e)(UU);
                  return void 0 !== pU && null !== VU && VU.enchantmentPerksOf(pU).length > 0 || void 0
                })),
                salvageable: bU((UU => !(!CU(UU) || null === (0, sU.b)(UU)) || void 0))
              }
            }), WU.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let UU = null;
          const pU = () => {
            var pU;
            return (null === (pU = UU) || void 0 === pU ? void 0 : pU.namesVersion) !== (0, HU.k)() && (UU = {
              namesVersion: (0, HU.k)(),
              infos: bU(rU)
            }), UU.infos
          };
          return {
            current: pU,
            watch: aU => (0, dU.r)((EU => {
              EU.some(TU) && (UU = null, aU(pU()))
            }))
          }
        }(),
        creativeVisibility: (0, dU.m)((function() {
          const UU = {};
          for (const cU of null !== (pU = null === (aU = VU) || void 0 === aU ? void 0 : aU.creativeItemIds()) && void 0 !== pU ? pU : []) {
            var pU, aU, dU, sU;
            const hU = (0, HU.h)(cU);
            if (void 0 === hU) continue;
            const DU = null !== (dU = XU.e.get((0, EU.d)(hU, "showInCreativeInven"))) && void 0 !== dU ? dU : null === (sU = VU) || void 0 === sU ? void 0 : sU.showInCreativeInvenOf(cU);
            "boolean" === typeof DU && (UU[hU] = DU)
          }
          return {
            publicLobby: (0, cU.y)((0, hU.b)().lobbyName),
            shownInGame: UU
          }
        }), ["connectedGameChanged"], (0, dU.f)("ShowInCreativeInven")),
        fullInventory: (0, dU.m)(fU, [], (0, dU.j)("useInventory", "useFullInventory"))
      },
      lU = {
        inventoryDropRequested: KU.e.events.inventoryDropRequested,
        chestToggled: KU.e.events.chestToggled,
        chestRefreshed: KU.e.events.chestRefreshed,
        inventorySynced: KU.e.events.inventorySynced,
        enchantingTableOpened: KU.e.events.enchantingTableOpened
      },
      RU = {
        removeInventoryItem: KU.e.commands.removeInventoryItem,
        swapInventorySlots: KU.e.commands.swapInventorySlots,
        moveInventoryItem: KU.e.commands.moveInventoryItem,
        quickMoveInventoryItem: KU.e.commands.quickMoveInventoryItem,
        closeChest: KU.e.commands.closeChest,
        setInventoryOpen(UU) {
          (0, vU.i)(AU.s.InventoryOpen, UU ? AU.s.InventoryOpen : 0)
        },
        focusCrafting: KU.e.commands.focusCrafting,
        craftRecipe: KU.e.commands.craftRecipe,
        salvageItem: KU.e.commands.salvageItem,
        enchantItem: KU.e.commands.enchantItem,
        changeIronChestPasskey(UU) {
          var pU;
          let {
            pos: aU,
            pH: EU
          } = UU;
          null === (pU = (0, DU.j)()) || void 0 === pU || pU.send(nU.c.ChangeIronChestPasskey, (0, nU.n)({
            Md: aU,
            pH: EU
          }))
        },
        openIronChest(UU) {
          var pU;
          let {
            pos: aU,
            pH: EU
          } = UU;
          null === (pU = (0, DU.j)()) || void 0 === pU || pU.send(nU.c.OpenIronChest, (0, nU.O)({
            Md: aU,
            pH: EU
          }))
        }
      },
      FU = {
        enchantingOffer: KU.e.queries.enchantingOffer
      }
  },
  44936: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => hU,
      e: () => sU,
      i: () => HU
    });
    var EU = aU(1641),
      cU = aU(44920);
    const XU = new TextDecoder,
      dU = new TextEncoder;

    function HU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const dU = UU.queries.entityName(pU);
      if (dU === cU.Tc) return;
      const HU = UU.memoryData(UU.scratch(), 4 + dU, 4, "entity_name's answer");
      if (!HU) return;
      const sU = HU.getUint32(0, !0),
        hU = XU.decode(new Uint8Array(HU.buffer, HU.byteOffset + 4, dU));
      return (0, EU.b)(hU, aU, sU === cU.ke ? null : sU)
    }

    function sU(UU, pU, aU) {
      const EU = dU.encode(aU);
      if (EU.length > cU.Cb) return !1;
      const XU = UU.memoryView(Uint8Array, UU.scratch(), EU.length, "has_effect's name");
      return !!XU && (XU.set(EU), 1 === UU.queries.hasEffect(pU, EU.length))
    }

    function hU(UU, pU, aU, EU) {
      const dU = UU.queries.blockData(pU, aU, EU);
      if (dU === cU.Tc) return;
      const HU = UU.memoryView(Uint8Array, UU.scratch(), dU, "block_data's answer");
      return HU ? JSON.parse(XU.decode(HU)) : void 0
    }
  },
  42873: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU,
      g: () => DU,
      h: () => dU,
      l: () => cU,
      m: () => HU,
      o: () => hU
    });
    class EU extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function cU(UU) {
      return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
    }
    const XU = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function dU(UU) {
      var pU;
      return UU instanceof WebAssembly.RuntimeError || UU instanceof EU || cU(UU) && XU.test(null !== (pU = UU.stack) && void 0 !== pU ? pU : "")
    }

    function HU(UU, pU) {
      if (dU(UU)) throw UU;
      console.error(pU, UU)
    }

    function sU(UU, pU, aU, cU, XU) {
      if (pU % cU !== 0 || pU + aU > UU.byteLength) throw new EU(`${XU}: ${aU} bytes at ${pU}, ${cU}-aligned, outside ${UU.byteLength} bytes of memory`)
    }

    function hU(UU, pU, aU, EU, cU) {
      return 0 === aU ? null : (sU(pU, aU, EU * UU.BYTES_PER_ELEMENT, UU.BYTES_PER_ELEMENT, cU), new UU(pU, aU, EU))
    }

    function DU(UU, pU, aU, EU, cU) {
      return 0 === pU ? null : (sU(UU, pU, aU, EU, cU), new DataView(UU, pU, aU))
    }
  },
  42927: (UU, pU, aU) => {
    aU.d(pU, {
      D: () => MU,
      d: () => EU,
      f: () => bU,
      j: () => KU,
      m: () => VU,
      q: () => AU,
      t: () => nU,
      x: () => DU,
      z: () => vU
    });
    class EU extends Error {
      constructor(UU) {
        super(`the join's code did not load: ${UU instanceof Error?UU.message:String(UU)}`, {
          cause: UU
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === UU || void 0 === UU ? void 0 : UU.request
      }
    }
    let cU = null,
      XU = null,
      dU = null;
    const HU = [];
    let sU = null;

    function hU(UU, pU) {
      try {
        UU(pU)
      } catch (aU) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", aU)
      }
    }

    function DU() {
      return sU
    }

    function vU(UU) {
      null === sU ? HU.push(UU) : hU(UU, sU)
    }

    function AU(UU) {
      return cU ??= Promise.all([aU.e(103), aU.e(102), aU.e(140), aU.e(230), aU.e(107), aU.e(268), aU.e(311), aU.e(166), aU.e(294), aU.e(137), aU.e(315), aU.e(293), aU.e(351), aU.e(352), aU.e(113), aU.e(114), aU.e(170), aU.e(272), aU.e(60), aU.e(128), aU.e(353), aU.e(339), aU.e(325), aU.e(310), aU.e(193), aU.e(82)]).then((() => aU(46344))).then((pU => {
        pU.loadAudio(UU), sU = pU;
        for (const UU of HU.splice(0)) hU(UU, pU);
        return pU
      })).catch((UU => {
        throw cU = null, UU
      })), cU
    }
    async function nU(UU, pU) {
      try {
        const aU = await AU(UU);
        await aU.loadClientGame(pU)
      } catch (aU) {
        throw new EU(aU)
      }
    }

    function MU(UU, pU) {
      XU = {
        running: UU,
        shell: pU
      }
    }

    function KU() {
      return dU
    }
    async function VU(UU) {
      const pU = XU;
      if ((null === pU || void 0 === pU ? void 0 : pU.running) !== UU) throw new Error("the core's session has ended");
      const aU = await AU(pU.shell.audio).catch((UU => {
        throw new EU(UU)
      }));
      if (null !== dU) return dU;
      if (XU !== pU || UU.isStopped) throw new Error("the core stopped while the game code loaded");
      if (dU = aU.startGameHost(UU, pU.shell), null === dU) throw new Error("the core's shared tables didn't read, so the game can't start");
      return dU
    }

    function bU() {
      null !== dU && (null !== sU ? sU.endGameHost(dU) : dU.closeGame()), dU = null, XU = null
    }
  },
  44992: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      d: () => HU
    });
    var EU = aU(153),
      cU = aU(10695);
    const XU = new Set(cU.l),
      dU = new Map;

    function HU(UU, pU) {
      let aU = dU.get(pU);
      void 0 === aU && (aU = new Map, dU.set(pU, aU));
      let cU = aU.get(UU);
      return void 0 === cU && (cU = `${UU}${(0,EU.s)(pU)}`, aU.set(UU, cU)), cU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);