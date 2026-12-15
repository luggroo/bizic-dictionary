#pragma once

// Offline compiler only. Work in a trusted directory on a local filesystem.
// A failed write, validation or replacement leaves the active index intact.
#include "mapped_index.hpp"
#include <algorithm>
#include <cerrno>
#include <cstdio>
#include <filesystem>
#include <string_view>
#include <system_error>

namespace tujia::packed {

inline void replaceIndex(const std::filesystem::path& target, std::string_view bytes) {
    if (bytes.empty() || bytes.size() > UINT32_MAX) throw std::invalid_argument("invalid Bizic index size");
#ifdef _WIN32
    auto error = [](const char* operation) {
        return std::system_error(GetLastError(), std::system_category(), operation);
    };
    std::wstring temp;
    HANDLE file = INVALID_HANDLE_VALUE;
    for (unsigned n = 0; n < 64; ++n) {
        temp = target.native() + L".tmp." + std::to_wstring(GetCurrentProcessId()) + L"." + std::to_wstring(n);
        file = CreateFileW(temp.c_str(), GENERIC_WRITE, 0, nullptr, CREATE_NEW, FILE_ATTRIBUTE_NORMAL, nullptr);
        if (file != INVALID_HANDLE_VALUE || GetLastError() != ERROR_FILE_EXISTS) break;
    }
    if (file == INVALID_HANDLE_VALUE) throw error("create temporary index");
    try {
        for (size_t done = 0; done < bytes.size();) {
            const DWORD count = static_cast<DWORD>(std::min<size_t>(bytes.size() - done, 1 << 20));
            DWORD written = 0;
            if (!WriteFile(file, bytes.data() + done, count, &written, nullptr)) throw error("write");
            if (!written) throw std::runtime_error("short write");
            done += written;
        }
        if (!FlushFileBuffers(file)) throw error("flush");
        const auto result = CloseHandle(file);
        file = INVALID_HANDLE_VALUE;
        if (!result) throw error("close");
#else
    auto error = [](const char* operation) {
        return std::system_error(errno, std::generic_category(), operation);
    };
    std::string temp = target.native() + ".XXXXXX";
    int fd = mkstemp(temp.data());
    if (fd < 0) throw error("mkstemp");
    try {
        for (size_t done = 0; done < bytes.size();) {
            auto n = write(fd, bytes.data() + done, std::min<size_t>(bytes.size() - done, 1 << 20));
            if (n < 0 && errno == EINTR) continue;
            if (n < 0) throw error("write");
            if (!n) throw std::runtime_error("short write");
            done += static_cast<size_t>(n);
        }
        if (fsync(fd)) throw error("fsync");
        const int result = close(fd);
        fd = -1;
        if (result) throw error("close");
#endif
        // Check the bytes read back from disk with the actual runtime reader.
        // Release this mapping before replacement (required by some hosts).
        {
            auto image = mapIndex(temp.c_str());
            if (std::string_view(image.data.get(), image.size) != bytes)
                throw std::runtime_error("index readback differs");
            const Lexicon validated(std::move(image));
        }
#ifdef _WIN32
        if (!MoveFileExW(temp.c_str(), target.c_str(), MOVEFILE_REPLACE_EXISTING | MOVEFILE_WRITE_THROUGH))
            throw error("replace index");
    } catch (...) {
        if (file != INVALID_HANDLE_VALUE) CloseHandle(file);
        DeleteFileW(temp.c_str());
#else
        if (rename(temp.c_str(), target.c_str())) throw error("rename");
    } catch (...) {
        if (fd >= 0) close(fd);
        unlink(temp.c_str());
#endif
        throw;
    }
}
} // namespace tujia::packed
