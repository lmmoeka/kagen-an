// 花玄庵 KAGEN-AN 共通スクリプト
// 全ページで読み込む。メニュー・スライドショー・フェードインはここだけ直せば全部に効く

window.addEventListener('DOMContentLoaded', function () {

  // ---------- 全画面メニュー（HTMLをここから差し込む） ----------
  const navHTML = `
    <div class="global-nav" id="globalNav">
      <div class="nav-inner">
        <div class="nav-logo">

              <a href="index.html" class="home-link" aria-label="トップページへ戻る">
<img class="nav-vertical" src="img/logo/kagen-an-vertical.png" alt="花玄庵"></a>

        <p class="nav-sns"><a href="#">Instagram</a></p>


        </div>

        <ul class="nav-list">
          <li><a href="about.html"><span class="nav-num">01</span><span class="nav-en">ABOUT</span><span class="nav-ja">はじめに</span></a></li>
          <li><a href="room.html"><span class="nav-num">02</span><span class="nav-en">ROOM</span><span class="nav-ja">お部屋</span></a></li>
          <li><a href="onsen.html"><span class="nav-num">03</span><span class="nav-en">ONSEN</span><span class="nav-ja">温泉</span></a></li>
          <li><a href="cuisine.html"><span class="nav-num">04</span><span class="nav-en">CUISINE</span><span class="nav-ja">お料理</span></a></li>
          <li><a href="index.html#gallery"><span class="nav-num">05</span><span class="nav-en">GALLERY</span><span class="nav-ja">フォトギャラリー</span></a></li>
          <li><a href="index.html#access"><span class="nav-num">06</span><span class="nav-en">ACCESS</span><span class="nav-ja">アクセス</span></a></li>
          <li><a href="news.html"><span class="nav-num">07</span><span class="nav-en">NEWS</span><span class="nav-ja">お知らせ</span></a></li>

          <li class="nav-reserve-item"><a href="reserve.html"><span class="nav-num">08</span><span class="nav-en">RESERVE</span><span class="nav-ja">ご予約</span></a></li>
        </ul>
      </div>
    </div>`;

  const header = document.querySelector('.site-header');
  if (header) {
    header.insertAdjacentHTML('afterend', navHTML);
  }

  // ---------- メニューの開閉（右上のMENUボタンが×に変わる） ----------
  const nav = document.getElementById('globalNav');
  const menuBtn = document.querySelector('.menu-btn');

  function closeNav() {
    nav.classList.remove('open');
    document.body.classList.remove('nav-open');
  }

  if (nav && menuBtn) {
    menuBtn.addEventListener('click', function () {
      nav.classList.toggle('open');
      document.body.classList.toggle('nav-open');
    });

    // リンクを押したら閉じる
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeNav);
    });

    // 背景（リンク以外）を押しても閉じる
    nav.addEventListener('click', function (e) {
      if (e.target === nav || e.target.classList.contains('nav-inner')) {
        closeNav();
      }
    });

    // Escキーでも閉じる
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeNav(); }
    });
  }

  // ---------- スライドショー（4秒ごと、ゆっくりクロスフェード） ----------
  document.querySelectorAll('.slideshow').forEach(function (box) {
    const imgs = box.querySelectorAll('img');
    if (imgs.length < 2) return;
    let i = 0;
    setInterval(function () {
      imgs[i].classList.remove('active');
      i = (i + 1) % imgs.length;
      imgs[i].classList.add('active');
    }, 4000);
  });

  // ---------- スクロールで下からふわっとフェードイン ----------
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.fade-in').forEach(function (el) { io.observe(el); });

  // ---------- フッターが見えたら固定のご予約を隠す ----------
  const reserveBtn = document.querySelector('.reserve');
  const footer = document.querySelector('.site-footer');
  if (reserveBtn && footer) {
    const footerIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        reserveBtn.classList.toggle('reserve-hidden', e.isIntersecting);
      });
    }, { threshold: 0.05 });
    footerIO.observe(footer);
  }
});