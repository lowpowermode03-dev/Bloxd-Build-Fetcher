export const id = 351;
export const ids = [351];
export const modules = {
  44675: (CC, FC, zC) => {
    zC.d(FC, {
      $b: () => Cz,
      $c: () => RC,
      Ab: () => TC,
      Af: () => Hz,
      B: () => XF,
      Bb: () => Iz,
      Bc: () => UC,
      Bd: () => iC,
      Be: () => PC,
      Bg: () => dz,
      Cf: () => xz,
      E: () => LF,
      Eb: () => Fz,
      Ec: () => vF,
      Ed: () => NC,
      Ee: () => pC,
      Ef: () => Rz,
      Eg: () => az,
      Fe: () => Gz,
      Ff: () => Zz,
      G: () => lC,
      Hb: () => MF,
      He: () => yI,
      Hf: () => bz,
      Hg: () => Pz,
      Ic: () => GC,
      Id: () => gz,
      J: () => sF,
      Jd: () => yz,
      Je: () => CI,
      Jg: () => Kz,
      K: () => nC,
      Kb: () => yF,
      Kf: () => Oz,
      L: () => wF,
      Mc: () => lF,
      Mf: () => FI,
      N: () => OC,
      Nd: () => WC,
      Ne: () => fz,
      Ng: () => Uz,
      Ob: () => wC,
      Of: () => kI,
      Og: () => sz,
      Pd: () => DC,
      Pe: () => Wz,
      Q: () => xC,
      Qc: () => XC,
      Qe: () => lz,
      Qf: () => II,
      Rd: () => QC,
      Rg: () => Mz,
      Sb: () => JC,
      Sd: () => qC,
      Sf: () => cI,
      Tb: () => fF,
      Tc: () => eC,
      Tg: () => iz,
      U: () => bC,
      Ue: () => Nz,
      V: () => mF,
      Vd: () => uC,
      Ve: () => Yz,
      Vf: () => zI,
      Wc: () => jF,
      Wd: () => NF,
      We: () => jz,
      Xb: () => YC,
      Xc: () => IF,
      Xf: () => wI,
      Y: () => MC,
      Yc: () => pF,
      Ye: () => Dz,
      Yf: () => gI,
      Zf: () => rz,
      _: () => LC,
      _d: () => kC,
      ae: () => vC,
      af: () => qz,
      ag: () => Vz,
      bb: () => vI,
      be: () => tF,
      cc: () => ZC,
      cd: () => GF,
      df: () => uz,
      dg: () => Jz,
      e: () => cC,
      ef: () => oz,
      fb: () => oF,
      fc: () => AC,
      fd: () => kF,
      fe: () => eF,
      gb: () => KC,
      gf: () => Qz,
      h: () => gC,
      hc: () => rC,
      hg: () => Az,
      ib: () => rF,
      ie: () => BC,
      if: () => Bz,
      jd: () => zF,
      kd: () => HC,
      ke: () => nF,
      l: () => VC,
      lc: () => FF,
      le: () => KF,
      lf: () => Ez,
      lg: () => hz,
      mb: () => AF,
      mc: () => iF,
      nd: () => SC,
      ne: () => zz,
      nf: () => Lz,
      ob: () => jC,
      oc: () => sC,
      oe: () => BF,
      p: () => dC,
      pg: () => Tz,
      qd: () => IC,
      rc: () => EC,
      rd: () => aC,
      rf: () => mz,
      rg: () => Sz,
      s: () => vz,
      sb: () => YF,
      se: () => CF,
      sf: () => Xz,
      tb: () => hC,
      u: () => kz,
      vc: () => cF,
      vd: () => gF,
      ve: () => oC,
      vg: () => ez,
      wf: () => GI,
      x: () => yC,
      xb: () => wz,
      xg: () => tz,
      yc: () => fC,
      yd: () => tC,
      ye: () => mC,
      zb: () => cz
    });
    const IC = -2147483648,
      wC = 12,
      cC = 12,
      gC = 4095,
      yC = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      kC = {
        Alive: 1,
        Crouching: 2,
        OnGround: 4,
        InFluid: 8,
        Spectating: 16,
        AttemptingBreak: 32,
        Aiming: 64,
        FirstPerson: 128,
        Replay: 256,
        Breaking: 512,
        CursorAim: 1024,
        FreeCam: 2048,
        ZoomFirstPerson: 4096,
        JumpHeld: 8192,
        Flying: 16384,
        CanFly: 32768,
        PadSneakToggled: 65536,
        DropAhead: 131072,
        FreeCamMoves: 262144
      },
      GC = {
        None: 0,
        Entity: 1,
        Open: 2,
        Close: 3,
        Milk: 4,
        Shear: 5,
        Tame: 6,
        TameWith: 7,
        Feed: 8,
        Ride: 9
      },
      vC = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      pC = {
        Alive: 16
      },
      nC = 32,
      MC = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      NC = {
        opacity: 0,
        zIndex: 1,
        overlayColour: 2,
        canAttack: 3,
        canSee: 4,
        interactable: 5,
        interactionPrompt: 6,
        showDamageAmounts: 7,
        lockHeadToBody: 8,
        killfeedColour: 9,
        meshScaling: 10,
        colorInLobbyLeaderboard: 11,
        lobbyLeaderboardValues: 12,
        lobbyLeaderboardTags: 13,
        nameTagInfo: 14,
        hasPriorityNametag: 15,
        alwaysInInterest: 16,
        multilineTextBox: 17,
        ranks: 18,
        nameColour: 19,
        hideNameSeed: 20,
        _leaderboardAround: 21,
        _invincible: 22,
        _isAlive: 23,
        _invisibleEffect: 24,
        _glowingEffect: 25,
        _armourReductionSum: 26,
        _protectionEnchantSum: 27,
        _receivingDamageMultiplier: 28
      },
      iC = 4294967295,
      tC = 0,
      JC = 4294967295,
      fC = 4,
      UC = 123,
      SC = -2147483648,
      PC = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      WC = 51,
      VC = 5,
      aC = 4294967295,
      HC = 4294967295,
      RC = 128,
      OC = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      bC = 16,
      xC = 255,
      ZC = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      EC = {
        AltVeto: 1,
        AltAction: 2,
        Click: 3,
        ChangeBlock: 4,
        DropItem: 5,
        Tick: 6,
        Message: 7,
        Create: 8,
        Director: 11
      },
      QC = {
        Hotbar: 256,
        Drop: 257
      },
      DC = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      uC = {
        Rate: 0,
        Gyro: 1
      },
      qC = {
        Active: 1,
        JumpHeld: 2,
        JumpPressed: 4,
        Running: 8,
        SprintHeld: 16,
        SneakHeld: 32,
        SneakHoldMode: 64,
        Peek: 128,
        EndToggle: 256
      },
      dC = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      hC = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      TC = {
        LookPointed: 1,
        Held: 2
      },
      BC = 3,
      XC = {
        Synced: 0,
        ChestOpened: 1,
        ChestClosed: 2,
        ChestRefreshed: 3,
        EnchantingTable: 4,
        HotbarRequest: 5,
        Scrolled: 6,
        NumberKey: 7,
        DropRequested: 8
      },
      mC = {
        ToggleMenu: 0,
        EditBoard: 1,
        EditCodeBlock: 2,
        ViewCodeBlock: 3,
        EditCustomLobbyBlock: 4,
        OpenIronChest: 5,
        EditNameTag: 6,
        EditBook: 7,
        CantChangeBlock: 8,
        MiddleBarStart: 9,
        MiddleBarStop: 10,
        AimingOverlay: 11,
        BottomMessage: 12,
        Hitmarker: 13,
        ShotsLeft: 14,
        Crosshair: 15,
        ChargeStage: 16,
        EmoteWheelClose: 17,
        BlockMined: 18
      },
      LC = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      lC = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      eC = {
        Stackable: 1
      },
      sC = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      jC = {
        Detail: 1,
        RoomForOne: 2
      },
      KC = {
        HaveIngredients: 1,
        Listed: 2
      },
      YC = {
        HasOpts: 1
      },
      rC = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      AC = {
        Up: 1,
        Down: 2
      },
      oC = {
        TwoD: 1,
        Loop: 2
      },
      CF = {
        StopAfter: 1
      },
      FF = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      zF = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8,
        Opacity: 16
      },
      IF = 255,
      wF = 65535,
      cF = 255,
      gF = 65535,
      yF = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      kF = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      GF = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      vF = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      pF = 4294967295,
      nF = 4294967295,
      MF = 255,
      NF = {
        PresetNone: 65535,
        HasBox: 1,
        Anchored: 1,
        Local: 2,
        MaxOpts: 4096,
        MaxBurst: 2e3,
        MaxPoints: 512,
        PointBytes: 16,
        MaxKey: 1073741823,
        MaxLiveKeys: 256
      },
      iF = {
        critical: 123
      },
      tF = 4294967295,
      JF = {
        BYTES: 4,
        tn: (CC, FC) => CC.getUint32(FC + 0, !0)
      },
      fF = {
        BYTES: 12,
        serverId: (CC, FC) => CC.getInt32(FC + 0, !0),
        index: (CC, FC) => CC.getUint32(FC + 4, !0),
        kind: (CC, FC) => CC.getUint16(FC + 8, !0)
      },
      UF = {
        BYTES: 20,
        pos: (CC, FC, zC) => CC.getInt32(FC + 0 + 4 * zC, !0),
        actual: (CC, FC) => CC.getUint32(FC + 12, !0),
        dataLen: (CC, FC) => CC.getUint32(FC + 16, !0)
      },
      SF = {
        BYTES: 20,
        what: (CC, FC) => CC.getUint8(FC + 0),
        value: (CC, FC) => CC.getInt16(FC + 2, !0),
        pos: (CC, FC, zC) => CC.getInt32(FC + 4 + 4 * zC, !0),
        block: (CC, FC) => CC.getUint32(FC + 16, !0)
      },
      PF = {
        BYTES: 4,
        item: (CC, FC) => CC.getUint16(FC + 0, !0),
        slot: (CC, FC) => CC.getUint8(FC + 2)
      },
      WF = {
        BYTES: 16,
        target: (CC, FC) => CC.getInt32(FC + 0, !0),
        damage: (CC, FC) => CC.getFloat32(FC + 4, !0),
        distance: (CC, FC) => CC.getFloat32(FC + 8, !0),
        crit: (CC, FC) => CC.getUint8(FC + 12)
      },
      VF = {
        BYTES: 4,
        slot: (CC, FC) => CC.getUint16(FC + 0, !0)
      },
      aF = {
        BYTES: 20,
        what: (CC, FC) => CC.getUint8(FC + 0),
        value: (CC, FC) => CC.getInt16(FC + 2, !0),
        pos: (CC, FC, zC) => CC.getInt32(FC + 4 + 4 * zC, !0),
        block: (CC, FC) => CC.getUint32(FC + 16, !0)
      },
      HF = {
        BYTES: 12,
        serverId: (CC, FC) => CC.getInt32(FC + 0, !0),
        index: (CC, FC) => CC.getUint32(FC + 4, !0),
        what: (CC, FC) => CC.getUint16(FC + 8, !0)
      },
      RF = {
        BYTES: 24,
        cx: (CC, FC) => CC.getInt32(FC + 0, !0),
        cy: (CC, FC) => CC.getInt32(FC + 4, !0),
        cz: (CC, FC) => CC.getInt32(FC + 8, !0),
        slot: (CC, FC) => CC.getUint32(FC + 12, !0),
        generation: (CC, FC) => CC.getUint32(FC + 16, !0),
        flags: (CC, FC) => CC.getUint32(FC + 20, !0)
      },
      OF = {
        BYTES: 44,
        pos: (CC, FC, zC) => CC.getFloat64(FC + 0 + 8 * zC, !0),
        sound: (CC, FC) => CC.getUint16(FC + 24, !0),
        flags: (CC, FC) => CC.getUint16(FC + 26, !0),
        handle: (CC, FC) => CC.getUint32(FC + 28, !0),
        volume: (CC, FC) => CC.getFloat32(FC + 32, !0),
        rate: (CC, FC) => CC.getFloat32(FC + 36, !0),
        refDist: (CC, FC) => CC.getFloat32(FC + 40, !0)
      },
      bF = {
        BYTES: 28,
        pos: (CC, FC, zC) => CC.getFloat64(FC + 0 + 8 * zC, !0),
        handle: (CC, FC) => CC.getUint32(FC + 24, !0)
      },
      xF = {
        BYTES: 16,
        handle: (CC, FC) => CC.getUint32(FC + 0, !0),
        volume: (CC, FC) => CC.getFloat32(FC + 4, !0),
        rate: (CC, FC) => CC.getFloat32(FC + 8, !0),
        refDist: (CC, FC) => CC.getFloat32(FC + 12, !0)
      },
      ZF = {
        BYTES: 12,
        handle: (CC, FC) => CC.getUint32(FC + 0, !0),
        to: (CC, FC) => CC.getFloat32(FC + 4, !0),
        ms: (CC, FC) => CC.getUint16(FC + 8, !0),
        flags: (CC, FC) => CC.getUint16(FC + 10, !0)
      },
      EF = {
        BYTES: 4,
        handle: (CC, FC) => CC.getUint32(FC + 0, !0)
      },
      QF = {
        BYTES: 8,
        reason: (CC, FC) => CC.getUint8(FC + 0),
        code: (CC, FC) => CC.getUint8(FC + 1),
        version: (CC, FC) => CC.getUint32(FC + 4, !0)
      },
      DF = {
        BYTES: 4,
        key: (CC, FC) => CC.getUint8(FC + 0),
        tag: (CC, FC) => CC.getUint8(FC + 1)
      },
      uF = {
        BYTES: 16,
        save: (CC, FC) => CC.getUint32(FC + 0, !0),
        index: (CC, FC) => CC.getUint32(FC + 4, !0),
        ptr: (CC, FC) => CC.getUint32(FC + 8, !0),
        len: (CC, FC) => CC.getUint32(FC + 12, !0)
      },
      qF = {
        BYTES: 16,
        save: (CC, FC) => CC.getUint32(FC + 0, !0),
        kind: (CC, FC) => CC.getUint8(FC + 4),
        parts: (CC, FC) => CC.getUint32(FC + 8, !0),
        bytes: (CC, FC) => CC.getUint32(FC + 12, !0)
      },
      dF = {
        BYTES: 4,
        totalTicks: (CC, FC) => CC.getUint32(FC + 0, !0)
      },
      hF = {
        BYTES: 24,
        what: (CC, FC) => CC.getUint8(FC + 0),
        int: (CC, FC) => CC.getInt32(FC + 4, !0),
        x: (CC, FC) => CC.getFloat64(FC + 8, !0),
        y: (CC, FC) => CC.getFloat64(FC + 16, !0)
      },
      TF = {
        BYTES: 8,
        what: (CC, FC) => CC.getUint8(FC + 0),
        kind: (CC, FC) => CC.getUint8(FC + 1),
        save: (CC, FC) => CC.getUint32(FC + 4, !0)
      },
      BF = {
        BYTES: 4,
        ty: (CC, FC) => CC.getUint16(FC + 0, !0)
      },
      XF = {
        BYTES: 360,
        eye: (CC, FC, zC) => CC.getFloat64(FC + 0 + 8 * zC, !0),
        localPos: (CC, FC, zC) => CC.getFloat64(FC + 24 + 8 * zC, !0),
        pFC: (CC, FC, zC) => CC.getFloat64(FC + 48 + 8 * zC, !0),
        viewProj: (CC, FC, zC) => CC.getFloat32(FC + 72 + 4 * zC, !0),
        origin: (CC, FC, zC) => CC.getInt32(FC + 136 + 4 * zC, !0),
        heading: (CC, FC) => CC.getFloat32(FC + 148, !0),
        pitch: (CC, FC) => CC.getFloat32(FC + 152, !0),
        tanHalfFovX: (CC, FC) => CC.getFloat32(FC + 156, !0),
        tanHalfFovY: (CC, FC) => CC.getFloat32(FC + 160, !0),
        viewportCss: (CC, FC, zC) => CC.getFloat32(FC + 164 + 4 * zC, !0),
        localVel: (CC, FC, zC) => CC.getFloat32(FC + 172 + 4 * zC, !0),
        actionDir: (CC, FC, zC) => CC.getFloat32(FC + 184 + 4 * zC, !0),
        localId: (CC, FC) => CC.getInt32(FC + 196, !0),
        playerFlags: (CC, FC) => CC.getUint32(FC + 200, !0),
        targetBlock: (CC, FC, zC) => CC.getInt32(FC + 204 + 4 * zC, !0),
        targetAdjacent: (CC, FC, zC) => CC.getInt32(FC + 216 + 4 * zC, !0),
        targetBlockId: (CC, FC) => CC.getUint32(FC + 228, !0),
        targetNormal: (CC, FC, zC) => CC.getInt8(FC + 232 + 1 * zC),
        targetFlags: (CC, FC) => CC.getUint8(FC + 235),
        pickedEntity: (CC, FC) => CC.getInt32(FC + 236, !0),
        breakingPos: (CC, FC, zC) => CC.getInt32(FC + 240 + 4 * zC, !0),
        breakingProgress: (CC, FC) => CC.getFloat32(FC + 252, !0),
        rR: (CC, FC) => CC.getUint16(FC + 256, !0),
        selectedSlot: (CC, FC) => CC.getUint8(FC + 258),
        heldFlags: (CC, FC) => CC.getUint8(FC + 259),
        heldAttrVersion: (CC, FC) => CC.getUint32(FC + 260, !0),
        inventoryVersion: (CC, FC) => CC.getUint32(FC + 264, !0),
        effectsVersion: (CC, FC) => CC.getUint32(FC + 268, !0),
        entitiesVersion: (CC, FC) => CC.getUint32(FC + 272, !0),
        entRenderPtr: (CC, FC) => CC.getUint32(FC + 276, !0),
        entCapacity: (CC, FC) => CC.getUint32(FC + 280, !0),
        frameMs: (CC, FC) => CC.getFloat32(FC + 284, !0),
        fps: (CC, FC) => CC.getFloat32(FC + 288, !0),
        entVisPtr: (CC, FC) => CC.getUint32(FC + 292, !0),
        momentumFrac: (CC, FC) => CC.getFloat32(FC + 296, !0),
        chunkSlotsPtr: (CC, FC) => CC.getUint32(FC + 300, !0),
        chunkSlotsLen: (CC, FC) => CC.getUint32(FC + 304, !0),
        walkThroughPtr: (CC, FC) => CC.getUint32(FC + 308, !0),
        walkThroughLen: (CC, FC) => CC.getUint32(FC + 312, !0),
        audioViewPtr: (CC, FC) => CC.getUint32(FC + 316, !0),
        inventoryViewPtr: (CC, FC) => CC.getUint32(FC + 320, !0),
        eventOverflowGen: (CC, FC) => CC.getUint32(FC + 324, !0),
        eventOverflowMask: (CC, FC) => CC.getUint32(FC + 328, !0),
        promptEntity: (CC, FC) => CC.getInt32(FC + 332, !0),
        replayViewPtr: (CC, FC) => CC.getUint32(FC + 336, !0),
        slotIcon: (CC, FC) => CC.getUint32(FC + 340, !0),
        localDeaths: (CC, FC) => CC.getUint32(FC + 344, !0),
        cameraFar: (CC, FC) => CC.getFloat32(FC + 348, !0),
        gliderBoostFuel: (CC, FC) => CC.getUint32(FC + 352, !0),
        interactLabel: (CC, FC) => CC.getUint16(FC + 356, !0),
        interactIcon: (CC, FC) => CC.getUint16(FC + 358, !0)
      },
      mF = {
        BYTES: 16,
        voxelsPtr: (CC, FC) => CC.getUint32(FC + 0, !0),
        version: (CC, FC) => CC.getUint32(FC + 4, !0),
        generation: (CC, FC) => CC.getUint32(FC + 8, !0),
        held: (CC, FC) => CC.getUint32(FC + 12, !0)
      },
      LF = {
        BYTES: 64,
        listener: (CC, FC, zC) => CC.getFloat64(FC + 0 + 8 * zC, !0),
        forward: (CC, FC, zC) => CC.getFloat32(FC + 24 + 4 * zC, !0),
        up: (CC, FC, zC) => CC.getFloat32(FC + 36 + 4 * zC, !0),
        dropped: (CC, FC) => CC.getUint32(FC + 48, !0),
        unfollowed: (CC, FC) => CC.getUint32(FC + 52, !0),
        underwater: (CC, FC) => CC.getUint32(FC + 56, !0),
        waterNear: (CC, FC) => CC.getUint32(FC + 60, !0)
      },
      lF = {
        BYTES: 8,
        item: (CC, FC) => CC.getUint16(FC + 0, !0),
        amount: (CC, FC) => CC.getUint16(FC + 2, !0),
        attrVersion: (CC, FC) => CC.getUint32(FC + 4, !0)
      },
      eF = {
        BYTES: 76,
        version: (CC, FC) => CC.getUint32(FC + 0, !0),
        state: (CC, FC) => CC.getUint8(FC + 4),
        cameraMode: (CC, FC) => CC.getUint8(FC + 5),
        tn: (CC, FC) => CC.getUint32(FC + 8, !0),
        totalTicks: (CC, FC) => CC.getUint32(FC + 12, !0),
        speed: (CC, FC) => CC.getFloat32(FC + 16, !0),
        markIn: (CC, FC) => CC.getUint32(FC + 20, !0),
        markOut: (CC, FC) => CC.getUint32(FC + 24, !0),
        editVersion: (CC, FC) => CC.getUint32(FC + 28, !0),
        drops: (CC, FC, zC) => CC.getUint32(FC + 32 + 4 * zC, !0)
      },
      sF = {
        BYTES: 6,
        flags: (CC, FC) => CC.getUint8(FC + 0),
        harvestType: (CC, FC) => CC.getUint8(FC + 1),
        harvestLevel: (CC, FC) => CC.getUint8(FC + 2),
        attachedTop: (CC, FC) => CC.getUint16(FC + 4, !0)
      },
      jF = {
        BYTES: 3,
        flags: (CC, FC) => CC.getUint8(FC + 0),
        harvests: (CC, FC) => CC.getUint8(FC + 1),
        level: (CC, FC) => CC.getUint8(FC + 2)
      },
      KF = {
        BYTES: 12,
        item: (CC, FC) => CC.getUint32(FC + 0, !0),
        amount: (CC, FC) => CC.getFloat64(FC + 4, !0)
      },
      YF = {
        BYTES: 16,
        recipes: (CC, FC) => CC.getUint32(FC + 0, !0),
        ingredients: (CC, FC) => CC.getUint32(FC + 4, !0),
        craftAllTimes: (CC, FC) => CC.getUint32(FC + 8, !0),
        flags: (CC, FC) => CC.getUint32(FC + 12, !0)
      },
      rF = {
        BYTES: 10,
        item: (CC, FC) => CC.getUint16(FC + 0, !0),
        recipe: (CC, FC) => CC.getUint16(FC + 2, !0),
        produces: (CC, FC) => CC.getUint16(FC + 4, !0),
        requires: (CC, FC) => CC.getUint16(FC + 6, !0),
        flags: (CC, FC) => CC.getUint8(FC + 8)
      },
      AF = {
        BYTES: 4,
        amount: (CC, FC) => CC.getUint16(FC + 0, !0),
        items: (CC, FC) => CC.getUint16(FC + 2, !0)
      },
      oF = {
        BYTES: 8,
        amount: (CC, FC) => CC.getUint32(FC + 0, !0),
        item: (CC, FC) => CC.getUint16(FC + 4, !0),
        from: (CC, FC) => CC.getUint16(FC + 6, !0)
      },
      Cz = {
        BYTES: 16,
        serverId: (CC, FC) => CC.getInt32(FC + 0, !0),
        len: (CC, FC) => CC.getUint32(FC + 4, !0),
        kind: (CC, FC) => CC.getUint16(FC + 8, !0),
        variation: (CC, FC) => CC.getUint16(FC + 10, !0),
        pose: (CC, FC) => CC.getUint8(FC + 12),
        meta: (CC, FC) => CC.getUint8(FC + 13),
        mesh: (CC, FC) => CC.getUint8(FC + 14),
        flags: (CC, FC) => CC.getUint8(FC + 15)
      },
      Fz = {
        BYTES: 104,
        terrainOpaque: (CC, FC) => CC.getUint32(FC + 0, !0),
        terrainTransparent: (CC, FC) => CC.getUint32(FC + 4, !0),
        terrainPack: (CC, FC) => CC.getUint32(FC + 8, !0),
        earthSky: (CC, FC) => CC.getUint32(FC + 12, !0),
        skyMeshes: (CC, FC) => CC.getUint32(FC + 16, !0),
        regular: (CC, FC) => CC.getUint32(FC + 20, !0),
        thin: (CC, FC) => CC.getUint32(FC + 24, !0),
        line: (CC, FC) => CC.getUint32(FC + 28, !0),
        text: (CC, FC) => CC.getUint32(FC + 32, !0),
        particles: (CC, FC) => CC.getUint32(FC + 36, !0),
        terrainParts: (CC, FC) => CC.getUint32(FC + 40, !0),
        terrainCompiling: (CC, FC) => CC.getUint32(FC + 44, !0),
        ringCopiesMax: (CC, FC) => CC.getUint32(FC + 48, !0),
        ringBusyWrites: (CC, FC) => CC.getUint32(FC + 52, !0),
        glCalls: (CC, FC) => CC.getUint32(FC + 56, !0),
        glDraws: (CC, FC) => CC.getUint32(FC + 60, !0),
        glBufferBinds: (CC, FC) => CC.getUint32(FC + 64, !0),
        glRangeBinds: (CC, FC) => CC.getUint32(FC + 68, !0),
        glAttributes: (CC, FC) => CC.getUint32(FC + 72, !0),
        glUniforms: (CC, FC) => CC.getUint32(FC + 76, !0),
        glBufferWrites: (CC, FC) => CC.getUint32(FC + 80, !0),
        glBufferBytes: (CC, FC) => CC.getUint32(FC + 84, !0),
        glTextureUploads: (CC, FC) => CC.getUint32(FC + 88, !0),
        glTextureBytes: (CC, FC) => CC.getUint32(FC + 92, !0),
        glPrograms: (CC, FC) => CC.getUint32(FC + 96, !0),
        glTextureBinds: (CC, FC) => CC.getUint32(FC + 100, !0)
      },
      zz = {
        BYTES: 20,
        frames: (CC, FC) => CC.getUint32(FC + 0, !0),
        draws: (CC, FC) => CC.getUint32(FC + 4, !0),
        drawsMax: (CC, FC) => CC.getUint32(FC + 8, !0),
        glCalls: (CC, FC) => CC.getUint32(FC + 12, !0),
        bodyItemDraws: (CC, FC) => CC.getUint32(FC + 16, !0)
      },
      Iz = {
        BYTES: 16,
        fov: (CC, FC) => CC.getFloat32(FC + 0, !0),
        baseFov: (CC, FC) => CC.getFloat32(FC + 4, !0),
        aspect: (CC, FC) => CC.getFloat32(FC + 8, !0),
        bodyHeading: (CC, FC) => CC.getFloat32(FC + 12, !0)
      },
      wz = {
        BYTES: 32,
        eye: (CC, FC, zC) => CC.getFloat64(FC + 0 + 8 * zC, !0),
        heading: (CC, FC) => CC.getFloat32(FC + 24, !0),
        pitch: (CC, FC) => CC.getFloat32(FC + 28, !0)
      },
      cz = {
        BYTES: 56,
        feet: (CC, FC, zC) => CC.getFloat64(FC + 0 + 8 * zC, !0),
        eyeHeight: (CC, FC) => CC.getFloat32(FC + 24, !0),
        heading: (CC, FC) => CC.getFloat32(FC + 28, !0),
        headingIsDrawn: (CC, FC) => CC.getUint32(FC + 32, !0),
        pitch: (CC, FC) => CC.getFloat32(FC + 36, !0),
        lookHeading: (CC, FC) => CC.getFloat32(FC + 40, !0),
        armourWorn: (CC, FC) => CC.getUint32(FC + 44, !0),
        opacity: (CC, FC) => CC.getFloat32(FC + 48, !0)
      },
      gz = 32,
      yz = 63,
      kz = {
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
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62
      };

    function Gz(CC, FC, zC, IC, wC) {
      var cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, JC, fC, UC, SC, PC, WC, VC, aC, HC, RC, OC, bC, xC;
      switch (CC) {
        case 32:
          return 4 === IC && (null === (cC = wC.tickEnd) || void 0 === cC || cC.call(wC, JF.tn(FC, zC)), !0);
        case 33:
          return 12 === IC && (null === (gC = wC.entitySpawned) || void 0 === gC || gC.call(wC, fF.serverId(FC, zC), fF.index(FC, zC), fF.kind(FC, zC)), !0);
        case 34:
          return 12 === IC && (null === (yC = wC.entityDespawned) || void 0 === yC || yC.call(wC, fF.serverId(FC, zC), fF.index(FC, zC), fF.kind(FC, zC)), !0);
        case 39:
          return !(IC < 20) && (null === (kC = wC.changeBlockFail) || void 0 === kC || kC.call(wC, UF.pos(FC, zC, 0), UF.pos(FC, zC, 1), UF.pos(FC, zC, 2), UF.actual(FC, zC), UF.dataLen(FC, zC), zC + 20, IC - 20), !0);
        case 46:
          return 0 === IC && (null === (GC = wC.changeBlockFailEnd) || void 0 === GC || GC.call(wC), !0);
        case 48:
          return 20 === IC && (null === (vC = wC.inventoryEvent) || void 0 === vC || vC.call(wC, SF.what(FC, zC), SF.value(FC, zC), SF.pos(FC, zC, 0), SF.pos(FC, zC, 1), SF.pos(FC, zC, 2), SF.block(FC, zC)), !0);
        case 49:
          return 4 === IC && (null === (pC = wC.heldItemChanged) || void 0 === pC || pC.call(wC, PF.item(FC, zC), PF.slot(FC, zC)), !0);
        case 50:
          return 16 === IC && (null === (nC = wC.shotDamage) || void 0 === nC || nC.call(wC, WF.target(FC, zC), WF.damage(FC, zC), WF.distance(FC, zC), WF.crit(FC, zC)), !0);
        case 51:
          return !(IC < 4) && (null === (MC = wC.enchantOffer) || void 0 === MC || MC.call(wC, VF.slot(FC, zC), zC + 4, IC - 4), !0);
        case 52:
          return !(IC < 20) && (null === (NC = wC.uiEvent) || void 0 === NC || NC.call(wC, aF.what(FC, zC), aF.value(FC, zC), aF.pos(FC, zC, 0), aF.pos(FC, zC, 1), aF.pos(FC, zC, 2), aF.block(FC, zC), zC + 20, IC - 20), !0);
        case 53:
          return 12 === IC && (null === (iC = wC.entityInfoChanged) || void 0 === iC || iC.call(wC, HF.serverId(FC, zC), HF.index(FC, zC), HF.what(FC, zC)), !0);
        case 55:
          return 24 === IC && (null === (tC = wC.chunkSlot) || void 0 === tC || tC.call(wC, RF.cx(FC, zC), RF.cy(FC, zC), RF.cz(FC, zC), RF.slot(FC, zC), RF.generation(FC, zC), RF.flags(FC, zC)), !0);
        case 40:
          return 44 === IC && (null === (JC = wC.playSound) || void 0 === JC || JC.call(wC, OF.pos(FC, zC, 0), OF.pos(FC, zC, 1), OF.pos(FC, zC, 2), OF.sound(FC, zC), OF.flags(FC, zC), OF.handle(FC, zC), OF.volume(FC, zC), OF.rate(FC, zC), OF.refDist(FC, zC)), !0);
        case 41:
          return 28 === IC && (null === (fC = wC.soundPos) || void 0 === fC || fC.call(wC, bF.pos(FC, zC, 0), bF.pos(FC, zC, 1), bF.pos(FC, zC, 2), bF.handle(FC, zC)), !0);
        case 42:
          return 16 === IC && (null === (UC = wC.soundSet) || void 0 === UC || UC.call(wC, xF.handle(FC, zC), xF.volume(FC, zC), xF.rate(FC, zC), xF.refDist(FC, zC)), !0);
        case 43:
          return 12 === IC && (null === (SC = wC.soundFade) || void 0 === SC || SC.call(wC, ZF.handle(FC, zC), ZF.to(FC, zC), ZF.ms(FC, zC), ZF.flags(FC, zC)), !0);
        case 44:
          return 4 === IC && (null === (PC = wC.soundStop) || void 0 === PC || PC.call(wC, EF.handle(FC, zC)), !0);
        case 45:
          return 0 === IC && (null === (WC = wC.soundReset) || void 0 === WC || WC.call(wC), !0);
        case 56:
          return 8 === IC && (null === (VC = wC.replayFailed) || void 0 === VC || VC.call(wC, QF.reason(FC, zC), QF.code(FC, zC), QF.version(FC, zC)), !0);
        case 57:
          return !(IC < 4) && (null === (aC = wC.replayOption) || void 0 === aC || aC.call(wC, DF.key(FC, zC), DF.tag(FC, zC), zC + 4, IC - 4), !0);
        case 58:
          return 16 === IC && (null === (HC = wC.replayFilePart) || void 0 === HC || HC.call(wC, uF.save(FC, zC), uF.index(FC, zC), uF.ptr(FC, zC), uF.len(FC, zC)), !0);
        case 59:
          return 16 === IC && (null === (RC = wC.replayFileReady) || void 0 === RC || RC.call(wC, qF.save(FC, zC), qF.kind(FC, zC), qF.parts(FC, zC), qF.bytes(FC, zC)), !0);
        case 60:
          return !(IC < 4) && (null === (OC = wC.replayOpened) || void 0 === OC || OC.call(wC, dF.totalTicks(FC, zC), zC + 4, IC - 4), !0);
        case 61:
          return !(IC < 24) && (null === (bC = wC.replayUiEvent) || void 0 === bC || bC.call(wC, hF.what(FC, zC), hF.int(FC, zC), hF.x(FC, zC), hF.y(FC, zC), zC + 24, IC - 24), !0);
        case 62:
          return 8 === IC && (null === (xC = wC.recorderEvent) || void 0 === xC || xC.call(wC, TF.what(FC, zC), TF.kind(FC, zC), TF.save(FC, zC)), !0);
        default:
          return !1
      }
    }
    const vz = {
      SetChunkAddDistance: 2,
      WatchEntityInfo: 66,
      EventResync: 67,
      WatchPromptPick: 68,
      SetLocalDbId: 69,
      SetAltVeto: 128,
      EnchantOfferRequest: 130,
      ClearPickupDelay: 131,
      SyncOpMarker: 132,
      SetHooks: 133,
      SetPublicLobby: 144,
      ClickCodeBlock: 145,
      Send: 256,
      Leave: 257,
      SetPaused: 258,
      ParticleBurst: 320,
      ParticleStart: 321,
      ParticleUpdate: 322,
      ParticleStop: 323,
      ParticleEmitPoints: 324,
      ParticleStopAll: 325,
      InstancePool: 384,
      InstanceCommit: 385,
      GameMeshCreate: 386,
      GameMeshSet: 387,
      GameMeshDispose: 388,
      SetNametagOffset: 389,
      SetFacingTolerance: 390,
      SetGroundArrowStyle: 391,
      InstancePoolDispose: 392,
      MobModel: 393,
      MobModelSet: 394,
      MobModelDispose: 398,
      CosmeticModel: 399,
      SetLavaLights: 400,
      ThirdPersonFor: 448,
      FreecamMove: 450,
      ScriptedRelease: 451,
      SetZoom: 452,
      SwapZoom: 453,
      FreecamCmd: 454,
      SecondCentres: 455,
      SetCameraFar: 456,
      HighlightCell: 457,
      CameraTurn: 458,
      PredictFollowTarget: 459,
      RecorderOption: 530,
      RecorderFlyingText: 531,
      RecorderPlayerKilled: 532,
      RecorderKillfeed: 533,
      Respawn: 576,
      BindCustomButtonKeys: 577,
      PressCustomButton: 578,
      PadMove: 579
    };
    let pz = new Uint8Array(0);

    function nz(CC) {
      return pz.buffer !== CC.buffer && (pz = new Uint8Array(CC.buffer)), pz
    }

    function Mz(CC, FC, zC) {
      const IC = CC.Gn(66, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setUint8(IC + 0, zC), !0
    }

    function Nz(CC, FC, zC) {
      const IC = CC.Gn(67, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setUint32(IC + 0, zC, !0), !0
    }

    function iz(CC, FC, zC) {
      const IC = CC.Gn(68, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setUint8(IC + 0, zC), !0
    }

    function tz(CC, FC, zC, IC) {
      const wC = CC.Gn(69, FC, 4 + IC.length);
      if (wC < 0) return !1;
      const cC = CC.view;
      return cC.setUint8(wC + 0, zC), nz(cC).set(IC, cC.byteOffset + wC + 4), !0
    }

    function Jz(CC, FC, zC, IC, wC) {
      const cC = CC.Gn(128, FC, 4 + wC.length);
      if (cC < 0) return !1;
      const gC = CC.view;
      return gC.setUint8(cC + 0, zC), gC.setUint16(cC + 2, IC, !0), nz(gC).set(wC, gC.byteOffset + cC + 4), !0
    }

    function fz(CC, FC, zC) {
      const IC = CC.Gn(131, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setInt32(IC + 0, zC, !0), !0
    }

    function Uz(CC, FC, zC) {
      const IC = CC.Gn(132, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setUint32(IC + 0, zC, !0), !0
    }

    function Sz(CC, FC, zC) {
      const IC = CC.Gn(133, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setUint32(IC + 0, zC, !0), !0
    }

    function Pz(CC, FC, zC) {
      const IC = CC.Gn(144, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setUint8(IC + 0, zC), !0
    }

    function Wz(CC, FC, zC, IC, wC) {
      const cC = CC.Gn(145, FC, 12);
      if (cC < 0) return !1;
      const gC = CC.view;
      return gC.setInt32(cC + 0, zC, !0), gC.setInt32(cC + 4, IC, !0), gC.setInt32(cC + 8, wC, !0), !0
    }

    function Vz(CC, FC, zC, IC) {
      const wC = CC.Gn(256, FC, 4 + IC.length);
      if (wC < 0) return !1;
      const cC = CC.view;
      return cC.setUint16(wC + 0, zC, !0), nz(cC).set(IC, cC.byteOffset + wC + 4), !0
    }

    function az(CC, FC, zC) {
      const IC = CC.Gn(258, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setUint8(IC + 0, zC), !0
    }

    function Hz(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
      const GC = CC.Gn(320, FC, 48 + kC.length);
      if (GC < 0) return !1;
      const vC = CC.view;
      vC.setUint32(GC + 0, zC, !0), vC.setUint16(GC + 4, IC, !0), vC.setUint16(GC + 6, wC, !0), vC.setUint32(GC + 8, cC, !0);
      for (let pC = 0; pC < 3; pC++) vC.setFloat64(GC + 12 + 8 * pC, gC[pC], !0);
      for (let pC = 0; pC < 3; pC++) vC.setFloat32(GC + 36 + 4 * pC, yC[pC], !0);
      return nz(vC).set(kC, vC.byteOffset + GC + 48), !0
    }

    function Rz(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
      const GC = CC.Gn(321, FC, 48 + kC.length);
      if (GC < 0) return !1;
      const vC = CC.view;
      vC.setUint32(GC + 0, zC, !0), vC.setInt32(GC + 4, IC, !0), vC.setUint16(GC + 8, wC, !0), vC.setUint16(GC + 10, cC, !0);
      for (let pC = 0; pC < 3; pC++) vC.setFloat64(GC + 12 + 8 * pC, gC[pC], !0);
      for (let pC = 0; pC < 3; pC++) vC.setFloat32(GC + 36 + 4 * pC, yC[pC], !0);
      return nz(vC).set(kC, vC.byteOffset + GC + 48), !0
    }

    function Oz(CC, FC, zC, IC, wC, cC, gC) {
      const yC = CC.Gn(322, FC, 44 + gC.length);
      if (yC < 0) return !1;
      const kC = CC.view;
      kC.setUint32(yC + 0, zC, !0), kC.setUint32(yC + 4, IC, !0);
      for (let GC = 0; GC < 3; GC++) kC.setFloat64(yC + 8 + 8 * GC, wC[GC], !0);
      for (let GC = 0; GC < 3; GC++) kC.setFloat32(yC + 32 + 4 * GC, cC[GC], !0);
      return nz(kC).set(gC, kC.byteOffset + yC + 44), !0
    }

    function bz(CC, FC, zC) {
      const IC = CC.Gn(323, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setUint32(IC + 0, zC, !0), !0
    }

    function xz(CC, FC, zC, IC, wC, cC) {
      const gC = CC.Gn(324, FC, 32 + cC.length);
      if (gC < 0) return !1;
      const yC = CC.view;
      yC.setUint32(gC + 0, zC, !0), yC.setUint32(gC + 4, IC, !0);
      for (let kC = 0; kC < 3; kC++) yC.setFloat64(gC + 8 + 8 * kC, wC[kC], !0);
      return nz(yC).set(cC, yC.byteOffset + gC + 32), !0
    }

    function Zz(CC, FC) {
      return !(CC.Gn(325, FC, 0) < 0)
    }

    function Ez(CC, FC, zC, IC, wC, cC) {
      const gC = CC.Gn(384, FC, 16);
      if (gC < 0) return !1;
      const yC = CC.view;
      return yC.setUint32(gC + 0, zC, !0), yC.setUint32(gC + 4, IC, !0), yC.setFloat32(gC + 8, wC, !0), yC.setFloat32(gC + 12, cC, !0), !0
    }

    function Qz(CC, FC, zC, IC, wC, cC, gC) {
      const yC = CC.Gn(385, FC, 36 + gC.length);
      if (yC < 0) return !1;
      const kC = CC.view;
      kC.setUint32(yC + 0, zC, !0), kC.setUint32(yC + 4, IC, !0);
      for (let GC = 0; GC < 3; GC++) kC.setFloat64(yC + 8 + 8 * GC, wC[GC], !0);
      return kC.setUint32(yC + 32, cC, !0), nz(kC).set(gC, kC.byteOffset + yC + 36), !0
    }

    function Dz(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
      const GC = CC.Gn(386, FC, 56 + kC.length);
      if (GC < 0) return !1;
      const vC = CC.view;
      vC.setUint32(GC + 0, zC, !0), vC.setUint8(GC + 4, IC);
      for (let pC = 0; pC < 4; pC++) vC.setFloat32(GC + 8 + 4 * pC, wC[pC], !0);
      for (let pC = 0; pC < 3; pC++) vC.setFloat64(GC + 24 + 8 * pC, cC[pC], !0);
      return vC.setUint32(GC + 48, gC, !0), vC.setUint32(GC + 52, yC, !0), nz(vC).set(kC, vC.byteOffset + GC + 56), !0
    }

    function uz(CC, FC, zC, IC, wC, cC, gC, yC, kC) {
      const GC = CC.Gn(387, FC, 56);
      if (GC < 0) return !1;
      const vC = CC.view;
      vC.setUint32(GC + 0, zC, !0), vC.setUint16(GC + 4, IC, !0), vC.setUint8(GC + 6, wC);
      for (let pC = 0; pC < 3; pC++) vC.setFloat64(GC + 8 + 8 * pC, cC[pC], !0);
      for (let pC = 0; pC < 2; pC++) vC.setFloat32(GC + 32 + 4 * pC, gC[pC], !0);
      vC.setFloat32(GC + 40, yC, !0);
      for (let pC = 0; pC < 3; pC++) vC.setFloat32(GC + 44 + 4 * pC, kC[pC], !0);
      return !0
    }

    function qz(CC, FC, zC) {
      const IC = CC.Gn(388, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setUint32(IC + 0, zC, !0), !0
    }

    function dz(CC, FC, zC, IC) {
      const wC = CC.Gn(389, FC, 8);
      if (wC < 0) return !1;
      const cC = CC.view;
      return cC.setInt32(wC + 0, zC, !0), cC.setFloat32(wC + 4, IC, !0), !0
    }

    function hz(CC, FC, zC, IC) {
      const wC = CC.Gn(390, FC, 8);
      if (wC < 0) return !1;
      const cC = CC.view;
      return cC.setInt32(wC + 0, zC, !0), cC.setFloat32(wC + 4, IC, !0), !0
    }

    function Tz(CC, FC, zC, IC, wC, cC) {
      const gC = CC.Gn(391, FC, 12);
      if (gC < 0) return !1;
      const yC = CC.view;
      return yC.setFloat32(gC + 0, zC, !0), yC.setFloat32(gC + 4, IC, !0), yC.setUint8(gC + 8, wC), yC.setUint8(gC + 9, cC), !0
    }

    function Bz(CC, FC, zC) {
      const IC = CC.Gn(392, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setUint32(IC + 0, zC, !0), !0
    }

    function Xz(CC, FC, zC, IC, wC) {
      const cC = CC.Gn(393, FC, 12);
      if (cC < 0) return !1;
      const gC = CC.view;
      return gC.setUint32(cC + 0, zC, !0), gC.setUint16(cC + 4, IC, !0), gC.setFloat32(cC + 8, wC, !0), !0
    }

    function mz(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC) {
      const MC = CC.Gn(394, FC, 60 + nC.length);
      if (MC < 0) return !1;
      const NC = CC.view;
      NC.setUint32(MC + 0, zC, !0), NC.setUint16(MC + 4, IC, !0), NC.setUint8(MC + 6, wC), NC.setUint8(MC + 7, cC);
      for (let iC = 0; iC < 3; iC++) NC.setFloat64(MC + 8 + 8 * iC, gC[iC], !0);
      NC.setFloat32(MC + 32, yC, !0), NC.setInt32(MC + 36, kC, !0);
      for (let iC = 0; iC < 3; iC++) NC.setFloat32(MC + 40 + 4 * iC, GC[iC], !0);
      return NC.setFloat32(MC + 52, vC, !0), NC.setFloat32(MC + 56, pC, !0), nz(NC).set(nC, NC.byteOffset + MC + 60), !0
    }

    function Lz(CC, FC, zC) {
      const IC = CC.Gn(398, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setUint32(IC + 0, zC, !0), !0
    }

    function lz(CC, FC, zC, IC, wC) {
      const cC = CC.Gn(399, FC, 12);
      if (cC < 0) return !1;
      const gC = CC.view;
      return gC.setUint32(cC + 0, zC, !0), gC.setUint32(cC + 4, IC, !0), gC.setFloat32(cC + 8, wC, !0), !0
    }

    function ez(CC, FC, zC) {
      const IC = CC.Gn(400, FC, 128);
      if (IC < 0) return !1;
      const wC = CC.view;
      for (let cC = 0; cC < 32; cC++) wC.setFloat32(IC + 0 + 4 * cC, zC[cC], !0);
      return !0
    }

    function sz(CC, FC, zC) {
      const IC = CC.Gn(448, FC, 4);
      if (IC < 0) return !1;
      return CC.view.setFloat32(IC + 0, zC, !0), !0
    }

    function jz(CC, FC, zC, IC) {
      const wC = CC.Gn(450, FC, 12);
      if (wC < 0) return !1;
      const cC = CC.view;
      for (let gC = 0; gC < 2; gC++) cC.setFloat32(wC + 0 + 4 * gC, zC[gC], !0);
      return cC.setUint8(wC + 8, IC), !0
    }

    function Kz(CC, FC, zC, IC) {
      const wC = CC.Gn(452, FC, 8);
      if (wC < 0) return !1;
      const cC = CC.view;
      return cC.setFloat32(wC + 0, zC, !0), cC.setUint8(wC + 4, IC), !0
    }

    function Yz(CC, FC, zC, IC, wC) {
      const cC = CC.Gn(454, FC, 4);
      if (cC < 0) return !1;
      const gC = CC.view;
      return gC.setUint8(cC + 0, zC), gC.setUint8(cC + 1, IC), gC.setUint8(cC + 2, wC), !0
    }

    function rz(CC, FC, zC, IC) {
      const wC = CC.Gn(455, FC, 40);
      if (wC < 0) return !1;
      const cC = CC.view;
      for (let gC = 0; gC < 9; gC++) cC.setInt32(wC + 0 + 4 * gC, zC[gC], !0);
      return cC.setUint32(wC + 36, IC, !0), !0
    }

    function Az(CC, FC, zC, IC) {
      const wC = CC.Gn(456, FC, 8);
      if (wC < 0) return !1;
      const cC = CC.view;
      return cC.setFloat32(wC + 0, zC, !0), cC.setUint8(wC + 4, IC), !0
    }

    function oz(CC, FC, zC, IC, wC) {
      const cC = CC.Gn(457, FC, 16);
      if (cC < 0) return !1;
      const gC = CC.view;
      for (let yC = 0; yC < 3; yC++) gC.setInt32(cC + 0 + 4 * yC, zC[yC], !0);
      for (let yC = 0; yC < 3; yC++) gC.setInt8(cC + 12 + 1 * yC, IC[yC]);
      return gC.setUint8(cC + 15, wC), !0
    }

    function CI(CC, FC, zC, IC) {
      const wC = CC.Gn(458, FC, 16);
      if (wC < 0) return !1;
      const cC = CC.view;
      for (let gC = 0; gC < 3; gC++) cC.setFloat32(wC + 0 + 4 * gC, zC[gC], !0);
      return cC.setFloat32(wC + 12, IC, !0), !0
    }

    function FI(CC, FC, zC, IC, wC) {
      const cC = CC.Gn(459, FC, 12);
      if (cC < 0) return !1;
      const gC = CC.view;
      return gC.setInt32(cC + 0, zC, !0), gC.setUint32(cC + 4, IC, !0), gC.setUint8(cC + 8, wC), !0
    }

    function zI(CC, FC, zC, IC) {
      const wC = CC.Gn(530, FC, 4 + IC.length);
      if (wC < 0) return !1;
      const cC = CC.view;
      return cC.setUint8(wC + 0, zC), nz(cC).set(IC, cC.byteOffset + wC + 4), !0
    }

    function II(CC, FC, zC, IC, wC, cC) {
      const gC = CC.Gn(531, FC, 12 + cC.length);
      if (gC < 0) return !1;
      const yC = CC.view;
      return yC.setFloat32(gC + 0, zC, !0), yC.setFloat32(gC + 4, IC, !0), yC.setUint32(gC + 8, wC, !0), nz(yC).set(cC, yC.byteOffset + gC + 12), !0
    }

    function wI(CC, FC, zC, IC, wC, cC) {
      const gC = CC.Gn(532, FC, 12 + cC.length);
      if (gC < 0) return !1;
      const yC = CC.view;
      return yC.setInt32(gC + 0, zC, !0), yC.setInt32(gC + 4, IC, !0), yC.setUint32(gC + 8, wC, !0), nz(yC).set(cC, yC.byteOffset + gC + 12), !0
    }

    function cI(CC, FC, zC, IC, wC) {
      const cC = CC.Gn(533, FC, 8 + wC.length);
      if (cC < 0) return !1;
      const gC = CC.view;
      return gC.setInt32(cC + 0, zC, !0), gC.setInt32(cC + 4, IC, !0), nz(gC).set(wC, gC.byteOffset + cC + 8), !0
    }

    function gI(CC, FC) {
      return !(CC.Gn(576, FC, 0) < 0)
    }

    function yI(CC, FC, zC, IC, wC, cC) {
      const gC = CC.Gn(577, FC, 36 + cC.length);
      if (gC < 0) return !1;
      const yC = CC.view;
      yC.setUint8(gC + 0, zC);
      for (let kC = 0; kC < 16; kC++) yC.setUint8(gC + 4 + 1 * kC, IC[kC]);
      for (let kC = 0; kC < 16; kC++) yC.setUint8(gC + 20 + 1 * kC, wC[kC]);
      return nz(yC).set(cC, yC.byteOffset + gC + 36), !0
    }

    function kI(CC, FC, zC, IC) {
      const wC = CC.Gn(578, FC, 4 + IC.length);
      if (wC < 0) return !1;
      const cC = CC.view;
      return cC.setUint8(wC + 0, zC), nz(cC).set(IC, cC.byteOffset + wC + 4), !0
    }

    function GI(CC, FC, zC, IC, wC, cC, gC, yC) {
      const kC = CC.Gn(579, FC, 36);
      if (kC < 0) return !1;
      const GC = CC.view;
      return GC.setFloat64(kC + 0, zC, !0), GC.setFloat64(kC + 8, IC, !0), GC.setFloat64(kC + 16, wC, !0), GC.setFloat64(kC + 24, cC, !0), GC.setUint16(kC + 32, gC, !0), GC.setUint8(kC + 34, yC), !0
    }
    class vI {
      constructor(CC, FC) {
        this.core = CC, this.afterCall = FC
      }
      canModify(CC, FC, zC) {
        const IC = this.core.H0(CC, FC, zC);
        return this.afterCall(), IC
      }
      terrainBlocked(CC, FC, zC, IC, wC) {
        const cC = this.core.bCC(CC, FC, zC, IC, wC);
        return this.afterCall(), cC
      }
      Ln(CC, FC, zC, IC) {
        const wC = this.core.gCC(CC, FC, zC, IC);
        return this.afterCall(), wC
      }
      blockData(CC, FC, zC) {
        const IC = this.core.bY(CC, FC, zC);
        return this.afterCall(), IC
      }
      cameraSweep(CC, FC, zC, IC, wC, cC, gC) {
        const yC = this.core.mY(CC, FC, zC, IC, wC, cC, gC);
        return this.afterCall(), yC
      }
      hasServerTarget(CC) {
        const FC = this.core.y_(CC);
        return this.afterCall(), FC
      }
      entityInteractable(CC) {
        const FC = this.core.u6(CC);
        return this.afterCall(), FC
      }
      entityCrouching(CC) {
        const FC = this.core.w6(CC);
        return this.afterCall(), FC
      }
      entityDrawn(CC) {
        const FC = this.core.f6(CC);
        return this.afterCall(), FC
      }
      predictServerPosition(CC, FC, zC, IC) {
        const wC = this.core.h_(CC, FC, zC, IC);
        return this.afterCall(), wC
      }
      setOtherEntitySetting(CC, FC, zC) {
        const IC = this.core.pCC(CC, FC, zC);
        return this.afterCall(), IC
      }
      entityInfoBatch(CC) {
        const FC = this.core.H6(CC);
        return this.afterCall(), FC
      }
      entityName(CC) {
        const FC = this.core.E1(CC);
        return this.afterCall(), FC
      }
      hasEffect(CC, FC) {
        const zC = this.core.F_(CC, FC);
        return this.afterCall(), zC
      }
      scratchPtr() {
        const CC = this.core.zCC();
        return this.afterCall(), CC
      }
      invSwap(CC, FC) {
        const zC = this.core.J_(CC, FC);
        return this.afterCall(), zC
      }
      invMove(CC, FC, zC) {
        const IC = this.core.M_(CC, FC, zC);
        return this.afterCall(), IC
      }
      invQuickMove(CC, FC, zC, IC) {
        const wC = this.core.N_(CC, FC, zC, IC);
        return this.afterCall(), wC
      }
      invRemove(CC, FC, zC) {
        const IC = this.core.i_(CC, FC, zC);
        return this.afterCall(), IC
      }
      invEnchant(CC, FC, zC, IC, wC) {
        const cC = this.core.n_(CC, FC, zC, IC, wC);
        return this.afterCall(), cC
      }
      craft(CC, FC, zC) {
        const IC = this.core.craft(CC, FC, zC);
        return this.afterCall(), IC
      }
      salvage(CC, FC, zC) {
        const IC = this.core.salvage(CC, FC, zC);
        return this.afterCall(), IC
      }
      selectSlot(CC) {
        const FC = this.core.ICC(CC);
        return this.afterCall(), FC
      }
      closeChest() {
        const CC = this.core.I5();
        return this.afterCall(), CC
      }
      itemAttributesBatch(CC) {
        const FC = this.core.f_(CC);
        return this.afterCall(), FC
      }
      itemNames() {
        const CC = this.core.HZ();
        return this.afterCall(), CC
      }
      blockProps() {
        const CC = this.core.EY();
        return this.afterCall(), CC
      }
      itemProps() {
        const CC = this.core.U_();
        return this.afterCall(), CC
      }
      salvageRecipe(CC) {
        const FC = this.core.CCC(CC);
        return this.afterCall(), FC
      }
      craftingView(CC, FC, zC) {
        const IC = this.core.u4(CC, FC, zC);
        return this.afterCall(), IC
      }
      directorView() {
        const CC = this.core.Z2();
        return this.afterCall(), CC
      }
      directorDefaultPose() {
        const CC = this.core.q4();
        return this.afterCall(), CC
      }
      directorEntity(CC) {
        const FC = this.core.K4(CC);
        return this.afterCall(), FC
      }
      directorPose(CC, FC, zC, IC, wC, cC) {
        const gC = this.core.o4(CC, FC, zC, IC, wC, cC);
        return this.afterCall(), gC
      }
      passTimings(CC) {
        const FC = this.core.b_(CC);
        return this.afterCall(), FC
      }
      drawCensus() {
        const CC = this.core.I6();
        return this.afterCall(), CC
      }
      sceneDraws() {
        const CC = this.core.FCC();
        return this.afterCall(), CC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);