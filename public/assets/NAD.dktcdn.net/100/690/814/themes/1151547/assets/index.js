F1GENZ.Index = {
	init: function(){
		this.heroSlider();
		this.f1genzHeroSlider();
			this.categorySlider();
		this.featuredProductsSlider();
		this.dropsProductsSlider();
		this.flashProductsSlider();
		this.journalSlider();
		this.productTabs();
		this.testimonialSlider();
		this.countdown();
		this.videoReel();
	},
	videoReel: function(){
		var frame = document.querySelector('[data-f1genz-video-frame]');
		if(!frame) return;
		var playBtn = frame.querySelector('[data-f1genz-video-play]');
		var mount = frame.querySelector('[data-f1genz-video-mount]');
		var poster = frame.querySelector('[data-f1genz-video-poster]');
		var scrollBtn = document.querySelector('[data-f1genz-video-scroll]');
		if(scrollBtn){
			scrollBtn.addEventListener('click', function(){
				frame.scrollIntoView({ behavior: 'smooth', block: 'center' });
			});
		}
		if(!playBtn || !mount) return;
		var boot = function(){
			if(frame.classList.contains('is-playing')) return;
			var yt = frame.getAttribute('data-yt') || '';
			var mp4 = frame.getAttribute('data-mp4') || '';
			if(!yt && !mp4) return;
			mount.innerHTML = '';
			mount.hidden = false;
			mount.classList.add('is-active');
			if(yt){
				var iframe = document.createElement('iframe');
				iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(yt) + '?rel=0&modestbranding=1&playsinline=1&autoplay=1';
				iframe.title = 'F1GENZ signal reel';
				iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
				iframe.allowFullscreen = true;
				iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
				mount.appendChild(iframe);
			}else{
				var video = document.createElement('video');
				video.controls = true;
				video.autoplay = true;
				video.muted = true;
				video.loop = true;
				video.playsInline = true;
				video.setAttribute('playsinline', '');
				video.setAttribute('webkit-playsinline', '');
				video.preload = 'metadata';
				video.src = mp4;
				mount.appendChild(video);
				var playPromise = video.play();
				if(playPromise && typeof playPromise.catch === 'function'){
					playPromise.catch(function(){});
				}
			}
			frame.classList.add('is-playing');
			if(poster) poster.setAttribute('hidden', 'hidden');
		};
		playBtn.addEventListener('click', function(e){
			e.preventDefault();
			boot();
		});
	},
	heroSlider: function(){
		if(typeof jQuery === "undefined" || !F1GENZ.Helper || !F1GENZ.Helper.productSlider) return;

		var $slider = jQuery("[data-hera-hero-slider]");
		if(!$slider.length || $slider.hasClass("slick-initialized")) return;
		F1GENZ.Helper.productSlider($slider, 1, 1, 1, 1, {
			items: 1,
			arrows: false,
			dots: true,
			appendDots: jQuery("[data-hera-hero-dots]"),
			fade: true,
			infinite: true,
			autoplay: true,
			autoplaySpeed: 5200,
			speed: 900,
			cssEase: "ease",
			pauseOnHover: false,
			pauseOnFocus: true,
			touchThreshold: 80,
			adaptiveHeight: false,
			lockSlides: false
		});
	},
	f1genzHeroSlider: function(){
		if(typeof jQuery === "undefined") return;

		var FADE_MS = 480;

		var initialize = function(){
			if(!F1GENZ.Helper || !F1GENZ.Helper.productSlider) return false;
			var $slider = jQuery("[data-f1genz-hero-slider]");
			if(!$slider.length || $slider.hasClass("slick-initialized") || typeof jQuery.fn.slick !== "function") return false;

			var $section = $slider.closest(".f1genz-genz-home__hero");
			var speed = parseInt($section.attr("data-f1genz-hero-autoplay"), 10) || 5000;
			var $slides = $slider.children(".f1genz-genz-home__hero-slide");
			if(!$slides.length) return true;
			if($slides.length < 2) return true;
			F1GENZ.Helper.productSlider($slider, 1, 1, 1, 1, {
				items: 1,
				infinite: true,
				autoplay: true,
				autoplaySpeed: speed,
				speed: FADE_MS,
				fade: true,
				cssEase: "ease-in-out",
				dots: true,
				arrows: true,
				adaptiveHeight: true,
				lockSlides: false,
				prevArrow: "<button type='button' class='slick-prev f1genz-genz-slick-arrow' aria-label='Slide trước'><i class='fa fa-chevron-left' aria-hidden='true'></i></button>",
				nextArrow: "<button type='button' class='slick-next f1genz-genz-slick-arrow' aria-label='Slide sau'><i class='fa fa-chevron-right' aria-hidden='true'></i></button>"
			});
			return true;
		};
		if(initialize()) return;
		var tries = 0;
		var timer = window.setInterval(function(){
			tries += 1;
			if(initialize() || tries > 40) window.clearInterval(timer);
		}, 150);
	},
categorySlider: function(){
		if(typeof jQuery === "undefined" || !F1GENZ.Helper || !F1GENZ.Helper.productSlider) return;

		var $slider = jQuery("[data-hera-category-slider]");
		if(!$slider.length || $slider.hasClass("slick-initialized")) return;
		F1GENZ.Helper.productSlider($slider, 5, 3, 2, 1, {
			items: 1,
			itemsLarge: 4,
			arrows: true,
			infinite: true,
			autoplay: true,
			autoplaySpeed: 4200,
			speed: 650
		});
	},
	featuredProductsSlider: function(){
		if(typeof jQuery === "undefined" || !F1GENZ.Helper || !F1GENZ.Helper.productSlider) return;

		var $slider = jQuery("[data-hera-featured-products-slider]");
		if(!$slider.length || $slider.hasClass("slick-initialized")) return;
		F1GENZ.Helper.productSlider($slider, 4, 3, 2, 1, {
			items: 1,
			itemsLarge: 4,
			arrows: true,
			infinite: true,
			autoplay: true,
			autoplaySpeed: 4800,
			speed: 650
		});
	},
	/* Flash sale: always slider (1 on phone, 2 tablet, 3–4 desktop) */
	flashProductsSlider: function(){
		if(typeof jQuery === "undefined" || !F1GENZ.Helper || !F1GENZ.Helper.productSlider) return;
		var $slider = jQuery("[data-f1genz-flash-slider]");
		if(!$slider.length) return;
		if(typeof jQuery.fn.slick !== "function") return;
		if($slider.hasClass("slick-initialized")) return;

		var count = parseInt($slider.attr("data-f1genz-flash-count"), 10) || $slider.children().length;
		if(count < 2) return;

		var showDesk = Math.min(4, count);
		var showTab = Math.min(2, count);
		var showMob = 1;

		var unlockFlashCardHeights = function(){
			// Slick may stamp fixed heights that clip body (title/price/CTA)
			$slider.find(".slick-list, .slick-track, .slick-slide, .slick-slide > div").each(function(){
				this.style.setProperty("height", "auto", "important");
				this.style.setProperty("max-height", "none", "important");
			});
			$slider.find(".slick-slide").each(function(){
				var slickWidth = this.style.width;
				if(slickWidth) this.style.setProperty("--f1genz-flash-slide-width", slickWidth);
			});
			$slider.find(".f1genz-genz-product-card, .product-item").each(function(){
				this.style.setProperty("height", "auto", "important");
				this.style.setProperty("max-height", "none", "important");
				this.style.setProperty("overflow", "visible", "important");
				this.style.setProperty("min-height", "0", "important");
			});
			$slider.find(".f1genz-genz-product-card__body").each(function(){
				this.style.setProperty("display", "flex", "important");
				this.style.setProperty("flex-direction", "column", "important");
				this.style.setProperty("visibility", "visible", "important");
				this.style.setProperty("opacity", "1", "important");
				this.style.setProperty("height", "auto", "important");
				this.style.setProperty("min-height", "132px", "important");
				this.style.setProperty("max-height", "none", "important");
				this.style.setProperty("overflow", "visible", "important");
				this.style.setProperty("color", "#111", "important");
				this.style.setProperty("background", "#fff", "important");
			});
		};

		var refreshFlashLayout = function(skipSetPosition){
			unlockFlashCardHeights();
			if (!skipSetPosition) {
				try {
					if($slider.hasClass("slick-initialized")) $slider.slick("setPosition");
				} catch (e) {}
			}
			// setPosition may re-apply heights — unlock again
			window.setTimeout(unlockFlashCardHeights, 0);
		};

		F1GENZ.Helper.productSlider($slider, showDesk, showTab, showMob, showMob, {
			items: 1,
			arrows: true,
			dots: false,
			infinite: count > 1,
			autoplay: false,
			speed: 420,
			cssEase: "ease",
			touchThreshold: 80,
			adaptiveHeight: true,
			lockSlides: false,
			prevArrow: "<button type='button' class='slick-prev f1genz-genz-slick-arrow f1genz-genz-home__flash-arrow' aria-label='Deal trước'><i class='fa fa-chevron-left' aria-hidden='true'></i></button>",
			nextArrow: "<button type='button' class='slick-next f1genz-genz-slick-arrow f1genz-genz-home__flash-arrow' aria-label='Deal sau'><i class='fa fa-chevron-right' aria-hidden='true'></i></button>",
			responsive: [
				{
					breakpoint: 1200,
					settings: {
						slidesToShow: Math.min(3, count),
						slidesToScroll: 1,
						infinite: count > 1,
						adaptiveHeight: true
					}
				},
				{
					breakpoint: 992,
					settings: {
						slidesToShow: showTab,
						slidesToScroll: 1,
						infinite: count > 1,
						adaptiveHeight: true
					}
				},
				{
					breakpoint: 768,
					settings: {
						slidesToShow: showMob,
						slidesToScroll: 1,
						infinite: count > 1,
						adaptiveHeight: true
					}
				}
			],
			onInit: function(){ refreshFlashLayout(true); },
			onSetPosition: function(){ refreshFlashLayout(true); },
			onAfterChange: function(){ refreshFlashLayout(false); }
		});

		refreshFlashLayout();
		window.setTimeout(refreshFlashLayout, 80);
		window.setTimeout(refreshFlashLayout, 320);
		window.setTimeout(refreshFlashLayout, 800);
		$slider.find("img").each(function(){
			if(this.complete) return;
			jQuery(this).one("load error", refreshFlashLayout);
		});
		jQuery(window).on("load.f1genzFlashSlider resize.f1genzFlashSlider", refreshFlashLayout);
	},
	/* Sản phẩm vừa drop: desktop = grid 4; rời desktop (≤1199) = slider ngay */
	dropsProductsSlider: function(){
		if(typeof jQuery === "undefined" || !F1GENZ.Helper || !F1GENZ.Helper.productSlider) return;
		var $slider = jQuery("[data-f1genz-drops-slider]");
		if(!$slider.length) return;
		if(typeof jQuery.fn.slick !== "function") return;

		var count = parseInt($slider.attr("data-f1genz-drops-count"), 10) || $slider.children().length;
		if(count < 2) return;

		var mq = window.matchMedia("(max-width: 1199px)");
		var apply = function(){
			var isOffDesktop = mq.matches;
			var ready = $slider.hasClass("slick-initialized");
			if(isOffDesktop){
				if(ready) return;
				var showDesk = Math.min(3, count);
				var showTablet = Math.min(2, count);
				var showMobile = 1; // phone: 1 product / row
				// infinite always when more slides than view — both arrows stay usable
				var canLoop = count > showDesk;
				var unlockDropsCardLayout = function(){
					$slider.find(".slick-track, .slick-slide, .slick-slide > div, .f1genz-genz-product-card, .product-item").each(function(){
						this.style.setProperty("height", "auto", "important");
						this.style.setProperty("min-height", "0", "important");
					});
					$slider.find(".f1genz-genz-product-card__media, .f1genz-genz-product-card__body").each(function(){
						this.style.setProperty("flex", "0 0 auto", "important");
					});
					$slider.find("[data-aos]").each(function(){
						this.removeAttribute("data-aos");
						this.removeAttribute("data-aos-delay");
						this.removeAttribute("data-aos-duration");
						this.classList.remove("aos-init", "aos-animate");
					});
				};
				var positionDropsArrows = function(){
					// Center arrows on product media (image), not full card + title/price
					var $media = $slider.find(".slick-current .f1genz-genz-product-card__media").first();
					if(!$media.length){
						$media = $slider.find(".slick-slide:not(.slick-cloned) .f1genz-genz-product-card__media").first();
					}
					if(!$media.length){
						$media = $slider.find(".f1genz-genz-product-card__media").first();
					}
					var mediaH = $media.length ? ($media.outerHeight() || 0) : 0;
					var topPx = mediaH > 0 ? Math.round(mediaH / 2) : 0;
					if(topPx > 0){
						$slider[0].style.setProperty("--f1genz-drops-media-mid", topPx + "px");
					}
				};
				var refreshDropsLayout = function(skipSetPosition){
					unlockDropsCardLayout();
					if (!skipSetPosition) {
						try {
							if($slider.hasClass("slick-initialized")) $slider.slick("setPosition");
						} catch (e) {}
					}
					window.setTimeout(unlockDropsCardLayout, 0);
					positionDropsArrows();
				};
				F1GENZ.Helper.productSlider($slider, showDesk, showTablet, showMobile, showMobile, {
					items: 1,
					arrows: true,
					dots: false,
					infinite: canLoop || count > 1,
					autoplay: false,
					speed: 420,
					cssEase: "ease",
					touchThreshold: 80,
					adaptiveHeight: true,
					lockSlides: false,
					prevArrow: "<button type='button' class='slick-prev f1genz-genz-slick-arrow f1genz-genz-home__drops-arrow' aria-label='Sản phẩm trước'><i class='fa fa-chevron-left' aria-hidden='true'></i></button>",
					nextArrow: "<button type='button' class='slick-next f1genz-genz-slick-arrow f1genz-genz-home__drops-arrow' aria-label='Sản phẩm sau'><i class='fa fa-chevron-right' aria-hidden='true'></i></button>",
					responsive: [
						{
							breakpoint: 992,
							settings: {
								slidesToShow: showTablet,
								slidesToScroll: 1,
								infinite: count > showTablet || count > 1,
								adaptiveHeight: true
							}
						},
						{
							breakpoint: 768,
							settings: {
								slidesToShow: showMobile,
								slidesToScroll: 1,
								infinite: count > 1,
								adaptiveHeight: true
							}
						}
					],
					onSetPosition: function(){ refreshDropsLayout(true); },
					onAfterChange: function(){ refreshDropsLayout(false); }
				});
				refreshDropsLayout();
				// Remeasure after padding and images settle.
				window.setTimeout(refreshDropsLayout, 80);
				window.setTimeout(refreshDropsLayout, 320);
				$slider.find("img").each(function(){
					if(this.complete) return;
					jQuery(this).one("load error", refreshDropsLayout);
				});
			}else if(ready){
				try { $slider.slick("unslick"); } catch (e) {}
			}
		};

		apply();
		if(typeof mq.addEventListener === "function"){
			mq.addEventListener("change", apply);
		}else if(typeof mq.addListener === "function"){
			mq.addListener(apply);
		}
	},
	/* Editorial journal: slider luôn từ desktop → mobile */
	journalSlider: function(){
		if(typeof jQuery === "undefined" || !F1GENZ.Helper || !F1GENZ.Helper.productSlider) return;
		var $slider = jQuery("[data-f1genz-journal-slider]");
		if(!$slider.length) return;
		if(typeof jQuery.fn.slick !== "function") return;
		if($slider.hasClass("slick-initialized")) return;

		var count = parseInt($slider.attr("data-f1genz-journal-count"), 10) || $slider.children().length;
		if(count < 2) return;

		var showDesk = Math.min(3, count);
		var showTab = Math.min(2, count);
		var showMob = 1;

		function positionJournalArrows(){
			// Center arrows on the article media (image), not the full card + text
			var $media = $slider.find(".slick-current .f1genz-genz-article-card__media, .slick-current .f1genz-genz-home__journal-media").first();
			if(!$media.length){
				$media = $slider.find(".slick-slide:not(.slick-cloned) .f1genz-genz-article-card__media, .slick-slide:not(.slick-cloned) .f1genz-genz-home__journal-media").first();
			}
			if(!$media.length){
				$media = $slider.find(".f1genz-genz-article-card__media, .f1genz-genz-home__journal-media").first();
			}
			var mediaH = $media.length ? ($media.outerHeight() || 0) : 0;
			// CSS reads --f1genz-journal-media-mid and applies translateY(-50%)
			var topPx = mediaH > 0 ? Math.round(mediaH / 2) : 120;
			$slider[0].style.setProperty("--f1genz-journal-media-mid", topPx + "px");
		}

		function onJournalPosition(){
			positionJournalArrows();
			var list = $slider.find(".slick-list").get(0);
			if(list && window.matchMedia("(min-width: 576px)").matches){
				list.style.height = "";
			}
		}

		function refreshJournalLayout(){
			positionJournalArrows();
			/* Clear any fixed height Slick left on the list that clips bottom border/shadow */
			var list = $slider.find(".slick-list").get(0);
			if(list){
				list.style.height = "";
				list.style.minHeight = "";
			}
			try {
				if($slider.hasClass("slick-initialized")) $slider.slick("setPosition");
			} catch (e) {}
		}

		F1GENZ.Helper.productSlider($slider, showDesk, showTab, showMob, showMob, {
			items: 1,
			arrows: true,
			dots: false,
			infinite: count > 1,
			autoplay: false,
			speed: 420,
			cssEase: "ease",
			touchThreshold: 80,
			/* adaptiveHeight + multi-slide clips card borders/shadows — keep equal height via flex */
			adaptiveHeight: false,
			lockSlides: false,
			prevArrow: "<button type='button' class='slick-prev f1genz-genz-slick-arrow f1genz-genz-home__journal-arrow' aria-label='Bài trước'><i class='fa fa-chevron-left' aria-hidden='true'></i></button>",
			nextArrow: "<button type='button' class='slick-next f1genz-genz-slick-arrow f1genz-genz-home__journal-arrow' aria-label='Bài sau'><i class='fa fa-chevron-right' aria-hidden='true'></i></button>",
			responsive: [
				{
					breakpoint: 992,
					settings: {
						slidesToShow: showTab,
						slidesToScroll: 1,
						infinite: count > 1,
						adaptiveHeight: false
					}
				},
				{
					breakpoint: 576,
					settings: {
						slidesToShow: showMob,
						slidesToScroll: 1,
						infinite: count > 1,
						adaptiveHeight: true /* single card: height can follow content */
					}
				}
			],
			onInit: onJournalPosition,
			onSetPosition: onJournalPosition,
			onAfterChange: onJournalPosition
		});

		refreshJournalLayout();
		$slider.find("img").on("load.f1genzJournalArrow", function(){
			refreshJournalLayout();
		});
		jQuery(window).on("resize.f1genzJournalArrow", function(){
			refreshJournalLayout();
		});
		window.setTimeout(refreshJournalLayout, 100);
		window.setTimeout(refreshJournalLayout, 400);
	},
	productTabs: function(){
		var buttons = document.querySelectorAll("[data-hera-tab-button]");
		if(!buttons.length) return;
		buttons.forEach(function(button){
			button.addEventListener("click", function(){
				var target = button.getAttribute("data-target");
				if(!target) return;

				var root = button.closest(".hera-product-tabs");
				if(!root) return;
				root.querySelectorAll("[data-hera-tab-button]").forEach(function(item){
					item.classList.remove("is-active");
					item.setAttribute("aria-selected", "false");
				});
				root.querySelectorAll("[data-hera-tab-panel]").forEach(function(panel){
					panel.classList.remove("is-active");
				});
				button.classList.add("is-active");
				button.setAttribute("aria-selected", "true");
				var panel = root.querySelector("#" + target);
				if(panel) panel.classList.add("is-active");
			});
		});
	},
	testimonialSlider: function(){
		if(typeof jQuery === "undefined" || !F1GENZ.Helper || !F1GENZ.Helper.productSlider) return;

		var $slider = jQuery("[data-hera-testimonial-slider]");
		if(!$slider.length || $slider.hasClass("slick-initialized")) return;
		F1GENZ.Helper.productSlider($slider, 1, 1, 1, 1, {
			items: 1,
			arrows: false,
			dots: false,
			infinite: true,
			autoplay: true,
			autoplaySpeed: 5200,
			speed: 650,
			adaptiveHeight: true
		});
	},
	countdown: function(){
		var flashSection = document.querySelector("[data-f1genz-flash-section]");
		if(!flashSection) return;

		var parseTarget = function(target){
			var match = String(target || "").trim().match(/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})(?::(\d{2}))?$/);
			if(!match) return null;
			var day = parseInt(match[1], 10);
			var month = parseInt(match[2], 10);
			var year = parseInt(match[3], 10);
			var hour = parseInt(match[4], 10);
			var minute = parseInt(match[5], 10);
			var second = parseInt(match[6] || "0", 10);
			if(year < 1000 || month < 1 || month > 12 || day < 1 || hour > 23 || minute > 59 || second > 59) return null;
			var daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
			if(day > daysInMonth) return null;
			var timestamp = Date.UTC(year, month - 1, day, hour - 7, minute, second);
			return Number.isNaN(timestamp) ? null : timestamp;
		};
		var countdown = flashSection.querySelector("[data-hera-countdown], [data-f1genz-countdown]");
		var endTime = parseTarget(flashSection.getAttribute("data-f1genz-flash-deadline"));
		var interval = null;
		var deactivate = function(){
			if(interval !== null) window.clearInterval(interval);
			interval = null;
			flashSection.setAttribute("hidden", "hidden");
		};
		if(endTime === null || !countdown || endTime <= Date.now()) {
			deactivate();
			return;
		}

		var units = {
			days: countdown.querySelector('[data-unit="days"]'),
			hours: countdown.querySelector('[data-unit="hours"]'),
			minutes: countdown.querySelector('[data-unit="minutes"]'),
			seconds: countdown.querySelector('[data-unit="seconds"]')
		};
		var pad = function(value){ return value < 10 ? "0" + value : String(value); };
		var render = function(){
			var distance = endTime - Date.now();
			if(distance <= 0) {
				deactivate();
				return;
			}
			var days = Math.floor(distance / 86400000);
			var hours = Math.floor((distance % 86400000) / 3600000);
			var minutes = Math.floor((distance % 3600000) / 60000);
			var seconds = Math.floor((distance % 60000) / 1000);
			if(units.days) units.days.textContent = pad(days);
			if(units.hours) units.hours.textContent = pad(hours);
			if(units.minutes) units.minutes.textContent = pad(minutes);
			if(units.seconds) units.seconds.textContent = pad(seconds);
		};
		render();
		interval = window.setInterval(render, 1000);
	}
};

if(typeof F1GENZ !== "undefined"){
	if(document.readyState === "loading"){
		document.addEventListener("DOMContentLoaded", function(){ F1GENZ.Index.init(); });
	}else{
		F1GENZ.Index.init();
	}
}
