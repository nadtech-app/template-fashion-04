F1GENZ.Collection = {
  selectedSortby: null,
  filter: new NAD.SearchFilter(),
  init: function () {
    this.firstAddCol();
    this.action();
    if (!window.location.href.includes('?utm')) this.filterCurrent();
    this.vertical();
  },
  firstAddCol: function () {
    var self = this;
    var colId = $('.main-collection').data('id');
    if (colId > 0) self.filter.addValue('collection', 'collections', colId, 'AND');
  },
  vertical: function () {
    $('body').on('click', '.shop-filter h4', function () {
      $(this).parent().toggleClass('active');
      $(this).parent().siblings().removeClass('active');
      if ($(window).width() <= 1024) $(this).next().slideToggle();
    });
  },
  action: function () {
    var self = this;

    $('body').on('click', '.shop-filter-mobile-btn button[data-type="shop-filter-mobile-btn"]', function () {
      $('body, html').toggleClass('open-noscroll open-overplay open-filter-mobile');
    });
    $('body').on(
      'click',
      'button[data-type="close-filter-mobile"], button[data-type="shop-filter-mobile-close"], .f1genz-genz-collection__filter-close',
      function (e) {
        e.preventDefault();
        $('body, html').removeClass('open-noscroll open-overplay open-filter-mobile');
      },
    );

    $('body').on('change', '.shop-sort-by select', function (e) {
      e.preventDefault();
      self.selectedSortby = $('.shop-sort-by select').val();
      self.buildQuery(1);
    });

    $('body').on('click', '.shop-filter-choose label button[data-type="shop-filter-choose-remove"]', function () {
      $('.shop-filter .shop-filter-list .shop-filter-item input:checked').prop('checked', false);
      self.filter = new NAD.SearchFilter();
      self.firstAddCol();
      self.renderChoosen('reset');
      self.buildQuery(1);
    });

    $('body').on('click', '.shop-filter-choose .shop-filter-choose-data li, .shop-filter-choose li', function () {
      var group = $(this).attr('data-group');
      var field = $(this).attr('data-field');
      var value = $(this).attr('data-value');
      var operator = $(this).attr('data-operator');
      if (!group) return;
      $(
        '.shop-filter .shop-filter-list .shop-filter-item input[data-group="' +
          group +
          '"][data-field="' +
          field +
          '"][value="' +
          value +
          '"][data-operator="' +
          operator +
          '"]',
      ).trigger('click');
    });

    $('body').on('click', '.shop-filter .shop-filter-list .shop-filter-item input', function () {
      if ($(this).attr('data-group') === 'price' || $(this).attr('data-type') === 'price') {
        if ($(this).is(':checked')) {
          var selfInput = this;
          $(this)
            .closest('.shop-filter-list')
            .find('input')
            .not(selfInput)
            .each(function () {
              if (!$(this).is(':checked')) return;
              var g = $(this).attr('data-group');
              var f = $(this).attr('data-field');
              var v = $(this).attr('value');
              var o = $(this).attr('data-operator');
              var t = $(this).attr('data-text');
              $(this).prop('checked', false);
              self.filter.deleteValue(g, f, v, o);
              self.renderChoosen('delete', g, f, v, o, t);
            });
        }
      }
      var group = $(this).attr('data-group');
      var field = $(this).attr('data-field');
      var value = $(this).attr('value');
      var operator = $(this).attr('data-operator');
      var text = $(this).attr('data-text');
      if (!$(this).is(':checked')) {
        self.filter.deleteValue(group, field, value, operator);
        self.renderChoosen('delete', group, field, value, operator, text);
      } else {
        self.filter.addValue(group, field, value, operator);
        self.renderChoosen('add', group, field, value, operator, text);
      }
      self.buildQuery(1);
    });

    $('body').on('click', '.shop-pagination.filter a', function (e) {
      e.preventDefault();
      var choosenPage = $(this).attr('data-page');
      self.buildQuery(choosenPage);
    });
  },
  buildQuery: function (page) {
    var self = this;
    self.filter.search({
      view: 'filter',
      page: page,
      sortby: self.selectedSortby,
      success: function (data) {
        $('.main-collection .main-collection-data').html('').append(data);
        $('.shop-pagination').addClass('filter');
        self.pushCurrentFilterState({ sortby: self.selectedSortby, page: page });
        if (window.F1GENZ && F1GENZ.Helper && typeof F1GENZ.Helper.updateWCS === 'function') {
          F1GENZ.Helper.updateWCS(
            'list_wishlist',
            null,
            '.shop-wishlist-modal .shop-wishlist-modal-body',
            'item_small',
            null,
          );
        }
      },
    });
  },
  renderChoosen: function (type, group, field, value, operator, text) {
    var $choose = $('.shop-filter-choose');
    if (type == 'add') {
      var htmlRender =
        '<li data-group="' +
        group +
        '" data-field="' +
        field +
        '" data-value="' +
        value +
        '" data-operator="' +
        operator +
        '"><span class="shop-filter-choose-label">' +
        text +
        '</span><span class="shop-filter-choose-x" aria-hidden="true">×</span></li>';
      $choose.find('.shop-filter-choose-data').append(htmlRender);
      $choose.addClass('is-open').removeAttr('hidden').attr('aria-hidden', 'false').slideDown();
    } else if (type == 'delete') {
      $choose
        .find(
          '.shop-filter-choose-data li[data-group="' +
            group +
            '"][data-field="' +
            field +
            '"][data-value="' +
            value +
            '"][data-operator="' +
            operator +
            '"]',
        )
        .remove();
      if ($choose.find('.shop-filter-choose-data li').length == 0) {
        $choose.removeClass('is-open').attr('hidden', 'hidden').attr('aria-hidden', 'true').slideUp();
      }
    } else {
      $choose.find('.shop-filter-choose-data li').remove();
      $choose.removeClass('is-open').attr('hidden', 'hidden').attr('aria-hidden', 'true').slideUp();
    }
  },
  pushCurrentFilterState: function (options) {
    var self = this;
    if (!options) options = {};
    $('.shop-sort-by select').val(options.sortby);
    var url = self.filter.buildSearchUrl(options);
    var queryString = url.indexOf('?') >= 0 ? url.slice(url.indexOf('?')) : url;
    window.history.pushState({ turbolinks: true, url: queryString }, null, queryString);
  },
  filterCurrent: function () {
    var self = this;
    var isFilter = false;
    var url = window.location.href;
    var queryString = decodeURI(window.location.search);
    var filters = queryString.match(/\(.*?\)/g);
    var page = 0;
    if (queryString) {
      isFilter = true;
      $.urlParam = function (name) {
        var results = new RegExp('[?&]' + name + '=([^&#]*)').exec(window.location.href);
        return results ? results[1] : 0;
      };
      page = $.urlParam('page');
    }
    if (filters && filters.length > 0) {
      filters.forEach(function (item) {
        item = item.replace(/\(\(/g, '(');
        $(".shop-filter input[value='" + item + "']").trigger('click');
      });
      isFilter = true;
    }
    var sortOrder = self.getParameter(url, 'sortby');
    if (sortOrder) {
      self.selectedSortby = sortOrder;
      $('.shop-sort-by select').val(sortOrder);
    }
    if (isFilter) {
      self.buildQuery(page);
    }
  },
  getParameter: function (url, name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)'),
      results = regex.exec(url);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
  },
};
window.noPS && F1GENZ.Collection.init();
