frappe.call ({
             method: frappe.client.get,
})
frm.call("establish_connection_to_marketplace_API") is doing this under the hood:
frappe.call({
	doc: frm.doc,
	method: "establish_connection_to_marketplace_API",
});
When we send a doc argument, the backend will instantiate the document and call the method on it. When we send no doc argument, t…
