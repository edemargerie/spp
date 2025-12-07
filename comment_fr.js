// fonction comment (english)
//-----------------
// TODO ajouter conditions sur NaNs
function comment(airtyp, vmin, wmac, stvol, pl_pow, minpow, maxpow)
{
	var mess="";
	
	var Re = Math.round(vmin * wmac * 200 / 5000) * 5000;
	if (!isNaN(Re)){
		mess += "> Reynolds de vitesse mini = "+ Re +"\n";
	}
	
	if (!isNaN(stvol)){
		if (stvol < 0.4){
			mess += "> valeurs usuelles Vstab : 0.4 - 0.7\n     augmenter les dim. du stab ou le bras levier\n";
		}
		if (stvol > 0.7){
			mess += "> valeurs usuelles Vstab : 0.4 - 0.7\n     diminuer les dim. du stab ou le bras levier\n";
		}
	}

	if (!isNaN(pl_pow) && !isNaN(minpow) && !isNaN(maxpow)){
		if (pl_pow < minpow){
			mess += "> motorisation probablement sous-puissante";
		}
		if (pl_pow > maxpow){
			mess += "> motorisation probablement sur-puissante";
		}
	}
	
	return mess;
}