var links = document.getElementsByTagName('a');

    for(var i = 0; i < links.length; i++) {
        let thisLink = links[i];
		let attr = thisLink.getAttribute('href')
        if(!attr.startsWith("http://") && !attr.startsWith("#") && !attr.endsWith(".html")){
			if (attr.includes("#")){
				thisLink.setAttribute('href', attr.replace("#", ".html#"));
			} else {
				thisLink.setAttribute('href', attr + ".html");
			}
        }
    }