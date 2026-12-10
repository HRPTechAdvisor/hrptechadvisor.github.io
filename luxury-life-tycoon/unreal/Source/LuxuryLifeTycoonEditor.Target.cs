using UnrealBuildTool;
public class LuxuryLifeTycoonEditorTarget : TargetRules
{
    public LuxuryLifeTycoonEditorTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.Latest;
        ExtraModuleNames.Add("LuxuryLifeTycoon");
    }
}