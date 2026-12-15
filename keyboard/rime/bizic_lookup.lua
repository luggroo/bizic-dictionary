-- Offline lookup. Each shard is an immutable string, loaded on demand.
local rules = require("bizic_endings")
local endings = rules.rows
local ov = require("bizic_ov")
local M = {}
local function lookup(key, env, partial)
  local result = {}
  if not key:match("^[a-z]+$") or key:len()>128 then return result end
  local module = "bizic_idx_"..key:sub(1,1)
  local ok, data = pcall(require,module)
  if not ok then return result end
  local _,p = data:find("\n"..key.."\t",1,true)
  if not p then return result end
  local row = data:sub(p+1,data:find("\n",p+1,true)-1)
  local exact,more = row:match("^([^#]*)#(.*)$")
  local function add(s,mark)
    -- Rebuild the spelling order independently for exact matches and
    -- completions. A shared word must not inherit a reverse phrase's IDs.
    local ordered=env.spell and {} or nil
    local last=0
    for ye,accent,ipa,gloss,flags,ids in s:gmatch("([^|\t]+)|([^|]+)|([^|]*)|([^|]*)|([vn%-][vn]?%d*)|([^|\t]*)") do
      local text = ({ye,accent,ipa})[env.col]
      local v=flags:sub(1,1)
      if ordered then
        v=flags:sub(2,2)
        ids=""
      end
      if text~="" and v~="" and v~="-" then
        local object,verb=ids:match("(%S+) (%S+)$")
        local item={text=text,g=mark..gloss,partial=mark~="",ye=ye,ids=ids,object_id=object,verb_id=verb,
                    verb=v=="v" or (verb and ov.hosts[verb])}
        if ordered then
          local pos=tonumber(flags:sub(3))
          ordered[pos]=item
          last=math.max(last,pos)
        else
          result[#result+1]=item
        end
      end
    end
    for i=1,last do
      if ordered[i] then result[#result+1]=ordered[i] end
    end
  end
  add(exact,"")
  if partial then add(more,"↗ ") end
  return result
end
local function suffixes(host,prefix,col,emit,chain)
  for _,e in ipairs(endings) do
    local b,f=e[1],e[col+2]
    local link=chain and rules.special[chain.."-"..b]
    local matches=b:sub(1,#prefix)==prefix or e[3]:sub(1,#prefix)==prefix
    if not matches and rules.prefixes[b] then
      for _,p in ipairs(rules.prefixes[b]) do
        if p:sub(1,#prefix)==prefix then matches=true;break end
      end
    end
    if (not chain or rules.nominal[b] or link) and f~="" and matches then
      local sep=link and link[2] or rules.separators[b] or "-"
      if col==3 and sep~=" " then sep=rules.ipa_separator end
      emit(host..sep..f,link and link[1] or e[2])
    end
  end
end
-- Match native/first_page.hpp after removing duplicate visible choices.
-- Promote only new glosses, keeping overflow in its original order.
local function diversify(rows,page,variants)
  if page<2 or variants<=0 or #rows<=page then return end
  local first=rows[1].g
  local function word(g)
    return g~="" and not g:find("‹组›",1,true) and g:find("↗ ",1,true)~=1
  end
  if not word(first) then return end
  for i=2,page do
    if rows[i].g~=first then return end
  end
  local seen={[first]=true}
  local slot=math.min(variants,page-1)+1
  for i=page+1,#rows do
    local g=rows[i].g
    if word(g) and not seen[g] then
      seen[g]=true
      table.insert(rows,slot,table.remove(rows,i))
      slot=slot+1
      if slot>page then break end
    end
  end
end
function M.init(env)
  local id=env.engine.schema.schema_id
  env.spell=id:sub(-6)=="_spell"
  if env.spell then id=id:sub(1,-7) end
  local config=env.engine.schema.config
  env.page=config:get_int("menu/page_size") or 6
  env.variants=config:get_int("bizic/first_page_variants") or 0
  env.col=id=="bizic_ye" and 1 or id=="bizic_phone" and 3 or 2
end
function M.func(input,seg,env)
  local col=env.col
  local seen={}
  local emitted=false
  local function take(text,sense)
    local identity=sense and text.."\t"..sense or text
    if seen[identity] then return end
    seen[identity]=true
    return true
  end
  local function emit(text,note,sense)
    if not take(text,sense) then return end
    emitted=true
    yield(Candidate("bizic",seg.start,seg._end,text," "..note))
  end
  local key=input:gsub("zz","-")
  local stem,prefix=key:match("^([a-z]*)%-(.*)$")
  if stem then
    if stem=="" then suffixes("",prefix,col,emit);return end
    local chain,rest=prefix:match("^([a-z]+)%-(.*)$")
    for _,word in ipairs(lookup(stem,env,false)) do
      if word.verb then
        local function ending(form,gloss)
          if word.ids~="" then emit(form,word.g.." · "..gloss,word.g)
          else emit(form,gloss) end
        end
        if chain then
          for _,e in ipairs(endings) do
            local b=e[1]
            if (chain==b or chain==e[3]) and not rules.nominal[b] and not rules.terminal[b] and e[col+2]~="" then
              suffixes(word.text..(col==3 and rules.ipa_separator or "-")..e[col+2],rest,col,ending,b)
            end
          end
        else suffixes(word.text,prefix,col,ending) end
        if env.spell or not ov.codes[stem] then return end
      end
    end
    return
  end
  local hits=lookup(key,env,true)
  local function words()
    if env.spell or emitted or #hits<=env.page or env.variants<=0 then
      for _,r in ipairs(hits) do emit(r.text,r.g,r.ids~="" and r.g) end
      return
    end
    local rows={}
    for _,r in ipairs(hits) do
      if take(r.text,r.ids~="" and r.g) then rows[#rows+1]=r end
    end
    diversify(rows,env.page,env.variants)
    for _,r in ipairs(rows) do
      yield(Candidate("bizic",seg.start,seg._end,r.text," "..r.g))
    end
  end
  if not env.spell and ov.codes[key] then
    words()
    return
  end
  -- In spelling-only schemas keep whole words ahead of inferred suffixes.
  -- The final words() pass skips these via take() and offers completions.
  if env.spell then
    for _,r in ipairs(hits) do
      if r.partial then break end
      emit(r.text,r.g)
    end
  end
  -- Predict a full suffix on a bare verb. An exact tone-coded word wins.
  if not hits[1] or hits[1].ye:gsub("[ %-]","")~=key then
    local tried={}
    for _,e in ipairs(endings) do
      local b=e[1]
      if not tried[b] and #key>=#b+2 and key:sub(-#b)==b then
        tried[b]=true
        local stem_key=key:sub(1,#key-#b)
        local matched=false
        for i,base in ipairs(lookup(stem_key,env,false)) do
          if i>1 and (env.spell or not ov.codes[stem_key]) then break end
          if base.verb then
            suffixes(base.text,b,col,function(form,gloss)
              emit(form,base.g.." · "..gloss,base.ids~="" and base.g)
              matched=true
            end)
          end
        end
        if matched then break end
      end
    end
  end
  -- Give the highest-ranked gloss priority for a compact candidate strip.
  words()
  if hits[1] and hits[1].verb and hits[1].ye==key then
    suffixes(hits[1].text,"",col,emit)
  end
end
return M
