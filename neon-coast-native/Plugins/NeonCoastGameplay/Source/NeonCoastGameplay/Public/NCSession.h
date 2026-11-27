#pragma once
#include "CoreMinimal.h"
#include "Subsystems/GameInstanceSubsystem.h"
#include "NCProgress.h"
#include "NCSession.generated.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE(FNCStateChanged);

UCLASS()
class NEONCOASTGAMEPLAY_API UNCSession : public UGameInstanceSubsystem
{
    GENERATED_BODY()
public:
    virtual void Initialize(FSubsystemCollectionBase& Collection) override;
    UPROPERTY(BlueprintAssignable) FNCStateChanged OnStateChanged;
    UFUNCTION(BlueprintPure, Category="Neon Coast") FNCProgress GetProgress() const { return Progress; }
    UFUNCTION(BlueprintPure, Category="Neon Coast") int32 GetWantedLevel() const;
    UFUNCTION(BlueprintPure, Category="Neon Coast") float GetHealth() const { return Health; }
    UFUNCTION(BlueprintCallable, Category="Neon Coast") bool StartContract(FName Id, FName Pickup, FName Drop, int32 Reward);
    UFUNCTION(BlueprintCallable, Category="Neon Coast") bool ReachMarker(FName Marker);
    UFUNCTION(BlueprintCallable, Category="Neon Coast") bool CancelContract();
    UFUNCTION(BlueprintCallable, Category="Neon Coast") bool Buy(int32 Price);
    UFUNCTION(BlueprintCallable, Category="Neon Coast") void ReportOffense(float Severity);
    UFUNCTION(BlueprintCallable, Category="Neon Coast") void UpdatePursuit(float DeltaSeconds, bool bObserved);
    UFUNCTION(BlueprintCallable, Category="Neon Coast") void ApplyDamage(float Amount);
    UFUNCTION(BlueprintCallable, Category="Neon Coast") void Respawn(int32 Fee);
    UFUNCTION(BlueprintCallable, Category="Neon Coast") bool SaveProfile();
    UFUNCTION(BlueprintCallable, Category="Neon Coast") bool LoadProfile();
private:
    FNCProgress Progress;
    float Heat = 0;
    float UnseenSeconds = 0;
    float Health = 100;
    static const FString Slot;
};
