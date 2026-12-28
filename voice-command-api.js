var voiceCommandApi = function VoiceCommandAPI(){
	
	let vcapi_available = false;
	
	let vc_mode = "";
	
	const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
	
	if (this.isNotNullOrEmpty(SpeechRecognition)) {
		
		vcapi_available = true;
	}
	
	VoiceCommandAPI.recognizing = false;
	
	VoiceCommandAPI.init = async function(){
	
		if (this.available()) {

			if(voice_command_api_langs){
				
				vcapi_available = true;
				
				initListeners();
				
				await this.initVCMode();
				
				var final_transcript = '';
				
				var ignore_onend;
				
				var start_timestamp;
				
				var recognition = new SpeechRecognition();

				recognition.continuous = true;
				
				recognition.interimResults = false;
				
				recognition.processLocally = true;
				
				recognition.lang = voice_command_api_langs[48][1][0];  //tr-TR dialect
			
				recognition.notification = "";
				
				const grammar_extensions = [
				
					{
						"priority": 1.0,
						"token_def": 	[
											'first', 'firs', 'fir', 'först', 'förs', 'för', 'pirs', 'pirst', 
											'pörst', 'pörs', 'pör', 'perst', 'pert', 'pers', 'per', 'pört', 'pörd', 'pörsd',
											'perd', 'persd', 'perz', 'perzt', 'firzt', 'firz', 'förzt', 'förz', 'förzd', 'forst',
											'fors', 'forst', 'for', 'fort', 'ford', 'forzd', 'forz', 'forzd', 'forzt'
										]
					},
					
					{
						"priority": 1.0,
						"token_def": 	[
											'second', 'secon', 'seco', 'sekınd', 'sekın', 'sekı', 'sekant', 'sekan', 
											'seka', 'sek', 'sekınt', 'sekend', 'seken', 'sekent', 'seke', 'sek', 'secın', 'secınd', 'secınt',
											'secı', 'sec'
										]
					},
					
					{
						"priority": 1.0,
						"token_def": 	[
											'next', 'nex', 'nekst', 'neks', 'nek', 'nekxs', 'nekx', 'nekxst', 
											'nekxt', 'negs', 'negst', 'negx', 'negxs', 'negxt', 'neg', 'negsd', 'negxsd', 'negxd', 'negd', 'negt'
										]
					},
					
					{
						"priority": 1.0,
						"token_def": 	[
											'time', 'taym', 'tayn', 'tayım', 'tayim', 'taim', 'tain'
										]
					},
					
					{
						"priority": 1.0,
						"token_def": 	[
											'bek', 'back', 'bak', 'beck', 'bec', 'beg', 'bag', 'mac', 'backpack', 'pack', 'backback', 
											'backler', 'badback', 'pek', 'peg', 'pac', 'pak', 'pec', 'peck', 'mec', 'mack', 'meck', 'mek',
											'meg', 'mag'
										]
					},
					
					{
						"priority": 1.0,
						"token_def": 	[
											'clear', 'clare', 'clayer'
										]
					},
								
					{	
						"priority": 0.8,
						"token_def": ['yumuşak g', 'ğ', 'ge']
					}
				];
			
				importGrammarExtensions();
				
				voiceCommandApiCommands(grammar_extensions);
				
				recognition.onstart = function() {

					VoiceCommandAPI.recognizing = true;

					start_timestamp = event.timeStamp;
					
					VoiceCommandAPI.renderStatus();
				};

				recognition.onerror = function(event) {
					
					//console.log("onerror");
					
					VoiceCommandAPI.recognizing = false;
					
					if (event.error == 'no-speech') {

						ignore_onend = true;
						
						setNotification("Ses algılanamadı! Cihazınızda mikrofon ayarlarını kontrol edin.");
					}

					if (event.error == 'audio-capture') {

						ignore_onend = true;
						
						setNotification("Mikrofon bulunamadı! Cihazınızda mikrofon ayarlarını kontrol edin.");
					}

					if (event.error == 'not-allowed') {

						ignore_onend = true;
						
						if (event.timeStamp - start_timestamp < 100) {
						  
							setNotification("Mikrofon kullanımı engellendi! Tarayıcı ayarlarını kontrol edin.");

						} else {
						  
							setNotification("Mikrofon kullanımına izin verin! Tarayıcı ayarlarını kontrol edin.");
						}
					}
					
					VoiceCommandAPI.renderStatus();
					
					console.error(event);
				};

				recognition.onend = function() {
					
					//console.log("onend");
					
					VoiceCommandAPI.recognizing = false;

					VoiceCommandAPI.renderStatus();
					
					if (ignore_onend) {

						return;
					}

					if (!final_transcript) {

						return;
					}
				};

				recognition.onresult = function(event) {
					
					//console.log("onresult");

					var interim_transcript = '';

					if (typeof(event.results) == 'undefined') {

						setNotification("Komut anlaşılamadı!");			
						
						VoiceCommandAPI.stopRecognition();

						return;
					}
					
					//console.log(event.results);
					
					/*for (var i = event.resultIndex; i < event.results.length; ++i) {

						if (event.results[i].isFinal) {
						  
							final_transcript += event.results[i][0].transcript;

						} else {
						  
							interim_transcript += event.results[i][0].transcript;
						}
					}*/
					
					//console.log(event.results);
					if (event.results && event.results.length > 0) {
						  
						if(event.results[event.resultIndex].isFinal){
							
							final_transcript = event.results[event.resultIndex][0].transcript;
							
							final_transcript = decapitalize(final_transcript);
					
							final_transcript = trimLineChars(final_transcript);
							
						} /*else {
						  
							interim_transcript = event.results[event.results.length - 1][0].transcript;
							
							interim_transcript = decapitalize(interim_transcript);
					
							interim_transcript = trimLineChars(interim_transcript);
						}*/
						
						else{
							
							final_transcript = null;
						}
					}

					//const transcript = final_transcript || interim_transcript;
					const transcript = final_transcript;
					
					if (transcript) {

						//console.log(transcript);
						
						voiceCommandApiCommands.executeCommand(transcript);
					}
				};
				
				VoiceCommandAPI.startRecognition = function () {
			
					if (this.recognizing) {
						
						this.stopRecognition();
					}
						
					this.recognizing = true;
					
					final_transcript = '';
					
					ignore_onend = false;
					
					SpeechRecognition.available({
						
						langs: ["tr-TR"],
						
						processLocally: true,
						
						quality: "conversation"
						
					  }).then((result) => {
						  
							if (result === "unavailable") {
								
							  recognition.processLocally = false;
							  
							  recognition.start();
							  
							} else if (result === "available") {
								
							  recognition.start();
							  
							} else {
								
							  SpeechRecognition.install({
								  
								langs: ["tr-TR"],
								
								processLocally: true,
								
								quality: "conversation"
								
							  }).then((result) => {
								  
								  if(result){
									  
									  recognition.start();
								  }
							  });
					  }});
				}
				
				VoiceCommandAPI.stopRecognition = function(){
					
					this.recognizing = false;
					
					recognition.stop();
				}
				
				/** priority:  <0.0 - 1.0> higher priority towards 1.0 */
				function addGrammar(grammar_token_def, priority, recognitionList){
					
					let grammar;
					
					switch(recognition.lang){
						
						case voice_command_api_langs[48][1][0] : 
								grammar = '#JSGF V1.0; grammar harfler; public <harf> = ' + grammar_token_def.join(' | ') + ' ;';
								break;
								
						default: break;		
					}
					
					if(grammar){
						
						recognitionList.addFromString(grammar, priority);
					}
					
				}
				
				function importGrammarExtensions(){
						
					const speechRecognitionList = new SpeechGrammarList();
					
					for(const extension of grammar_extensions){
						
						addGrammar(extension.token_def, extension.priority, speechRecognitionList);
					}
					
					recognition.grammars = speechRecognitionList;
				}
				
				VoiceCommandAPI.renderStatus = async function (){
					
					if(hasNotification()){
						
						showNotification();
					}
					
					let voiceCommandStatusIcon = document.getElementById("voiceCommandStatus");
					
					voiceCommandStatusIcon.classList.remove("disabled");
					
					voiceCommandStatusIcon.classList.remove("active");
					
					voiceCommandStatusIcon.classList.remove("automode");
					
					if(this.isNullOrEmpty(SpeechRecognition)){
						console.log("asd")
						console.log(SpeechRecognition);
						voiceCommandStatusIcon.classList.add("disabled");
					}
					
					if(this.recognizing){
						
						voiceCommandStatusIcon.classList.add("active");
					}
					
					const currentVCMode = await this.getVCMode();
					
					if(currentVCMode == "automode"){
						
						voiceCommandStatusIcon.classList.add("automode");
					}
				}
				
				function setNotification(message = ""){
					
					if(recognition && recognition.notification != undefined){
						
						recognition.notification = message;
					}
				}
				
				function getNotification(){
					
					return recognition ? recognition.notification : undefined;
				}
				
				function hasNotification(){
					
					return VoiceCommandAPI.isNotNullOrEmpty(getNotification());
				}
				
				function showNotification(duration = 20000){
					
					if(hasNotification()){
						
						const message = getNotification();
						
						let notificationArea = document.getElementById("toast");
						
						if(notificationArea){
							
							notificationArea.textContent = message;
							
							notificationArea.hidden = false;
							
							notificationArea.classList.add("show");
							
							clearTimeout(showNotification.timer);
							
							showNotification.timer = setTimeout( () => {
								
								notificationArea.classList.remove("show");
								
								setTimeout( () => {
									
									notificationArea.hidden = true;
									
									setNotification();
									
									}, 200);
								
							}, duration);
						}
					}
				}
				
				/* 	This function should be added to a Google Apps Script (.gs script) and called from there
					since the "PropertiesService" is available in the context of a Google Apps Script
				*/
				function setAppsScriptPropertiesServiceData(storageKey, storageData){

					  try{
						  
						const userProperties = PropertiesService.getUserProperties();
						
						userProperties.setProperty(storageKey, storageData);
						
						return { status : 200, error : null}; 
						
					  }
					  catch(e){
						  
						return e.message; 
					  }
				  
					return "Error while using Google Apps Script Property Service!"; 
				}

				/* 	This function should be added to a Google Apps Script (.gs script) and called from there
					since the "PropertiesService" is available in the context of a Google Apps Script
				*/
				function getAppsScriptPropertiesServiceData(storageKey){
					
					  try{
						
						const userProperties = PropertiesService.getUserProperties();
						
						const storageValue = userProperties.getProperty(storageKey);
						
						return storageValue; 
					  }
					  catch(e){
						  
						  return e.message; 
					  }
					  
					return "Error while using Google Apps Script Property Service!";
				}
				
				function decapitalize(str, locale = "tr"){

					return str.toLocaleLowerCase(locale);
				}

				function trimLineChars(str) {

					return str.replace(/\n/gi, '');
				}
				
				function initListeners(){
					
					const voiceCommandStatusBtn = document.getElementById("voiceCommandStatusBtn");
					
					voiceCommandStatusBtn.addEventListener('pointerdown', function(e){
						
						voiceCommandStatusBtn.previousInteractionTime = e.timeStamp;
						
						setTimeout(async () => {
							
							let elapsedTimeSinceLastInteraction = voiceCommandStatusBtn.previousInteractionTime - e.timeStamp;
						
							elapsedTimeSinceLastInteraction = elapsedTimeSinceLastInteraction > 0 ? elapsedTimeSinceLastInteraction : 250;
							
							if(elapsedTimeSinceLastInteraction >= 200){
								
								await VoiceCommandAPI.manageVCStatus(true);
							}
							
							VoiceCommandAPI.renderStatus();
						
						}, 250);
					});
					
					voiceCommandStatusBtn.addEventListener('pointerup', async function(e){
						
						voiceCommandStatusBtn.previousInteractionTime = voiceCommandStatusBtn.previousInteractionTime || e.timeStamp;
						
						const elapsedTimeSinceLastInteraction = e.timeStamp - voiceCommandStatusBtn.previousInteractionTime;
						
						if(elapsedTimeSinceLastInteraction < 200){
							
							voiceCommandStatusBtn.previousInteractionTime = e.timeStamp;
							
							const currentVCMode = await VoiceCommandAPI.getVCMode();
							
							switch(currentVCMode){
								
								case "manual" : await VoiceCommandAPI.setVCMode("automode"); break;
								case "automode" : await VoiceCommandAPI.setVCMode("manual"); break;
							}
						}
						else{
							
							voiceCommandStatusBtn.previousInteractionTime = e.timeStamp;
						}
						
						VoiceCommandAPI.renderStatus();
					});
				}
				
				this.renderStatus();
			}
			else{
				
				vcapi_available = false;
				
				console.error("[error]:[voice command api]: voice-command-api-langs.js not found!");
			}
		}
	}
	
	VoiceCommandAPI.manageVCStatus = async function (force = false){
		
		if(!VoiceCommandAPI.available()){
			
			return;
		}
		
		if(force){
			
			if(!this.recognizing){

				this.startRecognition();
			}
			else{
				this.stopRecognition();
			}
		}
		else{
			
			const currentVCMode = await this.getVCMode();
			
			switch(currentVCMode){
								
				case "manual" 	: 	break;
				
				case "automode" : 	if(!this.recognizing){

										this.startRecognition();
									}
									
									break;
			}
		}
		
		this.renderStatus();
	};
	
	VoiceCommandAPI.initVCMode = async function (){
		
		if(!VoiceCommandAPI.available()){
			
			return;
		}
		
		vc_mode = await this.getVCMode();
		
		if(this.isNullOrEmpty(vc_mode)){
			
			vc_mode = "manual";
			
			await this.setVCMode(vc_mode);
		}
	};
				
	VoiceCommandAPI.setVCMode = async function (mode){
		
		if(!VoiceCommandAPI.available()){
			
			return;
		}
		
		switch(mode){
			
			case "manual" 	: 
			case "automode" : 
								vc_mode = mode;
								await this.setStorageManagerData("vc_mode", vc_mode);
								
							
		}
	};
	
	VoiceCommandAPI.getVCMode = async function (){
		
		if(!VoiceCommandAPI.available()){
			
			return undefined;
		}
		
		vc_mode = this.isNotNullOrEmpty(vc_mode) ? vc_mode : await this.getStorageManagerData("vc_mode");
		
		return vc_mode;
	};
	
	VoiceCommandAPI.setStorageManagerData = async function (storageKey, storageData){
		
		if(!VoiceCommandAPI.available()){
			
			return undefined;
		}
		
		var result = null;
		
		const isGoogleAppsScript = typeof google !== 'undefined' && google.script && google.script.run;

		if(isGoogleAppsScript){
			
			result = await this.setClientSideAppsScriptPropertiesServiceData(storageKey, storageData);
		}
		/*else{
			
			result = await setExtensionPersistentStorageManagerData(storageKey, storageData)
		}*/
		
		return result;
	};
	
	VoiceCommandAPI.setClientSideAppsScriptPropertiesServiceData = function (storageKey, storageData){
	
		if(!VoiceCommandAPI.available()){
			
			return undefined;
		}
		
		return new Promise((resolve, reject) => {
			google.script
						.run
						.withFailureHandler((error)=>{
							
							//console.log(error.message)
							
							return reject(error.message); 
						
						})
						.withSuccessHandler(resolve)
						.setAppsScriptPropertiesServiceData(storageKey, storageData)
		  });
	};
	
	VoiceCommandAPI.getStorageManagerData = async function (storageKey){
		
		if(!VoiceCommandAPI.available()){
			
			return undefined;
		}
		
		var result = null;
		
		const isGoogleAppsScript = typeof google !== 'undefined' && google.script && google.script.run;

		if(isGoogleAppsScript){
			
			result = await this.getClientSideAppsScriptPropertiesServiceData(storageKey);
		}
		/*else{
				
			result = await getExtensionPersistentStorageManagerData(storageKey);
		}*/
		
		return result;
	};
	
	VoiceCommandAPI.getClientSideAppsScriptPropertiesServiceData = function (storageKey){
		
		if(!VoiceCommandAPI.available()){
			
			return undefined;
		}
		
		return new Promise((resolve, reject) => {
			
			google.script
						.run
						.withFailureHandler((error)=>{

								return reject(error.message);
						})
						.withSuccessHandler(resolve)
						.getAppsScriptPropertiesServiceData(storageKey)
		  });
	};
		
	VoiceCommandAPI.isNotNullOrEmpty = function (value) {
		
		if(!VoiceCommandAPI.available()){
			
			return undefined;
		}
		
		return value !== undefined && value !== null
				&& ( value.length == undefined
						 || ( value.length > 0
								&& typeof value != "function" 
							)
					);
	};
	
	VoiceCommandAPI.isNullOrEmpty = function (value) {
		
		if(!VoiceCommandAPI.available()){
			
			return undefined;
		}
		
		return value == undefined || value == null 
				|| (
					value.length != undefined && value.length == 0
					&& typeof value != "function" 
					);
	}
	
	VoiceCommandAPI.available = function(){
		
		return vcapi_available;
	};
};

voiceCommandApi();