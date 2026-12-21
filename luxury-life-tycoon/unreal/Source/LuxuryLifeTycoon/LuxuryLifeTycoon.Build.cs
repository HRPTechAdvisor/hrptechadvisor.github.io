using UnrealBuildTool;
public class LuxuryLifeTycoon : ModuleRules
{
    public LuxuryLifeTycoon(ReadOnlyTargetRules Target) : base(Target)
    {
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PublicDependencyModuleNames.AddRange(new string[] {"Core","CoreUObject","Engine","InputCore"});
    }
}