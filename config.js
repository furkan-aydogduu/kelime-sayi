/** 

	look for url and device type, 
	otherwise url, 
	otherwise device type as key 
	
	for the related site configuration.
*/

const siteConfigs = [

	{
		"url" : "https://sites.google.com",
		
		"deviceType" : "mobile",
		
		"stylingParams" : {
			
			 "--font-size-scale" : "0.63",
		
			 "--zoom-factor" : "970px",
			 
			 "--islem-tape-font-size": "10.5px"
		}
	},
	
	{
		"url" : "https://script.google.com",
		
		"deviceType" : "mobile",
		
		"stylingParams" : {
			
			 "--font-size-scale" : "1.3",
		
			 "--zoom-factor" : "640px",
			 
			 "--islem-tape-font-size": "10.5px"
		}
	},
	
	{
		"url" : "https://furkan-aydogduu.github.io",
		
		"deviceType" : "mobile",
		
		"stylingParams" : {
			
			 "--font-size-scale" : "0.63",
		
			 "--zoom-factor" : "970px",
			 
			 "--islem-tape-font-size": "10.5px"
		}
	}
	
	/*
	
	,{
		
		"deviceType" : "desktop"  //[desktop, mobile],
		
		"url" : "https://<domain>/<page>",
		
		"stylingParams" : {
			..
		}
	}
	
	*/
];
