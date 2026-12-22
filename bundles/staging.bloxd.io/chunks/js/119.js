export const id = 119;
export const ids = [119, 120];
export const modules = {
  7760: (FF, LF, yF) => {
    yF.d(LF, {
      $: () => XF,
      $b: () => YF,
      A: () => JF,
      B: () => nF,
      C: () => LL,
      D: () => PF,
      Db: () => oF,
      E: () => kF,
      F: () => ZF,
      G: () => pF,
      Gb: () => lF,
      Hb: () => sF,
      J: () => EF,
      Lb: () => aF,
      M: () => UF,
      N: () => tF,
      Nb: () => RF,
      O: () => UL,
      Q: () => AF,
      R: () => CF,
      Rb: () => KF,
      S: () => rF,
      Sb: () => WF,
      V: () => NF,
      Vb: () => SF,
      Y: () => uF,
      Zb: () => iF,
      _b: () => OF,
      b: () => QF,
      bc: () => xF,
      cb: () => HF,
      dc: () => IF,
      e: () => vF,
      eb: () => wF,
      f: () => bF,
      gb: () => MF,
      gc: () => DF,
      i: () => GF,
      ib: () => cF,
      kc: () => FL,
      lb: () => hF,
      m: () => eF,
      ob: () => zF,
      oc: () => VF,
      pb: () => mF,
      q: () => gF,
      s: () => qF,
      sc: () => VL,
      t: () => EL,
      tb: () => BF,
      u: () => fF,
      ub: () => dF,
      w: () => yL,
      yb: () => TF,
      zb: () => jF
    });
    const EF = 38,
      VF = 33.333333333333336,
      UF = {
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
      ZF = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      pF = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      uF = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      HF = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      NF = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      rF = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      AF = 18,
      CF = {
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
      JF = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      GF = {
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
      eF = {
        Low: 0,
        Default: 1,
        High: 2
      },
      bF = 16,
      vF = 262144,
      QF = 524288,
      MF = 8,
      wF = 1,
      aF = {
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
      RF = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      qF = 6,
      gF = 1,
      fF = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      tF = {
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
      XF = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      kF = {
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
      PF = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      nF = 4,
      IF = 4,
      DF = 65535,
      WF = {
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
      KF = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      cF = 88,
      mF = 0,
      hF = 24,
      zF = 48,
      BF = 80,
      oF = {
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
      sF = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      SF = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      lF = {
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
      OF = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      jF = 65535,
      YF = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      xF = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      TF = 2,
      iF = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      dF = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      FL = {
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
      yL = {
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
      EL = 8,
      VL = {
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
      UL = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7751: (FF, LF, yF) => {
    yF.d(LF, {
      Bb: () => EF.J,
      Be: () => YF,
      Cd: () => EF.Rb,
      D: () => qF,
      Dc: () => aF,
      Dd: () => EF.Sb,
      De: () => KF,
      Ed: () => EF.Vb,
      F: () => EF.t,
      Fb: () => EF.M,
      G: () => GL,
      Gc: () => uL,
      Hd: () => EF._b,
      He: () => WF,
      Ib: () => BF,
      Id: () => EF.$b,
      J: () => kF,
      Jc: () => MF,
      Kd: () => EF.bc,
      L: () => ZF,
      Lb: () => pL,
      Lc: () => JL,
      Le: () => DF,
      M: () => IF,
      Nb: () => NF,
      Nd: () => AF,
      Oe: () => uF,
      Pc: () => VF.j,
      Q: () => eL,
      Qe: () => cF,
      Rb: () => EF.N,
      Rd: () => tF,
      Sc: () => vF,
      Tb: () => SF,
      U: () => iF,
      Ue: () => QL,
      Vb: () => LL,
      Vc: () => UL,
      Vd: () => EF.dc,
      Wb: () => TF,
      Xd: () => EF.gc,
      Xe: () => JF,
      Y: () => EF.w,
      Yd: () => EF.oc,
      Zc: () => EF.ib,
      _: () => HF,
      _b: () => EF.Q,
      _c: () => EF.lb,
      _d: () => UF,
      ab: () => EF.A,
      ae: () => bF,
      be: () => NL,
      cc: () => yL,
      cd: () => EF.ob,
      ce: () => zF,
      db: () => FL,
      e: () => EF.b,
      ee: () => oF,
      f: () => EF.e,
      fc: () => VL,
      fd: () => EF.pb,
      ge: () => hF,
      h: () => EF.f,
      hb: () => EF.B,
      hd: () => EF.tb,
      ic: () => EF.R,
      id: () => EF.zb,
      jc: () => AL,
      kb: () => xF,
      kd: () => bL,
      ke: () => lF,
      l: () => EL,
      lb: () => EF.E,
      mc: () => EF.Y,
      nc: () => VF.e,
      nd: () => CL,
      o: () => eF,
      oc: () => gF,
      p: () => EF.i,
      pb: () => EF.F,
      pe: () => sF,
      qc: () => mF,
      qd: () => ZL,
      qe: () => jF,
      rb: () => EF.G,
      sd: () => EF.Db,
      t: () => EF.m,
      tb: () => rF,
      tc: () => PF,
      te: () => OF,
      v: () => GF,
      ve: () => HL,
      w: () => rL,
      wd: () => EF.Gb,
      xb: () => QF,
      xc: () => XF,
      xd: () => EF.Hb,
      xe: () => vL,
      yc: () => EF.$,
      ye: () => wF,
      z: () => fF,
      zc: () => nF,
      zd: () => dF
    });
    var EF = yF(7760),
      VF = yF(4195);
    const UF = Math.round(1e3 / EF.oc),
      ZF = 4,
      pF = 2;

    function uF() {
      return crypto.getRandomValues(new Uint32Array(pF))
    }
    const HF = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      NF = 16,
      rF = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      AF = 3,
      CF = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function JF(FF) {
      return (FF.nametagsHidden ? RF.NametagsHidden : 0) | (FF.crouchToggle ? RF.CrouchToggle : 0) | (FF.bhopDisabled ? RF.BhopDisabled : 0) | (FF.disableBobbing ? RF.DisableBobbing : 0) | (FF.ezTowering ? RF.EzTowering | RF.EzTowerJump : 0) | (FF.ezBridging ? RF.EzBridging : 0) | (FF.showChunkBorders ? RF.ShowChunkBorders : 0) | (FF.touchWalk ? RF.TouchWalk : 0) | (FF.edgeGuard ? RF.EdgeGuard : 0) | (FF.plainOthers ? RF.PlainOthers : 0)
    }
    const GF = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      eF = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      bF = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      vF = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      QF = 5,
      MF = 4294967295;

    function wF(FF) {
      const LF = {
        off: 0,
        lit: CF.CellLight,
        all: CF.CellLight | CF.CellLightUnlit
      } [FF.cellLight];
      return (FF.showFog ? CF.ShowFog : 0) | (FF.lighting ? CF.Lighting : 0) | (FF.chunkFade ? CF.ChunkFade : 0) | LF
    }
    const aF = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      RF = {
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
      qF = {
        Release: 1,
        KeepTouches: 2
      },
      gF = {
        Point: 1,
        Stamped: 2
      },
      fF = {
        Add: 1,
        Clear: 2
      },
      tF = 1,
      XF = 8,
      kF = 16777215,
      PF = 4,
      nF = {
        Resume: 1
      },
      IF = {
        Held: 1
      };

    function DF(FF, LF) {
      return (FF | LF << 8) >>> 0
    }

    function WF(FF) {
      return 255 & FF
    }

    function KF(FF) {
      return FF >>> 8
    }

    function cF(FF) {
      return FF + 3 & -4
    }
    const mF = 16777216,
      hF = 20;
    const zF = 8,
      BF = 8,
      oF = 16777216,
      sF = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      SF = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      lF = 16,
      OF = {
        Lost: 0,
        Gone: 1
      },
      jF = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function YF(FF) {
      return FF === jF.WorldgenSeed || FF === jF.Generate
    }
    const xF = 4,
      TF = 99,
      iF = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      dF = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      FL = {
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
      yL = 12,
      EL = 16,
      VL = 4,
      UL = 12,
      ZL = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      pL = 4,
      uL = 8,
      HL = 8,
      NL = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      rL = {
        Crit: 1,
        HitSelf: 2
      },
      AL = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      CL = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      JL = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      GL = 12,
      eL = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      bL = 67108864;

    function vL(FF) {
      for (const [LF, yF] of Object.entries(EF.w))
        if (yF === FF) return LF;
      return `Unknown${FF}`
    }

    function QL(FF) {
      return {
        status: FF[EF.M.Status],
        lastError: FF[EF.M.LastError],
        lastErrorDetail: FF[EF.M.LastErrorDetail],
        errorCount: FF[EF.M.ErrorCount],
        frameIndex: FF[EF.M.FrameIndex],
        tickIndex: FF[EF.M.TickIndex],
        renderPending: FF[EF.M.RenderPending],
        firstView: FF[EF.M.FirstView],
        chunksCancelled: FF[EF.M.ChunksCancelled]
      }
    }
  },
  7747: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      e: () => UF,
      i: () => VF
    });
    var EF = yF(7751);

    function VF(FF) {
      return "none" !== FF
    }

    function UF(FF, LF) {
      if (!FF) return "none";
      switch (LF) {
        case EF.rb.Drawn:
          return "drawn";
        case EF.rb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function ZF(FF) {
      return "drawn" === FF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);