self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(function(res){if(res.ok){var c=res.clone();caches.open("gym").then(function(k){k.put(r,c)})}return res}).catch(function(){return caches.match(r)}))});