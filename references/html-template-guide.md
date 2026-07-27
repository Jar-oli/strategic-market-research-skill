# HTML手册模板指南

## 文件结构

```
/workspace/{市场名称}-调研手册/
├── {市场名称}-调研手册.html    # 主HTML文件
└── assets/
    ├── charts.js               # ECharts图表配置
    └── echarts.min.js          # ECharts库（从CDN或本地加载）
```

## HTML骨架

```html
<!DOCTYPE html>
<html lang="zh-CN" data-trae-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{报告标题} · 战略市场调研手册</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=..." rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/echarts@5/dist/echarts.min.js"></script>
  <style>
    /* === CSS Variables === */
    :root {
      --bg: #fafbfc;
      --bg2: #f0f3f7;
      --bg3: #e8edf3;
      --ink: #1a2332;
      --muted: #5a6c7d;
      --accent: #1a6b8e;
      --accent2: #e8814a;
      --accent-light: #e8f4f8;
      --rule: #d5dce6;
      --success: #2d8659;
      --warn: #c44d3f;
      --sidebar-w: 260px;
    }
    /* === 全部CSS见模板文件 === */
  </style>
</head>
<body>
  <!-- 进度条 -->
  <div class="progress-bar"><div class="progress-fill" id="progressFill"></div></div>

  <!-- 移动端菜单按钮 -->
  <div class="sidebar-toggle" onclick="toggleSidebar()">☰</div>

  <!-- 侧边栏 -->
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-header">
      <div class="sidebar-logo">{报告标题}<br>战略市场调研手册</div>
      <div class="sidebar-subtitle">{年} · 整合版</div>
    </div>
    <nav class="toc" id="toc">
      <!-- 目录项，每个对应一个page -->
      <a class="toc-item active" data-page="0" onclick="goToPage(0)"><span class="toc-num">00</span>封面</a>
      <a class="toc-item" data-page="1" onclick="goToPage(1)"><span class="toc-num">01</span>{章节名}</a>
      <!-- ... -->
    </nav>
  </aside>

  <!-- 主内容 -->
  <div class="main">
    <!-- 各章节section -->
    <section class="page cover active" data-page="0">...</section>
    <section class="page" data-page="1">...</section>
    <!-- ... -->
  </div>

  <script>
    // === 页面导航 ===
    var totalPages = {N};  // 总页数
    var currentPage = 0;

    function goToPage(n) {
      if (n < 0 || n >= totalPages) return;
      document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
      var target = document.querySelector('.page[data-page="' + n + '"]');
      if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      currentPage = n;
      updateTOC();
      updateProgress();
      updateNavButtons();
      if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('open');
      }
      if (window.initPageCharts) window.initPageCharts(n);
    }

    function updateTOC() { /* 更新目录高亮 */ }
    function updateProgress() { /* 更新进度条 */ }
    function updateNavButtons() { /* 更新导航按钮和页码 */ }
    function toggleSidebar() { /* 移动端侧边栏切换 */ }

    // 键盘导航
    document.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowLeft' && currentPage > 0) goToPage(currentPage - 1);
      if (e.key === 'ArrowRight' && currentPage < totalPages - 1) goToPage(currentPage + 1);
    });

    // 初始化
    updateTOC();
    updateProgress();
    updateNavButtons();
  </script>

  <script src="assets/charts.js"></script>
</body>
</html>
```

## 章节Section模板

```html
<!-- ============ Page N: 章节名 ============ -->
<section class="page" data-page="{N}">
  <span class="page-num">第{N}章 / CHAPTER {NN}</span>
  <h2>章节标题</h2>

  <p>正文段落...</p>

  <!-- 数据来源标注 -->
  <p>关键数据[来源: 机构名, 年份]</p>

  <!-- 统计卡片 -->
  <div class="stats-row">
    <div class="stat"><div class="stat-num">$XX亿</div><div class="stat-label">描述</div></div>
  </div>

  <!-- 图表 -->
  <figure class="chart-figure">
    <figcaption>图N：图表标题</figcaption>
    <div id="chart-{name}" style="width:100%;min-height:{H}px"></div>
  </figure>

  <!-- 方法说明框 -->
  <div class="method-box">
    <div class="method-label">说明标题</div>
    <p>说明内容...</p>
  </div>

  <!-- 表格 -->
  <div class="table-wrap">
    <table>
      <thead><tr><th>列1</th><th>列2</th></tr></thead>
      <tbody>
        <tr><td>数据</td><td>数据</td></tr>
      </tbody>
    </table>
  </div>

  <!-- 卡片网格 -->
  <div class="card-grid">
    <div class="card">
      <h4>卡片标题</h4>
      <p>卡片内容</p>
      <p><span class="rating">★★★★★</span></p>
    </div>
  </div>

  <!-- 战略启示 -->
  <div class="callout">
    <div class="callout-label">战略启示</div>
    <p>基于本章分析的战略建议...</p>
  </div>

  <!-- 页面导航 -->
  <div class="page-nav">
    <a class="nav-btn nav-prev" onclick="goToPage({N-1})">← 上一章名</a>
    <span class="page-counter">{N+1} / {total}</span>
    <a class="nav-btn nav-next" onclick="goToPage({N+1})">下一章名 →</a>
  </div>
</section>
```

## 关键CSS类

| 类名 | 用途 |
|------|------|
| `.page` | 章节容器，默认 `display:none` |
| `.page.active` | 当前显示的章节，`display:block` |
| `.page.cover.active` | 封面页，`display:flex` |
| `.callout` | 战略启示框 |
| `.method-box` | 方法说明框 |
| `.card-grid` | 卡片网格容器 |
| `.card` | 单个卡片 |
| `.rating` | 星级评分 |
| `.data-src` | 数据来源标注 |
| `.chart-figure` | 图表容器 |
| `.timeline` | 时间线容器 |
| `.page-nav` | 页面底部导航 |
| `.toc-item` | 目录项 |
| `.report-footer` | 报告页脚 |

## ECharts配置规范

### charts.js 结构
```javascript
(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  // ... 其他变量

  var chartInstances = {};
  var initialized = {};

  function init{ChartName}Chart() {
    if (initialized.{name}) return;
    var el = document.getElementById('chart-{name}');
    if (!el) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });
    chart.setOption({ /* 配置 */ });
    chartInstances.{name} = chart;
    initialized.{name} = true;
    window.addEventListener('resize', function() { chart.resize(); });
  }

  // 页面-图表映射
  var pageChartMap = {
    1: initMarketChart,
    2: initValueChainChart,
    // ...
  };

  window.initPageCharts = function(pageNum) {
    if (pageChartMap[pageNum]) {
      setTimeout(function() {
        pageChartMap[pageNum]();
        Object.keys(chartInstances).forEach(function(key) {
          chartInstances[key].resize();
        });
      }, 100);
    }
  };
})();
```

### 颜色一致性规则
- **毛利率柱**：统一使用 `accent` 色
- **投资吸引力柱**：统一使用 `accent2` 色
- **标记线**：使用 `accent2` 色虚线
- **图例颜色**：必须与对应系列柱状图颜色一致
- **不要使用function动态着色**（会导致图例与柱状图颜色不一致）

## 常见错误防范

| 错误 | 原因 | 防范 |
|------|------|------|
| 图表显示两次 | chart div包含缓存的SVG | 确保div为空：`<div id="chart-x" style="..."></div>` |
| 后续章节不显示 | chart div后有多余`</div>` | 仔细检查每个figure的标签闭合 |
| 初始页面错误 | active类在错误page上 | 确保只有page 0有active类 |
| 进度条错误 | totalPages与实际页数不符 | 检查totalPages变量值 |
| 页码错误 | page-counter文本硬编码 | 使用JS动态更新 |
| 图例颜色不匹配 | 使用function动态着色 | 使用固定颜色字符串 |
