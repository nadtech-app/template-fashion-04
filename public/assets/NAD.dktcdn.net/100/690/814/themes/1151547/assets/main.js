var F1GENZ = {};
F1GENZ.Helper = {
	formatTime: function (pDate) {
		let dd = pDate.split("/")[0].padStart(2, "0");
		let mm = pDate.split("/")[1].padStart(2, "0");
		let yyyy = pDate.split("/")[2].split(" ")[0];
		let hh = pDate.split("/")[2].split(" ")[1].split(":")[0].padStart(2, "0");
		let mi = pDate.split("/")[2].split(" ")[1].split(":")[1].padStart(2, "0");
		let secs = pDate.split("/")[2].split(" ")[1].split(":")[2].padStart(2, "0");
		mm = (parseInt(mm) - 1).toString();
		return new Date(yyyy, mm, dd, hh, mi, secs);
	},
	productSlider: function (element, itemsOne, itemsTwo, itemsThree, itemsFour, options) {
		var $el = $(element);
		if (!$el.length) return $el;
		options = options || {};

		if ($el.hasClass('slick-initialized')) {
			try { $el.slick('unslick'); } catch (e) {}
		}

		var lockSlides = options.lockSlides !== false;
		$el.off('.f1genzSlickLock');
		$el.off('.f1genzSlider');

		var lockSlideLayout = function () {
			if (!lockSlides) return;
			$el.find('> .slick-list > .slick-track > .slick-slide').each(function () {
				var width = this.style.width;
				if (width) this.style.setProperty('width', width, 'important');
				this.style.setProperty('float', 'left', 'important');
				this.style.setProperty('height', 'auto', 'important');
			});
		};
		if (lockSlides) {
			$el.on('init.f1genzSlickLock setPosition.f1genzSlickLock breakpoint.f1genzSlickLock', lockSlideLayout);
		}

		if (typeof options.onInit === 'function') $el.on('init.f1genzSlider', options.onInit);
		if (typeof options.onSetPosition === 'function') $el.on('setPosition.f1genzSlider', options.onSetPosition);
		if (typeof options.onAfterChange === 'function') $el.on('afterChange.f1genzSlider', options.onAfterChange);
		if (typeof options.onBreakpoint === 'function') $el.on('breakpoint.f1genzSlider', options.onBreakpoint);
		if (typeof options.onReInit === 'function') $el.on('reInit.f1genzSlider', options.onReInit);

		var arrowClass = options.arrowClass || 'f1genz-genz-slick-arrow';
		var prevArrowHtml = options.prevArrow || ("<button type='button' class='slick-prev " + arrowClass + "' aria-label='Trước'><i class='fa fa-chevron-left' aria-hidden='true'></i></button>");
		var nextArrowHtml = options.nextArrow || ("<button type='button' class='slick-next " + arrowClass + "' aria-label='Sau'><i class='fa fa-chevron-right' aria-hidden='true'></i></button>");

		var defaultResponsive = [
			{
				breakpoint: 481,
				settings: {
					slidesToShow: itemsFour,
					slidesToScroll: Math.floor(itemsFour)
				}
			},
			{
				breakpoint: 800,
				settings: {
					slidesToShow: itemsThree,
					slidesToScroll: Math.floor(itemsThree)
				}
			},
			{
				breakpoint: 1025,
				settings: {
					slidesToShow: itemsTwo,
					slidesToScroll: Math.floor(itemsTwo)
				}
			},
			{
				breakpoint: 1201,
				settings: {
					slidesToShow: options.itemsLarge != null ? options.itemsLarge : itemsOne,
					slidesToScroll: Math.floor(options.itemsLarge != null ? options.itemsLarge : itemsOne)
				}
			}
		];

		var config = {
			slidesToShow: itemsOne,
			slidesToScroll: options.items != null ? options.items : itemsOne,
			prevArrow: prevArrowHtml,
			nextArrow: nextArrowHtml,
			rows: options.rows != null ? options.rows : 1,
			centerMode: !!options.centerMode,
			focusOnSelect: !!options.focusOnSelect,
			autoplay: !!options.autoplay,
			infinite: !!options.infinite,
			autoplaySpeed: typeof options.autoplaySpeed === 'number' ? options.autoplaySpeed : 6000,
			fade: !!options.fade,
			dots: !!options.dots,
			variableWidth: !!options.variableWidth,
			arrows: options.arrows !== false,
			speed: typeof options.speed === 'number' ? options.speed : 1000,
			cssEase: options.cssEase || 'ease',
			waitForAnimate: typeof options.waitForAnimate === 'boolean' ? options.waitForAnimate : true,
			touchThreshold: typeof options.touchThreshold === 'number' ? options.touchThreshold : 100,
			initialSlide: options.initialSlide || 0,
			adaptiveHeight: !!options.adaptiveHeight,
			responsive: Array.isArray(options.responsive) ? options.responsive : defaultResponsive
		};

		var passKeys = [
			'appendDots', 'appendArrows', 'asNavFor', 'vertical', 'verticalSwiping',
			'pauseOnHover', 'pauseOnFocus', 'pauseOnDotsHover', 'centerPadding',
			'draggable', 'swipe', 'swipeToSlide', 'accessibility', 'lazyLoad',
			'rtl', 'zIndex', 'easing', 'edgeFriction', 'slidesPerRow',
			'customPaging', 'dotsClass', 'respondTo', 'mobileFirst'
		];
		for (var i = 0; i < passKeys.length; i++) {
			var key = passKeys[i];
			if (options[key] !== undefined) config[key] = options[key];
		}

		$el.slick(config);
		if (lockSlides) lockSlideLayout();
		return $el;
	},
	postForm: function (obj, string) {
		$.ajax({
			type: "POST",
			url: string,
			async: false,
			data: $(obj).find('form').serialize(),
			success: function () {
				swal({
					title: "Cảm ơn bạn!",
					text: "Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất",
					type: "success"
				}, function () {
					$(obj).find('form input, form textarea').val("");
					$(obj).modal('hide');
					if (Fancybox.getInstance()) Fancybox.getInstance().close();
					$('.overplay-all').trigger('click');
					if (window.F1GENZ_vars.template == "404") location.reload();
				});
			}
		})
	},
	mailChimpResponse: function(form, resp) {
		if (resp.result === 'success') {
			if (resp.msg == 'Thank you for subscribing!') {
				swal("", "Cảm ơn bạn đã đăng ký nhận tin", "success");
			} else if (resp.msg == "You're already subscribed, your profile has been updated. Thank you!") {
				swal("", "Bạn đã có thông tin đăng ký, dữ liệu đã được cập nhật", "success");
			} else {
				swal("", String(resp.msg), "success");
			}
			if (form && form[0]) form[0].reset();
		} else if (resp.result === 'error') {
			if (resp.msg == '0 - Please enter a value') {
				swal("Oppz...", "Vui lòng nhập các trường thông tin", "error");
			} else if (resp.msg == '0 - An email address must contain a single @.') {
				swal("Oppz...", "Địa chỉ email phải chứa ký tự @", "error");
			} else if (resp.msg == 'This email cannot be added to this list. Please enter a different email address.') {
				swal("Oppz...", "Email này không thể được thêm vào danh sách này. Vui lòng nhập một địa chỉ email khác.", "error");
			} else if (String(resp.msg || '').includes('0 - The domain portion of the email address is invalid')) {
				swal("Oppz...", "Phần tên miền của địa chỉ email không hợp lệ", "error");
			} else if (String(resp.msg || '').includes('0 - The username portion of the email address is empty')) {
				swal("Oppz...", "Phần tên người dùng của địa chỉ email trống", "error");
			} else if (resp.msg == 'Thank you for subscribing!') {
				swal("", "Cảm ơn bạn đã đăng ký!", "success");
			} else {
				swal("Oppz...", String(resp.msg), "error");
			}
		}
	},
	getCart: function () {
		$.ajax({
			type: "GET",
			url: "/cart.js",
			dataType: 'json',
			async: false,
			success: function (data) {
				F1GENZ.Helper.freeship(data);
				$('button[data-type="shop-cart-header"] .shop-cart-count').html(data.item_count);
				$('.shop-cart-sidebar a.toCheckout span:last-child').html(NAD.formatMoney(data.total_price, window.F1GENZ_vars.formatMoney))
				$('.shop-cart-sidebar .shop-cart-sidebar-note textarea').val(data.note);
				if (data.item_count === 0) {
					$('.shop-cart-sidebar-body').html('<div class="shop-cart-sidebar-no">Giỏ hàng của bạn còn trống</div>')
				} else {
					$('.shop-cart-sidebar-body').html('<div class="shop-cart-sidebar-yes"></div>')
				}

				if (window.F1GENZ_vars.template == "cart") {
					var attr = data.attributes;
					if (!$.isEmptyObject(attr)) {
						$('.main-cart-data-full-invoice input[name="main-cart-data-full-invoice"]').prop('checked', true);
						$('.main-cart-data-full-invoice .main-cart-data-full-invoice-data').show();
						$.each(attr, (key, value) => {
							$(`.main-cart-data-full-invoice input[name="${key}"]`).val(value);
						})
					}
				}
			}
		})
		$.ajax({
			type: "GET",
			url: "/cart?view=item",
			async: false,
			success: function (data) {
				$('.shop-cart-sidebar .shop-cart-sidebar-yes').html('').append(data);
				if (F1GENZ.General && typeof F1GENZ.General.syncQuantityButtons === 'function') {
					F1GENZ.General.syncQuantityButtons($('.shop-cart-sidebar'));
				}
			}
		});
	},
	updateCart: function (type, id, quantity, string) {
		var vid = id != null && id !== '' ? id : null;
		var qty = quantity == null ? 1 : quantity;
		switch (type) {
			case "add":
				$.ajax({
					type: 'POST',
					async: false,
					url: '/cart/add.js',
					data: { variantId: vid, quantity: qty },
					dataType: 'json',
					success: function (cart) {
						if (string == 'checkout') window.location.href = "/checkout";
						else {
							swal({
								title: "Cảm ơn bạn!",
								text: "Sản phẩm đã được thêm vào giỏ thành công",
								type: "success",
								showCancelButton: true,
								cancelButtonText: "Tiếp tục mua sắm",
								cancelButtonColor: "var(--color_main2)",
								confirmButtonColor: "var(--color_main)",
								confirmButtonText: "Đến giỏ hàng",
								closeOnConfirm: false
							}, function () {
								window.location.href = "/cart";
							});
						}
						F1GENZ.Helper.getCart();
					},
					error: function () { swal("Xin lỗi bạn!", "Có chút vấn đề về tồn kho!", "error"); }
				});
				break;
			case "update":
				$.ajax({
					type: 'POST',
					async: false,
					url: '/cart/change.js',
					data: { variantId: vid, quantity: qty },
					dataType: 'json',
					success: function (cart) {
						F1GENZ.Helper.freeship(cart);
						$('button[data-type="shop-cart-header"] .shop-cart-count').html(cart.item_count);
						$('.shop-cart-sidebar a.toCheckout span:last-child').html(NAD.formatMoney(cart.total_price, window.F1GENZ_vars.formatMoney));
						if (string == 'cart') window.location.reload();
						else {
							F1GENZ.Helper.getCart();
							swal("", "Sản phẩm đã được cập nhật", "success");
						}
					},
					error: function () { swal("Xin lỗi bạn!", "Có chút vấn đề về tồn kho!", "error"); }
				});
				break;
			case "delete":
				// Prefer POST change.js + variantId (NAD Gold). Fallback: GET data-href line URL.
				if (vid) {
					$.ajax({
						type: 'POST',
						async: false,
						url: '/cart/change.js',
						data: { variantId: vid, quantity: 0 },
						dataType: 'json',
						success: function () {
							if (string == 'cart') window.location.reload();
							else F1GENZ.Helper.getCart();
						},
						error: function () {
							if (string && string.indexOf('/cart/') === 0) {
								$.ajax({ type: 'GET', async: false, url: string, success: function () {
									if (string == 'cart' || window.F1GENZ_vars.template == 'cart') window.location.reload();
									else F1GENZ.Helper.getCart();
								}});
							} else swal("Oppz..", "Vui lòng thử lại sau", "error");
						}
					});
				} else if (string) {
					$.ajax({
						type: 'GET',
						async: false,
						url: string,
						success: function () { F1GENZ.Helper.getCart(); },
						error: function () { swal("Oppz..", "Vui lòng thử lại sau", "error"); }
					});
				}
				break;
			default:
				$.ajax({
					type: 'POST',
					async: false,
					url: '/cart/update.js',
					data: { note: string },
					dataType: 'json',
					success: function (cart) {
						$('.shop-cart-sidebar .shop-cart-sidebar-note textarea').html(cart.note);
						$('.shop-cart-sidebar .shop-cart-sidebar-note').removeClass('active');
					},
					error: function () { swal("Oppz..", "Vui lòng thử lại sau", "error"); }
				});
		}
	},
	urlExists: function (url, callback) {
		$.ajax({
			url: url,
			success: function () {
				callback(true);
			},
			error: function () {
				callback(false);
			}
		});
	},
	readProductList: function (name) {
		try {
			var value = localStorage.getItem(name);
			if (value === null) return [];
			var parsed = JSON.parse(value);
			if (!Array.isArray(parsed)) throw new Error('Invalid product list');
			var seen = {};
			var normalized = parsed.filter(function (item) {
				if (typeof item !== 'string') return false;
				item = item.trim();
				if (!item || seen[item]) return false;
				seen[item] = true;
				return true;
			}).map(function (item) { return item.trim(); });
			if (normalized.length !== parsed.length) this.writeProductList(name, normalized);
			return normalized;
		} catch (error) {
			this.removeProductList(name);
			return [];
		}
	},
	writeProductList: function (name, handles) {
		try {
			localStorage.setItem(name, JSON.stringify(handles));
			return true;
		} catch (error) {
			return false;
		}
	},
	removeProductList: function (name) {
		try {
			localStorage.removeItem(name);
			return true;
		} catch (error) {
			return false;
		}
	},
	updateWCS: function (name, handle, dom, view, type) {
		var self = this;

		var $domEl = $(dom);
		var $countEl = name == "list_wishlist" ? $('.shop-wishlist-count') : (name == "list_compare" && $('.shop-compare-count'));
		var $buttonEl = name == "list_wishlist" ? $('button[data-type="shop-wishlist-button-add"]') : (name == "list_compare" && $('button[data-type="shop-compare-button-add"]'));
		var title = name == "list_wishlist" ? "yêu thích" : (name == "list_compare" && "so sánh");
		var $modal = name == "list_wishlist" ? $('.shop-wishlist-modal').first() : $('.shop-compare-modal').first();
		var limitFromSetting = parseInt($modal.attr('data-f1genz-limit'), 10);
		var limit = limitFromSetting > 0 ? limitFromSetting : (name == "list_compare" ? 3 : 6);

		if (type && !handle) {
			swal("Có lỗi xảy ra..", "Vui lòng thử lại sau", "error");
			return false;
		}

		function renderWCS(local) {
			$domEl.hasClass('slick-slider') && $domEl.slick("unslick");
			$domEl.html("");
			$domEl.find('.wcs-null').remove();
			if (title && $buttonEl && $buttonEl.length) {
				$buttonEl.removeClass('inStorage').attr("title", `ThÃªm vÃ o danh sÃ¡ch ${title}`);
			}

			if (local.length == 0) {
				if (title && $domEl) $domEl.html(F1GENZ.Helper.emptyWcsStateHtml(name === 'list_compare' ? 'compare' : 'wishlist'));
				return false;
			}
			var listAjax = [];
			var domLength = local.length > limit ? limit : local.length;
			for (i = 0; i < domLength; i++) {
				var flag_failedAjax = false;
				$buttonEl && $(`.product-item[data-handle="${local[i]}"]`).find($buttonEl).addClass('inStorage');
				title && $(`.product-item[data-handle="${local[i]}"]`).find($buttonEl).attr("title", `Đã có trong danh sách ${title}`);
				if ($domEl.find(`.product-item[data-handle="${local[i]}"]`).length === 0) {
					var ajax = $.ajax({
						method: 'GET',
						async: false,
						url: `/products/${local[i]}?view=${view}`,
						success: function (data) {
							if (data.toString().includes("<!doctype html>")) return false;
							$domEl.append(data);
						}
					});
					self.urlExists(`/products/${local[i]}`, (boolean) => {
						listAjax.push(ajax);
					});
				}
			};
			$.when.apply($, listAjax).done(function (res) {
				var isLibrary = name === 'list_wishlist' || name === 'list_compare';
				var isCartViewedGrid = view === 'viewed' && (
					$domEl.closest('.f1genz-genz-cart__viewed, .main-cart-seen').length > 0
				);
				if (isLibrary || isCartViewedGrid) {
					if ($domEl.hasClass('slick-initialized')) {
						try { $domEl.slick('unslick'); } catch (e) {}
					}
					$domEl.removeClass('slick-slider slick-initialized');
					return;
				}
				if (view == 'viewed' && $domEl.closest('.main-product-seen, .f1genz-genz-product__viewed').length) {
					$domEl.children('.product-item, .f1genz-genz-product-card').each(function () {
						var $item = $(this);
						if (!$item.parent().is($domEl)) return;
						$item.wrap('<div class="f1genz-genz-product__slide"></div>');
					});
				}
				var itemDesktop = !title ? 4 : 4;
				if (view == 'viewed') F1GENZ.Helper.productSlider($domEl, itemDesktop, 3, 3, 2);
				else F1GENZ.Helper.productSlider($domEl, itemDesktop, 3, 2, 1);
			}).fail(function () {});
		}

		var dataLocal = self.readProductList(name);
		if (type == "set") {
			if (title && dataLocal.length >= limit && $.inArray(handle, dataLocal) === -1) {
					swal("Oppzz..", `Bạn chỉ có thể thêm tối đa ${limit} sản phẩm vào danh mục ${title}`, "error");
					return false;
				}
				if ($.inArray(handle, dataLocal) === -1) {
					dataLocal.push(handle);
					self.writeProductList(name, dataLocal);
					title && swal({
						title: "",
						text: `Bạn vừa thêm 1 sản phẩm vào mục ${title} thành công!`,
						type: "success",
						confirmButtonColor: "var(--color_main)",
					});
				}
			} else if (type == "remove") {
				var index = $.inArray(handle, dataLocal);
				if (index >= 0) {
					dataLocal.splice(index, 1);
					self.writeProductList(name, dataLocal);
					$domEl.find(`.product-item[data-handle="${handle}"]`).remove();
					title && swal("", `Sản phẩm đã được xóa khỏi danh sách ${title}`, "success");
				}
			}
			$countEl && $countEl.text(dataLocal.length);
			title && $buttonEl.attr("title", `Thêm vào danh sách ${title}`);
			renderWCS(dataLocal);
		},
		freeship: function (data) {
		var curPrice = data.total_price;
		var freePrice = +$('.shop-freeship').attr('data-freeship-price');
		var perBar = (curPrice / freePrice) * 100;
		var nextPrice = freePrice - curPrice;
		$('.shop-freeship .shop-freeship-bar .shop-freeship-bar-main span').css('width', `${perBar}%`);
		$('.shop-freeship .shop-freeship-note span').html('Mua thêm ' + NAD.formatMoney(nextPrice, window.F1GENZ_vars.formatMoney));
		if (perBar >= 100) {
			$('.shop-freeship .shop-freeship-note').addClass('active');
			$('.shop-freeship .shop-freeship-note').html("Chúc mừng bạn! Đơn hàng của bạn đã được Freeship");
		} else {
			$('.shop-freeship .shop-freeship-note').removeClass('active');
			$('.shop-freeship .shop-freeship-note').html('Mua thêm <span>' + NAD.formatMoney(nextPrice, window.F1GENZ_vars.formatMoney) + '</span> để được miễn phí giao hàng trên toàn quốc');
		}
	},
	changeEcommerce: function(){
		$.get("https://opensheet.elk.sh/1rwM7cgI6248O8gCGsqHjTYa_Yq6f-8A3DlbPn5O1iHI/1").done(function(data){
			var result = data.reduce((acc, item) => {
				Object.keys(item).forEach(key => {
					if (!acc[key]) {
						acc[key] = [];
					}
					if(item[key] != "") acc[key].push(item[key]);
				});
				return acc;
			}, {});
			$(".product-item img").each(function(){
				const random = Math.floor(Math.random() * result.productImages.length);
				$(this).attr("src", result.productImages[random]);
			})
			$("img.fill-logo").each(function(){
				const random = Math.floor(Math.random() * result.logoImages.length);
				$(this).attr("src", result.logoImages[random]);
			})
			$("img.fill-image").each(function(){
				const random = Math.floor(Math.random() * result.grandeImages.length);
				$(this).attr("src", result.grandeImages[random]);
			})
			$(".fill-video").each(function(){
				const random = Math.floor(Math.random() * result.videos.length);
				var clone = $(this).clone();
				$(clone).find("source").remove();
				$(clone).append(`<source src="${result.videos[random]}" type="video/mp4">`);
				$(this).after(clone);
				$(this).remove();
			})
		})
	}
};
F1GENZ.Helper.slider = F1GENZ.Helper.productSlider;
F1GENZ.Helper.emptyWcsStateHtml = function (kind) {
	var $modal = kind === 'compare' ? $('.shop-compare-modal').first() : $('.shop-wishlist-modal').first();
	var title = ($modal.attr('data-f1genz-empty-title') || (kind === 'compare' ? 'Chưa có sản phẩm để so sánh' : 'Chưa có sản phẩm yêu thích'));
	var text = ($modal.attr('data-f1genz-empty-text') || (kind === 'compare'
		? 'Chọn tối đa 3 sản phẩm cùng loại để đối chiếu nhanh thông số quan trọng.'
		: 'Nhấn “Yêu thích” trên thẻ sản phẩm để build rack cá nhân — tối đa 6 SP.'));
	var ctaText = ($modal.attr('data-f1genz-empty-cta-text') || (kind === 'compare' ? 'Khám phá sản phẩm' : 'Khám phá drop'));
	var ctaLink = ($modal.attr('data-f1genz-empty-cta-link') || '/collections/all');
	var icon = kind === 'compare' ? '↔' : '♥';
	var extraClass = kind === 'compare' ? '' : ' f1genz-genz-wishlist__empty';
	return '<div class="wcs-null f1genz-genz-library__empty' + extraClass + '" role="status">' +
		'<span aria-hidden="true">' + icon + '</span>' +
		'<strong>' + title + '</strong>' +
		'<p>' + text + '</p>' +
		'<a href="' + ctaLink + '">' + ctaText + '</a>' +
		'</div>';
};

F1GENZ.Helper.enhanceWcsEmptyStates = function (root) {
	var $root = root ? $(root) : $(document);
	$root.find('.shop-compare-modal-body > .wcs-null, .shop-wishlist-modal-body > .wcs-null').each(function () {
		var $emptyState = $(this);
		if ($emptyState.hasClass('f1genz-genz-library__empty') && $emptyState.find('strong').length) return;
		var kind = $emptyState.closest('.shop-compare-modal-body').length ? 'compare' : 'wishlist';
		$emptyState.replaceWith(F1GENZ.Helper.emptyWcsStateHtml(kind));
	});
};

F1GENZ.Helper.observeWcsEmptyStates = function () {
	if ($('body').data('f1genz-genz-library-ready')) return;
	$('body').data('f1genz-genz-library-ready', true);
	F1GENZ.Helper.enhanceWcsEmptyStates(document);
	if (!window.MutationObserver) return;

	var observer = new MutationObserver(function (mutations) {
		var hasNewContent = mutations.some(function (mutation) {
			return mutation.addedNodes && mutation.addedNodes.length;
		});
		if (hasNewContent) F1GENZ.Helper.enhanceWcsEmptyStates(document);
	});
	$('.shop-compare-modal-body, .shop-wishlist-modal-body').each(function () {
		observer.observe(this, { childList: true });
	});
};

F1GENZ.Helper._isEsClass = function (fn) {
	if (typeof fn !== 'function') return false;
	if (typeof fn.fire === 'function') return true;
	try {
		return /^\s*class\b/.test(Function.prototype.toString.call(fn));
	} catch (e) {
		return false;
	}
};

F1GENZ.Helper._resolveSwalColor = function (color, fallback) {
	var colors = {
		'var(--color_main)': '#d4ff00',
		'var(--f1genz-genz-lime)': '#d4ff00',
		'var(--color_main2)': '#ffffff',
		'var(--f1genz-genz-surface)': '#ffffff',
		'var(--color_text)': '#111111',
		'var(--f1genz-genz-ink)': '#111111'
	};
	if (!color || typeof color !== 'string') return fallback || color;
	var normalized = color.trim().toLowerCase();
	if (colors[normalized]) return colors[normalized];
	if (normalized.indexOf('var(') !== 0) return color;
	try {
		var name = normalized.slice(4, -1).trim();
		return window.getComputedStyle(document.body).getPropertyValue(name).trim() || color;
	} catch (error) {
		return color;
	}
};

F1GENZ.Helper._rememberSwalImpl = function (candidate) {
	if (!candidate || candidate.__f1genzGenZPatched) return;
	if (typeof candidate === 'function' || (candidate && typeof candidate.fire === 'function')) {
		window.__f1genzSwalRaw = candidate;
	}
	if (candidate && typeof candidate.fire === 'function') {
		window.Swal = candidate;
	}
};

F1GENZ.Helper._invokeSwal2 = function (Swal2, args) {
	var options = {};
	var callback = null;
	if (args[0] && typeof args[0] === 'object') {
		Object.keys(args[0]).forEach(function (key) { options[key] = args[0][key]; });
		if (options.type && !options.icon) options.icon = options.type;
		delete options.type;
		if (typeof options.closeOnConfirm !== 'undefined') {
			options.allowOutsideClick = options.closeOnConfirm !== false;
			delete options.closeOnConfirm;
		}
		if (typeof args[1] === 'function') callback = args[1];
	} else {
		options.title = args[0] || '';
		options.text = args[1] || '';
		if (args[2]) options.icon = args[2];
	}
	options.confirmButtonColor = F1GENZ.Helper._resolveSwalColor(options.confirmButtonColor || '#d4ff00', '#d4ff00');
	if (options.cancelButtonColor) {
		options.cancelButtonColor = F1GENZ.Helper._resolveSwalColor(options.cancelButtonColor, '#ffffff');
	} else if (options.showCancelButton) {
		options.cancelButtonColor = '#ffffff';
	}
	// Let theme CSS own neo-brutal chrome (avoid SA2 soft white-on-lime)
	options.buttonsStyling = false;
	options.customClass = Object.assign({
		popup: 'f1genz-swal2',
		confirmButton: 'f1genz-swal2__confirm',
		cancelButton: 'f1genz-swal2__cancel',
		actions: 'f1genz-swal2__actions',
		title: 'f1genz-swal2__title',
		htmlContainer: 'f1genz-swal2__html'
	}, options.customClass || {});
	var result = Swal2.fire(options);
	if (callback && result && typeof result.then === 'function') {
		result.then(function (res) {
			if (res && (res.isConfirmed || res.value === true)) callback(res);
		});
	}
	return result;
};

F1GENZ.Helper._invokeSwalLegacy = function (legacyFn, args) {
	if (args[0] && typeof args[0] === 'object') {
		var options = {};
		Object.keys(args[0]).forEach(function (key) { options[key] = args[0][key]; });
		options.confirmButtonColor = F1GENZ.Helper._resolveSwalColor(options.confirmButtonColor || '#d4ff00', '#d4ff00');
		if (options.cancelButtonColor) {
			options.cancelButtonColor = F1GENZ.Helper._resolveSwalColor(options.cancelButtonColor);
		}
		args = args.slice();
		args[0] = options;
	}
	return legacyFn.apply(null, args);
};

F1GENZ.Helper.patchSwalBrand = function () {
	// Capture whatever is currently available (plugin SweetAlert v1 or widget SweetAlert2)
	if (typeof window.swal === 'function' && !window.swal.__f1genzGenZPatched) {
		F1GENZ.Helper._rememberSwalImpl(window.swal);
	}
	if (window.Swal && typeof window.Swal.fire === 'function') {
		F1GENZ.Helper._rememberSwalImpl(window.Swal);
	}

	var bridge = function () {
		var args = Array.prototype.slice.call(arguments);
		var impl = window.Swal || window.__f1genzSwalRaw;

		// Prefer SweetAlert2 .fire — never call ES class as a function
		if (impl && typeof impl.fire === 'function') {
			return F1GENZ.Helper._invokeSwal2(impl, args);
		}
		if (typeof impl === 'function' && !F1GENZ.Helper._isEsClass(impl)) {
			return F1GENZ.Helper._invokeSwalLegacy(impl, args);
		}
		if (window.Swal && typeof window.Swal.fire === 'function') {
			return F1GENZ.Helper._invokeSwal2(window.Swal, args);
		}
		return undefined;
	};
	bridge.__f1genzGenZPatched = true;
	bridge.fire = function () {
		var Swal2 = window.Swal || window.__f1genzSwalRaw;
		if (Swal2 && typeof Swal2.fire === 'function') {
			return Swal2.fire.apply(Swal2, arguments);
		}
		return bridge.apply(null, arguments);
	};
	bridge.close = function () {
		var Swal2 = window.Swal || window.__f1genzSwalRaw;
		if (Swal2 && typeof Swal2.close === 'function') return Swal2.close();
		if (window.__f1genzSwalRaw && typeof window.__f1genzSwalRaw.close === 'function') {
			return window.__f1genzSwalRaw.close();
		}
	};

	try {
		Object.defineProperty(window, 'swal', {
			configurable: true,
			enumerable: true,
			get: function () { return bridge; },
			set: function (value) {
				// AI widget / late scripts overwrite swal — keep bridge, remember impl
				F1GENZ.Helper._rememberSwalImpl(value);
			}
		});
	} catch (err) {
		window.swal = bridge;
	}

	if (!window.__f1genzSwalWatch) {
		window.__f1genzSwalWatch = window.setInterval(function () {
			if (typeof window.swal !== 'function' || !window.swal.__f1genzGenZPatched) {
				F1GENZ.Helper.patchSwalBrand();
			}
			if (window.Swal && typeof window.Swal.fire === 'function') {
				F1GENZ.Helper._rememberSwalImpl(window.Swal);
			}
		}, 1500);
	}
};

F1GENZ.General = {
	init: function () {
		F1GENZ.Helper.patchSwalBrand();
			F1GENZ.Helper.observeWcsEmptyStates();
			if (typeof Fancybox !== 'undefined' && typeof Fancybox.bind === 'function') {
				try {
					Fancybox.bind('[data-fancybox]', {
						Carousel: false,
						Hash: false,
					});
				} catch (err) {}
			}
		F1GENZ.PopSale.init();
		F1GENZ.Quickview.init();
		F1GENZ.Wishlist.init();
		F1GENZ.Compare.init();
		F1GENZ.Helper.getCart();
		F1GENZ.General.contact_popup();
		F1GENZ.General.phone_popup();
		F1GENZ.General.toolSearch();
		this.all_letter();
		this.headerMenu();
		this.shop_notify();
		this.shop_newletter();
		this.shop_cart_action();
		this.add_item_action();
		this.account_action();
		this.countdown_loop();
		this.quantity_action();
		this.image_loop();
		this.scrollPage();
		this.backToTop();
		this.removeAll();
		this.menu_mobile();
		this.toggleFooter();
	},
	all_letter: function () {
		$('body').on('submit', '.home-letter form', function (e) {
			e.preventDefault();
			F1GENZ.Helper.postForm('.home-letter', window.F1GENZ_vars.shop.url + '/postcontact');
			swal({
				title: "Cảm ơn bạn!",
				text: "Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất",
				type: "success"
			}, function () {
				window.location.href = "/";
			});
		})
	},
	image_loop: function () {
		$("body").on("click", ".product-item-detail-gallery-item", function () {
			var curImage = $(this).attr("data-image");
			if (!curImage) return false;
			$(this).addClass("active").siblings().removeClass("active");
			$(this).parents(".product-item").find(".product-item-top-image-showcase img").attr("src", curImage);
		});
		$("body").on("mouseenter.f1genzCardHover", ".f1genz-genz-product-card", function () {
			var img = this.querySelector(".f1genz-genz-product-card__hover-image");
			if (!img || img.dataset.f1genzPreloaded) return;
			img.dataset.f1genzPreloaded = "1";
			if (typeof img.decode === "function") {
				img.decode().catch(function () {});
			} else if (!img.complete && img.src) {
				var warm = new Image();
				warm.src = img.currentSrc || img.src;
			}
		});
	},
	countdown_loop: function () {
		try {
			var x = setInterval(function () {
				var now = new Date().getTime();
				$('.countdownLoop, .isc-flashsale-countdown').each(function () {
					var time = $(this).attr('data-time');
					var countDownDate = F1GENZ.Helper.formatTime(time);
					if (time) {
						var distance = countDownDate - now;
						var days = Math.floor(distance / (1000 * 60 * 60 * 24));
						var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
						var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
						var seconds = Math.floor((distance % (1000 * 60)) / 1000);
						$(this).html(`<span class="days"><b>${days < 10 ? '0' + days : days}</b>Ngày</span>
<span class="hours"><b>${hours < 10 ? '0' + hours : hours}</b>Giờ</span>
<span class="minutes"><b>${minutes < 10 ? '0' + minutes : minutes}</b>Phút</span>
<span class="seconds"><b>${seconds < 10 ? '0' + seconds : seconds}</b>Giây</span>`);
						if (distance < 0) {
							clearInterval(x);
							$(this).html(`<span class="days">00</span>
<span class="hours">00</span>
<span class="minutes">00</span>
<span class="seconds">00</span>`);
						}
					}
				})
			}, 1000);
		} catch (e) { }
	},
	headerMenu: function () {
		/* Long primary menu: clip + arrow shift (Jewelry/Hera). Submenus escape via position:fixed. */
		var $root = $('.f1genz-genz-header .header-menu-horizontal, .f1genz-genz-header .f1genz-genz-header__desktop-menu').first();
		if (!$root.length) $root = $('.header-menu-horizontal').first();
		if (!$root.length) return;

		var $nav = $root.children('nav.header-menu-horizontal-nav, nav').first();
		if (!$nav.length) $nav = $root.find('nav').first();
		var $menu = $nav.children('ul.menu0, .menu0').first();
		if (!$menu.length) $menu = $nav.find('> .menu0').first();
		var $arrow = $root.children('.header-menu-arrow').first();
		if (!$arrow.length) $arrow = $root.find('.header-menu-arrow').first();
		var $header = $root.closest('.f1genz-genz-header, header.header');
		if (!$nav.length || !$menu.length) return;

		var marginLeft = 0;
		var step = 220;
		var resizeTimer = null;

		/* jQuery Sizzle does NOT support :focus-within (throws). Never use it in $()/.is()/.children(). */
		var elMatches = function (el, sel) {
			if (!el || !el.matches) return false;
			try { return el.matches(sel); } catch (e) { return false; }
		};
		var liIsOpen = function (el) {
			if (!el) return false;
			if (elMatches(el, ':hover')) return true;
			if (elMatches(el, ':focus-within')) return true;
			if (document.activeElement && el.contains && el.contains(document.activeElement)) return true;
			return false;
		};
		var findOpenHasChild = function () {
			var found = null;
			$menu.children('li.hasChild').each(function () {
				if (liIsOpen(this)) {
					found = $(this);
					return false;
				}
			});
			return found || $();
		};

		var getMaxShift = function () {
			var navW = $nav[0].clientWidth || 0;
			var menuW = $menu[0].offsetWidth || 0;
			return Math.min(0, Math.floor(navW - menuW));
		};

		var setBtnState = function ($btn, disabled) {
			if (!$btn.length) return;
			$btn.attr('aria-disabled', disabled ? 'true' : 'false');
			$btn.css('pointer-events', disabled ? 'none' : 'auto');
		};

		var applyMargin = function () {
			var maxShift = getMaxShift();
			marginLeft = Math.max(maxShift, Math.min(0, marginLeft));
			$menu.css('margin-left', marginLeft + 'px');
			var atStart = marginLeft >= -1;
			var atEnd = marginLeft <= maxShift + 1;
			setBtnState($arrow.find('[data-action="prev"]'), atStart);
			setBtnState($arrow.find('[data-action="next"]'), atEnd);
			$root.toggleClass('is-menu-at-end', atEnd);
			$root.toggleClass('is-menu-at-start', atStart);
		};

		var clearFixedPanels = function () {
			$menu.find('.menu1.is-fixed-panel, .mega-box.is-fixed-panel').removeClass('is-fixed-panel');
		};

		var pinPanel = function ($li) {
			if (!$li || !$li.length || $(window).width() < 1200) return;
			var $mega = $li.children('.mega-box');
			var $drop = $li.children('.menu1');
			var headerBottom = ($header[0] && $header[0].getBoundingClientRect().bottom) || 0;

			if ($mega.length) {
				var megaTop = Math.round(headerBottom - 2);
				var megaPad = 0;
				var megaMax = Math.max(200, Math.min(720, Math.round(window.innerHeight - megaTop - 72)));
				var megaInner = Math.max(160, megaMax - 8);
				document.documentElement.style.setProperty('--f1genz-mega-top', megaTop + 'px');
				document.documentElement.style.setProperty('--f1genz-mega-pad', megaPad + 'px');
				document.documentElement.style.setProperty('--f1genz-mega-max', megaMax + 'px');
				document.documentElement.style.setProperty('--f1genz-mega-inner', megaInner + 'px');
				$mega.addClass('is-fixed-panel');
				return;
			}
			if ($drop.length) {
				var r = $li[0].getBoundingClientRect();
				var dropW = 228;
				var left = Math.round(r.left - 14);
				var maxLeft = Math.max(8, window.innerWidth - dropW - 8);
				left = Math.max(8, Math.min(left, maxLeft));
				document.documentElement.style.setProperty('--f1genz-drop-top', Math.round(headerBottom - 2) + 'px');
				document.documentElement.style.setProperty('--f1genz-drop-left', left + 'px');
				$drop.addClass('is-fixed-panel');
			}
		};

		var updateOverflow = function () {
			if ($(window).width() < 1200) {
				$root.removeClass('is-menu-overflow is-menu-at-end is-menu-at-start');
				$arrow.removeClass('active').attr('aria-hidden', 'true');
				marginLeft = 0;
				$menu.css('margin-left', 0);
				clearFixedPanels();
				return;
			}

			/* Force layout so the top-level track width is accurate after fonts/HOT labels */
			void $menu[0].offsetWidth;
			var navW = $nav[0].clientWidth || 0;
			var menuW = $menu[0].offsetWidth || 0;
			var overflow = menuW > navW + 4;

			$root.toggleClass('is-menu-overflow', overflow);
			$arrow.toggleClass('active', overflow).attr('aria-hidden', overflow ? 'false' : 'true');

			if (!overflow) {
				marginLeft = 0;
				$menu.css('margin-left', 0);
				setBtnState($arrow.find('[data-action="prev"]'), false);
				setBtnState($arrow.find('[data-action="next"]'), false);
				$root.removeClass('is-menu-at-end is-menu-at-start');
				/* Still pin panels so overflow:hidden never clips dropdowns */
			} else {
				applyMargin();
			}
		};

		$('body').off('click.genzMenuArrow').on('click.genzMenuArrow', '.header-menu-horizontal .header-menu-arrow button, .f1genz-genz-header__desktop-menu .header-menu-arrow button', function (e) {
			e.preventDefault();
			e.stopPropagation();
			if ($(this).attr('aria-disabled') === 'true') return;
			var action = $(this).attr('data-action');
			marginLeft += (action === 'prev' ? step : -step);
			applyMargin();
			var $open = findOpenHasChild();
			if ($open.length) pinPanel($open);
		});

		$root.off('mouseenter.genzPin mouseleave.genzPin focusin.genzPin focusout.genzPin');
		$root.on('mouseenter.genzPin', '.menu0 > li.hasChild', function () {
			if ($(window).width() < 1200) return;
			pinPanel($(this));
		});
		$root.on('mouseleave.genzPin', '.menu0 > li.hasChild', function () {
			var el = this;
			setTimeout(function () {
				if (liIsOpen(el)) return;
				$(el).children('.menu1, .mega-box').removeClass('is-fixed-panel');
			}, 120);
		});
		$root.on('focusin.genzPin', '.menu0 > li.hasChild', function () {
			if ($(window).width() < 1200) return;
			pinPanel($(this));
		});
		$root.on('focusout.genzPin', '.menu0 > li.hasChild', function () {
			var el = this;
			setTimeout(function () {
				if (liIsOpen(el)) return;
				$(el).children('.menu1, .mega-box').removeClass('is-fixed-panel');
			}, 120);
		});

		/* R18–R19: pan long menu only when useful; never steal wheel from open mega/page */
		var onNavWheel = function (e) {
			if ($(window).width() < 1200 || !$root.hasClass('is-menu-overflow')) return;
			/* R18: open fixed panel (or hover L1) → do not shift L1 track */
			if ($menu.find('.mega-box.is-fixed-panel, .menu1.is-fixed-panel').length) return;
			if (findOpenHasChild().length) return;
			if ($(e.target).closest('.mega-box, .menu1').length) return;
			var oe = e.originalEvent || e;
			if (!oe) return;
			var dx = oe.deltaX || 0;
			var dy = oe.deltaY || 0;
			var delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
			if (!delta) return;
			var maxShift = getMaxShift();
			var next = Math.max(maxShift, Math.min(0, marginLeft - delta));
			/* R19: at start/end → do not preventDefault (page can scroll) */
			if (next === marginLeft) return;
			if (e.cancelable) e.preventDefault();
			marginLeft = next;
			applyMargin();
		};
		$nav.off('wheel.genzMenu');
		if ($nav[0] && $nav[0]._genzMenuWheel) {
			$nav[0].removeEventListener('wheel', $nav[0]._genzMenuWheel);
		}
		$nav[0]._genzMenuWheel = onNavWheel;
		$nav[0].addEventListener('wheel', onNavWheel, { passive: false });

		$(window).off('resize.genzMenu scroll.genzMenuPin');
		$(window).on('resize.genzMenu', function () {
			clearTimeout(resizeTimer);
			resizeTimer = setTimeout(function () {
				updateOverflow();
				var $open = findOpenHasChild();
				if ($open.length) pinPanel($open);
			}, 80);
		});
		$(window).on('scroll.genzMenuPin', function () {
			var $open = findOpenHasChild();
			if ($open.length) pinPanel($open);
		});

		updateOverflow();
		setTimeout(updateOverflow, 120);
		setTimeout(updateOverflow, 400);
		setTimeout(updateOverflow, 1000);
		if (document.fonts && document.fonts.ready) {
			document.fonts.ready.then(function () { updateOverflow(); }).catch(function () {});
		}
	},
	shop_notify: function () {
		if (window.noPS && sessionStorage.getItem("shop_notify") == null) {
			if ($(window).width() >= 992) {
				$('.popup-noti').addClass('active');
			}
			sessionStorage.setItem("shop_notify", "yes");
		}

		var syncAria = function () {
			var isOpen = $('.f1genz-genz-popnoti, .popup-noti').hasClass('active');
			$('.f1genz-genz-popnoti__trigger, .f1genz-genz-popnoti .icon, .popup-noti .icon').attr('aria-expanded', isOpen ? 'true' : 'false');
		};
		$('body').off('click.genzPopnotiOpen').on('click.genzPopnotiOpen', '.popup-noti .icon, .f1genz-genz-popnoti__trigger', function (e) {
			e.preventDefault();
			e.stopPropagation();
			$('.popup-noti, .f1genz-genz-popnoti').toggleClass('active');
			syncAria();
		});
		$('body').off('click.genzPopnotiClose').on('click.genzPopnotiClose', '.close-popup-noti, .f1genz-genz-popnoti__close', function (e) {
			e.preventDefault();
			e.stopPropagation();
			$('.popup-noti, .f1genz-genz-popnoti').removeClass('active');
			syncAria();
		});
	},
	shop_newletter: function () {
		var $genzForm = $('.f1genz-genz-footer__newsletter-form');
		if ($genzForm.length > 0) {
			$genzForm.find('input[type="email"]').placeholderTypewriter({
				text: ["Nhận drop mới?", "Nhập email ưu đãi..."]
			});
		}
		// Gold NAD: Mailchimp ajaxChimp on #mc-form4
		if ($('#mc-form4').length && typeof $.fn.ajaxChimp === 'function') {
			$('#mc-form4').ajaxChimp({
				language: 'en',
				callback: function (resp) { F1GENZ.Helper.mailChimpResponse($("#mc-form4"), resp); },
				url: $('#mc-form4').attr('action')
			});
		}
		// Fallback: NAD contact form (no Mailchimp URL)
		$('body').on('submit', '.f1genz-genz-footer__newsletter-form--contact form', function (e) {
			e.preventDefault();
			F1GENZ.Helper.postForm('.f1genz-genz-footer__newsletter-form--contact', '/postcontact');
		});
		if ($('.footers2 .footers2-letter-form').length > 0) {
			$('.footers2-letter-form input[type="email"]').placeholderTypewriter({
				text: ["Bạn cần tư vấn?", "Nhập địa chỉ email của bạn..."]
			});
			if ($('.footers2 #mc-form4').length && typeof $.fn.ajaxChimp === 'function') {
				$('.footers2 #mc-form4').ajaxChimp({
					language: 'en',
					callback: function (resp) { F1GENZ.Helper.mailChimpResponse($("#mc-form4"), resp); },
					url: $('#mc-form4').attr('action')
				});
			} else {
				$('body').on('submit', '.footers2-letter-form form', function (e) {
					e.preventDefault();
					F1GENZ.Helper.postForm('.footers2-letter-form', '/postcontact');
				});
			}
		}
	},
	shop_cart_action: function () {
		$('body').on('click', 'button[data-type="shop-cart-header"]', function () {
			if (window.F1GENZ_vars.template !== "cart") $('body, html').addClass('open-overplay open-noscroll open-cart');
		});
		$('body').on('click', 'button[data-type="shop-cart-sidebar-close"]', function () {
			$('body, html').removeClass('open-noscroll open-overplay open-cart');
		});
		$('body').on('change', '.shop-cart-item .shop-quantity-wrap input[name*="quantity_"]', function () {
			if ($(this).closest('.main-cart').length) return;
			F1GENZ.Helper.updateCart('update', $(this).parents('.shop-cart-item').attr('data-id'), +$(this).val());
		});
		$('body').on('click', 'button[data-type="shop-cart-item-remove"]', function () {
			F1GENZ.Helper.updateCart('delete', $(this).parents('.shop-cart-item').attr('data-id'), 0, $(this).attr('data-href'));
		});
		$('body').on('click', 'button[data-type="shop-cart-sidebar-note-action"]', function () {
			$('.shop-cart-sidebar .shop-cart-sidebar-note').addClass('active');
		});
		$('body').on('click', 'button[data-type="shop-cart-sidebar-note-save"]', function () {
			F1GENZ.Helper.updateCart('updateNote', 0, 0, $(this).prev().val());
		});
	},
	add_item_action: function () {
		$('body').on('click', 'button[data-type="shop-addLoop-button"]', function () {
			var $item = $(this).parents('.product-item');
			if ($(this).prop('disabled') || $item.find('.f1genz-genz-product-card__add--contact').length) return;
			F1GENZ.Helper.updateCart('add', $item.attr('data-id'), 1);
		})
	},
	account_action: function () {
		$('body').on('click', '[data-type="shop-customer-header"]', function (e) {
			var logged = !!(window.F1GENZ_vars && window.F1GENZ_vars.account && window.F1GENZ_vars.account.logged);
			if (logged) {
				e.preventDefault();
				e.stopImmediatePropagation();
				if ($('#accountModal').length) {
					try { $('#accountModal').modal('hide'); } catch (err) {}
				}
				window.location.href = '/account';
				return false;
			}

			if ($(window).width() > 768 && $('#accountModal').length) {
				e.preventDefault();
				$('#accountModal').modal('show');
				return false;
			}

			if ($(window).width() <= 768) {
				e.preventDefault();
				window.location.href = '/account/login';
				return false;
			}
		});
		$('body').on('click', '#accountModal .closeModal', function () {
			$('#accountModal').modal('hide');
		});
	},
	syncQuantityButtons: function ($root) {
		var $scope = $root && $root.length
			? $root.filter('.shop-quantity').add($root.find('.shop-quantity'))
			: $('.shop-quantity');
		$scope.each(function () {
			var $wrap = $(this);
			var $input = $wrap.find('input[type="number"], input[name*="quantity"]').first();
			var $minus = $wrap.find('button[data-type="shop-quantity-minus"]');
			if (!$input.length || !$minus.length) return;
			var qty = parseInt($input.val(), 10) || 1;
			var atMin = qty <= 1;
			$minus.prop('disabled', atMin);
			$minus.attr('aria-disabled', atMin ? 'true' : 'false');
			if (atMin) {
				$minus.attr('title', 'Số lượng tối thiểu là 1');
			} else {
				$minus.attr('title', 'Giảm số lượng');
			}
		});
	},
	quantity_action: function () {
		F1GENZ.General.syncQuantityButtons();
		$('body').on('click', 'button[data-type*="shop-quantity"]', function (e) {
			var $btn = $(this);
			if ($btn.prop('disabled') || $btn.attr('aria-disabled') === 'true') {
				e.preventDefault();
				return false;
			}
			var type = ($btn.attr('data-type') || '').toString();
			var $wrap = $btn.closest('.shop-quantity');
			var $input = $wrap.find('input').first();
			if (!$input.length) return;
			var current = parseInt($input.val(), 10) || 1;
			var next = current;
			if (type === 'shop-quantity-minus') {
				if (current <= 1) {
					F1GENZ.General.syncQuantityButtons($wrap);
					return false;
				}
				next = current - 1;
			} else if (type === 'shop-quantity-plus') {
				next = current + 1;
			} else {
				return;
			}
			$input.val(next);
			F1GENZ.General.syncQuantityButtons($wrap);
			$input.trigger('change');
		});
		$('body').on('change input', '.shop-quantity input', function () {
			F1GENZ.General.syncQuantityButtons($(this).closest('.shop-quantity'));
		});
	},
	contact_popup: function () {
		if ($('#shop-modal-contact #mc-form2').length && typeof $.fn.ajaxChimp === 'function') {
			$('#shop-modal-contact #mc-form2').ajaxChimp({
				language: 'en',
				callback: function (resp) { F1GENZ.Helper.mailChimpResponse($("#mc-form2"), resp); },
				url: $('#shop-modal-contact #mc-form2').attr('action')
			});
		}
		$('body').on('submit', '#shop-modal-contact form:not(#mc-form2)', function (e) {
			e.preventDefault();
			F1GENZ.Helper.postForm('#shop-modal-contact', '/postcontact');
		});
		if (window.F1GENZ_vars.shop.featured.contactPopup.check && window.F1GENZ_vars.template === 'index') {
			setTimeout(function () {
				if (sessionStorage.contact_popup == null) {
					$('#shop-modal-contact').modal();
					sessionStorage.contact_popup = 'show';
				}
			}, window.F1GENZ_vars.shop.featured.contactPopup.time);
		}
	},
	phone_popup: function () {
		$('body').on('submit', '.modal-phone form', function (e) {
			e.preventDefault();
			$(this).find("#shop-modal-phone-email").val(`${$(this).find("#shop-modal-phone-number").val()}@gmail.com`);
			F1GENZ.Helper.postForm('.modal-phone', '/postcontact');
		})
	},
	scrollPage: function () {
		var scroll_init = 0;
		var isGenz = $('body').hasClass('f1genz-genz');
		var $genzHeader = $('.f1genz-genz-header.is-sticky, .f1genz-genz-header[data-f1genz-header-sticky="true"]');

		var syncStickyOffsets = function () {
			if (!$genzHeader.length) return;
			var el = $genzHeader.get(0);
			if (!el) return;
			var h = Math.ceil(el.getBoundingClientRect().height || el.offsetHeight || 0);
			if (h < 48) return;
			document.documentElement.style.setProperty('--f1genz-sticky-header-h', h + 'px');
			document.body.style.setProperty('--f1genz-sticky-header-h', h + 'px');
		};
		var updateGenzSticky = function (scroll_top) {
			if (!$genzHeader.length) return;

			if (scroll_top > 8) {
				$('body').addClass('is-header-stuck');
			} else {
				$('body').removeClass('is-header-stuck');
			}
		};
		if (!isGenz && $(window).scrollTop() > ($(".main-layout").offset().top + 50)) $('.header').addClass("forFixed");
		if (isGenz) {
			syncStickyOffsets();
			updateGenzSticky($(window).scrollTop() || 0);
			$(window).on('resize', function () { syncStickyOffsets(); });
			if (typeof window.ResizeObserver === 'function' && $genzHeader.get(0)) {
				try {
					var ro = new ResizeObserver(function () { syncStickyOffsets(); });
					ro.observe($genzHeader.get(0));
				} catch (e) {  }
			}
		}
		$(window).on('scroll', function () {
			var scroll_top = $(this).scrollTop();
			if (isGenz) updateGenzSticky(scroll_top);
			if (scroll_top > ($(".main-layout").offset().top + 50)) {
				$('.back-to-top').addClass('active');
				if (!isGenz) {
					$('.header').addClass("forFixed");
					if (scroll_top > scroll_init) {
						$('header').addClass('active');
						scroll_init = scroll_top;
					} else {
						$('header').removeClass('active');
						scroll_init = scroll_top;
					}
				} else {
					scroll_init = scroll_top;
				}
			} else {
				if (!isGenz) {
					$('header').removeClass('active');
					$('.header').removeClass("forFixed");
				}
				$('.back-to-top').removeClass('active');
			}
			$('.tool-search-smart').parent().removeClass('active show');
			$('.tool-search input[name="q"]').val("");
		});
	},
	backToTop: function () {
		$('body').on("click", ".back-to-top", function () {
			$('html, body').animate({
				scrollTop: 0
			}, 600);
		});
	},
	removeAll: function () {
		$("body").on("click", ".sweet-overlay", function () {
			if (swal) swal.close();
		})
		$('body').on('click touchstart', '.overplay-all', function (e) {
			e.preventDefault();
			$('header.header').removeClass('open-menuMob');
			$('header.header .header-menu-wrap .header-menu-left .header-menu-sidebar').removeClass('active');
			$('.main-article-share-cta').removeClass('show');
			$('.shop-filter').removeClass('active');
			$('body, html').removeClass('open-overplay open-noscroll open-home-sidebar open-wishlist open-compare open-filter-mobile open-cart open-smart-search open-share open-article-menu open-menu-mobile open-modalContact');
			$('.home-product-pos-item').removeClass('left right');
			$('.home-product-big-image-pos').removeClass('left right');
			if ($(window).width() < 991) {
				$('.shop-filter').removeClass('active');
				$('.shop-filter .shop-filter-list').slideUp();
			}
			setTimeout(function () {
				$('button[data-type="shop-menu-mobile-header"]').removeAttr("style");
			}, 100)
		})
	},
	menu_mobile: function () {
		/* R50: mobile menu freeze — click-only open, drawer-scoped toggle, deferred typewriter */
		var mobileMq = window.matchMedia('(max-width: 1199.98px)');
		var typewriterReady = false;
		var drawerSel = '.shop-menu-mobile, .f1genz-genz-mobile-menu';

		function markOnlyMenuMob() {
			var $targets = $('.header-menu-center, .f1genz-genz-header__desktop-menu');
			if (mobileMq.matches) $targets.addClass('onlyMenuMob');
			else $targets.removeClass('onlyMenuMob');
		}
		markOnlyMenuMob();

		function restoreMenuTrigger() {
			$('button[data-type="shop-menu-mobile-header"]').removeAttr('style');
		}

		function initMenuMobTypewriter() {
			if (typewriterReady) return;
			if (typeof jQuery.fn.placeholderTypewriter !== 'function') return;
			var $input = $(drawerSel).find('form input[type="email"]');
			if (!$input.length) return;
			try {
				$input.placeholderTypewriter({
					text: ['Bạn cần tư vấn?', 'Nhập địa chỉ email của bạn...']
				});
				typewriterReady = true;
			} catch (err) { /* ignore plugin errors so drawer stays usable */ }
		}

		function openMobileMenu($btn) {
			if ($('body').hasClass('open-menu-mobile')) return;
			$('body, html').addClass('open-overplay open-noscroll open-menu-mobile');
			if ($btn && $btn.length) $btn.css('pointer-events', 'none');
			initMenuMobTypewriter();
		}

		function closeMobileMenu() {
			$('body, html').removeClass('open-overplay open-noscroll open-menu-mobile');
			setTimeout(restoreMenuTrigger, 100);
		}

		/* click only — `click touch` double-fires and can lock the UI */
		$('body').off('click.genzMenuMobOpen click.genzMenuMobClose');
		$('body').on('click.genzMenuMobOpen', 'button[data-type="shop-menu-mobile-header"]', function (e) {
			e.preventDefault();
			openMobileMenu($(this));
		});
		$('body').on('click.genzMenuMobClose', 'button[data-type="close-menu-mobile"]', function (e) {
			e.preventDefault();
			closeMobileMenu();
		});

		/* Legacy accordion: never run inside the mobile drawer (wrong .next() target = button) */
		$('body').off('click.genzMenuMobLegacySpan');
		$('body').on('click.genzMenuMobLegacySpan', '.onlyMenuMob .hasChild > a span', function (e) {
			if ($(this).closest(drawerSel).length) return;
			e.preventDefault();
			e.stopPropagation();
			var $a = $(this).parent();
			$a.toggleClass('active');
			var $panel = $a.nextAll('ul, .mega-box').first();
			if ($panel.length) $panel.stop(true, true).slideToggle();
		});

		/* Drawer-only chevron toggle (do not match desktop [data-type] globally) */
		$('body').off('click.genzMenuMobToggle');
		var drawerToggleSel = '.shop-menu-mobile .menu-child-toggle, .f1genz-genz-mobile-menu .menu-child-toggle, .shop-menu-mobile [data-type="menu-child-toggle"], .f1genz-genz-mobile-menu [data-type="menu-child-toggle"]';
		$('body').on('click.genzMenuMobToggle', drawerToggleSel, function (e) {
			e.preventDefault();
			e.stopPropagation();
			if (!mobileMq.matches) return;
			try {
				var $btn = $(this);
				if (!$btn.closest(drawerSel).length) return;
				var $li = $btn.closest('li.hasChild');
				if (!$li.length) return;

				var $sub = $li.children('ul.menu1, ul.menu2, ul.menu3, .mega-box').first();
				if (!$sub.length) $sub = $btn.siblings('ul.menu1, ul.menu2, ul.menu3, .mega-box').first();
				if (!$sub.length) $sub = $li.find('> .mega-box, > ul.menu1, > ul.menu2, > ul.menu3').first();

				var willOpen = !$li.hasClass('is-open');
				$li.toggleClass('is-open', willOpen);
				$btn.attr('aria-expanded', willOpen ? 'true' : 'false');
				$btn.toggleClass('is-open', willOpen);

				if (!$sub.length) return;
				$sub.stop(true, true).attr('style', '');
				if (willOpen) {
					if ($sub.hasClass('mega-box')) {
						$sub.find('> .container, .mega-box-wrap, .mega-box-right').attr('style', '');
						var $menu1 = $sub.find('ul.menu1').first();
						$menu1.attr('style', '');
						$menu1.find('ul.menu2, ul.menu3').attr('style', '');
						$menu1.find('li.is-open').removeClass('is-open')
							.children('.menu-child-toggle').removeClass('is-open').attr('aria-expanded', 'false');
					}
				} else {
					$li.find('li.is-open').removeClass('is-open')
						.children('.menu-child-toggle').removeClass('is-open').attr('aria-expanded', 'false');
					$li.find('ul.menu2, ul.menu3').attr('style', '');
				}
			} catch (err) {
				if (window.console && console.warn) console.warn('[menu_mobile]', err);
			}
		});

		$('body').off('submit.genzMenuMobForm').on('submit.genzMenuMobForm', drawerSel + ' form, .onlyMenuMob form', function (e) {
			e.preventDefault();
			var $root = $(this).closest('.shop-menu-mobile, .f1genz-genz-mobile-menu, .onlyMenuMob');
			F1GENZ.Helper.postForm($root.length ? $root : '.onlyMenuMob', '/postcontact');
		});

		$('body').off('click.genzMenuMobSidebar').on('click.genzMenuMobSidebar', '.header-menu-left span, .header-menu-left svg', function () {
			if (!mobileMq.matches) return;
			if ($(this).parent().find('.header-menu-sidebar').hasClass('active')) {
				$('.header').removeClass('open-menuMob');
				$(this).parent().find('.header-menu-sidebar').removeClass('active');
				$('body, html').removeClass('open-overplay');
			} else {
				$('.header').addClass('open-menuMob');
				$(this).parent().find('.header-menu-sidebar').addClass('active');
				$('body, html').addClass('open-overplay');
			}
		});
		$('body').off('click.genzMenuMobSidebarChild').on('click.genzMenuMobSidebarChild', '.header-menu-left .header-menu-sidebar .hasChild > a', function (e) {
			e.preventDefault();
			if (mobileMq.matches) $(this).parent().toggleClass('activeChild');
		});
	},
	toggleFooter: function () {
		if ($(window).width() <= 768) {
			$('body').on('click', '.footer .footer-top-item h4, .footers2 .footers2-top-item h4', function () {
				$(this).toggleClass('active');
				$(this).next().slideToggle();
			});
		}
		if ($('body').data('f1genz-footer-acc-ready')) return;
		$('body').data('f1genz-footer-acc-ready', true);
		$('body').on('click', '.f1genz-genz-footer__acc-btn', function (e) {
			if (window.matchMedia('(min-width: 576px)').matches) return;
			e.preventDefault();
			var $btn = $(this);
			var $col = $btn.closest('[data-f1genz-footer-acc]');
			var willOpen = !$col.hasClass('is-open');
			$col.siblings('[data-f1genz-footer-acc].is-open').each(function () {
				$(this).removeClass('is-open')
					.find('.f1genz-genz-footer__acc-btn').attr('aria-expanded', 'false');
			});
			$col.toggleClass('is-open', willOpen);
			$btn.attr('aria-expanded', willOpen ? 'true' : 'false');
		});
	},
		f1genzSmartSearch: function () {
			var $header = $('.f1genz-genz-header');
			var $search = $header.find('.f1genz-genz-smart-search');
			if (!$search.length || $header.data('f1genz-genz-search-ready')) return;
			$header.data('f1genz-genz-search-ready', true);

			var $form = $search.find('[data-f1genz-genz-search-form]');
			var $input = $search.find('[data-f1genz-genz-search-input]');
			var $results = $search.find('[data-f1genz-genz-search-results]');
			var searchTimer;
			var lastQuery = '';

			function openSearch(event) {
				if (event) event.preventDefault();
				$search.removeAttr('hidden');
				if ($search[0]) void $search[0].offsetWidth;
				$('body, html').addClass('open-overplay open-noscroll open-smart-search');
				window.setTimeout(function () { $input.trigger('focus'); }, 40);
			}

			function closeSearch(event) {
				if (event) event.preventDefault();
				$('body, html').removeClass('open-overplay open-noscroll open-smart-search');
				$input.val('');
				$results.empty();
				lastQuery = '';
				$form.removeClass('is-querying');
				window.setTimeout(function () {
					if (!$('body').hasClass('open-smart-search')) $search.attr('hidden', 'hidden');
				}, 200);
			}

			function runSmartSearch(query) {
				var value = (query || '').trim();
				if (!value) {
					$results.empty();
					$form.removeClass('is-querying');
					lastQuery = '';
					return;
				}
				if (value === lastQuery) return;
				lastQuery = value;
				$form.addClass('is-querying');
				$.get('/search?type=product&q=' + encodeURIComponent(value) + '&view=smart')
					.done(function (response) {
						if (lastQuery === value) $results.html(response || '');
					})
					.fail(function () {
						if (lastQuery === value) $results.html('<p>Không tải được gợi ý. Thử lại hoặc nhấn Tìm kiếm.</p>');
					});
			}
			$header.on('click.genzSearch', '.f1genz-genz-header__search-toggle', openSearch);
			$header.on('click.genzSearch', '[data-f1genz-genz-search-close]', closeSearch);
			$('body').on('click.genzSearch', '.overplay-all', closeSearch);
			$form.on('submit.genzSearch', function (event) {
				event.preventDefault();
				var value = ($input.val() || '').trim();
				if (!value) return $input.trigger('focus');
				window.location.href = '/search?type=product&q=' + encodeURIComponent(value);
			});
			$input.on('input.genzSearch', function () {
				var value = $(this).val() || '';
				window.clearTimeout(searchTimer);
				if (!value.trim()) return runSmartSearch('');
				searchTimer = window.setTimeout(function () { runSmartSearch(value); }, 220);
			});
			$(document).on('keydown.genzSearch', function (event) {
				if (event.key === 'Escape' && $('body').hasClass('open-smart-search')) closeSearch(event);
			});
			['mouseup', 'touchstart'].forEach(function (eventName) {
				document.addEventListener(eventName, function (event) {
					if (!$('body').hasClass('open-smart-search')) return;
					if (event.target && event.target.closest && event.target.closest('.f1genz-genz-smart-search__panel')) event.stopImmediatePropagation();
				}, true);
			});
		},
		toolSearch: function () {
		try {
				this.f1genzSmartSearch();
			$('.tool-search input[name="q"]').placeholderTypewriter({
				text: ["Tìm kiếm sản phẩm...", "Bạn cần tìm gì...?", "Nhập tên sản phẩm..."]
			});
			$('body').on('keyup', '.tool-search input[name="q"]', function (e) {
				e.preventDefault();
				if (e.which !== 40 && e.which !== 38) {
					var s = $(this).val();
					if (typeof s === 'string' && s.length > 0) {
						$.get('/search?type=product&q=' + encodeURIComponent(s) + '&view=smart', function (res) {
							$('.tool-search-smart').html(res).parent().addClass('active');
						});
					} else {
						$('.tool-search-smart').parent().removeClass('active');
					}
				}
			});
			$(document).on('mouseup touchstart', function (e) {
				var container = $('.tool-search, button[data-type="shop-search-mobile"]');
				if (!container.is(e.target) && container.has(e.target).length === 0) {
					$('.tool-search').removeClass('active show');
					$('.tool-search input[name="q"]').val("");
				}
			});
			$('body').on('click', '.tool-search .tool-search-overplay', function (e) {
				e.preventDefault();
				$('.tool-search-smart').parent().removeClass('active show');
				$('.tool-search input[name="q"]').val("");
			})
			$('body').on('submit', '.tool-search', function (e) {
				e.preventDefault();
				var s = $(this).find('input[name="q"]').val();
				window.location.href = '/search?type=product&q=' + encodeURIComponent(s);
			})
			$('body').on('click', '.header button[data-type="shop-search-mobile"]', function (e) {
				e.preventDefault();
				if ($(this).hasClass('f1genz-genz-header__search-toggle')) return;
					$('.tool-search').toggleClass('show');
			})
		} catch (e) {}
	},
};
F1GENZ.Wishlist = {
	init: function () {
		F1GENZ.Helper.updateWCS('list_wishlist', null, '.shop-wishlist-modal .shop-wishlist-modal-body', 'item_small', null);
		this.action();
	},
	action: function () {
		$('body').on('click', 'button[data-type="shop-wishlist-modal-close"]', function () {
			$('.overplay-all').trigger('click');
		})
		$('body').on('click', '.shop-tool[data-type="shop-wishlist-header"]', function () {
			$('body, html').removeClass('open-compare').addClass('open-noscroll open-overplay open-wishlist');
		})
		$('body').on('click', 'button[data-type="shop-wishlist-button-add"]', function () {
			let handle = $(this).parents('.product-item').attr('data-handle');
			if ($(this).hasClass('inStorage')) {
				$('.shop-tool[data-type="shop-wishlist-header"]').trigger('click');
			} else {
				F1GENZ.Helper.updateWCS(
					'list_wishlist',
					handle,
					'.shop-wishlist-modal .shop-wishlist-modal-body',
					'item_small',
					'set'
				);
			}
		})
		$('body').on('click', 'button[data-type="shop-wishlist-button-remove"]', function () {
			let handle = $(this).parents('.product-item').attr('data-handle');
			F1GENZ.Helper.updateWCS(
				'list_wishlist',
				handle,
				'.shop-wishlist-modal .shop-wishlist-modal-body',
				'item_small',
				'remove'
			);
		})
	}
}
F1GENZ.Compare = {
	currentType: null,
	init: function () {
		F1GENZ.Helper.updateWCS('list_compare', null, '.shop-compare-modal .shop-compare-modal-body', 'item_compare', null);
		this.action();
	},
	getCurrentType: function(){
		if($('.shop-compare-modal .shop-compare-modal-body .product-item').length > 0){
			return $('.shop-compare-modal .shop-compare-modal-body .product-item').eq(0).attr("data-product-type");
		}else return null;
	},
	action: function () {
		let self = this;
		$('body').on('click', 'button[data-type="shop-compare-modal-close"]', function () {
			$('.overplay-all').trigger('click');
		})
		$('body').on('click', '.shop-tool[data-type="shop-compare-header"]', function () {
			$('body, html').removeClass('open-wishlist').addClass('open-noscroll open-overplay open-compare');
		})
		$('body').on('click', 'button[data-type="shop-compare-button-add"]', function () {
			let handle = $(this).parents('.product-item').attr('data-handle');
			let productType = $(this).parents('.product-item').attr('data-product-type');
			let currentType = self.getCurrentType();
			var sameTypeOnly = $('.shop-compare-modal').attr('data-f1genz-same-type') !== '0';
			if(sameTypeOnly && currentType && currentType != productType){
				swal({
					title: "",
					text: "Chỉ có thể so sánh các sản phẩm cùng loại với nhau",
					icon: "info",
					showCancelButton: true,
					cancelButtonText: "Đóng",
					cancelButtonColor: "#F30",
					confirmButtonText: "Ghi đè danh sách",
					confirmButtonColor: "var(--color_main)",
					allowOutsideClick: true,
				}, function (confirm) {
					if (confirm){
						F1GENZ.Helper.removeProductList('list_compare');
						F1GENZ.Helper.updateWCS(
							'list_compare',
							handle,
							'.shop-compare-modal .shop-compare-modal-body',
							'item_compare',
							'set'
						);
						$('.shop-tool[data-type="shop-compare-header"]').trigger('click');
					}
				});
				return false;
			}
			if ($(this).hasClass('inStorage')) {
				$('.shop-tool[data-type="shop-compare-header"]').trigger('click');
			} else {
				F1GENZ.Helper.updateWCS(
					'list_compare',
					handle,
					'.shop-compare-modal .shop-compare-modal-body',
					'item_compare',
					'set'
				);
			}
		})
		$('body').on('click', 'button[data-type="shop-compare-button-remove"]', function () {
			let handle = $(this).parents('.product-item').attr('data-handle');
			F1GENZ.Helper.updateWCS(
				'list_compare',
				handle,
				'.shop-compare-modal .shop-compare-modal-body',
				'item_compare',
				'remove'
			);
		})
	}
}
F1GENZ.Quickview = {
	statusVariants: {},
	statusOption1: {},
	_imageToken: 0,
	_busy: false,
	init: function () {
		var self = this;
		$('body').on('click', '#product-quickview button[data-type="product-quickview-add"]', function () {
			let thisId = $('#product-quickview #product-quickview-select').val();
			let thisVal = Number($('#product-quickview [name="product-quickview-quantity"]').val());
			Fancybox.close();
			F1GENZ.Helper.updateCart('add', thisId, thisVal);
		});
		$('body').on('click', 'button[data-type="shop-quickview-button"]', function () {
			let handle = $(this).parents('.product-item').attr('data-handle');
			const fancy_quickview = new Fancybox([{ src: `/search?q=alias:${handle}&view=quickview`, type: "ajax" }], {
				infinite: false,
				groupAttr: null,
				hideScrollbar: false,
				dragToClose: false,
				Toolbar: false,
				on: {
					reveal: (fancybox, slide) => {
						self._imageToken = 0;
						self._busy = false;
						F1GENZ.Helper.productSlider('#product-quickview .product-quickview-feature', 1, 1, 1, 1, {
							arrows: true,
							speed: 180,
							waitForAnimate: false,
							infinite: false,
							lockSlides: false
						});
						self.changeOption();
						self.render();
						self.setStatusVariants();
						self.checkOptionFirst();
					},
					destroy: () => {
						self._imageToken = 0;
						self._busy = false;
						var $root = $('#product-quickview .product-quickview-feature');
						if ($root.hasClass('slick-initialized')) {
							try { $root.slick('unslick'); } catch (e) {}
						}
					}
				}
			});
		})
	},
	setStatusVariants: function () {
		var self = this;
		var opsAll = [];
		var ops1 = [];
		$.each(window.F1GENZ_vars.quickview.variants, function (i, v) {
			var flagOpsAll = { val: '', status: '' };
			if ($.inArray(v['options'], opsAll) === -1) {
				flagOpsAll.val = v['options'].toString();
				flagOpsAll.status = v.available;
				opsAll.push(flagOpsAll);
			}
			if ($.inArray(v['option1'], ops1) === -1) {
				ops1.push(v['option1']);
			}
		});
		self.statusVariants = opsAll;
		self.statusOption1 = ops1;
	},
	checkOptionFirst: function () {
		var self = this;
		var flagClick0 = false;
		$('#product-quickview .product-sw-line').eq(0).find('.product-sw-select-item input').addClass('soldOut').prop('checked', false);
		$.each(self.statusOption1, function (keyC1, valC1) {
			$.each(self.statusVariants, function (keyC2, valC2) {
				if (String(valC2.val).indexOf(valC1) !== -1) {
					if (valC2.status === true) {
						$('#product-quickview .product-sw-select-item input[value="' + valC1 + '"]').removeClass('soldOut');
						if (flagClick0 == false) {
							flagClick0 = true;
							$('#product-quickview .product-sw-select-item input[value="' + valC1 + '"]').trigger('click');
						}
					}
				}
			})
		})
	},
	checkAvailable: function (type, name, value) {
		var self = this;
		if (name.indexOf(1) !== -1) {
			$('#product-quickview .product-sw-line').eq(1).find('.product-sw-select-item input').addClass('soldOut').prop('checked', false);
			$('#product-quickview .product-sw-line').eq(2).find('.product-sw-select-item input').addClass('soldOut').prop('checked', false);
			var flagClick1 = false;
			$('#product-quickview .product-sw-line').eq(1).find('input').each(function (key1, val1) {
				var flagOption1 = $(this).val();
				if (window.F1GENZ_vars.quickview.options.length === 3) {
					$('#product-quickview .product-sw-line').eq(2).find('input').each(function (key1, val1) {
						var flagOption2 = $(this).val();
						var flagCheck = `${value},${flagOption1},${flagOption2}`;
						$.each(self.statusVariants, function (keyC, valC) {
							if (String(valC.val) === String(flagCheck) && valC.status) {
								$('#product-quickview .product-sw-select-item input[value="' + flagOption1 + '"]').removeClass('soldOut');
								$('#product-quickview .product-sw-select-item input[value="' + flagOption2 + '"]').removeClass('soldOut');
								if (flagClick1 == false) {
									flagClick1 = true;
									$('#product-quickview .product-sw-select-item input[value="' + flagOption1 + '"]').trigger('click');
								}
								return false;
							}
						})
					});
				} else {
					var flagCheck = `${value},${flagOption1}`
					$.each(self.statusVariants, function (keyC, valC) {
						if (String(valC.val) === String(flagCheck) && valC.status) {
							$('#product-quickview .product-sw-select-item input[value="' + flagOption1 + '"]').removeClass('soldOut');
							if (flagClick1 == false) {
								flagClick1 = true;
								$('#product-quickview .product-sw-select-item input[value="' + flagOption1 + '"]').trigger('click');
							}
							return false;
						}
					})
				}
			})
		} else if (name.indexOf(2) !== -1) {
			if (window.F1GENZ_vars.quickview.options.length == 3) {
				var flagClick2 = false;
				$('#product-quickview .product-sw-line').eq(2).find('input').each(function (key23, val3) {
					var flagOption2 = $(this).val();
					var flagCheck = `${$('#product-quickview .product-sw-line').eq(0).find('input:checked').val()},${value},${flagOption2}`;
					$.each(self.statusVariants, function (keyC, valC) {
						if (String(valC.val) === String(flagCheck) && valC.status) {
							$('#product-quickview .product-sw-select-item input[value="' + value + '"]').removeClass('soldOut');
							$('#product-quickview .product-sw-select-item input[value="' + flagOption2 + '"]').removeClass('soldOut');
							if (flagClick2 == '') {
								flagClick2 = true;
								$('#product-quickview .product-sw-select-item input[value="' + flagOption2 + '"]').trigger('click');
							}
							return false;
						}
					})
				})
			}
		}
		return false;
	},
	changeOption: function () {
		var self = this;
		$('body').off('change.f1genzQvSwatch', '#product-quickview .trigger-option-sw');
		$('body').on('change.f1genzQvSwatch', '#product-quickview .trigger-option-sw', function () {
			var name = $(this).attr('data-name');
			var value = $(this).val();

			var $sel = $('#product-quickview select[data-option=' + name + '][id^="product-quickview-select"]');
			if ($sel.length && $sel.val() !== value) {
				$sel.val(value).trigger('change');
			} else if ($sel.length) {
				$sel.trigger('change');
			}
			self.checkAvailable(true, name, value);
		});
	},
	render: function () {
		new NAD.OptionSelectors("product-quickview-select", {
			product: window.F1GENZ_vars.quickview,
			onVariantSelected: function (variant, selector) {
				F1GENZ.Quickview.variants(variant, selector);
			}
		});
	},
	resolveVariantMedia: function (variant) {
		if (!variant) return null;
		var media = variant.featured_image || variant.image || null;
		if (!media) return null;
		if (typeof media === 'string') return { src: media, id: null, position: null };
		return {
			src: media.src || '',
			id: media.id || null,
			position: media.position || null
		};
	},
	findGallerySlideIndex: function ($root, media) {
		if (!$root || !$root.length || !media) return -1;

		var $scope = $root.find('.slick-slide:not(.slick-cloned)');
		if (!$scope.length) $scope = $root;

		var $img = $();
		if (media.id) {
			$img = $scope.find('img[data-id="' + media.id + '"]').first();
		}
		if (!$img.length && media.src) {
			var file = String(media.src).split('?')[0].split('/').pop();
			$scope.find('img').each(function () {
				var s = this.getAttribute('src') || '';
				var sFile = s.split('?')[0].split('/').pop();

				if (s === media.src || (file && sFile === file)) {
					$img = $(this);
					return false;
				}
			});
		}
		if (!$img.length && media.position) {
			$img = $scope.find('img[data-index="' + media.position + '"], a[data-index="' + media.position + '"] img').first();
		}
		if (!$img.length) return -1;

		var $slide = $img.closest('.slick-slide');
		if ($slide.length && typeof $slide.data('slick-index') === 'number') {
			return $slide.data('slick-index');
		}
		var dataIndex = parseInt($img.attr('data-index') || $img.closest('a').attr('data-index'), 10);
		if (!isNaN(dataIndex) && dataIndex > 0) return dataIndex - 1;
		return -1;
	},
	goToVariantImage: function (variant) {
		var self = this;
		var media = this.resolveVariantMedia(variant);
		if (!media || (!media.src && !media.id && !media.position)) return;

		var token = ++this._imageToken;
		var $root = $('#product-quickview .product-quickview-feature');
		if (!$root.length) return;

		var apply = function () {
			if (token !== self._imageToken) return;

			var target = self.findGallerySlideIndex($root, media);
			if (target < 0) return;

			if ($root.hasClass('slick-initialized')) {
				try {
					$root.slick('slickSetOption', 'waitForAnimate', false, false);
					$root.slick('slickGoTo', target, true);
				} catch (err) {
					setTimeout(function () {
						if (token !== self._imageToken) return;
						if ($root.hasClass('slick-initialized')) {
							try { $root.slick('slickGoTo', target, true); } catch (e2) {}
						}
					}, 50);
				}
			}
		};

		if (window.requestAnimationFrame) {
			window.requestAnimationFrame(apply);
		} else {
			apply();
		}
	},
	variants: function (variant, selector) {
		if (variant) {
			F1GENZ.Quickview.goToVariantImage(variant);
			window.F1GENZ_vars.quickview.availableOption = variant.available;

			var saleChange = Math.round(100 - (variant.price / (variant.compare_at_price / 100)));
			var salePercent = 100 - (variant.price / (variant.compare_at_price / 100));
			if (salePercent < 1) saleChange = 1;
			if (salePercent > 99) saleChange = 99;
			if (variant.price == 0) {
				$('#product-quickview .product-quickview-price .product-quickview-price-compare').prop('hidden', true);
				$('#product-quickview .product-quickview-price .product-quickview-price-discount').prop('hidden', true);
				$('#product-quickview .product-quickview-price .product-quickview-price-this').addClass('contact').html(`<strong>${window.F1GENZ_vars.product.featured.contact_0.text}</strong>`);
			} else {
				$('#product-quickview .product-quickview-price .product-quickview-price-this').removeClass('contact').text(NAD.formatMoney(variant.price, window.F1GENZ_vars.formatMoney));
				if (variant.compare_at_price > variant.price) {
					$('#product-quickview .product-quickview-price .product-quickview-price-compare').text(NAD.formatMoney(variant.compare_at_price, window.F1GENZ_vars.formatMoney)).prop('hidden', false);
					$('#product-quickview .product-quickview-price .product-quickview-price-discount').html('Tiết kiệm ' + saleChange + '%').prop('hidden', false);
				} else {
					$('#product-quickview .product-quickview-price .product-quickview-price-compare').prop('hidden', true);
					$('#product-quickview .product-quickview-price .product-quickview-price-discount').prop('hidden', true);
				}
			}
			$('#product-quickview .product-quickview-info .product-quickview-info-sku span').html(variant.sku != null && variant.sku != '' ? variant.sku : 'Đang cập nhật');
			$('#product-quickview .product-quickview-info .product-quickview-info-barcode span').html(variant.barcode != null && variant.barcode != '' ? variant.barcode : 'Đang cập nhật');

			if (variant.available) {
				if (variant.price !== 0) {
					$('#product-quickview .product-quickview-quantity').show();
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"]').attr('disabled', false);
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"] span').html("Chọn ngay sản phẩm bạn yêu thích")
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"] strong').html("Thêm vào giỏ");
				} else {
					$('#product-quickview .product-quickview-quantity').hide();
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"]').attr('disabled', true);
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"] span').html("Liên hệ để được tư vấn thêm")
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"] strong').html("Liên hệ ngay");
				}
			} else {
				if (variant.price !== 0) {
					$('#product-quickview .product-quickview-quantity').hide();
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"]').attr('disabled', true);
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"] span').html("Liên hệ để được tư vấn thêm")
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"] strong').html("Tạm hết hàng");
				} else {
					$('#product-quickview .product-quickview-quantity').hide();
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"]').attr('disabled', true);
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"] span').html("Liên hệ để được tư vấn thêm")
					$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"] strong').html("Liên hệ ngay");
				}
			}
		} else {
			$('#product-quickview .product-quickview-price .product-quickview-price-compare').prop('hidden', true);
			$('#product-quickview .product-quickview-price .product-quickview-price-discount').prop('hidden', true);
			$('#product-quickview .product-quickview-price .product-quickview-price-this').addClass('contact').html(`<strong>${window.F1GENZ_vars.product.featured.contact_0.text}</strong>`);
			$('#product-quickview .product-quickview-quantity').hide();
			$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"]').attr('disabled', true);
			$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"] span').html("Liên hệ để được tư vấn thêm")
			$('#product-quickview .product-quickview-cta button[data-type="product-quickview-add"] strong').html("Liên hệ ngay");
			window.F1GENZ_vars.quickview.availableOption = false;
		}
	},
};
F1GENZ.PopSale = {
	showTimer: null,
	hideTimer: null,
	interval: null,
	init: function () {
		this.generate();
	},
	hide: function ($popup) {
		$popup.removeClass('is-visible').attr('hidden', 'hidden');
		if (this.hideTimer) window.clearTimeout(this.hideTimer);
	},
	validPath: function (value) {
		if (typeof value !== 'string' || value.charAt(0) !== '/' || value.indexOf('//') === 0) return '';
		return value;
	},
	validImage: function (value) {
		if (typeof value !== 'string' || !value) return '';
		try {
			var parsed = new URL(value, window.location.origin);
			return parsed.protocol === 'https:' || parsed.origin === window.location.origin ? parsed.href : '';
		} catch (error) {
			return '';
		}
	},
	generate: function () {
		var self = this;
		var config = window.F1GENZ_vars && window.F1GENZ_vars.shop && window.F1GENZ_vars.shop.featured && window.F1GENZ_vars.shop.featured.popSale;
		if (!config || !config.check || typeof config.handle !== 'string' || !config.handle.trim()) return false;
		var $popup = $('.pop-sale, .f1genz-genz-pop-sale');
		if (!$popup.length) return false;
		self.hide($popup);
		var names = (config.names || 'Minh Kha,Lan Anh,Hoàng Nam,Thu Hà,Đức Anh').split(',').map(function (name) {
			return $.trim(name);
		}).filter(Boolean);
		if (!names.length) names = ['Minh Kha', 'Lan Anh', 'Hoàng Nam'];
		var products = [];
		var showOnce = function () {
			if (!products.length) return;
			var product = products[Math.floor(Math.random() * products.length)];
			var name = names[Math.floor(Math.random() * names.length)];
			$popup.find('.pop-sale-title').text(product.title).attr('href', product.url);
			$popup.find('.pop-sale-name').text(name);
			$popup.find('.pop-sale-title-buynow').attr('href', product.url);
			$popup.find('.pop-sale-minutes').text(Math.max(1, Math.floor(Math.random() * 59)));
			if (product.image) $popup.find('.pop-sale-img img').attr('src', product.image).attr('alt', product.title);
			$popup.removeAttr('hidden').addClass('is-visible');
			if (self.hideTimer) window.clearTimeout(self.hideTimer);
			self.hideTimer = window.setTimeout(function () { self.hide($popup); }, 6500);
		};
		$('body').off('click.f1genzPopSaleClose').on('click.f1genzPopSaleClose', '[data-f1genz-pop-sale-close]', function (event) {
			event.preventDefault();
			self.hide($popup);
		});
		$.ajax({
			url: '/collections/' + encodeURIComponent(config.handle.trim()) + '?view=pop_sale',
			dataType: 'json'
		}).done(function (result) {
			if (!Array.isArray(result)) return;
			products = result.map(function (item) {
				if (!item || typeof item.title !== 'string') return null;
				var url = self.validPath(item.url);
				if (!url) return null;
				return { title: item.title, url: url, image: self.validImage(item.image) };
			}).filter(Boolean);
			if (!products.length) return;
			if (self.showTimer) window.clearTimeout(self.showTimer);
			if (self.interval) window.clearInterval(self.interval);
			self.showTimer = window.setTimeout(showOnce, 3500);
			self.interval = window.setInterval(showOnce, 15000);
		}).fail(function () {
			self.hide($popup);
		});
	}
};F1GENZ.Stores = {
	_assetMap: null,
	storeData: [],
	currentState: '',
	currentProvince: '',
	getAssetMap: function () {
		if (this._assetMap) return this._assetMap;
		try { this._assetMap = JSON.parse(($('.home-store').attr('data-asset-map') || '{}').trim()); }
		catch (error) { this._assetMap = {}; }
		return this._assetMap;
	},
	extractFileName: function (src) {
		var match = String(src || '').trim().match(/(?:^|\/)([^/?#]+\.(?:jpg|jpeg|png|webp|gif|svg))(?:\?|#|$)/i);
		return match ? match[1] : '';
	},
	resolveStoreImage: function (src) {
		var $image = $('.home-store-image img');
		var fallback = ($image.attr('data-default-src') || $image.attr('src') || '').trim();
		var map = this.getAssetMap();
		var value = String(src || '').trim();
		if (!value) return fallback || map['f1genz-genz-store-interior.jpg'] || '';
		var fileName = this.extractFileName(value);
		if (fileName && map[fileName]) return map[fileName];
		if (value.indexOf('myNAD.com/assets/') > -1 || value.indexOf('/assets/') === 0 || (fileName && value.indexOf('https://') !== 0 && value.indexOf('http://') !== 0)) {
			return fallback || map['f1genz-genz-store-interior.jpg'] || '';
		}
		try {
			var parsed = new URL(value, window.location.origin);
			if (parsed.protocol === 'https:' || parsed.origin === window.location.origin) return parsed.href;
		} catch (error) {}
		return fallback || map['f1genz-genz-store-interior.jpg'] || '';
	},
	setStoreImage: function (src) {
		var $image = $('.home-store-image img');
		if (!$image.length) return;
		var url = this.resolveStoreImage(src);
		if (!url) return;
		$image.attr('src', url).attr('alt', 'Showroom F1GENZ');
		$image.off('error.f1genzStore').on('error.f1genzStore', function () {
			var fallback = $(this).attr('data-default-src');
			if (fallback && $(this).attr('src') !== fallback) $(this).attr('src', fallback);
		});
	},
	normalizeMapUrl: function (value) {
		var raw = String(value || '').trim();
		if (!raw) return '';
		if (raw.charAt(0) === '<') {
			var doc = new DOMParser().parseFromString(raw, 'text/html');
			var iframe = doc.querySelector('iframe');
			raw = iframe ? iframe.getAttribute('src') || '' : '';
		}
		try {
			var parsed = new URL(raw, window.location.origin);
			var host = parsed.hostname.toLowerCase();
			if (parsed.protocol !== 'https:' || (host !== 'www.google.com' && host !== 'maps.google.com')) return '';
			return parsed.href;
		} catch (error) { return ''; }
	},
	renderMap: function (url) {
		var mount = document.querySelector('.home-store-data-main-right');
		if (!mount) return;
		mount.replaceChildren();
		if (!url) return;
		var iframe = document.createElement('iframe');
		iframe.src = url;
		iframe.title = 'Bản đồ cửa hàng F1GENZ';
		iframe.loading = 'lazy';
		iframe.referrerPolicy = 'no-referrer-when-downgrade';
		iframe.setAttribute('allowfullscreen', '');
		mount.appendChild(iframe);
	},
	normalizeStoreRows: function (rows) {
		var self = this;
		if (!Array.isArray(rows)) return [];
		return rows.filter(function (row) { return row && typeof row === 'object'; }).map(function (row) {
			var normalized = Object.assign({}, row);
			normalized['Hình ảnh'] = self.resolveStoreImage(row['Hình ảnh'] || row['Hinh anh'] || row.Image || row.image || row.img || '');
			normalized.mapUrl = self.normalizeMapUrl(row.Iframe || row['Bản đồ'] || row.Map || '');
			return normalized;
		});
	},
	storeUi: function () {
		var $root = $('.home-store');
		return {
			msgError: ($root.attr('data-msg-error') || '').trim(), msgEmpty: ($root.attr('data-msg-empty') || '').trim(),
			labelHours: ($root.attr('data-label-hours') || '').trim(), labelPhone: ($root.attr('data-label-phone') || '').trim(),
			labelMap: ($root.attr('data-label-map') || '').trim(), provincePh: ($root.attr('data-province-ph') || '').trim(),
			districtPh: ($root.attr('data-district-ph') || '').trim()
		};
	},
	showMessage: function (message) {
		var $message = $('.home-store-data-none');
		if (message) $message.text(message).prop('hidden', false).show();
		else $message.empty().prop('hidden', true).hide();
	},
	appendOption: function ($select, value, disabled) {
		var option = document.createElement('option');
		option.value = disabled ? '' : value; option.textContent = value; option.disabled = !!disabled; option.selected = !!disabled;
		$select.append(option);
	},
	uniqueValues: function (rows, key) {
		var seen = {};
		return rows.map(function (row) { return String(row[key] || '').trim(); }).filter(function (value) {
			if (!value || seen[value]) return false; seen[value] = true; return true;
		});
	},
	reset: function (level) {
		var ui = this.storeUi();
		$('.home-store-first').remove();
		$('.home-store-data-main-list, .home-store-data-main-right').empty();
		if (level > 1) { var $district = $('.home-store-data-district').empty(); if (ui.districtPh) this.appendOption($district, ui.districtPh, true); }
		if (level > 2) { var $province = $('.home-store-data-province').empty(); if (ui.provincePh) this.appendOption($province, ui.provincePh, true); }
	},
	renderFallback: function () {
		var ui = this.storeUi();
		$('.home-store-loading').remove(); $('.home-store-wrap').addClass('active'); $('.home-store-first').hide();
		$('.home-store-data-main').hide(); $('.f1genz-genz-home-store').addClass('is-fallback');
		this.showMessage(ui.msgError); this.setStoreImage($('.home-store-image img').attr('data-default-src'));
	},
	buildStates: function () {
		var self = this; var $states = $('.home-store-data-state').empty();
		this.uniqueValues(this.storeData, 'Khu vực').forEach(function (state) {
			var row = self.storeData.find(function (item) { return String(item['Khu vực'] || '').trim() === state; });
			$('<button type="button" class="home-store-data-state-item"></button>').text(state).data('state', state).data('image', row ? row['Hình ảnh'] : '').appendTo($states);
		});
	},
	renderStoreList: function (rows) {
		var self = this; var ui = this.storeUi(); var $list = $('.home-store-data-main-list').empty();
		rows.forEach(function (row) {
			var $item = $('<div class="home-store-data-main-list-item"></div>').data('image', row['Hình ảnh'] || '').data('mapUrl', row.mapUrl || '');
			$('<h4></h4>').text(row['Tên cửa hàng'] || '').appendTo($item); $('<p></p>').text(row['Địa chỉ'] || '').appendTo($item);
			$('<p></p>').text((ui.labelHours ? ui.labelHours + ': ' : '') + (row['Thời gian hoạt động'] || '')).appendTo($item);
			$('<p></p>').text((ui.labelPhone ? ui.labelPhone + ': ' : '') + (row['Điện thoại'] || '')).appendTo($item);
			if (ui.labelMap && row.mapUrl) $('<button type="button" class="home-store-data-map-action"></button>').text(ui.labelMap).appendTo($item);
			$item.appendTo($list);
		});
		var $first = $list.children().first(); if ($first.length) { self.setStoreImage($first.data('image')); self.renderMap($first.data('mapUrl')); }
	},
	bindActions: function () {
		var self = this; $('body').off('.f1genzStores');
		$('body').on('click.f1genzStores', '.home-store-data-state-item', function () {
			var $button = $(this); self.reset(3); self.currentState = String($button.data('state') || '');
			$button.addClass('active').siblings().removeClass('active'); self.setStoreImage($button.data('image')); $('.home-store-data-main-left h3').text(self.currentState);
			var rows = self.storeData.filter(function (row) { return String(row['Khu vực'] || '').trim() === self.currentState; });
			var provinces = self.uniqueValues(rows, 'Tỉnh thành'); var $province = $('.home-store-data-province').empty();
			provinces.forEach(function (province) { self.appendOption($province, province, false); }); $('.home-store-data-main').toggle(!!provinces.length);
			self.showMessage(provinces.length ? '' : self.storeUi().msgEmpty); if (provinces.length) $province.val(provinces[0]).trigger('change');
		});
		$('body').on('change.f1genzStores', '.home-store-data-province', function () {
			self.reset(2); self.currentProvince = String($(this).val() || '');
			var rows = self.storeData.filter(function (row) { return String(row['Khu vực'] || '').trim() === self.currentState && String(row['Tỉnh thành'] || '').trim() === self.currentProvince; });
			var districts = self.uniqueValues(rows, 'Quận huyện'); var $district = $('.home-store-data-district').empty();
			districts.forEach(function (district) { self.appendOption($district, district, false); }); if (districts.length) $district.val(districts[0]).trigger('change');
		});
		$('body').on('change.f1genzStores', '.home-store-data-district', function () {
			self.reset(1); var district = String($(this).val() || '');
			self.renderStoreList(self.storeData.filter(function (row) { return String(row['Khu vực'] || '').trim() === self.currentState && String(row['Tỉnh thành'] || '').trim() === self.currentProvince && String(row['Quận huyện'] || '').trim() === district; }));
		});
		$('body').on('click.f1genzStores', '.home-store-data-main-list-item', function () { self.setStoreImage($(this).data('image')); self.renderMap($(this).data('mapUrl')); });
		$('body').on('click.f1genzStores', '.home-store-data-map-action', function (event) { event.preventDefault(); self.renderMap($(this).closest('.home-store-data-main-list-item').data('mapUrl')); });
	},
	init: async function () {
		var sheetUrl = ($('.home-store').attr('data-sheet') || '').trim();
		if (!sheetUrl || sheetUrl.indexOf('opensheet.elk.sh//') > -1) return this.renderFallback();
		try { var response = await fetch(sheetUrl, { cache: 'no-store' }); if (!response.ok) throw new Error('Store sheet request failed'); this.storeData = this.normalizeStoreRows(await response.json()); }
		catch (error) { this.storeData = []; }
		if (!this.storeData.length) return this.renderFallback();
		$('.home-store-wrap').addClass('active'); $('.home-store-loading').remove(); this.buildStates(); this.bindActions(); $('.home-store-data-state-item').first().trigger('click');
	}
};
window.noPS && F1GENZ.General.init();
