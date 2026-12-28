let siteConfigValidationCriteriaImplMap = {
				
	"url" : eligibleForURLValidation,
	
	"deviceType" : eligibleForDeviceTypeValidation
};

let possibleCurrentSiteURLs;

function applySiteConfig(){
				
	if(siteConfigs){
		
		possibleCurrentSiteURLs = getPossibleSiteURLs();
		
		siteConfigs.forEach((siteConfig, index, configs) => {
		  
			  if(hasEligibleConfigCriteria(siteConfig)){
				
					if(isEligible(siteConfig)){
						
						if(siteConfig["stylingParams"]){
								
							Object.entries(siteConfig["stylingParams"]).forEach(([key, value]) => {
							
								document.documentElement.style.setProperty(key, value);
							});	
						}
					}
			  } 
		});
	}
}

function hasEligibleConfigCriteria(siteConfig){

	let hasEligibleCriteria = siteConfig["url"] && siteConfig["deviceType"];
	
	hasEligibleCriteria = hasEligibleCriteria || siteConfig["url"];
	
	return hasEligibleCriteria;
}

function isEligible(siteConfig){
	
	let eligible = Object.keys(siteConfig).filter(key => key in siteConfigValidationCriteriaImplMap).length > 0;
					
	Object.entries(siteConfig).forEach(([key, value]) => {
				
		const validatationCriteria = siteConfigValidationCriteriaImplMap[key];
		
		if(validatationCriteria){

			eligible = eligible && validatationCriteria(siteConfig);
		}
	});	
	
	return eligible;
}

/** 
------------------------------------------------------
------------------------------------------------------
------------------------------------------------------
BEGIN: site configuration validation rules functions 
------------------------------------------------------
------------------------------------------------------
------------------------------------------------------
*/

function eligibleForURLValidation(siteConfig){
	
	if(possibleCurrentSiteURLs && Array.isArray(possibleCurrentSiteURLs) && possibleCurrentSiteURLs.length > 0){
			
		for(const [index, possibleURL] of possibleCurrentSiteURLs.entries()) {
		
			if(possibleURL && isValidURLStructure(possibleURL)){
				
				return validateSiteConfigURL(possibleURL, siteConfig);
			}
		}
	}
	
	return false;
}

function eligibleForDeviceTypeValidation(siteConfig){
	
	const acceptedDeviceType = siteConfig["deviceType"];
	
	return validateSiteConfigDeviceType(acceptedDeviceType);
}

function validateSiteConfigURL(url, siteConfig){
	
	return url.toLowerCase().startsWith(siteConfig["url"].toLowerCase());	
}

function validateSiteConfigDeviceType(deviceType){
	
	if(navigator){

		switch(deviceType.toLowerCase()){
			
			case "mobile" 	: {
				
				return validateForNonAppleMobileDeviceType() || validateForAppleMobileDeviceType();
			}
			
			case "desktop" 	: {
				
				return !validateForNonAppleMobileDeviceType() && !validateForAppleMobileDeviceType();
			}
			
			default			: return false;
		}
	}
	
	return false;
}

function validateForAppleMobileDeviceType(){
	
	const ua = navigator.userAgent;
	
	const platform = navigator.platform || '';

	// Check for iPhone, iPod, traditional iPad, or iOS
	const isIOS = ua && isNotNullOrEmpty(ua) && /iPhone|iPod|iPad/.test(ua);

	// Check for Mac (macOS) or modern iPadOS (which requests desktop Mac sites by default)
	
	//const isMac = /Macintosh/i.test(ua);
	
	const isIPadOS = platform && isNotNullOrEmpty(platform) && navigator.maxTouchPoints && navigator.maxTouchPoints > 2 && /MacIntel/.test(platform);

	//const isAppleDevice = isIOS || isMac || isIPadOS;
	
	return isIOS || isIPadOS;
}

function validateForNonAppleMobileDeviceType(){
	
	return navigator.userAgentData && isNotNullOrEmpty(navigator.userAgentData.mobile) && navigator.userAgentData.mobile;
}

/** 
------------------------------------------------------
------------------------------------------------------
------------------------------------------------------
END: site configuration validation rules functions 
------------------------------------------------------
------------------------------------------------------
------------------------------------------------------
*/

function getPossibleSiteURLs(){
	
	const ancestorOrigin = window.location.ancestorOrigins && window.location.ancestorOrigins.length > 0 
				? window.location.ancestorOrigins[ window.location.ancestorOrigins.length - 1 ] 
				: undefined;
				
	return [
		
		ancestorOrigin,
		
		window.location.href,
		
		window.location.protocol + "//" + window.location.host,
		
		window.location.protocol + "//" + window.location.hostname,
		
		window.location.origin
	];
}

function isNotNullOrEmpty(value) {
    return value !== null && value !== undefined && value !== "";
}

function isValidURLStructure(value) {
	
    return /[\w\d]+:[/]{2}(.)+/ig.test(value);
}