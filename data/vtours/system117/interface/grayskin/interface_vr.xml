<krpano version="1.20.6">

		<plugin name="WebVR"
				mobilevr_fake_support="true"
				onavailable="webvr_onavailable();vr_auto_turn_on();"
				onentervr="js(playStartSoundWhenVR(get(lang))); webvr_onentervr(); webvr_act_as_gyro_in_portrait_mode(true); vr_menu_setvisibility(true);"
				onexitvr="webvr_onexitvr(); tween(layer[webvr_rotate_to_landscape_request].alpha, 0.0, 0.0); vr_menu_setvisibility(false); nav_fix_img_level();"
				/>
					
		<action name = "vr_auto_turn_on">
		<!--
			trace(get(vr));
			trace(get(WebVR.isavailable));   
-->			
			if(WebVR.isavailable == true,
				set(plugin[pnl_botright_btn_vr].visible,true);
				//if(vr==on,          
					//WebVR.enterVR();
				//);
			,
				set(plugin[pnl_botright_btn_vr].visible,false);
			);
			
			calc(hide_entervr,main_settings.hide_entervr);
			if(hide_entervr,
				<!-- remove the enter vr button from the webvr.xml -->
				removelayer(webvr_enterbutton);
			);
			
			correct_panels_by_width();
		</action>
					
		<action name="webvr_act_as_gyro_in_portrait_mode">
			if(device.mobile AND webvr.isenabled,
				div(aspect, stagewidth, stageheight);
				if(aspect != lastaspect OR '%1' == 'true',
					copy(lastaspect, aspect);
					if(stagewidth GT stageheight,
						<!-- landscape orientation - use stereo rendering and a direct/fast gyro sensor mode -->
						set(display.stereo, true);
						set(webvr.mobilevr_sensor_mode, 3);
						webvr.update();
						tween(layer[webvr_rotate_to_landscape_request].alpha, 0.0, 0.0);
					  ,
						<!-- portrait orientation - use normal rendering and a smoother/slower gyro sensor mode -->
						set(display.stereo, false);
						set(webvr.mobilevr_sensor_mode, 1);
						webvr.update();
						tween(layer[webvr_rotate_to_landscape_request].alpha, 1.0);
						delayedcall(3.0, tween(layer[webvr_rotate_to_landscape_request].alpha, 0.0, 1.0); );
					  );
				  );
			  ,
				set(lastaspect, 0);
			  );
		</action>
		<textstyle name="hs_poihint_vr"
				   font="Arial" fontsize="14" padding="4"              
				   border="false" background="true" backgroundcolor="0x000000" backgroundalpha="0.75"
				   textcolor="0xFFFFFF"
				   origin="center" edge="center" xoffset="-350" yoffset="0"     
				   width = "300" 
				   showtime="4" fadeintime="0.25" fadetime="0.25"
				   />       

		<!-- the VR menu - home button, prev/next scene buttons -->
		<style name="vr_menu_style" depth="800" scale="0.2" distorted="true" ath="0" atv="45" alpha="0.25" visible="false" />

		<hotspot name="vr_menu_bg"   style="vr_menu_style" keep="true" zorder="5" url="black.png" width="600" height="120" onover="vr_menu_over();" onout="vr_menu_out();" handcursor="false" state="nosound" />
		<hotspot name="vr_menu_play"    style="vr_menu_style" keep="true" zorder="6" url="vtourskin_light.png" crop="0|643|64|64" ox="-48" onover="vr_menu_over(); delayedcall(0,tween(alpha,0.75,0.1));" onout="vr_menu_out();" vr_timeout="500" onclick="vr_toggle_room_sound();" state="off" />
		<hotspot name="vr_menu_menu"    style="vr_menu_style" keep="true" zorder="6" url="vtourskin_light.png" crop="64|128|64|64" ox="-24" onover="vr_menu_over(); delayedcall(0,tween(alpha,0.75,0.1));" onout="vr_menu_out();" vr_timeout="700" onclick="vr_open_menu();" state="closed" />  
		<hotspot name="vr_menu_vol" style="vr_menu_style" keep="true" zorder="6" url="vtourskin_light.png" crop="65|703|64|64" ox="+14" onover="vr_menu_over(); delayedcall(0,tween(alpha,0.75,0.1));" onout="vr_menu_out();" handcursor="false" /> 
		<hotspot name="vr_menu_vol_up"    style="vr_menu_style" keep="true" zorder="6" url="vtourskin_light.png" crop="0|257|64|64" ox="+34" onover="vr_menu_over(); delayedcall(0,tween(alpha,0.75,0.1));" onout="vr_menu_out();" vr_timeout="300" onclick="js(setVolumeSoundVR(20));" />
		<hotspot name="vr_menu_vol_down"    style="vr_menu_style" keep="true" zorder="6" url="vtourskin_light.png" crop="65|257|64|64" ox="+48" onover="vr_menu_over(); delayedcall(0,tween(alpha,0.75,0.1));" onout="vr_menu_out();" vr_timeout="300" onclick="js(setVolumeSoundVR(-20));" />


		<!--hotspot name="vr_ceiling_plug" rotate="0.0" keep="true" distorted="true" zorder="1" url="vr_ceiling_plug.png" handcursor="false" ox="0" oy="0" ath="0" atv="-90" scale="0.4" visible="false" /-->
		
		

		
		<action name="vr_menu_over">
			callwith(hotspot[vr_menu_bg],   tween(alpha|depth,1.0|650); );
			callwith(hotspot[vr_menu_vol], tween(alpha|depth,0.5|650); );
			callwith(hotspot[vr_menu_play],    tween(alpha|depth,0.5|650); );
			callwith(hotspot[vr_menu_vol_up],    tween(alpha|depth,0.5|650); );
			callwith(hotspot[vr_menu_vol_down],    tween(alpha|depth,0.5|650); );
		</action>

		<action name="vr_menu_out">
			if(hotspot[vr_menu].hovering == false,
				callwith(hotspot[vr_menu_bg],   tween(alpha|depth,0.25|800); );
				callwith(hotspot[vr_menu_vol], tween(alpha|depth,0.25|800); );
				callwith(hotspot[vr_menu_play],    tween(alpha|depth,0.25|800); );
				callwith(hotspot[vr_menu_vol_up],    tween(alpha|depth,0.25|800); );
				callwith(hotspot[vr_menu_vol_down],    tween(alpha|depth,0.25|800); );
			  );
		</action>

		<action name="vr_open_menu">
	<!--        trace(vr_open_menu);
			trace(get(hotspot[vr_menu_menu].state));-->
			if(hotspot[vr_menu_menu].state=="closed",
				set(scene_for_return,get(xml.scene));
				<!--
				trace(scene_for_return);
				trace(get(scene_for_return));
				trace(get(cur_point_id));
				-->
				<!--loadscene(pano_vr_navigate,null, MERGE, BLEND(1));-->
				loadpanoscene('%CURRENTXML%/../pano_vr_navigate.xml', pano_vr_navigate,null, MERGE, BLEND(1));
				set(hotspot[vr_menu_menu].state,"opened");

				txtadd(amappoi,'vrm_',get(cur_point_id));
	<!--            trace(get(amappoi));            -->
				set(hotspot[vrm_point_active].ath,get(hotspot[get(amappoi)].ath));
				set(hotspot[vrm_point_active].atv,get(hotspot[get(amappoi)].atv));
				set(hotspot[vrm_point_active].ox,get(hotspot[get(amappoi)].ox));
				set(hotspot[vrm_point_active].oy,get(hotspot[get(amappoi)].oy));
				set(hotspot[vrm_point_active].onclick,get(hotspot[get(amappoi)].onclick));
				
				vr_change_plug_visibility(false);
				vr_change_plug2_visibility(false);
				<!--
				trace(get(xml.scene));
				trace(get(cur_point_id));           
				set(hotspot[get(amappoi)].style,"vr_map_spot_a");           
				trace(get(hotspot[get(amappoi)].style));-->
			,
			<!--
				loadscene(get(scene_for_return),null, MERGE, BLEND(1));
			-->
				txtadd(xml_retscene_path,'%CURRENTXML%/hotspots/',get(cur_point_id),'.xml');
			<!--    
				trace(get(xml_retscene_path));
			-->
				loadpanoscene(get(xml_retscene_path), get(scene_for_return) ,null, MERGE, BLEND(1));
				
				set(scene_for_return,"");
				set(hotspot[vr_menu_menu].state,"closed");
				vr_change_plug_visibility(true);
				vr_change_plug2_visibility(true);
	<!--
				txtadd(amappoi,'vrm_',get(cur_point_id));
				trace(get(amappoi));
				set(hotspot[get(amappoi)].style,"vr_map_spot");         
				trace(get(hotspot[get(amappoi)].style));-->
				
			);
				
		</action>   
		
		<action name="vr_close_menu">
			set(scene_for_return,"");
			set(hotspot[vr_menu_menu].state,"closed");  
			vr_change_plug_visibility(true);
			vr_change_plug2_visibility(true);
			
			//trace('~~ VR CLOSE MENU ~~'); 			
		</action>
		
		<action name="vr_menu_setvisibility">
			set(hotspot[vr_menu_bg].visible, %1);
			set(hotspot[vr_menu_play].visible, %1);
			set(hotspot[vr_menu_menu].visible, %1);             
			set(hotspot[vr_menu_vol].visible, %1);      
			set(hotspot[vr_menu_vol_up].visible, %1);
			set(hotspot[vr_menu_vol_down].visible, %1);     
			set(hotspot[vr_menu_bg].width, 600);
		
			<!--
			set(style[hs_poi_nos].visible, get(hs_poi_vis));
			trace('set visibility');
			trace(style[hs_poi_nos].visible);
			trace(get(hs_poi_vis));
			if(scene.count GT 1,
				set(hotspot[vr_menu_bg].width, 600);
				set(hotspot[vr_menu_play].visible, %1);
				set(hotspot[vr_menu_vol_up].visible, %1);
				set(hotspot[vr_menu_vol_down].visible, %1);
			  ,
				set(hotspot[vr_menu_bg].width, 320);
				set(hotspot[vr_menu_play].visible, false);
				set(hotspot[vr_menu_vol_up].visible, false);
				set(hotspot[vr_menu_vol_down].visible, false);
			  );
			if(hotspot[vr_menu_bg].state == "nosound",
				set(hotspot[vr_menu_play].visible, false);
			); 
			-->
			vr_change_plug_visibility(%1);
			vr_change_plug2_visibility(%1);
			if(webvr.isenabled,
				set(hide_plug,get(data['hide_plug'].content));
				if(hide_plug == yes,
						vr_change_plug_visibility(false);
					,
						vr_change_plug_visibility(true);
				);            
				
				set(hide_plug2,get(data['hide_plug2'].content));
				if(hide_plug2 == yes,
						vr_change_plug2_visibility(false);
					,
						vr_change_plug2_visibility(true);
				);   
				
				
			);
			<!--
			set(hotspot[vr_ceiling_plug].visible, %1);
			-->
			
			vr_toggle_play_ctr_visibility();
			
			calc(hs_poi_vis,!%1);
			vr_set_poi_visibility(get(hs_poi_vis));
	<!--
			trace('change poi visibility when entering webvr or exit, cur_point_id=');
			trace(get(cur_point_id));
			js(setVisibilityOfPoi(get(cur_point_id),get(hs_poi_vis)));-->
			
		</action>

		<action name="vr_set_poi_visibility">
	<!--        trace('vr_set_poi_visibility');-->
			for(set(i,0), i LT hotspot.count, inc(i),
	<!--            trace(get(i));-->
			//	trace(get(hotspot[get(i)].style));
				if(hotspot[get(i)].style == 'hs_poi' OR hotspot[get(i)].style == 'hs_poi_3d' OR hotspot[get(i)].style == 'hs_poi_war' OR hotspot[get(i)].style == 'get(main_settings.poi_style)', 
					set(hotspot[get(i)].visible, %1);
	<!--                trace('hs_poi visible');
					trace(get(hotspot[get(i)].name));
					trace(get(hotspot[get(i)].visible));
					-->
				,
					if(hotspot[get(i)].style == 'hs_poi_snd' || hotspot[get(i)].style == 'hs_poi_3d_snd' || hotspot[get(i)].style == 'hs_poi_war_snd' , 
	<!--                        
						trace('hs_poi_snd visible');            
						trace(get(hotspot[get(i)].name));
	-->             
						txtadd(jsliteral,'new String("',get(hotspot[get(i)].sndlangs),'").search("',get(lang),'");');                   
	<!--                    
						trace(get(jsliteral));
	-->
						jsget(sndlang,get(jsliteral));
	<!--                    
						trace('sndlang=');
						trace(get(sndlang));
	-->                 
						if(sndlang LT 0,
							set(hotspot[get(i)].visible, %1);
						);
						
					);          
				);          
			);
			
		</action>
		
		<action name="vr_set_room_sound_state">
			set(hotspot[vr_menu_bg].state, %1);
			vr_toggle_play_ctr_visibility();
		</action>
		
		<action name="vr_toggle_play_ctr_visibility">
			if(hotspot[vr_menu_bg].state == "nosound",
				set(hotspot[vr_menu_play].visible, false);
			,
				if(hotspot[vr_menu_bg].visible==true,
					set(hotspot[vr_menu_play].visible, true);
				);
			);  
		</action>
		
		<action name="vr_toggle_room_sound">
			js(toggleRoomSoundVRMode());
			<!--
			if(hotspot[vr_menu_play].state == "off",
				vr_playing_room_sound();
			,   
				vr_fihish_room_sound();
			);  
			-->     
		</action>
		
		<action name="vr_fihish_room_sound">
			set(hotspot[vr_menu_play].crop, "0|643|64|64");
			set(hotspot[vr_menu_play].state, "off");        
		</action>

		<action name="vr_playing_room_sound">
			set(hotspot[vr_menu_play].crop, "64|643|64|64");
			set(hotspot[vr_menu_play].state, "on");
		</action>   
		
	<!--
		<action name="vr_menu_loadhome">
			set(basedir, '');
			loadpano(get(startupxml), null, NOPREVIEW|MERGE|KEEPVIEW|KEEPMOVING, BLEND(1));
			set(webvr.worldscale,1.0);
			vr_menu_setvisibility(false);
		</action>

		<action name="vr_menu_setvisibility">
			set(hotspot[vr_menu_bg].visible,   %1);
			set(hotspot[vr_menu_home].visible, %1);
			if(scene.count GT 1,
				set(hotspot[vr_menu_bg].width, 600);
				set(hotspot[vr_menu_l].visible, %1);
				set(hotspot[vr_menu_r].visible, %1);
			  ,
				set(hotspot[vr_menu_bg].width, 320);
				set(hotspot[vr_menu_l].visible, false);
				set(hotspot[vr_menu_r].visible, false);
			  );
		</action>
	-->
		<events name="vr_menu_events" keep="true" onviewchange="vr_menu_following();"  />

		<!-- new krpano 1.19 feature: Javascript actions (can be faster than xml actions, HTML5 only) -->
		<action name="vr_menu_following" type="Javascript" devices="html5"><![CDATA[

			var hs1 = krpano.get("hotspot[vr_menu_bg]");
			var hs2 = krpano.get("hotspot[vr_menu_vol]");
			var hs3 = krpano.get("hotspot[vr_menu_play]");
			var hs4 = krpano.get("hotspot[vr_menu_vol_up]");
			var hs5 = krpano.get("hotspot[vr_menu_vol_down]");
			var hs6 = krpano.get("hotspot[vr_menu_menu]");

			if(!hs1.hovering && !hs2.hovering && !hs3.hovering && !hs4.hovering && !hs5.hovering && !hs6.hovering)
			{
				var f = 0.01;   // follow speed factor

				var h = krpano.view.hlookat;
				var v = krpano.view.vlookat;
				var hsh = hs1.ath;
				var hsv = hs1.atv;

				// map to -180 to +180
				h   = (h  -(h|0))   + (((h|0)  +360180)%360) - 180.0;
				hsh = (hsh-(hsh|0)) + (((hsh|0)+360180)%360) - 180.0;

				// get the shortest horizontal distance
				dh = h - hsh;
				dh += (dh>180) ? -360 : (dh<-180) ? 360 : 0

				// follow slowing horizontally
				hsh += dh*f;

				// fade out when farther away
				var a = Math.abs(v - hs1.atv) / 90.0;
				a = 0.5 * Math.max(1.0 - 2.0*Math.sqrt(a), 0);

				// move up the more looking down
				v = v + 55.0 - v*1.5;
				hsv = hsv*(1-f) + v*f;

				// set everything
				hs2.alpha = hs1.alpha = a;
				if(!hs3.hovering) hs3.alpha = a;
				if(!hs4.hovering) hs4.alpha = a;
				if(!hs5.hovering) hs5.alpha = a;
				if(!hs6.hovering) hs6.alpha = a;
				hs6.ath = hs5.ath = hs4.ath = hs3.ath = hs2.ath = hs1.ath = hsh;
				hs6.atv = hs5.atv = hs4.atv = hs3.atv = hs2.atv = hs1.atv = hsv;
			}

		]]></action>

		<!-- a simpler non-VR fallback version for Flash -->
		<action name="vr_menu_following" devices="flash">
			copy(h,view.hlookat);
			copy(v,view.vlookat);
			mul(dv,v,1.5);
			add(v,55);
			sub(v,dv);
			getlooktodistance(a,h,v);
			div(a,90);
			sub(a,0.5,a);
			Math.min(a,0.5);
			copy(hs,hotspot[vr_menu_bg]);
			copy(hs.ath,h);
			copy(hs.atv,v);
			copy(hs.alpha,a);
			copy(hs,hotspot[vr_menu_vol]);
			copy(hs.ath,h);
			copy(hs.atv,v);
			copy(hs.alpha,a);
			copy(hs,hotspot[vr_menu_play]);
			copy(hs.ath,h);
			copy(hs.atv,v);
			copy(hs.alpha,a);
			copy(hs,hotspot[vr_menu_vol_up]);
			copy(hs.ath,h);
			copy(hs.atv,v);
			copy(hs.alpha,a);
			copy(hs,hotspot[vr_menu_vol_down]);
			copy(hs.ath,h);
			copy(hs.atv,v);
			copy(hs.alpha,a);       
			copy(hs,hotspot[vr_menu_menu]);
			copy(hs.ath,h);
			copy(hs.atv,v);
			copy(hs.alpha,a);
		</action>

		
		<!-- panel/thumb styles -->
		<style name="panel" distorted="true" enabled="false" handcursor="false" zorder="1" url="black.png" width="350" height="300" alpha="0.5" depth="700" ty="75"/>
		<style name="thumb" distorted="true" enabled="false" handcursor="false" capture="false" alpha="1.0" depth="700" ty="75"/>
			
		<!-- menu scene at navigation xml -->
			
		<style name="vr_map_spot_a" distorted="true" enabled="true" capture="false" alpha="1.0" depth="700" ty="75" zorder="5" url="poi_map.png" align="lefttop" edge="lefttop" crop="0|0|18|18" onovercrop="0|0|18|18" />
		<style name="vr_map_spot" distorted="true" enabled="true" capture="false" alpha="1.0" depth="700" ty="75" zorder="4" url="poi_map.png" align="lefttop" edge="lefttop" crop="0|18|18|18" onovercrop="0|0|18|18"/>            

		
		<action name="pano_vr_show_nav">
		<!--
			set(start_ty, 10000);
			set(start_tt, 3.0);
			if(vr_start_done === true,
				set(start_ty, 75);
				set(start_tt, 0.5);
			  ,
				set(vr_start_done, true);
			  );
			callwith(hotspot[p1],        copy(ty,start_ty); tween(alpha|ty, 0.5|75, get(start_tt), easeOutQuad|easeOutQuint); );
			callwith(hotspot[p1_thumb2], copy(ty,start_ty); tween(alpha|ty, 1.0|75, get(start_tt), easeOutQuad|easeOutQuint, set(enabled,true) ); );
			callwith(hotspot[vrm_point9_6], copy(ty,start_ty); tween(alpha|ty, 1.0|75, get(start_tt), easeOutQuad|easeOutQuint, set(enabled,true) ); );
			callwith(hotspot[vrm_point9_7], copy(ty,start_ty); tween(alpha|ty, 1.0|75, get(start_tt), easeOutQuad|easeOutQuint, set(enabled,true) ); );
			callwith(hotspot[vrm_point9_5], copy(ty,start_ty); tween(alpha|ty, 1.0|75, get(start_tt), easeOutQuad|easeOutQuint, set(enabled,true) ); );

			callwith(hotspot[p2],        copy(ty,start_ty); tween(alpha|ty, 0.5|75, get(start_tt), easeOutQuad|easeOutQuint); );
			callwith(hotspot[p2_thumb2], copy(ty,start_ty); tween(alpha|ty, 1.0|75, get(start_tt), easeOutQuad|easeOutQuint, set(enabled,true) ); );
			
			trace('open navigation');
		-->
			
		</action>
</krpano>