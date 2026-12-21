#include "LLTGame.h"
#include "Modules/ModuleManager.h"
#include "Camera/CameraComponent.h"
#include "GameFramework/SpringArmComponent.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "GameFramework/PlayerStart.h"
#include "Components/InputComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Components/DirectionalLightComponent.h"
#include "Engine/StaticMeshActor.h"
#include "Engine/DirectionalLight.h"
#include "Engine/SkyLight.h"
#include "Components/SkyAtmosphereComponent.h"
#include "Components/SkyLightComponent.h"
#include "Components/TextRenderComponent.h"
#include "Engine/StaticMesh.h"
#include "Engine/World.h"
#include "EngineUtils.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"

IMPLEMENT_PRIMARY_GAME_MODULE(FDefaultGameModuleImpl, LuxuryLifeTycoon, "LuxuryLifeTycoon");

ALLTCharacter::ALLTCharacter()
{
    PrimaryActorTick.bCanEverTick = true;
    bUseControllerRotationYaw = false;
    GetCharacterMovement()->bOrientRotationToMovement = true;
    GetCharacterMovement()->MaxWalkSpeed = 650.f;
    auto* Arm = CreateDefaultSubobject<USpringArmComponent>(TEXT("CameraArm"));
    Arm->SetupAttachment(RootComponent);
    Arm->TargetArmLength = 550.f;
    Arm->bUsePawnControlRotation = true;
    auto* Camera = CreateDefaultSubobject<UCameraComponent>(TEXT("Camera"));
    Camera->SetupAttachment(Arm, USpringArmComponent::SocketName);
    auto* Body = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("PrototypeBody"));
    Body->SetupAttachment(RootComponent);
    Body->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cube.Cube")));
    Body->SetRelativeScale3D(FVector(.55f,.55f,1.45f));
    Body->SetCollisionEnabled(ECollisionEnabled::NoCollision);
}
void ALLTCharacter::SetupPlayerInputComponent(UInputComponent* Input)
{
    Super::SetupPlayerInputComponent(Input);
    Input->BindAxis("Forward",this,&ALLTCharacter::Forward);
    Input->BindAxis("Right",this,&ALLTCharacter::Right);
    Input->BindAxis("Turn",this,&APawn::AddControllerYawInput);
    Input->BindAxis("Look",this,&APawn::AddControllerPitchInput);
    Input->BindAction("Jump",IE_Pressed,this,&ACharacter::Jump);
    Input->BindAction("Jump",IE_Released,this,&ACharacter::StopJumping);
    Input->BindAction("Interact",IE_Pressed,this,&ALLTCharacter::Interact);
    Input->BindAction("Craft",IE_Pressed,this,&ALLTCharacter::Craft);
    Input->BindAction("Build",IE_Pressed,this,&ALLTCharacter::Build);
}
void ALLTCharacter::Forward(float Value)
{
    if(Controller) AddMovementInput(FRotator(0,Controller->GetControlRotation().Yaw,0).Vector(),Value);
}
void ALLTCharacter::Right(float Value)
{
    if(Controller) AddMovementInput(FRotationMatrix(FRotator(0,Controller->GetControlRotation().Yaw,0)).GetUnitAxis(EAxis::Y),Value);
}
void ALLTCharacter::Tick(float Dt)
{
    Super::Tick(Dt);
    IncomeClock += Dt;
    if(IncomeClock >= 5.f)
    {
        const int32 Cycles = FMath::FloorToInt(IncomeClock/5.f);
        IncomeClock -= Cycles*5.f;
        Cash += Cycles*Businesses*25;
    }
}
void ALLTCharacter::Interact()
{
    AStaticMeshActor* Best = nullptr;
    float BestDistance = 650.f;
    for(TActorIterator<AStaticMeshActor> It(GetWorld()); It; ++It)
    {
        if(!It->ActorHasTag("Wood") && !It->ActorHasTag("Stone") && !It->ActorHasTag("Business")) continue;
        const float Dist = FVector::Dist(GetActorLocation(),It->GetActorLocation());
        if(Dist < BestDistance) { BestDistance = Dist; Best = *It; }
    }
    if(!Best) { Message=TEXT("Move closer to a tree, stone or storefront."); return; }
    if(Best->ActorHasTag("Wood")) { Wood+=3; Best->Destroy(); Message=TEXT("+3 wood"); }
    else if(Best->ActorHasTag("Stone")) { Stone+=3; Best->Destroy(); Message=TEXT("+3 stone"); }
    else if(Cash>=250) { Cash-=250; ++Businesses; Best->Tags.Remove(FName("Business")); Best->Tags.Add(FName("Owned")); if(auto* Label=Best->FindComponentByClass<UTextRenderComponent>()) Label->SetText(FText::FromString(TEXT("Owned"))); Message=TEXT("Store acquired: +$25 every 5 seconds"); }
    else Message=TEXT("Store costs $250.");
}
void ALLTCharacter::Craft()
{
    if(Wood<2 || Stone<2) { Message=TEXT("Craft requires 2 wood and 2 stone."); return; }
    Wood-=2; Stone-=2; Bricks+=4; Message=TEXT("Crafted 4 construction bricks.");
}
void ALLTCharacter::Build()
{
    if(Bricks<1 || Built>=100) { Message=TEXT("Need bricks or building limit reached."); return; }
    auto* Mode = GetWorld()->GetAuthGameMode<ALLTGameMode>();
    if(!Mode) return;
    FVector P=GetActorLocation()+GetActorForwardVector()*270.f;
    P.X=FMath::GridSnap(P.X,200.f); P.Y=FMath::GridSnap(P.Y,200.f); P.Z=100.f;
    FCollisionQueryParams Params; Params.AddIgnoredActor(this);
    if(GetWorld()->OverlapBlockingTestByChannel(P,FQuat::Identity,ECC_WorldStatic,FCollisionShape::MakeBox(FVector(90.f)),Params))
    { Message=TEXT("Construction cell occupied."); return; }
    if(Mode->Box(P,FVector(200.f),FName("Built"))) { --Bricks; ++Built; Message=TEXT("Construction placed."); }
}
ALLTGameMode::ALLTGameMode()
{
    DefaultPawnClass=ALLTCharacter::StaticClass();
    HUDClass=ALLTHUD::StaticClass();
}
void ALLTGameMode::InitGame(const FString& MapName,const FString& Options,FString& ErrorMessage)
{
    Super::InitGame(MapName,Options,ErrorMessage);
    GetWorld()->SpawnActor<APlayerStart>(FVector(0,0,160),FRotator::ZeroRotator);
}
AStaticMeshActor* ALLTGameMode::Box(FVector P,FVector Size,FName Tag)
{
    auto* Mesh=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cube.Cube"));
    if(!Mesh) return nullptr;
    FActorSpawnParameters Params; Params.SpawnCollisionHandlingOverride=ESpawnActorCollisionHandlingMethod::AlwaysSpawn;
    auto* Actor=GetWorld()->SpawnActor<AStaticMeshActor>(P,FRotator::ZeroRotator,Params);
    if(!Actor) return nullptr;
    auto* Component=Actor->GetStaticMeshComponent();
    Component->SetMobility(EComponentMobility::Movable);
    Component->SetStaticMesh(Mesh);
    Actor->SetActorScale3D(Size/100.f);
    Component->SetCollisionProfileName(TEXT("BlockAll"));
    Actor->Tags.Add(Tag);
    if(Tag == FName("Wood") || Tag == FName("Stone") || Tag == FName("Business"))
    {
        auto* Label = NewObject<UTextRenderComponent>(Actor);
        Label->SetupAttachment(Component);
        Label->SetAbsolute(false, false, true);
        Label->SetRelativeLocation(FVector(0,0,65));
        Label->SetHorizontalAlignment(EHTA_Center);
        Label->SetWorldSize(48.f);
        Label->SetTextRenderColor(Tag == FName("Wood") ? FColor::Green : Tag == FName("Stone") ? FColor::Cyan : FColor::Yellow);
        Label->SetText(FText::FromName(Tag));
        Actor->AddInstanceComponent(Label);
        Label->RegisterComponent();
    }
    return Actor;
}
void ALLTGameMode::StartPlay()
{
    GenerateCity();
    Super::StartPlay();
}
void ALLTGameMode::GenerateCity()
{
    Box(FVector(0,0,-50),FVector(16000,16000,100),FName("Ground"));
    for(int32 X=-3;X<=3;++X)
    for(int32 Y=-3;Y<=3;++Y)
    {
        if(X==0 || Y==0) continue;
        const float PX=X*1800.f, PY=Y*1800.f;
        const float H=400.f+100.f*((X*X+Y*Y)%7);
        Box(FVector(PX,PY,H/2),FVector(850,850,H),FName("Building"));
        Box(FVector(PX+600,PY,100),FVector(220,220,200),FName("Business"));
        Box(FVector(PX,PY+650,100),FVector(130,130,200),FName("Wood"));
        Box(FVector(PX+550,PY+650,60),FVector(140,140,120),FName("Stone"));
    }
    // First interactions close to spawn.
    Box(FVector(450,0,90),FVector(150,150,180),FName("Wood"));
    Box(FVector(450,250,60),FVector(140,140,120),FName("Stone"));
    Box(FVector(0,550,110),FVector(220,220,220),FName("Business"));
    auto* Sun=GetWorld()->SpawnActor<ADirectionalLight>(FVector::ZeroVector,FRotator(-45,-30,0));
    if(Sun) { Sun->GetLightComponent()->SetMobility(EComponentMobility::Movable); Sun->GetLightComponent()->SetIntensity(6.f); }
    GetWorld()->SpawnActor<ASkyAtmosphere>();
    auto* Sky=GetWorld()->SpawnActor<ASkyLight>();
    if(Sky) { Sky->GetLightComponent()->SetMobility(EComponentMobility::Movable); Sky->GetLightComponent()->RecaptureSky(); }
}
void ALLTHUD::DrawHUD()
{
    Super::DrawHUD();
    auto* P=Cast<ALLTCharacter>(GetOwningPawn());
    if(!P || !Canvas) return;
    DrawRect(FLinearColor(0.02f,0.04f,0.08f,0.88f),18,18,540,132);
    DrawText(TEXT("LUXURY LIFE TYCOON | CITY PROTOTYPE"),FLinearColor(0.9f,0.75f,0.35f),30,26,nullptr,1.3f);
    DrawText(FString::Printf(TEXT("$%d  | Stores %d  | Income $%d / 5s"),P->Cash,P->Businesses,P->Businesses*25),FLinearColor::White,30,54);
    DrawText(FString::Printf(TEXT("Wood %d  | Stone %d  | Bricks %d  | Built %d"),P->Wood,P->Stone,P->Bricks,P->Built),FLinearColor::White,30,78);
    DrawText(P->Message,FLinearColor::White,30,104);
}
