#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "GameFramework/GameModeBase.h"
#include "GameFramework/HUD.h"
#include "LLTGame.generated.h"

class UStaticMeshComponent;
class AStaticMeshActor;



UCLASS()
class LUXURYLIFETYCOON_API ALLTCharacter : public ACharacter
{
    GENERATED_BODY()
public:
    ALLTCharacter();
    virtual void SetupPlayerInputComponent(UInputComponent* Input) override;
    virtual void Tick(float DeltaSeconds) override;
    int32 Cash = 1000;
    int32 Wood = 0;
    int32 Stone = 0;
    int32 Bricks = 0;
    int32 Businesses = 0;
    int32 Built = 0;
    FString Message = TEXT("Explore: E interact | C craft | B build");
private:
    float IncomeClock = 0.0f;
    void Forward(float Value);
    void Right(float Value);
    void Interact();
    void Craft();
    void Build();
};

UCLASS()
class LUXURYLIFETYCOON_API ALLTHUD : public AHUD
{
    GENERATED_BODY()
public:
    virtual void DrawHUD() override;
};

UCLASS()
class LUXURYLIFETYCOON_API ALLTGameMode : public AGameModeBase
{
    GENERATED_BODY()
public:
    ALLTGameMode();
    virtual void InitGame(const FString& MapName, const FString& Options, FString& ErrorMessage) override;
    virtual void StartPlay() override;
    AStaticMeshActor* Box(FVector Location, FVector Size, FName Tag);
private:
    void GenerateCity();
};
