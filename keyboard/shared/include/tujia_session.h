#ifndef TUJIA_SESSION_H
#define TUJIA_SESSION_H
#include "tujia_core.h"

#ifdef __cplusplus
extern "C" {
#endif

/* Experimental build only. One session per editor, borrowing its dictionary.
   Inputs are NUL-terminated UTF-8. JSON and history are borrowed until the
   next call on the same session. Commit by index into the most recent query
   only. A new query, commit, reset or phrase edit invalidates the old menu. */
typedef struct TJISession TJISession;
TJISession *tji_session_open(const TJIWords *words, const char *ipa);
void tji_session_close(TJISession *session);
const char *tji_session_query(TJISession *session, const char *input, int32_t mode,
                              int32_t output, int32_t intent, uint32_t chinese_input,
                              int32_t handwritten, int32_t caret_utf16, int32_t dialects,
                              int32_t extensions, int32_t learn);
/* Replace usage counts with the matching row indices. No text or history
   leaves the host. Return the length of the resulting prefix of the array. */
size_t tji_rank_personal(int32_t *counts, size_t count);
/* Optional keyboard policy. Defaults preserve mixed Rime ranking. */
void tji_session_set_input_policy(TJISession *session, int32_t allow_reverse, int32_t prefer_spelling);
/* ASCII character, Backspace (8), Tab (9), Up (-1), Down (-2) or Escape (27).
   A rejected event returns NULL without replacing the current composition.
   Otherwise returns a fresh menu, selected using the zero-based index below.
   Commit, query, reset, policy or phrase edits end physical composition. */
const char *tji_session_ipa_key(TJISession *session, int32_t key);
size_t tji_session_ipa_index(const TJISession *session);
int32_t tji_session_commit(TJISession *session, size_t index);
const char *tji_session_history(const TJISession *session);
int32_t tji_session_reset(TJISession *session, const char *history);
int32_t tji_session_add_phrase(TJISession *session, const char *key, const char *text);

#ifdef __cplusplus
}
#endif
#endif
