export const id = 119;
export const ids = [119, 120];
export const modules = {
  7679: (II, LI, eI) => {
    eI.d(LI, {
      $: () => yI,
      B: () => LL,
      Bb: () => EI,
      Bc: () => XL,
      Db: () => oI,
      F: () => nI,
      Hb: () => bI,
      I: () => lI,
      Ib: () => tI,
      Jb: () => xI,
      K: () => KI,
      Kb: () => RI,
      M: () => SI,
      Ob: () => YI,
      P: () => AI,
      R: () => aI,
      S: () => WI,
      Sb: () => CI,
      Tb: () => wI,
      U: () => aL,
      Ub: () => ZI,
      Y: () => TI,
      Yb: () => NI,
      _: () => HI,
      _b: () => rI,
      ac: () => kI,
      bb: () => uI,
      d: () => pI,
      db: () => fI,
      ec: () => qI,
      f: () => hI,
      gb: () => FI,
      h: () => BI,
      i: () => cI,
      ic: () => gI,
      jb: () => GI,
      k: () => JI,
      mb: () => dI,
      mc: () => PI,
      o: () => UI,
      ob: () => zI,
      oc: () => OI,
      p: () => mI,
      q: () => AL,
      qb: () => jI,
      rb: () => iI,
      s: () => sI,
      sc: () => MI,
      v: () => eL,
      vb: () => VI,
      vc: () => IL,
      w: () => vI,
      x: () => DI,
      yb: () => QI,
      zc: () => XI
    });
    const AI = 38,
      XI = 33.333333333333336,
      aI = {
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
      KI = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      SI = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      fI = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      GI = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      uI = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      yI = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      TI = 18,
      HI = {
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
      vI = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      cI = {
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
      JI = {
        Low: 0,
        Default: 1,
        High: 2
      },
      BI = 16,
      hI = 262144,
      pI = 524288,
      zI = 8,
      dI = 1,
      CI = {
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
      wI = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      mI = 6,
      UI = 1,
      sI = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      WI = {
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
      FI = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      lI = {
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
      nI = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      DI = 4,
      OI = 4,
      MI = 65535,
      NI = {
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
      ZI = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      jI = 88,
      QI = 0,
      iI = 24,
      VI = 48,
      EI = 80,
      xI = {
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
      YI = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      rI = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      RI = {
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
      qI = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      tI = 65535,
      gI = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      PI = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      bI = 2,
      kI = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      oI = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      IL = {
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
      LL = {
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
      eL = {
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
      AL = 8,
      XL = {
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
      aL = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7670: (II, LI, eI) => {
    eI.d(LI, {
      $b: () => nI,
      $d: () => hL,
      Ab: () => SL,
      B: () => sI,
      Bc: () => AI.yb,
      Bd: () => uL,
      C: () => mI,
      Cb: () => uI,
      Cc: () => AI.Bb,
      Eb: () => AI.S,
      Ec: () => AI.Ib,
      Ed: () => VI,
      F: () => AI.q,
      Fc: () => BL,
      Fd: () => xI,
      Hb: () => rI,
      Hc: () => HL,
      Hd: () => iI,
      J: () => cL,
      Jb: () => LL,
      K: () => lI,
      Kc: () => KL,
      Lb: () => bI,
      Lc: () => AI.Jb,
      Ld: () => RI,
      Mb: () => AI.Y,
      N: () => KI,
      Nb: () => eL,
      Nc: () => AI.Kb,
      Oc: () => AI.Ob,
      P: () => OI,
      Pb: () => XL,
      Pc: () => oI,
      R: () => JL,
      Rb: () => AI._,
      S: () => kI,
      Sb: () => TL,
      Sc: () => AI.Ub,
      Sd: () => YI,
      Ub: () => AI.db,
      Vc: () => AI.Yb,
      Vd: () => tI,
      W: () => AI.v,
      Wd: () => qI,
      Xb: () => XI.f,
      Xc: () => AI._b,
      Z: () => GI,
      Zb: () => UI,
      Zc: () => AI.ec,
      _: () => AI.w,
      _b: () => QI,
      _d: () => GL,
      ae: () => dI,
      bb: () => IL,
      bc: () => FI,
      bd: () => AI.ic,
      be: () => gI,
      cb: () => AI.x,
      cc: () => AI.gb,
      d: () => AI.d,
      db: () => PI,
      ec: () => DI,
      fd: () => AI.mc,
      fe: () => ZI,
      g: () => AI.f,
      gb: () => AI.I,
      gc: () => CI,
      h: () => AI.h,
      hd: () => TI,
      ib: () => AI.K,
      id: () => WI,
      jc: () => fL,
      je: () => NI,
      k: () => AL,
      ke: () => MI,
      lc: () => zI,
      ld: () => AI.oc,
      mb: () => AI.M,
      me: () => fI,
      n: () => JI,
      nb: () => yI,
      ob: () => pI,
      oc: () => vL,
      pc: () => XI.k,
      pd: () => AI.sc,
      q: () => AI.i,
      qd: () => AI.zc,
      qe: () => jI,
      r: () => AI.k,
      rb: () => AI.P,
      se: () => pL,
      tb: () => AI.R,
      tc: () => hI,
      u: () => cI,
      uc: () => aL,
      ud: () => aI,
      vc: () => AI.qb,
      ve: () => vI,
      xb: () => EI,
      xc: () => AI.rb,
      y: () => yL,
      yc: () => AI.vb,
      yd: () => BI
    });
    var AI = eI(7679),
      XI = eI(4100);
    const aI = Math.round(1e3 / AI.zc),
      KI = 4,
      SI = 2;

    function fI() {
      return crypto.getRandomValues(new Uint32Array(SI))
    }
    const GI = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      uI = 16,
      yI = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      TI = 3,
      HI = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function vI(II) {
      return (II.nametagsHidden ? wI.NametagsHidden : 0) | (II.crouchToggle ? wI.CrouchToggle : 0) | (II.bhopDisabled ? wI.BhopDisabled : 0) | (II.disableBobbing ? wI.DisableBobbing : 0) | (II.ezTowering ? wI.EzTowering | wI.EzTowerJump : 0) | (II.ezBridging ? wI.EzBridging : 0) | (II.showChunkBorders ? wI.ShowChunkBorders : 0) | (II.touchWalk ? wI.TouchWalk : 0) | (II.edgeGuard ? wI.EdgeGuard : 0) | (II.plainOthers ? wI.PlainOthers : 0)
    }
    const cI = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      JI = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      BI = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      hI = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      pI = 5,
      zI = 4294967295;

    function dI(II) {
      const LI = {
        off: 0,
        lit: HI.CellLight,
        all: HI.CellLight | HI.CellLightUnlit
      } [II.cellLight];
      return (II.showFog ? HI.ShowFog : 0) | (II.lighting ? HI.Lighting : 0) | (II.chunkFade ? HI.ChunkFade : 0) | LI
    }
    const CI = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      wI = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        PlainOthers: 2048,
        All: 4095
      },
      mI = {
        Release: 1,
        KeepTouches: 2
      },
      UI = {
        Point: 1,
        Stamped: 2
      },
      sI = {
        Add: 1,
        Clear: 2
      },
      WI = 1,
      FI = 8,
      lI = 16777215,
      nI = 4,
      DI = {
        Resume: 1
      },
      OI = {
        Held: 1
      };

    function MI(II, LI) {
      return (II | LI << 8) >>> 0
    }

    function NI(II) {
      return 255 & II
    }

    function ZI(II) {
      return II >>> 8
    }

    function jI(II) {
      return II + 3 & -4
    }
    const QI = 16777216,
      iI = 20;
    const VI = 8,
      EI = 8,
      xI = 16777216,
      YI = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      rI = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      RI = 16,
      qI = {
        Lost: 0,
        Gone: 1
      },
      tI = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function gI(II) {
      return II === tI.WorldgenSeed || II === tI.Generate
    }
    const PI = 4,
      bI = 99,
      kI = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      oI = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      IL = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      LL = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      eL = 12,
      AL = 16,
      XL = 4,
      aL = 12,
      KL = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      SL = 4,
      fL = 8,
      GL = 8,
      uL = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      yL = {
        Crit: 1,
        HitSelf: 2
      },
      TL = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      HL = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      vL = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      cL = 12,
      JL = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      BL = 67108864;

    function hL(II) {
      for (const [LI, eI] of Object.entries(AI.v))
        if (eI === II) return LI;
      return `Unknown${II}`
    }

    function pL(II) {
      return {
        status: II[AI.R.Status],
        lastError: II[AI.R.LastError],
        lastErrorDetail: II[AI.R.LastErrorDetail],
        errorCount: II[AI.R.ErrorCount],
        frameIndex: II[AI.R.FrameIndex],
        tickIndex: II[AI.R.TickIndex],
        renderPending: II[AI.R.RenderPending],
        firstView: II[AI.R.FirstView],
        chunksCancelled: II[AI.R.ChunksCancelled]
      }
    }
  },
  7667: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      c: () => aI,
      f: () => XI
    });
    var AI = eI(7670);

    function XI(II) {
      return "none" !== II
    }

    function aI(II, LI) {
      if (!II) return "none";
      switch (LI) {
        case AI.mb.Drawn:
          return "drawn";
        case AI.mb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function KI(II) {
      return "drawn" === II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);