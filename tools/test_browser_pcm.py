"""Exercise the browser PCM service with short nonmusical test samples."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def test_pcm():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('EDUKE_CHROMIUM_EXECUTABLE'))
        try:
            page = browser.new_page(offline=True)
            result = page.evaluate("""async ([storage,driver]) => {
                const url = text => URL.createObjectURL(new Blob([text], {type:'text/javascript'}));
                const pcm = await import(url(driver.replace('../runtime/source_bytes.mjs',url(storage))));
                const output = new OfflineAudioContext(2,512,48000);
                pcm.bindPCM(output);
                if (pcm.FX_Init(1,2,48000,null) !== 0) throw Error('init');
                const completed = [];
                pcm.FX_SetCallBack(id => completed.push(Number(id)));
                pcm.FX_SetVolume(255);
                const play = (priority,id) => pcm.FX_PlayRaw(new Uint8Array(256).fill(192),
                    256,48000,0,255,255,0,priority,65536,BigInt(id));
                if (play(2,1) < 1 || play(1,2) !== -2 || play(3,3) < 1) throw Error('priority');
                pcm.FX_StopAllSounds(false);
                if (play(0,4) < 1) throw Error('restart');
                const data = await output.startRendering();
                await new Promise(done => setTimeout(done,50));
                pcm.FX_Shutdown();
                return [data.getChannelData(0)[64],data.getChannelData(1)[64],
                        data.getChannelData(0)[300],completed];
            }""", [(ROOT/path).read_text(encoding='utf8') for path in
                   ('runtime/source_bytes.mjs','tools/browser_pcm.mjs')])
            assert abs(result[0] - .5) < .0001 and result[1:] == [0,0,[1,4]], result
            print('Offline browser PCM, stereo separation, priority and callbacks passed', result)
        finally:
            browser.close()


if __name__ == '__main__':
    test_pcm()
