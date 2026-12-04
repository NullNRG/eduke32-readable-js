#include <cstdint>
struct View16 { union { uint8_t bytes[16]; uint16_t half[8]; uint32_t words[4]; } storage; };
extern "C" View16 roundtrip_union(View16 original) { View16 copied=original; return copied; }
struct BadUnion { union { int* pointer; uint64_t bits; } storage; };
extern "C" BadUnion pointer_union_must_block(BadUnion original) { BadUnion result=original; return result; }

typedef enum { ScanSmall=7, ScanLarge=0xf1234567u } Scan;
typedef enum { PowerMissing=-5, PowerGood=21 } Power;
struct KeyEvent { Scan scan; Power power; };
union Event { KeyEvent key; uint8_t raw[sizeof(KeyEvent)]; };
extern "C" uint64_t enum_union_storage(bool large) {
    Event event;
    event.key.scan = large ? ScanLarge : ScanSmall;
    event.key.power = large ? PowerMissing : PowerGood;
    uint64_t bytes = 0;
    for (unsigned i = 0; i < sizeof(event.raw); ++i)
        bytes |= uint64_t(event.raw[i]) << (8*i);
    return bytes;
}
