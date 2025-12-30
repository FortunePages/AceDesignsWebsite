document.addEventListener('DOMContentLoaded', function(){
	// Update footer year
	var y = new Date().getFullYear();
	var el = document.getElementById('year');
	if(el) el.textContent = y;

	// WhatsApp button behavior: change phone below to your number (international format, no +)
	var whatsappPhone = '639123456789';
	var waBtn = document.getElementById('whatsapp-btn');
	if(waBtn){
		waBtn.addEventListener('click', function(){
			var url = 'https://wa.me/' + whatsappPhone + '?text=' + encodeURIComponent('Hello, I would like to inquire about architectural design services.');
			window.open(url, '_blank');
		});
	}

	// Simple form handling: open mail client with form data
	var form = document.getElementById('request-form');
	if(form){
		form.addEventListener('submit', function(e){
			e.preventDefault();
			var data = new FormData(form);
			var subject = 'Website Request from ' + (data.get('business') || data.get('name'));
			var body = 'Name: ' + data.get('name') + '\n' +
								 'Business: ' + data.get('business') + '\n' +
								 'Service: ' + data.get('service') + '\n' +
								 'Phone: ' + data.get('phone') + '\n\n' +
								 'Message:\n' + data.get('message');
			var mailto = 'mailto:email@example.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
			window.location.href = mailto;
		});
	}
});

// Portfolio upload previews (works on client only)
document.addEventListener('DOMContentLoaded', function(){
	var upload = document.getElementById('portfolio-upload');
	var previews = document.getElementById('portfolio-previews');
	if(!upload || !previews) return;

	function createPreview(file){
		var reader = new FileReader();
		var wrap = document.createElement('div');
		wrap.className = 'preview';
		var btn = document.createElement('button');
		btn.className = 'remove';
		btn.textContent = '×';
		btn.addEventListener('click', function(){ wrap.remove(); });
		reader.onload = function(e){
			var img = document.createElement('img');
			img.src = e.target.result;
			wrap.appendChild(img);
			wrap.appendChild(btn);
			previews.appendChild(wrap);
		};
		reader.readAsDataURL(file);
	}

	upload.addEventListener('change', function(e){
		var files = Array.from(e.target.files || []);
		files.forEach(function(f){ if(f.type.startsWith('image/')) createPreview(f); });
		// reset input so same file can be re-selected if removed
		upload.value = '';
	});
});
