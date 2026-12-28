if(voiceCommandApi && voiceCommandApi.available()){
	
	var voiceCommandApiCommands = function VoiceCommandAPICommands(grammar_extensions){
		
		const isNotNullOrEmpty = voiceCommandApi.isNotNullOrEmpty;
		
		const isNullOrEmpty = voiceCommandApi.isNullOrEmpty;
		
		const setStorageManagerData = voiceCommandApi.setStorageManagerData;
		
		const getStorageManagerData = voiceCommandApi.getStorageManagerData;
		
		const setVCMode = voiceCommandApi.setVCMode;
		
		const getVCMode = voiceCommandApi.getVCMode;
		
		const setClientSideAppsScriptPropertiesServiceData = voiceCommandApi.setClientSideAppsScriptPropertiesServiceData;
		
		const getClientSideAppsScriptPropertiesServiceData = voiceCommandApi.getClientSideAppsScriptPropertiesServiceData;
		
		const Stack = getNewStack;
		
		const commands = getVoiceCommands();
	
		const processTranscriptCommand = commands.find( cmd => cmd.name == "processTranscript");
	
		VoiceCommandAPICommands.executeCommand = async function(transcript){
			
			const commandsToExecute = [];
			
			let transcriptHolder = transcript;
			
			const transcriptTokens = transcript.toLocaleLowerCase("tr").split(/[\s]/gi);
			
			for(const token of transcriptTokens){
				
				const command = commands.find( cmd => cmd.token_def.find(def => def == token));
				
				if(command){
					
					commandsToExecute.push(command);
					
					transcriptHolder = transcriptHolder.replace(token, "");
				}
			}
			
			await processTranscriptCommand.execute(transcriptHolder);
			
			await delay();
			
			for(const command of commandsToExecute){
		
				await command.execute();
				
				await delay();
			}
		};
		
		function getVoiceCommands(){
			
			if(voiceCommandApi.available() && grammar_extensions && Array.isArray(grammar_extensions) && grammar_extensions.length > 2){
					
				const executables = getExecutables();
				
				return [
					{
						"name" 		: "pickVowel",
						
						"token_def" : grammar_extensions[0].token_def,
						
						"execute"	: executables["pickVowel"]
					},

					{
						"name" 		: "pickConsonant",
						
						"token_def" : grammar_extensions[1].token_def,
						
						"execute"	: executables["pickConsonant"]
					},

					{
						"name" 		: "nextGameProcess",
						
						"token_def" : grammar_extensions[2].token_def, 
						
						"execute"	: executables["nextGameProcess"]
					},

					{
						"name" 		: "addTime",
						
						"token_def" : grammar_extensions[3].token_def, 
						
						"execute"	: executables["addTime"]
					},

					{
						"name" 		: "undo",
						
						"token_def" : grammar_extensions[4].token_def, 
						
						"execute"	: executables["undo"]
					},

					{
						"name" 		: "clear",
						
						"token_def" : grammar_extensions[5].token_def, 
						
						"execute"	: executables["clear"]
					},

					{
						"name" 		: "processTranscript",
						
						"token_def" : [], 
						
						"execute"	: executables["processTranscript"]
					}
				];
			}
			else{
				
				return [];
			}
		}
		
		function getExecutables(){
			
			return {
			
				"pickVowel" : async () => { //spoken word for the command: "first"
					
					document.getElementById("pickVowel").click();
				},
				
				"pickConsonant" : async () => { //spoken word for the command: "second"
					
					document.getElementById("pickConsonant").click();
				},
				
				"nextGameProcess" : async () => {	//spoken word for the command: "next"
					
					const kelimeSetupSection = document.getElementById("kelimeSetup");
					const kelimePlaySection = document.getElementById("kelimePlay");
					const islemPlaySection = document.getElementById("islemPlay");
					
					const roundResultDialog = document.getElementById("roundResult");
					const winDialog = document.getElementById("winModal");
					
					
					if(visible(roundResultDialog)){
						
						document.getElementById("rrNext").click();
					}
					else if(visible(kelimeSetupSection)){
						
						document.getElementById("pickLucky").click();
					}
					else if(visible(kelimePlaySection)){
						
						document.getElementById("kelimeDone").click();
					}
					else if(visible(islemPlaySection)){
						
						document.getElementById("islemDone").click();
					}
					else if(visible(winDialog)){
						
						document.getElementById("winNew").click();
					}
				},
				
				"addTime" : async () => {	//spoken word for the command: "time"
					
					const roundResultDialog = document.getElementById("roundResult");
					const winDialog = document.getElementById("winModal");
					
					const addTimeBtn = document.getElementById("addTimeBtn");
					
					if(!visible(roundResultDialog) && !visible(winDialog)){
						
						if(visible(addTimeBtn)){
						
							addTimeBtn.click();
						}
					}
				},
				
				"undo" : async () => { //spoken word for the command: "back"
					
					const roundResultDialog = document.getElementById("roundResult");
					const winDialog = document.getElementById("winModal");
					
					const kelimePlaySection = document.getElementById("kelimePlay");
					const islemPlaySection = document.getElementById("islemPlay");
				
					if(!visible(roundResultDialog) && !visible(winDialog)){
						
						if(visible(kelimePlaySection)){
							
							document.getElementById("kelimeBackspace").click();
						}	
						else if(visible(islemPlaySection)){
						
							document.getElementById("islemUndo").click();
						}
					}
				},
				
				"clear" : async () => { //spoken word for the command: "clear"
					
					const roundResultDialog = document.getElementById("roundResult");
					const winDialog = document.getElementById("winModal");
					
					const kelimePlaySection = document.getElementById("kelimePlay");
					const islemPlaySection = document.getElementById("islemPlay");
				
					if(!visible(roundResultDialog) && !visible(winDialog)){
						
						if(visible(kelimePlaySection)){
							
							document.getElementById("kelimeClear").click();
						}						
						else if(visible(islemPlaySection)){
							
							document.getElementById("islemClear").click();
						}
					}
				},
				
				"processTranscript" : async(transcript) => {
				
				/** General purpose transcript processing command. 
					You can implement custom transcript process logic over this method for complex in-page actions. 
				*/ 
					
					const roundResultDialog = document.getElementById("roundResult");
					const winDialog = document.getElementById("winModal");
					
					const kelimePlaySection = document.getElementById("kelimePlay");
					const islemPlaySection = document.getElementById("islemPlay");
					
					if(!visible(roundResultDialog) && !visible(winDialog)){
						
						if(visible(kelimePlaySection)){
							
							await simulateKelimePlay(transcript);
						}
						else if(visible(islemPlaySection)){
							
							await simulateIslemPlay(transcript);
						}
					}
				}
			};
		}
		
		async function simulateKelimePlay(transcript){
			
			const kelimeSubmitBtn = document.getElementById("kelimeSubmit");
							
			const kelimeDeleteBtn = document.getElementById("kelimeBackspace");
			
			const jokerConfirmBtn = document.getElementById("jokerConfirm");
			
			const letterRack = i.rack;
			
			const jokerGridTiles = Array.from(document.getElementsByClassName("picker-key"));
			
			const transcriptTokens = transcript.toLocaleLowerCase("tr").split(/[\s]/gi);
			
			for(const token of transcriptTokens){
				
				if(isNotNullOrEmpty(token)){
					
					const tokenChars = token.toLocaleLowerCase("tr").split("");
					
					const transformedLetterRack = letterRack.map((rackObj) => rackObj.ch.toLocaleLowerCase("tr"));
					
					const letterArraysIntersection = tokenChars.reduce((acc, current) => {
						
						const letterIndex = transformedLetterRack.indexOf(current);
																
						if(letterIndex >= 0){
							
							transformedLetterRack.splice(letterIndex, 1);
							
							acc.push(current);
						}
						
						return acc;	
					}, []);
					
					//console.log(transformedLetterRack);
					//console.log(letterArraysIntersection);
					
					const missingCharCount = tokenChars.length - letterArraysIntersection.length;
					
					//word suits perfectly or with one joker letter completing the missing letter part
					if(missingCharCount >= 0 && missingCharCount <= 1){
						
						//clear the used word-row
						while(hasUsedWord()){
							
							kelimeDeleteBtn.click();
							
							await delay();
						}
						
						for(const tch of tokenChars){
							
							let letterFoundInRack = false;
							
							for(const t of i.rack){
								
								if(t.ch.toLocaleLowerCase("tr") == tch && !t.used){
									
									letterFoundInRack = true;
									
									t.used = !0;
									
									i.word.push(t.id);
									
									N();
									
									O();
									
									oe();
									
									await delay();
									
									break;
								}
								
								if(letterFoundInRack){
									
									break;
								}
							}
							
							if(!letterFoundInRack){
								
								const foundTileElement = jokerGridTiles.find(tileElement => tileElement.textContent.toLocaleLowerCase("tr") == tch);
								
								if(foundTileElement){
									
									foundTileElement.click();
									
									await delay();
									
									jokerConfirmBtn.click();
								}
							}
						}
						
						kelimeSubmitBtn.click();
						
						await delay(250);
					}
				}
			}
		}
		
		async function simulateIslemPlay(transcript){
			
			//console.log("////////////////////////////////////////////////");
			//console.log("////////////////////////////////////////////////");
			//console.log("////////////////////////////////////////////////");
			//console.log("////////////////////////////////////////////////");
			
			//console.log("1", transcript);
			
			const operators = getOperators();
			
			const numberDigits = getNumberDigits();
			
			const tensNumberDigits = getTensNumberDigits();
			
			const singleNumbers = getSingleNumbers();
			
			const hundredsDigit = numberDigits[0];
			
			const thousandsDigit = numberDigits[1];
			
			const oneNumber = singleNumbers[0];
			
			const transformedTokenSeparators = [
									...operators.map(op => op.pattern), 
									...numberDigits.map(nd => nd.pattern), 
									...tensNumberDigits.map(tnd => tnd.pattern),
									...singleNumbers.map(sn => sn.pattern)
									];
			
			var transformedTokenSplitterPattern = new RegExp(`(${transformedTokenSeparators.join('|')})`, "gi");
			
			transcript = transcript.replaceAll(/[\^\[\]\(\)\}\{\|\.,;:_`'"@?&%½$#£!=~´æß¨]/gi, "");
			
			transcript = transcript.toLocaleLowerCase("tr").trim();
			
			const transcriptTokens = transcript.split(/\s+/gi);
			
			//console.log("2", transcriptTokens);
			
			let transformedCalcExpression = "";
			
			for(const [index, token] of transcriptTokens.entries()){
				
				let tokenHolder = token;
				
				if(isNotNullOrEmpty(tokenHolder)){
					
					tokenHolder = transformToken(operators, numberDigits, tensNumberDigits, singleNumbers, transformedTokenSeparators,
															thousandsDigit, hundredsDigit, oneNumber, 
															tokenHolder);
															
					const subTokenSplittedByDigits = tokenHolder.trim().split(/(\d+)/gi);
					
					//console.log("--", index, subTokenSplittedByDigits);
					
					for(const [subTokenIndex, subToken] of subTokenSplittedByDigits.entries()){
						
						let subTokenHolder = subToken.trim();
						
						if(isNotNullOrEmpty(subTokenHolder)){
							
							subTokenHolder = transformDigitizedToken(numberDigits, tensNumberDigits, singleNumbers, subTokenHolder);
							
							//console.log("----w", subTokenIndex, subTokenHolder);
							
							subTokenHolder = reduceTransformedTokenExpression(numberDigits, tensNumberDigits, singleNumbers, transformedTokenSplitterPattern, subTokenHolder);
							
							//console.log("----wr", subTokenIndex, subTokenHolder);
							
							tokenHolder = tokenHolder.replaceAll(subToken, subTokenHolder);
						}
					}
					
					//console.log("----t", index, tokenHolder);
					
					transformedCalcExpression += tokenHolder;
				}
			}
			
			//console.log("3", "expr", transformedCalcExpression);
			
			if(isNotNullOrEmpty(transformedCalcExpression)){
				
				const splittedCalcTokenList = transformedCalcExpression
											.trim()
											.split(transformedTokenSplitterPattern)
											.filter(transformedToken => isNotNullOrEmpty(transformedToken));
				
				//console.log("4", "splitted expr", splittedCalcTokenList);
				
				if(isNotNullOrEmpty(splittedCalcTokenList) && !hasConsecutiveRepeatingToken(splittedCalcTokenList)){
					
					const calcExprPortionInfoHolder = {
						
						"opIndex" : -1,
						
						"expr1" : {
							
							"startIndex" : -1,
							
							"endIndex" : -1
						},
						
						"expr2" : {
							
							"startIndex" : -1,
							
							"endIndex" : -1
						}
					};
					
					const tempCalcTokenList = [];
					
					for(const [index, token] of splittedCalcTokenList.entries()){
						
						const isValidOperator = isOperator(operators, token, 2);
						
						const isValidNumber = !isValidOperator && isValidNumberToken(numberDigits, tensNumberDigits, singleNumbers, token, 2);
						
						if(isValidOperator){
	
							if(possibleValidCalcExprPortion(calcExprPortionInfoHolder)){
								
								if(!hasConsecutiveRepeatingToken(tempCalcTokenList)){
									
									let resultNumber = await tryCalculateSimulation(operators, numberDigits, tensNumberDigits, singleNumbers, tempCalcTokenList);
									
									if(resultNumber < 0){
										
										return false;
									}
									
									tempCalcTokenList.splice(0);
									
									resultNumber = transformDigitizedToken(numberDigits, tensNumberDigits, singleNumbers, resultNumber);
							
									resultNumber = reduceTransformedTokenExpression(numberDigits, tensNumberDigits, singleNumbers, transformedTokenSplitterPattern, resultNumber);
									
									const splittedResultNumberTokenList = resultNumber
											.trim()
											.split(transformedTokenSplitterPattern)
											.filter(transformedToken => isNotNullOrEmpty(transformedToken));
											
									if(isNotNullOrEmpty(splittedResultNumberTokenList)){
										
										tempCalcTokenList.push(...splittedResultNumberTokenList);
										
										calcExprPortionInfoHolder.expr1.startIndex = 0;
										
										calcExprPortionInfoHolder.expr1.endIndex = tempCalcTokenList.length - 1;
										
										tempCalcTokenList.push(token);
										
										calcExprPortionInfoHolder.opIndex = tempCalcTokenList.length - 1;
										
										calcExprPortionInfoHolder.expr2.startIndex = -1;
										
										calcExprPortionInfoHolder.expr2.endIndex = -1;
									}
								}
								else{
									
									return false;
								}
							}
							else{
									if(calcExprPortionInfoHolder.opIndex >= 0){
										
										if(calcExprPortionInfoHolder.expr2.endIndex < 0){
										
											calcExprPortionInfoHolder.expr2.endIndex = tempCalcTokenList.length - 1;
										}
									}
									
									else if(calcExprPortionInfoHolder.expr1.endIndex < 0){
										
										calcExprPortionInfoHolder.expr1.endIndex = tempCalcTokenList.length - 1;
									}
									
									tempCalcTokenList.push(token);
									
									calcExprPortionInfoHolder.opIndex = tempCalcTokenList.length - 1;
							}
						}
						else if(isValidNumber){
							
							tempCalcTokenList.push(token);
							
							if(calcExprPortionInfoHolder.opIndex >= 0){
								
								if(calcExprPortionInfoHolder.expr2.startIndex < 0){
									
									calcExprPortionInfoHolder.expr2.startIndex = tempCalcTokenList.length - 1;
								}
							}
							else{
								
								if(calcExprPortionInfoHolder.expr1.startIndex < 0){
									
									calcExprPortionInfoHolder.expr1.startIndex = tempCalcTokenList.length - 1;
								}
							}
						}
					}
					
					if(calcExprPortionInfoHolder.opIndex >= 0){
										
						if(calcExprPortionInfoHolder.expr2.endIndex < 0){
						
							calcExprPortionInfoHolder.expr2.endIndex = tempCalcTokenList.length - 1;
						}
					}
					
					if(possibleValidCalcExprPortion(calcExprPortionInfoHolder) && !hasConsecutiveRepeatingToken(tempCalcTokenList)){
						
						await tryCalculateSimulation(operators, numberDigits, tensNumberDigits, singleNumbers, tempCalcTokenList);
						
						tempCalcTokenList.splice(0);
					}
					
					return tempCalcTokenList.length == 0;
				}
			}
			
			return false;
		}
		
		async function tryCalculateSimulation(operators, numberDigits, tensNumberDigits, singleNumbers, splittedCalcTokenList){
			
			const opIndex = splittedCalcTokenList.findIndex(tag => operators.find(op => op.pattern == tag));
			
			if(opIndex > -1 && opIndex < splittedCalcTokenList.length){
				
				const leftOperandTokenList = splittedCalcTokenList.slice(0, opIndex);
				
				const rightOperandTokenList = splittedCalcTokenList.slice(opIndex + 1);
				
				//console.log("4", "lopl", leftOperandTokenList);
				
				//console.log("4", "ropl", rightOperandTokenList);
				
				const possibleValidCalcExpression = possibleValidNumber(numberDigits, tensNumberDigits, singleNumbers, leftOperandTokenList) 
												 && possibleValidNumber(numberDigits, tensNumberDigits, singleNumbers, rightOperandTokenList);
				
				if(possibleValidCalcExpression){
					
					const number1 = digitizeTransformedOperand(numberDigits, tensNumberDigits, singleNumbers, leftOperandTokenList);
					
					const number2 = digitizeTransformedOperand(numberDigits, tensNumberDigits, singleNumbers, rightOperandTokenList);
					
					//console.log("6", "n1", number1);
					
					//console.log("6", "n2", number2);
					
					const operatorPattern = splittedCalcTokenList[opIndex];
					
					const operator = operators.find(op => op.pattern == operatorPattern);
					
					//console.log("7", "op", operator);
					
					if(isNotNullOrEmpty(number1) && isNotNullOrEmpty(number2) && isNotNullOrEmpty(operator)){
						
						resetIslemSelection();
						
						const n1TileElements = Array.from(document.getElementsByClassName("ntile"));
						
						//console.log("7", "n1-te", n1TileElements);
						
						if(isNotNullOrEmpty(n1TileElements)){
							
							const n1Tile = n1TileElements.find(tile => !tile.classList.contains("selA") && !tile.classList.contains("used") && tile.val.toString() == number1.toString());
							
							//console.log("8", "n1-t", n1Tile);
							
							if(n1Tile){
								
								await delay();
								
								n1Tile.click();
								
								await delay();
								
								const opTileElements = Array.from(document.getElementsByClassName("op"));
							
								//console.log("7", "ote", opTileElements);
								
								if(isNotNullOrEmpty(opTileElements)){
									
									resetRegex(operator.wform);
									
									const opTile = opTileElements.find(tile => isNotNullOrEmpty(tile.dataset.op) && operator.wform.test(tile.dataset.op));
									
									//console.log("8", "op-t", opTile);
									
									if(opTile){
									
										opTile.click();
										
										await delay();
										
										const n2TileElements = Array.from(document.getElementsByClassName("ntile"));
										
										//console.log("7", "n2-te", n2TileElements);
										
										const n2Tile = n2TileElements.find((tile, index) => !tile.classList.contains("selA") && !tile.classList.contains("used") && tile.val.toString() == number2.toString());
										
										//console.log("8", "n2-t", n2Tile);
										
										if(n2Tile){
											
											n2Tile.click();
							
											await delay();
											
											return tryInternalCalculation(operator, n1Tile.val, n2Tile.val).toString();
										}
									}
								}
							}
						}
					}
				}
			}
			
			return "-1";
		}
		
		function tryInternalCalculation(operator, number1, number2){
			
			switch(operator.pattern){
				
				case "<muop>" : return number1 * number2;
				
				case "<diop>" : return  areOperandsDivisible(number1, number2) ? Math.max(number1 / number2, number2 / number1) : -1;
				
				case "<plop>" : return number1 + number2;
				
				case "<miop>" : return Math.max(number1 - number2, number2 - number1);
			}
			
			return -1;
		}
		
		function areOperandsDivisible(number1, number2){
			
			return number1 % number2 == 0 || number2 % number1 == 0;
		}
		
		function possibleValidCalcExprPortion(calcExprPortion){
			
			return calcExprPortion.opIndex >= 0 
				/*&& calcExprPortion.expr1.startIndex >= 0 && calcExprPortion.expr1.endIndex >= 0 
				&& calcExprPortion.expr2.startIndex >= 0 && calcExprPortion.expr2.endIndex >= 0 
				&& calcExprPortion.expr1.startIndex <= && calcExprPortion.expr1.endIndex
				&& calcExprPortion.expr2.startIndex <= && calcExprPortion.expr2.endIndex
				&& calcExprPortion.expr2.startIndex > calcExprPortion.expr1.endIndex 
				&& calcExprPortion.opIndex > calcExprPortion.expr1.endIndex && calcExprPortion.opIndex < calcExprPortion.expr2.startIndex*/;
		}
		
		function possibleValidNumber(numberDigits, tensNumberDigits, singleNumbers, operandTokenList){
			
			let isValidNumber = true;
			
			const digitLevelValidator = new Stack({
				
				"curHighestLevel" 	: Number.MAX_SAFE_INTEGER,
				
				"highestLevel"		: Number.MAX_SAFE_INTEGER
			});
			
			//digitLevelValidator.peek = () =>  digitLevelValidator.stack.length > 0 ? digitLevelValidator.stack[digitLevelValidator.stack.length - 1] : undefined;
			
			//digitLevelValidator.pop = () => digitLevelValidator.stack.pop();
			
			//digitLevelValidator.push = (digitLevel) => digitLevelValidator.stack.push(digitLevel);
			
			for(const [index, token] of operandTokenList.entries()){
				
				const prevTokenIndex = index - 1;
					
				const nextTokenIndex = index + 1;
				
				const previousToken = prevTokenIndex >= 0 ? operandTokenList[prevTokenIndex] : null;
				
				const nextToken = nextTokenIndex < operandTokenList.length ? operandTokenList[nextTokenIndex] : null;
				
				let isValid = false;
				
				//console.log("5", "dl", token, digitLevelValidator);
					
				if(!digitLevelIsConvenient(numberDigits, tensNumberDigits, singleNumbers, digitLevelValidator, token)){
					
					isValidNumber = false;
				}
				
				else if(isOneNumber(singleNumbers, token, 2)){
					
					if(previousToken){
						
						isValid = isTensNumberDigit(tensNumberDigits, previousToken, 2) || isHundredsDigit(numberDigits, previousToken, 2);
											
						if(nextToken){
							
							isValid = isValid && isNumberDigit(numberDigits, nextToken, 2) && !isHundredsDigit(numberDigits, nextToken, 2);
						}
						else{
							
							isValid = isValid || isNumberDigit(numberDigits, previousToken, 2);
						}
					}
					else{
						
						if(nextToken){
							
							isValid = isNumberDigit(numberDigits, nextToken, 2) && !isHundredsDigit(numberDigits, nextToken, 2) && !isThousandsDigit(numberDigits, nextToken, 2);
						}
						else{
							
							isValid = true;
						}
					}
				}
				
				else if(isSingleNumber(singleNumbers, token, 2)){
					
					if(nextToken){
						
						isValid = isNumberDigit(numberDigits, nextToken, 2);
					}
					else{
						
						isValid = true;
					}
				}
				
				else if(isTensNumberDigit(tensNumberDigits, token, 2)){
					
					if(nextToken){
						
						isValid = isSingleNumber(singleNumbers, nextToken, 2) || (isNumberDigit(numberDigits, nextToken, 2) && !isHundredsDigit(numberDigits, nextToken, 2));
					}
					else{
						
						isValid = true;
					}
				}
				
				else if(isHundredsDigit(numberDigits, token, 2)){
					
					if(nextToken){
						
						isValid = isSingleNumber(singleNumbers, nextToken, 2) || isTensNumberDigit(tensNumberDigits, nextToken, 2) || isNumberDigit(numberDigits, nextToken, 2);
					}
					else{
						
						isValid = true;
					}
				}
				
				else if(isNumberDigit(numberDigits, token, 2)){
					
					if(nextToken){
						
						isValid = isSingleNumber(singleNumbers, nextToken, 2) || isTensNumberDigit(tensNumberDigits, nextToken, 2) || isHundredsDigit(numberDigits, nextToken, 2) || isThousandsDigit(numberDigits, nextToken, 2);
					}
					else{
						
						isValid = true;
					}
				}
				
				isValidNumber = isValidNumber && isValid;
				
				//console.log("--", "nvs", index, isValidNumber.toString(), isValid.toString(), token);
			}
			
			//console.log("--", "nvs r", isValidNumber.toString());
			
			return isValidNumber;
		}
		
		function digitizeTransformedOperand(numberDigits, tensNumberDigits, singleNumbers, operandTokenList){
						
			let total = 0;
			
			let previousTransformedToken = null;
			
			let tempTotal = 0;
			
			for(const [index, transformedToken] of operandTokenList.entries()){
		
				let previousDigitLevel = getDigitLevel(numberDigits, tensNumberDigits, singleNumbers, previousTransformedToken, 2);
				
				previousDigitLevel = previousDigitLevel || 0;
											
				const digitLevel = getDigitLevel(numberDigits, tensNumberDigits, singleNumbers, transformedToken, 2);
				
				
				let digitizedToken = numberDigits.find( nd => nd.pattern == transformedToken);
						
				digitizedToken = digitizedToken || tensNumberDigits.find( tnd => tnd.pattern == transformedToken);
		
				digitizedToken = digitizedToken || singleNumbers.find( sn => sn.pattern == transformedToken);
				
				if(digitizedToken){
					
					const rawDigitizedToken = digitizedToken.dform;
					
					const transformedDigitizedNumber = parseInt(rawDigitizedToken);
								
					if(previousDigitLevel == 0){
						
						tempTotal += transformedDigitizedNumber;
					}
					else if(digitLevel > previousDigitLevel){
						
						tempTotal *= transformedDigitizedNumber;
					}
					else if(digitLevel < previousDigitLevel){
						
						tempTotal += transformedDigitizedNumber;
					}
					else{
						
						return -1;
					}
					
					if(digitLevel > 3){
							
						total += tempTotal;
					
						tempTotal = 0;
					}
				}
				else{
					
					return -1;
				}
				
				previousTransformedToken = transformedToken;
			}
			
			total += tempTotal;
			
			tempTotal = 0;
			
			return total;
		}
		
		function getDigitLevel(numberDigits, tensNumberDigits, singleNumbers, number, mode = 0){
			
			let digit = null;
			
			if(mode == 0){
				
				digit = numberDigits.find(nd => nd.dform == number);
				
				digit = digit || tensNumberDigits.find(tnd => tnd.dform == number);
				
				digit = digit || singleNumbers.find(sn => sn.dform == number);
			}
			
			else if(mode == 1){
				
				digit = numberDigits.find(nd => nd.level == number);
				
				digit = digit || tensNumberDigits.find(tnd => tnd.level == number);
				
				digit = digit || singleNumbers.find(sn => sn.level == number);
			}
			
			else if(mode == 2){
				
				digit = numberDigits.find(nd => nd.pattern == number);
				
				digit = digit || tensNumberDigits.find(tnd => tnd.pattern == number);
				
				digit = digit || singleNumbers.find(sn => sn.pattern == number);
			}
			
			return isNotNullOrEmpty(digit) ? digit.level : null;
		}
		
		function digitLevelIsConvenient(numberDigits, tensNumberDigits, singleNumbers, digitLevelValidator, token){
			
			const digitLevel = getDigitLevel(numberDigits, tensNumberDigits, singleNumbers, token, 2);
			
			if(digitLevel > 1){
							
				resolveDigitLevelValidatorHighestLevel(digitLevelValidator);
				
				if(digitLevelValidator.highestLevel > 3 && digitLevel >= digitLevelValidator.highestLevel){
					
					return false;
				}
				
				const curDigitLevel = digitLevelValidator.peek();
				
				if(curDigitLevel){
					
					if(digitLevel >= curDigitLevel + 2){
					
						if(digitLevel >= digitLevelValidator.curHighestLevel){
						
							return false;
						}
						else{
							
							digitLevelValidator.curHighestLevel = digitLevel;
						}
					}
					
					else if(curDigitLevel > 3 && digitLevel >= curDigitLevel){
						
						return false;
					}
				}
							
				digitLevelValidator.stack.push(digitLevel);
			}
			
			return true;
		}
		
		function resolveDigitLevelValidatorHighestLevel(digitLevelValidator){
			
			const maxLevel = digitLevelValidator.stack.reduce((max, level) => level > max ? level : max, 0);
			
			if(maxLevel > 0){
				
				digitLevelValidator.highestLevel = maxLevel;
			}
		}
		
		function hasConsecutiveRepeatingToken(splittedCalcTokenList){
			
			if(isNotNullOrEmpty(splittedCalcTokenList)){
							
				let previousTransformedToken = null;
				
				for(const [index, transformedToken] of splittedCalcTokenList.entries()){
					
					if(sameAsNextToken(transformedToken, previousTransformedToken)){
						
						return true;
					}
					
					previousTransformedToken = transformedToken;
				}
			}
			
			return false;
		}
		
		function isTransformed(transformedTokenSeparators, tokenHolder){
			
			return isNotNullOrEmpty(tokenHolder) && transformedTokenSeparators.find( tts => tokenHolder.indexOf(tts) > -1) != undefined;
		}
		
		function transformToken(operators, numberDigits, tensNumberDigits, singleNumbers, tts,
											thousandsDigit, hundredsDigit, oneNumber, 
											token){
	
			token = isTransformed(tts, token) ? token : operators.reduceRight((acc, value, reversedIndex) => {
			
				resetRegex(value.wform);
				
				return acc.replaceAll(value.wform, value.pattern);
			
			}, token);
		
			token = isTransformed(tts, token) ? token : singleNumbers.reduceRight((acc, value, reversedIndex) => {
				
				resetRegex(value.wform);
				
				return acc.replaceAll(value.wform, value.pattern);
			
			}, token);
			
			token = isTransformed(tts, token) ? token : numberDigits.reduceRight((acc, value, reversedIndex) => {
				
				resetRegex(value.wform);
				
				return acc.replaceAll(value.wform, value.pattern);
			
			}, token);
			
			token = isTransformed(tts, token) ? token : tensNumberDigits.reduceRight((acc, value, reversedIndex) => {
				
				resetRegex(value.wform);
				
				return acc.replaceAll(value.wform, value.pattern);
			
			}, token);
			
			resetRegex(thousandsDigit.wform);
			
			token = isTransformed(tts, token) ? token : token.replaceAll(thousandsDigit.wform, thousandsDigit.pattern);
				
			resetRegex(hundredsDigit.wform);
				
			token = isTransformed(tts, token) ? token : token.replaceAll(hundredsDigit.wform, hundredsDigit.pattern);
			
			resetRegex(oneNumber.wform);
			
			token = isTransformed(tts, token) ? token : token.replaceAll(oneNumber.wform, oneNumber.pattern);
		
			return token;
		}
		
		function transformDigitizedToken(numberDigits, tensNumberDigits, singleNumbers, token){
			
			let transformedToken = "";
			
			let invalidNumber = false;
			
			if(isNotNullOrEmpty(token)){
				
				const splittedDigitizedTokenList = token.split("");
				
				const tokenCount = splittedDigitizedTokenList.length;
				
				transformedToken = splittedDigitizedTokenList.reduceRight((accToken, value, reversedIndex) => {
					
					const isSN = isSingleNumber(singleNumbers, value);
					
					if(isSN){
						
						const digit = tokenCount - reversedIndex;
						
						let tempDigit = digit;
						
						tempDigit = numberDigits.reduceRight((ndAcc, ndValue, ndReversedIndex) => {
						
							if(ndAcc >= (ndValue.level)){
								
								accToken = ndValue.pattern + accToken;
								
								return ndAcc - (ndValue.level) + 1;
							}
							
							return ndAcc;
						
						}, tempDigit);
						
						tempDigit = tensNumberDigits.reduceRight((ndAcc, ndValue, ndReversedIndex) => {
						
							const relatedPossibleTensNumberDigitForm = (parseInt(value) * (10 ** (ndValue.level - 1))).toString();
							
							if(ndAcc >= (ndValue.level) && ndValue.dform == relatedPossibleTensNumberDigitForm){
								
								accToken = ndValue.pattern + accToken;
								
								return ndAcc - (ndValue.level);
							}
							
							return ndAcc;
						
						}, tempDigit);
						
						tempDigit = singleNumbers.reduceRight((ndAcc, ndValue, ndReversedIndex) => {
						
							if(ndAcc >= (ndValue.level) && ndValue.dform == value){
								
								if(shouldAllowSingleNumber(splittedDigitizedTokenList, numberDigits, tensNumberDigits, singleNumbers, tokenCount, digit, value)){
									
									accToken = ndValue.pattern + accToken;
								}
								
								return ndAcc - (ndValue.level);
							}
							
							return ndAcc;
						
						}, tempDigit);
						
						if(tempDigit != 0 && !invalidNumber){
							
							invalidNumber = true;
						}
					}
					
					return accToken;
				
				}, transformedToken);
			}
			
			transformedToken = !invalidNumber && isNotNullOrEmpty(transformedToken) ? transformedToken : token;
			
			return transformedToken;
		}
		
		function reduceTransformedTokenExpression(numberDigits, tensNumberDigits, singleNumbers, transformedTokenSplitterPattern, tokenExpr){
			
			const numberDigitLevelBuildUpStack = new Stack();
			
			let previousTransformedDigitizedToken = null;
	
			const splittedTransformedDigitizedTokenList = tokenExpr
											.trim()
											.split(transformedTokenSplitterPattern)
											.filter(transformedToken => isNotNullOrEmpty(transformedToken));
											
			const splittedTransformedDigitizedTokenListEntries = splittedTransformedDigitizedTokenList.entries();
			
			let reducedTransformedTokenExprList = [];
			
			for(const [index, transformedDigitizedToken] of splittedTransformedDigitizedTokenListEntries){
		
				let previousDigitLevel = getDigitLevel(numberDigits, tensNumberDigits, singleNumbers, previousTransformedDigitizedToken, 2);
				
				previousDigitLevel = previousDigitLevel || 0;
											
				const digitLevel = getDigitLevel(numberDigits, tensNumberDigits, singleNumbers, transformedDigitizedToken, 2);
			
				if(isNotNullOrEmpty(digitLevel)){
					
					if(previousDigitLevel == 0 || previousDigitLevel != digitLevel){
						
						//whether it's a number digit
						if(digitLevel > 2){
							
							const lastDigitLevel = numberDigitLevelBuildUpStack.peek();
					
							if(isNullOrEmpty(lastDigitLevel) || (isNotNullOrEmpty(lastDigitLevel) && digitLevel != lastDigitLevel)){
								
								numberDigitLevelBuildUpStack.push(digitLevel);
								
								reducedTransformedTokenExprList.push(transformedDigitizedToken);
							}
							else{
								
								const lastTokenOccurrenceIndex = reducedTransformedTokenExprList.lastIndexOf(transformedDigitizedToken);
								
								if(lastTokenOccurrenceIndex >= 0){
									
									numberDigitLevelBuildUpStack.pop();
									
									numberDigitLevelBuildUpStack.push(digitLevel);
									
									reducedTransformedTokenExprList.splice(lastTokenOccurrenceIndex, 1);
									
									reducedTransformedTokenExprList.push(transformedDigitizedToken);
								}
							}
						}
						else{
							
							reducedTransformedTokenExprList.push(transformedDigitizedToken);
						}
					}
					else{
						
						return tokenExpr;
					}
				}
				else{
					
					return tokenExpr;
				}
				
				previousTransformedDigitizedToken = transformedDigitizedToken;
			}
			
			return isNotNullOrEmpty(reducedTransformedTokenExprList) ? reducedTransformedTokenExprList.join("") : tokenExpr;
		}
		
		function shouldAllowSingleNumber(splittedDigitizedTokenList, numberDigits, tensNumberDigits, singleNumbers, tokenCount, digitIndex, value){
			
			if(isOneNumber(singleNumbers, value)){
				
				let veryFirstDigitLevel = -1;
					
				numberDigits.reduceRight((digit, ndValue, ndReversedIndex) => {
					
					if(digit >= ndValue.level){
						
						veryFirstDigitLevel = ndValue.level;
						
						return digit - (ndValue.level) + 1;
					}
					
					return digit;
				
				}, digitIndex);
					
				if(tokenCount > digitIndex){
					
					if(veryFirstDigitLevel != -1){
						
						for(let prevDigitIndex = digitIndex + 1; prevDigitIndex <= tokenCount; prevDigitIndex++){
							
							let veryFirstPreviousDigitLevel = -1;
							
							let tempPrevDigitIndex = prevDigitIndex;
							
							const previousDigitValue = splittedDigitizedTokenList[tokenCount - prevDigitIndex];
							
							const isPSN = isSingleNumber(singleNumbers, previousDigitValue);
					
							if(isPSN){
							
								tempPrevDigitIndex = numberDigits.reduceRight((ndAcc, ndValue, ndReversedIndex) => {
								
									if(ndAcc >= (ndValue.level)){
										
										veryFirstPreviousDigitLevel = ndValue.level;
										
										return ndAcc - (ndValue.level) + 1;
									}
									
									return ndAcc;
								
								}, tempPrevDigitIndex);
								
								tempPrevDigitIndex = tensNumberDigits.reduceRight((ndAcc, ndValue, ndReversedIndex) => {
								
									const relatedPossibleTensNumberDigitForm = (parseInt(previousDigitValue) * (10 ** (ndValue.level - 1))).toString();
									
									if(ndAcc >= (ndValue.level) && ndValue.dform == relatedPossibleTensNumberDigitForm){
										
										veryFirstPreviousDigitLevel = ndValue.level;
										
										return ndAcc - (ndValue.level);
									}
									
									return ndAcc;
								
								}, tempPrevDigitIndex);
								
								if(veryFirstDigitLevel == 3){
									
									break;
								}
								else if(veryFirstPreviousDigitLevel > 0 && veryFirstPreviousDigitLevel < veryFirstDigitLevel){
									
									return true;
								}
								else if(veryFirstPreviousDigitLevel >= veryFirstDigitLevel){
									
									break;
								}
							}
						}
						
						return !isHundredsDigit(numberDigits, veryFirstDigitLevel, 1);
					}
					else{
						
						return true;
					}
				}
				else{
					
					return !isHundredsDigit(numberDigits, veryFirstDigitLevel, 1) && !isThousandsDigit(numberDigits, veryFirstDigitLevel, 1);
				}
			}
			
			return true;
		}
		
		function resetRegex(regex){
			
			if(isNotNullOrEmpty(regex.lastIndex)){
				
				regex.lastIndex = 0;
			}
		}
		
		/** is one of <d> || <tnd> || <sn> tokens including exclusive tokens (<hd>, <td>, <onsn>) */
		function isValidNumberToken(numberDigits, tensNumberDigits, singleNumbers, number, mode = 0){
			   
			return isNumberDigit(numberDigits, number, mode) || isTensNumberDigit(tensNumberDigits, number, mode) || isSingleNumber(singleNumbers, number, mode);
		}
		
		/** <op> operators : is of getOperators() */
		function isOperator(operators, number, mode = 0){
			
			const operator = mode == 0 ? operators.find(sn => sn.dform == number)
						   : mode == 1 ? operators.find(sn => sn.level == number)
						   : mode == 2 ? operators.find(sn => sn.pattern == number)
						   : null;
						   
			return isNotNullOrEmpty(operator);
		}
		
		/** <hd> numberDigits : is of getNumberDigits() */
		function isHundredsDigit(numberDigits, number, mode = 0){
			
			const digitIndex = mode == 0 ? numberDigits.findIndex(nd => nd.dform == number)
							 : mode == 1 ? numberDigits.findIndex(nd => nd.level == number)
							 : mode == 2 ? numberDigits.findIndex(nd => nd.pattern == number)
							 : null;
			
			return isNotNullOrEmpty(digitIndex) && digitIndex == 0;
		}
		
		/** <td> numberDigits : is of getNumberDigits() */
		function isThousandsDigit(numberDigits, number, mode = 0){
		
			const digitIndex = mode == 0 ? numberDigits.findIndex(nd => nd.dform == number) 
							 : mode == 1 ? numberDigits.findIndex(nd => nd.level == number)
							 : mode == 2 ? numberDigits.findIndex(nd => nd.pattern == number)
							 :null;
							 
			return isNotNullOrEmpty(digitIndex) && digitIndex == 1;
		}
		
		/** singleNumbers : is of getSingleNumbers() */
		function isSingleNumber(singleNumbers, number, mode = 0){
			
			const singleNumber = mode == 0 ? singleNumbers.find(sn => sn.dform == number)
							   : mode == 1 ? singleNumbers.find(sn => sn.level == number)
							   : mode == 2 ? singleNumbers.find(sn => sn.pattern == number)
						       : null;
			
			return isNotNullOrEmpty(singleNumber);
		}
		
		/** tensNumbers : is of getTensNumberDigits() */
		function isTensNumberDigit(tensNumberDigits, number, mode = 0){
			
			const digit = mode == 0 ? tensNumberDigits.find(tnd => tnd.dform == number) 
						: mode == 1 ? tensNumberDigits.find(tnd => tnd.level == number)
						: mode == 2 ? tensNumberDigits.find(tnd => tnd.pattern == number)
						: null;
			
			return isNotNullOrEmpty(digit);
		}
		
		/** tensNumbers : is of getNumberDigits() */
		function isNumberDigit(numberDigits, number, mode = 0){
			
			const digit = mode == 0 ? numberDigits.find(nd => nd.dform == number) 
					    : mode == 1 ? numberDigits.find(nd => nd.level == number)
					    : mode == 2 ? numberDigits.find(nd => nd.pattern == number)
					    : null;
										  
			return isNotNullOrEmpty(digit);
		}
		
		/** singleNumbers : is of getSingleNumbers() */
		function isOneNumber(singleNumbers, number, mode = 0){
			
			const numberIndex = mode == 0 ? singleNumbers.findIndex(sn => sn.dform == number)
							  : mode == 1 ? singleNumbers.findIndex(sn => sn.level == number)
							  : mode == 2 ? singleNumbers.findIndex(sn => sn.pattern == number)
							  : null;
							  
			return isNotNullOrEmpty(numberIndex) && numberIndex == 0;
		}
		
		function sameAsNextToken(token, nextToken){
			
			return isNotNullOrEmpty(token) && isNotNullOrEmpty(nextToken) && token == nextToken;
		}
		
		function visible(documentArea){
			
			return !documentArea.hidden;
		}
		
		function delay(duration = 125){
			
			return new Promise(resolve => setTimeout(resolve, duration));
		}
			
		function getNewStack(extraProperties){
			
			this.stack = [];
				
			this.peek = () => this.stack.length > 0 ? this.stack[this.stack.length - 1] : undefined;
			
			this.pop = () => this.stack.pop();
		
			this.push = (value) => this.stack.push(value);
			
			this.clear = () => this.stack.splice(0);
			
			if(isNotNullOrEmpty(extraProperties)){
				
				for(const [key, value] of Object.entries(extraProperties)){
					
					if(key != "stack"){
						
						this[key] = value;
					}
				}
			}
		}
		
		/** <op> */
		function getOperators(){
			
			return [
				{
					"pattern" 			: "<plop>",
					"parentPattern" 	: "<op>",
					"dform"				: "",
					"level"				: 0,
					"wform" 			: /((\+)|((a|e)(r)(t|d)(ı|i*)))/giu
				},
				{
					"pattern" 			: "<miop>",
					"parentPattern" 	: "<op>",
					"dform"				: "",
					"level"				: 0,
					"wform" 			: /((-)|((a|e)(k|g|h)(z|s|ş)(ı|i*)))/giu
				},
				{
					"pattern" 			: "<muop>",
					"parentPattern" 	: "<op>",
					"dform"				: "",
					"level"				: 0,
					"wform" 			: /((\*)|(x)|((c|ç)(a|e)(r*)(b|p)(ı|i*)))/giu
				},
				{
					"pattern" 			: "<diop>",
					"parentPattern" 	: "<op>",
					"dform"				: "",
					"level"				: 0,
					"wform" 			: /((\u{00F7})|(\/)|(\\)|((b|p)(o|ö)(l|r)(u|ü*)))/giu
				}
			];
		}
		
		/** <nd> */
		function getNumberDigits(){
			
			return [
				{
					"pattern" 			: "<hd>",
					"parentPattern" 	: "<hd>",
					"dform"				: "100",
					"level"				: 3,	
					"wform" 			: /((y*)(u|ü)(z|s|ş))/gi
				},
				{
					"pattern" 			: "<td>",
					"parentPattern" 	: "<td>",
					"dform"				: "1000",
					"level"				: 4,
					"wform" 			: /((b|p*)(ı|i)(m|n*))/gi
				},
				{
					"pattern" 			: "<md>",
					"parentPattern" 	: "<d>",
					"dform"				: "1000000",
					"level"				: 7,
					"wform" 			: /((m|n)(ı|i)(l*)(y*)(o|ö)(m|n*))/gi
				},
				{
					"pattern" 			: "<bd>",
					"parentPattern" 	: "<d>",
					"dform"				: "1000000000",
					"level"				: 10,
					"wform" 			: /((m|n)(ı|i)(l*)(y*)(a|e)(r))/gi
				},
				{
					"pattern" 			: "<trd>",
					"parentPattern" 	: "<d>",
					"dform"				: "1000000000000",
					"level"				: 13,
					"wform" 			: /((t|d)(r)(ı|i)(l*)(y*)(o|ö)(m|n*))/gi
				},
				{
					"pattern" 			: "<qd>",
					"parentPattern" 	: "<d>",
					"dform"				: "1000000000000000",
					"level"				: 16,
					"wform" 			: /((k|g|h*)(a|e)(t|d)(r)(ı|i)(l*)(y*)(o|ö)(m|n*))/gi
				}
			];
		}
		
		/** <tnd> */
		function getTensNumberDigits(){
			
			return [
				{
					"pattern" 			: "<tend>",
					"parentPattern" 	: "<tnd>",
					"dform"				: "10",
					"level"				: 2,
					"wform" 			: /((o|ö)(m|n*))/gi
				},
				{
					"pattern" 			: "<twnd>",
					"parentPattern" 	: "<tnd>",
					"dform"				: "20",
					"level"				: 2,
					"wform" 			: /((y*)(ı|i)(r)(m|n*)(ı|i*))/gi
				},
				{
					"pattern" 			: "<thnd>",
					"parentPattern" 	: "<tnd>",
					"dform"				: "30",
					"level"				: 2,
					"wform" 			: /((o|ö*)(t|d)(u|ü*)(z|s|ş))/gi
				},
				{
					"pattern" 			: "<fond>",
					"parentPattern" 	: "<tnd>",
					"dform"				: "40",
					"level"				: 2,
					"wform" 			: /((k|g|h)(ı|i)(r*)(k|g|h*))/gi
				},
				{
					"pattern" 			: "<find>",
					"parentPattern" 	: "<tnd>",
					"dform"				: "50",
					"level"				: 2,
					"wform" 			: /((a|e)(l)(l*)(ı|i*))/gi
				},
				{
					"pattern" 			: "<sind>",
					"parentPattern" 	: "<tnd>",
					"dform"				: "60",
					"level"				: 2,
					"wform" 			: /((a|e)(l*)(t|d*)(m|n)(ı|i)(z|s|ş))/gi
				},
				{
					"pattern" 			: "<send>",
					"parentPattern" 	: "<tnd>",
					"dform"				: "70",
					"level"				: 2,
					"wform" 			: /((y*)(a|e)(t|d*)(m|n)(ı|i)(z|s|ş))/gi
				},
				{
					"pattern" 			: "<eind>",
					"parentPattern" 	: "<tnd>",
					"dform"				: "80",
					"level"				: 2,
					"wform" 			: /((z|s|ş)(a|e)(k|g|h*)(z|s|ş)(a|e)(m|n*))/gi
				},
				{
					"pattern" 			: "<nind>",
					"parentPattern" 	: "<tnd>",
					"dform"				: "90",
					"level"				: 2,
					"wform" 			: /((t|d)(o|ö)(k|g|h*)(z|s|ş)(a|e*)(m|n*))/gi
				}
			];
		}
		
		/** <sn> */
		function getSingleNumbers(){
			
			return [
				{
					"pattern" 			: "<onsn>",
					"parentPattern" 	: "<onsn>",
					"dform"				: "1",
					"level"				: 1,
					"wform" 			: /((b|p*)(ı|i)(r))/gi
				},
				{
					"pattern" 			: "<twsn>",
					"parentPattern" 	: "<sn>",
					"dform"				: "2",
					"level"				: 1,
					"wform" 			: /((ı|i*)(k|g|h)(ı|i*))/gi
				},
				{
					"pattern" 			: "<thsn>",
					"parentPattern" 	: "<sn>",
					"dform"				: "3",
					"level"				: 1,
					"wform" 			: /((u|ü|(o|ö))(c|ç))/gi
				},
				{
					"pattern" 			: "<fosn>",
					"parentPattern" 	: "<sn>",
					"dform"				: "4",
					"level"				: 1,
					"wform" 			: /((t|d*)(o|ö)(r)(t|d*))/gi
				},
				{
					"pattern" 			: "<fisn>",
					"parentPattern" 	: "<sn>",
					"dform"				: "5",
					"level"				: 1,
					"wform" 			: /((b|p)(a|e)(z|s|ş))/gi
				},
				{
					"pattern" 			: "<sisn>",
					"parentPattern" 	: "<sn>",
					"dform"				: "6",
					"level"				: 1,
					"wform" 			: /gi((a|e)(l*)(t|d)(ı|i*))/gi
				},
				{
					"pattern" 			: "<sesn>",
					"parentPattern" 	: "<sn>",
					"dform"				: "7",
					"level"				: 1,
					"wform" 			: /((y*)(e)(t|d)(ı|i*))/gi
				},
				{
					"pattern" 			: "<eisn>",
					"parentPattern" 	: "<sn>",
					"dform"				: "8",
					"level"				: 1,
					"wform" 			: /((z|s|ş)(a|e)(k|g|h)(ı|i*)(z|s|ş*))/gi
				},
				{
					"pattern" 			: "<nisn>",
					"parentPattern" 	: "<sn>",
					"dform"				: "9",
					"level"				: 1,
					"wform" 			: /((t|d*)(o|ö)(k|g|h)(u|ü*)(z|s|ş*))/gi
				}
			];
		}
	};
}
