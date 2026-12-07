<?php include $_SERVER['DOCUMENT_ROOT'].'/inc/config/define_lang.php'; ?><?php include $_SERVER['DOCUMENT_ROOT'].'/data/vtours/system117/langconstants.php'; ?><html xmlns="https://www.w3.org/1999/xhtml"> 
<head>
<?php $extras = array (
  0 => 
  array (
    'tmb' => '/data/vtours/kommuna/items/kostino9/252_foto_1_02.jpg',
    'type' => 'photo',
    'param' => '/data/vtours/kommuna/items/kostino9/252_foto_1_06.jpg',
  ),
);$prev_item_url = array (
  'ru' => '/data/vtours/kommuna/items/kostino8/index.php',
);$next_item_url = array (
  'ru' => '/data/vtours/kommuna/items/kostino7/index.php',
);$hasAudioInLang = array (
  'ru' => false,
);$snd_url = array (
  'ru' => '',
);$snd_name = array (
  'ru' => '',
);$popup_tit_sep = ". ";$pname["ru"] = "Церковь Рождества Пресвятой Богородицы";$panotitle["ru"] = "Виртуальная панорама Болшевской коммуны ";$fld_vals["auth"]["ru"] = "";$fld_vals["material"]["ru"] = "";$fld_vals["size"]["ru"] = "";$fld_vals["from"]["ru"] = "<p class=\"from\">Построена в начале 2000-х годов на месте хозяйственных построек усадьбы Костино</p>";$fld_vals["text"]["ru"] = "<p class=\"text\"><p dir=\"ltr\"><strong>В центре коммуны, середина 1930-х годов:</strong></p>
<p dir=\"ltr\">бухгалтерия (в наст. время дом причта),</p>
<p dir=\"ltr\">водонапорная башня (не сохр.),</p>
<p dir=\"ltr\">справа, на заднем плане &ndash; один из фибролитовых домов коммуны (не сохр.)</p>
<p dir=\"ltr\">Н. Шаров, газета &laquo;Коммунар&raquo;</p>
<p>&nbsp;</p></p>";$fld_vals["period"]["ru"] = "";$fld_vals["itmlnkname"]["ru"] = "";$area_url["ru"] = "/data/vtours/kommuna/levels/level1/03/index.php";$navigate_string["ru"] = "<p class=\"navigate_string\"><a href=\"/data/vtours/kommuna/levels/level1/03/index.php\">Площадь коммуны</a></p>"; $page_keywords["ru"] = "";  $page_description["ru"] = ""; $contxt["share"] = array (
  'ru' => 'Поделиться',
  'en' => 'Share',
);$contxt["share_link"] = array (
  'ru' => 'Ссылка',
  'en' => 'Url',
); ?><?php 
    mb_internal_encoding('UTF-8'); //ЧТОБЫ РАБОТАЛИ ФУНКЦИИ ПРЕОБРАЗОВАНИЯ СТРОК В PHP ДЛЯ НЕ ТОЛЬКО ДЛЯ ЛАТИНИЦЫ!!!!   
    $cnt_extr = count($extras);    
?><!DOCTYPE html>
<!--[if lt IE 7 ]><html class="ie ie6" lang="en" id="html"> <![endif]-->
<!--[if IE 7 ]><html class="ie ie7" lang="en" id="html"> <![endif]-->
<!--[if IE 8 ]><html class="ie ie8" lang="en" id="html"> <![endif]-->
<!--[if IE 9 ]><html class="ie ie9" lang="en" id="html"> <![endif]-->
<!--[if (gte IE 10)|!(IE)]><!--><html lang="en"  id="html"> <!--<![endif]-->
<head>

    <title><?php echo strip_tags(str_replace("<br>"," / ",$pname[$lang]));?></title>
    
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <meta name="robots" content="noindex,nofollow"> 
    
	<meta name ="keywords" content="<?php echo $page_keywords[$lang];?>"/>
	<meta name="description" content="<?php echo $page_description[$lang];?>"/> 

     <?php //include $_SERVER['DOCUMENT_ROOT'].'/inc/config/meta.php'; 
	?>     
    <link rel="stylesheet" href="/data/vtours/system117/css/style_item.css" type="text/css" />
    
    <script type="text/javascript" src="/data/vtours/system117/js/jquery-1.7.2.min.js"></script>
    <!--link rel="stylesheet" href="/css/colorbox/colorbox.css" type="text/css" />
    <script type="text/javascript" src="/js/jquery.colorbox-min.js"></script-->
    
    <script src="/data/vtours/system117/js/sm2/script/soundmanager2.js"></script>
    <script src="/data/vtours/system117/js/sm2/script/bar-ui2.js"></script>
    <link rel="stylesheet" href="/data/vtours/system117/js/sm2/css/bar-ui.css" />
     
    <link rel="icon" href="/favicon/favicon.ico"><!-- 32×32 -->
    <link rel="icon" href="/favicon/icon.svg" type="image/svg+xml"> 
    
    <script type="text/javascript">
        soundManager.setup({
          url: '/data/vtours/system117/js/sm2/swf/',
          debugMode:false,
          onready: function() {
            //all is ok
            // var mySound = soundManager.createSound({
              // id: 'aSound',
              // url: '/path/to/an.mp3'
            // });
            // mySound.play();
          },
          ontimeout: function() {
            // Hrmm, SM2 could not start. Missing SWF? Flash blocked? Show an error, etc.?
          }
        });
    </script>
    
    <script>
        //var pagename = "<?php echo (!empty($fld_vals['auth'][$lang])?addcslashes(mb_strtoupper(strip_tags(str_replace("<br>"," ",$fld_vals['auth'][$lang]))),'"').'. ':'').addcslashes(mb_strtoupper(strip_tags(str_replace("<br>"," / ",$pname[$lang]))),'"');?>";
        var pagename = "<?php echo (!empty($fld_vals['auth'][$lang])?addcslashes(mb_strtoupper(html_entity_decode(strip_tags(str_replace("<br>"," ",$fld_vals['auth'][$lang])))),'"').$popup_tit_sep:'').addcslashes(mb_strtoupper(html_entity_decode(strip_tags(str_replace("<br>"," / ",$pname[$lang])))),'"');?>";
        
        var deltaLeftPanel = 0;
        var hiddenLPAreaWidth = 0; 
        var hiddenDzLeftPadding = 0;
        var currentMediaType = "";
        var openedLeftPanel = true;
        var openedSharePanel = false;
        var openedPlayerPanel = false;
        var deltaRightPanel = 0;
        
        var increaseFontStep = 0;
        var decreaseFontStep = 7;
        var maxcountFontStep = 7;
        var increaseKoef = 1.2;
        var decreaseKoef = 0.83;
        
        var pausedRoomSoundAlready = false;
        
        
        function callLookAtTheItem() {
            if(window.parent.enableLookAtTheItem==true) {               
                var pano_id = "3", i_ath = "-195.6", i_atv = "-12.4", i_fov = "50.6";                if((pano_id!="") && (i_ath!="") && (i_atv!="") && (i_fov!="")) {
                    window.parent.window.lookAtTheItem(pano_id,i_ath,i_atv,i_fov);
                }
                
            
            }
        }
        
        function pauseParentSound() {
            if(window.parent.pauseRoomTrack != undefined) { //есть родительское окно
                //console.log('pause parent sound');
                if(!window.self.pausedRoomSoundAlready) {               
                    window.parent.window.setPauseRoomTrack();
                }
            }
        }
        
        function setTitle() {
            if(window.parent.enableCBChanging==true) {
                var par = Array();
                par[0] = "<?php echo $area_url[$lang];?>";         
                par[1] = "<?php echo $prev_item_url[$lang];?>";               
                par[2] = "<?php echo $next_item_url[$lang];?>";               
                window.parent.window.changeCBTitle(window.self.pagename,'item',par);                    
            }
            
            if(window.parent.enableMicroMeta==true) {
                var title = $("meta[property$=title]").attr("content");
                var image = $("meta[property$=image]").attr("content");
                window.parent.window.changeMicroMeta(title,image);
            }
        }
        
        function show_obj_media(media_type,parametr) {
            switch(media_type){
                case 'dz':                  
                    $('#obj_iframe').attr('src',parametr);
                    $('#obj_iframe').show();                    
                    $('#obj_photo').hide();                             
                    $('#obj_code').hide();                              
                    window.self.currentMediaType = media_type;                  
                    $(".content .dz").css({paddingLeft: window.self.deltaLeftPanel+"px"});  
                    $(".content .dz").css({paddingRight: "0px"});                   
                 break;
                case 'photo':
                    $('#obj_photo').css('backgroundImage', 'url('+parametr+')');
                    $('#obj_iframe').hide();
                    $('#obj_photo').show();     
                    $('#obj_code').hide();                                                  
                    window.self.currentMediaType = media_type;
                    if (openedLeftPanel) {
                        $(".content .dz").css({paddingLeft: window.self.hiddenDzLeftPadding+"px"});                 
                    } else {
                        $(".content .dz").css({paddingLeft: window.self.deltaLeftPanel+"px"});                  
                    }
                    $(".content .dz").css({paddingRight: "0px"});
                 break;
                case 'video':
                    var vi = parseInt(parametr);
                    $('#obj_code').html(window.self.extras_code[vi]);
                    $('#obj_iframe').hide();                    
                    $('#obj_photo').hide(); 
                    $('#obj_code').show();                                                  
                    window.self.currentMediaType = media_type;                  
                    if (openedLeftPanel) {
                        $(".content .dz").css({paddingLeft: window.self.hiddenDzLeftPadding+"px"});                 
                    } else {
                        $(".content .dz").css({paddingLeft: window.self.deltaLeftPanel+"px"});                  
                    }
                    $(".content .dz").css({paddingRight: deltaRightPanel+"px"});        
                 break;             
                case 'view3d':
                    var vi = parseInt(parametr);
                    $('#obj_code').html(window.self.extras_code[vi]);
                    $('#obj_iframe').hide();                    
                    $('#obj_photo').hide(); 
                    $('#obj_code').show();                                                  
                    window.self.currentMediaType = media_type;                  
                    if (openedLeftPanel) {
                        $(".content .dz").css({paddingLeft: window.self.hiddenDzLeftPadding+"px"});                 
                    } else {
                        $(".content .dz").css({paddingLeft: window.self.deltaLeftPanel+"px"});                  
                    }
                    $(".content .dz").css({paddingRight: deltaRightPanel+"px"});                    
                 break;             
                case 'book':
                    var vi = parseInt(parametr);
                    $('#obj_code').html(window.self.extras_code[vi]);
                    $('#obj_iframe').hide();                    
                    $('#obj_photo').hide(); 
                    $('#obj_code').show();                                                  
                    window.self.currentMediaType = media_type;                  
                    if (openedLeftPanel) {
                        $(".content .dz").css({paddingLeft: window.self.hiddenDzLeftPadding+"px"});                 
                    } else {
                        $(".content .dz").css({paddingLeft: window.self.deltaLeftPanel+"px"});                  
                    }
                    $(".content .dz").css({paddingRight: deltaRightPanel+"px"});                    
                 break;
                default: //пугаемся и все прячем
                    $('#obj_iframe').hide();
                    $('#obj_photo').hide();                 
                    $('#obj_code').hide();                  
                 break;
            }
        }
    
        function toggleLeftPanel(){
            if($(".left_panel").position().left==0) {
                $(".btn_pnlslide").css("background-position","-80px -80px");
                $(".left_panel").animate({left: (0-window.self.hiddenLPAreaWidth) },1000,'swing',function(){$(".btn_pnlslide").css("background-position","0px -40px");});
                if(window.self.currentMediaType!="dz") {
                    $(".content .dz").animate({paddingLeft: window.self.deltaLeftPanel+"px"},1000,'swing');
                }
                window.self.openedLeftPanel = false;
                if($('#audioPlayer').hasClass('disabled')) { //no audio
                } else {
                    $('.btn_pnlaudio').show();
                }
                if($('#gotoPano').hasClass('disabled')) { //no go to Pano
                } else {
                    $('.btn_gotopano').show();
                }
                $('.btn_pnlshare').show();
            } else {
                $(".btn_pnlslide").css("background-position","-80px -40px");
                $(".left_panel").animate({left: 0},1000,'swing',function(){$(".btn_pnlslide").css("background-position","0px -80px");});
                if(window.self.currentMediaType!="dz") {                
                    $(".content .dz").animate({paddingLeft: window.self.hiddenDzLeftPadding+"px"},1000,'swing');
                }
                window.self.openedLeftPanel = true;
                if($('#audioPlayer').hasClass('disabled')) { //no audio
                } else {
                    $('.btn_pnlaudio').hide();
                }
                if($('#gotoPano').hasClass('disabled')) { //no go to Pano
                } else {
                    $('.btn_gotopano').hide();
                }
                $('.btn_pnlshare').hide();              
            }
        }
        
    
        function changeFontSize(elem,koef) {
            var currentFontSize = $(elem).css('font-size');
            var currentFontSizeNum = parseFloat(currentFontSize, 10);
            var newFontSize = Math.round(currentFontSizeNum*koef);
            $(elem).css('font-size', newFontSize);
        }
        
        function checkFontSizeLimits() {
            if(window.self.increaseFontStep>=window.self.maxcountFontStep) {
                if($("#increaseFont").hasClass("disabled")==false) { $("#increaseFont").addClass("disabled"); }
            } else {
                if($("#increaseFont").hasClass("disabled")) { $("#increaseFont").removeClass("disabled"); }
            }
            
            if(window.self.decreaseFontStep>=window.self.maxcountFontStep) {
                if($("#decreaseFont").hasClass("disabled")==false) { $("#decreaseFont").addClass("disabled"); }
            } else {
                if($("#decreaseFont").hasClass("disabled")) { $("#decreaseFont").removeClass("disabled"); }
            }       
        }
    
        function checkAvailabilityFunctions() {
            //check availability functions
            if($('#audioPlayer').hasClass('disabled')) { //no audio
                if($('#gotoPano').hasClass('disabled')) {
                    $('.btn_pnlshare').css("top","80px");
                } else {
                    $('.btn_gotopano').css("top","80px");
                    $('.btn_pnlshare').css("top","124px");
                }
            } else {
                if($('#gotoPano').hasClass('disabled')) { //no go to Pano
                    $('.btn_pnlshare').css("top","124px");
                } else {
                    
                }
            }       
        }
        
        $(document).ready(function(){
            //SETTINGS      
            window.self.hiddenLPAreaWidth = $(".left_panel").width() - 40 - window.self.deltaLeftPanel;         
            window.self.hiddenDzLeftPadding = $(".left_panel").width() - 40;            
            window.self.deltaRightPanel = <?php echo ($cnt_extr>1)?'$(".right_panel").width()':0;?> + 10;
            checkFontSizeLimits();
            
            //зависит еще от скриптов снаружи окна            
                                if(window.parent.enableLookAtTheItem==true) {
                    } else {
                        if($("#gotoPano").hasClass("disabled")) {
                        } else {
                            $("#gotoPano").addClass("disabled");
                        }
                    }
                        
            //EVENTS & HANDLERS
            //left panel right buttons
            $(".btn_pnlslide").on("click",toggleLeftPanel);         
            
            $(".btn_pnlslide").on("mouseover",function(e){if(window.self.openedLeftPanel==false) {$(this).css('background-position','-40px -40px');} else {$(this).css('background-position','-40px -80px');} });
            $(".btn_pnlslide").on("mouseout",function(e){if(window.self.openedLeftPanel==false) {$(this).css('background-position','0px -40px');} else {$(this).css('background-position','0px -80px');} });
            
            $(".btn_pnlaudio").on("click",function(e) {if(window.self.openedLeftPanel==false) {toggleLeftPanel();}; if(window.self.openedPlayerPanel==false) {$("#audioPlayer").click();}} );
            $(".btn_pnlshare").on("click",function(e) {if(window.self.openedLeftPanel==false) {toggleLeftPanel();}; if(window.self.openedSharePanel==false) {$("#shareLike").click();}} );
            $(".btn_gotopano").on("click",function(e) {$("#gotoPano").click();} );
            
            //left panel bottom buttons         
            $(".btmbtn").on("mouseover",function(e){if(($(this).hasClass("disabled")==false) && ($(this).hasClass("hover")==false)) {$(this).addClass("hover");} });
            $(".btmbtn").on("mouseout",function(e){if($(this).hasClass("hover")) {$(this).removeClass("hover");} });
            
            // Увеличиваем размер шрифта
            $("#increaseFont").click(function(){                                
                if(window.self.increaseFontStep<window.self.maxcountFontStep) {
                    changeFontSize('.item_desc .titl h1',window.self.increaseKoef);
                    changeFontSize('.item_desc .titl .auth',window.self.increaseKoef);
                    changeFontSize('.item_desc .attr p',window.self.increaseKoef);
                    changeFontSize('.item_desc .text p',window.self.increaseKoef);
                    changeFontSize('.item_desc .nav p',window.self.increaseKoef);
                    window.self.increaseFontStep++;
                    window.self.decreaseFontStep--;
                    //console.log("increase + 1");
                }
                checkFontSizeLimits();              
                return false;
            });
            
            // Уменьшаем размер шрифта
            $("#decreaseFont").click(function(){                                
                if(window.self.decreaseFontStep<window.self.maxcountFontStep) {
                    changeFontSize('.item_desc .titl h1',window.self.decreaseKoef);
                    changeFontSize('.item_desc .titl .auth',window.self.decreaseKoef);
                    changeFontSize('.item_desc .attr p',window.self.decreaseKoef);
                    changeFontSize('.item_desc .text p',window.self.decreaseKoef);
                    changeFontSize('.item_desc .nav p',window.self.decreaseKoef);
                    window.self.increaseFontStep--;
                    window.self.decreaseFontStep++;
                    //console.log("increase + 1");
                }               
                checkFontSizeLimits();
                return false;
            });         
                        
            $("#gotoPano").click(function() {
                if($(this).hasClass("disabled")) {      //!nothing          
                } else {
                callLookAtTheItem();                }
                return false;
            });
                    
            $("#shareLike").click(function() {              
                $('.left_panel_share').slideToggle(300);
                window.self.openedSharePanel = !window.self.openedSharePanel;
            });
            
            $("#share_url").click(function() {
                $(this).select();
            });
                    
            <?php echo ($cnt_extr>1)?'':'$(".right_panel").hide();';?>            <?php echo ($cnt_extr==0)?'$(".right_panel").hide();show_obj_media("","");':'';?>            // $("a[rel='cbox1']").colorbox({returnFocus:false, maxHeight:'100%'});
            // $('.banfaded').each(function(){
                // $(this).faded({
                            // crossfade: true,
                            // speed: 1900,
                            // autoplay: 10000,
                            // autorestart: true,
                            // autopagination: false
                        // });   
            // });
            // $("#showhide").bind("click", function(){
                // $("#fulltext").slideToggle(500);
                // buf = $(this).attr("rel");
                // $(this).attr("rel",$(this).text());
                // $(this).children('span').text(buf);
            // });        

            $("#audioPlayer").click(function() {
                if($(this).hasClass("disabled")) {      //!nothing          
                } else {
            
                    $('.left_panel_player').slideToggle(300);
                    window.self.openedPlayerPanel = !window.self.openedPlayerPanel;     
                    if(window.self.openedPlayerPanel) {
                        $('.left_panel_share').css("bottom","84px");
                    } else {
                        $('.left_panel_share').css("bottom","40px");
                    }
                }
            });
                        
            //right panel (extras thumbs)
            $("#extras_list").find("#extr_0").trigger("click");         
            //initiating before run
            checkAvailabilityFunctions();
            if(window.self.openedLeftPanel==false) {toggleLeftPanel();}
        });
    </script>   
    
    
    <meta property="og:image" content="https://kommuna.museumplus.ru/data/vtours/kommuna/items/kostino9/252_foto_1_06.jpg" />
    <meta property="og:title" content="<?php echo (!empty($panotitle[$lang])?$panotitle[$lang].'. ':'').(!empty($fld_vals['auth'][$lang])?addcslashes(strip_tags($fld_vals['auth'][$lang]),'"').'. ':'').addcslashes(strip_tags($pname[$lang]),'"');?>" />
    
    
</head>
<body onload="setTitle();">    
<!-- main content -->
<div class="main_content">
        <div class="left_panel">
            <div class="item_desc">
                <DIV class="titl">      
                    <h1><?php echo $pname[$lang];?></h1>
                        <?php echo $fld_vals['auth'][$lang];?>                </div>
                <div class="attr">
                    <?php echo $fld_vals['period'][$lang];?>          
                    <?php echo $fld_vals['material'][$lang];?>            
                    <?php echo $fld_vals['size'][$lang];?>                                
                    <?php echo $fld_vals['from'][$lang];?>                                
                             
                </div>
                <div class="nav">
                    <?php echo $navigate_string[$lang];?>                    <?php 
                            if (!empty($scp_name[$lang])) {
                                echo '<p class="navigate_showcase"><A href="'.$scp_link[$lang].'">'.$scp_name[$lang].'</a></p>';
                            }
                    ?>                </div>
                <div class="text">  
                    <?php echo $fld_vals['text'][$lang];?>                                
                </div>
            </div>
            
            <div class="left_panel_share">
                <h4><?php echo $contxt["share"][$lang];?></h4>
                <script type="text/javascript" src="//yastatic.net/share/share.js" charset="utf-8"></script>
                <div class="yashare-auto-init" 
                        data-yashareL10n="<?php echo $lang;?>" 
                        data-yashareType="none" 
                        data-yashareImage="https://kommuna.museumplus.ru/data/vtours/kommuna/items/kostino9/252_foto_1_06.jpg" 
                        data-yashareLink="https://kommuna.museumplus.ru/data/vtours/kommuna/index.html?lp=3&obj=252&lang=<?php echo $lang;?>" 
                        data-yashareTitle="<?php echo (!empty($panotitle[$lang])?$panotitle[$lang].'. ':'').(!empty($fld_vals['auth'][$lang])?addcslashes(strip_tags($fld_vals['auth'][$lang]),'"').'. ':'').addcslashes(strip_tags($pname[$lang]),'"');?>"
                        data-yashareQuickServices="vkontakte,facebook,twitter,odnoklassniki,moimir,lj,friendfeed,moikrug,gplus,surfingbird,pinterest"></div>            
                        
                <h5><?php echo $contxt["share_link"][$lang];?></h5>
                <INPUT name="share_url" id="share_url" type="text" value="https://kommuna.museumplus.ru/data/vtours/kommuna/index.html?lp=3&obj=252&lang=<?php echo $lang;?>" />
            </div>
            
            <div class="left_panel_player">
            <?php if($hasAudioInLang[$lang]) { ?>                <div class="sm2-bar-ui compact full-width flat">
                 <div class="bd sm2-main-controls">
                  <div class="sm2-inline-texture"></div>
                  <div class="sm2-inline-gradient"></div>
                  <div class="sm2-inline-element sm2-button-element">
                   <div class="sm2-button-bd">
                    <a href="#play" class="sm2-inline-button play-pause">Play / pause</a>
                   </div>
                  </div>
                  <div class="sm2-inline-element sm2-inline-status">
                   <div class="sm2-playlist">
                    <div class="sm2-playlist-target">
                     <!-- playlist <ul> + <li> markup will be injected here -->
                     <!-- if you want default / non-JS content, you can put that here. -->
                     <noscript><p>JavaScript is required.</p></noscript>
                    </div>
                   </div>
                   <div class="sm2-progress">
                    <div class="sm2-row">
                    <div class="sm2-inline-time">0:00</div>
                     <div class="sm2-progress-bd">
                      <div class="sm2-progress-track">
                       <div class="sm2-progress-bar"></div>
                       <div class="sm2-progress-ball"><div class="icon-overlay"></div></div>
                      </div>
                     </div>
                     <div class="sm2-inline-duration">0:00</div>
                    </div>
                   </div>
                  </div>
                  <div class="sm2-inline-element sm2-button-element sm2-volume">
                   <div class="sm2-button-bd">
                    <span class="sm2-inline-button sm2-volume-control volume-shade"></span>
                    <a href="#volume" class="sm2-inline-button sm2-volume-control">volume</a>
                   </div>
                  </div>
                 </div>

                 <div class="bd sm2-playlist-drawer sm2-element">
                  <div class="sm2-inline-texture">
                   <div class="sm2-box-shadow"></div>
                  </div>
                  <!-- playlist content is mirrored here -->
                  <div class="sm2-playlist-wrapper">
                    <ul class="sm2-playlist-bd">
                     <li><a href="<?php echo $snd_url[$lang];?>"><?php echo $snd_name[$lang];?></a>
                    </ul>
                  </div>
                 </div>
                </div>
            <?php } ?>            </div>
            
            <div class="left_panel_btns">
                <div class="btmbtn" id="decreaseFont"></div>
                <div class="btmbtn" id="increaseFont"></div>                
                <?php echo $fld_vals['itmlnkname'][$lang];?>                <div class="btmbtn <?php echo ($hasAudioInLang[$lang])?"":"disabled";?>" id="audioPlayer"></div>
                <div class="btmbtn " id="gotoPano"></div>
                <div class="btmbtn" id="shareLike"></div>
            </div>
            
            <div class="lf_btn btn_pnlslide"></div>
            <div class="lf_btn btn_pnlaudio"></div>
            <div class="lf_btn btn_gotopano"></div>
            <div class="lf_btn btn_pnlshare"></div>
            
            
        </div>
        
        <div class="content">
            <div class="dz">
                <!-- background-image:url('.strval($rez->foto_1->id06).'); -->
                <iframe src="" frameborder="no" width="100%" height="100%" id="obj_iframe"></iframe>
                <div class="img1200" style="" id="obj_photo"></div>             
                <div class="media" style="" id="obj_code"></div>                
            </div>
        </div>
        
        <div class="right_panel">
        <?php                      
                if($cnt_extr>0){
        ?>            <div class="extras" id="extras_list">       
        <?php  
                    for($e=0;$e<$cnt_extr;$e++) {
        ?>                <div class="item <?php echo $extras[$e]['type'];?>" id="extr_<?php echo $e;?>" onClick="show_obj_media('<?php echo $extras[$e]['type'];?>','<?php echo $extras[$e]['param'];?>');">
                    <img src="<?php echo $extras[$e]['tmb'];?>" />
                    <span></span>
                </div>
        <?php                  
                    }
        ?>            </div>      
        <?php                                          
                }
        ?>            
        </div>                      
</div>
<!-- main content end -->
<?php 
	//include $_SERVER['DOCUMENT_ROOT'].'/inc/config/counters.php'; 
	include $_SERVER['DOCUMENT_ROOT'].'/data/vtours/system117/counters.php'; 
?></body>
</html>