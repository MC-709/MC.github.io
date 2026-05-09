/**
 * 在线生活小工具合集 — 公共脚本
 * 包含：移动端菜单切换、Toast 提示、通用工具函数
 */

document.addEventListener('DOMContentLoaded', function () {

  // ========== 移动端菜单切换 ==========
  var menuToggle = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    // 点击页面其他区域关闭菜单
    document.addEventListener('click', function (e) {
      if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }

  // ========== 高亮当前激活的导航链接 ==========
  var currentPath = window.location.pathname;
  var allNavLinks = document.querySelectorAll('.nav-links a');
  allNavLinks.forEach(function (link) {
    if (currentPath.indexOf(link.getAttribute('href')) !== -1 && link.getAttribute('href') !== '../index.html' && link.getAttribute('href') !== 'index.html') {
      link.classList.add('active');
    }
    // 首页特殊处理
    if ((currentPath === '/' || currentPath.endsWith('index.html') || currentPath.endsWith('tools-site/') || currentPath.endsWith('tools-site/index.html')) && (link.getAttribute('href') === 'index.html' || link.getAttribute('href') === './index.html')) {
      link.classList.add('active');
    }
  });

  // ========== Toast 提示函数（挂载到 window） ==========
  window.showToast = function (msg, type) {
    type = type || 'info';
    var toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.className = 'toast ' + type + ' show';
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(function () {
      toast.classList.remove('show');
    }, 2000);
  };

  // ========== 格式化文件大小 ==========
  window.formatFileSize = function (bytes) {
    if (bytes === 0) return '0 B';
    var units = ['B', 'KB', 'MB', 'GB'];
    var i = Math.floor(Math.log(bytes) / Math.log(1024));
    return (bytes / Math.pow(1024, i)).toFixed(2) + ' ' + units[i];
  };

  // ========== 防抖函数 ==========
  window.debounce = function (fn, delay) {
    var timer = null;
    return function () {
      var context = this;
      var args = arguments;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(context, args);
      }, delay);
    };
  };
});
