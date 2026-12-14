// Linux/glibc, one translation unit in a single-threaded probe only.
// Count usable bytes including allocator padding without tagging blocks.
#pragma once
#include <cstdlib>
#include <malloc.h>
#include <new>

namespace {
size_t live = 0, peak = 0, blocks = 0;
size_t current() { return live; }
}

void* operator new(std::size_t n) {
    void* p = std::malloc(n ? n : 1);
    if (!p) throw std::bad_alloc();
    live += malloc_usable_size(p);
    ++blocks;
    if (live > peak) peak = live;
    return p;
}
void operator delete(void* p) noexcept {
    if (!p) return;
    live -= malloc_usable_size(p);
    --blocks;
    std::free(p);
}
void operator delete(void* p, size_t) noexcept { ::operator delete(p); }
void* operator new[](size_t size) { return ::operator new(size); }
void operator delete[](void* p) noexcept { ::operator delete(p); }
void operator delete[](void* p, size_t) noexcept { ::operator delete(p); }
