// 명함 정보. 이름·지국·번호를 고치면 contact.vcf 와 index.html 맨 위(제목·미리보기)도 같이 고칠 것
const CARD = {
  name: '윤영숙',
  branch: '불당지국',
  phone: '010-4124-6388',
  kakao: 'https://open.kakao.com/o/seL6T22i', // 카카오톡 1:1 오픈채팅
};

{
  const $$ = s => document.querySelectorAll(s);
  const line = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const icons = {
    tel: line('M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'),
    sms: line('M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'),
    save: line('M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM19 8v6M22 11h-6'),
    share: line('M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13'),
    kakao: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.5 2 10.9c0 2.8 1.9 5.3 4.7 6.7l-.9 3.6c-.1.3.2.5.5.4l4.2-2.8c.5 0 1 .1 1.5.1 5.5 0 10-3.5 10-8S17.5 3 12 3z"/></svg>',
  };
  const num = CARD.phone.replace(/\D/g, '');
  const sms = text => `sms:${num}?&body=${encodeURIComponent(text)}`; // ?& 는 아이폰·안드로이드 공용

  const toast = text => {
    const t = Object.assign(document.createElement('div'), { textContent: text, role: 'status' });
    t.style.cssText = 'position:fixed;left:50%;bottom:100px;transform:translateX(-50%);background:#111;color:#fff;padding:12px 18px;border-radius:8px;font-size:1rem;width:max-content;max-width:86vw;z-index:9';
    document.body.append(t);
    setTimeout(() => t.remove(), 2600);
  };

  const share = async () => {
    try {
      if (navigator.share) return await navigator.share({ title: document.title, url: location.href });
      await navigator.clipboard.writeText(location.href);
      toast('명함 주소를 복사했어요');
    } catch (e) {
      if (e.name !== 'AbortError') toast('공유하지 못했어요. 주소창의 주소를 복사해 주세요');
    }
  };

  for (const e of $$('[data-f]')) e.textContent = CARD[e.dataset.f];
  for (const e of $$('[data-i]')) e.innerHTML = icons[e.dataset.i];
  for (const e of $$('[data-ask]')) e.href = sms(`안녕하세요, ${e.dataset.ask} 상담 받고 싶어요.`);
  for (const e of $$('[data-a]')) {
    const a = e.dataset.a;
    if (a === 'tel') e.href = 'tel:' + num;
    if (a === 'sms') e.href = sms('안녕하세요, 렌탈 상담 받고 싶어요.');
    if (a === 'share') e.onclick = share;
    if (a === 'kakao') CARD.kakao ? e.href = CARD.kakao : e.onclick = ev => { ev.preventDefault(); toast('카카오톡 링크를 넣으면 채팅방이 열려요'); };
    if (a === 'save') {
      const vcf = new URL('contact.vcf', location.href).href;
      // 카카오톡 안 브라우저는 연락처 파일을 못 여는 경우가 있어 휴대폰 기본 브라우저로 넘김
      e.href = /KAKAOTALK/i.test(navigator.userAgent) ? 'kakaotalk://web/openExternal?url=' + encodeURIComponent(vcf) : vcf;
    }
  }
  window.askSms = sms; // c-house.html 시안에서 씀
}
