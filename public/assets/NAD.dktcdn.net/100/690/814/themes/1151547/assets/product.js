F1GENZ.Product = {
	/* Skip gallery swap on first OptionSelectors paint — keeps product image #1 stable (no flash to variant image). */
	_galleryInteractive: false,
	init: function(){
		let self = this;
		self._galleryInteractive = false;
		self.gallery();
		self.zoom();
		self.changeOption();
		self.render();
		self.setStatusVariants();
		self.checkOptionFirst();
		self.addCart();
		self.stickyAtc();
		self.fsale();
		self.shortDes();
		self.content();
		self.sharing();
		self.relate();
		self.preOrder();
		// Enable variant→gallery linking after initial selectors settle
		window.setTimeout(function(){
			self._galleryInteractive = true;
			// Ensure first thumb marked active to match hero
			var $first = $('.main-product-feature-thumbs a').first();
			if($first.length && !$('.main-product-feature-thumbs a.active').length){
				$first.addClass('active');
			}
		}, 80);
		if($('.main-product-seen').length > 0){
			F1GENZ.Helper.updateWCS(
				'list_viewed',
				window.F1GENZ_vars.product.data.alias,
				'.main-product-seen .main-product-seen-data',
				'viewed',
				'set'
			);
		};
	},
	shortDes: function(){
		$("body").on("click", ".main-product-short a", function(e){
			e.preventDefault();
			$("body, html").animate({
				scrollTop: $(".main-product-description").offset().top
			})
		})
	},
	fsale: function(){
		var doneTime = (hours, minutes, seconds) => {
			var html = `<span class="hours"><b>${hours}</b><strong>Giờ</strong></span><span class="minutes"><b>${minutes}</b><strong>Phút</strong></span><span class="seconds"><b>${seconds}</b><strong>Giây</strong></span>`;
			return html;
		}
		try{
			if(window.F1GENZ_vars.shop.featured.super_fs.all_day){
				var now_date = moment(new Date()).format("DD/MM/YYYY");
				$('.main-product-fsale [data-start][data-end]').each(function(){
					var init_timeS = moment(F1GENZ.Helper.formatTime($(this).attr('data-start'))).format("HH:mm:ss");
					var finish_dateS = `${now_date} ${init_timeS}`;
					$(this).attr('data-start', finish_dateS);

					var init_timeE = moment(F1GENZ.Helper.formatTime($(this).attr('data-end'))).format("HH:mm:ss");
					var finish_dateE = `${now_date} ${init_timeE}`;
					$(this).attr('data-end', finish_dateE);
				})
			}
			$('.main-product-fsale-countdown').each(function(i, v){
				var $that = $(this);
				var timeS_Attr = $(this).attr('data-start');
				var timeE_Attr = $(this).attr('data-end');
				if(timeS_Attr && timeE_Attr){
					var timeS = F1GENZ.Helper.formatTime(timeS_Attr);
					var timeE = F1GENZ.Helper.formatTime(timeE_Attr);
					var now = new Date().getTime();

					var distanceS = timeS - now;
					distanceS < 0 && $that.parent().addClass('started').find('label').text('Kết thúc sau');

					var distanceE = timeE - now;
					distanceE > 0 && $that.parents('.main-product-fsale').show();
				}
			})
			$('.main-product-fsale').each(function(i, v){
				var $that = $(this);
				var countdown = setInterval(function() {
					if(!$that.hasClass('started')){
						var timeAttr = $that.find('[data-start][data-end]').attr('data-start');
					}else{
						var timeAttr = $that.find('[data-start][data-end]').attr('data-end');
					}
					if(timeAttr){
						var now = new Date().getTime();
						var time = F1GENZ.Helper.formatTime(timeAttr);
						var distance = time - now;
						var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
						var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
						var seconds = Math.floor((distance % (1000 * 60)) / 1000);
						$that.find('[data-start][data-end]').html(doneTime((hours < 10 ? '0' + hours : hours), (minutes < 10 ? '0' + minutes : minutes), (seconds < 10 ? '0' + seconds : seconds)))
						if (distance < 0) {
							clearInterval(countdown);
							$that.find('[data-start][data-end]').html(doneTime("00", "00", "00"));
						}
					}
				}, 1000);
			});
		}catch(e){}
	},
	addCart: function(){
		$('body').on('click', 'button[data-type="main-product-add"]', function(){
			if ($(this).prop('disabled') || $(this).hasClass('f1genz-genz-product__add--contact')) return;
			F1GENZ.Helper.updateCart("add", $('.main-product #main-product-select').val(), +$('.main-product [name="quantity"]').val());
		})
	},
	/* Mobile sticky ATC — show when main purchase CTA leaves viewport */
	stickyAtc: function(){
		var bar = document.querySelector('[data-f1genz-sticky-atc]');
		var watch = document.querySelector('[data-f1genz-atc-block], [data-f1genz-main-atc]');
		if(!bar || !watch) return;

		var syncFabRail = function(show){
			/* Drive livechat + back-to-top bottoms via CSS var (see product.scss / main.scss) */
			if(show){
				var h = Math.ceil((bar.querySelector('.f1genz-genz-product__sticky-atc-inner') || bar).getBoundingClientRect().height) || 72;
				document.body.style.setProperty('--f1genz-sticky-atc-h', h + 'px');
			}else{
				document.body.style.setProperty('--f1genz-sticky-atc-h', '0px');
			}
		};

		var setVisible = function(show){
			if(show){
				bar.classList.add('is-visible');
				bar.setAttribute('aria-hidden', 'false');
				document.body.classList.add('f1genz-sticky-atc-on');
				/* measure after paint so height is accurate for FAB stack */
				requestAnimationFrame(function(){ syncFabRail(true); });
			}else{
				bar.classList.remove('is-visible');
				bar.setAttribute('aria-hidden', 'true');
				document.body.classList.remove('f1genz-sticky-atc-on');
				syncFabRail(false);
			}
		};

		if(typeof IntersectionObserver === 'undefined'){
			var onScroll = function(){
				if(window.innerWidth > 991){ setVisible(false); return; }
				var rect = watch.getBoundingClientRect();
				setVisible(rect.bottom < 80);
			};
			window.addEventListener('scroll', onScroll, { passive: true });
			window.addEventListener('resize', onScroll);
			onScroll();
			return;
		}

		var io = new IntersectionObserver(function(entries){
			if(window.innerWidth > 991){
				setVisible(false);
				return;
			}
			entries.forEach(function(entry){
				setVisible(!entry.isIntersecting);
			});
		}, {
			root: null,
			rootMargin: '-12px 0px 0px 0px',
			threshold: 0
		});
		io.observe(watch);

		window.addEventListener('resize', function(){
			if(window.innerWidth > 991) setVisible(false);
		});
	},
	statusVariants: {},
	statusOption1: {},
	setStatusVariants: function(){
		var self = this;
		var opsAll = [];
		var ops1 = [];
		$.each(window.F1GENZ_vars.product.data.variants, function(i, v){
			var flagOpsAll = { val:'', status:''};
			if($.inArray(v['options'], opsAll) === -1){
				flagOpsAll.val = v['options'].toString();
				flagOpsAll.status = v.available;
				opsAll.push(flagOpsAll);
			}
			if($.inArray(v['option1'], ops1) === -1){
				ops1.push(v['option1']);
			}
		});
		self.statusVariants = opsAll;
		self.statusOption1 = ops1;
	},
	checkOptionFirst: function(){
		var self = this;
		var flagClick0 = false;
		$('.main-product .product-sw-line').eq(0).find('.product-sw-select-item input').addClass('soldOut').prop('checked',false);
		$.each(self.statusOption1, function(keyC1, valC1){
			$.each(self.statusVariants, function(keyC2, valC2){
				if(String(valC2.val).indexOf(valC1) !== -1){
					if(valC2.status === true){
						$('.main-product .product-sw-select-item input[value="'+ valC1 +'"]').removeClass('soldOut');
						if(flagClick0 == false){
							$('.main-product .product-sw-select-item input[value="'+ valC1 +'"]').next().trigger('click');
							flagClick0 = true;
						}
					}
				}
			})
		});
		if(!flagClick0){
			$('.main-product .product-sw-line').eq(1).find('.product-sw-select-item input').addClass('soldOut').prop('checked',false);
			$('.main-product .product-sw-line').eq(2).find('.product-sw-select-item input').addClass('soldOut').prop('checked',false);
		}
	},
	checkAvailable: function(type, name, value){
		var self = this;
		if(name.indexOf(1) !== -1){
			$('.main-product .product-sw-line').eq(1).find('.product-sw-select-item input').addClass('soldOut').prop('checked',false);
			$('.main-product .product-sw-line').eq(2).find('.product-sw-select-item input').addClass('soldOut').prop('checked',false);
			var flagClick1 = false;
			$('.main-product .product-sw-line').eq(1).find('input').each(function(key1, val1){
				var flagOption1 = $(this).val();
				if(window.F1GENZ_vars.product.data.options.length === 3){
					$('.main-product .product-sw-line').eq(2).find('input').each(function(key1, val1){
						var flagOption2 = $(this).val();
						var flagCheck = `${value},${flagOption1},${flagOption2}`;
						$.each(self.statusVariants, function(keyC, valC){
							if(String(valC.val) === String(flagCheck) && valC.status){
								$('.main-product .product-sw-select-item input[value="'+ flagOption1 +'"]').removeClass('soldOut');
								$('.main-product .product-sw-select-item input[value="'+ flagOption2 +'"]').removeClass('soldOut');
								if(flagClick1 == false){
									$('.main-product .product-sw-select-item input[value="'+ flagOption1 +'"]').trigger('click');
									flagClick1 = true;
								}
								return false;
							}
						})
					});
				}else{
					var flagCheck = `${value},${flagOption1}`
					$.each(self.statusVariants, function(keyC, valC){
						if(String(valC.val) === String(flagCheck) && valC.status){
							$('.main-product .product-sw-select-item input[value="'+ flagOption1 +'"]').removeClass('soldOut');
							if(flagClick1 == false){
								$('.main-product .product-sw-select-item input[value="'+ flagOption1 +'"]').trigger('click');
								flagClick1 = true;
							}
							return false;
						}
					})
				}
			})
		}else if(name.indexOf(2) !== -1){
			if(window.F1GENZ_vars.product.data.options.length == 3){
				var flagClick2 = false;
				$('.main-product .product-sw-line').eq(2).find('input').each(function(key23, val3){
					var flagOption2 = $(this).val();
					var flagCheck = `${$('.main-product .product-sw-line').eq(0).find('input:checked').val()},${value},${flagOption2}`;
					$.each(self.statusVariants, function(keyC, valC){
						if(String(valC.val) === String(flagCheck) && valC.status){
							$('.main-product .product-sw-select-item input[value="'+ value +'"]').removeClass('soldOut');
							$('.main-product .product-sw-select-item input[value="'+ flagOption2 +'"]').removeClass('soldOut');
							if(flagClick2 == ''){
								$('.main-product .product-sw-select-item input[value="'+ flagOption2 +'"]').trigger('click');
								flagClick2 = true;
							}
							return false;
						}
					})
				})
			}
		}
	},
	changeOption: function(){
		var self = this;
		$('body').on('change', '.main-product .trigger-option-sw', function(e){
			e.preventDefault();
			var name = $(this).attr('data-name');
			var value = $(this).val();
			$('.main-product select[data-option='+name+'][id^="main-product-select"]').val(value).trigger('change');
			self.checkAvailable(true, name, value);
		})
	},
	render: function(){
		if(f1genzPS)
			new NAD.OptionSelectors("main-product-select", { product: window.F1GENZ_vars.product.data, onVariantSelected: this.variants });
	},
	variants: function(variant, selector){
		if(variant){
			var media = variant.featured_image || variant.image || null;
			// Only swap hero when user actually changes options — not on first OptionSelectors paint
			if(media && F1GENZ.Product._galleryInteractive){
				var src = (typeof media === 'string') ? media : (media.src || '');
				var id = (media && typeof media === 'object' && media.id) ? media.id : null;
				var $thumbs = $('.main-product .main-product-feature .main-product-feature-thumbs');
				var items = $();
				if(id) items = $thumbs.find('a[data-id="' + id + '"]').first();
				if(!items.length && id){
					var $byImgId = $thumbs.find('img[data-id="' + id + '"]').first();
					if($byImgId.length) items = $byImgId.closest('a');
				}
				if(!items.length && src){
					var file = String(src).split('?')[0].split('/').pop();
					$thumbs.find('a').each(function(){
						var $a = $(this);
						var ds = $a.attr('data-src') || '';
						var imgSrc = $a.find('img').attr('src') || '';
						var hay = ds + ' ' + imgSrc;
						if(ds === src || imgSrc === src || (file && hay.indexOf(file) !== -1)){
							items = $a;
							return false;
						}
					});
				}
				if(items.length){
					if(window.F1GENZ_vars.product.featured.style_gallery == "style3"){
						$('body, html').animate({ scrollTop: items.offset().top - 10 }, 500, 'swing');
					}else{
						if($thumbs.hasClass('slick-initialized') || $thumbs.hasClass('slick-slider')){
							var idx = parseInt(items.attr('data-index'), 10);
							if(!isNaN(idx) && idx > 0){
								$thumbs.find('.slick-slide[data-slick-index="' + (idx - 1) + '"]').trigger('click');
								if($thumbs.find('.slick-slide').not('.slick-cloned').length > 4) $thumbs.slick('slickGoTo', idx - 1);
							}else{
								items.trigger('click');
							}
						}else{
							items.trigger('click');
						}
					}
				}else if(src){
					F1GENZ.Product.setFeaturedSrc(src);
				}
			}
			window.F1GENZ_vars.product.availableOption = variant.available;
			var saleChange = Math.round(100 - (variant.price / (variant.compare_at_price / 100)));
			var salePercent = 100 - (variant.price / (variant.compare_at_price / 100));
			if(salePercent < 1) saleChange = 1;
			if(salePercent > 99) saleChange = 99;
			if(variant.price == 0){
				$('.main-product-quantity').hide();
				$('.main-product .main-product-price .main-product-price-compare').prop('hidden', true);
				$('.main-product .main-product-price .main-product-price-discount').prop('hidden', true);
				$('.main-product .main-product-price .main-product-price-this').addClass('contact').html(`<strong>${window.F1GENZ_vars.product.featured.contact_0.text}</strong>`);
			}else{
				$('.main-product-quantity').show();
				$('.main-product .main-product-price .main-product-price-this').removeClass('contact').text(NAD.formatMoney(variant.price, window.F1GENZ_vars.formatMoney));
				if(variant.compare_at_price > variant.price){
					$('.main-product .main-product-price .main-product-price-compare').text(NAD.formatMoney(variant.compare_at_price, window.F1GENZ_vars.formatMoney)).prop('hidden', false);
					$('.main-product .main-product-price .main-product-price-discount').html('Tiết kiệm ' + saleChange + '%').prop('hidden', false);
				}else{
					$('.main-product .main-product-price .main-product-price-compare').prop('hidden', true);
					$('.main-product .main-product-price .main-product-price-discount').prop('hidden', true);
				}
			}
			if(variant.sku != null && variant.sku != ""){
				$('.main-product .main-product-info .main-product-info-sku span').html(variant.sku);
			}else{
				$('.main-product .main-product-info .main-product-info-sku span').html('Đang cập nhật');
			}
			if(variant.barcode != null && variant.barcode != ""){
				$('.main-product .main-product-info .main-product-info-barcode span').html(variant.barcode);
			}else{
				$('.main-product .main-product-info .main-product-info-barcode span').html('Đang cập nhật');
			}

			var $addBtn = $('.main-product-cta button[data-type="main-product-add"]');
			var $stickyAdd = $('[data-f1genz-sticky-add][data-type="main-product-add"]');
			var $stickyPrice = $('[data-f1genz-sticky-price]');
			var syncSticky = function(){
				if(!$stickyAdd.length) return;
				$stickyAdd.prop('disabled', $addBtn.prop('disabled'));
				if($addBtn.prop('disabled')) $stickyAdd.addClass('is-disabled');
				else $stickyAdd.removeClass('is-disabled');
				var t = ($addBtn.find('strong').first().text() || '').trim();
				if(t.indexOf('Thêm') === 0) t = 'Thêm vào giỏ';
				else if(t.indexOf('Tạm hết') === 0 || t.indexOf('Hết') === 0) t = 'Hết hàng';
				else if(t.indexOf('Liên hệ') === 0) t = 'Liên hệ';
				else if(t.indexOf('Chọn') === 0) t = 'Chọn size';
				$stickyAdd.find('strong').html(t || 'Thêm vào giỏ');
				if($stickyPrice.length){
					var priceHtml = $('.main-product .main-product-price-this').first().text().trim();
					if(priceHtml) $stickyPrice.text(priceHtml);
				}
			};
			if(variant.available){
				if(variant.price !== 0){
					$('.main-product-quantity').show();
					$addBtn.prop('disabled', false).removeClass('is-disabled');
					$addBtn.find('strong').html('Thêm vào giỏ');
					$addBtn.find('span').html('Ship / pickup · sẵn sàng drop');
				}else{
					$('.main-product-quantity').hide();
					$addBtn.prop('disabled', true).addClass('is-disabled');
					$addBtn.find('strong').html('Liên hệ đặt hàng');
					$addBtn.find('span').html('Crew F1GENZ hỗ trợ ngay');
				}
			}else{
				if(variant.price !== 0){
					$('.main-product-quantity').hide();
					$addBtn.prop('disabled', true).addClass('is-disabled');
					$addBtn.find('strong').html('Tạm hết hàng');
					$addBtn.find('span').html('Báo lại khi có stock');
				}else{
					$('.main-product-quantity').hide();
					$addBtn.prop('disabled', true).addClass('is-disabled');
					$addBtn.find('strong').html('Liên hệ đặt hàng');
					$addBtn.find('span').html('Crew F1GENZ hỗ trợ ngay');
				}
			}
			syncSticky();
		}else{
			$('.main-product .main-product-price .main-product-price-compare').prop('hidden', true);
			$('.main-product .main-product-price .main-product-price-discount').prop('hidden', true);
			$('.main-product .main-product-price .main-product-price-this').addClass('contact').html(`<strong>${window.F1GENZ_vars.product.featured.contact_0.text}</strong>`);
			$('.main-product-quantity').hide();

			var $addBtn = $('.main-product-cta button[data-type="main-product-add"]');
			$addBtn.prop('disabled', true).addClass('is-disabled');
			$addBtn.find('strong').html('Chọn phân loại');
			$addBtn.find('span').html('Chọn màu / size để thêm giỏ');
			var $stickyAdd = $('[data-f1genz-sticky-add][data-type="main-product-add"]');
			$stickyAdd.prop('disabled', true).addClass('is-disabled');
			$stickyAdd.find('strong').html('Chọn size');
			window.F1GENZ_vars.product.availableOption = false;
		}
	},
	activeAvailable: function(){
		if(window.F1GENZ_vars.product.data.available){
			$.each(window.F1GENZ_vars.product.data.variants, function(i, v){
				if(v.available){
					if(v.option1 && v.option1.length > 0){
						if($('.main-product .trigger-option-sw[data-name="option1"]').is('input')){
							$('.main-product .trigger-option-sw[data-name="option1"][value="'+v.option1+'"]').trigger('click');
						}else{
							$('.main-product .trigger-option-sw[data-name="option1"]').val(v.option1).trigger('change');
						}
					}
					if(v.option2 && v.option2.length > 0){
						if($('.main-product .trigger-option-sw[data-name="option2"]').is('input')){
							$('.main-product .trigger-option-sw[data-name="option2"][value="'+v.option2+'"]').trigger('click');
						}else{
							$('.main-product .trigger-option-sw[data-name="option2"]').val(v.option2).trigger('change');
						}
					}
					if(v.option3 && v.option3.length > 0){
						if($('.main-product .trigger-option-sw[data-name="option3"]').is('input')){
							$('.main-product .trigger-option-sw[data-name="option3"][value="'+v.option3+'"]').trigger('click');
						}else{
							$('.main-product .trigger-option-sw[data-name="option3"]').val(v.option3).trigger('change');
						}
					}
					return false;
				}
			})
		}
	},
	zoom: function(){
	},
	setFeaturedSrc: function(src){
		if(!src) return;
		var $feat = $(".main-product-feature-featured");
		$feat.find("a").attr("href", src);
		$feat.find("img").attr("src", src);
		$feat.find("source").attr("srcset", src);
	},
	gallery: function(){
		var self = this;
		if($('.f1genz-genz-product').length || window.F1GENZ_vars.product.featured.style_gallery == "style1"){
			var $thumbsRoot = $('.main-product .main-product-feature .main-product-feature-thumbs');
			var thumbCount = $thumbsRoot.find('a').length;
			if(thumbCount > 5 && $thumbsRoot.length && !$thumbsRoot.hasClass('slick-initialized') && F1GENZ.Helper && F1GENZ.Helper.productSlider){
				var syncThumbArrows = function($el){
					try{
						var slick = $el.slick('getSlick');
						if(!slick) return;
						var show = slick.options.slidesToShow || 5;
						var last = Math.max(0, slick.slideCount - show);
						var atStart = slick.currentSlide <= 0;
						var atEnd = slick.currentSlide >= last;
						$el.find('.slick-prev')
							.toggleClass('slick-disabled', atStart)
							.prop('disabled', atStart)
							.attr('aria-disabled', atStart ? 'true' : 'false');
						$el.find('.slick-next')
							.toggleClass('slick-disabled', atEnd)
							.prop('disabled', atEnd)
							.attr('aria-disabled', atEnd ? 'true' : 'false');
					}catch(e){}
				};
				var syncAndZoom = function(){
					syncThumbArrows($thumbsRoot);
					self.zoom();
				};
				F1GENZ.Helper.productSlider($thumbsRoot, 5, 4, 4, 3, {
					items: 1,
					arrows: true,
					touchThreshold: 100,
					infinite: false,
					focusOnSelect: true,
					adaptiveHeight: false,
					lockSlides: false,
					prevArrow: "<button type='button' class='slick-prev f1genz-genz-slick-arrow' aria-label='Ảnh trước'><i class='fa fa-chevron-left' aria-hidden='true'></i></button>",
					nextArrow: "<button type='button' class='slick-next f1genz-genz-slick-arrow' aria-label='Ảnh sau'><i class='fa fa-chevron-right' aria-hidden='true'></i></button>",
					responsive: [
						{
							breakpoint: 991,
							settings: {
								slidesToShow: 4
							}
						},
						{
							breakpoint: 480,
							settings: {
								slidesToShow: 3
							}
						}
					],
					onInit: syncAndZoom,
					onReInit: syncAndZoom,
					onSetPosition: syncAndZoom,
					onAfterChange: syncAndZoom
				});
				syncThumbArrows($thumbsRoot);
			}else if(thumbCount > 0){
				$thumbsRoot.addClass("isGrid");
			}
			// First thumb = product image #1 (matches SSR featured)
			$(".main-product-feature-thumbs a").first().addClass("active");
			$('body').on('click', '.main-product .main-product-feature .main-product-feature-thumbs a', function(e){
				e.preventDefault();
				var $a = $(this);
				var src = $a.attr('data-src') || $a.find('img').attr('src');
				self.setFeaturedSrc(src);
				$(".main-product-feature-thumbs a").removeClass("active");
				$a.addClass("active");
				// User intentionally picked a thumb — allow further variant→image linking
				self._galleryInteractive = true;
			})
		}else if(window.F1GENZ_vars.product.featured.style_gallery == "style2"){
			self.zoom();
			var $thumbsStyle2 = $('.main-product .main-product-feature .main-product-feature-thumbs');
			if(F1GENZ.Helper && F1GENZ.Helper.productSlider){
				F1GENZ.Helper.productSlider($thumbsStyle2, 4, 4, 4, 4, {
					items: 1,
					arrows: true,
					vertical: true,
					verticalSwiping: true,
					touchThreshold: 100,
					infinite: true,
					focusOnSelect: true,
					lockSlides: false,
					responsive: [],
					onAfterChange: function(){ self.zoom(); }
				});
			}
			$('body').on('click', '.main-product .main-product-feature .main-product-feature-thumbs .slick-slide', function(){
				var src = $(this).attr('data-src');
				$(".main-product-feature-featured a").attr("href", src);
				$(".main-product-feature-featured img").attr("src", src);
				$(".main-product-feature-featured source").attr("srcset", src);
			})
		}else if(window.F1GENZ_vars.product.featured.style_gallery == "style5"){
			var $thumbsStyle5 = $('.main-product .main-product-feature-outside .main-product-feature-thumbs');
			var style5Show = window.F1GENZ_vars.product.featured.item_in_style5;
			if(F1GENZ.Helper && F1GENZ.Helper.productSlider){
				F1GENZ.Helper.productSlider($thumbsStyle5, style5Show, style5Show, 2, 2, {
					items: 1,
					speed: 10000,
					cssEase: 'linear',
					autoplay: true,
					autoplaySpeed: 0,
					touchThreshold: 100,
					infinite: true,
					focusOnSelect: false,
					pauseOnHover: false,
					arrows: false,
					dots: false,
					lockSlides: false,
					responsive: [
						{
							breakpoint: 767,
							settings: {
								slidesToShow: 2,
								slidesToScroll: 2
							}
						}
					]
				});
			}
		}
	},
	content: function(){
		$('.main-product-description td, .main-product-description tr, .main-product-description th, .main-product-description thead, .main-product-description tbody').removeAttr('style class');
		$('.main-product-description table').addClass('table table-striped table-bordered').wrap('<div class="table-responsive"></div>');
		$('body').off('click.f1genzProductTabs').on('click.f1genzProductTabs', '[data-f1genz-product-tabs] [data-f1genz-tab]', function(e){
			e.preventDefault();
			var $btn = $(this);
			var $root = $btn.closest('[data-f1genz-product-tabs]');
			var key = $btn.attr('data-f1genz-tab');
			if(!$root.length || !key) return;
			$root.find('[data-f1genz-tab]').removeClass('is-active active').attr('aria-selected', 'false');
			$btn.addClass('is-active').attr('aria-selected', 'true');
			$root.find('[data-f1genz-tab-panel]').removeClass('is-active active').attr('hidden', true);
			var $panel = $root.find('[data-f1genz-tab-panel="' + key + '"]').addClass('is-active').removeAttr('hidden');
			setTimeout(function(){
				F1GENZ.Product.initDescReadMore($panel);
			}, 40);
		});
		var $activePanel = $('.main-product-description [data-f1genz-tab-panel].is-active').first();
		F1GENZ.Product.initDescReadMore($activePanel.length ? $activePanel : $('.main-product-description'));
		// Re-check after images in description load
		$('.main-product-description').find('img').on('load', function(){
			F1GENZ.Product.initDescReadMore($(this).closest('.main-product-description-item-data-wrap'));
		});
		$('body').off('click.f1genzDescToggle').on('click.f1genzDescToggle', '[data-f1genz-desc-toggle]', function(e){
			e.preventDefault();
			var $btn = $(this);
			var $body = $btn.siblings('[data-f1genz-desc-body], .f1genz-genz-product__desc-body, .main-product-description-item-data').first();
			if (!$body.length) $body = $btn.prev('.main-product-description-item-data');
			var isCollapsed = $body.hasClass('is-collapsed');
			if (isCollapsed) {
				$body.removeClass('is-collapsed').addClass('is-expanded');
				$btn.addClass('is-open open').attr('aria-expanded', 'true').text('Rút gọn');
			} else {
				$body.removeClass('is-expanded').addClass('is-collapsed');
				$btn.removeClass('is-open open').attr('aria-expanded', 'false').text('Đọc thêm');
				// Scroll back to section head if user is far below
				var $section = $body.closest('.main-product-description-item');
				if ($section.length) {
					var top = $section.offset().top - 80;
					if ($(window).scrollTop() > top + 120) {
						$('html, body').animate({ scrollTop: top }, 220);
					}
				}
			}
		});
	},
	initDescReadMore: function($root){
		var $scope = $root && $root.length ? $root : $('.main-product-description');
		var maxH = window.matchMedia('(max-width: 767px)').matches ? 260 : 340;
		$scope.find('.main-product-description-item-data, [data-f1genz-desc-body]').each(function(){
			var $body = $(this);
			if (!$body.closest('.main-product-description-item-data-wrap').length) return;
			// Skip if parent wrap is hidden (closed tab) — measure later when opened
			var $wrap = $body.closest('.main-product-description-item-data-wrap');
			if ($wrap.is(':hidden') || $wrap.css('display') === 'none') return;

			var $btn = $wrap.find('[data-f1genz-desc-toggle], .f1genz-genz-product__desc-toggle, .main-product-description-item-readmore').first();
			if (!$btn.length) {
				$btn = $('<button type="button" class="main-product-description-item-readmore f1genz-genz-product__desc-toggle" data-f1genz-desc-toggle aria-expanded="false" hidden>Đọc thêm</button>');
				$body.after($btn);
			}

			// Measure natural height
			var wasCollapsed = $body.hasClass('is-collapsed');
			var wasExpanded = $body.hasClass('is-expanded');
			$body.removeClass('is-collapsed is-expanded');
			$body.css({ maxHeight: 'none', overflow: 'visible' });
			var fullH = $body.outerHeight() || 0;
			$body.css({ maxHeight: '', overflow: '' });

			if (fullH <= maxH + 24) {
				$body.removeClass('is-collapsed is-expanded f1genz-genz-product__desc-body');
				$btn.prop('hidden', true).attr('hidden', true).removeClass('is-open open').attr('aria-expanded', 'false').text('Đọc thêm');
				return;
			}

			$body.addClass('f1genz-genz-product__desc-body');
			$btn.prop('hidden', false).removeAttr('hidden');

			if (wasExpanded) {
				$body.addClass('is-expanded').removeClass('is-collapsed');
				$btn.addClass('is-open open').attr('aria-expanded', 'true').text('Rút gọn');
			} else {
				$body.addClass('is-collapsed').removeClass('is-expanded');
				$btn.removeClass('is-open open').attr('aria-expanded', 'false').text('Đọc thêm');
			}
		});
	},
	sharing: function(){
		$('body').on('click', '.main-product .main-product-share .main-product-share-cta', function(e){
			e.preventDefault();
			$('body, html').addClass('open-noscroll open-share');
		})
		$('body').on('click', '.main-product .main-product-share .main-product-share-overplay', function(e){
			e.preventDefault();
			$('body, html').removeClass('open-noscroll open-share');
		})
		$('body').on('click', '[data-type="main-product-share-copy"]', function(){
			var textBox = document.getElementById("main-product-share-copy");
			var $btn = $(this);
			if (textBox) {
				textBox.select();
				textBox.setSelectionRange(0, 99999);
				try { document.execCommand("copy"); } catch (err) {}
			}
			$btn.text('Đã sao chép');
			setTimeout(function(){
				$btn.text('Sao chép');
			}, 2000);
		})
	},
	relate: function(){
		var $track = $('.main-product .main-product-relate .main-product-relate-data');
		if (!$track.length || !$track.find('.product-item').length) return;
		$track.children('.product-item, .f1genz-genz-product-card').each(function () {
			var $item = $(this);
			if (!$item.parent().is($track)) return;
			$item.wrap('<div class="f1genz-genz-product__slide"></div>');
		});
		F1GENZ.Helper.productSlider($track, 4, 3, 3, 2);
	},
	preOrder: function(){
		$('body').on('click', 'button[data-type="main-product-send-help"]', function(e){
			e.preventDefault();
			var title = (window.F1GENZ_vars && window.F1GENZ_vars.product && window.F1GENZ_vars.product.data && window.F1GENZ_vars.product.data.name) || '';
			$('#preOrder-hard').val(title);
			var $modal = $('#preOrder-modal');
			if($modal.length && typeof $modal.modal === 'function'){
				$modal.modal('show');
			}else{
				$modal.addClass('show').css('display', 'block').attr('aria-hidden', 'false');
				$('body').addClass('modal-open');
			}
		});
		$('body').on('click', '#preOrder-modal .f1genz-genz-consult-modal__close, #preOrder-modal [data-dismiss="modal"]', function(e){
			e.preventDefault();
			var $modal = $('#preOrder-modal');
			if(typeof $modal.modal === 'function'){
				$modal.modal('hide');
			}else{
				$modal.removeClass('show').css('display', 'none').attr('aria-hidden', 'true');
				$('body').removeClass('modal-open');
			}
		});
		$('body').on('submit', '#preOrder-modal form', function(e){
			e.preventDefault();
			var title = $('#preOrder-hard').val() || (window.F1GENZ_vars && window.F1GENZ_vars.product && window.F1GENZ_vars.product.data && window.F1GENZ_vars.product.data.name) || '';
			var $body = $('#preOrder-modal textarea[name="contact[body]"], #preOrder-body');
			var note = ($body.val() || '').trim();
			var composed = 'Tư vấn sản phẩm: ' + title + (note ? ('\n' + note) : '');
			$body.val(composed);
			if(window.F1GENZ && F1GENZ.Helper && typeof F1GENZ.Helper.postForm === 'function'){
				F1GENZ.Helper.postForm("#preOrder-modal", '/postcontact');
			}else{
				this.submit();
			}
		});
	}
};
window.noPS && F1GENZ.Product.init();
