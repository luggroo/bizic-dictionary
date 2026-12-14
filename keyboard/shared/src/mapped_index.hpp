#pragma once

// Platform adapter for the optional packed lexicon. The C++ reader itself
// is filesystem-independent. Never modify a mapped file in place.
#include "lexicon.hpp"
#include <stdexcept>

#ifdef _WIN32
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
#include <filesystem>
#else
#include <fcntl.h>
#include <sys/mman.h>
#include <sys/stat.h>
#include <unistd.h>
#endif

namespace tujia {
#ifdef _WIN32
inline Lexicon::Image mapIndex(const wchar_t* path) {
    // Readers may share or replace this name. Deny in-place writes.
    HANDLE file = CreateFileW(path, GENERIC_READ, FILE_SHARE_READ | FILE_SHARE_DELETE,
                              nullptr, OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL, nullptr);
    if (file == INVALID_HANDLE_VALUE) throw std::runtime_error("cannot open Bizic index");
    LARGE_INTEGER length{};
    if (GetFileType(file) != FILE_TYPE_DISK || !GetFileSizeEx(file, &length) ||
            length.QuadPart <= 0 || length.QuadPart > UINT32_MAX) {
        CloseHandle(file);
        throw std::runtime_error("invalid Bizic index file");
    }
    const size_t size = static_cast<size_t>(length.QuadPart);
    HANDLE mapping = CreateFileMappingW(file, nullptr, PAGE_READONLY, 0, 0, nullptr);
    CloseHandle(file);
    if (!mapping) throw std::runtime_error("cannot map Bizic index");
    const auto* base = static_cast<const char*>(MapViewOfFile(mapping, FILE_MAP_READ, 0, 0, size));
    CloseHandle(mapping); // the view keeps the mapping alive
    if (!base) throw std::runtime_error("cannot map Bizic index");
    return {std::shared_ptr<const char>(base, [](const char* p) { UnmapViewOfFile(p); }), size};
}

inline Lexicon::Image mapIndex(const char* utf8) {
    return mapIndex(std::filesystem::u8path(utf8).c_str());
}
#else
inline Lexicon::Image mapIndex(const char* path) {
    const int fd = open(path, O_RDONLY | O_CLOEXEC | O_NONBLOCK);
    if (fd < 0) throw std::runtime_error("cannot open Bizic index");
    struct stat st{};
    if (fstat(fd, &st) || !S_ISREG(st.st_mode) || st.st_size <= 0 || uint64_t(st.st_size) > UINT32_MAX) {
        close(fd);
        throw std::runtime_error("invalid Bizic index file");
    }
    const size_t size = static_cast<size_t>(st.st_size);
    void* base = mmap(nullptr, size, PROT_READ, MAP_PRIVATE, fd, 0);
    close(fd);
    if (base == MAP_FAILED) throw std::runtime_error("cannot map Bizic index");
    return {std::shared_ptr<const char>(static_cast<const char*>(base), [base, size](const char*) {
        munmap(base, size);
    }), size};
}
#endif
} // namespace tujia
