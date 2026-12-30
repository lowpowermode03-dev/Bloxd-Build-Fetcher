export const id = 124;
export const ids = [124];
export const modules = {
  8578: (DD, ED, aD) => {
    aD.d(ED, {
      $: () => TD,
      Ab: () => uD,
      B: () => VD,
      Bc: () => iD,
      C: () => rD,
      Cb: () => ID,
      Dc: () => xD,
      E: () => vE,
      Ec: () => gD,
      F: () => CD,
      Fb: () => nD,
      Gc: () => cE,
      Ib: () => BD,
      Ic: () => OD,
      J: () => XD,
      Lb: () => sD,
      Mc: () => DE,
      N: () => TE,
      Oc: () => EE,
      Pb: () => GD,
      Q: () => jD,
      Rb: () => ND,
      Rc: () => oD,
      Tc: () => LD,
      U: () => RD,
      Vb: () => zD,
      Wc: () => kE,
      Y: () => JD,
      Yb: () => lD,
      _b: () => hD,
      _c: () => mD,
      bc: () => fD,
      bd: () => sE,
      c: () => PD,
      db: () => vD,
      ec: () => YD,
      g: () => AD,
      gc: () => mE,
      hb: () => cD,
      hc: () => aE,
      i: () => wD,
      j: () => MD,
      kc: () => dD,
      lb: () => kD,
      mc: () => UD,
      n: () => bD,
      o: () => WD,
      p: () => FD,
      pb: () => qD,
      pc: () => ZD,
      q: () => QD,
      qb: () => IE,
      sb: () => yD,
      sc: () => pD,
      t: () => HD,
      vc: () => tD,
      wb: () => SD,
      x: () => nE,
      yc: () => KD,
      z: () => eD
    });
    const cD = 42,
      mD = 33.333333333333336,
      kD = {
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
      TD = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      vD = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      nD = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      sD = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      ID = {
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
      uD = {
        PlayerBound: 32,
        JoinPreload: 64,
        ProgramsAlone: 4096
      },
      yD = 22,
      SD = {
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
      CD = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2,
        Break: 3
      },
      FD = {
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
      jD = {
        Default: 0,
        Cell: 1,
        Area: 2,
        Type: 3
      },
      VD = {
        Length: 1,
        NotFinite: 2,
        ZeroDirection: 3,
        OutOfRange: 4,
        UnknownKind: 5
      },
      eD = {
        SetCamDir: 1,
        SetCameraZoom: 2,
        PlayerZoom: 3,
        ForcedDirection: 4,
        ScriptedPose: 449
      },
      bD = {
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
      WD = {
        LabLow: 0,
        Default: 1,
        High: 2,
        LowPack: 3,
        Phone: 4,
        PhoneLowPack: 5
      },
      wD = {
        LowPack: 0,
        Phone: 0,
        PhoneLowPack: 0
      },
      MD = 16,
      AD = 524288,
      PD = 1048576,
      ND = 8,
      GD = 1,
      tD = {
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
      KD = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      HD = 6,
      QD = 1,
      rD = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      qD = {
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
      BD = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      JD = {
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
      RD = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      XD = 4,
      oD = 4,
      LD = 65535,
      xD = {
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
      iD = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      zD = 88,
      fD = 0,
      lD = 24,
      hD = 48,
      YD = 80,
      UD = {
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
      pD = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      gD = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      ZD = {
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
      OD = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      dD = 65535,
      DE = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      EE = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      aE = 2,
      cE = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      mE = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      kE = {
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
      TE = {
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
      vE = {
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
      nE = 8,
      sE = {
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
      IE = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  39963: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD,
      c: () => ID,
      g: () => TD
    });
    var cD = aD(104),
      mD = aD(771),
      kD = aD(6718);

    function TD(DD, ED, aD) {
      if ("webgpu" === DD) return aD ? ((0, cD.seedGpuVendor)(aD), {
        vendor: aD,
        renderer: ""
      }) : null;
      try {
        const aD = uD(DD, ED);
        "webgl" === DD && aD && (0, mD.v)(aD);
        const TD = null === aD || void 0 === aD ? void 0 : aD.getExtension("WEBGL_debug_renderer_info");
        if (aD && TD) {
          const DD = String(aD.getParameter(TD.UNMASKED_VENDOR_WEBGL)),
            ED = String(aD.getParameter(TD.UNMASKED_RENDERER_WEBGL));
          return (0, cD.seedGpuVendor)(DD), (0, mD.C)(DD, ED), (0, kD.m)(ED), {
            vendor: DD,
            renderer: ED
          }
        }
        aD && (0, mD.C)(String(aD.getParameter(aD.VENDOR)), String(aD.getParameter(aD.RENDERER)))
      } catch {}
      return (0, kD.v)(), null
    }
    const vD = !0;
    let nD = !1;

    function sD(DD) {
      const ED = [];
      try {
        const aD = uD("webgl", DD);
        if (aD) {
          const DD = aD.getExtension("WEBGL_debug_renderer_info"),
            cD = [aD.VENDOR, aD.RENDERER, ...DD ? [DD.UNMASKED_VENDOR_WEBGL, DD.UNMASKED_RENDERER_WEBGL] : []];
          ED.push(...cD.map((DD => String(aD.getParameter(DD)))))
        }
      } catch {}
      const aD = ED.join(" ");
      nD = vD && /PowerVR|Imagination/.test(aD) && aD.includes("ANGLE"), nD && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
    }

    function ID() {
      return nD
    }

    function uD(DD, ED) {
      return "transferControlToOffscreen" in ED ? "webgl" === DD ? ED.getContext("webgl2") : ED.getContext("webgl") : ED.getContext("webgl2")
    }
  },
  39982: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => sD,
      f: () => yD,
      j: () => uD
    });
    var cD = aD(925),
      mD = aD(6582),
      kD = aD(104),
      TD = aD(769),
      vD = aD(1036);
    const nD = new Set;

    function sD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nD;
      if (vD.d) return;
      const ED = (0, kD.pageOperatingSystem)();
      if ("android" !== ED && "windows" !== ED) return;
      if ("windows" === ED) {
        if ((0, vD.c)("webgl_default")) return;
        return DD => "qualcomm" === (0, kD.normaliseGpuVendor)((0, TD.d)(DD).vendor)
      }
      const aD = (0, cD.s)();
      return null !== aD && DD.has(aD) ? DD => (0, cD.q)((0, TD.d)(DD).vendor, aD) : "compat" === (0, mD.g)() ? function(DD) {
        if (null !== DD && mD.d.has(DD)) return;
        return ED => {
          const {
            vendor: aD,
            architecture: vD
          } = (0, TD.d)(ED);
          return null !== DD ? function(DD, ED) {
            return (0, cD.q)(DD, ED) || (0, cD.g)(DD, "") === ED
          }(aD, DD) : !ID.has((0, kD.normaliseGpuVendor)(aD)) && !mD.d.has((0, cD.g)(aD, vD))
        }
      }(aD) : void 0
    }
    const ID = new Set(["arm", "powervr"]);

    function uD(DD, ED) {
      return "override" === DD ? () => !0 : ED()
    }
    async function yD() {
      try {
        const DD = sD(),
          ED = navigator.gpu;
        if (void 0 === DD || void 0 === ED) return !1;
        const aD = await (0, TD.o)(ED, {
          seed: !1,
          compatibility: DD
        });
        return "string" !== typeof aD && aD.compatibility && !(0, TD.i)(aD.adapter)
      } catch (DD) {
        return console.error("WebGPU compatibility-mode adapter request failed.", DD), !1
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);