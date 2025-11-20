$( function(){

	$('.flipbook').turn({
			width:1080,
			height:540,
			elevation: 50,
			gradients: true,
			autoCenter: true
	});
var scale = Math.min(w / pageWidth, h / pageHeight);

        $('.flipbook').turn('size', pageWidth * scale, pageHeight * scale);
    
});

