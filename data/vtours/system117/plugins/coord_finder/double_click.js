function krpano() {
	return document.getElementById("pano");
	}

function krpanodbclick(arg) {
	setTimeout("numclick = 0",300);
	numclick = numclick + 1;
	if (numclick == 2) {
		eval(arg);
		}
	}

function movetoscreentosphere() {

	var mousex = krpano().get("mouse.x");
	var mousey = krpano().get("mouse.y");
	var hvs = krpano().get("screentosphere("+mousex +","+mousey +")");
	var hva = hvs.split(",");

	var ath = Number( hva[0] );
	var atv = Number( hva[1] );

	krpano().call("moveto("+ ath +","+ atv +")");

	}
