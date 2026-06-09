  // ── NAV ──
    const navLinks = document.getElementById('navLinks');
    const menuBtn = document.getElementById('menuBtn');
    function toggleNav() {
      navLinks.classList.toggle('active');
      menuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
    }
    function closeNav() {
      navLinks.classList.remove('active');
      menuBtn.textContent = '☰';
    }

    // ── SCROLL REVEAL ──
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => observer.observe(el));

    // ── ANIMATED COUNTERS ──
    function animateCounter(el) {
      const target = +el.dataset.target;
      const suffix = el.dataset.suffix || (target >= 1000 ? 'K+' : '+');
      const displayTarget = target >= 1000 ? target / 1000 : target;
      const dec = target >= 1000 ? 1 : 0;
      let start = 0;
      const step = displayTarget / 60;
      const timer = setInterval(() => {
        start += step;
        if (start >= displayTarget) { start = displayTarget; clearInterval(timer); }
        el.textContent = start.toFixed(dec) + suffix;
      }, 20);
    }
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          counterObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

    // ── SHOP ──
    const products = [
      { id:1, name:'Whey Protein Gold', cat:'supplements', img:'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=600', price:49, oldPrice:64, badge:'Best Seller', stars:'★★★★★' },
      { id:2, name:'Adjustable Dumbbell Set', cat:'equipment', img:'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600', price:129, oldPrice:160, badge:'New', stars:'★★★★☆' },
      { id:3, name:'Resistance Band Kit', cat:'accessories', img:'https://images.unsplash.com/photo-1598289431512-b97b0917affc?q=80&w=600', price:22, oldPrice:30, badge:'Hot', stars:'★★★★★' },
      { id:4, name:'FITX Performance Tee', cat:'apparel', img:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600', price:35, oldPrice:45, badge:'', stars:'★★★★☆' },
      { id:5, name:'BCAA Energy Drink Mix', cat:'supplements', img:'https://images.unsplash.com/photo-1576506542790-51244b486a6b?q=80&w=600', price:29, oldPrice:38, badge:'Sale', stars:'★★★★★' },
      { id:6, name:'7mm Power Belt', cat:'accessories', img:'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600', price:55, oldPrice:70, badge:'', stars:'★★★★☆' },
      { id:7, name:'Olympic Barbell 20kg', cat:'equipment', img:'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=600', price:199, oldPrice:249, badge:'Premium', stars:'★★★★★' },
      { id:8, name:'FITX Compression Shorts', cat:'apparel', img:'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=600', price:28, oldPrice:36, badge:'', stars:'★★★☆☆' },
    ];

    let cartCount = 0;
    let currentFilter = 'all';

    function renderProducts(filter) {
      const grid = document.getElementById('shopGrid');
      const filtered = filter === 'all' ? products : products.filter(p => p.cat === filter);
      grid.innerHTML = filtered.map(p => `
        <div class="shop-card reveal" data-id="${p.id}">
          <div class="shop-img">
            <img src="${p.img}" alt="${p.name}" loading="lazy">
            ${p.badge ? `<span class="shop-badge">${p.badge}</span>` : ''}
          </div>
          <div class="shop-info">
            <div class="shop-cat">${p.cat}</div>
            <h4>${p.name}</h4>
            <div class="stars">${p.stars}</div>
            <div class="shop-footer">
              <div class="shop-price">
                ${p.oldPrice ? `<del>$${p.oldPrice}</del>` : ''}$${p.price}
              </div>
              <button class="add-btn" onclick="addToCart(event,${p.id})">+</button>
            </div>
          </div>
        </div>
      `).join('');
      grid.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }

    function addToCart(e, id) {
      e.stopPropagation();
      cartCount++;
      document.getElementById('cart-count').textContent = cartCount;
      const btn = e.target;
      btn.textContent = '✓';
      btn.style.background = '#34d399';
      setTimeout(() => { btn.textContent = '+'; btn.style.background = 'var(--lime)'; }, 900);
    }

    function toggleCart() {
      alert(`You have ${cartCount} item(s) in your cart.\n\nCheckout coming soon!`);
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.filter);
      });
    });

    renderProducts('all');

    // ── BMI ──
    let unit = 'metric';
    function setUnit(u) {
      unit = u;
      document.getElementById('metricBtn').classList.toggle('active', u === 'metric');
      document.getElementById('imperialBtn').classList.toggle('active', u === 'imperial');
      document.getElementById('weightLabel').textContent = u === 'metric' ? 'Weight (kg)' : 'Weight (lbs)';
      document.getElementById('heightLabel').textContent = u === 'metric' ? 'Height (cm)' : 'Height (inches)';
      document.getElementById('bmiWeight').placeholder = u === 'metric' ? '70' : '154';
      document.getElementById('bmiHeight').placeholder = u === 'metric' ? '175' : '69';
      document.getElementById('bmiResult').classList.remove('show');
    }

    function calcBMI() {
      let w = parseFloat(document.getElementById('bmiWeight').value);
      let h = parseFloat(document.getElementById('bmiHeight').value);
      if (!w || !h || w <= 0 || h <= 0) { alert('Please enter valid height and weight values.'); return; }

      let bmi;
      if (unit === 'metric') {
        bmi = w / ((h / 100) ** 2);
      } else {
        bmi = (703 * w) / (h ** 2);
      }
      bmi = Math.round(bmi * 10) / 10;

      let label, color, pct, advice;
      if (bmi < 18.5) {
        label = 'Underweight'; color = '#60a5fa'; pct = (bmi / 40) * 100;
        advice = 'Your BMI suggests you may be underweight. Our nutrition coaches can help you build healthy mass through a structured meal and training plan.';
      } else if (bmi < 25) {
        label = 'Normal Weight ✓'; color = '#34d399'; pct = (bmi / 40) * 100;
        advice = 'You\'re in a healthy BMI range. Focus on maintaining this through consistent training and nutrition. Our Pro plan can help you optimize performance.';
      } else if (bmi < 30) {
        label = 'Overweight'; color = '#fbbf24'; pct = (bmi / 40) * 100;
        advice = 'Your BMI is slightly above the healthy range. A structured weight-loss program with cardio and strength training can get you back on track within weeks.';
      } else {
        label = 'Obese'; color = '#f87171'; pct = Math.min((bmi / 40) * 100, 97);
        advice = 'Our Elite coaches specialize in comprehensive fat-loss transformations. Book a free consultation and let\'s build a plan that works for your lifestyle.';
      }

      document.getElementById('bmiNum').textContent = bmi;
      document.getElementById('bmiNum').style.color = color;
      document.getElementById('bmiLabel').textContent = label;
      document.getElementById('bmiLabel').style.color = color;
      document.getElementById('bmiAdvice').textContent = advice;
      document.getElementById('bmiMarker').style.left = Math.min(pct, 96) + '%';
      document.getElementById('bmiResult').classList.add('show');
    }

    // ── CONTACT FORM VALIDATION ──
    function validate(id, errId, check) {
      const el = document.getElementById(id);
      const err = document.getElementById(errId);
      const ok = check(el.value.trim());
      el.classList.toggle('error', !ok);
      err.classList.toggle('show', !ok);
      return ok;
    }

    function submitForm() {
      const v1 = validate('fname','fnameErr', v => v.length >= 2);
      const v2 = validate('lname','lnameErr', v => v.length >= 2);
      const v3 = validate('email','emailErr', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      const v4 = validate('message','msgErr', v => v.length >= 10);

      if (!v1 || !v2 || !v3 || !v4) return;

      const btn = document.querySelector('.submit-btn');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      btn.style.opacity = '0.7';

      setTimeout(() => {
        const msg = document.getElementById('formMsg');
        msg.className = 'form-msg success';
        msg.textContent = '✓ Message sent! A coach will reach out within 2 hours.';
        btn.textContent = 'Send Message →';
        btn.disabled = false;
        btn.style.opacity = '1';
        ['fname','lname','email','interest','message'].forEach(id => document.getElementById(id).value = '');
        setTimeout(() => msg.className = 'form-msg', 6000);
      }, 1400);
    }

    // ── CLOSE NAV ON OUTSIDE CLICK ──
    document.addEventListener('click', e => {
      if (!e.target.closest('nav')) closeNav();
    });