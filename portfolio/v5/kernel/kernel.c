#include <stdint.h>
#include <stddef.h>
static volatile uint16_t *const vga=(volatile uint16_t *)0xb8000;
static void print(const char *s,size_t row,uint8_t color){
    for(size_t i=0;s[i] && i<80;i++) vga[row*80+i]=(uint16_t)(uint8_t)s[i]|((uint16_t)color<<8);
}
void kernel_main(void){
    for(size_t i=0;i<80*25;i++) vga[i]=0x0720;
    print("HRP KERNEL / x86 protected mode",0,0x0f);
    print("Boot successful. Interrupts disabled; no scheduler or paging.",2,0x07);
}
