(() => {
  'use strict';

  // =========================================================================
  // Support Knowledge Base & Modal Content
  // =========================================================================

  const PRODUCT_GUIDES = {
    iphone: {
      eyebrow: 'Product Support',
      title: 'iPhone Support',
      description: 'Find user guides, battery & charging tips, iOS updates, and certified repair options for your iPhone.',
      steps: [
        'Update to the latest version of iOS in Settings > General > Software Update.',
        'Back up your iPhone to iCloud or your Mac before servicing.',
        'Check Battery Health & Charging in Settings > Battery.',
        'Manage Face ID, passcodes, and Stolen Device Protection.'
      ],
      ctaLabel: 'Search iPhone topics',
      ctaQuery: 'iPhone'
    },
    mac: {
      eyebrow: 'Product Support',
      title: 'Mac Support',
      description: 'Get help with macOS updates, Time Machine backups, startup issues, and MacBook battery or display service.',
      steps: [
        'Run Apple Diagnostics if your Mac is experiencing hardware issues.',
        'Back up your Mac automatically using Time Machine.',
        'Verify macOS updates in System Settings > General > Software Update.',
        'Use Migration Assistant to transfer files from another computer.'
      ],
      ctaLabel: 'Search Mac topics',
      ctaQuery: 'Mac'
    },
    ipad: {
      eyebrow: 'Product Support',
      title: 'iPad Support',
      description: 'Explore iPadOS multitasking, Apple Pencil pairing, Magic Keyboard setup, and display care.',
      steps: [
        'Pair and charge Apple Pencil compatible with your iPad model.',
        'Troubleshoot Wi-Fi, Bluetooth, and iCloud syncing in Settings.',
        'Restore or update iPadOS using a Mac or PC if unresponsive.',
        'Check AppleCare+ coverage for iPad and Apple Pencil.'
      ],
      ctaLabel: 'Search iPad topics',
      ctaQuery: 'iPad'
    },
    watch: {
      eyebrow: 'Product Support',
      title: 'Apple Watch Support',
      description: 'Learn how to pair Apple Watch, calibrate workout tracking, update watchOS, and manage cellular plans.',
      steps: [
        'Keep your paired iPhone updated before installing watchOS updates.',
        'Unpair and erase Apple Watch cleanly before switching iPhones.',
        'Optimize battery life with Low Power Mode and Optimized Charge Limit.',
        'Set up Emergency SOS, Fall Detection, and Medical ID.'
      ],
      ctaLabel: 'Search Watch topics',
      ctaQuery: 'Apple Watch'
    },
    vision: {
      eyebrow: 'Product Support',
      title: 'Apple Vision Pro Support',
      description: 'Guidance on visionOS setup, Light Seal sizing, ZEISS Optical Inserts, EyeSight, and travel mode.',
      steps: [
        'Re-align Eye Setup and Hand Setup anytime in Settings > Eyes & Hands.',
        'Turn on Travel Mode in Control Center when using Vision Pro on a flight.',
        'Clean the cover glass using only the included Apple polishing cloth.',
        'Check Light Seal and headband fit for maximum comfort.'
      ],
      ctaLabel: 'Search Vision Pro topics',
      ctaQuery: 'Vision'
    },
    airpods: {
      eyebrow: 'Product Support',
      title: 'AirPods Support',
      description: 'Fix connection dropouts, reset AirPods, customize Spatial Audio, and check replacement options.',
      steps: [
        'Place AirPods in their charging case for 30 seconds, then reconnect.',
        'Hold the setup button for 15 seconds until the status light flashes amber, then white.',
        'Switch between Active Noise Cancellation and Transparency modes.',
        'Locate misplaced AirPods using the Find My app.'
      ],
      ctaLabel: 'Search AirPods topics',
      ctaQuery: 'AirPods'
    },
    tv: {
      eyebrow: 'Product Support',
      title: 'TV & Home Support',
      description: 'Troubleshoot Apple TV 4K, Siri Remote pairing, AirPlay streaming, HomePod, and HomeKit accessories.',
      steps: [
        'Restart or charge your Siri Remote via USB-C if buttons stop responding.',
        'Verify both devices share the same Wi-Fi network for AirPlay.',
        'Set up Apple TV 4K or HomePod as a home hub in the Home app.',
        'Calibrate Color Balance using your iPhone and Apple TV.'
      ],
      ctaLabel: 'Search TV topics',
      ctaQuery: 'TV'
    }
  };

  const ACTION_DETAILS = {
    password: {
      eyebrow: 'Apple Account',
      title: 'Forgot Apple Account password',
      description: 'Reset your password quickly from a trusted Apple device or through account recovery.',
      steps: [
        'On iPhone or iPad: Open Settings > [Your Name] > Sign-In & Security > Change Password.',
        'On Mac: Open System Settings > [Your Name] > Sign-In & Security.',
        'On the web: Visit iforgot.apple.com and follow the verification prompts.',
        'If you cannot access a trusted device, use the Apple Support app on a borrowed device.'
      ],
      ctaLabel: 'Reset at iforgot.apple.com',
      ctaHref: 'https://iforgot.apple.com/'
    },
    repair: {
      eyebrow: 'Service & Repair',
      title: 'Apple Repair',
      description: 'Choose certified repair options using genuine Apple parts at an Apple Store, Authorized Service Provider, or by mail.',
      steps: [
        'Check whether your product is covered by AppleCare+ or Apple Limited Warranty.',
        'Back up your device and turn off Find My before sending it for service.',
        'Get an instant estimate for battery replacement or screen repair.',
        'Schedule a Genius Bar appointment or start a mail-in repair.'
      ],
      ctaLabel: 'Explore service options',
      ctaHref: 'https://support.apple.com/repair'
    },
    billing: {
      eyebrow: 'Subscriptions & Purchases',
      title: 'Billing and subscriptions',
      description: 'View purchase history, cancel recurring subscriptions, update payment methods, or request a refund.',
      steps: [
        'Cancel subscriptions in Settings > [Your Name] > Subscriptions.',
        'Request a refund for eligible App Store or media purchases at reportaproblem.apple.com.',
        'Update or remove expired payment methods in Media & Purchases.',
        'Review Family Sharing purchase sharing and Ask to Buy settings.'
      ],
      ctaLabel: 'View billing options',
      ctaHref: 'https://support.apple.com/billing'
    }
  };

  const PROMO_MODALS = {
    youtube: {
      eyebrow: 'Video Tutorials',
      title: 'Apple Support on YouTube',
      description: 'Watch step-by-step tutorials, hidden tips, and troubleshooting walkthroughs on the official Apple Support channel.',
      steps: [
        'How to back up and transfer data to a new iPhone.',
        'Battery health tips for iPhone, iPad, and MacBook.',
        'How to customize iOS lock screens and Control Center.',
        'Troubleshooting AirPods pairing and audio quality.'
      ],
      ctaLabel: 'Open YouTube Channel',
      ctaHref: 'https://www.youtube.com/@applesupport'
    },
    'get-support': {
      eyebrow: 'Direct Assistance',
      title: 'Get Support',
      description: 'Tell us what is happening and connect with an Apple expert by chat, phone, or in person.',
      steps: [
        'Step 1: Choose the Apple device or service you need help with.',
        'Step 2: Select a topic such as Battery, Repairs, Apple Account, or Billing.',
        'Step 3: Start a live chat, schedule a callback, or book an Apple Store visit.'
      ],
      ctaLabel: 'Open Official Get Support',
      ctaHref: 'https://getsupport.apple.com/'
    },
    applecare: {
      eyebrow: 'Hardware & Expert Coverage',
      title: 'AppleCare+',
      description: 'Every Apple product includes a one-year limited warranty. AppleCare+ extends coverage with unlimited accidental damage incidents.',
      steps: [
        'Unlimited repairs for accidental damage protection (subject to service fee).',
        '24/7 priority access to Apple experts via chat or phone.',
        'Express Replacement Service and battery service coverage.',
        'Certified repairs performed using genuine Apple parts.'
      ],
      ctaLabel: 'Learn about AppleCare+',
      ctaHref: 'https://www.apple.com/support/products/'
    },
    'my-support': {
      eyebrow: 'Personalized Portal',
      title: 'My Support',
      description: 'Sign in with your Apple Account to review registered devices, active repairs, cases, and AppleCare coverage.',
      steps: [
        'View serial numbers and hardware warranty expiration dates.',
        'Track active mail-in or in-store repair status in real time.',
        'Review recent Apple Support chat transcripts and case numbers.'
      ],
      ctaLabel: 'Go to My Support',
      ctaHref: 'https://support.apple.com/my-support'
    },
    'gift-scams': {
      eyebrow: 'Consumer Safety',
      title: 'Be aware of gift card scams',
      description: 'Apple Gift Cards can only be used to purchase products and services from Apple. Never share the code on the back with anyone you do not know.',
      steps: [
        'Government agencies, utilities, and tech support will never ask for payment via Apple Gift Cards.',
        'Do not read gift card redemption codes over the phone or send photos of the card.',
        'If you believe you are the victim of a scam, contact Apple Support immediately.'
      ],
      ctaLabel: 'Read Official Guidance',
      ctaHref: 'https://support.apple.com/gift-card-scams'
    },
    'service-programs': {
      eyebrow: 'Quality Programs',
      title: 'Apple Service Programs',
      description: 'Check eligibility for active Apple hardware recall, replacement, and service programs.',
      steps: [
        'iPhone 14 Plus Service Program for Rear Camera Issue.',
        'Apple Watch Series 6 Service Program for Blank Screen Issue.',
        'iPhone 12 and iPhone 12 Pro Service Program for No Sound Issues.',
        '15-inch MacBook Pro Battery Recall Program.'
      ],
      ctaLabel: 'View All Service Programs',
      ctaHref: 'https://support.apple.com/service-programs'
    }
  };

  const SUPPORT_TOPICS = [
    {
      title: 'If you forgot your Apple Account password',
      category: 'Apple Account',
      summary: 'Use a trusted iPhone, iPad, Mac, or iforgot.apple.com to securely reset your password.'
    },
    {
      title: 'Check iPhone battery health and replacement service',
      category: 'iPhone',
      summary: 'Inspect Maximum Capacity in Settings > Battery and schedule a genuine Apple battery service.'
    },
    {
      title: 'Cancel a subscription from Apple',
      category: 'Billing',
      summary: 'Manage or cancel recurring App Store and Apple service subscriptions directly in Settings.'
    },
    {
      title: 'Manage your iCloud storage',
      category: 'iCloud',
      summary: 'Free up space or upgrade to iCloud+ for photos, device backups, and iCloud Drive.'
    },
    {
      title: 'Request a refund for apps or content you bought',
      category: 'Billing',
      summary: 'Sign in to reportaproblem.apple.com to submit a refund request and check status.'
    },
    {
      title: 'If your AirPods won\'t connect',
      category: 'AirPods',
      summary: 'Check Bluetooth, update firmware, and reset your AirPods inside the charging case.'
    },
    {
      title: 'Back up your Mac with Time Machine',
      category: 'Mac',
      summary: 'Create automatic encrypted backups of your apps, photos, and documents to an external drive.'
    },
    {
      title: 'If your iPad won\'t turn on or is frozen',
      category: 'iPad',
      summary: 'Force restart your iPad and check charging cables and adapters.'
    },
    {
      title: 'How to unpair and erase your Apple Watch',
      category: 'Watch',
      summary: 'Keep your watch close to your iPhone while unpairing to create a fresh backup.'
    },
    {
      title: 'Set up and adjust Apple Vision Pro fit',
      category: 'Vision',
      summary: 'Use Travel Mode, calibrate Eye Setup, and switch Light Seal cushions.'
    },
    {
      title: 'Use AirPlay to stream video or mirror your screen',
      category: 'TV & Home',
      summary: 'Stream from iPhone, iPad, or Mac to Apple TV 4K or an AirPlay-compatible smart TV.'
    },
    {
      title: 'Apple software updates & security releases',
      category: 'Downloads',
      summary: 'Keep iOS, iPadOS, macOS, watchOS, and visionOS up to date with the latest security fixes.'
    }
  ];

  const NAV_MENUS = {
    store: [
      { title: 'Shop', items: ['Shop the Latest', 'Mac', 'iPad', 'iPhone', 'Apple Watch', 'Accessories'] },
      { title: 'Quick Links', items: ['Find a Store', 'Order Status', 'Apple Trade In', 'Financing'] }
    ],
    mac: [
      { title: 'Explore Mac', items: ['MacBook Air', 'MacBook Pro', 'iMac', 'Mac mini', 'Mac Studio'] },
      { title: 'Support', items: ['Mac Support', 'AppleCare+ for Mac', 'macOS Sequoia'] }
    ],
    ipad: [
      { title: 'Explore iPad', items: ['iPad Pro', 'iPad Air', 'iPad', 'iPad mini', 'Apple Pencil'] },
      { title: 'Support', items: ['iPad Support', 'AppleCare+ for iPad', 'iPadOS'] }
    ],
    iphone: [
      { title: 'Explore iPhone', items: ['iPhone 16 Pro', 'iPhone 16', 'iPhone 16e', 'iPhone 15'] },
      { title: 'Support', items: ['iPhone Support', 'AppleCare+ for iPhone', 'iOS 18'] }
    ],
    watch: [
      { title: 'Explore Watch', items: ['Apple Watch Series 10', 'Apple Watch Ultra 2', 'Apple Watch SE'] },
      { title: 'Support', items: ['Watch Support', 'AppleCare+ for Watch', 'watchOS'] }
    ],
    vision: [
      { title: 'Explore Vision', items: ['Apple Vision Pro', 'visionOS', 'ZEISS Optical Inserts'] },
      { title: 'Support', items: ['Vision Pro Support', 'Fit & Setup Guide'] }
    ],
    airpods: [
      { title: 'Explore AirPods', items: ['AirPods 4', 'AirPods Pro 2', 'AirPods Max'] },
      { title: 'Support', items: ['AirPods Support', 'AppleCare+ for Headphones'] }
    ],
    tv: [
      { title: 'Explore TV & Home', items: ['Apple TV 4K', 'HomePod', 'HomePod mini', 'Home app'] },
      { title: 'Support', items: ['TV & Home Support', 'AirPlay Help'] }
    ],
    entertainment: [
      { title: 'Explore Entertainment', items: ['Apple One', 'Apple TV+', 'Apple Music', 'Apple Arcade', 'iCloud+'] }
    ],
    accessories: [
      { title: 'Shop Accessories', items: ['MagSafe', 'Cases & Protection', 'Power & Cables', 'AirTag'] }
    ],
    support: [
      { title: 'Explore Support', items: ['iPhone', 'Mac', 'iPad', 'Watch', 'Vision', 'AirPods', 'TV'] },
      { title: 'Get Help', items: ['Apple Repair', 'Billing & Subscriptions', 'My Support', 'AppleCare+'] }
    ]
  };

  // =========================================================================
  // DOM References
  // =========================================================================

  const navMenuList = document.getElementById('navMenuList');
  const navFlyout = document.getElementById('navFlyout');
  const navFlyoutContent = document.getElementById('navFlyoutContent');
  const navBackdrop = document.getElementById('navBackdrop');
  const navSearchBtn = document.getElementById('navSearchBtn');
  const navBagBtn = document.getElementById('navBagBtn');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const searchInput = document.getElementById('supportSearchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const searchSuggestions = document.getElementById('searchSuggestions');
  const searchBox = document.getElementById('supportSearchBox');

  const modal = document.getElementById('supportModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalList = document.getElementById('modalList');
  const modalFooter = document.getElementById('modalFooter');

  let activeNavKey = null;
  let highlightedIndex = -1;
  let currentMatches = [];
  let lastFocusedEl = null;

  // =========================================================================
  // Global Navigation Flyout & Mobile Menu
  // =========================================================================

  function closeNavFlyout() {
    activeNavKey = null;
    navFlyout.hidden = true;
    navBackdrop.hidden = true;
  }

  function openNavFlyout(key) {
    if (activeNavKey === key) {
      closeNavFlyout();
      return;
    }

    const groups = NAV_MENUS[key];
    if (!groups) return;

    activeNavKey = key;
    navFlyoutContent.innerHTML = groups
      .map(
        (group, idx) => `
        <div>
          <p class="nav-flyout__group-title">${group.title}</p>
          <ul class="nav-flyout__links ${idx > 0 ? 'nav-flyout__links--small' : ''}">
            ${group.items
              .map(
                (label) =>
                  `<li><button type="button" data-flyout-query="${label}">${label}</button></li>`
              )
              .join('')}
          </ul>
        </div>`
      )
      .join('');

    navFlyout.hidden = false;
    navBackdrop.hidden = false;
  }

  navMenuList.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-nav]');
    if (!btn) return;
    openNavFlyout(btn.dataset.nav);
  });

  navFlyout.addEventListener('click', (event) => {
    const itemBtn = event.target.closest('[data-flyout-query]');
    if (!itemBtn) return;
    const query = itemBtn.dataset.flyoutQuery;
    closeNavFlyout();
    focusSearchWithQuery(query);
  });

  navBackdrop.addEventListener('click', closeNavFlyout);

  navSearchBtn.addEventListener('click', () => {
    closeNavFlyout();
    closeMobileDrawer();
    searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      searchInput.focus();
      renderSuggestions(searchInput.value);
    }, 250);
  });

  navBagBtn.addEventListener('click', () => {
    closeNavFlyout();
    openModal({
      eyebrow: 'Shopping Bag',
      title: 'Your Bag is empty.',
      description: 'This is a front-end clone of Official Apple Support. Visit apple.com to manage orders or shop Apple products.',
      steps: [
        'Track repair status or hardware coverage in My Support.',
        'Check AppleCare+ eligibility for your devices.'
      ],
      ctaLabel: 'Open My Support',
      ctaHref: 'https://support.apple.com/my-support'
    });
  });

  function closeMobileDrawer() {
    mobileDrawer.hidden = true;
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  mobileMenuToggle.addEventListener('click', () => {
    const isOpen = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeMobileDrawer();
    } else {
      closeNavFlyout();
      mobileDrawer.hidden = false;
      mobileMenuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  });

  // =========================================================================
  // Search Suggestions & Filtering
  // =========================================================================

  function focusSearchWithQuery(query) {
    searchInput.value = query;
    searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    searchInput.focus();
    renderSuggestions(query);
  }

  function renderSuggestions(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    searchClearBtn.hidden = rawQuery.length === 0;
    highlightedIndex = -1;

    currentMatches = query
      ? SUPPORT_TOPICS.filter(
          (item) =>
            item.title.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query) ||
            item.summary.toLowerCase().includes(query)
        )
      : SUPPORT_TOPICS.slice(0, 6);

    if (currentMatches.length === 0) {
      searchSuggestions.innerHTML = `
        <div class="search-suggestion-empty">
          No matching topics for &ldquo;${escapeHtml(rawQuery)}&rdquo;. Try searching for &ldquo;iPhone&rdquo;, &ldquo;password&rdquo;, or &ldquo;billing&rdquo;.
        </div>`;
    } else {
      searchSuggestions.innerHTML = currentMatches
        .map(
          (item, index) => `
          <button
            type="button"
            class="search-suggestion-item"
            role="option"
            data-topic-index="${index}"
          >
            <span class="search-suggestion-item__title">${escapeHtml(item.title)}</span>
            <span class="search-suggestion-item__cat">${escapeHtml(item.category)}</span>
          </button>`
        )
        .join('');
    }

    searchSuggestions.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
  }

  function hideSuggestions() {
    searchSuggestions.hidden = true;
    searchInput.setAttribute('aria-expanded', 'false');
    highlightedIndex = -1;
  }

  function openTopicModal(topic) {
    openModal({
      eyebrow: `${topic.category} Support`,
      title: topic.title,
      description: topic.summary,
      steps: [
        'Check that your device software is up to date.',
        'Sign in with your Apple Account for personalized diagnostics.',
        'Contact Apple Support via chat or phone if the issue persists.'
      ],
      ctaLabel: 'Search on Official Apple Support',
      ctaHref: `https://support.apple.com/kb/index?page=search&q=${encodeURIComponent(topic.title)}`
    });
  }

  searchInput.addEventListener('focus', () => renderSuggestions(searchInput.value));
  searchInput.addEventListener('input', () => renderSuggestions(searchInput.value));

  searchInput.addEventListener('keydown', (event) => {
    const items = searchSuggestions.querySelectorAll('.search-suggestion-item');
    if (event.key === 'Escape') {
      hideSuggestions();
      return;
    }

    if (items.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      highlightedIndex = (highlightedIndex + 1) % items.length;
      updateSuggestionHighlight(items);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      highlightedIndex = (highlightedIndex - 1 + items.length) % items.length;
      updateSuggestionHighlight(items);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const targetIndex = highlightedIndex >= 0 ? highlightedIndex : 0;
      const chosen = currentMatches[targetIndex];
      if (chosen) {
        hideSuggestions();
        openTopicModal(chosen);
      }
    }
  });

  function updateSuggestionHighlight(items) {
    items.forEach((el, idx) => {
      el.classList.toggle('is-highlighted', idx === highlightedIndex);
    });
  }

  searchSuggestions.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-topic-index]');
    if (!btn) return;
    const topic = currentMatches[Number(btn.dataset.topicIndex)];
    if (topic) {
      hideSuggestions();
      openTopicModal(topic);
    }
  });

  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchInput.focus();
    renderSuggestions('');
  });

  document.addEventListener('click', (event) => {
    if (!searchBox.contains(event.target)) {
      hideSuggestions();
    }
  });

  // =========================================================================
  // Modal System
  // =========================================================================

  function openModal(data) {
    lastFocusedEl = document.activeElement;
    modalEyebrow.textContent = data.eyebrow || 'Apple Support';
    modalTitle.textContent = data.title || '';
    modalDescription.textContent = data.description || '';

    modalList.innerHTML = (data.steps || [])
      .map((step) => `<li>${escapeHtml(step)}</li>`)
      .join('');

    modalFooter.innerHTML = '';

    if (data.ctaQuery) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-primary';
      btn.textContent = data.ctaLabel;
      btn.addEventListener('click', () => {
        closeModal();
        focusSearchWithQuery(data.ctaQuery);
      });
      modalFooter.appendChild(btn);
    } else if (data.ctaHref) {
      const link = document.createElement('a');
      link.href = data.ctaHref;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'btn-primary';
      link.textContent = data.ctaLabel;
      modalFooter.appendChild(link);
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!modal.hidden) closeModal();
      if (activeNavKey) closeNavFlyout();
      if (!mobileDrawer.hidden) closeMobileDrawer();
    }
  });

  // =========================================================================
  // Delegated Page Triggers (Products, Actions, Pills, Promos, Footer)
  // =========================================================================

  document.addEventListener('click', (event) => {
    const productTrigger = event.target.closest('[data-product]');
    if (productTrigger) {
      const data = PRODUCT_GUIDES[productTrigger.dataset.product];
      if (data) {
        closeMobileDrawer();
        openModal(data);
      }
      return;
    }

    const actionTrigger = event.target.closest('[data-action]');
    if (actionTrigger) {
      const data = ACTION_DETAILS[actionTrigger.dataset.action];
      if (data) {
        closeMobileDrawer();
        openModal(data);
      }
      return;
    }

    const modalTrigger = event.target.closest('[data-modal]');
    if (modalTrigger) {
      event.preventDefault();
      const data = PROMO_MODALS[modalTrigger.dataset.modal];
      if (data) {
        openModal(data);
      }
      return;
    }

    const queryTrigger = event.target.closest('[data-query]');
    if (queryTrigger) {
      focusSearchWithQuery(queryTrigger.dataset.query);
    }
  });

  // Mobile footer accordions
  document.querySelectorAll('.footer-col__heading').forEach((heading) => {
    heading.addEventListener('click', () => {
      if (window.innerWidth > 833) return;
      const col = heading.closest('.footer-col');
      const expanded = col.classList.toggle('is-open');
      heading.setAttribute('aria-expanded', String(expanded));
    });
  });

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
