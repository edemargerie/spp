// fonction txtofloat
//---------------------
// convertit une entree texte contenant eventuellement une virgule
// en flottant
function txtofloat(texte)
{
    virgule = /,/g;
    var temp = parseFloat( texte.replace( virgule, '.' ) );
	return temp;
}

// fonction nanto
//--------------
// remplace NaN par second argument
function nanto(x, y)
{
	return (isNaN(x) ? y : x);
}

// fontion negtonan
// ----------------
// renvoie NaN si negatif (toutes entrees sauf fleches)
function negtonan(x)
{
	return ((x < 0)? "NaN":x);
}

// fonction panelarea
//-------------------
// calcule la surface d'un panneau
function panelarea(ic,oc,sp)
{
	return (0.5*(ic+oc)*sp);
}

// fonction panelmac
//-------------------
// calcule la CAM d'un panneau
function panelmac(ic,oc)
{
	return (2/3) * (ic*ic + ic*oc + oc*oc) / (ic+oc) ;
}

// fonction paneld
//-------------------
// calcule la distance D d'un panneau
function paneld(ic,oc,sw)
{
	return (1/3) * sw * (ic + 2*oc) / (ic+oc);
}

// fonction cxt
//-------------------
// calcule le Cx total pour un Cz profil
// fonction non bornée --> limiter les entrées
// TODO : inclure effet flêche ?
function cxt(cz,lambda, airtyp)
{
	if (airtyp == "glider") {
		// polaire moyenne profils planeurs Re 100000
		return  (Math.pow(cz,5) * 0.01 + 0.014
					+ ((cz * cz) / (3.14 * lambda))
					+ 0.02 ); //Cx fuselage
	}
	else if (airtyp == "plane") {
		// polaire moyenne profils avions Re 200000
		return (Math.pow(cz,4) * 0.011 + 0.011
					+ ((cz * cz) / (3.14 * lambda))
					+ 0.04 ); //Cx fuselage
	}
}

// fonction czi
//-------------
// calcule le Cz induit pour un Cz profil
// fonction non bornée --> limiter les entrées
function czi(cz,lambda)
{
	return (cz * lambda / (lambda + 2));
}




// fonction main
//--------------


function main (form,init) {
//alert("beep");

// exemple
if (init){
	form.wc1.value = "18";
	form.wc2.value = "12";
	form.wc3.value = "8";
	form.wsp1.value = "50";
	form.wsp2.value = "10";
	form.wsw1.value = "1.5";
	form.wsw2.value = "4";
	form.stic.value = "11";
	form.stoc.value = "6";
	form.stsp.value = "15";
	form.stsw.value = "4";
	form.stlev.value = "60";
	form.mass.value = "300";
	form.volt.value = "7.4";
	form.amps.value = "6";
}


//conversion des entrees
var WC1 = negtonan(txtofloat(form.wc1.value));
var WC2 = negtonan(txtofloat(form.wc2.value));
var WC3 = negtonan(txtofloat(form.wc3.value));
var WC4 = negtonan(txtofloat(form.wc4.value));

var WSP1 = negtonan(txtofloat(form.wsp1.value));
var WSP2 = negtonan(txtofloat(form.wsp2.value));
var WSP3 = negtonan(txtofloat(form.wsp3.value));
var WSW1 = txtofloat(form.wsw1.value);
var WSW2 = txtofloat(form.wsw2.value);
var WSW3 = txtofloat(form.wsw3.value);

var CG = negtonan(txtofloat(form.cg.value));

var STIC = negtonan(txtofloat(form.stic.value));
var STOC = negtonan(txtofloat(form.stoc.value));
var STSP = negtonan(txtofloat(form.stsp.value));
var STSW = txtofloat(form.stsw.value);
var STLEV = negtonan(txtofloat(form.stlev.value));

var AIRTYP; // choix multiple - etape necessaire sous IE : 
if (form.airtyp.selectedIndex == 0) {AIRTYP="glider";}
else if (form.airtyp.selectedIndex == 1) {AIRTYP="plane";}

var MASS = negtonan(txtofloat(form.mass.value));

var MOTYP; // choix multiple - etape necessaire sous IE : 
if (form.motyp.selectedIndex == 0) {MOTYP="brushless";}
else if (form.motyp.selectedIndex == 1) {MOTYP="brushed";}

var VOLT = negtonan(txtofloat(form.volt.value));
var AMPS = negtonan(txtofloat(form.amps.value));

// TODO : verifier validite sous IE
var FUSE = form.fuse.checked;



// nombre de paneaux valides
// TODO : ajouter conditions sur cordes emp. ou spans = 0
var _NPANEL;
if (isNaN(WC1) || isNaN(WC2) || isNaN(WSP1) || isNaN(WSW1)){_NPANEL=0;}
else if (isNaN(WC3) || isNaN(WSP2) || isNaN(WSW2)){_NPANEL=1;}
else if (isNaN(WC4) || isNaN(WSP3) || isNaN(WSW3)){_NPANEL=2;}
else {_NPANEL=3;}	
// alert ("_NPANEL ="+ _NPANEL);

// validite paneau stab (pour dessin)
var _STABOK;
if (isNaN(STIC) || isNaN(STOC) || isNaN(STSP) || isNaN(STSW)) {_STABOK=0}
else {_STABOK=1}

// envergure
var T_WSP = [WSP1,WSP2,WSP3];
var WSPAN;
if (_NPANEL > 0) WSPAN=0;
var i;
for (i = 0; i < _NPANEL; i++){
	WSPAN += 2 * T_WSP[i];
}


// surface
// surfaces par panneau peuvent etre NaN
// controle a posteriori par _NPANEL
var WAREA1 = 0.01 * panelarea(WC1,WC2,WSP1);
var WAREA2 = 0.01 * panelarea(WC2,WC3,WSP2);
var WAREA3 = 0.01 * panelarea(WC3,WC4,WSP3);
var T_AREA = [WAREA1,WAREA2,WAREA3];
var WAREA;
if (_NPANEL > 0) WAREA=0;
for (i = 0; i < _NPANEL; i++){
	WAREA += 2 * T_AREA[i];
}


// allongement
var WASPRAT = 0.01 * WSPAN * WSPAN / WAREA;

// corde aero moyenne
var WMAC1 = panelmac(WC1,WC2);
var WMAC2 = panelmac(WC2,WC3);
var WMAC3 = panelmac(WC3,WC4);
var T_WMAC = [WMAC1,WMAC2,WMAC3];
var WMAC;
if (_NPANEL > 0) WMAC=0;
for (i = 0; i < _NPANEL; i++){
	WMAC += T_WMAC[i] * T_AREA[i];
}
WMAC /= 0.5 * WAREA;

// distance D
var WD1 = paneld(WC1,WC2,WSW1);
var WD2 = paneld(WC2,WC3,WSW2);
var WD3 = paneld(WC3,WC4,WSW3);
var T_WD = [WD1,WD2,WD3];
var T_WSW = [WSW1,WSW2,WSW3]; // tableau des fleches
var WD;
if (_NPANEL == 1) WD = WD1;
if (_NPANEL == 2) WD = (WD1 * WAREA1 + (WD2 + WSW1) * WAREA2) / (0.5 * WAREA);
if (_NPANEL == 3) WD = (WD1 * WAREA1 + (WD2 + WSW1) * WAREA2 + (WD3 + WSW1 + WSW2) * WAREA3 ) / (0.5 * WAREA);


// position cg
var CGLE = 0.01 * CG * WMAC + WD;

// stab
var STAREA = 0.01 * 2 * panelarea(STIC,STOC,STSP);
var STASPRAT = 0.01 * 4 * STSP * STSP / STAREA;
var STMAC = panelmac(STIC,STOC);
var STD = paneld(STIC,STOC,STSW);

// bras de levier
var _STLEV = STLEV 
			- (WD + 0.01 * CG * WMAC) 
			+ (STD + 0.25 * STMAC);

// volume de stab
var STVOL = _STLEV * STAREA / (WMAC * WAREA);

// limite de centrage
//TODO verifier formule : prend en compte sillage ?
//TODO verifier validite config oiseau
var CGLIM = WD + WMAC * (0.25 + STVOL
			* (STASPRAT/(STASPRAT + 2)) 
			* ((WASPRAT - 2)/WASPRAT));

// cas particulier aile volante
if (STIC==0 && STOC==0 && STSP==0 && STSW==0){
CGLIM = WD + 0.25 * WMAC;
}

// marge statique			
var SMARG = 100 * (CGLIM - CGLE) / WMAC;



// charge alaire
var WLOAD = MASS / WAREA;

// Czmax
var _CZMAX = czi (1.1, WASPRAT);

// Vmin
var VMIN = 3.6 * Math.pow(0.001 * 2 * MASS * 9.81 
			/ (1.223 * 0.01 * WAREA * _CZMAX),0.5);

// finesse max
var _CZP;
var FMAX;
if ((_NPANEL > 0) && (!(isNaN(MASS)))) FMAX=0;
var _F;
var _CZFINMAX;
for (_CZP = 0.01; _CZP <= 1.1  ; _CZP += 0.01) {
		_F = czi(_CZP,WASPRAT) / cxt(_CZP,WASPRAT,AIRTYP);
		//alert(_F);
		if (_F > FMAX) { 
			FMAX = _F;
			_CZFINMAX = _CZP;
		}
}


// vx fin max
//alert(_CZFINMAX);
var VFMAX = 3.6 * Math.pow(0.001 * 2 * MASS * 9.81 
			/ (1.223 * 0.01 * WAREA * czi(_CZFINMAX,WASPRAT)),0.5);

//Moteur
var PL_INPOW = AMPS * VOLT;
var SU_INPOW;
var _MINPOW;
var _MAXPOW;
// glider : 80 - 250 Win/kg
// TODO calibrer avec exemples et données moteurs ...
// éviter bornes trop larges
if (AIRTYP == "glider") {
		_MINPOW = 0.001* 80 * MASS;
		_MAXPOW = 0.001 * 250 * MASS;
}
// plane : 120 - 300 Win/kg
else if (AIRTYP =="plane") {
		_MINPOW = 0.001 * 120 * MASS;
		_MAXPOW = 0.001 * 300 * MASS;
}
//correction brushed : + 15 %
if (MOTYP == "brushed") { 
	_MINPOW *= 1.15;
	_MAXPOW *= 1.15;
}
_MINPOW = nanto(Math.round(_MINPOW/5) * 5,"");
_MAXPOW = nanto(Math.round(_MAXPOW/5) * 5,"");

SU_INPOW = _MINPOW +"-"+ _MAXPOW;



// affichage TODO ajouter conditions
form.wspan.value = nanto(Math.round(WSPAN),"");
form.warea.value = nanto(Math.round(WAREA*10)/10,"");
form.wasprat.value = nanto(Math.round(WASPRAT*10)/10,"");
form.wmac.value = nanto(Math.round(WMAC*10)/10,"");
form.cgle.value = nanto(Math.round(CGLE*10)/10,"");
form.stvol.value = nanto(Math.round(STVOL*100)/100,"");
form.cglim.value = nanto(Math.round(CGLIM*10)/10,"");
form.smarg.value = nanto(Math.round(SMARG*10)/10,"");
form.wload.value = nanto(Math.round(WLOAD),"");
form.vmin.value = nanto(Math.round(VMIN),"");
form.fmax.value = nanto(Math.round(FMAX*10)/10,"");
form.vfmax.value = nanto(Math.round(VFMAX),"");
form.pl_inpow.value = nanto(Math.round(PL_INPOW),"");
form.su_inpow.value = SU_INPOW;

/// dessin
_wc1 = nanto(WC1,0);
_wc2 = nanto(WC2,0);
_wc3 = nanto(WC3,0);
_wc4 = nanto(WC4,0);
_wsp1 = nanto(WSP1,0);
_wsp2 = nanto(WSP2,0);
_wsp3 = nanto(WSP3,0);
_wsw1 = nanto(WSW1,0);
_wsw2 = nanto(WSW2,0);
_wsw3 = nanto(WSW3,0);
_stic = nanto(STIC,0);
_stoc = nanto(STOC,0);
_stsp = nanto(STSP,0);
_stsw = nanto(STSW,0);
_stlev = nanto(STLEV,0);

draw(_wc1,_wc2,_wc3,_wc4,_wsp1,_wsp2,_wsp3,_wsw1,_wsw2,_wsw3,
	_stic,_stoc,_stsp,_stsw,_stlev,
	AIRTYP, _NPANEL, _STABOK, FUSE, nanto(WSPAN,0));


form.comments.value = comment(AIRTYP,VMIN,WMAC,STVOL,PL_INPOW,_MINPOW,_MAXPOW);


}