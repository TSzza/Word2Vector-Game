window.semanticGameMode = true;

var lessonLevels = [
  {
    name: "家里的小伙伴", focus: "小猫", gold: ["猫", "小狗", "狗", "主人", "宠物", "窗台", "纸箱", "猫咪", "小朋友", "邻居", "沙发", "软垫", "打盹", "玩耍"], target: ["猫", "小猫", "狗", "小狗"],
    slots: [["小猫", "小狗", "主人", "猫咪", "小朋友", "邻居", "小伙伴"], ["在", "和", "与", "正", "刚", "每天", "有时"], ["窗台", "沙发", "门口", "主人", "小狗", "软垫", "纸箱"], ["上", "里", "一起", "旁边", "之后", "面前", "底下"], ["打盹", "玩耍", "等候", "撒娇", "追球", "睡觉", "蹭蹭"]],
    phrases: {0: [["小猫", "在", "窗台", "上", "打盹"], ["小猫", "蜷在", "软垫", "上", "睡觉"], ["小猫", "一早", "跑到", "窗边", "晒太阳"]], 1: [["我家", "小猫", "最爱", "晒太阳", "啦"], ["主人家的", "小猫", "今天", "特别", "乖"]], 2: [["主人", "和", "小猫", "一起", "玩耍"], ["小朋友", "抱着", "小猫", "出门", "玩耍"], ["妈妈", "带着", "小猫", "出去", "散步"]], 3: [["主人", "抱着", "小狗", "小猫", "睡着了"]], 4: [["我家的", "小狗", "喜欢", "陪着", "小猫"]]},
    pool: ["小猫", "猫", "小狗", "狗", "主人", "邻居", "小朋友", "宠物", "窗台", "沙发", "门口", "软垫", "在", "和", "一起", "打盹", "玩耍", "追球", "睡觉", "等候"],
    seedPairs: [["猫", "宠物"], ["小猫", "宠物"], ["狗", "宠物"], ["小狗", "宠物"], ["主人", "小猫"], ["主人", "小狗"], ["小猫", "窗台"], ["小狗", "门口"], ["猫咪", "小猫"], ["小猫", "纸箱"], ["猫", "窗台"], ["小狗", "纸箱"], ["小朋友", "小猫"], ["小猫", "沙发"], ["小猫", "软垫"], ["打盹", "窗台"], ["玩耍", "小狗"], ["邻居", "小狗"]],
    hint: "把小猫放进不同生活场景，模型会从它和周围词的共现中学习。"
  },
  {
    name: "冰镇水果", focus: "冰西瓜", gold: ["西瓜", "冰茶", "热茶", "冰块", "草莓", "葡萄", "果盘", "冰箱", "夏天", "朋友", "小朋友", "切开", "清凉", "香甜", "解渴"], target: ["西瓜", "冰西瓜", "热茶", "冰茶"],
    slots: [["西瓜", "草莓", "葡萄", "水果摊", "夏天", "小朋友", "妈妈"], ["切开", "放进", "端来", "买了", "拿出", "准备", "喜欢"], ["果盘", "冰箱", "桌上", "朋友", "冰块", "午后", "野餐"], ["刚刚", "已经", "特别", "一起", "慢慢", "终于", "正在"], ["清凉", "香甜", "解渴", "好吃", "开心", "舒服", "凉快"]],
    phrases: {0: [["冰西瓜", "放进", "果盘", "特别", "清凉"], ["冰西瓜", "切开", "以后", "最好", "吃"], ["冰西瓜", "在", "夏天", "特别", "解渴"]], 1: [["这颗", "冰西瓜", "切开", "以后", "很甜"], ["香甜的", "冰西瓜", "端上", "桌子", "啦"]], 2: [["朋友", "端来", "冰西瓜", "和", "冰茶"], ["篮子里", "装着", "冰西瓜", "还有", "草莓"], ["妈妈", "把", "冰西瓜", "切成", "小块"]], 3: [["大家", "最喜欢", "吃的就是", "冰西瓜", "了"], ["小朋友", "夏天", "最爱", "冰西瓜", "呀"], ["野餐时", "大家", "吃着", "冰西瓜", "聊天"]], 4: [["夏天", "大家", "最爱吃", "就是", "冰西瓜"], ["冰箱里", "拿出来的", "那块", "是", "冰西瓜"]]},
    pool: ["冰西瓜", "西瓜", "冰茶", "热茶", "冰块", "草莓", "葡萄", "果盘", "冰箱", "夏天", "朋友", "小朋友", "放进", "切开", "端来", "特别", "清凉", "解渴", "香甜", "好吃"],
    seedPairs: [["西瓜", "果盘"], ["冰西瓜", "果盘"], ["草莓", "果盘"], ["冰茶", "夏天"], ["热茶", "冬天"], ["冰块", "冰箱"], ["小朋友", "西瓜"], ["朋友", "野餐"], ["葡萄", "果盘"], ["冰西瓜", "夏天"], ["草莓", "夏天"], ["冰茶", "冰块"], ["热茶", "果盘"], ["小朋友", "草莓"], ["朋友", "冰茶"], ["切开", "西瓜"], ["清凉", "冰西瓜"], ["香甜", "水果"], ["解渴", "冰茶"]],
    hint: "相同水果进入不同温度和场景的句子后，向量关系才有机会显现。"
  },
  {
    name: "操场时光", focus: "跑起来", gold: ["跑", "跳起来", "跳", "操场", "小朋友", "同学", "跑道", "球", "小狗", "妹妹", "哥哥", "追球", "回家", "玩耍", "跑步"], target: ["跑", "跑起来", "跳", "跳起来"],
    slots: [["小朋友", "同学", "小狗", "大家", "妹妹", "哥哥", "邻居"], ["在操场", "听见哨声", "吃完点心", "放学后", "早上", "下午", "刚才"], ["跑起来", "跳起来", "笑起来", "玩起来", "跑起来"], ["很快", "又", "一下子", "开心地", "马上", "慢慢", "轻轻"], ["一圈", "去追球", "回家", "跑步", "玩耍", "跳绳", "出发"]],
    phrases: {0: [["跑起来", "的小朋友", "满头", "都是", "汗"]], 1: [["他", "跑起来", "以后", "休息", "了"], ["小朋友", "跑起来", "就", "笑了", "呢"], ["小狗", "跑起来", "追着", "球", "跑"]], 2: [["小朋友", "在操场", "跑起来", "后", "回家"], ["妹妹", "听见哨声", "跑起来", "又", "跳"], ["同学们", "放学后", "跑起来", "绕着", "跑道"]], 3: [["同学们", "已经", "在操场", "跑起来", "一圈"], ["大家", "听见哨声", "马上", "跑起来", "了"], ["小朋友", "吃完点心", "开心地", "跑起来", "玩"]], 4: [["同学们", "放学后", "最喜欢", "一起", "跑起来"]]},
    pool: ["跑起来", "跑", "跳起来", "跳", "小朋友", "同学", "小狗", "操场", "跑道", "放学后", "早上", "听见哨声", "又", "马上", "一圈", "追球", "回家", "玩耍", "跳绳", "开心地"],
    seedPairs: [["跑", "操场"], ["跑起来", "操场"], ["跳", "操场"], ["跳起来", "操场"], ["小朋友", "跑"], ["小朋友", "跳"], ["跑道", "操场"], ["追球", "小狗"], ["同学", "操场"], ["小朋友", "跑道"], ["同学", "跑起来"], ["球", "操场"], ["妹妹", "操场"], ["哥哥", "操场"], ["追球", "跑起来"], ["回家", "放学后"], ["玩耍", "小朋友"], ["跑步", "操场"]],
    hint: "相似动作出现在相似场景中，向量差可能反映动作形式的变化。"
  },
  {
    name: "软软的毯子", focus: "更软", gold: ["软", "硬", "更硬", "毯子", "抱枕", "毛衣", "柔软", "舒服", "枕头", "围巾", "沙发", "摸起来", "暖和", "蓬松"], target: ["软", "更软", "硬", "更硬"],
    slots: [["这条毯子", "枕头", "毛衣", "围巾", "沙发", "抱枕", "毛巾"], ["摸起来", "比那条", "感觉", "今天", "抱着", "躺上去", "看起来"], ["更软", "更硬", "更暖", "舒服", "蓬松", "柔软", "暖和"], ["一些", "很多", "特别", "真的", "好像", "已经", "还要"], ["呢", "呀", "哦", "了", "一点", "许多", "不少"]],
    phrases: {0: [["更软", "的", "毯子", "摸起来", "舒服"], ["更软", "的", "抱枕", "靠着", "舒服"], ["更软", "的", "毛衣", "穿着", "暖和"]], 1: [["摸起来", "更软", "的", "毯子", "很舒服"]], 2: [["这条毯子", "摸起来", "更软", "一些", "呢"], ["毛衣穿起来", "感觉", "更软", "好多", "呀"]], 3: [["这条毯子", "摸起来", "比那条", "更软", "一些"], ["这个枕头", "抱起来", "好像", "更软", "呢"], ["新买的毛衣", "穿起来", "感觉", "更软", "一些"]], 4: [["大家", "都", "觉得", "它", "更软"]]},
    pool: ["更软", "软", "更硬", "硬", "毯子", "枕头", "毛衣", "围巾", "沙发", "抱枕", "摸起来", "舒服", "蓬松", "柔软", "暖和", "一些", "特别", "真的", "好像", "感觉"],
    seedPairs: [["软", "毯子"], ["更软", "毯子"], ["硬", "桌子"], ["更硬", "桌子"], ["枕头", "柔软"], ["毛衣", "柔软"], ["抱枕", "沙发"], ["舒服", "毯子"], ["抱枕", "舒服"], ["毛衣", "暖和"], ["毯子", "舒服"], ["硬", "毛巾"], ["围巾", "柔软"], ["沙发", "舒服"], ["摸起来", "柔软"], ["蓬松", "抱枕"]],
    hint: "把同一种触感词放进相似句子里，看看“更”的方向能否学出来。"
  },
  {
    name: "酸酸甜甜", focus: "更甜", gold: ["甜", "酸", "更酸", "草莓", "柠檬", "橘子", "果汁", "蜂蜜", "蛋糕", "葡萄", "尝起来", "香甜", "好吃", "可口"], target: ["甜", "更甜", "酸", "更酸"],
    slots: [["这颗草莓", "柠檬", "橘子", "果汁", "蛋糕", "葡萄", "橙子"], ["尝起来", "吃起来", "闻起来", "比刚才", "加了蜂蜜", "看起来", "今天"], ["更甜", "更酸", "清新", "可口", "香甜", "酸爽", "好吃"], ["一些", "很多", "一点", "特别", "真的", "好像", "已经"], ["呢", "呀", "哦", "了", "不少", "许多", "一点点"]],
    phrases: {0: [["更甜", "的", "草莓", "特别", "好吃"], ["更甜", "的", "葡萄", "吃起来", "香"], ["更甜", "的", "蛋糕", "闻起来", "真香"]], 1: [["这颗草莓", "更甜", "一点", "特别", "好吃"]], 2: [["这颗草莓", "吃起来", "更甜", "一些", "呢"], ["这杯果汁", "喝起来", "更甜", "加了", "蜂蜜"]], 3: [["这颗草莓", "尝起来", "比刚才", "更甜", "一点"], ["这杯果汁", "喝起来", "加了蜂蜜", "更甜", "了"], ["熟透的橘子", "吃起来", "好像", "更甜", "一些"]], 4: [["大家", "都", "觉得", "冰西瓜", "更甜"]]},
    pool: ["更甜", "甜", "更酸", "酸", "草莓", "柠檬", "橘子", "果汁", "蛋糕", "葡萄", "尝起来", "吃起来", "蜂蜜", "香甜", "酸爽", "好吃", "一点", "特别", "清新", "可口"],
    seedPairs: [["甜", "草莓"], ["更甜", "草莓"], ["酸", "柠檬"], ["更酸", "柠檬"], ["蜂蜜", "甜"], ["果汁", "橘子"], ["蛋糕", "香甜"], ["葡萄", "可口"], ["橘子", "酸"], ["蜂蜜", "草莓"], ["蛋糕", "甜"], ["果汁", "甜"], ["葡萄", "甜"], ["尝起来", "草莓"], ["香甜", "蛋糕"], ["好吃", "水果"], ["可口", "果汁"]],
    hint: "同一口味方向在水果和甜点语境中反复出现，关系才可能被学到。"
  }
];

var lessonState = null;
var levelSnapshot = null;
var boardState = [];
var initialBoardState = [];
var selectedEquationSlot = 0;
var selectedMapWord = null;
var levelBestScores = {};
var MIN_TRAINING_ROUNDS = 3;
var lastEquationForDrawing = null;

$(document).ready(function() {
  $("#config-text").val(JSON.stringify({hidden_size: 8, random_state: 17, learning_rate: 0.16}));
  $("#input-text").val("");
  startNewRun();
  bindLearningGame();
  window.addEventListener("resize", function() {
    drawEmbeddingMap();
    if (lastEquationForDrawing) drawEquationGeometry(lastEquationForDrawing.words, lastEquationForDrawing.similarity);
  });
});

function bindLearningGame() {
  $("#start-game").on("click", function() { $("#start-overlay").prop("hidden", true); });
  $("#restart-button").on("click", restartRun);
  $("#verify-equation").on("click", verifyEquation);
  $("#verify-level").on("click", function() {
    if (lessonState.levelSubmissions < MIN_TRAINING_ROUNDS) {
      renderLearningNote("再训练 " + (MIN_TRAINING_ROUNDS - lessonState.levelSubmissions) + " 次，就能验证关系。", latestLossText());
      return;
    }
    lessonState.stage = "validate";
    $("#skip-level").prop("hidden", false);
    lessonState.equation = [null, null, null, null];
    selectedEquationSlot = 0;
    renderLevel();
    renderEquation();
    refreshModelViews();
  });
  $("#clear-equation").on("click", clearEquation);
  $("#commit-sample").on("click", commitTrainingSample);
  $("#restore-sentence").on("click", function() {
    boardState = initialBoardState.map(function(column) { return {fixed: column.fixed, words: column.words.slice()}; });
    renderWordBoard();
  });
  $("#restart-level").on("click", restoreLevelSnapshot);
  $("#restart-all").on("click", restartAll);
  $("#skip-level").on("click", function() {
    lessonState.pendingScore = 0;
    lessonState.lastScore = 0;
    lessonState.pendingAccepted = true;
    showLessonInterlude(false, false, 0);
  });
  $("#accept-result").on("click", acceptVerification);
  $("#lesson-continue").on("click", continueAfterLesson);
  $("#training-modal-close").on("click", function() { $("#training-modal").prop("hidden", true); });
  $("#map-expand").on("click", openMap);
  $("#map-close").on("click", closeMap);
  $("#finish-map").on("click", ".finish-vector", function() {
    var word = $(this).attr("data-word");
    var points = document.getElementById("finish-map-canvas")._mapGeometry || [];
    var point = points.find(function(item) { return item.word === word; });
    if (point) { selectedMapWord = word; renderVectorInspector(point); if (lessonState.stage === "validate") putWordInEquation(word); }
  });
  $("#map-modal").on("click", function(event) { if (event.target === this) closeMap(); });
  $("#word-columns").on("click", ".wheel-step", function() {
    var column = Number($(this).attr("data-column"));
    var direction = Number($(this).attr("data-direction"));
    if (boardState[column].fixed) return;
    var words = boardState[column].words;
    if (direction < 0) words.unshift(words.pop()); else words.push(words.shift());
    renderWordBoard();
  });
  $("#word-columns").on("wheel", ".wheel-viewport", function(event) {
    event.preventDefault();
    var columnIndex = Number($(this).closest(".word-column").attr("data-column"));
    var words = boardState[columnIndex].words;
    if (event.originalEvent.deltaY < 0) words.unshift(words.pop()); else words.push(words.shift());
    renderWordBoard();
  });
  $("#word-picker").on("click", ".picker-word", function() {
    if (!$(this).prop("disabled")) lessonState.equation[selectedEquationSlot] = $(this).attr("data-word");
    renderEquation();
  });
  $("#equation-slots").on("click", ".equation-slot", function() {
    selectedEquationSlot = Number($(this).attr("data-slot"));
    renderEquation();
  });
  $(".viz-tabs").on("click", "[role='tab']", function() {
    var panel = $(this).attr("data-panel");
    $(".viz-tabs [role='tab']").attr("aria-selected", "false");
    $(this).attr("aria-selected", "true");
    $(".viz-panel").removeClass("active").prop("hidden", true);
    $("#" + panel).addClass("active").prop("hidden", false);
    drawEmbeddingMap();
  });
}

function startNewRun() {
  levelBestScores = {};
  $("#start-overlay").prop("hidden", false);
  lessonState = {
    level: 0, score: 0, attempts: 0, successes: 0, verified: 0,
    modelConfig: {hidden_size: 8, random_state: 17, learning_rate: 0.16},
    goldWords: {}, copperWords: {}, pairCounts: {}, losses: [],
    levelAttempts: 0, levelSuccess: 0, levelSubmissions: 0, totalSamples: 0, pendingScore: null,
    lastScore: null, lastSimilarity: null, pendingAccepted: false, equation: [null, null, null, null]
  };
  initializeLevel(true);
}

function restartRun() {
  startNewRun();
}

function initializeLevel(firstRun) {
  var level = lessonLevels[lessonState.level];
  $("#finish-view, #reward-view").prop("hidden", true);
  $("#encounter-view").prop("hidden", false);
  var configuredWords = uniqueWords(lessonLevels.reduce(function(words, item) {
    var phraseWords = Object.keys(item.phrases).reduce(function(all, key) { return all.concat(item.phrases[key].reduce(function(tokens, phrase) { return tokens.concat(phrase); }, [])); }, []);
    return words.concat(item.gold, item.pool, phraseWords, item.seedPairs.reduce(function(all, pair) { return all.concat(pair); }, []), item.slots.filter(Boolean).reduce(function(all, slot) { return all.concat(slot); }, []));
  }, []));
  var training = [];
  lessonState.goldWords = lessonState.goldWords || {};
  if (firstRun) {
    lessonState.modelConfig = {hidden_size: 8, random_state: 17, learning_rate: 0.16};
    lessonLevels.forEach(function(item) { item.seedPairs.forEach(function(pair) { training.push(pair[0] + "|" + pair[1]); }); });
    window.extra_vocab_words = configuredWords;
    $("#config-text").val(JSON.stringify(lessonState.modelConfig));
    $("#input-text").val(training.join(","));
    updateAndRestartButtonClick();
    var basePairs = lessonLevels.reduce(function(all, item) { return all.concat(item.seedPairs); }, []);
    trainPairsOnline(basePairs, null, 35);
    lessonState.goldWords = {};
    level.gold.forEach(function(word) { lessonState.goldWords[word] = {source: "预设黄金词向量（固定）", frozen: true}; });
    $("#input-text").val(input_pairs.map(function(pair) { return pair[0].join("^") + "|" + pair[1].join("^"); }).join(","));
  } else {
    level.gold.forEach(function(word) { lessonState.goldWords[word] = lessonState.goldWords[word] || {source: "固定黄金词向量", frozen: true}; });
    level.gold.forEach(function(word) { delete lessonState.copperWords[word]; });
  }
  lessonState.levelSubmissions = 0;
  lessonState.levelAttempts = 0;
  lessonState.levelSuccess = 0;
  lessonState.pendingScore = null;
  lessonState.lastScore = null;
  lessonState.lastSimilarity = null;
  lessonState.equation = [null, null, null, null];
  selectedEquationSlot = 0;
  lessonState.stage = "compose";
  lessonState.lastSubmittedSentence = "";
  createWheelBoard(level.pool);
  levelSnapshot = captureModelSnapshot();
  renderLevel();
  renderEquation();
  renderTrack();
  renderGoldWords();
  renderLearningNote("每次按“确定并训练”，当前五词列会转成上下文→目标词样本；模型使用当前词表的 softmax 预测并更新权重。", "等待样本");
  refreshModelViews();
}

function uniqueWords(words) {
  return words.filter(function(word, index) { return words.indexOf(word) === index; });
}

function createWheelBoard(pool) {
  var level = lessonLevels[lessonState.level];
  Object.keys(lessonState.copperWords).forEach(function(word) { delete lessonState.copperWords[word]; });
  lessonState.copperWords[level.focus] = true;
  var positions = Object.keys(level.phrases).map(Number);
  var fixedColumn = positions[Math.floor(Math.random() * positions.length)];
  var phraseOptions = level.phrases[fixedColumn];
  var phrase = phraseOptions[Math.floor(Math.random() * phraseOptions.length)];
  var slots = level.slots;
  var usedWords = {};
  usedWords[level.focus] = true;
  boardState = slots.map(function(slot, columnIndex) {
    if (columnIndex === fixedColumn) return {fixed: true, words: [level.focus]};
    var sentenceWord = phrase[columnIndex];
    var phraseWords = Object.keys(level.phrases).reduce(function(all, key) {
      return all.concat(level.phrases[key].map(function(candidatePhrase) { return candidatePhrase[columnIndex]; }));
    }, []);
    var candidates = uniqueWords((slot || []).concat(phraseWords)).filter(function(word) {
      return word !== level.focus && phrase.indexOf(word) < 0 && !usedWords[word];
    });
    shuffleInPlace(candidates);
    var goldCandidates = candidates.filter(function(word) { return !!lessonState.goldWords[word]; });
    var otherCandidates = candidates.filter(function(word) { return !lessonState.goldWords[word]; });
    var selectedGold = goldCandidates.slice(0, Math.min(3, goldCandidates.length));
    var alternatives = selectedGold.concat(otherCandidates.slice(0, 4 - selectedGold.length));
    if (alternatives.length < 4) alternatives = alternatives.concat(goldCandidates.slice(selectedGold.length, selectedGold.length + 4 - alternatives.length));
    shuffleInPlace(alternatives);
    var wheelWords = alternatives.concat([sentenceWord]);
    shuffleInPlace(wheelWords);
    wheelWords.forEach(function(word) { usedWords[word] = true; });
    return {fixed: false, words: wheelWords};
  });
  var shuffleGuard = 0;
  while (boardMatchesPreset(level) && shuffleGuard < 20) {
    boardState.forEach(function(column) { if (!column.fixed) shuffleInPlace(column.words); });
    shuffleGuard += 1;
  }
  lessonState.fixedColumn = fixedColumn;
  initialBoardState = boardState.map(function(column) { return {fixed: column.fixed, words: column.words.slice()}; });
  renderWordBoard();
}

function boardMatchesPreset(level) {
  var current = sentenceFromBoard();
  return Object.keys(level.phrases).some(function(key) {
    return level.phrases[key].some(function(phrase) {
      return phrase.every(function(word, index) { return current[index] === word; });
    });
  });
}

function shuffleInPlace(items) {
  for (var index = items.length - 1; index > 0; index--) {
    var swapIndex = Math.floor(Math.random() * (index + 1));
    var item = items[index];
    items[index] = items[swapIndex];
    items[swapIndex] = item;
  }
  return items;
}

function renderWordBoard() {
  var html = boardState.map(function(column, columnIndex) {
    if (column.fixed) return '<div class="word-column fixed-column" aria-label="固定中心词"><span class="wheel-label">中心词</span><span class="fixed-word ' + wordStatus(column.words[0]) + '">' + escapeHtml(column.words[0]) + '</span><span class="wheel-sub-label">固定</span></div>';
    var cells = column.words.map(function(word, rowIndex) { return '<div class="wheel-cell"><span class="wheel-word ' + wordStatus(word) + '" data-column="' + columnIndex + '" data-row="' + rowIndex + '">' + escapeHtml(word) + '</span></div>'; }).join("");
    return '<div class="word-column" data-column="' + columnIndex + '" aria-label="第 ' + (columnIndex + 1) + ' 列循环滚轮"><button class="wheel-step" type="button" aria-label="向上滚动" data-column="' + columnIndex + '" data-direction="-1">▲</button><div class="wheel-viewport"><div class="wheel-track">' + cells + '</div></div><button class="wheel-step" type="button" aria-label="向下滚动" data-column="' + columnIndex + '" data-direction="1">▼</button></div>';
  }).join("");
  $("#word-columns").html(html);
  $("#sentence-rail").html(sentenceFromBoard().map(function(word) { return '<span class="sentence-part ' + (word === lessonLevels[lessonState.level].focus ? "sentence-focus" : "") + '">' + escapeHtml(word) + '</span>'; }).join(""));
}

function sentenceFromBoard() { return boardState.map(function(column) { return column.fixed ? column.words[0] : column.words[2]; }); }

function wordStatus(word) {
  if (lessonState.goldWords[word]) return "gold-word";
  if (lessonState.copperWords[word]) return "copper-word";
  return "";
}

function renderLevel() {
  var level = lessonLevels[lessonState.level];
  $("#floor-kicker").text("第 " + (lessonState.level + 1) + " 关 · " + level.name);
  $("#floor-title").text("训练“" + level.focus + "”的关系");
  $("#room-type").text("共现训练");
  $("#room-counter").text("样本 " + lessonState.levelSubmissions);
  $("#encounter-kind").text("句子实验");
  $("#encounter-seed").text("第 " + (lessonState.level + 1) + " / 5 关");
  $("#encounter-title").text("组成一句自然的话");
  $("#context-token").text(level.focus);
  $("#sentence-prompt").text("滚动各列词语，让固定中心词出现在合理的句子里。");
  $("#question-hint").text("词序决定上下文。确认后，程序会把句中邻词写入真实训练样本。");
  $("#question-counter").text((lessonState.level + 1) + " / 5");
  $("#streak-value").text(lessonState.levelSubmissions);
  $("#insight-value").text(lessonState.totalSamples);
  $("#hp-value").text(lessonState.score);
  $("#feedback-panel").prop("hidden", true).removeClass("missed");
  $("#sample-count").text(lessonState.levelSubmissions);
  $("#sample-last").text(lessonState.lastSubmittedSentence ? "最近句子：“" + lessonState.lastSubmittedSentence + "”" : "滚动各列，排出一句话。");
  $("#model-accuracy").text(lessonState.lastSimilarity === null ? "待验证" : Math.round(lessonState.lastSimilarity * 100) + "%");
  $("#dimension-value").text(hiddenSize);
  $("#learning-rate-value").text(config_obj.learning_rate.toFixed(2));
  $("#room-counter").text("样本 " + lessonState.levelSubmissions);
  $("#validation-view").prop("hidden", lessonState.stage !== "validate");
  document.body.classList.toggle("semantic-compose", lessonState.stage === "compose");
  document.body.classList.toggle("semantic-validate", lessonState.stage === "validate");
  document.body.classList.remove("semantic-interlude", "semantic-finish");
  $("#word-columns, #sentence-rail").toggle(lessonState.stage === "compose");
  $(".word-board").toggle(lessonState.stage === "compose");
  $(".board-actions").toggle(lessonState.stage === "compose");
  $("#verify-level").prop("hidden", lessonState.stage !== "compose").prop("disabled", lessonState.levelSubmissions < MIN_TRAINING_ROUNDS);
  $("#verify-level").text("验证关系 (" + Math.min(lessonState.levelSubmissions, MIN_TRAINING_ROUNDS) + "/" + MIN_TRAINING_ROUNDS + ") →");
}

function equationWords() {
  return lessonState.goldWords && lessonState.copperWords ? uniqueWords(Object.keys(lessonState.goldWords).concat(Object.keys(lessonState.copperWords))) : [];
}

function renderEquation() {
  var slotNames = ["A", "B", "C", "D"];
  var slots = lessonState.equation || (lessonState.equation = [null, null, null, null]);
  var slotMarkup = '<div class="equation-side">' + slots.slice(0, 2).map(function(word, index) { return renderEquationSlot(slotNames[index], word, index); }).join('<span class="equation-operator">−</span>') + '</div><span class="equation-equals">≈</span><div class="equation-side">' + slots.slice(2, 4).map(function(word, index) { return renderEquationSlot(slotNames[index + 2], word, index + 2); }).join('<span class="equation-operator">−</span>') + '</div>';
  $("#equation-slots").html(slotMarkup);
  var words = equationWords();
  $("#word-picker").html(words.map(function(word) {
    var isSelected = slots.indexOf(word) >= 0;
    var canSelect = !isSelected || slots[selectedEquationSlot] === word;
    return '<button type="button" class="picker-word ' + wordStatus(word) + (isSelected ? " in-equation" : "") + '" data-word="' + escapeHtml(word) + '" ' + (canSelect ? "" : "disabled") + ' title="点击填入算式">' + escapeHtml(word) + '</button>';
  }).join(""));
  $("#equation-score").text(lessonState.lastSimilarity === null ? "尚未验证" : "余弦 " + lessonState.lastSimilarity.toFixed(2));
}

function renderEquationSlot(name, word, index) {
  return '<button type="button" class="equation-slot ' + (index === selectedEquationSlot ? "selected" : "") + ' ' + (word ? wordStatus(word) : "empty") + '" data-slot="' + index + '"><span>' + name + '</span><strong>' + (word ? escapeHtml(word) : "选择词") + '</strong></button>';
}

function clearEquation() {
  lessonState.equation = [null, null, null, null];
  selectedEquationSlot = 0;
  renderEquation();
}

function putWordInEquation(word) {
  var slot = lessonState.equation.indexOf(null);
  var targetSlot = slot >= 0 ? slot : selectedEquationSlot;
  lessonState.equation[targetSlot] = word;
  selectedEquationSlot = Math.min(3, targetSlot + 1);
  renderEquation();
}

function commitTrainingSample() {
  if (lessonState.stage !== "compose") return;
  var level = lessonLevels[lessonState.level];
  var sentence = sentenceFromBoard();
  var focusIndex = sentence.indexOf(level.focus);
  if (focusIndex < 0 || sentence.filter(function(word) { return word === level.focus; }).length !== 1) return;
  var contextWords = sentence.filter(function(word, index) { return index !== focusIndex && Math.abs(index - focusIndex) <= 2; });
  if (!contextWords.length) {
    renderLearningNote("中心词旁边需要至少一个上下文词。", latestLossText());
    return;
  }
  lessonState.lastSubmittedSentence = sentence.join(" ");
  var targetVectorBefore = vectorForWord(level.focus);
  var rows = [contextWords.join("^") + "|" + level.focus];
  var addedPairs = rows.map(function(row) { return row.split("|"); });
  addedPairs.forEach(function(pair) {
    input_pairs.push([pair[0].split("^"), pair[1].split("^")]);
    pair[0].split("^").concat(pair[1].split("^")).forEach(function(word) {
      if (vocab.indexOf(word) < 0) vocab.push(word);
    });
  });
  lessonState.levelSubmissions += 1;
  lessonState.totalSamples += addedPairs.length;
  $("#feedback-panel").prop("hidden", true);
  $("#failure-actions").prop("hidden", true);
  lessonState.pairCounts[level.focus] = (lessonState.pairCounts[level.focus] || 0) + rows.length;
  trainPairsOnline(addedPairs, null, 35);
  var targetVectorAfter = vectorForWord(level.focus);
  var vectorDelta = Math.sqrt(targetVectorAfter.reduce(function(total, value, index) {
    var change = value - targetVectorBefore[index];
    return total + change * change;
  }, 0));
  $("#input-text").val(input_pairs.map(function(pair) { return pair[0].join("^") + "|" + pair[1].join("^"); }).join(","));
  $("#sample-count").text(lessonState.levelSubmissions);
  $("#room-counter").text(lessonState.levelSubmissions);
  $("#insight-value").text(lessonState.totalSamples);
  $("#sample-last").text("已写入 " + rows.length + " 组共现：“" + lessonState.lastSubmittedSentence + "”");
  renderLearningNote("已加入第 " + lessonState.levelSubmissions + " 组共现样本。继续造句训练，满意后再验证。", latestLossText());
  createWheelBoard(level.pool);
  renderLevel();
  renderTrack();
  refreshModelViews();
  $("#vector-delta").text(vectorDelta.toFixed(4));
  $("#training-modal-copy").text("“" + level.focus + "”的输入向量移动了 " + vectorDelta.toFixed(4) + "。这是模型依据句中 " + contextWords.length + " 个相邻词预测目标词后的实际变化。");
  $("#training-modal").prop("hidden", false);
}

function trainPairsOnline(pairs, targetWord, epochs) {
  var totalLoss = 0;
  var targetIndex = vocab.indexOf(targetWord);
  pairs.forEach(function(pair) {
    var inputWords = pair[0].split("^");
    var outputWord = pair[1];
    var inputIndices = inputWords.map(function(word) { return vocab.indexOf(word); }).filter(function(index) { return index >= 0; });
    if (!inputIndices.length) return;
    for (var epoch = 0; epoch < epochs; epoch++) {
      inputNeurons.forEach(function(neuron, index) { neuron.value = inputIndices.indexOf(index) >= 0 ? 1 : 0; });
      current_input = [inputWords, [outputWord]];
      do_feed_forward();
      var outIndex = vocab.indexOf(outputWord);
      var probability = Math.max(outputNeurons[outIndex].value, 1e-9);
      totalLoss += -Math.log(probability);
      do_backpropagate();
      var frozenWeights = captureFrozenWeights();
      do_apply_gradients();
      restoreFrozenWeights(frozenWeights);
      do_feed_forward();
    }
  });
  current_input = null;
  inputNeurons.forEach(function(neuron) { neuron.value = 0; });
  do_feed_forward();
  var meanLoss = totalLoss / Math.max(pairs.length * epochs, 1);
  lessonState.losses.push(meanLoss);
  return {loss: meanLoss, targetIndex: targetIndex};
}

function captureFrozenWeights() {
  return Object.keys(lessonState.goldWords).map(function(word) {
    var index = vocab.indexOf(word);
    if (index < 0) return null;
    return {index: index, input: inputVectors[index].map(function(edge) { return edge.weight; }), output: outputVectors[index].map(function(edge) { return edge.weight; })};
  }).filter(Boolean);
}

function restoreFrozenWeights(weights) {
  weights.forEach(function(record) {
    record.input.forEach(function(weight, dimension) { inputVectors[record.index][dimension].weight = weight; });
    record.output.forEach(function(weight, dimension) { outputVectors[record.index][dimension].weight = weight; });
  });
}

function latestLossText() {
  return lessonState.losses.length ? lessonState.losses[lessonState.losses.length - 1].toFixed(2) : "等待样本";
}

function verifyEquation() {
  if (lessonState.pendingScore !== null) return;
  var words = lessonState.equation || [];
  if (words.length !== 4 || words.some(function(word) { return !word || vocab.indexOf(word) < 0; })) {
    renderLearningNote("先从词库填满 A、B、C、D 四个位置。", latestLossText());
    return;
  }
  var copperCount = words.filter(function(word) { return !lessonState.goldWords[word]; }).length;
  if (copperCount < 1) {
    renderLearningNote("至少放入一个青色目标，才能验证本关训练是否形成了关系。", latestLossText());
    return;
  }
  var target = lessonLevels[lessonState.level];
  if (words.indexOf(target.focus) < 0) {
    renderLearningNote("算式需要包含本关青色目标“" + target.focus + "”，验证后才可晋升。", latestLossText());
    return;
  }
  var leftRelation = subtractVectors(vectorForWord(words[0]), vectorForWord(words[1]));
  var rightRelation = subtractVectors(vectorForWord(words[2]), vectorForWord(words[3]));
  var submittedSimilarity = cosine(leftRelation, rightRelation);
  var goldCount = words.filter(function(word) { return !!lessonState.goldWords[word]; }).length;
  if (goldCount < 2) {
    renderLearningNote("算式至少要有两个黄金词和本关目标词。", latestLossText());
    return;
  }
  var scoreFactor = goldCount === 2 ? 1 : goldCount === 3 ? 0.62 : 0.45;
  var score = Math.round(submittedSimilarity * 100 * scoreFactor);
  var bestScore = levelBestScores[lessonState.level];
  if (bestScore === undefined || score > bestScore) levelBestScores[lessonState.level] = score;
  lessonState.pendingScore = score;
  lessonState.lastScore = score;
  lessonState.pendingEquation = words.slice();
  lessonState.lastSimilarity = submittedSimilarity;
  lastEquationForDrawing = {words: words.slice(), similarity: submittedSimilarity};
  renderEquation();
  renderWordBoard();
  refreshModelViews();
  $("#feedback-panel").prop("hidden", false).toggleClass("missed", score < 0);
  $("#feedback-title").text(score > 0 ? "关系方向相近" : score < 0 ? "关系方向相反" : "关系方向正交");
  $("#feedback-copy").text("A − B 与 C − D 的余弦为 " + submittedSimilarity.toFixed(3) + "；本次 " + (score > 0 ? "+" : "") + score + " 分 · 本关最佳 " + (levelBestScores[lessonState.level] > 0 ? "+" : "") + levelBestScores[lessonState.level] + " 分。接受结算或恢复本关重训。");
  $("#feedback-mark").attr("aria-label", score >= 0 ? "余弦非负" : "余弦为负");
  $("#model-guess-word").text((score > 0 ? "+" : "") + score);
  $("#model-guess-confidence").text("余弦 " + submittedSimilarity.toFixed(3) + " · 黄金词 " + goldCount + " 个 · 倍率 ×" + scoreFactor.toFixed(2));
  $("#failure-actions").prop("hidden", false);
  $("#skip-level").prop("hidden", true);
  $("#equation-score").text("余弦 " + submittedSimilarity.toFixed(2));
  drawEquationGeometry(words, submittedSimilarity);
  renderLearningNote("结算待确认：" + submittedSimilarity.toFixed(3) + " × " + scoreFactor.toFixed(2) + "。", latestLossText());
}

function acceptVerification() {
  if (lessonState.pendingScore === null || lessonState.pendingAccepted) return;
  var score = lessonState.pendingScore;
  var target = lessonLevels[lessonState.level];
  lessonState.score += score;
  lessonState.verified += 1;
  lessonState.attempts += 1;
  lessonState.levelAttempts += 1;
  if (score > 0) {
    lessonState.successes += 1;
    lessonState.levelSuccess += 1;
    lessonState.goldWords[target.focus] = {source: equationLabel(lessonState.pendingEquation), frozen: false, earned: true, pending: true};
  }
  lessonState.pendingAccepted = true;
  renderTrack();
  renderGoldWords();
  showLessonInterlude(true, score > 0, score);
}

function vectorForWord(word) {
  var index = vocab.indexOf(word);
  if (index < 0) return [];
  return inputVectors[index].map(function(edge, dimension) { return edge.weight + outputVectors[index][dimension].weight; });
}

function subtractVectors(left, right) {
  return left.map(function(value, index) { return value - right[index]; });
}

function cosine(left, right) {
  if (!left.length || left.length !== right.length) return 0;
  var numerator = dot_product(left, right);
  var denominator = Math.sqrt(dot_product(left, left) * dot_product(right, right));
  return denominator > 1e-12 ? numerator / denominator : 0;
}

function drawEquationGeometry(words, similarity) {
  var canvas = document.getElementById("equation-geometry");
  if (!canvas || !principal_components) return;
  var rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  var ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  var ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  var width = rect.width;
  var height = rect.height;
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "#d9e1e6";
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(20, height / 2); ctx.lineTo(width - 15, height / 2); ctx.moveTo(width / 2, 12); ctx.lineTo(width / 2, height - 17); ctx.stroke();
  var coords = words.map(function(word) {
    var index = vocab.indexOf(word);
    var point = principal_components[index] || [0, 0];
    return {word: word, x: Number(point[0]) || 0, y: Number(point[1]) || 0};
  });
  var rel1 = {x: coords[0].x - coords[1].x, y: coords[0].y - coords[1].y};
  var rel2 = {x: coords[2].x - coords[3].x, y: coords[2].y - coords[3].y};
  var max = Math.max.apply(null, coords.map(function(p) { return Math.max(Math.abs(p.x), Math.abs(p.y)); }).concat([Math.abs(rel1.x), Math.abs(rel1.y), Math.abs(rel2.x), Math.abs(rel2.y)])) || 1;
  var scale = Math.min((width * .22) / max, (height * .34) / max);
  var cx = width / 2, cy = height / 2;
  function arrow(vector, color, label, lineWidth, alpha) {
    var x = cx + vector.x * scale;
    var y = cy - vector.y * scale;
    var angle = Math.atan2(y - cy, x - cx);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lineWidth;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7 * Math.cos(angle - .42), y - 7 * Math.sin(angle - .42)); ctx.lineTo(x - 7 * Math.cos(angle + .42), y - 7 * Math.sin(angle + .42)); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.font = "10px Aptos, 'Microsoft YaHei', sans-serif"; ctx.fillStyle = color; ctx.fillText(label, x + 4, y - 4);
  }
  var wordColors = ["#cf6a50", "#df9a3f", "#337f99", "#51a389"];
  coords.forEach(function(point, index) { arrow({x: point.x, y: point.y}, wordColors[index], ["A", "B", "C", "D"][index] + " " + point.word, 1.2, .48); });
  arrow(rel1, "#176782", "A−B", 2.5, .95);
  arrow(rel2, "#bd654f", "C−D", 2.5, .95);
  var angle1 = Math.atan2(-rel1.y, rel1.x), angle2 = Math.atan2(-rel2.y, rel2.x);
  var delta = Math.atan2(Math.sin(angle2 - angle1), Math.cos(angle2 - angle1));
  ctx.strokeStyle = "#708895"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, 20, angle1, angle1 + delta, delta < 0); ctx.stroke();
  var norm1 = Math.hypot(rel1.x, rel1.y), norm2 = Math.hypot(rel2.x, rel2.y);
  var projectedCosine = norm1 * norm2 ? (rel1.x * rel2.x + rel1.y * rel2.y) / (norm1 * norm2) : 0;
  var angleDegrees = Math.round(Math.acos(Math.max(-1, Math.min(1, projectedCosine))) * 180 / Math.PI);
  $("#angle-viz-caption").text("图上夹角约 " + angleDegrees + "° · 完整向量余弦 " + similarity.toFixed(3));
}

function equationLabel(words) {
  return words[0] + " − " + words[1] + " ≈ " + words[2] + " − " + words[3];
}

function advanceLevel(passed) {
  if (passed) settleLevel();
  lessonState.pendingScore = null;
  lessonState.pendingAccepted = false;
  if (lessonState.level === lessonLevels.length - 1) { showFinish(); return; }
  lessonState.level += 1;
  initializeLevel(false);
}

function showLessonInterlude(accepted, passed, score) {
  if (passed === undefined) { passed = false; score = 0; }
  if (passed) settleLevel();
  var lessons = [
    ["共现与 CBOW / Skip-gram", "CBOW 用周围词预测中心词；Skip-gram 用中心词预测周围词。两种训练都会更新输入/输出两套向量，本游戏把它们相加作为词向量。"],
    ["词向量算术", "训练把上下文统计压进向量。若关系方向能迁移，向量差就会近似平行，例如“猫 − 小猫 ≈ 狗 − 小狗”。二维图只是投影。"],
    ["余弦相似度", "余弦比较两个向量的夹角，接近 1 表示方向相近。验证分数直接从完整隐藏向量算出，不用画面上的二维距离。"],
    ["学习率与维度", "学习率决定每次梯度更新迈多大步；隐藏维度决定向量可表达多少特征。过大可能不稳定，过小或维度不足则难以学出关系。"],
    ["PCA 降维", "词向量有多个维度，PCA 把主要变化投影到二维，方便观察。投影会丢失信息，所以最终验证仍在原始向量空间进行。"]
  ];
  var lesson = lessons[lessonState.level];
  document.body.classList.remove("semantic-compose", "semantic-validate");
  document.body.classList.add("semantic-interlude");
  $("#training-modal").prop("hidden", true);
  $("#encounter-view").prop("hidden", true);
  $("#reward-view").prop("hidden", false);
  $("#lesson-modal-kicker").text((accepted ? "已接受结算 · " + (score > 0 ? "+" : "") + score + " 分" : "本关已跳过") + " · 第 " + (lessonState.level + 1) + " 关知识");
  $("#reward-title").text(lesson[0]);
  $("#lesson-modal-copy").html('<p>' + escapeHtml(lesson[1]) + '</p><p class="lesson-result">' + (passed ? "正分已接受，目标词已晋升为固定黄金词。" : accepted ? "本次分数已记入；负分或零分不会晋升目标词。" : "本关未计分。") + '</p>');
  $("#lesson-continue").text(lessonState.level === lessonLevels.length - 1 ? "查看总结 →" : "下一关 →");
}

function continueAfterLesson() {
  advanceLevel(lessonState.pendingAccepted && lessonState.lastScore > 0);
}

function settleLevel() {
  var focus = lessonLevels[lessonState.level].focus;
  if (lessonState.goldWords[focus] && lessonState.goldWords[focus].earned) {
    lessonState.goldWords[focus].frozen = true;
    lessonState.goldWords[focus].pending = false;
  }
}

function captureModelSnapshot() {
  return {
    input: inputVectors.map(function(vector) { return vector.map(function(edge) { return edge.weight; }); }),
    output: outputVectors.map(function(vector) { return vector.map(function(edge) { return edge.weight; }); }),
    pairs: input_pairs.map(function(pair) { return [pair[0].slice(), pair[1].slice()]; }),
    vocab: vocab.slice(),
    board: boardState.map(function(column) { return {fixed: column.fixed, words: column.words.slice()}; }),
    state: JSON.parse(JSON.stringify(lessonState))
  };
}

function restoreLevelSnapshot() {
  if (!levelSnapshot) return;
  lessonState = JSON.parse(JSON.stringify(levelSnapshot.state));
  $("#config-text").val(JSON.stringify(lessonState.modelConfig));
  $("#input-text").val(levelSnapshot.pairs.map(function(pair) { return pair[0].join("^") + "|" + pair[1].join("^"); }).join(","));
  updateAndRestartButtonClick();
  levelSnapshot.input.forEach(function(vector, index) { vector.forEach(function(weight, dimension) { inputVectors[index][dimension].weight = weight; }); });
  levelSnapshot.output.forEach(function(vector, index) { vector.forEach(function(weight, dimension) { outputVectors[index][dimension].weight = weight; }); });
  input_pairs = levelSnapshot.pairs.map(function(pair) { return [pair[0].slice(), pair[1].slice()]; });
  vocab = levelSnapshot.vocab.slice();
  current_input = null;
  boardState = levelSnapshot.board.map(function(column) { return {fixed: column.fixed, words: column.words.slice()}; });
  initialBoardState = boardState.map(function(column) { return {fixed: column.fixed, words: column.words.slice()}; });
  lessonState.stage = "compose";
  lessonState.pendingScore = null;
  lessonState.pendingAccepted = false;
  lessonState.levelSubmissions = 0;
  lessonState.totalSamples = levelSnapshot.state.totalSamples;
  lessonState.score = levelSnapshot.state.score;
  lessonState.verified = levelSnapshot.state.verified;
  lessonState.successes = levelSnapshot.state.successes;
  $("#training-modal, #feedback-panel").prop("hidden", true);
  renderWordBoard();
  renderLevel();
  renderEquation();
  renderTrack();
  renderGoldWords();
  renderLearningNote("本关已回滚到进入时的模型和语料快照；上一关晋升的黄金词保留。", "等待样本");
  refreshModelViews();
}

function restartAll() {
  startNewRun();
}

function showFinish() {
  document.body.classList.remove("semantic-compose", "semantic-validate", "semantic-interlude");
  document.body.classList.add("semantic-finish");
  $("#encounter-view, #reward-view").prop("hidden", true);
  $("#finish-view").prop("hidden", false);
  $("#floor-kicker").text("五关实验记录");
  $("#floor-title").text("关系如何进入词向量");
  $("#room-type").text("结算");
  $("#room-counter").text("5 / 5");
  $("#finish-copy").text("金色词保持固定，记录每个目标词通过的关系算式。每支箭头都来自当前 Word2Vec 模型；二维位置由 PCA 投影，分数在完整向量空间计算。");
  $("#finish-stats").html('<div><span>总得分</span><strong>' + lessonState.score + '</strong></div><div><span>验证成功率</span><strong>' + (lessonState.verified ? Math.round(lessonState.successes / lessonState.verified * 100) : 0) + '%</strong></div><div><span>成功算式</span><strong>' + lessonState.successes + ' / ' + lessonState.verified + '</strong></div><div><span>训练样本</span><strong>' + lessonState.totalSamples + '</strong></div>');
  renderGoldWords();
  renderFinishMap();
  renderTrack();
}

function renderFinishMap() {
  var markup = '<canvas id="finish-map-canvas" aria-label="黄金词向量地图"></canvas>' + Object.keys(lessonState.goldWords).map(function(word) {
    var record = lessonState.goldWords[word];
    var index = vocab.indexOf(word);
    var vector = index >= 0 ? vectorForWord(word).map(function(value) { return value.toFixed(2); }).join(", ") : "不可用";
    return '<button type="button" class="finish-vector" data-word="' + escapeHtml(word) + '"><strong>' + escapeHtml(word) + '</strong><span>' + escapeHtml(record.source) + '</span><span>[' + vector + ']</span></button>';
  }).join("");
  $("#finish-map").html(markup);
  drawEmbeddingMap(document.getElementById("finish-map-canvas"), true);
}

function renderTrack() {
  if (!lessonState) return;
  var html = lessonLevels.map(function(level, index) {
    var status = index < lessonState.level ? "cleared" : index === lessonState.level ? "active" : "";
    return '<li class="level-step ' + status + '" data-level="' + index + '"><span>' + (index + 1) + '</span>' + escapeHtml(level.name) + '</li>';
  }).join("");
  $("#floor-track-list").html(html);
  $("#question-counter").text((lessonState.level + 1) + " / 5");
  $("#streak-value").text(lessonState.levelSubmissions || 0);
  $("#insight-value").text(lessonState.totalSamples || 0);
  $("#hp-value").text(lessonState.score);
}

function renderGoldWords() {
  if (!lessonState) return;
  var words = Object.keys(lessonState.goldWords || {});
  $("#relic-status").html(words.map(function(word) {
    var record = lessonState.goldWords[word];
    return '<button type="button" class="gold-chip" data-word="' + escapeHtml(word) + '">' + escapeHtml(word) + (record.earned ? ' <small>· ' + escapeHtml(record.source) + '</small>' : "") + '</button>';
  }).join(" ") || "固定参照词");
  $("#relic-status").off("click", ".gold-chip").on("click", ".gold-chip", function() {
    var word = $(this).attr("data-word");
    var slot = lessonState.equation.indexOf(null);
    lessonState.equation[slot >= 0 ? slot : selectedEquationSlot] = word;
    selectedEquationSlot = Math.min(3, slot >= 0 ? slot + 1 : selectedEquationSlot);
    renderEquation();
  });
  renderNeighbors(lessonLevels[lessonState.level].focus);
}

function renderLearningNote(message, loss) {
  $("#lesson-title").text(lessonLevels[lessonState.level].name + " · 共现关系实验");
  $("#lesson-copy").text(message);
  $("#training-note").text(message);
  $("#loss-value").text(loss || "等待样本");
}

function refreshModelViews() {
  if (typeof update_heatmap_svg === "function") update_heatmap_svg();
  if (typeof update_pca === "function") update_pca();
  updateCompositePCA();
  if (typeof update_scatterplot_svg === "function") update_scatterplot_svg();
  if (typeof update_neural_net_svg === "function") update_neural_net_svg();
  if (typeof update_neural_excite_value === "function") update_neural_excite_value();
  renderEquation();
  renderGoldWords();
  drawEmbeddingMap();
}

function updateCompositePCA() {
  if (typeof PCA !== "function" || !vocab || vocab.length <= hiddenSize) return;
  var vectors = vocab.map(function(word) { return vectorForWord(word); });
  var pca = new PCA();
  principal_components = pca.pca(pca.scale(vectors, true, true));
}

function drawEmbeddingMap(targetCanvas, goldOnly) {
  var canvas = targetCanvas || document.getElementById("embedding-map");
  if (!canvas || !principal_components || !inputVectors) return;
  var rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  var ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  var ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  var width = rect.width;
  var height = rect.height;
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "#d9e1dc";
  ctx.beginPath();
  ctx.moveTo(26, height / 2);
  ctx.lineTo(width - 10, height / 2);
  ctx.moveTo(width / 2, 12);
  ctx.lineTo(width / 2, height - 20);
  ctx.stroke();
  var targetWord = lessonLevels[lessonState.level].focus;
  var values = vocab.filter(function(word) {
    return goldOnly ? !!lessonState.goldWords[word] : (!!lessonState.goldWords[word] || word === targetWord);
  }).map(function(word) {
    var index = vocab.indexOf(word);
    var point = principal_components[index] || [0, 0];
    return {word: word, x: Number(point[0]) || 0, y: Number(point[1]) || 0, vector: vectorForWord(word), gold: !!lessonState.goldWords[word], copper: !!lessonState.copperWords[word]};
  });
  var minX = Math.min.apply(null, values.map(function(point) { return point.x; }));
  var maxX = Math.max.apply(null, values.map(function(point) { return point.x; }));
  var minY = Math.min.apply(null, values.map(function(point) { return point.y; }));
  var maxY = Math.max.apply(null, values.map(function(point) { return point.y; }));
  var spanX = maxX - minX || 1;
  var spanY = maxY - minY || 1;
  var margin = 28;
  var labelBoxes = [];
  var mapGeometry = values.map(function(point) {
    point.px = margin + ((point.x - minX) / spanX) * (width - margin * 2);
    point.py = height - margin - ((point.y - minY) / spanY) * (height - margin * 2);
    return point;
  });
  canvas._mapGeometry = mapGeometry;
  mapGeometry.forEach(function(point) {
    var length = Math.hypot(point.px - width / 2, point.py - height / 2);
    var scale = Math.max(0.18, Math.min(0.52, (width * 0.33) / (length || 1)));
    var endX = width / 2 + (point.px - width / 2) * scale;
    var endY = height / 2 + (point.py - height / 2) * scale;
    var color = point.gold ? "#b48839" : "#1485a1";
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = selectedMapWord === point.word ? 2.4 : 1.25;
    ctx.beginPath();
    ctx.moveTo(width / 2, height / 2);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    var angle = Math.atan2(endY - height / 2, endX - width / 2);
    ctx.beginPath();
    ctx.moveTo(endX, endY);
    ctx.lineTo(endX - 6 * Math.cos(angle - Math.PI / 6), endY - 6 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(endX - 6 * Math.cos(angle + Math.PI / 6), endY - 6 * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.font = "8px Aptos, 'Microsoft YaHei', sans-serif";
    var labelWidth = ctx.measureText(point.word).width;
    var offsets = [[5, -5], [5, 10], [-labelWidth - 6, -5], [-labelWidth - 6, 10], [0, -12], [0, 16]];
    for (var oi = 0; oi < offsets.length; oi++) {
      var ox = offsets[oi][0], oy = offsets[oi][1];
      var lx = endX + ox, ly = endY + oy;
      var box = {left: lx - 1, right: lx + labelWidth + 1, top: ly - 8, bottom: ly + 2};
      var overlaps = labelBoxes.some(function(other) { return box.left < other.right && box.right > other.left && box.top < other.bottom && box.bottom > other.top; });
      if (!overlaps && box.left >= 0 && box.right <= width && box.top >= 0 && box.bottom <= height) {
        ctx.fillText(point.word, lx, ly);
        labelBoxes.push(box);
        break;
      }
    }
    point.endX = endX;
    point.endY = endY;
  });
  if (!canvas.dataset.bound) {
    canvas.addEventListener("click", function(event) {
      var bounds = canvas.getBoundingClientRect();
      var x = event.clientX - bounds.left;
      var y = event.clientY - bounds.top;
      var points = canvas._mapGeometry || [];
      var picked = points.slice().sort(function(left, right) {
        return Math.hypot(left.endX - x, left.endY - y) - Math.hypot(right.endX - x, right.endY - y);
      })[0];
      if (picked && Math.hypot(picked.endX - x, picked.endY - y) < 34) {
        selectedMapWord = picked.word;
        renderVectorInspector(picked);
        if (lessonState.stage === "validate") putWordInEquation(picked.word);
        if (canvas.id === "embedding-map") drawEmbeddingMap();
      }
    });
    canvas.dataset.bound = "true";
  }
  var modal = document.getElementById("map-modal");
  if (modal && !modal.hidden) drawExpandedMap();
}

function renderNeighbors(word) {
  var source = vectorForWord(word);
  if (!source.length) return;
  var neighbors = vocab.map(function(candidate) {
    if (candidate === word) return null;
    return {word: candidate, similarity: cosine(source, vectorForWord(candidate))};
  }).filter(Boolean).sort(function(left, right) { return right.similarity - left.similarity; }).slice(0, 4);
  $("#neighbor-source").text(word + " 的真实输入向量");
  $("#neighbor-list").html(neighbors.map(function(item) {
    return '<button class="neighbor-chip" type="button" data-word="' + escapeHtml(item.word) + '">' + escapeHtml(item.word) + '<small>' + item.similarity.toFixed(2) + '</small></button>';
  }).join(""));
  $("#neighbor-list").off("click", ".neighbor-chip").on("click", ".neighbor-chip", function() {
    var picked = $(this).attr("data-word");
    var slot = lessonState.equation.indexOf(null);
    lessonState.equation[slot >= 0 ? slot : selectedEquationSlot] = picked;
    selectedEquationSlot = Math.min(3, slot >= 0 ? slot + 1 : selectedEquationSlot);
    renderEquation();
  });
}

function renderVectorInspector(point) {
  if (!point) return;
  var source = lessonState.goldWords[point.word] ? lessonState.goldWords[point.word].source : "尚未晋升";
  var coordinates = point.vector.map(function(value) { return value.toFixed(2); }).join(", ");
  $("#vector-inspector").html('<strong>' + escapeHtml(point.word) + ' · ' + (point.gold ? "黄金" : point.copper ? "铜词" : "词向量") + '</strong><p>原始向量 [' + coordinates + ']</p><p>来源：' + escapeHtml(source) + '</p><p>二维坐标 (' + point.x.toFixed(2) + ', ' + point.y.toFixed(2) + ') · PCA 投影</p>');
}

function openMap() {
  $("#map-modal").prop("hidden", false);
  drawExpandedMap();
}

function closeMap() { $("#map-modal").prop("hidden", true); }
function drawExpandedMap() {
  var source = document.getElementById("embedding-map");
  var target = document.getElementById("expanded-map");
  if (!source || !target) return;
  var context = target.getContext("2d");
  target.width = Math.round(target.clientWidth * (window.devicePixelRatio || 1));
  target.height = Math.round(target.clientHeight * (window.devicePixelRatio || 1));
  context.drawImage(source, 0, 0, target.width, target.height);
  if (!target.dataset.bound) {
    target.addEventListener("click", function(event) {
      var bounds = target.getBoundingClientRect();
      var x = (event.clientX - bounds.left) * source.clientWidth / bounds.width;
      var y = (event.clientY - bounds.top) * source.clientHeight / bounds.height;
      var points = source._mapGeometry || [];
      var picked = points.slice().sort(function(left, right) {
        return Math.hypot(left.endX - x, left.endY - y) - Math.hypot(right.endX - x, right.endY - y);
      })[0];
      if (picked && Math.hypot(picked.endX - x, picked.endY - y) < 34) {
        selectedMapWord = picked.word;
        renderVectorInspector(picked);
        if (lessonState.stage === "validate") putWordInEquation(picked.word);
        drawEmbeddingMap();
      }
    });
    target.dataset.bound = "true";
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function(character) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[character]; });
}
