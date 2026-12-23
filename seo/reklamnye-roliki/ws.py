"""Вордстат через её Chrome 9333 (websocket-client): py -3.12 ws.py frazy.txt out.md [регион]"""
import sys, json, time, urllib.request, urllib.parse, websocket
NO = urllib.request.build_opener(urllib.request.ProxyHandler({}))
def get(path, method='GET'):
    return json.loads(NO.open(urllib.request.Request('http://127.0.0.1:9333' + path, method=method), timeout=20).read())
phr = [l.strip() for l in open(sys.argv[1], encoding='utf-8') if l.strip()]
REG = sys.argv[3] if len(sys.argv) > 3 else '225'
out = open(sys.argv[2], 'a', encoding='utf-8')
tab = get('/json/new?' + urllib.parse.quote(f'https://wordstat.yandex.ru/?region={REG}&view=table', safe=':/?&='), 'PUT')
ws = websocket.create_connection(tab['webSocketDebuggerUrl'], timeout=60, suppress_origin=True)
n = [0]
def call(m, p=None):
    n[0] += 1; ws.send(json.dumps({'id': n[0], 'method': m, 'params': p or {}}))
    while True:
        r = json.loads(ws.recv())
        if r.get('id') == n[0]: return r.get('result', {})
def ev(e): return call('Runtime.evaluate', {'expression': e, 'returnByValue': True})['result'].get('value')
def key(k, code, vk, mod=0):
    for t in ('keyDown', 'keyUp'): call('Input.dispatchKeyEvent', {'type': t, 'key': k, 'code': code, 'modifiers': mod, 'windowsVirtualKeyCode': vk})
try:
    time.sleep(12)
    for p in phr:
        ev("(()=>{const i=document.querySelector('input[type=text],input:not([type]),textarea');i.focus();i.select();return !!i})()")
        key('a', 'KeyA', 65, 2); key('Backspace', 'Backspace', 8)
        call('Input.insertText', {'text': p}); key('Enter', 'Enter', 13)
        time.sleep(7)
        lines = [l.strip() for l in (ev('document.body.innerText') or '').split('\n') if l.strip()]
        i = next((k for k, l in enumerate(lines) if 'Число запросов' in l or ('запросов' in l.lower() and any(ch.isdigit() for ch in l))), 0)
        out.write(f'\n## {p} (регион {REG})\n' + '\n'.join(lines[max(0, i - 2):i + 42]) + '\n'); out.flush()
        print(p, '|', ' / '.join(lines[i:i + 2])[:120], flush=True)
finally:
    try: get('/json/close/' + tab['id'])
    except Exception: pass
