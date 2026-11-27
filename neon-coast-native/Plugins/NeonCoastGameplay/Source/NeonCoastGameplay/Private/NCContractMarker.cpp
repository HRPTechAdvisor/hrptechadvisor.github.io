#include "NCContractMarker.h"
#include "NCSession.h"
#include "Components/SphereComponent.h"
#include "Engine/GameInstance.h"
#include "GameFramework/Pawn.h"
#include "GameFramework/Controller.h"

ANCContractMarker::ANCContractMarker()
{
    Trigger = CreateDefaultSubobject<USphereComponent>(TEXT("Trigger"));
    SetRootComponent(Trigger);
    Trigger->InitSphereRadius(250.f);
    Trigger->SetCollisionEnabled(ECollisionEnabled::QueryOnly);
    Trigger->SetCollisionResponseToAllChannels(ECR_Ignore);
    Trigger->SetCollisionResponseToChannel(ECC_Pawn, ECR_Overlap);
    Trigger->SetCollisionResponseToChannel(ECC_Vehicle, ECR_Overlap);
    Trigger->SetGenerateOverlapEvents(true);
}
void ANCContractMarker::BeginPlay()
{
    Super::BeginPlay();
    Trigger->OnComponentBeginOverlap.AddDynamic(this, &ANCContractMarker::HandleOverlap);
}
void ANCContractMarker::HandleOverlap(UPrimitiveComponent*, AActor* Other, UPrimitiveComponent*, int32, bool, const FHitResult&)
{
    if (MarkerId.IsNone()) return;
    auto* Pawn = Cast<APawn>(Other);
    if (!Pawn || !Pawn->IsLocallyControlled() || !Pawn->GetController() || !Pawn->GetController()->IsPlayerController()) return;
    if (auto* GI = GetGameInstance())
    {
        if (auto* Session = GI->GetSubsystem<UNCSession>())
        {
            if (Session->ReachMarker(MarkerId))
            {
                Session->SaveProfile();
                OnContractAdvanced();
            }
        }
    }
}
