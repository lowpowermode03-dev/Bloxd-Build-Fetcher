export const id = 124;
export const ids = [124];
export const modules = {
  8710: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => kF,
      Ab: () => mC,
      B: () => fC,
      Bb: () => lC,
      Bc: () => FF,
      C: () => JC,
      Db: () => eC,
      Dc: () => hC,
      F: () => EC,
      Fc: () => TC,
      G: () => yF,
      Gc: () => cF,
      H: () => NC,
      Hb: () => LC,
      I: () => dC,
      Ic: () => wC,
      J: () => gF,
      Jb: () => sC,
      Kb: () => wF,
      Lc: () => GF,
      N: () => tC,
      Ob: () => zF,
      P: () => qC,
      Pb: () => oC,
      Sb: () => jC,
      T: () => uC,
      Wb: () => rC,
      X: () => gC,
      Xb: () => KC,
      Y: () => yC,
      Z: () => IC,
      Zb: () => OC,
      ac: () => bC,
      bb: () => cC,
      e: () => aC,
      eb: () => QC,
      ec: () => XC,
      f: () => VC,
      i: () => PC,
      ib: () => vF,
      ic: () => BC,
      jb: () => nC,
      l: () => WC,
      lb: () => MC,
      m: () => UC,
      mc: () => YC,
      nb: () => pC,
      ob: () => vC,
      pb: () => kC,
      q: () => SC,
      qb: () => DC,
      qc: () => IF,
      s: () => iC,
      ub: () => GC,
      uc: () => AC,
      w: () => ZC,
      wb: () => RC,
      x: () => xC,
      xb: () => HC,
      xc: () => CF
    });
    const IC = 42,
      wC = 33.333333333333336,
      cC = {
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
      gC = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      yC = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      kC = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      GC = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      vC = {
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
      pC = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      nC = 22,
      MC = {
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
      NC = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      iC = {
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
      tC = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      JC = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      fC = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      UC = {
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
      SC = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      PC = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      WC = 16,
      VC = 524288,
      aC = 1048576,
      HC = 8,
      RC = 1,
      OC = {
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
      bC = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      xC = 6,
      ZC = 1,
      EC = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      QC = {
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
      DC = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      uC = {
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
      qC = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      dC = 4,
      hC = 4,
      TC = 65535,
      BC = {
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
      XC = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      mC = 88,
      LC = 0,
      lC = 24,
      eC = 48,
      sC = 80,
      jC = {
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
      KC = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      YC = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      rC = {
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
      AC = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      oC = 65535,
      CF = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      FF = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      zF = 2,
      IF = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      wF = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      cF = {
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
      gF = {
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
      yF = {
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
      kF = 8,
      GF = {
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
      vF = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  39923: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC,
      i: () => vC,
      k: () => gC
    });
    var IC = zC(119),
      wC = zC(884),
      cC = zC(6839);

    function gC(CC, FC, zC) {
      if ("webgpu" === CC) return zC ? ((0, IC.seedGpuVendor)(zC), {
        vendor: zC,
        renderer: ""
      }) : null;
      try {
        const zC = pC(CC, FC);
        "webgl" === CC && zC && (0, wC.B)(zC);
        const gC = null === zC || void 0 === zC ? void 0 : zC.getExtension("WEBGL_debug_renderer_info");
        if (zC && gC) {
          const CC = String(zC.getParameter(gC.UNMASKED_VENDOR_WEBGL)),
            FC = String(zC.getParameter(gC.UNMASKED_RENDERER_WEBGL));
          return (0, IC.seedGpuVendor)(CC), (0, wC.F)(CC, FC), (0, cC.l)(FC), {
            vendor: CC,
            renderer: FC
          }
        }
        zC && (0, wC.F)(String(zC.getParameter(zC.VENDOR)), String(zC.getParameter(zC.RENDERER)))
      } catch {}
      return (0, cC.r)(), null
    }
    const yC = !0;
    let kC = !1;

    function GC(CC) {
      const FC = [];
      try {
        const zC = pC("webgl", CC);
        if (zC) {
          const CC = zC.getExtension("WEBGL_debug_renderer_info"),
            IC = [zC.VENDOR, zC.RENDERER, ...CC ? [CC.UNMASKED_VENDOR_WEBGL, CC.UNMASKED_RENDERER_WEBGL] : []];
          FC.push(...IC.map((CC => String(zC.getParameter(CC)))))
        }
      } catch {}
      const zC = FC.join(" ");
      kC = yC && /PowerVR|Imagination/.test(zC) && zC.includes("ANGLE"), kC && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function vC() {
      return kC
    }

    function pC(CC, FC) {
      return "transferControlToOffscreen" in FC ? "webgl" === CC ? FC.getContext("webgl2") : FC.getContext("webgl") : FC.getContext("webgl2")
    }
  },
  39951: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => GC,
      e: () => NC,
      g: () => MC
    });
    var IC = zC(1031),
      wC = zC(6700),
      cC = zC(119),
      gC = zC(878),
      yC = zC(1137);
    const kC = new Set;

    function GC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kC;
      if (yC.g) return;
      const FC = (0, cC.pageOperatingSystem)();
      if ("android" !== FC && "windows" !== FC) return;
      if ("windows" === FC) {
        if ((0, yC.c)("webgl_default")) return;
        return CC => "qualcomm" === (0, cC.normaliseGpuVendor)((0, gC.c)(CC).vendor)
      }
      const zC = (0, IC.s)();
      return null !== zC && CC.has(zC) ? CC => (0, IC.o)((0, gC.c)(CC).vendor, zC) : "compat" === (0, wC.g)() ? nC(zC) : void 0
    }
    const vC = new Set(["arm", "powervr"]);

    function pC(CC, FC) {
      return (0, IC.o)(CC, FC) || (0, IC.f)(CC, "") === FC
    }

    function nC(CC) {
      if (null === CC || !wC.e.has(CC)) return FC => {
        const {
          vendor: zC,
          architecture: yC
        } = (0, gC.c)(FC);
        return null !== CC ? pC(zC, CC) : !vC.has((0, cC.normaliseGpuVendor)(zC)) && !wC.e.has((0, IC.f)(zC, yC))
      }
    }

    function MC(CC, FC) {
      return "override" === CC ? () => !0 : FC()
    }
    async function NC() {
      try {
        const CC = GC(),
          FC = navigator.gpu;
        if (void 0 === CC || void 0 === FC) return !1;
        const zC = await (0, gC.k)(FC, {
          seed: !1,
          compatibility: CC
        });
        return "string" !== typeof zC && zC.compatibility && !(0, gC.g)(zC.adapter)
      } catch (CC) {
        return console.error("WebGPU compatibility-mode adapter request failed.", CC), !1
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);