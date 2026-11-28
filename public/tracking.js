/**
 * Rastreamento Universal Google Ads + WhatsApp (V5 - Resiliente)
 * Configuração centralizada para Mizael Chaveiro
 */
(function() {
  'use strict';

  // CONFIGURAÇÃO
  var GOOGLE_ADS_ID = 'AW-18522139258';
  var CONVERSION_LABEL = 'Us5rCN3UsMEdEPrUhYBF';

  // 1. Inicialização segura do dataLayer e gtag global
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };
  }

  // 2. Execução do gtag('js') e gtag('config') uma única vez
  if (!window._gtag_configured) {
    window.gtag('js', new Date());
    window.gtag('config', GOOGLE_ADS_ID);
    window._gtag_configured = true;
  }

  // 3. Verificação de link de WhatsApp
  function isWhatsAppLink(value) {
    if (!value) return false;
    var href = String(value).toLowerCase().trim();
    return (
      href.indexOf('wa.me/') !== -1 ||
      href.indexOf('api.whatsapp.com/') !== -1 ||
      href.indexOf('web.whatsapp.com/') !== -1 ||
      href.indexOf('whatsapp://') === 0
    );
  }

  // 4. Detecção de alvo de WhatsApp (inclusive elementos filhos e atributos de dados)
  function findWhatsAppTarget(el) {
    while (el && el !== document && el.nodeType === 1) {
      var attributes = [
        'data-whatsapp',
        'data-href',
        'href',
        'data-whatsapp-url',
        'data-whatsapp-link'
      ];

      for (var i = 0; i < attributes.length; i++) {
        var value = el.getAttribute && el.getAttribute(attributes[i]);
        if (isWhatsAppLink(value)) {
          return {
            element: el,
            href: value
          };
        }
      }
      el = el.parentNode;
    }
    return null;
  }

  // 5. Prevenção de duplicidade com trava de tempo (debounce de 1s)
  var lastFiredAt = 0;
  function shouldFire() {
    var now = Date.now();
    if (now - lastFiredAt < 1000) {
      return false;
    }
    lastFiredAt = now;
    return true;
  }

  // 6. Disparo sem bloqueio do evento de conversão
  function fireConversion(customLabel) {
    if (!shouldFire()) {
      return;
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        'send_to': GOOGLE_ADS_ID + '/' + (customLabel || CONVERSION_LABEL)
      });
    }
  }

  // 7. Handler de clique usando fase de captura (capture: true)
  function handleWhatsAppClick(event) {
    var target = findWhatsAppTarget(event.target);
    if (!target) {
      return;
    }

    var customLabel = null;
    if (target.element && target.element.getAttribute) {
      customLabel = target.element.getAttribute('data-adslabel') || null;
    }

    fireConversion(customLabel);
  }

  // Registra os escutadores na fase de captura
  document.addEventListener('click', handleWhatsAppClick, true);
  document.addEventListener('auxclick', handleWhatsAppClick, true);
})();
