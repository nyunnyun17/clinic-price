// 구글 애널리틱스(GA4). 방문과 버튼·링크 클릭만 셉니다. 고민·검색 입력 내용과 링크 주소는 보내지 않습니다.
(() => {
  const ID = 'G-YLV9MDXPKX';
  if (!location.hostname.endsWith('.github.io')) return; // 실제 페이지에서만 수집
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.append(s);

  const txt = e => (e?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80);
  const tab = () => txt(document.querySelector('nav a.on'));
  const send = (name, item) => gtag('event', name, { item_label: item, tab_label: tab() });

  // 다시 그려지기 전의 화면을 읽어야 해서 캡처 단계에서 듣습니다.
  document.addEventListener('click', e => {
    const t = e.target.closest?.('a,button,summary');
    if (!t) return;
    if (t.id === 'go') { if (t.hasAttribute('href')) send('ai_click', '무료로 찾기'); return; }
    if (t.id === 'gm') return send('ai_click', '제미나이 앱');
    if (t.id === 'fb0') return send('ai_click', '여기서만 보기');
    if (t.matches('nav a')) return gtag('event', 'tab_click', { item_label: txt(t), tab_label: txt(t) });
    if (t.matches('.hd')) { if (t.getAttribute('aria-expanded') === 'false') send('treatment_open', txt(t.querySelector('b'))); return; }
    if (t.dataset.b) return send('branch_select', t.dataset.b);
    if (t.matches('.pin')) return send('branch_select', t.title);
    if (t.matches('#mc a')) return send('map_click', txt(document.querySelector('#mc b')));
    if (t.matches('a.P,a.V,#lp a,#lv a'))
      return send('clinic_click', t.closest('#lp') ? '쁨 ' + txt(t) : t.closest('#lv') ? '밴스 ' + txt(t) : txt(t));
    if (t.matches('a')) return send('link_click', txt(t));
    if (t.matches('summary')) { if (!t.parentElement.open) send('detail_open', txt(t.querySelector('b') || t)); return; }
    if (t.matches('.chips button')) return send('filter_click', t.dataset.z || txt(t));
    if (t.id === 'mo') return send('more_click', '더 보기');
  }, true);
})();
