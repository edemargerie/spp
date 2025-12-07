// fonction comment (english)
//-----------------
// TODO ajouter conditions sur NaNs
function comment(airtyp, vmin, wmac, stvol, pl_pow, minpow, maxpow)
{
	var mess="";
	
	var Re = Math.round(vmin * wmac * 200 / 5000) * 5000;
	if (!isNaN(Re)){
		mess += "> Reynolds at min flight speed = "+ Re +"\n";
	}
	
	if (!isNaN(stvol)){
		if (stvol < 0.4){
			mess += "> usual tailplane ratio : 0.4 - 0.7\n     you may increase tailplane dims or lever arm\n";
		}
		if (stvol > 0.7){
			mess += "> usual taiplane ratio : 0.4 - 0.7\n     you may decrease tailplane dims or lever arm\n";
		}
	}

	if (!isNaN(pl_pow) && !isNaN(minpow) && !isNaN(maxpow)){
		if (pl_pow < minpow){
			mess += "> probably underpowered aircraft";
		}
		if (pl_pow > maxpow){
			mess += "> probably overpowered aircraft";
		}
	}
	
	return mess;
}