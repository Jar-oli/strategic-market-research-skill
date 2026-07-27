/**
 * ECharts 图表配置模板
 * 
 * 使用说明：
 * 1. 复制本文件到 {市场名称}-调研手册/assets/charts.js
 * 2. 根据实际章节内容修改图表配置
 * 3. 颜色变量从CSS获取，确保与全局样式一致
 * 4. 每个图表函数遵循"检查是否已初始化"模式，避免重复渲染
 * 
 * 颜色一致性规则：
 * - 毛利率柱：统一使用 accent 色
 * - 投资吸引力柱：统一使用 accent2 色
 * - 标记线：使用 accent2 色虚线
 * - 不要使用 function 动态着色（会导致图例与柱状图颜色不一致）
 */

(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var accentLight = style.getPropertyValue('--accent-light').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var success = style.getPropertyValue('--success').trim();
  var warn = style.getPropertyValue('--warn').trim();

  var chartInstances = {};
  var initialized = {};

  // === 通用配置 ===
  var commonGrid = {
    left: '8%', right: '8%', top: '15%', bottom: '12%'
  };
  var commonAxisLabel = { color: muted, fontSize: 11 };
  var commonAxisLine = { lineStyle: { color: rule } };

  // =============================================
  // 图表1：市场规模柱状图 + 融资趋势折线图（双轴）
  // 适用章节：01 市场现状与竞争格局
  // =============================================
  function initMarketChart() {
    if (initialized.market) return;
    var el = document.getElementById('chart-market');
    if (!el) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });
    chart.setOption({
      tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
      legend: { 
        data: ['市场规模(亿美元)', '融资总额(亿美元)'],
        bottom: 0,
        textStyle: { color: muted, fontSize: 11 }
      },
      grid: commonGrid,
      xAxis: {
        type: 'category',
        data: ['2023', '2024', '2025', '2026E', '2027E', '2028E'],
        axisLabel: commonAxisLabel,
        axisLine: commonAxisLine
      },
      yAxis: [
        {
          type: 'value', name: '市场规模',
          axisLabel: commonAxisLabel,
          axisLine: commonAxisLine,
          splitLine: { lineStyle: { color: rule, type: 'dashed' } }
        },
        {
          type: 'value', name: '融资总额',
          axisLabel: commonAxisLabel,
          axisLine: commonAxisLine,
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: '市场规模(亿美元)',
          type: 'bar',
          data: [/* TODO: 填入市场数据 */],
          itemStyle: { color: accent, borderRadius: [4, 4, 0, 0] },
          barWidth: '40%'
        },
        {
          name: '融资总额(亿美元)',
          type: 'line',
          yAxisIndex: 1,
          data: [/* TODO: 填入融资数据 */],
          itemStyle: { color: accent2 },
          lineStyle: { width: 3, color: accent2 },
          symbol: 'circle', symbolSize: 8,
          smooth: true
        }
      ]
    });
    chartInstances.market = chart;
    initialized.market = true;
    window.addEventListener('resize', function() { chart.resize(); });
  }

  // =============================================
  // 图表2：价值链迁移折线图 + 50%利润分水岭标记线
  // 适用章节：02 产业价值链迁移
  // =============================================
  function initValueChainChart() {
    if (initialized.valueChain) return;
    var el = document.getElementById('chart-valuechain');
    if (!el) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });
    chart.setOption({
      tooltip: { trigger: 'axis' },
      legend: {
        data: ['价值层级(毛利率%)'],
        bottom: 0,
        textStyle: { color: muted, fontSize: 11 }
      },
      grid: commonGrid,
      xAxis: {
        type: 'category',
        data: ['2020', '2022', '2024', '2026E', '2028E'],
        axisLabel: commonAxisLabel,
        axisLine: commonAxisLine
      },
      yAxis: {
        type: 'value', name: '毛利率(%)',
        min: 0, max: 100,
        axisLabel: commonAxisLabel,
        axisLine: commonAxisLine,
        splitLine: { lineStyle: { color: rule, type: 'dashed' } }
      },
      series: [
        {
          name: '价值层级(毛利率%)',
          type: 'line',
          data: [/* TODO: 填入各时期利润中心毛利率 */],
          itemStyle: { color: accent },
          lineStyle: { width: 3, color: accent },
          symbol: 'circle', symbolSize: 8,
          markLine: {
            symbol: 'none',
            data: [{
              yAxis: 50,
              lineStyle: { color: accent2, type: 'dashed', width: 2 },
              label: {
                formatter: '利润分水岭 (50%)',
                color: accent2,
                fontSize: 11,
                position: 'insideEndTop'
              }
            }]
          },
          areaStyle: {
            color: {
              type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(26,107,142,0.2)' },
                { offset: 1, color: 'rgba(26,107,142,0)' }
              ]
            }
          }
        }
      ]
    });
    chartInstances.valueChain = chart;
    initialized.valueChain = true;
    window.addEventListener('resize', function() { chart.resize(); });
  }

  // =============================================
  // 图表3：利润池横向柱状图双轴（毛利率 + 投资吸引力）
  // 适用章节：03 利润池分析
  // 颜色规范：毛利率用accent，投资吸引力用accent2
  // =============================================
  function initProfitPoolChart() {
    if (initialized.profitPool) return;
    var el = document.getElementById('chart-profitpool');
    if (!el) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });
    chart.setOption({
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: {
        data: ['毛利率(%)', '投资吸引力(/5)'],
        bottom: 0,
        textStyle: { color: muted, fontSize: 11 }
      },
      grid: { left: '20%', right: '8%', top: '10%', bottom: '15%' },
      xAxis: [
        {
          type: 'value', name: '毛利率(%)',
          min: 0, max: 100,
          axisLabel: commonAxisLabel,
          axisLine: commonAxisLine,
          splitLine: { lineStyle: { color: rule, type: 'dashed' } }
        },
        {
          type: 'value', name: '投资吸引力',
          min: 0, max: 5,
          axisLabel: commonAxisLabel,
          axisLine: commonAxisLine,
          splitLine: { show: false }
        }
      ],
      yAxis: {
        type: 'category',
        data: [/* TODO: 填入各环节名称，如 '录音硬件','基础ASR','AI分析/评分','智能Agent','知识库/流程' */],
        axisLabel: commonAxisLabel,
        axisLine: commonAxisLine
      },
      series: [
        {
          name: '毛利率(%)',
          type: 'bar',
          data: [/* TODO: 填入各环节毛利率 */],
          // 固定颜色，不用function动态着色
          itemStyle: { color: accent, borderRadius: [0, 4, 4, 0] }
        },
        {
          name: '投资吸引力(/5)',
          type: 'bar',
          xAxisIndex: 1,
          data: [/* TODO: 填入各环节投资吸引力评分 */],
          // 固定颜色，不用function动态着色
          itemStyle: { color: accent2, borderRadius: [0, 4, 4, 0] }
        }
      ]
    });
    chartInstances.profitPool = chart;
    initialized.profitPool = true;
    window.addEventListener('resize', function() { chart.resize(); });
  }

  // =============================================
  // 图表4：蓝海机会散点图（成熟度 vs 成长潜力）
  // 适用章节：10 空白市场（蓝海机会）
  // =============================================
  function initBlueOceanChart() {
    if (initialized.blueOcean) return;
    var el = document.getElementById('chart-blueocean');
    if (!el) return;
    var chart = echarts.init(el, null, { renderer: 'svg' });
    chart.setOption({
      tooltip: {
        trigger: 'item',
        formatter: function(params) {
          return '<b>' + params.data[3] + '</b><br/>' +
                 '成熟度: ' + params.data[0] + '/5<br/>' +
                 '成长性: ' + params.data[1] + '/5<br/>' +
                 '市场规模: ' + params.data[2];
        }
      },
      grid: { left: '10%', right: '10%', top: '10%', bottom: '15%' },
      xAxis: {
        type: 'value', name: '市场成熟度',
        min: 0, max: 5,
        axisLabel: commonAxisLabel,
        axisLine: commonAxisLine,
        splitLine: { lineStyle: { color: rule, type: 'dashed' } }
      },
      yAxis: {
        type: 'value', name: '成长潜力',
        min: 0, max: 5,
        axisLabel: commonAxisLabel,
        axisLine: commonAxisLine,
        splitLine: { lineStyle: { color: rule, type: 'dashed' } }
      },
      series: [
        {
          type: 'scatter',
          symbolSize: function(data) { return Math.sqrt(data[2]) * 15 + 20; },
          data: [
            // [成熟度, 成长性, 市场规模权重, '名称']
            // TODO: 填入细分市场数据
          ],
          itemStyle: {
            color: accent,
            opacity: 0.7,
            borderColor: accent,
            borderWidth: 2
          },
          label: {
            show: true,
            position: 'top',
            formatter: function(params) { return params.data[3]; },
            color: muted,
            fontSize: 10
          },
          markArea: {
            silent: true,
            itemStyle: { color: 'rgba(232,129,74,0.08)' },
            data: [[
              { xAxis: 2.5, yAxis: 3.5 },
              { xAxis: 5, yAxis: 5 }
            ]]
          },
          markLine: {
            silent: true,
            symbol: 'none',
            lineStyle: { color: accent2, type: 'dashed', width: 1 },
            data: [
              { xAxis: 2.5, label: { show: false } },
              { yAxis: 3.5, label: { show: false } }
            ]
          }
        }
      ]
    });
    chartInstances.blueOcean = chart;
    initialized.blueOcean = true;
    window.addEventListener('resize', function() { chart.resize(); });
  }

  // =============================================
  // 页面-图表映射表
  // key = 页码（与data-page对应），value = 图表初始化函数
  // =============================================
  var pageChartMap = {
    // 1: initMarketChart,        // 第一章：市场现状
    // 2: initValueChainChart,    // 第二章：价值链迁移
    // 3: initProfitPoolChart,    // 第三章：利润池分析
    // 10: initBlueOceanChart,    // 第十章：蓝海机会
    // 根据实际章节增减映射
  };

  // =============================================
  // 页面切换时初始化对应图表
  // =============================================
  window.initPageCharts = function(pageNum) {
    if (pageChartMap[pageNum]) {
      setTimeout(function() {
        pageChartMap[pageNum]();
        // resize all existing charts
        Object.keys(chartInstances).forEach(function(key) {
          if (chartInstances[key]) chartInstances[key].resize();
        });
      }, 100);
    }
  };

})();
