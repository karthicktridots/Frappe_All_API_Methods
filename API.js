frappe.call ({
             method: frappe.client.get,
})
frm.call("establish_connection_to_marketplace_API") is doing this under the hood:
frappe.call({
	doc: frm.doc,
	method: "establish_connection_to_marketplace_API",
});
When we send a doc argument, the backend will instantiate the document and call the method on it. When we send no doc argument, t…



get_subject_element(doc, title) {
	const ef = this._element_factory;
	const div = document.createElement("div");
	const checkboxspan = ef.get_checkboxspan_element();
	const imageSpan = document.createElement("span");
	imageSpan.classList.add("level-item", "list-row-image");

	const img = document.createElement("img");
	
	// Dynamic image logic
	let imageSrc = this.get_image_for_doc(doc);
	
	img.src = imageSrc;
	img.style.width = "30px";
	img.style.height = "30px";
	img.style.borderRadius = "40px";
	img.style.marginLeft = "10px";
	img.style.marginRight = "10px";
	img.onerror = function() {
		// Fallback to default image if image fails to load
		this.src = "/assets/frappe/images/default-avatar.png";
	};

	imageSpan.appendChild(img);
	const ellipsisSpan = document.createElement("span");
	const seen = this.get_seen_class(doc);
	if (seen) {
		ellipsisSpan.classList.add("level-item", seen, "ellipsis");
	}
	
	div.appendChild(imageSpan);
	div.appendChild(ellipsisSpan).appendChild(
		ef.get_link_element(
			doc.name,
			this.get_form_link(doc),
			this.get_subject_text(doc, title)
		)
	);

	return div;
}

// Add this new method to the same class
get_image_for_doc(doc) {
	// Get the configured image field for this doctype
	const image_field = this.get_image_field_name();
	
	// Priority 1: Check for configured image field
	if (image_field && doc[image_field]) {
		return doc[image_field];
	}
	
	// Priority 2: Check for common image field names
	const common_fields = ['image', 'logo', 'profile_image', 'avatar', 'user_image', 'flight_image'];
	for (let field of common_fields) {
		if (doc[field]) {
			return doc[field];
		}
	}
	
	// Priority 3: DocType-specific default images
	const doctype_images = {
		"Airplane Flight": "/assets/frappe/images/airplane-icon.png",
		"User": "/assets/frappe/images/user-avatar.png",
		"Customer": "/assets/frappe/images/customer-icon.png",
		"Supplier": "/assets/frappe/images/supplier-icon.png",
		"Item": "/assets/frappe/images/item-icon.png",
		// Add more doctypes as needed
	};
	
	if (doctype_images[this.doctype]) {
		return doctype_images[this.doctype];
	}
	
	// Priority 4: Generate avatar from name (like Gmail/Google)
	if (doc.name && this.settings.use_avatar) {
		return this.generate_avatar_url(doc.name);
	}
	
	// Priority 5: Default fallback image
	return "/assets/frappe/images/default-avatar.png";
}

// Get image field name from settings or meta
get_image_field_name() {
	// Check if image field is configured in List View Settings
	if (this.settings && this.settings.image_field) {
		return this.settings.image_field;
	}
	
	// Check doctype meta for image_field property
	const meta = frappe.get_meta(this.doctype);
	if (meta && meta.image_field) {
		return meta.image_field;
	}
	
	return null;
}

// Optional: Generate avatar with initials (like modern apps)
generate_avatar_url(name) {
	// This is a placeholder - you can use a service like UI Avatars
	const initials = this.get_initials(name);
	const bgColor = this.string_to_color(name);
	
	// Using UI Avatars API (free service)
	return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=${bgColor}&color=fff&size=128`;
}

get_initials(name) {
	if (!name) return "?";
	const parts = name.split(" ");
	if (parts.length >= 2) {
		return (parts[0][0] + parts[1][0]).toUpperCase();
	}
	return name.substring(0, 2).toUpperCase();
}

string_to_color(str) {
	let hash = 0;
	for (let i = 0; i < str.length; i++) {
		hash = str.charCodeAt(i) + ((hash << 5) - hash);
	}
	const color = (hash & 0x00FFFFFF).toString(16).toUpperCase();
	return "00000".substring(0, 6 - color.length) + color;
}
