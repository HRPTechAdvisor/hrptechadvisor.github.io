#include "NCProgress.h"

bool FNCProgress::Begin(FName Id, FName Pickup, FName Drop, int32 Amount)
{
    if (Stage != ENCContractStage::None || Id.IsNone() || Pickup.IsNone() ||
        Drop.IsNone() || Pickup == Drop || Amount <= 0 || Amount > 1000000) return false;
    ContractId = Id; PickupId = Pickup; DeliveryId = Drop; Reward = Amount;
    Stage = ENCContractStage::Pickup;
    return true;
}
bool FNCProgress::Reach(FName Marker)
{
    if (Stage == ENCContractStage::Pickup && Marker == PickupId)
    {
        Stage = ENCContractStage::Delivery;
        return true;
    }
    if (Stage != ENCContractStage::Delivery || Marker != DeliveryId) return false;
    Cash = FMath::Min<int64>(Cash, 9000000000000000LL - Reward) + Reward;
    CompletedContracts = FMath::Min(CompletedContracts, MAX_int32 - 1) + 1;
    Reputation = FMath::Min(Reputation, 99990) + 10;
    Cancel();
    return true;
}
bool FNCProgress::Purchase(int32 Cost)
{
    if (Cost <= 0 || Cash < Cost) return false;
    Cash -= Cost; return true;
}
bool FNCProgress::Cancel()
{
    if (Stage == ENCContractStage::None) return false;
    ContractId = PickupId = DeliveryId = NAME_None;
    Reward = 0; Stage = ENCContractStage::None; return true;
}
