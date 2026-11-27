#include "NCProgress.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"
IMPLEMENT_SIMPLE_AUTOMATION_TEST(FNCProgressTest, "NeonCoast.Gameplay.ContractAndEconomy",
    EAutomationTestFlags::EditorContext | EAutomationTestFlags::EngineFilter)
bool FNCProgressTest::RunTest(const FString&)
{
    FNCProgress P;
    TestFalse(TEXT("Reject identical markers"), P.Begin("a","x","x",10));
    TestFalse(TEXT("Reject negative reward"), P.Begin("a","x","y",-10));
    TestTrue(TEXT("Accept contract"), P.Begin("a","x","y",250));
    TestFalse(TEXT("Cannot skip pickup"), P.Reach("y"));
    TestFalse(TEXT("Cannot replace active contract"), P.Begin("b","x","y",250));
    TestTrue(TEXT("Pickup"), P.Reach("x"));
    TestTrue(TEXT("Delivery"), P.Reach("y"));
    TestFalse(TEXT("Cannot collect payout twice"), P.Reach("y"));
    TestEqual(TEXT("Cash"), P.Cash, int64(250));
    TestEqual(TEXT("Completed"), P.CompletedContracts, 1);
    TestFalse(TEXT("Reject overspend"), P.Purchase(251));
    TestFalse(TEXT("Reject negative purchase"), P.Purchase(-1));
    TestTrue(TEXT("Valid purchase"), P.Purchase(50));
    TestEqual(TEXT("Remaining"), P.Cash, int64(200));
    return true;
}
#endif
