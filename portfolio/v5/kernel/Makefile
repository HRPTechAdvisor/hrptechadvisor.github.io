CC=gcc
LD=ld
CFLAGS=-m32 -ffreestanding -fno-pie -fno-stack-protector -Wall -Wextra -Werror -O2
all: kernel.elf
boot.o: boot.S
	$(CC) -m32 -c $< -o $@
kernel.o: kernel.c
	$(CC) $(CFLAGS) -c $< -o $@
kernel.elf: boot.o kernel.o link.ld
	$(LD) -m elf_i386 -T link.ld -o $@ boot.o kernel.o
	grub-file --is-x86-multiboot $@
iso: kernel.elf
	mkdir -p iso/boot/grub
	cp kernel.elf iso/boot/
	printf 'set timeout=0\nmenuentry "HRP Kernel" {\n multiboot /boot/kernel.elf\n boot\n}\n' > iso/boot/grub/grub.cfg
	grub-mkrescue -o hrp.iso iso
clean:
	rm -rf *.o *.elf iso hrp.iso
