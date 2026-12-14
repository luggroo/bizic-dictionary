-- Direct IPA. The parser and the menu share the same set of shortcuts.
local codes = require("bizic_codes")
local digits = {"¹","²","³","⁴","⁵"}
local vowels = {}
for v in ("iyɨʉɯueəɤoɛɔæaɑɿ"):gmatch("[^\128-\191][\128-\191]*") do vowels[v] = true end

local keys, aliases, menus = {}, {}, {}
local mobile = {"zza","zzs","zzd","zzf","zzg"}
local longest = 1
-- Index once. A shifted letter is also discoverable via the lowercase key.
-- Nasal forms are offered without changing how ~ acts on a preceding vowel.
local function offer(key, value)
  for n = 1, #key do
    local prefix = key:sub(1,n)
    local list = menus[prefix] or {}
    menus[prefix] = list
    table.insert(list, value)
  end
end
local function register(key, value)
  longest = math.max(longest, #key)
  keys[key] = value
  -- Digits commit pitch directly. Only show the mobile spelling on zz.
  if tonumber(key) then return end
  aliases[value] = aliases[value] or {}
  table.insert(aliases[value], key)
  offer(key, value)
  if key:match("^[A-Z]$") then offer(key:lower(), value) end
end
for i = 97, 122 do
  local letter = string.char(i)
  register(letter, codes[letter] or letter)
end
local shortcuts = {}
for key in pairs(codes) do
  if #key > 1 or not key:match("^[a-zA-Z]$") then table.insert(shortcuts, key) end
end
table.sort(shortcuts, function(a,b) return #a < #b or (#a == #b and a < b) end)
for _,key in ipairs(shortcuts) do register(key, codes[key]) end
-- Offer the standalone aspiration mark after hh without a second shortcut.
offer("h", codes["^h"])
for i = 65, 90 do
  local letter = string.char(i)
  if codes[letter] then register(letter, codes[letter]) end
end
for i,key in ipairs(mobile) do
  register(tostring(i), digits[i])
  register(key, digits[i])
end

for _,list in pairs(menus) do
  for i = 1, #list do
    local value = list[i]
    if value:match("^[aeiouy]$") then
      local nasal = value.."̃"
      if not aliases[nasal] then
        aliases[nasal] = {}
        for _,key in ipairs(aliases[value]) do table.insert(aliases[nasal], key.."~") end
      end
      table.insert(list, nasal)
    end
  end
end

return function(input, seg)
  local s = input:gsub(":([1-5])", "%1")
  local buf, i = {}, 1
  local menu, base
  while i <= #s do
    -- Consider only token boundaries. For "ng", never reinterpret g as ɡ.
    -- Keep the longest unfinished shortcut, e.g. "ts" in "ats" → atsʰ.
    if not menu and #s-i+1 <= longest then
      menu = menus[s:sub(i)]
      if menu then base = table.concat(buf) end
    end
    local c = s:sub(i,i)
    if c == "~" then
      for j = #buf, 1, -1 do
        if vowels[buf[j]] then buf[j] = buf[j].."̃"; break end
      end
      i = i+1
    elseif c == "|" then
      i = i+1
    else
      local key = c
      for n = math.min(longest, #s-i+1), 2, -1 do
        local part = s:sub(i,i+n-1)
        if keys[part] then key = part; break end
      end
      buf[#buf+1] = keys[key] or c
      i = i+#key
    end
  end

  local seen = {}
  local function emit(text, value)
    if text == "" or seen[text] then return end
    seen[text] = true
    local tips = aliases[value]
    local comment = ""
    if tips and (#tips > 1 or tips[1] ~= value) then
      comment = " "..table.concat(tips, " / ")
    end
    yield(Candidate("ipa", seg.start, seg._end, text, comment))
  end
  local exact = table.concat(buf)
  emit(exact, menu and exact:sub(#base+1) or nil)
  if menu then
    for _,value in ipairs(menu) do emit(base..value, value) end
  end
end
