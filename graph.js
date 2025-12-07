function draw(_wc1,_wc2,_wc3,_wc4,_wsp1,_wsp2,_wsp3,_wsw1,_wsw2,_wsw3,
		_stic,_stoc,_stsp,_stsw,_stlev,airtyp,_NPANEL,_STABOK, FUSE, _wspan) {
	
	var canvas = document.getElementById("canvas");
	var ctx = canvas.getContext("2d");
	
	ctx.strokeStyle = "rgb(224,102,255)";
	ctx.fillStyle = "rgb(25,0,30)";
	ctx.lineJoin = 'round';
	
	//clear before drawing
	ctx.clearRect(0, 0, 300, 450);
	
	//background image
	var image = document.getElementById("pinup");
	
	ctx.save();
	
	//deux echelles possibles
	if ((_wspan <= 190) && (_stlev+_stic <= 100)){
		ctx.drawImage(image,0,0,300,450);
		ctx.scale(2.25,2.25);
		ctx.translate(33,100);
		ctx.lineWidth=0.25;
	}
	else{
		ctx.scale(0.5,0.5);
		ctx.drawImage(image,200,450,300,450);
		ctx.scale(2.25,2.25);
		ctx.translate(66,200);
		ctx.lineWidth=0.5;
	}
	
	
	//wing and stab////////////////////////////////////////
	
	
	ctx.rotate(0.2);
	
	
	
	//wing fill
	ctx.beginPath();
	ctx.moveTo(0,0);
	if (_NPANEL >= 1){
		ctx.lineTo(_wsw1,_wsp1);
		if (_NPANEL >= 2){
			ctx.lineTo(_wsw1+_wsw2,_wsp1+_wsp2);
			if (_NPANEL == 3){
				ctx.lineTo(_wsw1+_wsw2+_wsw3,_wsp1+_wsp2+_wsp3);
				ctx.lineTo(_wsw1+_wsw2+_wsw3+_wc4,_wsp1+_wsp2+_wsp3);
			}
			ctx.lineTo(_wsw1+_wsw2+_wc3,_wsp1+_wsp2);
		}
		ctx.lineTo(_wsw1+_wc2,_wsp1);
		ctx.lineTo(_wc1,0);
		ctx.lineTo(_wsw1+_wc2,-_wsp1);
		if(_NPANEL >= 2){
			ctx.lineTo(_wsw1+_wsw2+_wc3,-_wsp1-_wsp2);
			if(_NPANEL == 3){
				ctx.lineTo(_wsw1+_wsw2+_wsw3+_wc4,-_wsp1-_wsp2-_wsp3);
				ctx.lineTo(_wsw1+_wsw2+_wsw3,-_wsp1-_wsp2-_wsp3);
			}
			ctx.lineTo(_wsw1+_wsw2,-_wsp1-_wsp2);
		}
		ctx.lineTo(_wsw1,-_wsp1);
		ctx.lineTo(0,0)
		ctx.fill();
	}
	//wing stroke
		ctx.beginPath();
	ctx.moveTo(0,0);
	if (_NPANEL >= 1){
		ctx.lineTo(_wsw1,_wsp1);
		if (_NPANEL >= 2){
			ctx.lineTo(_wsw1+_wsw2,_wsp1+_wsp2);
			if (_NPANEL == 3){
				ctx.lineTo(_wsw1+_wsw2+_wsw3,_wsp1+_wsp2+_wsp3);
				ctx.lineTo(_wsw1+_wsw2+_wsw3+_wc4,_wsp1+_wsp2+_wsp3);
			}
			ctx.lineTo(_wsw1+_wsw2+_wc3,_wsp1+_wsp2);
		}
		ctx.lineTo(_wsw1+_wc2,_wsp1);
		ctx.lineTo(_wc1,0);
		ctx.lineTo(_wsw1+_wc2,-_wsp1);
		if(_NPANEL >= 2){
			ctx.lineTo(_wsw1+_wsw2+_wc3,-_wsp1-_wsp2);
			if(_NPANEL == 3){
				ctx.lineTo(_wsw1+_wsw2+_wsw3+_wc4,-_wsp1-_wsp2-_wsp3);
				ctx.lineTo(_wsw1+_wsw2+_wsw3,-_wsp1-_wsp2-_wsp3);
			}
			ctx.lineTo(_wsw1+_wsw2,-_wsp1-_wsp2);
		}
		ctx.lineTo(_wsw1,-_wsp1);
		ctx.closePath();
		ctx.stroke();
	}
	
	//stab fill
	ctx.beginPath();
	ctx.moveTo(_stlev,0);
	if(_STABOK){
		ctx.lineTo(_stlev+_stsw,_stsp);
		ctx.lineTo(_stlev+_stsw+_stoc,_stsp);
		ctx.lineTo(_stlev+_stic,0);
		ctx.lineTo(_stlev+_stsw+_stoc,-_stsp);
		ctx.lineTo(_stlev+_stsw,-_stsp);
		ctx.lineTo(_stlev,0);
		ctx.fill();
	}
	//stab stroke
	ctx.beginPath();
	ctx.moveTo(_stlev,0);
	if(_STABOK){
		ctx.lineTo(_stlev+_stsw,_stsp);
		ctx.lineTo(_stlev+_stsw+_stoc,_stsp);
		ctx.lineTo(_stlev+_stic,0);
		ctx.lineTo(_stlev+_stsw+_stoc,-_stsp);
		ctx.lineTo(_stlev+_stsw,-_stsp);
		ctx.lineTo(_stlev,0);
		ctx.closePath();
		ctx.stroke();
	}
	
	//fuselage
	if((_stlev != 0) && (FUSE)){

		// width (one side)
		var f_w;
		// front length
		var f_fl;
		// rear length
		var f_rl;
		// values depend on aircraft type
		if (airtyp == "glider"){
			f_w = 0.15 * _wc1;
			// TODO : f_fl should depend on negative sweep ?
			f_fl = 0.4 * _stlev;
			//f_fl = 1.2 * _wc1;
			f_rl = _stlev + _stic;
			
			ctx.beginPath();
			ctx.moveTo(-f_fl, 0);
			ctx.bezierCurveTo(-f_fl,-f_w,0,-f_w,f_w,-f_w);
			ctx.lineTo(f_rl,0);
			ctx.lineTo(f_w,f_w);
			ctx.bezierCurveTo(0,f_w,-f_fl,f_w,-f_fl,0);
			ctx.closePath();
			ctx.stroke();
		}
		if (airtyp == "plane"){
			
			f_w = 0.3 * _wc1;
			f_fl = 0.35 * _stlev;
			//f_fl = 1 * _wc1;
			f_rl = _stlev + _stic;
			
			ctx.beginPath();
			ctx.moveTo(-f_fl, 0);
			ctx.lineTo(-f_fl,-f_w/2);
			ctx.bezierCurveTo(-f_fl,-f_w,0,-f_w,f_w,-f_w);
			ctx.lineTo(f_rl,0);
			ctx.lineTo(f_w,f_w);
			ctx.bezierCurveTo(0,f_w,-f_fl,f_w,-f_fl,f_w/2);
			ctx.lineTo(-f_fl,0);
			ctx.closePath();
			ctx.stroke();
		}
	}
	
	
	ctx.restore();
	
	return;
	
}