window.F1GENZ = window.F1GENZ || {};
F1GENZ.Article = {
	init: function(){
		this.TOC();
		this.proIn();
		this.sidebar();
		this.share();
		this.relatedSlider();
	},
	/* Related posts: luôn F1GENZ.Helper.productSlider — 2 bài / hàng (desktop), 1 (mobile) */
	relatedSlider: function(){
		if(typeof jQuery === 'undefined' || !F1GENZ.Helper || !F1GENZ.Helper.productSlider) return;
		var $slider = jQuery('[data-f1genz-related-slider]');
		if(!$slider.length) return;
		if(typeof jQuery.fn.slick !== 'function') return;
		if($slider.hasClass('slick-initialized')) return;

		var count = parseInt($slider.attr('data-f1genz-related-count'), 10) || $slider.children().length;
		if(count < 2) return;

		var showDesk = Math.min(2, count);
		var showTab = Math.min(2, count);
		var showMob = 1;

		F1GENZ.Helper.productSlider($slider, showDesk, showTab, showMob, showMob, {
			arrows: true,
			dots: false,
			infinite: count > showDesk,
			autoplay: false,
			speed: 420,
			cssEase: 'ease',
			touchThreshold: 80,
			adaptiveHeight: false,
			lockSlides: false,
			prevArrow: "<button type='button' class='slick-prev f1genz-genz-slick-arrow f1genz-genz-article__related-arrow' aria-label='Bài trước'><i class='fa fa-chevron-left' aria-hidden='true'></i></button>",
			nextArrow: "<button type='button' class='slick-next f1genz-genz-slick-arrow f1genz-genz-article__related-arrow' aria-label='Bài sau'><i class='fa fa-chevron-right' aria-hidden='true'></i></button>",
			responsive: [
				{
					breakpoint: 992,
					settings: {
						slidesToShow: showTab,
						slidesToScroll: 1,
						infinite: count > showTab,
						adaptiveHeight: false
					}
				},
				{
					breakpoint: 576,
					settings: {
						slidesToShow: showMob,
						slidesToScroll: 1,
						infinite: count > 1,
						adaptiveHeight: false
					}
				}
			]
		});
	},
	TOC: function(){
		if($('.main-article-menu').length > 0 && $('.main-article-content').length > 0){
			var catalog = '';
			var count_h2 = 0;
			var count_h3 = 0;
			$('.main-article-content').find('h2, h3').each(function(i){
				var tag = (this.tagName || '').toLowerCase();
				var text = $.trim($(this).text() || '').replace(/\s+/g, ' ');
				if(!text) return;
				$(this).attr('data-id', 'catalog' + i);
				if(tag === 'h2'){
					count_h2 += 1;
					count_h3 = 0;
					catalog += '<button type="button" class="main-article-menu-data-parent f1genz-genz-article__toc-item is-h2" data-id="catalog' + i + '"><strong>' + text + '</strong></button>';
				}else{
					count_h3 += 1;
					var prefix = count_h2 > 0 ? (count_h2 + '.' + count_h3) : String(count_h3);
					catalog += '<button type="button" class="main-article-menu-data-child f1genz-genz-article__toc-item is-h3" data-id="catalog' + i + '"><span class="f1genz-genz-article__toc-num">' + prefix + '.</span><strong>' + text + '</strong></button>';
				}
			});
			$('.main-article-menu .main-article-menu-data').each(function(){
				if(catalog){
					$(this).html(catalog);
				}else{
					$(this).html('<p class="f1genz-genz-article__toc-empty">Nội dung đang được cập nhật</p>');
				}
			});
			$('body').off('click.f1genzArticleToc').on('click.f1genzArticleToc', '.main-article-menu-data-parent, .main-article-menu-data-child, .f1genz-genz-article__toc-item', function(e){
				e.preventDefault();
				var id = $(this).attr('data-id');
				var $target = $('.main-article-content [data-id="' + id + '"]');
				if(!$target.length) return;
				$('html, body').stop().animate({
					scrollTop: $target.offset().top - 120
				}, 500, 'swing');
				$('.main-article-share-cta').removeClass('show');
				$('body, html').removeClass('open-noscroll open-overplay open-article-menu open-share');
			});
			$('body').off('click.f1genzArticleTocToggle').on('click.f1genzArticleTocToggle', '.main-article-menu:not(.sidebar) .f1genz-genz-article__toc-title, .main-article-menu:not(.sidebar) label', function(){
				var $data = $(this).closest('.main-article-menu').find('.main-article-menu-data').first();
				$data.slideToggle(280, 'swing');
			});
			$('body').off('click.f1genzArticleTocBtn').on('click.f1genzArticleTocBtn', '.main-article-share-cta[data-type="main-article-share-menu"]', function(e){
				e.preventDefault();
				// Mobile: chỉ scroll tới mục lục mobile — không bật overlay / sidebar desktop
				var $mobile = $('.f1genz-genz-article__toc-mobile');
				if ($mobile.length && window.matchMedia('(max-width: 991px)').matches) {
					$('html, body').stop().animate({
						scrollTop: $mobile.offset().top - 100
					}, 350, 'swing');
					$mobile.find('.main-article-menu-data').show();
					return;
				}
				if ($mobile.length) {
					$('html, body').stop().animate({
						scrollTop: $mobile.offset().top - 100
					}, 350, 'swing');
					return;
				}
				// Desktop fallback
				$('body, html').toggleClass('open-article-menu');
			});
		}
	},
	proIn: function(){
		var options = {
			collections: [],
			products: [],
		};
		var normalizeResourcePath = function(raw){
			try{
				if(!raw) return '';
				var value = (raw + '').trim();
				if(value.indexOf('/collections/') === 0 || value.indexOf('/products/') === 0){
					return value.split('?')[0];
				}
				if(value.indexOf('http://') === 0 || value.indexOf('https://') === 0 || value.indexOf('//') === 0){
					var parsed = new URL(value, window.location.origin);
					if(parsed.pathname.indexOf('/collections/') === 0 || parsed.pathname.indexOf('/products/') === 0){
						return parsed.pathname;
					}
				}
				return value;
			}catch(e){
				return raw;
			}
		};
		var parseFunc = function(data, pro, col, startTag, endTag){
			try{
				var items = data.split(startTag);
				var optionPro = [];
				var optionCol = [];
				$.each(items, function(index, item){
					if(item.indexOf(endTag) !== -1){
						var query = item.split(endTag);
						if(query[0].indexOf('products') !== -1) optionPro.push(query[0]);
						if(query[0].indexOf('collections') !== -1) optionCol.push(query[0]);
					}
				})
				options[pro] = optionPro;
				options[col] = optionCol;
			}catch(e){}
		};
		var data = (window.F1GENZ_vars && window.F1GENZ_vars.article && window.F1GENZ_vars.article.data) || '';
		if (typeof data !== 'string') data = '';
		if (data && data !== 'null' && data.length > 0) {
			parseFunc(data, 'products', 'collections', '[', ']');
		}
		if(options.collections.length > 0){
			$.each(options.collections, function(i, v){
				var resolvedPath = normalizeResourcePath(v);
				if(!resolvedPath || resolvedPath.indexOf('/collections/') !== 0) return;
				try{
					$.ajax({
						type: "GET",
						url: `${resolvedPath}?view=article`,
						async: false,
						success: function(data){
							if(data.length > 0){
								var target = $(`.main-article-content p:contains('[${v}]'), .main-article-content p:contains('[${resolvedPath}]')`);
								target.wrap(`<div class="superContent-collection-parent" data-stt="${ i }"></div>`).parent().append(data);
								$('.superContent-collection-parent').find('> p').remove();
								F1GENZ.Helper.productSlider(`.superContent-collection-parent[data-stt="${ i }"] .superContent-collection`, 3, 3, 2, 1.25);
							}
						}
					});
				}catch(e){}
			})
		}
		if(options.products.length > 0){
			$.each(options.products, function(i, v){
				var resolvedPath = normalizeResourcePath(v);
				if(!resolvedPath || resolvedPath.indexOf('/products/') !== 0) return;
				try{
					$.ajax({
						type: "GET",
						url: `${resolvedPath}?view=article`,
						async: false,
						success: function(data){
							var target = $(`.main-article-content p:contains('[${v}]'), .main-article-content p:contains('[${resolvedPath}]')`);
							target.wrap("<div class='superContent-product-parent'></div>").parent().append(data);
							$('.superContent-product-parent').find('> p').remove();
						}
					})
				}catch(e){}
			})
		}
	},
	sidebar: function(){
		$('body').on('click', '.main-article .main-article-right .main-article-right-menu .main-article-right-menu-data .hasChild > a span', function(e){
			e.preventDefault();
			$(this).parent().toggleClass('active');
			$(this).parent().next().slideToggle();
		})
	},
	share: function(){
		// Popover chia sẻ: class is-open trên popup + open-share trên body (không full-page overlay)
		var closeShare = function () {
			$('body, html').removeClass('open-noscroll open-overplay open-share open-article-menu');
			$('.main-article-share-popup, .f1genz-genz-article__share-popup').removeClass('is-open show');
		};
		$('body').off('click.genzArticleShare').on('click.genzArticleShare', '[data-type="main-article-share-open-popup"]', function(e){
			e.preventDefault();
			e.stopPropagation();
			var $popup = $(this).siblings('.main-article-share-popup, .f1genz-genz-article__share-popup');
			if (!$popup.length) {
				$popup = $(this).closest('.main-article-share, .f1genz-genz-article__tools').find('.main-article-share-popup, .f1genz-genz-article__share-popup');
			}
			var opening = !$popup.hasClass('is-open') && !$('body').hasClass('open-share');
			closeShare();
			if (opening) {
				$('body, html').addClass('open-share');
				$popup.addClass('is-open show');
			}
		});
		$('body').off('click.genzArticleShareOut').on('click.genzArticleShareOut', function(e){
			if (!$('body').hasClass('open-share')) return;
			if ($(e.target).closest('.main-article-share-popup, .f1genz-genz-article__share-popup, [data-type="main-article-share-open-popup"]').length) return;
			closeShare();
		});
		$('body').off('keydown.genzArticleShareEsc').on('keydown.genzArticleShareEsc', function(e){
			if (e.key === 'Escape' || e.keyCode === 27) closeShare();
		});
		$('body').on('click', '[data-type="main-article-share-comment"]', function(e){
			e.preventDefault();
			var $c = $('.main-article-comment, .f1genz-genz-article__comments, #comments').first();
			if (!$c.length) return;
			$("html, body").stop().animate({
				scrollTop: $c.offset().top - 150
			}, 1000, 'swing');
		});
		$('body').on('click', '[data-type="main-article-share-font"]', function(e){
			e.preventDefault();
			var that = $('.main-article-content');
			switch (+that.attr('data-size')){
				case 16:
					that.attr({ "data-size": 20, "style": "--share_font:" + 20 + "px" });
					break;
				case 20:
					that.attr({ "data-size": 24, "style": "--share_font:" + 24 + "px" });
					break;
				case 24:
					that.attr({ "data-size": 16, "style": "--share_font:" + 16 + "px" });
					break;
				default: break;
			}
		})
		$('body').on('click', '[data-type="main-article-share-copy"]', function(){
			var $btn = $(this);
			var textBox = document.getElementById("main-article-share-copy");
			if (!textBox) return;
			try {
				textBox.select();
				textBox.setSelectionRange(0, 99999);
				document.execCommand("copy");
			} catch (err) {}
			$btn.text('Đã sao chép');
			setTimeout(function(){
				$btn.text('Sao chép');
			}, 3000);
		});
	}
};
if (typeof f1genzPS !== 'undefined' && window.noPS && window.F1GENZ && F1GENZ.Article) {
	F1GENZ.Article.init();
}
