
//>> <<变化
$(function(){
	var rightp	=	0;
	$('#right-p').click(function(){
		if(rightp==0){
				$('#right-p').text('<<');
					rightp=1;
			}else{
				$('#right-p').text('>>');
				rightp=0;
		}	
	})
})
//在线扫码
$(function(){
	$('#ii5').mouseover(function(){
		$('#logo-tc').fadeIn(500);
	})
})
$(function(){
	$('#ii5').mouseout(function(){
		$('#logo-tc').fadeOut(500);
	})
})
//导航li
$(function(){
		$('.nav-right li').hover(function(){
		$('span',this).stop().css('height','2px');
		$('span',this).animate({
		left:'0',
		width:'100%',
		right:'0'
		},200);
		},function(){
		$('span',this).stop().animate({
		left:'50%',
		width:'0'
		},200);
		});
		});

//登录
$(function(){
	$('.sigl').click(function(){
		$('.sigl').css('border-bottom','2px solid #14D0BC');
		$('.sigr').css('border-bottom','none');
		$('.inpt1').animate({'left':'40px'},800);
		$('.inpt2').animate({'left':'40px'},1000);
		$('.inpt3').animate({'left':'350px'},800);
		$('.inpt4').animate({'left':'350px'},1000);
		$('.yzm').animate({'left':'460px'},1000);
		$('#kbq1').animate({'left':'565px'},1200);
	})
	$('.sigr').click(function(){
		$('.sigr').css('border-bottom','2px solid #14D0BC');
		$('.sigl').css('border-bottom','none');
		$('.inpt3').animate({'left':'40px'},800);
		$('.inpt4').animate({'left':'40px'},1000);
		$('.yzm').animate({'left':'150px'},1200);
		$('#kbq1').animate({'left':'250px'},1400);
		$('.inpt1').animate({'left':'-350px'},800);
		$('.inpt2').animate({'left':'-350px'},1000);
	})
})
//出借
$(function(){
	$('.loana>input').focus(function(){
		$('.loana>input').removeClass('borderinput')
		$(this).addClass('borderinput')
	})
	
})
//注册
$(function(){
	$('.sign1382>input').focus(function(){
		$('.sign1382>input').removeClass('borderinputb')
		$(this).addClass('borderinputb')
	})
	
})
//登录
$(function(){
	$('.sign138>input').focus(function(){
		$('.sign138>input').removeClass('borderinputb')
		$(this).addClass('borderinputb')
	})
	
})
