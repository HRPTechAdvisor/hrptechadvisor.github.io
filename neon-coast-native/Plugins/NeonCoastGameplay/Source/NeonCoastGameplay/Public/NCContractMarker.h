#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NCContractMarker.generated.h"

class USphereComponent;

UCLASS(Blueprintable)
class NEONCOASTGAMEPLAY_API ANCContractMarker : public AActor
{
    GENERATED_BODY()
public:
    ANCContractMarker();
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Neon Coast") FName MarkerId;
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly) TObjectPtr<USphereComponent> Trigger;
    UFUNCTION(BlueprintImplementableEvent, Category="Neon Coast") void OnContractAdvanced();
protected:
    virtual void BeginPlay() override;
private:
    UFUNCTION() void HandleOverlap(UPrimitiveComponent* Component, AActor* Other, UPrimitiveComponent* OtherComponent,
        int32 BodyIndex, bool bFromSweep, const FHitResult& Hit);
};
