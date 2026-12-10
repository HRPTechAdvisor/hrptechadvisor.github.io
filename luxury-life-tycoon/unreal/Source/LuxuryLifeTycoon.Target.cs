using UnrealBuildTool;
public class LuxuryLifeTycoonTarget : TargetRules
{
    public LuxuryLifeTycoonTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Game;
        DefaultBuildSettings = BuildSettingsVersion.Latest;
        ExtraModuleNames.Add("LuxuryLifeTycoon");
    }
}