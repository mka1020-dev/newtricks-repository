'use strict'
const prefix='eda-builder-'+self.registration.scope+'-'
const name=prefix+'0.6.0-7c56f8451d3887'
const local=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','NOTICES.txt'].map(p=>new URL(p,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(name)
  await cache.addAll(local.map(url=>new Request(url,{cache:'reload',credentials:'omit'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  const r=e.request
  if(r.method!=='GET')return
  const url=new URL(r.url)
  url.search='';url.hash=''
  const key=url.href===self.registration.scope?local[0]:url.href
  if(!local.includes(key))return
  e.respondWith((async()=>{
    const cache=await caches.open(name)
    const stored=await cache.match(key)
    if(stored)return stored
    const response=await fetch(key,{credentials:'omit'})
    if(response.ok)await cache.put(key,response.clone())
    return response
  })())
})
