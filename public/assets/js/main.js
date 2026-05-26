(function ($) {
  'use strict';

  $(function () {
    // Минимальная версия main.js — только критичные элементы

    // Sticky header
    var header = $('.sticky-header');
    $(window).on('scroll', function () {
      if ($(this).scrollTop() < 400) header.removeClass('animated fadeInDown fixed');
      else header.addClass('animated fadeInDown fixed');
    });

    // Preloader
    $(window).on('load', function () {
      $('.loader').delay(500).animate({ opacity: 0 }, 500, function () { $(this).css('display', 'none'); });
    });

    // Newsletter modal (если подключён MagnificPopup)
    var selector = $('.modal-btn');

  /****======  niceSelect  ======*******/
  if ($("select").length) {
    $("select").niceSelect();
  };


  /****======  Wow  ======*******/
  new WOW().init();


  /****====== Magnific popup_link  ======*******/
  if ($(".popup_link").length) {
    $(".popup_link").magnificPopup({
      type: "inline",
      midClick: true,
      mainClass: "mfp-fade"
    });
  };

  /****====== Magnific popup video ======*******/
  if ($(".video-popup").length) {
    $(".video-popup").magnificPopup({
      type: 'iframe'
    });
  };


  /****====== MIXitup ======*******/
  if ($(".products-grid").length) {
    $('#grid').mixItUp();
  };



  /****======  Jquery tabs  ======*******/
  $(".tabs").tabs({
    neighbors: {
      prev: $("button.prev"),
      next: $("button.next")
    }
  });


  /****======  Increase and decrease number by click  ======*******/
  if ($(".increaseQty").length) {
    var minVal = 1,
      maxVal = 20;
    $(".increaseQty").on("click", function () {
      var $parentElm = $(this).parents(".qtySelector");
      $(this).addClass("clicked");
      setTimeout(function () {
        $(".clicked").removeClass("clicked");
      }, 100);
      var value = $parentElm.find(".qtyValue").val();
      if (value < maxVal) {
        value++;
      }
      $parentElm.find(".qtyValue").val(value);
    });
  };

  if ($(".decreaseQty").length) {
    $(".decreaseQty").on("click", function () {
      var $parentElm = $(this).parents(".qtySelector");
      $(this).addClass("clicked");
      setTimeout(function () {
        $(".clicked").removeClass("clicked");
      }, 100);
      var value = $parentElm.find(".qtyValue").val();
      if (value > 1) {
        value--;
      }
      $parentElm.find(".qtyValue").val(value);
    });
  };


  /****====== banner-one TweenMax Js  ======*******/
  if ($(".banner-one__single-slide").length) {
    $(".banner-one__single-slide").on("mousemove", function (e) {
      parallaxIt(e, ".banner-one__slideimg_two", -20);
      parallaxIt(e, ".banner-one__shape1", 10);
      parallaxIt(e, ".banner-one__shape2", 15);
      parallaxIt(e, ".banner-one__shape3", 25);
    });

    function parallaxIt(e, target, movement) {
      var $this = $(".banner-one__single-slide");
      var relX = e.pageX - $this.offset().left;
      var relY = e.pageY - $this.offset().top;

      TweenMax.to(target, 1, {
        x: (relX - $this.width() / 2) / $this.width() * movement,
        y: (relY - $this.height() / 2) / $this.height() * movement
      });
    }
  };

  /****====== upcoming-item TweenMax Js  ======*******/
  if ($(".upcoming-item").length) {
    $(".upcoming-item").on("mousemove", function (e) {
      parallaxIt(e, ".upcoming-item__signature", -50);
    });

    function parallaxIt(e, target, movement) {
      var $this = $(".upcoming-item");
      var relX = e.pageX - $this.offset().left;
      var relY = e.pageY - $this.offset().top;

      TweenMax.to(target, 1, {
        x: (relX - $this.width() / 2) / $this.width() * movement,
        y: (relY - $this.height() / 2) / $this.height() * movement
      });
    }
  };


  /* password show hide on form field  */
  if ($(".eye .icon-2").length) {
    $(".eye .icon-2").click(function () {
      var x = document.getElementById("password-field");
      if (x.type === "password") {
        x.type = "text";
      } else {
        x.type = "password";
      }
      $(this).hide();
      $(".eye .icon-1").css("display", "block");
    });
  };

  if ($(".eye .icon-1").length) {
    $(".eye .icon-1").click(function () {
      var x = document.getElementById("password-field");
      if (x.type === "text") {
        x.type = "password";
      } else {
        x.type = "text";
      }
      $(this).hide();
      $(".eye .icon-2").css("display", "block");
    });
  };

  //  Price Filter 
  if ($("#price-range").length) {
    $("#price-range").slider({
      range: true,
      min: 0,
      max: 200000,
      values: [0, 200000],
      slide: function (event, ui) {
        $("#priceRange").val("$" + ui.values[0] + " - $" + ui.values[1]);
      }
    });
    $("#priceRange").val("$" + $("#price-range").slider("values", 0) + " - $" + $("#price-range").slider("values", 1));
  };


  /****======  Bottom to Top Scroll Js  ======*******/
  var ScrollTop = $(".scrollToTop");
  $(window).on("scroll", function () {
    if ($(this).scrollTop() < 500) {
      ScrollTop.removeClass("active");
    } else {
      ScrollTop.addClass("active");
    }
  });
  $(".scrollToTop").on("click", function () {
    $("html, body").animate({
      scrollTop: 0
    }, 250);
    return false;
  });

  $(window).on("load", function () {

    /****======  Preloader Js  ======*******/
    $(".loader").delay(500).animate({
      "opacity": "0"
    }, 500, function () {
      $(".loader").css("display", "none");
    });
  });
})
}(jQuery));