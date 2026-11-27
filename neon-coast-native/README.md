# NEON COAST 2097 | Native production foundation

This is original Unreal Engine C++ source, intended to extend Epic's City Sample rather than imitate it with primitive browser geometry. **Not a compiled game, not a standalone Unreal project, and not an Android APK.** Epic's assets are not included or redistributed here.

## Install on Windows
1. In Epic Games Launcher, obtain [City Sample from Fab](https://www.fab.com/listings/4898e707-7855-404b-af0e-a505ee690e68) and create a local project with its matching UE version. Check the sample license and hardware requirements.
2. Install Visual Studio 2022 with Game development with C++ and the SDK recommended by that UE version. Launch the untouched sample and confirm it runs.
3. Download this branch, extract it, and enter the neon-coast-native folder. Run PowerShell:
   `powershell -ExecutionPolicy Bypass -File .\Install-NeonCoast.ps1 -Project "D:\Projects\CitySample\CitySample.uproject"`
4. Open the .uproject and compile the new plugin. If the IDE is required, generate project files and build the Development Editor configuration.
5. In a Blueprint, Get Game Instance Subsystem -> NCSession. Bind OnStateChanged to update HUD. StartContract with contract id, pickup id, delivery id, and reward.
6. Place two NCContractMarker actors and set their MarkerId values. Ensure controlled character/vehicle collision overlaps the trigger. Use OnContractAdvanced to drive visual/audio feedback. Hook SaveProfile to pause and explicit save actions.
7. Bind gameplay events to ReportOffense, ApplyDamage, Respawn and UpdatePursuit. Pursuit requires a real detector (police perception/line of sight); the plugin only maintains the state. It does not spawn police.
8. In Unreal's Session Frontend / Automation, run NeonCoast.Gameplay.ContractAndEconomy.

## Implemented in source
- Contract state machine with validated pickup, delivery and one-time payment.
- Economy, reputation, progression and purchase validation.
- Versioned local save/load.
- Wanted-level escalation and timed decay.
- Health and respawn state.
- Blueprint-readable state and marker actors.
- Automation test source for contract/economy invariants.

The source has not been compiled or run in Unreal in this environment. The City Sample map, player, AI, cars, audio and controls still need to be connected in-editor; the sample supplies the baseline simulation. No claim of AAA parity or a finished game.

## Production plan / acceptance gates
See PRODUCTION.md.
