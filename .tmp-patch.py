# -*- coding: utf-8 -*-
import io

p = '/mnt/d/www/Freelas/_____suissadev/Maphra/packages/2FA/gateway/magic-link/index.js'
src = io.open(p, encoding='utf-8').read()

old = u"""      await sendText({
        number: phone,
        text: 'Olá, como você gostaria que eu te chamasse?',
      });
"""

new = u"""      try {
        await sendText({
          number: phone,
          text: 'Olá, como você gostaria que eu te chamasse?',
        });
      } catch (error) {
        // falha do WhatsApp nao invalida a passkey
        console.log('AVISO: Falha ao enviar a pergunta de nome por WhatsApp: ' + error.message);
      }
"""

if old not in src:
    raise SystemExit('trecho nao encontrado')

src = src.replace(old, new, 1)
io.open(p, 'w', encoding='utf-8').write(src)
print('PATCH_OK')