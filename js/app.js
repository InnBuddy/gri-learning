(function () {
  'use strict';

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => [...(ctx || document).querySelectorAll(sel)];
  const el = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    if (attrs) Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'className') e.className = v;
      else if (k === 'dataset') Object.assign(e.dataset, v);
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    });
    kids.forEach(k => {
      if (k == null) return;
      if (typeof k === 'string' && k.includes('<')) {
        e.insertAdjacentHTML('beforeend', k);
      } else if (typeof k === 'string') {
        e.append(document.createTextNode(k));
      } else {
        e.append(k);
      }
    });
    return e;
  };

  const STORE_KEY = 'gri_progress';
  const $content = $('#pageContent');
  const $sidebar = $('#sidebar');
  const $searchResults = $('#searchResults');
  const $searchInput = $('#globalSearch');
  const $modal = $('#glossaryModal');
  const $modalBody = $('#glossaryModalBody');
  const $toast = $('#toastContainer');

  let currentRoute = '';

  const Progress = {
    get() {
      try { return JSON.parse(localStorage.getItem(STORE_KEY)) || { read: [], quiz: {} }; }
      catch { return { read: [], quiz: {} }; }
    },
    save(p) { localStorage.setItem(STORE_KEY, JSON.stringify(p)); },
    markRead(id) {
      const p = this.get();
      if (!p.read.includes(id)) { p.read.push(id); this.save(p); }
    },
    isRead(id) { return this.get().read.includes(id); },
    saveQuizResult(qId, correct) {
      const p = this.get();
      p.quiz[qId] = correct;
      this.save(p);
    },
    getQuizResults() { return this.get().quiz; },
    getPercent() {
      const p = this.get();
      const total = GRI_DATA.standards.length;
      const read = p.read.filter(id => GRI_DATA.standards.some(s => s.id === id)).length;
      return total ? Math.round((read / total) * 100) : 0;
    }
  };

  const Router = {
    init() {
      window.addEventListener('hashchange', () => this.handle());
      this.handle();
    },
    handle() {
      const hash = location.hash.slice(1) || '/';
      currentRoute = hash;
      this.render(hash);
      this.updateNav(hash);
      this.updateSearchResultsVisibility(false);
    },
    render(hash) {
      const parts = hash.split('/').filter(Boolean);
      const section = parts[0] || '';

      if (section === '') return Pages.dashboard();
      if (section === 'standard') return Pages.standard(parts[1]);
      if (section === 'category') return Pages.category(parts[1]);
      if (section === 'glossary') return Pages.glossary();
      if (section === 'study' && parts[1] === 'key-points') return Pages.keyPoints();
      if (section === 'study' && parts[1] === 'quiz') return Pages.quiz();
      if (section === 'study' && parts[1] === 'comparison') return Pages.comparison();
      return Pages.notFound();
    },
    updateNav(hash) {
      $$('.nav-item').forEach(n => n.classList.toggle('active', n.getAttribute('href') === '#' + hash));
    },
    navigate(path) {
      location.hash = '#' + path;
    }
  };

  const Pages = {
    dashboard() {
      const p = Progress.get();
      const total = GRI_DATA.standards.length;
      const readCount = p.read.filter(id => GRI_DATA.standards.some(s => s.id === id)).length;
      const quizResults = Object.values(p.quiz);
      const quizCorrect = quizResults.filter(Boolean).length;
      const quizTotal = quizResults.length;
      const quizScore = quizTotal ? Math.round((quizCorrect / quizTotal) * 100) : 0;

      const recents = p.read.slice(-5).reverse().map(id => {
        const s = GRI_DATA.standards.find(st => st.id === id);
        return s ? { id: s.id, code: s.code, name: s.name } : null;
      }).filter(Boolean);

      const byCat = {};
      GRI_DATA.standards.forEach(s => {
        if (!byCat[s.category]) byCat[s.category] = { total: 0, read: 0 };
        byCat[s.category].total++;
        if (p.read.includes(s.id)) byCat[s.category].read++;
      });

      const catNames = { common: '共通', sector: 'セクター別', environment: '環境', economic: '経済', social: '社会' };

      $content.innerHTML = '';
      $content.classList.remove('wide');

      const page = el('div');

      page.append(el('div', { className: 'page-header' },
        el('h1', { className: 'page-title' }, 'GRIスタンダード 学習テキストブック'),
        el('p', { className: 'page-subtitle' }, 'GRIスタンダード（日本語版）全内容を統合した学習プラットフォーム。試験合格を最終目標とします。')
      ));

      const guide = el('div', { className: 'card' },
        el('h2', { className: 'card-title' }, '📖 学習の進め方'),
        el('div', { className: 'card-body' },
          el('p', {}, 'GRIスタンダードの学習は以下の順序で進めることを推奨します：'),
          el('ol', { style: 'margin-top: 12px; padding-left: 20px; line-height: 2.2' },
            el('li', {}, '① 共通スタンダード（GRI 1→GRI 2→GRI 3）で基礎を固める'),
            el('li', {}, '② 自身の関心セクターのセクター別スタンダードを学ぶ'),
            el('li', {}, '③ 項目別スタンダードをカテゴリごとに学習する'),
            el('li', {}, '④ 用語集で定義を確認しながら復習する'),
            el('li', {}, '⑤ 練習問題で理解度を確認する'),
            el('li', {}, '⑥ 比較表で関連スタンダード間の違いを整理する')
          ),
          el('p', { style: 'margin-top: 12px; color: var(--warning); font-weight: 500;' }, '💡 試験対策のポイント：各スタンダードの「要求事項（shall）」は暗記するレベルで理解しましょう。')
        )
      );
      page.append(guide);

      const dashGrid = el('div', { className: 'dashboard-grid' });
      dashGrid.append(
        el('div', { className: 'dashboard-card' },
          el('div', { className: 'number' }, readCount + '/' + total),
          el('div', { className: 'label' }, '読了スタンダード数')
        ),
        el('div', { className: 'dashboard-card' },
          el('div', { className: 'number' }, quizTotal > 0 ? quizScore + '%' : '--'),
          el('div', { className: 'label' }, '練習問題正解率 (' + quizCorrect + '/' + quizTotal + ')')
        )
      );

      Object.entries(byCat).forEach(([cat, data]) => {
        const pct = Math.round((data.read / data.total) * 100);
        dashGrid.append(
          el('div', { className: 'dashboard-card' },
            el('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px' },
              el('span', { className: 'label', style: 'font-size:13px;font-weight:500' },
                (GRI_DATA.categories[cat]?.icon || '📄') + ' ' + (catNames[cat] || cat)),
              el('span', { style: 'font-size:13px;font-weight:700;color:var(--accent)' }, data.read + '/' + data.total)
            ),
            el('div', { className: 'progress-bar', style: 'height:8px' },
              el('div', { className: 'progress-fill', style: 'width:' + pct + '%' })
            )
          )
        );
      });

      page.append(dashGrid);

      if (recents.length) {
        page.append(el('div', { className: 'card', style: 'margin-top:20px' },
          el('h2', { className: 'card-title' }, '最近読んだスタンダード'),
          el('div', { className: 'standard-list' },
            ...recents.map(r => el('a', { className: 'standard-item', href: '#/standard/' + r.id },
              el('span', { className: 'standard-code' }, r.code),
              el('span', { className: 'standard-name' }, r.name)
            ))
          )
        ));
      }

      const quickLinks = el('div', { className: 'card', style: 'margin-top:20px' },
        el('h2', { className: 'card-title' }, '🔗 クイックアクセス'),
        el('div', { className: 'grid-3' },
          el('a', { className: 'standard-item', href: '#/study/quiz', style: 'flex-direction:column;text-align:center;padding:20px;gap:4px' },
            el('span', { style: 'font-size:28px' }, '📝'),
            el('span', { className: 'standard-name' }, '練習問題')
          ),
          el('a', { className: 'standard-item', href: '#/glossary', style: 'flex-direction:column;text-align:center;padding:20px;gap:4px' },
            el('span', { style: 'font-size:28px' }, '📖'),
            el('span', { className: 'standard-name' }, '用語集')
          ),
          el('a', { className: 'standard-item', href: '#/study/key-points', style: 'flex-direction:column;text-align:center;padding:20px;gap:4px' },
            el('span', { style: 'font-size:28px' }, '⭐'),
            el('span', { className: 'standard-name' }, '重要ポイント')
          )
        )
      );
      page.append(quickLinks);

      $content.append(page);
      this.updateSidebarProgress();
    },

    standard(id) {
      const std = GRI_DATA.standards.find(s => s.id === id);
      if (!std) return Pages.notFound();

      Progress.markRead(id);
      this.updateSidebarProgress();

      $content.innerHTML = '';
      $content.classList.remove('wide');

      const page = el('div');
      const catInfo = GRI_DATA.categories[std.category] || {};

      const breadcrumb = el('div', { className: 'page-breadcrumb' },
        el('a', { href: '#/' }, 'ホーム'),
        el('span', { className: 'sep' }, ' / '),
        std.category === 'common' ? el('span', {}, '共通スタンダード') :
        std.category === 'sector' ? el('span', {}, 'セクター別スタンダード') :
        el('a', { href: '#/category/' + std.category }, GRI_DATA.categories[std.category]?.name || '')
      );

      if (std.category !== 'common' && std.category !== 'sector') {
        breadcrumb.append(
          el('span', { className: 'sep' }, ' / ')
        );
      }
      breadcrumb.append(el('span', {}, std.code));

      const header = el('div', { className: 'page-header' },
        breadcrumb,
        el('h1', { className: 'page-title' }, std.code + ': ' + std.name),
        el('p', { className: 'page-subtitle' }, std.summary),
        el('div', { className: 'page-meta' },
          el('span', { className: 'meta-badge category' }, (catInfo.icon || '📄') + ' ' + (catInfo.name || std.category)),
          std.effectiveDate && el('span', { className: 'meta-badge level' }, '発効: ' + std.effectiveDate),
          std.version && el('span', { className: 'meta-badge level' }, '版: ' + std.version)
        )
      );
      page.append(header);

      if (std.versionNote) {
        page.append(el('div', { className: 'exam-tip' },
          el('span', { className: 'tip-icon' }, '⚠️'),
          el('span', { className: 'tip-text' }, el('strong', {}, 'バージョン注意: ') + std.versionNote)
        ));
      }

      page.append(el('div', { className: 'card' },
        el('h2', { className: 'card-title' }, '📋 開示事項一覧'),
        el('div', { className: 'card-body' },
          ...(std.disclosures || []).map(d => {
            const block = el('div', { className: d.type === 'requirement' ? 'requirement-block' : 'recommendation-block' },
              el('div', { className: 'label' }, (d.type === 'requirement' ? '📌 要求事項' : '📎 推奨事項') + ' ' + d.id),
              el('p', { style: 'margin-top:4px' }, el('strong', {}, d.name)),
              el('p', { style: 'margin-top:4px;font-size:14px' }, this.renderText(d.text))
            );
            return block;
          })
        )
      ));

      if (std.requirements && std.requirements.length) {
        page.append(el('div', { className: 'card' },
          el('h2', { className: 'card-title' }, '✅ 要求事項（Shall）'),
          el('div', { className: 'card-body' },
            ...std.requirements.map(r => el('div', { className: 'requirement-block' },
              el('div', { className: 'label' }, '📌 要求事項 ' + r.id + ': ' + r.title),
              el('p', { style: 'margin-top:6px;font-size:14px' }, this.renderText(r.text))
            ))
          )
        ));
      }

      if (std.recommendations && std.recommendations.length) {
        page.append(el('div', { className: 'card' },
          el('h2', { className: 'card-title' }, '📎 推奨事項（Should）'),
          el('div', { className: 'card-body' },
            ...std.recommendations.map(r => el('div', { className: 'recommendation-block' },
              el('div', { className: 'label' }, '📎 ' + (r.title || '推奨事項 ' + r.id)),
              el('p', { style: 'margin-top:6px;font-size:14px' }, this.renderText(r.text))
            ))
          )
        ));
      }

      if (std.guidance && std.guidance.length) {
        page.append(el('div', { className: 'card' },
          el('h2', { className: 'card-title' }, '📘 手引き'),
          el('div', { className: 'card-body' },
            ...std.guidance.map(g => el('div', { className: 'guidance-block' },
              el('div', { className: 'label' }, '📘 ' + (g.title || '手引き ' + g.id)),
              el('p', { style: 'margin-top:6px;font-size:14px' }, this.renderText(g.text))
            ))
          )
        ));
      }

      if (std.examTips && std.examTips.length) {
        page.append(el('div', { className: 'card' },
          el('h2', { className: 'card-title' }, '🎯 試験対策ポイント'),
          el('div', { className: 'card-body' },
            ...std.examTips.map(t => el('div', { className: 'exam-tip' },
              el('span', { className: 'tip-icon' }, '⭐'),
              el('span', { className: 'tip-text' }, this.renderText(t))
            ))
          )
        ));
      }

      if (std.relatedStandards && std.relatedStandards.length) {
        const rel = std.relatedStandards.map(rid => GRI_DATA.standards.find(s => s.id === rid)).filter(Boolean);
        if (rel.length) {
          page.append(el('div', { className: 'card' },
            el('h2', { className: 'card-title' }, '🔗 関連スタンダード'),
            el('div', { className: 'standard-list' },
              ...rel.map(r => el('a', { className: 'standard-item', href: '#/standard/' + r.id },
                el('span', { className: 'standard-code' }, r.code),
                el('span', { className: 'standard-name' }, r.name)
              ))
            )
          ));
        }
      }

      const nav = el('div', { style: 'display:flex;justify-content:space-between;margin-top:24px;padding-top:24px;border-top:1px solid var(--border-color)' });
      const allStds = GRI_DATA.standards;
      const idx = allStds.indexOf(std);
      if (idx > 0) {
        const prev = allStds[idx - 1];
        nav.append(el('a', { className: 'standard-item', href: '#/standard/' + prev.id, style: 'flex:1;margin-right:8px' },
          el('span', { style: 'font-size:12px;color:var(--text-tertiary)' }, '← 前へ'),
          el('span', { className: 'standard-code' }, prev.code),
          el('span', { className: 'standard-name' }, prev.name)
        ));
      }
      if (idx < allStds.length - 1) {
        const next = allStds[idx + 1];
        nav.append(el('a', { className: 'standard-item', href: '#/standard/' + next.id, style: 'flex:1;margin-left:8px;justify-content:flex-end' },
          el('span', { style: 'font-size:12px;color:var(--text-tertiary);text-align:right' }, '次へ →'),
          el('span', { className: 'standard-code' }, next.code),
          el('span', { className: 'standard-name' }, next.name)
        ));
      }
      page.append(nav);

      $content.append(page);
      this.bindGlossaryTerms();
    },

    category(cat) {
      const catInfo = GRI_DATA.categories[cat];
      if (!catInfo) return Pages.notFound();

      const standards = GRI_DATA.standards.filter(s => s.category === cat);

      $content.innerHTML = '';
      $content.classList.add('wide');

      const page = el('div');
      page.append(el('div', { className: 'page-header' },
        el('div', { className: 'page-breadcrumb' },
          el('a', { href: '#/' }, 'ホーム'),
          el('span', { className: 'sep' }, ' / '),
          el('span', {}, catInfo.name)
        ),
        el('h1', { className: 'page-title' }, catInfo.icon + ' ' + catInfo.name + ' スタンダード'),
        el('p', { className: 'page-subtitle' }, catInfo.name + 'に関するGRIスタンダードの一覧です。')
      ));

      page.append(el('div', { className: 'standard-list' },
        ...standards.map(s => el('a', { className: 'standard-item', href: '#/standard/' + s.id },
          el('span', { className: 'standard-code' }, s.code),
          el('span', { className: 'standard-name' }, s.name),
          el('span', { className: 'standard-cat' }, s.summary.slice(0, 60) + '...')
        ))
      ));

      $content.append(page);
    },

    glossary() {
      $content.innerHTML = '';
      $content.classList.add('wide');

      const page = el('div');

      page.append(el('div', { className: 'page-header' },
        el('h1', { className: 'page-title' }, '📖 用語集'),
        el('p', { className: 'page-subtitle' }, 'GRIスタンダードで使用される定義済み用語を検索・参照できます。用語をクリックすると詳細が表示されます。')
      ));

      const searchBox = el('div', { className: 'header-search', style: 'max-width:100%;margin-bottom:20px' });
      const searchInput = el('input', { type: 'text', placeholder: '用語を検索...', id: 'glossarySearch', autocomplete: 'off' });
      searchBox.append(searchInput);
      page.append(searchBox);

      const index = el('div', { className: 'glossary-index' });
      const letters = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン'.split('');
      letters.forEach(ch => {
        const a = el('a', { href: '#', dataset: { letter: ch } }, ch);
        a.addEventListener('click', e => {
          e.preventDefault();
          const target = $('[data-term-start="' + ch + '"]');
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
        index.append(a);
      });
      page.append(index);

      const list = el('div', { id: 'glossaryList' });
      page.append(list);

      const renderGlossary = (filter = '') => {
        list.innerHTML = '';
        const terms = GRI_GLOSSARY.filter(t =>
          !filter || t.term.includes(filter) || t.termEn.toLowerCase().includes(filter.toLowerCase())
        );
        if (!terms.length) {
          list.append(el('p', { style: 'text-align:center;padding:40px;color:var(--text-tertiary)' }, '該当する用語が見つかりませんでした。'));
          return;
        }
        terms.forEach(t => {
          const firstChar = t.term.charAt(0);
          const item = el('div', { className: 'glossary-item', dataset: { termStart: firstChar } },
            el('div', { className: 'glossary-word', dataset: { term: t.term } }, t.term + ' (' + t.termEn + ')'),
            el('div', { className: 'glossary-def' }, t.definition),
            t.appearsIn && t.appearsIn.length ? el('div', { className: 'glossary-ref' },
              '関連スタンダード: ' + t.appearsIn.map(id => {
                const s = GRI_DATA.standards.find(st => st.id === id);
                return s ? s.code : id;
              }).join(', ')
            ) : null
          );
          item.addEventListener('click', () => showGlossaryModal(t.term));
          list.append(item);
        });
      };

      renderGlossary();
      searchInput.addEventListener('input', () => renderGlossary(searchInput.value));

      $content.append(page);
    },

    keyPoints() {
      $content.innerHTML = '';
      $content.classList.remove('wide');

      const page = el('div');
      page.append(el('div', { className: 'page-header' },
        el('h1', { className: 'page-title' }, '⭐ 重要ポイントまとめ'),
        el('p', { className: 'page-subtitle' }, '各スタンダードの「ここが試験に出る！」というポイントを抽出しました。')
      ));

      const allTips = GRI_DATA.standards.map(s => ({
        code: s.code, name: s.name, id: s.id, tips: s.examTips || []
      })).filter(s => s.tips.length);

      allTips.forEach(s => {
        page.append(el('div', { className: 'card' },
          el('h2', { className: 'card-title' },
            el('a', { href: '#/standard/' + s.id, style: 'color:var(--accent);text-decoration:none' }, s.code + ': ' + s.name)
          ),
          el('div', { className: 'card-body' },
            ...s.tips.map(t => el('div', { className: 'exam-tip', style: 'margin:8px 0' },
              el('span', { className: 'tip-icon' }, '⭐'),
              el('span', { className: 'tip-text' }, this.renderText(t))
            ))
          )
        ));
      });

      $content.append(page);
      this.bindGlossaryTerms();
    },

    quiz() {
      $content.innerHTML = '';
      $content.classList.add('wide');

      const page = el('div');
      page.append(el('div', { className: 'page-header' },
        el('h1', { className: 'page-title' }, '📝 練習問題'),
        el('p', { className: 'page-subtitle' }, 'GRIスタンダードに関する理解度を確認しましょう。各問題の解答後に解説が表示されます。')
      ));

      const filterBar = el('div', { className: 'category-filter' });
      const filters = [
        { label: 'すべて', value: 'all' },
        { label: 'GRI 1', value: 'gri-1' },
        { label: 'GRI 2', value: 'gri-2' },
        { label: 'GRI 3', value: 'gri-3' },
        { label: '環境', value: 'environment' },
        { label: '経済', value: 'economic' },
        { label: '社会', value: 'social' },
      ];
      let activeFilter = 'all';

      filters.forEach(f => {
        const btn = el('button', { className: 'filter-btn' + (f.value === activeFilter ? ' active' : ''), dataset: { filter: f.value } }, f.label);
        btn.addEventListener('click', () => {
          $$('.filter-btn', filterBar).forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          activeFilter = f.value;
          renderQuiz();
        });
        filterBar.append(btn);
      });
      page.append(filterBar);

      const quizContainer = el('div', { className: 'quiz-container', id: 'quizContainer' });
      page.append(quizContainer);

      const submitBtn = el('button', { className: 'filter-btn active', style: 'padding:10px 32px;font-size:15px;margin-top:16px;display:none', id: 'quizSubmitBtn' }, '採点する');
      page.append(submitBtn);

      const resetBtn = el('button', { className: 'filter-btn', style: 'padding:10px 24px;font-size:15px;margin-top:16px;margin-left:8px' }, 'リセット');
      resetBtn.addEventListener('click', () => {
        const quizData = getFilteredQuestions();
        quizData.forEach(q => { delete q._answered; delete q._selected; });
        renderQuiz();
      });
      page.append(resetBtn);

      const getFilteredQuestions = () => {
        let qs = [...GRI_QUIZ];
        if (activeFilter === 'all') return qs;
        if (['environment', 'economic', 'social'].includes(activeFilter)) {
          return qs.filter(q => {
            const s = GRI_DATA.standards.find(st => st.id === q.standard);
            return s && s.category === activeFilter;
          });
        }
        return qs.filter(q => q.standard === activeFilter);
      };

      const renderQuiz = () => {
        quizContainer.innerHTML = '';
        submitBtn.style.display = 'none';
        const qs = getFilteredQuestions();
        if (!qs.length) {
          quizContainer.append(el('p', { style: 'text-align:center;padding:40px;color:var(--text-tertiary)' }, '該当する問題がありません。'));
          return;
        }
        submitBtn.style.display = 'inline-block';
        submitBtn.onclick = () => gradeQuiz(qs);

        qs.forEach((q, i) => {
          const block = el('div', { className: 'quiz-question', dataset: { qid: q.id } });
          block.append(el('div', { className: 'quiz-q-text' }, (i + 1) + '. ' + q.question));

          if (q.type === 'true-false') {
            const opts = el('div', { className: 'quiz-options' });
            ['正しい', '誤っている'].forEach((label, oi) => {
              const opt = el('label', { className: 'quiz-option', dataset: { idx: oi } },
                el('input', { type: 'radio', name: 'q_' + q.id, value: oi }),
                el('span', {}, label)
              );
              opt.addEventListener('click', () => selectOption(q.id, oi, qs));
              opts.append(opt);
            });
            block.append(opts);
          } else if (q.type === 'multiple-choice') {
            const opts = el('div', { className: 'quiz-options' });
            (q.options || []).forEach((label, oi) => {
              const opt = el('label', { className: 'quiz-option', dataset: { idx: oi } },
                el('input', { type: 'radio', name: 'q_' + q.id, value: oi }),
                el('span', {}, label)
              );
              opt.addEventListener('click', () => selectOption(q.id, oi, qs));
              opts.append(opt);
            });
            block.append(opts);
          } else if (q.type === 'fill-blank') {
            const input = el('input', {
              type: 'text',
              placeholder: '答えを入力...',
              style: 'width:100%;padding:10px 14px;border:1px solid var(--border-color);border-radius:var(--radius-sm);background:var(--bg-tertiary);color:var(--text-primary);font-size:14px;font-family:var(--font-sans)',
              dataset: { qid: q.id }
            });
            input.addEventListener('input', () => {
              q._answered = true;
              q._selected = input.value.trim();
            });
            block.append(input);
          }

          const expl = el('div', { className: 'quiz-explain', id: 'explain_' + q.id });
          block.append(expl);
          quizContainer.append(block);
        });
      };

      const selectOption = (qId, idx, qs) => {
        const q = qs.find(x => x.id === qId);
        if (!q || q._answered) return;
        q._selected = idx;
        q._answered = true;
        const block = $('[data-qid="' + qId + '"]');
        if (!block) return;
        $$('.quiz-option', block).forEach(o => {
          const oi = parseInt(o.dataset.idx);
          o.classList.toggle('selected', oi === idx);
        });
        Progress.saveQuizResult(qId, idx === q.correctAnswer);
      };

      const gradeQuiz = (qs) => {
        let correct = 0;
        qs.forEach(q => {
          const block = $('[data-qid="' + q.id + '"]');
          if (!block) return;
          const expl = $('#explain_' + q.id);
          if (!expl) return;

          let isCorrect = false;
          if (q.type === 'fill-blank') {
            const input = $('input[type="text"]', block);
            const answer = input ? input.value.trim() : '';
            isCorrect = answer.toLowerCase() === (q.correctAnswer || '').toLowerCase();
            q._selected = answer;
          } else {
            isCorrect = q._selected === q.correctAnswer;
          }

          if (isCorrect) correct++;
          block.classList.add(isCorrect ? 'correct' : 'incorrect');
          block.classList.remove(isCorrect ? 'incorrect' : 'correct');

          if (q.type !== 'fill-blank') {
            $$('.quiz-option', block).forEach(o => {
              const oi = parseInt(o.dataset.idx);
              o.classList.add(oi === q.correctAnswer ? 'correct' : '');
              if (oi === q._selected && oi !== q.correctAnswer) o.classList.add('incorrect');
            });
          }

          expl.innerHTML = '<strong>' + (isCorrect ? '✅ 正解!' : '❌ 不正解') + '</strong><br>' + q.explanation;
          expl.classList.add('show');
          Progress.saveQuizResult(q.id, isCorrect);
        });

        if (!qs.length) return;

        const resultBlock = el('div', { className: 'quiz-result' });
        const pct = Math.round((correct / qs.length) * 100);
        resultBlock.innerHTML = '<div class="score">' + correct + '/' + qs.length + '</div><div class="score-label">正解 (' + pct + '%)</div>';
        submitBtn.style.display = 'none';

        const existing = $('.quiz-result');
        if (existing) existing.remove();
        quizContainer.prepend(resultBlock);
        this.updateSidebarProgress();
      };

      renderQuiz();
      $content.append(page);
    },

    comparison() {
      $content.innerHTML = '';
      $content.classList.add('wide');

      const page = el('div');
      page.append(el('div', { className: 'page-header' },
        el('h1', { className: 'page-title' }, '📊 スタンダード比較表'),
        el('p', { className: 'page-subtitle' }, '共通スタンダード間の違いや、類似した項目別スタンダードの比較。')
      ));

      const comparisons = [
        {
          title: '共通スタンダード比較（GRI 1, GRI 2, GRI 3）',
          headers: ['項目', 'GRI 1: 基礎', 'GRI 2: 一般開示事項', 'GRI 3: マテリアルな項目'],
          rows: [
            ['目的', '報告原則とマテリアルな項目の特定方法を定義', '報告組織のプロフィールと報告慣行を開示', 'マテリアルな項目の決定と管理アプローチの開示'],
            ['主要な開示事項', '9つの要求事項（報告原則）', '2-1〜2-30（組織、活動、ガバナンス等）', '3-1〜3-3（マテリアルな項目の決定、管理等）'],
            ['対象', '全セクターの報告組織', '全セクターの報告組織', '全セクターの報告組織'],
            ['位置づけ', '全てのGRIスタンダードの基礎', '報告組織の基本情報をカバー', 'マテリアリティプロセスを規定'],
            ['試験重要度', '★★★★★', '★★★★', '★★★★★']
          ]
        },
        {
          title: '生物多様性関連スタンダード比較（GRI 101 vs GRI 304）',
          headers: ['項目', 'GRI 101: 生物多様性（新）', 'GRI 304: 生物多様性（旧）'],
          rows: [
            ['発効日', '2024年1月1日', '2021年（旧版）'],
            ['主な開示事項', '101-1〜101-7（生物多様性へのインパクト管理）', '304-1〜304-4（保護地域、影響等）'],
            ['スコープ', '生物多様性への依存とインパクトを包括的に扱う', '保護地域と生息地への直接影響を中心'],
            ['バリューチェーン', 'バリューチェーン全体を対象', '主に報告組織の敷地内'],
            ['試験の注意', '新スタンダード。旧版との違いに注意', '移行期間中は旧版も有効']
          ]
        },
        {
          title: 'エネルギー関連スタンダード比較（GRI 103 vs GRI 302）',
          headers: ['項目', 'GRI 103: エネルギー（新）', 'GRI 302: エネルギー（旧）'],
          rows: [
            ['発効日', '2024年1月1日', '2021年（旧版）'],
            ['主な開示事項', '103-1〜103-6（エネルギー消費と管理）', '302-1〜302-7（組織内のエネルギー消費）'],
            ['スコープ', '再生可能エネルギー、エネルギー集約度を含む', '組織内のエネルギー消費に焦点'],
            ['バリューチェーン', 'バリューチェーン全体のエネルギー消費', '主に組織内'],
            ['試験の注意', '新スタンダード。GRI 302からの変更点を理解', '2024年以降はGRI 103に置き換え']]
        },
        {
          title: '人権関連スタンダード比較',
          headers: ['項目', 'GRI 408（児童労働）', 'GRI 409（強制労働）', 'GRI 406（非差別）'],
          rows: [
            ['焦点', '18歳未満の児童労働の禁止', '強制・強制労働の禁止', '差別的な慣行の禁止'],
            ['報告の要点', '児童労働のリスクと防止策', '強制労働のリスクと是正措置', '差別事案と対応策'],
            ['関連国際基準', 'ILO第138号、第182号', 'ILO第29号、第105号', 'ILO第111号、国連人権宣言'],
            ['実務上の注意', '年齢確認プロセスの開示', '労働契約の自由意思の確認', '均等な機会の提供状況'],
            ['サプライチェーン', 'サプライヤーにも適用', 'サプライヤーにも適用', 'サプライヤーにも適用']
          ]
        }
      ];

      comparisons.forEach(c => {
        const card = el('div', { className: 'card' });
        card.append(el('h2', { className: 'card-title' }, c.title));

        const table = el('table', { className: 'comparison-table' });
        const thead = el('tr');
        c.headers.forEach(h => thead.append(el('th', {}, h)));
        table.append(thead);

        c.rows.forEach((row, ri) => {
          const tr = el('tr');
          row.forEach((cell, ci) => {
            const td = el(ci === 0 ? 'td' : 'td', {}, cell);
            if (ri === 0) td.style.fontWeight = '500';
            tr.append(td);
          });
          table.append(tr);
        });

        card.append(table);
        page.append(card);
      });

      $content.append(page);
    },

    notFound() {
      $content.innerHTML = '';
      $content.classList.add('wide');
      $content.append(el('div', { style: 'text-align:center;padding:80px 20px' },
        el('h1', { style: 'font-size:48px;margin-bottom:16px' }, '404'),
        el('p', { style: 'color:var(--text-secondary);font-size:18px' }, 'お探しのページが見つかりませんでした。'),
        el('a', { className: 'filter-btn active', style: 'display:inline-block;margin-top:20px;padding:10px 24px;text-decoration:none', href: '#/' }, 'ホームに戻る')
      ));
    },

    renderText(text) {
      if (!text) return '';
      if (text.includes('glossary-term')) return text;

      const sorted = [...GRI_GLOSSARY].sort((a, b) => b.term.length - a.term.length);
      const pattern = sorted.map(t => t.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
      const re = new RegExp('(' + pattern + ')', 'g');

      return text.replace(re, function (match) {
        return '<span class="glossary-term" data-term="' + match + '">' + match + '</span>';
      });
    },

    bindGlossaryTerms() {
      $$('.glossary-term').forEach(el => {
        el.addEventListener('click', e => {
          e.stopPropagation();
          const term = el.dataset.term;
          if (term) showGlossaryModal(term);
        });
        el.style.cursor = 'pointer';
      });
    },

    updateSidebarProgress() {
      const pct = Progress.getPercent();
      $('#sidebarProgressFill').style.width = pct + '%';
      $('#sidebarProgressText').textContent = pct + '%';
    }
  };

  function showGlossaryModal(term) {
    const entry = GRI_GLOSSARY.find(t => t.term === term);
    if (!entry) return;

    $modalBody.innerHTML = '';
    $modalBody.append(
      el('div', { className: 'modal-term' }, entry.term),
      el('div', { className: 'modal-term', style: 'font-size:16px;color:var(--text-tertiary);font-weight:400;margin-bottom:16px' }, entry.termEn),
      el('div', { className: 'modal-def' }, entry.definition),
      entry.appearsIn && entry.appearsIn.length ? el('div', { className: 'modal-ref' },
        '参照スタンダード: ' + entry.appearsIn.map(id => {
          const s = GRI_DATA.standards.find(st => st.id === id);
          return s ? s.code + ' ' + s.name : id;
        }).join('、')
      ) : null
    );
    $modal.classList.add('active');
  }

  function toggleSearchResults(show) {
    $searchResults.classList.toggle('active', show);
  }

  function performSearch(query) {
    if (!query.trim()) { toggleSearchResults(false); return; }
    const q = query.toLowerCase();
    const results = [];

    GRI_DATA.standards.forEach(s => {
      if (s.code.toLowerCase().includes(q) || s.name.includes(q) || s.summary.toLowerCase().includes(q)) {
        results.push({ type: 'standard', id: s.id, title: s.code + ': ' + s.name, desc: s.summary.slice(0, 80) });
      }
    });

    GRI_GLOSSARY.forEach(t => {
      if (t.term.includes(q) || t.termEn.toLowerCase().includes(q) || t.definition.includes(q)) {
        results.push({ type: 'glossary', id: t.term, title: t.term + ' (' + t.termEn + ')', desc: t.definition.slice(0, 80) });
      }
    });

    $searchResults.innerHTML = '';
    if (!results.length) {
      $searchResults.innerHTML = '<div class="search-result-item" style="color:var(--text-tertiary)">検索結果が見つかりませんでした。</div>';
      toggleSearchResults(true);
      return;
    }

    results.slice(0, 15).forEach(r => {
      const item = el('div', { className: 'search-result-item' },
        el('div', { className: 'search-result-title' }, r.title),
        el('div', { className: 'search-result-desc' }, r.desc)
      );
      item.addEventListener('click', () => {
        toggleSearchResults(false);
        $searchInput.value = '';
        if (r.type === 'standard') Router.navigate('standard/' + r.id);
        else if (r.type === 'glossary') Router.navigate('glossary');
      });
      $searchResults.append(item);
    });
    toggleSearchResults(true);
  }

  function init() {
    const savedTheme = localStorage.getItem('gri_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);

    $('#themeToggle').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('gri_theme', next);
    });

    $('#sidebarToggle').addEventListener('click', () => {
      $sidebar.classList.toggle('open');
    });

    $sidebar.addEventListener('click', () => {
      if (window.innerWidth <= 1024) $sidebar.classList.remove('open');
    });

    $('#glossaryModalClose').addEventListener('click', () => $modal.classList.remove('active'));
    $modal.addEventListener('click', e => { if (e.target === $modal) $modal.classList.remove('active'); });

    $searchInput.addEventListener('input', () => performSearch($searchInput.value));
    $searchInput.addEventListener('blur', () => setTimeout(() => toggleSearchResults(false), 200));
    $searchInput.addEventListener('focus', () => {
      if ($searchInput.value.trim()) performSearch($searchInput.value);
    });

    document.addEventListener('keydown', e => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        e.preventDefault();
        $searchInput.focus();
      }
      if (e.key === 'Escape') {
        $modal.classList.remove('active');
        toggleSearchResults(false);
      }
    });

    Router.init();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
