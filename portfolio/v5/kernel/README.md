# Minimal x86 kernel
Build on Linux with GCC multilib, binutils, grub-common, grub-pc-bin and xorriso. Run `make iso`, then `qemu-system-i386 -cdrom hrp.iso`. The Multiboot entry initializes a stack and writes to VGA text memory. This is a boot target, not a general OS: no paging, interrupts, drivers or scheduler. Actual emulator boot remains to be verified.
