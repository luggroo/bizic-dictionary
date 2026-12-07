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
 shell('input','swipe','380','800','380','350','330')
 time.sleep(.45)
 first=box(find(text=caption))
 shell('input','swipe','380','800','380','350','330')
 time.sleep(.45)
 second=box(find(text=caption))
 assert first[1]<before[1] and first==second,(before,first,second)
 pic(filename)
 for i in range(3):shell('input','swipe','380','340','380','900','170')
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
label=re.findall(r'「([^」]+)」',present(1,10).get('text'))[-1]
msg('Installed system display name: '+label)
movie=sp.Popen(['adb','shell','screenrecord','--bit-rate','3200000','--time-limit','150','/sdcard/intro.mp4'])
try:
 n=find(text='下一步');c=find(text='关闭教程');assert box(n)[2]<=box(c)[0]
 anchored_to('去启用');pic('first-launch-disabled');msg('Fresh keyboard installation: automatic step 1/10; Next left of Close')
 hidden=tree()
 assert not any(n.get('resource-id','').endswith(':id/trial_editor') or n.get('text') in ['试打','拼音互转','使用教程','拼音模式','个人词库','音标补全词库'] for n in hidden.iter('node'))
 msg('Disabled: settings, practice and replay entry absent')
 touch(find(text='去启用'))
 # The system uses the IME service label in both keyboard management and the picker.
 entry=find(text=label)
 left,top,right,bottom=box(entry)
 switches=[n for n in tree().iter('node') if n.get('checkable')=='true' and box(n)[1]<(top+bottom)//2<box(n)[3]]
 if switches:touch(max(switches,key=lambda n:box(n)[2]))
 else:
  # Some Android Settings builds expose the switch on the full preference row.
  width=int(shell('wm','size').split()[-1].split('x')[0])
  shell('input','tap',str(width-45),str((top+bottom)//2))
 for i in range(3):
  time.sleep(.5)
  if pkg in shell('settings','get','secure','enabled_input_methods'):break
  try:touch(find(id='button1',wait=4))
  except AssertionError:break
 assert pkg in shell('settings','get','secure','enabled_input_methods')
 shell('input','keyevent','KEYCODE_BACK')
 present(2,10);anchored_to('选择键盘');pic('enabled-not-selected')
 find(id='trial_editor');find(has='拼音模式 →');sticky_notice('土家语键盘尚未选中','unselected-pinned')
 touch(find(text='选择键盘'));time.sleep(.8);touch(find(text=label))
 no_overlap(3,10);pic('trial-uncovered')
 touch(find(text='下一步'))
 no_overlap(4,10);pic('pinyin-uncovered')
 time.sleep(2)
finally:
 stop_movie()
more=sp.Popen(['adb','shell','screenrecord','--bit-rate','3200000','--time-limit','150','/sdcard/rest.mp4'])
for step in range(5,11):
 touch(find(text='下一步')); n=present(step,10)
 assert '手写' not in n.get('text','')
touch(find(text='完成'))
time.sleep(.6)
shell('pkill','-INT','screenrecord');more.wait(timeout=15);adb('pull','/sdcard/rest.mp4',str(out/'rest.mp4'))
shell('am','force-stop',pkg);launch('SetupActivity')
assert not any(n.get('text')=='关闭教程' for n in tree().iter('node'))
touch(find(text='使用教程'));present(1,8 if pkg in shell('settings','get','secure','default_input_method') else 9);touch(find(text='关闭教程'))
msg('Typing-only all 10 steps, no handwriting step. Relaunch stays closed; manual replay works.')
ime=pkg+'/.TujiaIme'
shell('ime','disable',ime)
launch('SetupActivity');find(text='去启用');pic('disabled-clean')
assert not any(n.get('resource-id','').endswith(':id/trial_editor') for n in tree().iter('node'))
shell('ime','enable',ime);launch('SetupActivity');find(text='土家语键盘尚未选中')
find(id='trial_editor');pic('unselected-clean');touch(find(text='拼音模式 → 调号拼音'));touch(find(has='bifzixkar'))
find(text='拼音模式 → 叶氏拼音');assert pkg not in shell('settings','get','secure','default_input_method')
msg('Disabling hides settings again. Enabled and unselected: change output from tone-marked to Ye spelling.')
adb('uninstall',pkg);adb('install','/tmp/guide-input/academy.apk')
shell('cmd','locale','set-app-locales',pkg,'--user','0','--locales','zh-CN')
launch('LearningActivity');touch(find(id='privacy_accept'))
present(1,10);touch(find(text='关闭教程'))
time.sleep(1)
assert 'LearningActivity' in shell('dumpsys','activity','activities').split('mResumedActivity')[-1] or 'LearningActivity' in shell('dumpsys','window','windows')
shell('am','force-stop',pkg);launch('LearningActivity');time.sleep(1)
assert not any(n.get('text')=='关闭教程' for n in tree().iter('node'))
msg('Academy first launch opens guide; Close and relaunch return to reader.')
