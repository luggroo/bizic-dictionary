import subprocess as sp, xml.etree.ElementTree as ET, time, re, pathlib
out=pathlib.Path('keyboard/build/guide-movie')
pkg='biz.tujia.ime'
def adb(*args):
 return sp.check_output(['adb',*args],text=True).strip()
def shell(*args):return adb('shell',*args)
def tree():
 shell('uiautomator','dump','/data/local/tmp/intro.xml')
 return ET.fromstring(shell('cat','/data/local/tmp/intro.xml'))
def box(n): return tuple(map(int,re.findall(r'-?\d+',n.get('bounds',''))))
def find(text=None,id=None,has=None,wait=18):
 until=time.monotonic()+wait
 while time.monotonic()<until:
  try:
   t=tree()
   for n in t.iter('node'):
    if text and text not in (n.get('text'),n.get('content-desc')): continue
    if has and has not in (n.get('text','')+' '+n.get('content-desc','')): continue
    if id and not n.get('resource-id','').endswith(':id/'+id): continue
    return n
  except (ET.ParseError,sp.SubprocessError):pass
  time.sleep(.15)
 raise AssertionError((text,id,has,[n.get('text') for n in tree().iter('node') if n.get('text')]))
def touch(n):
 x,y,r,b=box(n);shell('input','tap',str((x+r)//2),str((y+b)//2))
def pic(name):
 (out/(name+'.png')).write_bytes(sp.check_output(['adb','exec-out','screencap','-p']))
def anchored_to(button):
 t=tree()
 action=next(n for n in t.iter('node') if n.get('class')=='android.widget.Button' and n.get('text')==button)
 panel=next(n for n in t.iter('node') if n.get('resource-id','').endswith(':id/guide_panel'))
 a,b=box(action),box(panel)
 assert 0<=b[1]-a[3]<=28 and b[0] < (a[0]+a[2])/2 < b[2],(a,b)
 msg(f'{button} button {a}, nearby tooltip {b}')
def sticky_notice(caption, filename):
 before=box(find(text=caption))
 last=before
 for attempt in range(6):
  shell('input','swipe','44','850','44','270','280')
  time.sleep(.5)
  first=box(find(text=caption))
  if first==last and first[1]<before[1]:break
  last=first
 else:raise AssertionError(('Notice did not pin',before,first))
 pic(filename)
 for i in range(5):shell('input','swipe','44','260','44','950','180')
 time.sleep(.45)
 assert box(find(text=caption))==before
 msg(f'{caption} header {before[1]}, pinned {first[1]}, restored')
def launch(activity):
 shell('am','start','-W','-a','android.intent.action.MAIN','-c','android.intent.category.LAUNCHER','-n',pkg+'/.'+activity)
def msg(s):
 print(s,flush=True)
 with (out/'checks.txt').open('a') as f:print(s,file=f)
def present(step,total):return find(has=f'{step}/{total} ')
def no_overlap(step,total):
 present(step,total)
 t=tree()
 def rect(id):return box(next(n for n in t.iter('node') if n.get('resource-id','').endswith(':id/'+id)))
 editor,guide=rect('trial_editor'),rect('guide_panel')
 assert (editor[3]<=guide[1] or guide[3]<=editor[1]) and editor[3]-editor[1]>55,(editor,guide)
 msg(f'{step}/{total} editor {editor}, guide {guide}')
def stop_movie():
 shell('pkill','-INT','screenrecord')
 movie.wait(timeout=15)
 adb('pull','/sdcard/intro.mp4',str(out/'intro.mp4'))
adb('install','/tmp/guide-input/keyboard.apk')
shell('cmd','locale','set-app-locales',pkg,'--user','0','--locales','zh-CN')
launch('SetupActivity')
touch(find(id='privacy_accept'))
present(1,10);touch(find(text='关闭教程'))
find(text='去启用');pic('disabled-clean')
assert not any(n.get('resource-id','').endswith(':id/trial_editor') for n in tree().iter('node'))
ime=next(i for i in shell('ime','list','-a','-s').splitlines() if i.startswith(pkg+'/'))
original=shell('settings','get','secure','default_input_method')
msg('Enabling '+ime+' with another IME selected: '+shell('ime','enable',ime))
assert ime in shell('settings','get','secure','enabled_input_methods')
find(text='土家语键盘尚未选中');find(id='trial_editor');pic('unselected-clean')
touch(find(has='拼音模式 →'));touch(find(has='bifzixkar'))
find(text='拼音模式 → 叶氏拼音');pic('unselected-edited')
assert shell('settings','get','secure','default_input_method')==original
msg('Enabled and unselected: changed the output to Ye spelling; system selection unchanged.')
msg('Disabling '+ime+': '+shell('ime','disable',ime))
assert ime not in shell('settings','get','secure','enabled_input_methods')
find(text='去启用');assert not any(n.get('resource-id','').endswith(':id/trial_editor') for n in tree().iter('node'))
msg('Disabling again hides the settings on the open screen.')
shell('ime','enable',ime);find(text='拼音模式 → 叶氏拼音')
msg('Enabling again restores the saved output format.')
adb('uninstall',pkg);adb('install','/tmp/guide-input/academy.apk')
shell('cmd','locale','set-app-locales',pkg,'--user','0','--locales','zh-CN')
launch('LearningActivity');touch(find(id='privacy_accept'))
present(1,10);touch(find(text='关闭教程'))
time.sleep(1)
assert 'LearningActivity' in shell('dumpsys','activity','activities').split('mResumedActivity')[-1] or 'LearningActivity' in shell('dumpsys','window','windows')
shell('am','force-stop',pkg);launch('LearningActivity');time.sleep(1)
assert not any(n.get('text')=='关闭教程' for n in tree().iter('node'))
msg('Academy first launch opens guide; Close and relaunch return to reader.')
