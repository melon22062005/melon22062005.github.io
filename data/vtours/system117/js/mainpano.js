function changeMicroMeta(title,image) {
    if(window.self.receivedIframeMicroMeta == false) {
        window.self.page_og_title = $("meta[property$=title]").attr("content");
        window.self.page_og_image = $("meta[property$=image]").attr("content");
    }
    $("meta[property$=title]").attr("content",title);
    $("meta[property$=image]").attr("content",image);
    window.self.receivedIframeMicroMeta = true;
}
        
function restoreMicroMeta() {
    $("meta[property$=title]").attr("content",window.self.page_og_title);
    $("meta[property$=image]").attr("content",window.self.page_og_image);
    window.self.receivedIframeMicroMeta = false;
}       
        
function isHhistoryApiAvailable() {
    if(window.self.enableHistoryAPI == 0) {
        if (!!(window.history && history.pushState)) {
            window.self.enableHistoryAPI = 1;
        } else {
            window.self.enableHistoryAPI = 2;
        }
    }
    //return !!(window.history && history.pushState);
}

// function add_to_facebook() {
    // //alert("hi!");
    // window.open('http://www.facebook.com/sharer.php?u='+encodeURIComponent(window.parent.document.location)+'&t='+encodeURIComponent(window.parent.document.title),'sharer','toolbar=0,status=0,width=626,height=436');return false;
// }

// function add_to_vk() {
    // window.open('http://share.yandex.ru/go.xml?service=vkontakte&url='+encodeURIComponent(window.parent.document.location)+'&title='+encodeURIComponent(window.parent.document.title),'sharer','toolbar=0,status=0,width=626,height=436');return false;
// }

function backToArea() {
    if(window.self.urlBackToArea!="") {
        $("#cboxLoadedContent iframe").attr("src",window.self.urlBackToArea);
    }
}

function loadPrevItem() {
    if(window.self.urlPrevItem!="") {
        $("#cboxLoadedContent iframe").attr("src",window.self.urlPrevItem);
    }
}

function loadNextItem() {
    if(window.self.urlNextItem!="") {
        $("#cboxLoadedContent iframe").attr("src",window.self.urlNextItem);
    }
}

function lookAtTheItem(pano_id,v_ath,v_atv,v_fov) {
    if((pano_id != '') && (v_ath != '') && (v_atv != '') && (v_fov != '')) {
        //console.log(viewer);
        var krpano = document.getElementById("krpanoSWFObject");
        //viewer.call("lookattheitem('"+pano_id+"',"+v_ath+","+v_atv+","+v_fov+");");  
        krpano.call("lookattheitem('"+pano_id+"',"+v_ath+","+v_atv+","+v_fov+");");  
        $.colorbox.close();
    }
}

function changeHistory(){   
    if(window.self.enableHistoryAPI == 0) {
        isHhistoryApiAvailable();
    }
    //current loaded point in pano
    var krpano = document.getElementById("krpanoSWFObject");
    var cur_point_id = new String(krpano.get("cur_point_id"));
    var cur_lp = cur_point_id.substr(5); //delete prefix point
    if((cur_lp != window.self.lp) || (window.self.langChanged == 1)) { //if current point different
        window.self.lp = cur_lp; 
        window.self.curPanoUrl = composeURL(); //make real url to this point
        if(window.self.enableHistoryAPI == 1) { //add "false" history entry for browser
             window.history.pushState(null, null, window.self.curPanoUrl);
            //console.log(composeURL());
        }
        $("#pano_share .yashare-auto-init").attr("data-yashareLink",window.self.curPanoUrl); //update share-link
        
		// console.log("curPanoUrl");
		// console.log(window.self.curPanoUrl);
		// console.log($(".share_url"));
		
		$(".share_url").val(window.self.curPanoUrl); //update share-url
    }
}


function replaceURLAfterLoadingWithoutParams(def_pano_lp){
    if(window.self.enableHistoryAPI == 0) {
        isHhistoryApiAvailable();
    }
    //current loaded point in pano by default
    var cur_lp = def_pano_lp; //delete prefix point
    window.self.lp = cur_lp; 
    window.self.curPanoUrl = composeURL(); //make real url to this point
    if(window.self.enableHistoryAPI == 1) { //add "false" history entry for browser
         window.history.replaceState(null, null, window.self.curPanoUrl);
        //console.log(composeURL());
    }
    $("#pano_share .yashare-auto-init").attr("data-yashareLink",window.self.curPanoUrl); //update share-link
    // console.log("curPanoUrl");
    // console.log(window.self.curPanoUrl);
	// console.log($(".share_url"));
	$(".share_url").val(window.self.curPanoUrl); //update share-url
    
}


function composeURL() {
    var fullURL = new String(window.self.location.href);
    var baseURL;
    if (fullURL.indexOf("?")>0) {
        baseURL = fullURL.substring(0,fullURL.indexOf("?"));
        if (baseURL.indexOf("#")>0) {
            baseURL = fullURL.substring(0,fullURL.indexOf("#"));
        }
    } else {
        if (fullURL.indexOf("#")>0) {
            baseURL = fullURL.substring(0,fullURL.indexOf("#"));
        } else {
            baseURL = fullURL;
        }
    }
    //console.log(baseURL);
    var coordurl = '';
    if(window.self.coordcross=='show') {
        coordurl='&coordcross=show';
    }

    if(window.self.hideallpoi=='hide') {
        coordurl='&hideallpoi=hide';
    } else if(window.self.hideallpoi=='hideall') {
        coordurl='&hideallpoi=hideall';
    }
	
    var curURL = baseURL + '?lp=' + window.self.lp + '&lang='+window.self.ln+coordurl;
    return curURL;
}

function changeCBTitle(title,ttype,tpar) {
    //changeHistory();//////////////////////////////!!!!!!!!!!!!!!!!!!!!
    // console.log(title);
    // console.log($("#cboxTitle").text());
    switch(ttype) {
     case 'item':
        $("#cboxTitle").html('<span>'+title+'</span>');  
        //link back to hall
        if((tpar[0]!=null) && (tpar[0]!="") && (tpar[0]!="undefined")) {
            // console.log(window.document.getElementById('cboxBackToArea'));
            // console.log($('#cboxBackToArea').length);
            // console.log($('#cboxBackToArea'));
            if (window.document.getElementById('cboxBackToArea') == null) {
                // console.log('insert after');
                $("#cboxClose").after("<div id='cboxBackToArea'></div>");
            } else {
                // console.log('already exist,just make visible');              
            }
            $("#cboxBackToArea").css("display","block");
            window.self.urlBackToArea = tpar[0];
            $("#cboxTitle").css({"left":"41px","right":"41px"});
        } else {            
        //$("#cboxTitle").css({"left":"41px","right":"123px"});  
            $("#cboxTitle").css({"left":"0px","right":"41px"});  
            if (window.document.getElementById('cboxBackToArea') == null) {
            } else {
                //console.log('already exist,just make invisible');
                $("#cboxBackToArea").css("display","none"); 
            }
            window.self.urlBackToArea = "";
        }
        //link prev & next item
        if((tpar[1]!=null) && (tpar[1]!="") && (tpar[1]!="undefined")
             && (tpar[2]!=null) && (tpar[2]!="") && (tpar[2]!="undefined")) {
            // console.log(window.document.getElementById('cboxBackToArea'));
            // console.log($('#cboxBackToArea').length);
            // console.log($('#cboxBackToArea'));
            if (window.document.getElementById('cboxPrevItem') == null) {
                // console.log('insert after');
                $("#cboxClose").after("<div id='cboxPrevItem'></div>");
            } else {
                // console.log('already exist,just make visible');              
            }
            if (window.document.getElementById('cboxNextItem') == null) {
                // console.log('insert after');
                $("#cboxClose").after("<div id='cboxNextItem'></div>");
            } else {
                // console.log('already exist,just make visible');              
            }
            $("#cboxPrevItem").css("display","block");
            $("#cboxNextItem").css("display","block");
            window.self.urlPrevItem = tpar[1];
            window.self.urlNextItem = tpar[2];
            $("#cboxTitle").css({"right":"123px"});
        } else {            
        //$("#cboxTitle").css({"left":"41px","right":"123px"});  
            $("#cboxTitle").css({"right":"41px"});   
            if (window.document.getElementById('cboxPrevItem') == null) {
            } else {
                //console.log('already exist,just make invisible');
                $("#cboxPrevItem").css("display","none"); 
            }
            if (window.document.getElementById('cboxNextItem') == null) {
            } else {
                //console.log('already exist,just make invisible');
                $("#cboxNextItem").css("display","none"); 
            }
            window.self.urlPrevItem = "";
            window.self.urlNextItem = "";
        }       
        
      break;
     case 'area':
        $("#cboxTitle").html('<span>'+title+'</span>');
        $("#cboxTitle").css({"left":"0px","right":"41px"});  
        if (window.document.getElementById('cboxBackToArea') == null) {
        } else {
            $("#cboxBackToArea").css("display","none"); 
        }       
        if (window.document.getElementById('cboxPrevItem') == null) {
        } else {
            $("#cboxPrevItem").css("display","none"); 
        }
        if (window.document.getElementById('cboxNextItem') == null) {
        } else {
            $("#cboxNextItem").css("display","none"); 
        }
        window.self.urlBackToArea = "";
        window.self.urlPrevItem = "";
        window.self.urlNextItem = "";
        
      break;
     default:
      break;
    };
    
}

function openColorbox_page(content){
    //console.log(content);
    //alert(content);
    //var content = content.replace(/'/g, "");
    var mystr = new String(content);    
    //console.log(window.self.ln);
    if (mystr.indexOf("?")>0) {
        content = content + "&lang=" + ln;
    } else {
        content = content + "?lang=" + ln;
    }
    //console.log(content);
    $.colorbox({iframe:true,href:content,innerHeight:'80%', innerWidth:'80%', 
        onOpen:function(){
            window.self.isCboxOpened = 1;
            window.self.pauseRoomTrack = false;
        },
        onComplete:function(){
			//alert(navigator.userAgent);
            if (/iPhone|iPod|iPad|Android/.test(navigator.userAgent)) {
                $('iframe').wrap(function(){
                    var $this = $(this);
                    return $('<div />').css({
                        width: $this.attr('width'),
                        height: $this.attr('height'),
                        //overflow: 'auto',
                        '-webkit-overflow-scrolling': 'touch'
                    });
				});
				//alert(navigator.userAgent);
				
				//$("#cboxLoadedContent iframe")
				
				//alert($("#cboxLoadedContent iframe").parent().width());
				//alert($($("#cboxLoadedContent iframe")[0].contentDocument).width());
				
				
				var _wrapWidth=$($("#cboxLoadedContent iframe")[0].contentDocument).width();
				var _frameWidth=1024;

				if(!this.contentLoaded)
				  this.initialWidth=_frameWidth;
				this.contentLoaded=true;
				var frame=$("#cboxLoadedContent iframe")[0];

				var percent=_wrapWidth/this.initialWidth;
				
				//alert(percent);

				frame.style.width=100.0/percent+"%";
				frame.style.height=100.0/percent+"%";

				frame.style.zoom=percent;
				frame.style.webkitTransform='scale('+percent+')';
				frame.style.webkitTransformOrigin='top left';
				frame.style.MozTransform='scale('+percent+')';
				frame.style.MozTransformOrigin='top left';
				frame.style.oTransform='scale('+percent+')';
				frame.style.oTransformOrigin='top left';
				
			}
            iframe_name = $("#cboxLoadedContent iframe").attr("name");
            iframe_e = window.frames[iframe_name];//.contentWindow;// || window.frames[iframe_name].contentDocument.parent;//$("#cboxLoadedContent iframe"); contentWindow    var iframeWindow = myIframe.contentWindow || myIframe.contentDocument.parent;                     
            //$("#cboxClose").after("<div id='cboxBackToArea'></div>");
            // console.log('title = ');
            // console.log(iframe_e.pagename);
            // console.log('title = ');
            // console.log(window.self.itemPagename);
            
            //console.log(iframe_e.document.title);
            //console.log(iframe_e.pagename);
            //alert($("#cboxLoadedContent iframe").attr("name"));
            //alert(iframe_e.status);
            //alert(iframe_e.pagename_ru);
        },
        onClosed:function() {
            var krpano = document.getElementById("krpanoSWFObject");
        //viewer.call("lookattheitem('"+pano_id+"',"+v_ath+","+v_atv+","+v_fov+");");  
            oo_tgl_rot = krpano.get("oo_tgl_rot");
//          console.log("1 "+oo_tgl_rot);
            if(oo_tgl_rot=='true') {
                krpano.set("oo_tgl_rot",'false');
                krpano.call("togglerotate();");  
            }
            oo_tgl_rot = krpano.get("oo_tgl_rot");
    //      console.log("2 "+oo_tgl_rot);
            if(window.self.receivedIframeMicroMeta == true) {
                restoreMicroMeta();
            }
            window.self.isCboxOpened = 0;       

            // console.log('pauseRoomTrack=');
            // console.log(window.self.pauseRoomTrack);
            if(window.self.pauseRoomTrack) {//resume sound if it was playing before popup was opened and was paused because of item sound
                //console.log('resuming sound');
                window.self.pauseRoomTrack = false;
                window.sm2BarPlayers[0].actions.resume();
            }
        },
    });
    
    
    
}

function togglePanelShare() {   
//	console.log(window.self.viewer);
	
	
    if (window.self.panelShareState=="closed") {
        // changeHistory();
        // $("#pano_share .yashare-auto-init").attr("data-yashareLink",window.self.curPanoUrl);
        $("#pano_share").slideDown(300);
        window.self.panelShareState="opened";
    } else {
        if(window.self.panelShareState=="opened") {
            $("#pano_share").slideUp(300);
            window.self.panelShareState="closed";
        } else { //close any way, unrecognized state
            $("#pano_share").css('display','none');
            window.self.panelShareState="closed";
        }
    }
}

function togglePanelAudio() {   
    if (window.self.panelAudioState=="closed") {
        // changeHistory();
        // $("#pano_share .yashare-auto-init").attr("data-yashareLink",window.self.curPanoUrl);
        $("#pano_audio").slideDown(300);
        window.self.panelAudioState="opened";
        $(".panel_share").css("bottom",'107px');
    } else {
        if(window.self.panelAudioState=="opened") {
            $("#pano_audio").slideUp(300);
            window.self.panelAudioState="closed";
            $(".panel_share").css("bottom",'55px');
        } else { //close any way, unrecognized state
            $("#pano_audio").css('display','none');
            window.self.panelAudioState="closed";
            $(".panel_share").css("bottom",'55px');
        }
    }
}


// function openColorbox_html(content){
    // //var content = content.replace(/'/g, "");
    // var mytitle = "";
    // var titl_ind = cb_titl.indexOf(content);
    // if(titl_ind!=-1) mytitle = cbtitles[titl_ind,ln_key];
    // $.colorbox({inline:true,href:content,innerHeight:'80%', innerWidth:'80%', title:mytitle});
// }

function changeLanguage(ln) {
    //console.log('changeLanguage: ln = '+ln);
    ln_key = pagelangs.indexOf(ln);
    //console.log('changeLanguage: ln_key = '+ln_key);
    if(ln_key!=-1) {
        document.title = pagetitle[ln_key];
        $("meta[property$=title]").attr("content",pagetitle[ln_key]);
		
		$("meta[name=keywords]").attr("content",page_keywords[ln_key]);
		$("meta[name=description]").attr("content",page_description[ln_key]);
		
        //$('.lnd').css('display','none');                
       // $('*').filter('[rel="'+ln+'"]').css('display','block');
        
        //console.log($('[rel="'+ln+'"]').eq(0));
    } else {
        ln = window.self.default_lang;
        ln_key = pagelangs.indexOf(ln);
        if(ln_key!=-1) {
            document.title = pagetitle[ln_key];
            $("meta[property$=title]").attr("content",pagetitle[ln_key]);
        }       
    
    }
    if(window.self.ln != ln) {
        window.self.ln = ln;    
        if(window.self.langChanged == 2) {
            window.self.langChanged = 1;
            changeHistory();
            window.self.langChanged = 2;            
        }
    }
    
    //return ln;
}

function initPano() {
    window.self.lang_param_exist = false;
    var url_params = new String(location.search);
    if((url_params!="") && (url_params.length > 1)) {
        url_params = url_params.substr(1);
        var uparams = url_params.split("&");            
        var up_cnt = uparams.length;            
        var par_ = new Array();
        for(p=0;p<up_cnt;p++){
            par_[p] = uparams[p].split("=");                
            if(par_[p][0]=='lang'){
                // console.log('ln dr 1 ='+ln)
                //ln=changeLanguage(par_[p][1]);
                changeLanguage(par_[p][1]);
                window.self.lang_param_exist = true;
                // console.log('find lang');
                // console.log(par_[p][0]);
                // console.log(par_[p][1]);
                // console.log('ln dr ='+ln)
            }
            if(par_[p][0]=='lp'){
                window.self.lp = par_[p][1];
                // console.log("par "+par_[p][1]);              
                // console.log("1 window.self.lp "+window.self.lp);             
            }                
            if(par_[p][0]=='obj'){
                window.self.obj = par_[p][1];
            }           
            if(par_[p][0]=='lio'){
                //console.log("par "+par_[p][1]);
                window.self.showcase_item = parseInt(par_[p][1]);//parseInt(new String(par_[p][1]));
                if(isNaN(window.self.showcase_item)) {
                    window.self.showcase_item = 0;
                }
            }
            
            if(par_[p][0]=='info'){
                if(par_[p][1]=='show') {
                    window.self.info = par_[p][1];
                }
            }
            
            if(par_[p][0]=='vr'){
                if(par_[p][1]=='on') {
                    window.self.vr = par_[p][1];
                }
            }           
            
            if(par_[p][0]=='coordcross'){
                if(par_[p][1]=='show') {
                    window.self.coordcross = par_[p][1];
                }
            }

            if(par_[p][0]=='hideallpoi'){
                if((par_[p][1]=='hide') || (par_[p][1]=='hideall')){
                    window.self.hideallpoi = par_[p][1];
                }
            }
            
        }
    }
}


function correctHeightsByWidth(){
	//console.log($('body').width());
	if($('body').width() > 918) {
		$('.panel_share').css({'bottom':'55px'});
		$('.panel_audio').css({'bottom':'55px'});
		$('.panel_share').removeClass('apretado'); 
		$('.panel_audio').removeClass('apretado'); 
		 //css({'border-top-color':'#FFFFFF'});
		//$('.panel_audio:after').css({'border-top-color':'#818181'});
	} else {
		$('.panel_share').css({'bottom':'95px'});
		$('.panel_audio').css({'bottom':'95px'});	
		$('.panel_share').addClass('apretado'); 
		$('.panel_audio').addClass('apretado'); 
		//$('.panel_share:after').css({'border-top-color':'transparent'});
		//$('.panel_audio:after').css({'border-top-color':'transparent'});
	}
	
	//console.log($('.panel_audio:after').css('border-top-color'));
}