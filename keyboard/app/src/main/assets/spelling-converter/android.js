'use strict';
const appearance = new URLSearchParams(location.search);
const language = appearance.get('lang') === 'en' ? 'en' : 'zh';
document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
document.documentElement.dataset.theme = appearance.get('theme') === 'dark' ? 'dark' : 'light';
if (language === 'en') document.title = 'Spelling converter';
BizicConverter.mount(document.getElementById('converter'), () => language, true);
