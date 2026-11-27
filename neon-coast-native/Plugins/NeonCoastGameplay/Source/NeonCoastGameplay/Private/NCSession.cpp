#include "NCSession.h"
#include "Kismet/GameplayStatics.h"

const FString UNCSession::Slot = TEXT("NeonCoast_Profile_01");
void UNCSession::Initialize(FSubsystemCollectionBase& Collection)
{
    Super::Initialize(Collection);
    LoadProfile();
}
int32 UNCSession::GetWantedLevel() const { return FMath::Clamp(FMath::CeilToInt(Heat / 20.f), 0, 5); }
bool UNCSession::StartContract(FName Id, FName Pickup, FName Drop, int32 Reward)
{
    if (!Progress.Begin(Id, Pickup, Drop, Reward)) return false;
    OnStateChanged.Broadcast(); return true;
}
bool UNCSession::ReachMarker(FName Marker)
{
    if (!Progress.Reach(Marker)) return false;
    OnStateChanged.Broadcast(); return true;
}
bool UNCSession::CancelContract()
{
    if (!Progress.Cancel()) return false;
    OnStateChanged.Broadcast(); return true;
}
bool UNCSession::Buy(int32 Price)
{
    if (!Progress.Purchase(Price)) return false;
    OnStateChanged.Broadcast(); return true;
}
void UNCSession::ReportOffense(float Severity)
{
    if (!FMath::IsFinite(Severity) || Severity <= 0) return;
    Heat = FMath::Clamp(Heat + Severity, 0.f, 100.f);
    UnseenSeconds = 0; OnStateChanged.Broadcast();
}
void UNCSession::UpdatePursuit(float DeltaSeconds, bool bObserved)
{
    if (!FMath::IsFinite(DeltaSeconds) || DeltaSeconds <= 0 || Heat <= 0) return;
    const int32 Before = GetWantedLevel();
    const float Step = FMath::Min(DeltaSeconds, 1.f);
    if (bObserved) UnseenSeconds = 0;
    else
    {
        UnseenSeconds += Step;
        if (UnseenSeconds > 10.f) Heat = FMath::Max(0.f, Heat - Step * 2.f);
    }
    if (Before != GetWantedLevel()) OnStateChanged.Broadcast();
}
void UNCSession::ApplyDamage(float Amount)
{
    if (!FMath::IsFinite(Amount) || Amount <= 0) return;
    Health = FMath::Clamp(Health - Amount, 0.f, 100.f);
    OnStateChanged.Broadcast();
}
void UNCSession::Respawn(int32 Fee)
{
    Progress.Cash = FMath::Max<int64>(0, Progress.Cash - FMath::Max(0, Fee));
    Health = 100; Heat = 0; UnseenSeconds = 0;
    Progress.Cancel(); OnStateChanged.Broadcast();
}
bool UNCSession::SaveProfile()
{
    auto* Data = Cast<UNCSaveGame>(UGameplayStatics::CreateSaveGameObject(UNCSaveGame::StaticClass()));
    if (!Data) return false;
    Data->Progress = Progress;
    return UGameplayStatics::SaveGameToSlot(Data, Slot, 0);
}
bool UNCSession::LoadProfile()
{
    auto* Data = Cast<UNCSaveGame>(UGameplayStatics::LoadGameFromSlot(Slot, 0));
    if (!Data || Data->SchemaVersion != 1) return false;
    const FNCProgress& P = Data->Progress;
    if (P.Cash < 0 || P.Cash > 9000000000000000LL || P.CompletedContracts < 0 || P.Reputation < 0 || P.Reputation > 100000) return false;
    if (P.Stage != ENCContractStage::None &&
        ((P.Stage != ENCContractStage::Pickup && P.Stage != ENCContractStage::Delivery) ||
        P.ContractId.IsNone() || P.PickupId.IsNone() || P.DeliveryId.IsNone() ||
        P.PickupId == P.DeliveryId || P.Reward <= 0 || P.Reward > 1000000)) return false;
    Progress = P; Heat = 0; Health = 100; UnseenSeconds = 0;
    OnStateChanged.Broadcast(); return true;
}
