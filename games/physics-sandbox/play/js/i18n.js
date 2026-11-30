// turnoffbrain: translate the visible UI (?lang=zh|ja). Runs before the app and watches for new text.
(function () {
  var lang = (new URLSearchParams(location.search).get('lang') || 'en').slice(0, 2);
  var Z = {
    'Pause': ['暂停', '停止'], 'Play': ['继续', '再生'], 'Resume': ['继续', '再開'], 'Step': ['单步', '1コマ'], 'Reset': ['重置', 'リセット'], 'Fit': ['全景', '全体'],
    'Stats': ['数据', '統計'], 'PAUSED': ['已暂停', '一時停止中'], 'Physics Sandbox': ['物理沙盒', '物理サンドボックス'], '2D Physics Sandbox': ['2D 物理沙盒', '2D 物理サンドボックス'],
    'Tool': ['工具', 'ツール'], 'Shape': ['形状', '形'], 'Material': ['材质', '素材'], 'Environment': ['环境', '環境'], 'Presets': ['预设场景', 'プリセット'],
    'Keep existing objects': ['保留现有物体', '今の物体を残す'], 'Simulation': ['模拟', 'シミュレーション'], 'Clear': ['清空', 'クリア'], 'Wake all': ['全部唤醒', '全部起こす'],
    'Music': ['音乐', '音楽'], 'Optional background music, generated live. Starts after your first click.': ['可选的背景音乐，实时生成，第一次点击后开始。', '任意の BGM（リアルタイム生成）。最初のクリック後に始まります。'],
    'Save / Load': ['保存 / 读取', '保存 / 読み込み'], 'Export JSON': ['导出 JSON', 'JSON を書き出す'], 'Import JSON': ['导入 JSON', 'JSON を読み込む'], 'Keyboard & gestures': ['键盘与手势', 'キーボードとジェスチャー'],
    'Save': ['保存', '保存'], 'Load': ['读取', '読み込み'],
    'Spawn': ['生成', '出す'], 'Drag': ['拖动', 'ドラッグ'], 'Explode': ['爆炸', '爆発'], 'Spring': ['弹簧', 'ばね'], 'Delete': ['删除', '削除'],
    'Tap empty space to spawn (drag to paint). Tap an object to drag it.': ['点空白处生成物体（拖动可连续画出），点物体可以拖着走。', '空いている所をタップで物体を出す（ドラッグで連続）。物体をタップでつかめます。'],
    'Drag objects (throw them!). Drag empty space to pan.': ['拖动物体（可以甩出去！），拖空白处移动视角。', '物体をドラッグ（投げられます）。空白をドラッグで視点移動。'],
    'Tap to detonate a radial blast.': ['点一下引爆一次冲击波。', 'タップで爆発を起こします。'],
    'Tap an object, then tap another object or the background/ground to anchor a spring.': ['先点一个物体，再点另一个物体或背景/地面，连上弹簧。', '物体をタップし、次に別の物体か背景/地面をタップしてばねでつなぎます。'],
    'Tap an object, spring or rod to delete it.': ['点物体、弹簧或连杆即可删除。', '物体・ばね・棒をタップで削除。'],
    'Circle': ['圆形', '円'], 'Square': ['方块', '四角'], 'Triangle': ['三角', '三角'], 'Size': ['大小', '大きさ'],
    'Wood': ['木头', '木'], 'Metal': ['金属', '金属'], 'Rubber': ['橡胶', 'ゴム'], 'Ice': ['冰', '氷'], 'Ground': ['地面', '地面'],
    'Pyramid': ['金字塔', 'ピラミッド'], 'Pendulums': ['单摆', '振り子'], 'Chains': ['锁链', '鎖'], 'Ragdoll': ['布娃娃', 'ラグドール'], 'Springs': ['弹簧', 'ばね'],
    'Gravity': ['重力', '重力'], 'Wind': ['风', '風'], 'Time scale': ['时间流速', '時間の速さ'], 'Solver iterations': ['求解迭代', 'ソルバー反復'], 'Blast power': ['爆炸威力', '爆発の強さ'], 'Blast radius': ['爆炸半径', '爆発の範囲'],
    'Spring stiffness': ['弹簧硬度', 'ばねの硬さ'], 'Spring damping': ['弹簧阻尼', 'ばねの減衰'], 'Particles': ['粒子', '粒子'], 'Allow sleeping': ['允许休眠', 'スリープを許可'],
    'Shade sleeping bodies': ['休眠物体变暗', 'スリープ中を暗く'], 'Show AABBs': ['显示包围盒', 'AABB を表示'], 'Show contacts': ['显示接触点', '接触点を表示'],
    'Physics': ['物理', '物理'], 'Bodies': ['物体', '物体'], 'Contacts': ['接触', '接触'], 'Constraints': ['约束', '拘束'], 'Kinetic energy': ['动能', '運動エネルギー'], 'Sim time': ['模拟时间', '経過時間'], 'Zoom': ['缩放', 'ズーム'],
    'Object': ['物体', '物体'], 'Mass': ['质量', '質量'], 'Velocity': ['速度', '速度'], 'Speed': ['速率', '速さ'], 'Angular vel.': ['角速度', '角速度'], 'Position': ['位置', '位置'], 'Angle': ['角度', '角度'],
    'Friction / bounce': ['摩擦 / 弹性', '摩擦 / 反発'], 'State': ['状态', '状態'], 'Selected': ['选中', '選択中'], 'Tap an object to inspect it.': ['点一个物体查看数据。', '物体をタップすると詳細が見られます。'],
    'Scene reset.': ['场景已重置。', 'シーンをリセットしました。'], 'Cleared all objects.': ['已清空所有物体。', '物体をすべて消しました。'], 'All bodies woken.': ['已全部唤醒。', '全部起こしました。'],
    'Gravity flipped.': ['重力反转了。', '重力が反転しました。'], 'Spring created.': ['弹簧连好了。', 'ばねをつなぎました。'], 'A spring needs at least one object.': ['弹簧至少要连一个物体。', 'ばねには物体が1つ以上必要です。'], 'Pick two different objects.': ['请选两个不同的物体。', '別々の物体を選んでください。'],
    'Reset to default': ['恢复默认', '初期値に戻す'], 'Delete slot': ['删除存档', 'スロットを削除'],
    'Pause / resume (Space)': ['暂停 / 继续', '一時停止 / 再開'], 'Step one frame (.)': ['单步', 'コマ送り'], 'Reset scene (R)': ['重置场景', 'シーンをリセット'], 'Zoom out (-)': ['缩小', '縮小'], 'Zoom in (+)': ['放大', '拡大'],
    'Fit world in view (F)': ['显示全景', '全体を表示'], 'Toggle panel (H)': ['显示/隐藏面板', 'パネルの表示切替'], 'Zoom out': ['缩小', '縮小'], 'Zoom in': ['放大', '拡大'], 'Toggle control panel': ['显示/隐藏面板', 'パネルの表示切替'],
    'Close panel': ['关闭面板', 'パネルを閉じる'], 'Collapse statistics': ['收起数据', '統計をたたむ'],
    'Pause / resume': ['暂停 / 继续', '一時停止 / 再開'], 'Step one frame (paused)': ['单步（暂停时）', 'コマ送り（停止中）'], 'Clear objects': ['清空物体', '物体を消す'], 'Delete selected object': ['删除选中物体', '選択中の物体を削除'],
    'Cancel / deselect': ['取消 / 取消选择', 'キャンセル / 選択解除'], 'Pan camera': ['移动视角', '視点移動'], 'Fit world in view': ['显示全景', '全体を表示'], 'Toggle side panel': ['显示/隐藏侧栏', 'サイドパネル切替'],
    'Quick-save to slot 1': ['快速存到 1 号位', 'スロット1にクイック保存'], 'Pan': ['移动视角', '視点移動'], 'Reset scene': ['重置场景', 'シーンをリセット'],
    'sleeping': ['休眠', 'スリープ'], 'awake': ['活动', '動作中']
  };
  var i = lang === 'zh' ? 0 : lang === 'ja' ? 1 : -1;
  if (i < 0) return;
  document.documentElement.lang = lang;
  function tr(s) { var t = s.trim(); if (!t) return null; var m = Z[t]; if (m) return s.replace(t, m[i]);
    var p = /^(Material|Loaded preset): (.*)$/.exec(t); if (p) return s.replace(t, (Z[p[1] === 'Material' ? 'Material' : 'Presets'] || [p[1], p[1]])[i] + '：' + (Z[p[2]] ? Z[p[2]][i] : p[2]));
    return null; }
  function walk(root) {
    if (root.nodeType === 3) { var v = tr(root.nodeValue); if (v !== null && v !== root.nodeValue) root.nodeValue = v; return; }
    if (root.nodeType !== 1 || root.nodeName === 'SCRIPT' || root.nodeName === 'STYLE') return;
    ['title', 'aria-label'].forEach(function (a) { var x = root.getAttribute && root.getAttribute(a); if (x) { var v = tr(x); if (v !== null) root.setAttribute(a, v); } });
    for (var c = root.firstChild; c; c = c.nextSibling) walk(c);
  }
  function start() {
    walk(document.body);
    new MutationObserver(function (ms) { ms.forEach(function (m) {
      if (m.type === 'characterData') walk(m.target); else m.addedNodes.forEach(walk);
    }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
