(() => {
  const categories = ['自己分析', '企業分析', '選考対策'];
  const laterCategories = ['ガクチカ', '自分史', '業界理解'];
  const laterPriority = ['自分史', 'ガクチカ', '業界理解'];
  const registerUrl = 'https://me-mories.jp/';
  const japanMonth = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tokyo', month: 'numeric' });
  const advice = {
    自己分析: {
      title: 'まずは「自己分析」から始めよう！',
      checklistTitle: '自己分析で整理したいこと',
      items: [
        '過去の経験やエピソードを多角的に振り返る',
        '自分の強みや、本当にやりたいことを整理する',
        '他者との対話で新しい視点を得る',
      ],
      benefitTitle: 'TKFで自己分析を深めよう',
      benefitDescription: '複数のメンターとの1対1面談がし放題。先輩だけでなく、他の29卒とも交流できます。',
    },
    企業分析: {
      title: 'まずは「企業分析」から始めよう！',
      checklistTitle: '企業分析で整理したいこと',
      items: [
        '業界・企業を比較し、それぞれの特徴や違いを整理する',
        '「なぜ同業他社ではなく、この企業なのか」を言語化する',
        '周囲の人との対話で、情報の分析や言語化を深める',
      ],
      benefitTitle: 'TKFで企業分析を深めよう',
      benefitDescription: '志望業界の内定者メンターとの面談で、内定者の声を通じて企業理解を深められます。合同説明会や個社イベントも活用しましょう。',
    },
    選考対策: {
      title: 'まずは「選考対策」から始めよう！',
      checklistTitle: '選考対策で取り組みたいこと',
      items: [
        'ES・Webテスト・GD・面接など、各選考に向けた準備を進める',
        '選考後にできたこと・できなかったことを振り返り、次に活かす',
        '他の人からフィードバックをもらいながら改善する',
      ],
      benefitTitle: 'TKFで選考対策を進めよう',
      benefitDescription: 'メンターとの1対1面談で、ES添削や面接練習ができます。GD練習や選考対策イベントを活用して、実践経験を積みましょう。',
    },
    perfect: {
      title: 'あなたの就活準備は「満点」です！',
      checklistTitle: 'これからも続けたいこと',
      items: [
        '自己分析・企業分析・選考対策をバランスよく継続する',
        '周囲からのフィードバックを取り入れる',
        '自分の考えや選考対策をさらにブラッシュアップする',
      ],
      benefitTitle: 'TKFで就活をさらに前へ進めよう',
      benefitDescription: '複数のメンターとの面談で、さまざまな視点やアドバイスを得られます。他の就活生や内定者との交流で、新しい情報や考え方を吸収しましょう。',
    },
  };

  const laterAdvice = {
    ガクチカ: {
      title: 'あなたが今やるべきことは...「これまで力を入れて取り組んだ経験を振り返り、整理してみること」です！',
      checklistTitle: '自分が力を入れた経験を振り返ることはなぜ重要？',
      items: [
        '就活では、皆さんがどのような考えを持ち、どのように行動してきたのかを企業に伝えることが重要です。',
        'そのためには、単に取り組んだことだけでなく、「なぜ取り組んだのか」「どのような課題に対して工夫したのか」「何を学んだのか」を整理する必要があります。',
        'これまでの経験を深く振り返ることで、自分ならではの強みや考え方を企業に伝えられるようになります！',
      ],
      benefitTitle: 'TKFでは「メンターと1対1でのガクチカ作成」というサービスがあり、下記が可能となります！',
      benefitItems: [
        'メンターと共にこれまで力を入れて取り組んだ経験を振り返り、当時の考えや行動を言語化する',
        '経験の深掘りを通じて、自分ならではの強みや工夫、学びを整理する',
        '整理した内容をもとに、企業に自分の魅力が伝わるガクチカを作成する',
      ],
    },
    自分史: {
      title: 'あなたが今やるべきことは...「自分の人生を詳細まで振り返ってみること」です！',
      checklistTitle: '自分の人生を詳細まで振り返ってみることはなぜ重要？',
      items: [
        '就活では皆さんと企業とマッチングが重要です',
        '皆さんの「成し遂げたいこと」「強み弱み」「モチベーションの源泉」等を企業に正確に伝えることでそれが可能となります',
        'そのためには人生を網羅的に振り返り，自分という人間を今よりも深く理解する必要があるのです',
      ],
      benefitTitle: 'TKFでは「メンターと1対1での自分史作成」というサービスがあり，下記が可能となります！',
      benefitItems: [
        'メンターと共に幼少期から現在までの出来事やその時々の考えを言語化する',
        '言語化を元に成し遂げたいこと，自分の強みなど，就活を進める上で必要不可欠な要素を整理する',
      ],
    },
    業界理解: {
      title: 'あなたが今やるべきことは…「さまざまな業界について調べてみること」です！',
      checklistTitle: 'さまざまな業界について調べることはなぜ重要？',
      items: [
        '就職活動では、自分に合った企業を見つけるために、まずは世の中にどのような業界があるのかを知ることが大切です。',
        '特定の業界だけに目を向けるのではなく、幅広い業界について知ることで、これまで知らなかった選択肢や、自分の興味・価値観に合う業界を発見できる可能性があります！',
      ],
      benefitTitle: 'TKFでは、メンターとの面談を通じて業界理解を深めることができます！',
      benefitItems: [
        '自分の興味・関心や大切にしたい価値観と照らし合わせながら、業界選びの方向性を整理する',
        '気になる業界について、さらに詳しく調べるためのきっかけを得る',
      ],
    },
    perfect: {
      title: 'あなたの就活準備は…「満点」です！🎉',
      checklistTitle: 'ガクチカ・自分史・業界理解の3つをバランスよく進められています！',
      description: 'これまでの取り組みを大切にしながら、今後は自分の経験や価値観への理解をさらに深めたり、幅広い業界に目を向けたりして、就活の選択肢を広げていきましょう！',
      benefitTitle: 'TKFを使って、さらに就活を前に進めよう！',
      benefitItems: [
        '複数のメンターと面談して、自分では気づかなかった強みや新たな視点を発見しよう！',
        '他の就活生や内定者との交流を通して、さまざまな業界の情報や考え方を吸収しよう！',
      ],
    },
  };

  const japanYear = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tokyo', year: 'numeric' });

  function getGraduationYear(date = new Date()) {
    return Math.max(2028, Number(japanYear.format(date)) + (Number(japanMonth.format(date)) >= 4 ? 2 : 1));
  }

  function shuffle(items, random = Math.random) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function selectQuestions(allQuestions, random = Math.random, quizCategories = categories) {
    const selected = quizCategories.flatMap(category => {
      const pool = allQuestions.filter(question => question.category === category);
      if (pool.length < 3 || pool.some(question => !question.question ||
        !Array.isArray(question.choices) || question.choices.length !== 4)) {
        throw new Error('質問データを確認してください。');
      }
      return shuffle(pool, random).slice(0, 3);
    });
    return shuffle(selected, random);
  }

  function createSession(allQuestions, random = Math.random, quizCategories = categories) {
    const questions = selectQuestions(allQuestions, random, quizCategories);
    return { questions, current: 0, answers: Array(questions.length).fill(null) };
  }

  function calculateResult(questions, answers, quizCategories = categories) {
    if (questions.length !== 9 || answers.length !== 9 ||
      Array.from(answers).some(answer => !Number.isInteger(answer) || answer < 0 || answer > 3) ||
      quizCategories.some(category => questions.filter(question => question.category === category).length !== 3)) {
      throw new Error('9問すべてへの回答が必要です。');
    }
    const scores = Object.fromEntries(quizCategories.map(category => [category, 0]));
    answers.forEach((answer, index) => {
      const { category } = questions[index];
      scores[category] += category === '業界理解' ? 4 - answer : answer + 1;
    });
    const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0);
    const lowestScore = Math.min(...Object.values(scores));
    return {
      scores, totalScore,
      perfect: totalScore === 36,
      lowestCategories: quizCategories.filter(category => scores[category] === lowestScore),
    };
  }

  function getRecommendedCategory(result, date = new Date()) {
    if (result.perfect) return null;
    const lowest = result.lowestCategories;
    if (lowest.length === 1) return lowest[0];
    const laterCategory = laterPriority.find(category => lowest.includes(category));
    if (laterCategory) return laterCategory;
    if (!lowest.includes('選考対策')) return '自己分析';
    if (!lowest.includes('自己分析')) return '選考対策';
    const month = Number(japanMonth.format(date));
    return month >= 10 || month <= 3 ? '選考対策' : '自己分析';
  }

  function getAdvice(result, date = new Date()) {
    const messages = Object.hasOwn(result.scores, '自分史') ? laterAdvice : advice;
    return [result.perfect ? messages.perfect : messages[getRecommendedCategory(result, date)]];
  }

  let instanceCount = 0;
  function init(root) {
    const allQuestions = JSON.parse(root.dataset.questions || '[]');
    const laterQuestions = JSON.parse(root.dataset.laterQuestions || '[]');
    selectQuestions(allQuestions);
    selectQuestions(laterQuestions, Math.random, laterCategories);
    let quizCategories = categories;
    let session = null;
    let advanceTimer = null;
    const instance = 'jhc-' + (++instanceCount);
    root.innerHTML = [
      '<section class="jhc-card jhc-start" aria-labelledby="' + instance + '-start">',
        '<p class="jhc-wordmark"><strong>TKF</strong> school</p>',
        '<div class="jhc-hero"><div><h2 id="' + instance + '-start" class="jhc-start-title" tabindex="-1">就活の<br>現在地診断</h2>',
        '<p class="jhc-meta">全9問 · 約3分</p></div><img class="jhc-notebook" alt="" width="220" height="220"></div>',
        '<div class="jhc-graduation" role="group" aria-labelledby="' + instance + '-graduation">',
        '<p id="' + instance + '-graduation">卒業予定年を選んで診断を始める</p>',
        '<button class="jhc-start-button jhc-primary" type="button" value="current"></button>',
        '<button class="jhc-start-button jhc-primary" type="button" value="future"></button></div>',
      '</section>',
      '<section class="jhc-card jhc-question" aria-labelledby="' + instance + '-question" hidden>',
        '<div class="jhc-progress-row"><p class="jhc-progress"></p><p class="jhc-progress-count"></p></div>',
        '<div class="jhc-progress-bar" role="progressbar" aria-label="回答の進捗" aria-valuemin="0" aria-valuemax="9" aria-valuenow="0"><span class="jhc-progress-fill"></span></div>',
        '<p class="jhc-category"></p><h2 id="' + instance + '-question" class="jhc-title" tabindex="-1"></h2>',
        '<div class="jhc-options" role="group" aria-labelledby="' + instance + '-question"></div>',
        '<div class="jhc-actions"><button type="button" class="jhc-back jhc-secondary">戻る</button></div>',
      '</section>',
      '<section class="jhc-card jhc-result" aria-labelledby="' + instance + '-result" hidden>',
        '<h2 id="' + instance + '-result" class="jhc-result-title" tabindex="-1">診断結果</h2>',
        '<p class="jhc-score"></p><div class="jhc-category-scores"></div>',
        '<div class="jhc-result-advice"></div>',
        '<a class="jhc-register jhc-primary jhc-guidance-register">TKFに登録する <span aria-hidden="true">→</span><span class="jhc-sr-only">（新しいタブで開きます）</span></a>',
        '<button type="button" class="jhc-retry">もう一度診断する</button>',
      '</section>',
      '<p class="jhc-status jhc-sr-only" role="status" aria-live="polite" aria-atomic="true"></p>',
    ].join('');
    const find = selector => root.querySelector(selector);
    const illustration = find('.jhc-notebook');
    if (root.dataset.illustration) illustration.src = root.dataset.illustration;
    else illustration.hidden = true;
    const register = find('.jhc-register');
    register.href = registerUrl;
    register.target = '_blank';
    register.rel = 'noopener noreferrer';
    const status = find('.jhc-status');
    const currentButton = find('.jhc-start-button[value="current"]');
    const futureButton = find('.jhc-start-button[value="future"]');

    function updateGraduationOptions() {
      const year = getGraduationYear();
      currentButton.textContent = (year % 100) + '卒';
      futureButton.textContent = ((year + 1) % 100) + '卒以降';
    }

    function showScreen(name, focusHeading = true) {
      ['start', 'question', 'result'].forEach(screen => {
        find('.jhc-' + screen).hidden = screen !== name;
      });
      if (focusHeading) {
        const heading = find('.jhc-' + name + ' h2');
        heading.focus({ preventScroll: true });
        root.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    }

    function updateAnswer() {
      const answer = session.answers[session.current];
      find('.jhc-options').querySelectorAll('button').forEach((button, index) => {
        const selected = answer === index;
        button.setAttribute('aria-pressed', String(selected));
        button.classList.toggle('selected', selected);
      });
      const completed = session.answers.filter(value => value !== null).length;
      find('.jhc-progress-count').textContent = completed + ' / 9 回答済み';
      find('.jhc-progress-bar').setAttribute('aria-valuenow', String(completed));
      find('.jhc-progress-bar').setAttribute('aria-valuetext', '9問中' + completed + '問回答済み');
      find('.jhc-progress-fill').style.width = completed / 9 * 100 + '%';
    }

    function renderQuestion() {
      const question = session.questions[session.current];
      find('.jhc-progress').textContent = (session.current + 1) + '問目 / 9問';
      find('.jhc-category').textContent = question.category;
      find('.jhc-title').textContent = question.question;
      const options = find('.jhc-options');
      options.replaceChildren();
      question.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'jhc-option';
        const number = document.createElement('span');
        number.className = 'jhc-option-number';
        number.setAttribute('aria-hidden', 'true');
        number.textContent = String(index + 1);
        const label = document.createElement('span');
        label.className = 'jhc-option-label';
        label.textContent = choice;
        button.append(number, label);
        button.addEventListener('click', () => {
          if (advanceTimer !== null) return;
          session.answers[session.current] = index;
          updateAnswer();
          status.textContent = (index + 1) + '番を選択しました。';
          advanceTimer = setTimeout(() => {
            advanceTimer = null;
            if (session.current === session.questions.length - 1) {
              renderResult();
            } else {
              session.current++;
              renderQuestion();
            }
          }, 300);
        });
        options.append(button);
      });
      find('.jhc-back').disabled = session.current === 0;
      status.textContent = '';
      updateAnswer();
      showScreen('question');
    }

    function renderResult() {
      const result = calculateResult(session.questions, session.answers, quizCategories);
      const resultDate = new Date();
      find('.jhc-score').textContent = '合計 ' + result.totalScore + ' / 36点';
      const list = find('.jhc-category-scores');
      list.replaceChildren();
      quizCategories.forEach(category => {
        const row = document.createElement('div');
        row.className = 'jhc-score-item';
        const header = document.createElement('div');
        header.className = 'jhc-score-header';
        const label = document.createElement('span');
        label.textContent = category;
        const score = document.createElement('strong');
        score.textContent = result.scores[category] + ' / 12点';
        const track = document.createElement('div');
        track.className = 'jhc-score-track';
        track.setAttribute('aria-hidden', 'true');
        const fill = document.createElement('span');
        fill.style.width = result.scores[category] / 12 * 100 + '%';
        header.append(label, score);
        track.append(fill);
        row.append(header, track);
        list.append(row);
      });
      const messages = find('.jhc-result-advice');
      // Keep the existing CTA and its link settings when moving between results.
      messages.after(register);
      messages.replaceChildren();
      getAdvice(result, resultDate).forEach(text => {
        const section = document.createElement('section');
        section.className = 'jhc-advice-card';
        section.classList.add('jhc-guidance');
        const title = document.createElement('h3');
        title.textContent = text.title;
        const checklistTitle = document.createElement('h4');
        checklistTitle.textContent = text.checklistTitle;
        const checklist = document.createElement('ul');
        checklist.className = 'jhc-guidance-checklist';
        checklist.setAttribute('role', 'list');
        (text.items || []).forEach(item => {
          const entry = document.createElement('li');
          const check = document.createElement('span');
          check.className = 'jhc-guidance-check';
          check.setAttribute('aria-hidden', 'true');
          check.textContent = '✓';
          const label = document.createElement('span');
          label.textContent = item;
          entry.append(check, label);
          checklist.append(entry);
        });
        const benefit = document.createElement('div');
        benefit.className = 'jhc-guidance-benefit';
        const benefitTitle = document.createElement('h4');
        benefitTitle.textContent = text.benefitTitle;
        benefit.append(benefitTitle);
        section.append(title, checklistTitle);
        if (text.benefitItems) {
          if (text.description) {
            const description = document.createElement('p');
            description.textContent = text.description;
            section.append(description);
          } else {
            section.append(checklist);
          }

          const benefitList = document.createElement('ul');
          text.benefitItems.forEach(item => {
            const entry = document.createElement('li');
            entry.textContent = item;
            benefitList.append(entry);
          });
          benefit.append(benefitList);
          section.append(benefit);
        } else {
          const benefitDescription = document.createElement('p');
          benefitDescription.textContent = text.benefitDescription;
          benefit.append(benefitDescription);
          section.append(checklist, benefit);
        }
        messages.append(section);
      });
      if (messages.children.length === 1) {
        messages.firstElementChild.append(register);
      }
      showScreen('result');
      status.textContent = '診断結果。合計' + result.totalScore + '点。' +
        (result.perfect ? '満点です。' : getRecommendedCategory(result, resultDate) + 'を案内します。');
    }

    [currentButton, futureButton].forEach(button => {
      button.addEventListener('click', () => {
        const later = button.value === 'future';
        quizCategories = later ? laterCategories : categories;
        session = createSession(later ? laterQuestions : allQuestions, Math.random, quizCategories);
        renderQuestion();
      });
    });
    find('.jhc-back').addEventListener('click', () => {
      if (!session || session.current === 0) return;
      clearTimeout(advanceTimer);
      advanceTimer = null;
      session.current--;
      renderQuestion();
    });
    find('.jhc-retry').addEventListener('click', () => {
      session = null;
      find('.jhc-options').replaceChildren();
      find('.jhc-category-scores').replaceChildren();
      find('.jhc-result-advice').after(register);
      find('.jhc-result-advice').replaceChildren();
      find('.jhc-score').textContent = '';
      find('.jhc-progress-fill').style.width = '0%';
      find('.jhc-progress-bar').setAttribute('aria-valuenow', '0');
      find('.jhc-progress-bar').setAttribute('aria-valuetext', '9問中0問回答済み');
      find('.jhc-progress-count').textContent = '';
      updateGraduationOptions();
      showScreen('start');
      status.textContent = '回答をリセットしました。';
    });
    updateGraduationOptions();
    showScreen('start', false);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { categories, laterCategories, getGraduationYear, advice, registerUrl, shuffle, selectQuestions, createSession, calculateResult, getRecommendedCategory, getAdvice };
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('.jhc-app').forEach(root => {
        try { init(root); }
        catch {
          root.textContent = '診断を読み込めませんでした。ページを再読み込みしてください。';
        }
      });
    });
  }
})();
