#pragma once
#include "CoreMinimal.h"
#include "GameFramework/SaveGame.h"
#include "NCProgress.generated.h"

UENUM(BlueprintType)
enum class ENCContractStage : uint8 { None, Pickup, Delivery };

USTRUCT(BlueprintType)
struct NEONCOASTGAMEPLAY_API FNCProgress
{
    GENERATED_BODY()
    UPROPERTY(BlueprintReadOnly, SaveGame) int64 Cash = 0;
    UPROPERTY(BlueprintReadOnly, SaveGame) int32 CompletedContracts = 0;
    UPROPERTY(BlueprintReadOnly, SaveGame) int32 Reputation = 0;
    UPROPERTY(BlueprintReadOnly, SaveGame) FName ContractId = NAME_None;
    UPROPERTY(BlueprintReadOnly, SaveGame) FName PickupId = NAME_None;
    UPROPERTY(BlueprintReadOnly, SaveGame) FName DeliveryId = NAME_None;
    UPROPERTY(BlueprintReadOnly, SaveGame) int32 Reward = 0;
    UPROPERTY(BlueprintReadOnly, SaveGame) ENCContractStage Stage = ENCContractStage::None;

    bool Begin(FName Id, FName Pickup, FName Drop, int32 Amount);
    bool Reach(FName Marker);
    bool Purchase(int32 Cost);
    bool Cancel();
};

UCLASS()
class NEONCOASTGAMEPLAY_API UNCSaveGame : public USaveGame
{
    GENERATED_BODY()
public:
    UPROPERTY(SaveGame) int32 SchemaVersion = 1;
    UPROPERTY(SaveGame) FNCProgress Progress;
};
