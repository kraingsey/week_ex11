$(document).ready(function(){
    $('#btn1').click(function(){
        $('p').hide('fast',function(){
            alert('The paragraph is now hidden');
        });
    })
    $('#btn2').click(function(){
        $('p').show('fast');
    })
    $('#btn3').on('click',function(){
        $('p').toggle(1000);
    })
    
    $('#btn4').on('click',function(){
        //alert();
        $('.demo').fadeIn(1001);
    })
    $('#btn5').on('click',function(){
        $('.demo').fadeOut('slow');
    })
    $('#btn6').on('click',function(){
        $('.demo').fadeToggle('slow');
    })
    $('#btn7').on('click',function(){
        $('.demo').slideUp('slow');
    })
    $('#btn8').on('click',function(){
        $('.demo').slideDown('slow');
    })
    $('#btn9').on('click',function(){
        $('.demo').slideToggle('slow');
    })  
    // animation
    $('#btn10').on('click',function(){
        $('.demo').animate({
            left: '250px',
            opacity: '0.5',
            height: '+=150px',
            width: '+=150px'
        },1000);
    })
    // Chaining
    $('#btn11').on('click',function(){
        $('h1').css("color","red").slideUp(1000).slideDown(1000);
    })
});
