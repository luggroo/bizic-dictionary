#pragma once
// Test hosts do not link the plugin. In discovery and merged builds, leave
// traits.modules null just as Squirrel and Weasel do. In the SDK/DLL harness
// load only the absolute path selected by check.py before module setup.
#include <rime_api.h>
#include <cstdlib>
#include <filesystem>
#include <iostream>
#ifdef _WIN32
#include <windows.h>
#else
#include <dlfcn.h>
#endif

inline bool initializeBizicTest(RimeApi* api, RimeTraits* traits) {
#ifdef _WIN32
    // Do not round-trip the path through the active ANSI code page.
    const wchar_t* path = _wgetenv(L"BIZIC_TEST_PLUGIN");
#else
    const char* path = std::getenv("BIZIC_TEST_PLUGIN");
#endif
    if (path) {
        if (!std::filesystem::path(path).is_absolute()) return false;
#ifdef _WIN32
        auto module = LoadLibraryExW(path, nullptr,
                                     LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR | LOAD_LIBRARY_SEARCH_SYSTEM32);
        if (!module) {
            std::cerr << "LoadLibraryExW failed: " << GetLastError() << '\n';
            return false;
        }
#else
        if (!dlopen(path, RTLD_NOW | RTLD_LOCAL)) {
            std::cerr << dlerror() << '\n';
            return false;
        }
#endif
        // Keep the module resident while librime owns its registered factories.
        static RIME_MODULE_LIST(modules, "default", "bizic");
        traits->modules = modules;
    }
    api->setup(traits);
    api->initialize(traits);
    if (api->find_module("bizic")) return true;
    std::cerr << "librime has no bizic module\n";
    api->finalize();
    return false;
}
