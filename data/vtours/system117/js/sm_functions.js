        // function playSceneSound(sound_url,sound_id) {
            // if(window.self.scene_sound_id != "") {
                // soundManager.stop(window.self.scene_sound_id);
                // // var now_playing = soundManager.getSoundById(scene_sound_id);
                // // if(now_playing!=null) {
                    // // now_playing.
                // // }
                // //soundManager.stopAll();
            // }
            // //console.log(window.self.scene_sound.url);
            // var scene_sound = soundManager.getSoundById(sound_id);
            // window.self.scene_sound_id = sound_id;
            // if(scene_sound!=null) {
                // scene_sound.play();
            // } else {
                // scene_sound = soundManager.createSound({
                  // id: 'scene_sound',
                  // url: sound_url,
                  // onfinish: function() {
            // //       console.log('sound is finished');
                    // //alert('The sound '+this.id+' finished playing.');
                    // var krpano = document.getElementById("krpanoSWFObject");
                    // //viewer.call("lookattheitem('"+pano_id+"',"+v_ath+","+v_atv+","+v_fov+");");  
                    // krpano.call("finishSceneSound();");                  
                  // }
                // });

                // // load the sound ahead of time
                // scene_sound.load({
                  // // and start playing it at onload
                  // onload: function() {
                    // this.play();
                  // }
                // });  
            // }
        // }
        
        // function stopSceneSound() {
            // if(window.self.scene_sound_id != "") {
                // soundManager.stop(window.self.scene_sound_id);               
            // } else {
                // soundManager.stopAll();
            // }
        // }
        
        
        function playStartSoundWhenVR(lang) {
            soundManager.stopAll(); 
            
            var sound_id = window.self.sound_id+'_'+lang;
            var ln_key = pagelangs.indexOf(lang);
            
            var sound_url = stsnds[ln_key];
            // console.log('sound_id = '+sound_id);
            // console.log('sound_url = '+sound_url);
            var scene_sound = soundManager.getSoundById(sound_id);           
             
            if(scene_sound!=null) {
                scene_sound.play();
            } else {
                scene_sound = soundManager.createSound({
                  id: 'scene_sound',
                  url: sound_url,
                  onfinish: function() {
            //      console.log('sound is finished');
                    //alert('The sound '+this.id+' finished playing.');
                    var krpano = document.getElementById("krpanoSWFObject");
                    //viewer.call("lookattheitem('"+pano_id+"',"+v_ath+","+v_atv+","+v_fov+");");  
                    krpano.call("finishSceneSound();");                 
                  }
                });

                // load the sound ahead of time
                scene_sound.load({
                  // and start playing it at onload
                  onload: function() {
                    this.play();
                  }
                }); 
            }
                         
        }
        
        function addRoomTrack(sound_url,sound_id,sound_name){
            //pano_pllst
            // console.log('length = ');
            // console.log($('#pano_pllst li[id=snd-'+sound_id+']').length);
            //console.log('id = '+sound_id);
            // console.log($('#pano_pllst li[id=snd-'+sound_id+']'));
            var playing_now = window.sm2BarPlayers[0].actions.isPlaying() && (!window.sm2BarPlayers[0].actions.isPaused());
            // console.log('paused? ');
            // console.log(window.sm2BarPlayers[0].actions.isPaused());
            // console.log('playing? ');
            // console.log(window.sm2BarPlayers[0].actions.isPlaying());
            
            if ($('#pano_pllst li[id=snd-'+sound_id+']').length > 0) {
                //этот трек в данный момент уже в плеере
                //console.log('already at player');
            } else {
                // console.log('new track');
                soundManager.stopAll(); 
                $('#pano_pllst li').remove(); //clear all
                $('#pano_pllst').append('<li id="snd-'+sound_id+'"><a href="'+sound_url+'">'+sound_name+'</a></li>');           
                window.sm2BarPlayers[0].actions.updateElement(0);
                //console.log(playing_now);
                if(playing_now) {
                    window.sm2BarPlayers[0].actions.same();
                }
            }
//          window.self.sm2BarPlayers
            // window.self.sm2BarPlayers.initDOM();
            // window.self.sm2BarPlayers.refreshDOM();
            // console.log(window.sm2BarPlayers[0]);
            // console.log(window.sm2BarPlayers[0].playlistController.getURL());
            
            //same
            //console.log(window.sm2BarPlayers[0].soundObject);
        }
        
        function setPauseRoomTrack() {
            //console.log('set pause room track');
            var playing_now = window.sm2BarPlayers[0].actions.isPlaying() && (!window.sm2BarPlayers[0].actions.isPaused());
            if(window.self.pauseRoomTrack) {
                //nothing
            } else {
                if(playing_now) {           
                    window.self.pauseRoomTrack = true;      
                    window.sm2BarPlayers[0].actions.pause();                
                } else {
                    window.self.pauseRoomTrack = false;         
                }
            }
        }
        
        function toggleRoomSoundVRMode() {
            var playing_now = window.sm2BarPlayers[0].actions.isPlaying() && (!window.sm2BarPlayers[0].actions.isPaused());
            var krpano = document.getElementById("krpanoSWFObject");
            if(playing_now) {           
                window.sm2BarPlayers[0].actions.pause();                
                krpano.call("vr_fihish_room_sound();");                 
            } else {
                var sms_obj = soundManager.getSoundById(window.self.lastPlayedTrackID);
                if(sms_obj!=null) {
                    if((sms_obj.playState==1) && (!sms_obj.paused)) {
                    //еще играет? стопим
                        sms_obj.stop();
                        krpano.call("vr_finish_poi_sound('"+window.self.lastPlayedTrackPOI+"');");                  
                        window.self.lastPlayedTrackID = "";
                        window.self.lastPlayedTrackPOI = "";
                    }
                }                       
                if(window.sm2BarPlayers[0].actions.isPaused()) {
                    window.sm2BarPlayers[0].actions.resume();
                    krpano.call("vr_playing_room_sound();");                
                } else {
                    if ($('#pano_pllst li').length > 0) {
                        window.sm2BarPlayers[0].actions.play();
                        krpano.call("vr_playing_room_sound();");                
                    } else {
                    
                    }
                }
            }           
        }

        function finishRoomSoundVRMode() {
            var krpano = document.getElementById("krpanoSWFObject");
            //viewer.call("lookattheitem('"+pano_id+"',"+v_ath+","+v_atv+","+v_fov+");");  
            krpano.call("vr_fihish_room_sound();");                 
        
        }
        
        function playingRoomSoundVRMode() { ////???
            var krpano = document.getElementById("krpanoSWFObject");
            //viewer.call("lookattheitem('"+pano_id+"',"+v_ath+","+v_atv+","+v_fov+");");  
            krpano.call("vr_playing_room_sound();");                        
        }       
        
        function setVolumeSoundVR(step) {
            //console.log('setting volume '+step);
            var playing_now = window.sm2BarPlayers[0].actions.isPlaying() && (!window.sm2BarPlayers[0].actions.isPaused());
            var item_playing_now = false;
            var sms_obj = soundManager.getSoundById(window.self.lastPlayedTrackID);
            if(sms_obj!=null) {             
                if((sms_obj.playState==1) && (!sms_obj.paused)) {
                    item_playing_now = true;
                } else {                
                }
            }

            // console.log('playing_now = '+playing_now);
            // console.log('item_playing_now = '+item_playing_now);
            
            var curvolume = 0; var newvolume = 0;
                        
            if(playing_now) {
                curvolume = window.sm2BarPlayers[0].actions.getVolume();
                newvolume = parseInt(curvolume) + parseInt(step);
                if(newvolume>100) {
                    newvolume = 100;
                } else {
                    if (newvolume < 0) {
                         newvolume = 0;
                    }
                }
                window.sm2BarPlayers[0].actions.setVolume(newvolume);                   
                //console.log('ROOM curvolume = '+curvolume+', newvolume = '+newvolume);
            }
                
            if(item_playing_now) {
                curvolume = sms_obj.volume;
                newvolume = parseInt(curvolume) + parseInt(step);
                if(newvolume>100) {
                    newvolume = 100;
                } else {
                    if (newvolume < 0) {
                         newvolume = 0;
                    }
                }
                sms_obj.setVolume(newvolume);
                //console.log('ITEM curvolume = '+curvolume+', newvolume = '+newvolume);
            }
            
            
            
        }
        
        function playPoiSound(snd_id,snd_url,snd_name,poi_id){
            //console.log('playing sound for '+snd_id+', '+snd_url+', '+snd_name);
            var sms_obj;
            var krpano = document.getElementById("krpanoSWFObject");
            //1 играет звук зала? - пауза
            var playing_now = window.sm2BarPlayers[0].actions.isPlaying() && (!window.sm2BarPlayers[0].actions.isPaused());
            if(playing_now) {           
//              window.self.pauseRoomTrack = true;      
                window.sm2BarPlayers[0].actions.pause();                
            } else {
    //          window.self.pauseRoomTrack = false;         
            }
            //2 новый id или тот же (звука)?
            if(snd_id == window.self.lastPlayedTrackID) { //тот же
                sms_obj = soundManager.getSoundById(snd_id);
                if(sms_obj!=null) {             
                    if((sms_obj.playState==1) && (!sms_obj.paused)) {
                    //еще играет? стопим
                        sms_obj.stop();
                        window.self.lastPlayedTrackID = "";
                        krpano.call("vr_finish_poi_sound('"+poi_id+"');");                  
                    } else {
                    //уже не играет? запустить снова
                        sms_obj.play();                                             
                    }
                } else { //не существует такой звук
                    //установить lastPlayedTrackID
                    window.self.lastPlayedTrackID = snd_id;
                    window.self.lastPlayedTrackPOI = poi_id;                
                    //создадим и проиграем (хотя как так могло получиться?)
                    if(snd_url!="") {                       
                        sms_obj = soundManager.createSound({
                          id: snd_id,
                          url: snd_url,
                          onfinish: function() {
                    //      console.log('sound is finished');
                            //alert('The sound '+this.id+' finished playing.');
                            var krpano = document.getElementById("krpanoSWFObject");
                            krpano.call("vr_finish_poi_sound('"+window.self.lastPlayedTrackPOI+"');");                  
                          }
                        });

                        // load the sound ahead of time
                        sms_obj.load({
                          // and start playing it at onload
                          onload: function() {
                            this.play();
                          }
                        }); 
                    } else {
                        krpano.call("vr_finish_poi_sound('"+poi_id+"');");                  
                        window.self.lastPlayedTrackID = "";
                        window.self.lastPlayedTrackPOI = "";                        
                    }
                }
            } else {                
                //2 играет вообще какой-то другой звук пои? стопим
                sms_obj = soundManager.getSoundById(window.self.lastPlayedTrackID);
                if(sms_obj!=null) {
                    if((sms_obj.playState==1) && (!sms_obj.paused)) {
                    //еще играет? стопим
                        sms_obj.stop();
                        krpano.call("vr_finish_poi_sound('"+window.self.lastPlayedTrackPOI+"');");                  
                        window.self.lastPlayedTrackID = "";
                        window.self.lastPlayedTrackPOI = "";
                    }
                }
                //3 есть уже такой звук в SM?
                sms_obj = soundManager.getSoundById(snd_id);
                //установить lastPlayedTrackID
                window.self.lastPlayedTrackID = snd_id;
                window.self.lastPlayedTrackPOI = poi_id;                
                if(sms_obj!=null) {
                    //3.1. да. проиграть
                    sms_obj.play(); 
                } else {
                    //3.2. нет, создать и проиграть
                    if(snd_url!="") {   
                        sms_obj = soundManager.createSound({
                          id: snd_id,
                          url: snd_url,
                          onfinish: function() {
                    //      console.log('sound is finished');
                            //alert('The sound '+this.id+' finished playing.');
                            var krpano = document.getElementById("krpanoSWFObject");
                            krpano.call("vr_finish_poi_sound('"+window.self.lastPlayedTrackPOI+"');"); 
                            window.self.lastPlayedTrackID = "";
                            window.self.lastPlayedTrackPOI = "";                        
                          }
                        });

                        // load the sound ahead of time
                        sms_obj.load({
                          // and start playing it at onload
                          onload: function() {
                            this.play();
                          }
                        }); 
                    } else {
                        krpano.call("vr_finish_poi_sound('"+poi_id+"');");                  
                        window.self.lastPlayedTrackID = "";
                        window.self.lastPlayedTrackPOI = "";                        
                    }
                }
                
            }
            if(window.self.lastPlayedTrackID!="") {
                sms_obj = soundManager.getSoundById(window.self.lastPlayedTrackID);
            }
        }
        
        //function setVisibilityOfPoi(point_id,hs_poi_vis) {
            // var krpano = document.getElementById("krpanoSWFObject");
            // console.log('point_id='+point_id+', hs_poi_vis='+hs_poi_vis);
            // if(hs_poi_vis==false) {
                // krpano.call("vr_set_poi_visibility_"+point_id+"(false,'"+window.self.ln+"');");                              
                // console.log('hs_poi_vis false - hide nosound spots');
            // } else {
                // krpano.call("vr_set_poi_visibility_"+point_id+"(true,'"+window.self.ln+"');");                           
                // console.log('hs_poi_vis true - show nosound spots');
            // }
        //}
        
        
        function clearPlayList() {
            soundManager.stopAll();
            $('#pano_pllst li').remove(); //clear all
            if(window.self.panelAudioState=="opened") {
                $("#pano_audio").slideUp(300);
                window.self.panelAudioState="closed";
            } else { //close any way, unrecognized state
                $("#pano_audio").css('display','none');
                window.self.panelAudioState="closed";
            }           
        }