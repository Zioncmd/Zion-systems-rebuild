import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pages } from '../src/site.mjs';
import { render } from '../src/template.mjs';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
await rm(dist, {recursive:true, force:true});
await mkdir(dist, {recursive:true});
const config = {
  bookingEndpoint: process.env.ZION_BOOKING_ENDPOINT || '',
  contactEndpoint: process.env.ZION_CONTACT_ENDPOINT || '',
  paymentUrl: process.env.ZION_PAYMENT_URL || ''
};
for (const [route, page] of Object.entries(pages)) {
  const folder = route === '/' ? dist : path.join(dist, route.slice(1));
  await mkdir(folder, {recursive:true});
  await writeFile(path.join(folder, 'index.html'), render(page, route, config));
}
for (const file of ['styles.css','client.js']) await cp(path.join(root,'src',file),path.join(dist,file));
for (const file of ['favicon.svg']) await cp(path.join(root,'public',file),path.join(dist,file));
await writeFile(path.join(dist,'404.html'), render({title:'Page Not Found — Zion Systems',body:'<section class="hero"><p class="eyebrow">404</p><h1>Page not found.</h1><a class="button" href="/">Return home</a></section>'},'/404',config));
console.log(`Built ${Object.keys(pages).length} routes to ${dist}`);
